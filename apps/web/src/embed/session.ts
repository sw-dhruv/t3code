import {
  BearerConnectionCredential,
  CredentialStore,
  EnvironmentRegistry,
} from "@t3tools/client-runtime/connection";
import { scopeProjectRef, scopeThreadRef } from "@t3tools/client-runtime/environment";
import {
  createRuntimeCommand,
  squashAtomCommandFailure,
} from "@t3tools/client-runtime/state/runtime";
import type { EnvironmentId, ModelSelection, ProjectId } from "@t3tools/contracts";
import * as Effect from "effect/Effect";
import * as Option from "effect/Option";
import * as Schema from "effect/Schema";
import * as SubscriptionRef from "effect/SubscriptionRef";
import { AsyncResult } from "effect/reactivity";

import { connectPairing } from "../connection/onboarding";
import { connectionAtomRuntime } from "../connection/runtime";
import { createNewThreadHandler } from "../hooks/useHandleNewThread";
import { newMessageId, newThreadId } from "../lib/utils";
import { type DraftId, useComposerDraftStore } from "../composerDraftStore";
import {
  deriveProviderInstanceEntries,
  getDefaultProviderInstanceModel,
  isProviderInstancePickerReady,
  resolveDefaultProviderModelSelection,
  resolveProjectDefaultProviderModelSelection,
} from "../providerInstances";
import type { AppRouter } from "../router";
import { appAtomRegistry } from "../rpc/atomRegistry";
import { serverEnvironment } from "../state/server";
import { environmentSnapshotAtom } from "../state/shell";
import { threadEnvironment } from "../state/threads";
import { buildThreadRouteParams } from "../threadRoutes";
import { DEFAULT_INTERACTION_MODE, DEFAULT_RUNTIME_MODE } from "../types";
import { readEmbedConnection } from "./connection";

const isBearerCredential = Schema.is(BearerConnectionCredential);
const REACHABILITY_INTERVAL_MS = 3_000;
const WATCH_INTERVAL_MS = 2_000;

interface SavedSession {
  readonly environmentId: EnvironmentId;
  readonly token: string | null;
}

const readSavedSession = createRuntimeCommand(connectionAtomRuntime, {
  label: "embed:read-saved-session",
  execute: Effect.fn("embed.readSavedSession")(function* (origin: string) {
    const registry = yield* EnvironmentRegistry.EnvironmentRegistry;
    const credentials = yield* CredentialStore.ConnectionCredentialStore;
    const entries = yield* SubscriptionRef.get(registry.entries);
    for (const entry of entries.values()) {
      if (entry.target._tag !== "BearerConnectionTarget") continue;
      const profile = Option.getOrNull(entry.profile);
      if (profile === null || profile._tag !== "BearerConnectionProfile") continue;
      if (new URL(profile.httpBaseUrl).origin !== origin) continue;
      const credential = yield* credentials
        .get(entry.target.connectionId)
        .pipe(Effect.orElseSucceed(() => Option.none()));
      const token = Option.match(credential, {
        onNone: () => null,
        onSome: (value) => (isBearerCredential(value) ? value.token : null),
      });
      return { environmentId: entry.target.environmentId, token } satisfies SavedSession;
    }
    return null;
  }),
});

const readConnectionState = createRuntimeCommand(connectionAtomRuntime, {
  label: "embed:read-connection-state",
  execute: (environmentId: EnvironmentId) =>
    EnvironmentRegistry.EnvironmentRegistry.pipe(
      Effect.flatMap((registry) => registry.state(environmentId)),
    ),
});

async function savedSession(): Promise<SavedSession | null> {
  const connection = readEmbedConnection();
  if (connection === null) return null;
  const result = await readSavedSession.run(appAtomRegistry, connection.origin);
  const saved = AsyncResult.isSuccess(result) ? result.value : null;
  connection.token = saved?.token ?? null;
  connection.markSessionRead();
  return saved;
}

async function liveEnvironmentId(): Promise<string | null> {
  const connection = readEmbedConnection();
  if (connection === null) return null;
  try {
    const response = await fetch(new URL("/.well-known/t3/environment", connection.httpBaseUrl), {
      cache: "no-store",
      credentials: "omit",
      headers: { authorization: `Bearer ${connection.token ?? "embed"}` },
    });
    if (!response.ok) return null;
    const body = (await response.json()) as { environmentId?: unknown };
    return typeof body.environmentId === "string" ? body.environmentId : null;
  } catch {
    return null;
  }
}

const forgetEnvironment = createRuntimeCommand(connectionAtomRuntime, {
  label: "embed:forget-environment",
  execute: (environmentId: EnvironmentId) =>
    EnvironmentRegistry.EnvironmentRegistry.pipe(
      Effect.flatMap((registry) => registry.remove(environmentId)),
    ),
});

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export type WorkbenchPairingError = Error & { readonly name: "WorkbenchPairingError" };

function pairingError(message: string): WorkbenchPairingError {
  const error = new Error(message);
  error.name = "WorkbenchPairingError";
  return error as WorkbenchPairingError;
}

