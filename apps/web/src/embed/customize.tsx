import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";

export const WORKBENCH_SLOT_IDS = [
  "sidebar-header",
  "sidebar-footer",
  "thread-header",
  "composer-footer",
  "settings-nav",
  "empty-thread",
] as const;
export type WorkbenchSlotId = (typeof WORKBENCH_SLOT_IDS)[number];

export const WORKBENCH_REGION_IDS = [
  "sidebar-utility-menu",
  "update-prompts",
  "account",
  "computer-empty-state",
  "empty-thread",
] as const;
export type WorkbenchRegionId = (typeof WORKBENCH_REGION_IDS)[number];

export interface WorkbenchSlotContext {
  readonly theme: "light" | "dark";
  readonly threadId?: string;
  readonly projectId?: string;
}

export type WorkbenchSlotRenderer = (
  element: HTMLElement,
  context: WorkbenchSlotContext,
) => () => void;

export interface WorkbenchCustomization {
  readonly hide?: ReadonlyArray<WorkbenchRegionId>;
  readonly slots?: Partial<Record<WorkbenchSlotId, WorkbenchSlotRenderer>>;
}

interface CustomizeState {
  readonly slots: Partial<Record<WorkbenchSlotId, WorkbenchSlotRenderer>>;
  readonly theme: "light" | "dark";
}

let state: CustomizeState = { slots: {}, theme: "dark" };
const listeners = new Set<() => void>();

export function configureWorkbenchCustomization(next: Partial<CustomizeState>): void {
  state = { ...state, ...next };
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function workbenchHideCss(): string {
  return WORKBENCH_REGION_IDS.map(
    (id) => `.t3wb[data-t3wb-hide~="${id}"] [data-t3wb-region="${id}"]{display:none!important}`,
  ).join("\n");
}

export function WorkbenchRegion({
  id,
  children,
}: {
  readonly id: WorkbenchRegionId;
  readonly children: ReactNode;
}) {
  return (
    <div data-t3wb-region={id} className="contents">
      {children}
    </div>
  );
}

export function WorkbenchSlot({
  id,
  threadId,
  projectId,
}: {
  readonly id: WorkbenchSlotId;
  readonly threadId?: string | null | undefined;
  readonly projectId?: string | null | undefined;
}) {
  const current = useSyncExternalStore(subscribe, () => state);
  const renderer = current.slots[id];
  const element = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = element.current;
    if (!renderer || !host) return;
    return renderer(host, {
      theme: current.theme,
      ...(threadId ? { threadId } : {}),
      ...(projectId ? { projectId } : {}),
    });
  }, [renderer, current.theme, threadId, projectId]);
  if (!renderer) return null;
  return <div ref={element} data-t3wb-slot={id} className="contents" />;
}