function isPairingError(error: unknown): error is WorkbenchPairingError {
  return error instanceof Error && error.name === "WorkbenchPairingError";
}

export interface EmbedSession {
  readonly ready: Promise<EnvironmentId>;
  readonly environmentId: () => EnvironmentId | null;
  readonly token: () => string | null;
  readonly lastError: () => WorkbenchPairingError | null;
  readonly stop: () => void;
}

const PAIRING_RETRY_MAX_MS = 60_000;

export function startEmbedSession(
  onNeedsPairing: () => Promise<string>,
  onPairingError?: (error: WorkbenchPairingError) => void,
): EmbedSession {
  let stopped = false;
  let environmentId: EnvironmentId | null = null;
  let pairing: Promise<void> | null = null;
  let lastError: WorkbenchPairingError | null = null;
  let failures = 0;

  const awaitLiveEnvironment = async () => {
    for (;;) {
      if (stopped) return null;
      const live = await liveEnvironmentId();
      if (live !== null) return live;
      await delay(REACHABILITY_INTERVAL_MS);
    }
  };

  const discardIfReplaced = async (saved: EnvironmentId | null, live: string) => {
    if (saved === null || saved === live) return saved;
    await forgetEnvironment.run(appAtomRegistry, saved);
    if (environmentId === saved) environmentId = null;
    console.warn(`[t3wb] the machine now serves environment ${live}; forgot replaced ${saved}`);
    return null;
  };

  const pair = (expected: EnvironmentId | null) => {
    pairing ??= (async () => {
      const connection = readEmbedConnection();
      if (connection === null) return;
      const live = await awaitLiveEnvironment();
      if (live === null) return;
      const target = await discardIfReplaced(expected, live);
      const code = await onNeedsPairing();
      connection.pairingCode = code;
      try {
        const result = await connectPairing.run(appAtomRegistry, {
          host: connection.httpBaseUrl,
          pairingCode: code,
          ...(target === null ? {} : { expectedEnvironmentId: target }),
        });
        if (!AsyncResult.isSuccess(result)) {
          const failure = squashAtomCommandFailure(result);
          const detail =
            failure instanceof Error
              ? failure.message
              : typeof failure === "object" && failure !== null && "detail" in failure
                ? String((failure as { detail: unknown }).detail)
                : String(failure);
          throw pairingError(`The machine did not accept the pairing code: ${detail}`);
        }
        environmentId = result.value;
        lastError = null;
        failures = 0;
        await savedSession();
      } finally {
        connection.pairingCode = null;
      }
    })()
      .catch(async (error: unknown) => {
        lastError = isPairingError(error)
          ? error
          : pairingError(error instanceof Error ? error.message : String(error));
        console.error(`[t3wb] ${lastError.message}`);
        onPairingError?.(lastError);
        failures += 1;
        await delay(Math.min(PAIRING_RETRY_MAX_MS, REACHABILITY_INTERVAL_MS * 2 ** failures));
        throw lastError;
      })
      .finally(() => {
        pairing = null;
      });
    return pairing;
  };

  const watch = async () => {
    while (!stopped) {
      await delay(WATCH_INTERVAL_MS);
      if (stopped || environmentId === null || pairing !== null) continue;
      const result = await readConnectionState.run(appAtomRegistry, environmentId);
      if (!AsyncResult.isSuccess(result)) continue;
      const state = result.value;
      if (
        state.phase === "blocked" &&
        state.lastFailure?._tag === "ConnectionBlockedError" &&
        state.lastFailure.reason === "authentication"
      ) {
        await pair(environmentId).catch(() => undefined);
      }
    }
  };

  const ready = (async () => {
    let saved = await savedSession();
    const live = await awaitLiveEnvironment();
    if (live === null) throw new Error("The workbench was unmounted.");
    if (saved !== null && (await discardIfReplaced(saved.environmentId, live)) === null) {
      saved = await savedSession();
    }
    while (saved === null || saved.token === null) {
      if (stopped) throw new Error("The workbench was unmounted.");
      await pair(saved?.environmentId ?? null).catch(() => undefined);
      saved = await savedSession();
    }
    environmentId = saved.environmentId;
    void watch();
    return saved.environmentId;
  })();

  return {
    ready,
    environmentId: () => environmentId,
    token: () => readEmbedConnection()?.token ?? null,
    lastError: () => lastError,
    stop: () => {
      stopped = true;
    },
  };
}

interface ProjectChoice {
  readonly projectId?: string;
  readonly workspaceRoot?: string;
}

async function chooseProject(
  environmentId: EnvironmentId,
  choice: ProjectChoice,
): Promise<ProjectId> {
  for (;;) {
    const snapshot = appAtomRegistry.get(environmentSnapshotAtom(environmentId));
    const projects = (snapshot?.projects ?? []).filter((project) => project.archivedAt == null);
    const chosen =
      (choice.projectId && projects.find((project) => project.id === choice.projectId)) ||
      (choice.workspaceRoot &&
        projects.find((project) => project.workspaceRoot === choice.workspaceRoot)) ||
      [...projects].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1))[0];
    if (chosen) return chosen.id;
    if (snapshot !== null && choice.projectId === undefined && choice.workspaceRoot === undefined) {
      throw new Error("The machine has no project to start a thread in.");
    }
    await delay(500);
  }
}

type ModelChoice =
  | { readonly kind: "answering"; readonly selection: ModelSelection }
  | { readonly kind: "none" }
  | { readonly kind: "loading" };

function answeringModelSelection(environmentId: EnvironmentId, projectId: ProjectId): ModelChoice {
  const config = appAtomRegistry.get(serverEnvironment.configValueAtom(environmentId));
  if (config === null) return { kind: "loading" };
  const entries = deriveProviderInstanceEntries(config.providers);
  const answers = (instanceId: string) => {
    const entry = entries.find((candidate) => candidate.instanceId === instanceId);
    return (
      entry !== undefined &&
      isProviderInstancePickerReady(entry) &&
      entry.snapshot.auth.status === "authenticated" &&
      entry.models.length > 0
    );
  };
  const stored = config.settings.defaultModelSelection;
  const preferred =
    stored === null
      ? resolveProjectDefaultProviderModelSelection(config.providers, config.settings, projectId)
      : resolveDefaultProviderModelSelection(config.providers, stored);
  if (preferred !== null && answers(preferred.instanceId)) {
    return { kind: "answering", selection: preferred };
  }
  const answering = entries.filter((entry) => answers(entry.instanceId));
  const entry = answering.find((candidate) => !candidate.isDefault) ?? answering[0];
  if (entry === undefined) return { kind: "none" };
  const model = getDefaultProviderInstanceModel(config.providers, entry.instanceId);
  return model
    ? { kind: "answering", selection: { instanceId: entry.instanceId, model } }
    : { kind: "none" };
}

async function settledModelChoice(
  environmentId: EnvironmentId,
  projectId: ProjectId,
): Promise<ModelChoice> {
  let choice = answeringModelSelection(environmentId, projectId);
  for (let attempt = 0; choice.kind === "loading" && attempt < 60; attempt += 1) {
    await delay(500);
    choice = answeringModelSelection(environmentId, projectId);
  }
  return choice;
}

async function openDraft(
  router: AppRouter,
  environmentId: EnvironmentId,
  projectId: ProjectId,
  text: string,
  choice: ModelChoice,
): Promise<{ draftId: DraftId; threadId: string }> {
  const opened = await createNewThreadHandler(router)(scopeProjectRef(environmentId, projectId), {
    replace: true,
    prompt: text,
  });
  if (opened === null) throw new Error("T3 Code could not open a new thread.");
  if (choice.kind === "answering") {
    useComposerDraftStore.getState().setModelSelection(opened.draftId, choice.selection, {
      explicit: true,
      replaceOptions: true,
    });
  }
  return opened;
}

export async function setEmbedDraft(
  router: AppRouter,
  session: EmbedSession,
  text: string,
  choice: ProjectChoice = {},
): Promise<void> {
  const environmentId = await session.ready;
  const projectId = await chooseProject(environmentId, choice);
  await openDraft(
    router,
    environmentId,
    projectId,
    text,
    await settledModelChoice(environmentId, projectId),
  );
}

export async function dispatchEmbedMessage(
  router: AppRouter,
  session: EmbedSession,
  text: string,
  options: ProjectChoice & { readonly title?: string } = {},
): Promise<{ threadId: string }> {
  const environmentId = await session.ready;
  const projectId = await chooseProject(environmentId, options);
  const choice = await settledModelChoice(environmentId, projectId);
  if (choice.kind !== "answering") {
    const draft = await openDraft(router, environmentId, projectId, text, choice);
    return { threadId: draft.threadId };
  }
  const modelSelection = choice.selection;
  const runtimeMode =
    appAtomRegistry.get(serverEnvironment.configValueAtom(environmentId))?.settings
      .defaultRuntimeMode ?? DEFAULT_RUNTIME_MODE;
  const threadId = newThreadId();
  const createdAt = new Date().toISOString();
  const title = options.title?.trim() || text.trim().split("\n")[0]!.slice(0, 80) || "New thread";
  const result = await threadEnvironment.startTurn.run(appAtomRegistry, {
    environmentId,
    input: {
      threadId,
      createdAt,
      message: { messageId: newMessageId(), role: "user", text, attachments: [] },
      modelSelection,
      ...(options.title === undefined ? { titleSeed: title } : {}),
      runtimeMode,
      interactionMode: DEFAULT_INTERACTION_MODE,
      bootstrap: {
        createThread: {
          projectId,
          title,
          modelSelection,
          runtimeMode,
          interactionMode: DEFAULT_INTERACTION_MODE,
          branch: null,
          worktreePath: null,
          createdAt,
        },
      },
    },
  });
  if (!AsyncResult.isSuccess(result)) {
    const failure = squashAtomCommandFailure(result);
    throw new Error(
      failure instanceof Error ? failure.message : "The machine did not accept the message.",
    );
  }
  await router.navigate({
    to: "/$environmentId/$threadId",
    params: buildThreadRouteParams(scopeThreadRef(environmentId, threadId)),
  });
  return { threadId };
}
