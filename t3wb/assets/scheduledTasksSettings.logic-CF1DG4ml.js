import {
  Cg as e,
  Dy as t,
  Sg as n,
  XS as r,
  jC as i,
  lw as a,
  ow as o,
  rC as s,
  rO as c,
  xg as l,
  yg as u,
} from "./utils-1Y4QGQo8.js";
import { tn as d } from "./themePalette-9POlM2pJ.js";
var f = `Handle this webhook:
{{body}}`;
function p(e) {
  if (e.trim() === ``) return null;
  let t = Number(e.trim());
  return Number.isInteger(t) && t > 0 && t <= 1440 ? t : void 0;
}
var m = [
    { op: `equals`, label: `equals` },
    { op: `notEquals`, label: `does not equal` },
    { op: `in`, label: `is one of` },
    { op: `startsWith`, label: `starts with` },
    { op: `exists`, label: `exists` },
  ],
  h = 0,
  g = () => `filter-${++h}`;
function _() {
  return { id: g(), path: ``, op: `equals`, value: `` };
}
function v(e, t) {
  return e.filter((e) => e.id !== t);
}
function y(e) {
  return (e ?? []).map((e) => ({
    id: g(),
    path: e.path,
    op: e.op,
    value: e.op === `exists` ? `` : e.op === `in` ? e.value.join(`, `) : e.value,
  }));
}
var b = i(l);
function x(e) {
  if (e.length > 16) return { error: `Use at most 16 filters.` };
  let t = [];
  for (let [n, r] of e.entries()) {
    let e = r.path.trim(),
      i = b(
        r.op === `exists`
          ? { path: e, op: r.op }
          : r.op === `in`
            ? {
                path: e,
                op: r.op,
                value: r.value
                  .split(`,`)
                  .map((e) => e.trim())
                  .filter((e) => e !== ``),
              }
            : { path: e, op: r.op, value: r.value },
      );
    if (c(i))
      return {
        error: `Filter ${n + 1} needs a path under body, headers or query${r.op === `exists` ? `.` : r.op === `in` ? `, and at least one value.` : `, and a value.`}`,
      };
    t.push(i.value);
  }
  return { filters: t };
}
function S(e, t) {
  return (
    e.length !== t.length ||
    e.some(
      (e, n) =>
        e.path !== t[n]?.path ||
        e.op !== t[n]?.op ||
        (e.op !== `exists` && e.value !== t[n]?.value),
    )
  );
}
function C(e, t) {
  if (e !== void 0) {
    if (e === `Etc/UTC` || e === `UTC` || e === `GMT`) return `UTC`;
    try {
      return new Intl.DateTimeFormat(`en-US`, {
        timeZone: e,
        timeZoneName: t ? `short` : `shortGeneric`,
      })
        .formatToParts(t ? a(o(t)) : void 0)
        .find((e) => e.type === `timeZoneName`)?.value;
    } catch {
      return;
    }
  }
}
var w = [`Sun`, `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`],
  T = new Intl.DateTimeFormat(void 0, { dateStyle: `medium`, timeStyle: `short` });
function E(e, t, n) {
  if (e.type === `webhook`) return `On webhook`;
  if (e.type === `once`) return `Once, ${T.format(new Date(e.runAt))}`;
  if (e.type === `interval`) {
    let t = e.everyMs / 6e4;
    return Number.isInteger(t) ? `Every ${t} min` : `Every ${Math.round(e.everyMs / 1e3)} sec`;
  }
  let r = e.weekdays ?? [],
    i =
      r.length === 0
        ? `Daily`
        : r.length === 5 && r.every((e) => e >= 1 && e <= 5)
          ? `Weekdays`
          : r.map((e) => w[e]).join(`, `),
    a = C(t, n);
  return `${i} at ${e.timeOfDay}${a === void 0 ? `` : ` ${a}`}`;
}
function D(e, t, n) {
  return e.kind === `unavailable` || !e.environmentIds.includes(t)
    ? !1
    : e.kind === `project` || e.kind === `checkout`
      ? e.members.some((e) => e.environmentId === t && e.id === n)
      : !0;
}
function O(e) {
  return {
    ...(typeof e.environmentId == `string` && e.environmentId.trim()
      ? { environmentId: r.make(e.environmentId) }
      : {}),
    ...(typeof e.taskId == `string` && e.taskId.trim() ? { taskId: s.make(e.taskId) } : {}),
  };
}
var k = {
  signatureHeader: `x-hub-signature-256`,
  signatureEncoding: `hex`,
  signaturePrefix: `sha256=`,
};
function A(e) {
  let t = (e) => String(e).padStart(2, `0`);
  return `${e.getFullYear()}-${t(e.getMonth() + 1)}-${t(e.getDate())}T${t(e.getHours())}:${t(e.getMinutes())}`;
}
function j(e) {
  if (e.scheduleMode === `once`) {
    let t = new Date(e.runAt);
    return Number.isNaN(t.getTime())
      ? [{ title: `Invalid run time`, description: `Pick a date and time.` }]
      : A(t) === e.runAt
        ? []
        : [
            {
              title: `Invalid run time`,
              description: `That time does not exist in your time zone.`,
            },
          ];
  }
  if (e.scheduleMode === `fixed` && !e.timeOfDay)
    return [{ title: `Invalid run time`, description: `Pick a time.` }];
  if (e.scheduleMode !== `webhook`) return [];
  if (p(e.maxDeliveryAgeMinutes) === void 0)
    return [
      {
        title: `Invalid age limit`,
        description: `Enter whole minutes from 1 to ${u}, or leave it blank.`,
      },
    ];
  let t = [];
  for (let [r, i] of [
    [`Duplicate request key`, e.replayKey],
    [`Coalesce key`, e.coalesceKey],
  ])
    i.trim() &&
      !n(i.trim()) &&
      t.push({
        title: `Invalid webhook settings`,
        description: `${r} must contain a valid request placeholder.`,
      });
  let r = e.coalesceWindowSeconds.trim();
  return (
    r &&
      (!Number.isInteger(Number(r)) || Number(r) < 10 || Number(r) > 3600) &&
      t.push({
        title: `Invalid webhook settings`,
        description: `Coalesce window must be whole seconds from 10 to 3600.`,
      }),
    t
  );
}
function M(e) {
  return e.outcome === `accepted`
    ? e.pendingWindow
      ? `Opened window`
      : `Ran`
    : ({
        dispatch_failed: `Run failed`,
        duplicate: `Duplicate`,
        coalesced: `Coalesced`,
        filtered: `Filtered`,
        rejected_signature: `Bad signature`,
        disabled: `Task paused`,
        rate_limited: `Rate limited`,
        expired: `Too old`,
      }[e.outcome] ?? e.outcome.replaceAll(`_`, ` `));
}
function N(e) {
  if (j(e).length > 0) return null;
  if (e.scheduleMode === `once`) {
    let t = e.savedRunAt ? new Date(e.savedRunAt) : null;
    if (t !== null && A(t) === e.runAt) return { type: `once`, runAt: e.savedRunAt };
    let n = t === null ? null : new Date(Date.parse(`${e.runAt}Z`) + t.getTimezoneOffset() * 6e4);
    return {
      type: `once`,
      runAt: n !== null && A(n) === e.runAt ? n.toISOString() : new Date(e.runAt).toISOString(),
    };
  }
  if (e.scheduleMode === `webhook`) {
    let t = p(e.maxDeliveryAgeMinutes),
      n = e.replayKey.trim(),
      r = e.coalesceKey.trim(),
      i = e.coalesceWindowSeconds.trim() ? Number(e.coalesceWindowSeconds) : void 0;
    if (t === void 0) return null;
    let a = x(e.filters);
    if (!(`filters` in a)) return null;
    let o = e.signatureSecret.trim();
    return {
      type: `webhook`,
      signature: e.signatureEnabled
        ? {
            header: e.signatureHeader.trim(),
            encoding: e.signatureEncoding,
            prefix: e.signaturePrefix,
            ...(o ? { secret: o } : {}),
          }
        : null,
      maxDeliveryAgeMinutes: t,
      ...(n || r || i !== void 0
        ? {
            dedupe: {
              ...(n ? { replayKey: n } : {}),
              ...(r ? { coalesceKey: r } : {}),
              ...(i === void 0 ? {} : { coalesceWindowSeconds: i }),
            },
          }
        : { dedupe: {} }),
      ...(S(e.savedFilters, e.filters) ? { filters: a.filters } : {}),
    };
  }
  if (e.scheduleMode === `interval`)
    return { type: `interval`, everyMs: Math.round(Number(e.intervalMinutes) * 6e4) };
  let t = e.weekdays.size === 0 || e.weekdays.size === 7;
  return {
    type: `fixed_time`,
    timeOfDay: e.timeOfDay,
    ...(t ? {} : { weekdays: [...e.weekdays].toSorted() }),
  };
}
function P(t) {
  let n = t.schedule,
    r = y(n.type === `webhook` ? n.filters : void 0),
    i =
      n.type === `fixed_time` && n.weekdays && n.weekdays.length > 0
        ? new Set(n.weekdays)
        : new Set([0, 1, 2, 3, 4, 5, 6]);
  return {
    editingId: t.id,
    title: t.title,
    prompt: t.prompt,
    enabled: t.enabled,
    scheduleMode: n.type === `fixed_time` ? `fixed` : n.type,
    intervalMinutes: n.type === `interval` ? String(Math.max(1, n.everyMs / 6e4)) : `15`,
    timeOfDay: n.type === `fixed_time` ? n.timeOfDay.padStart(5, `0`) : `09:00`,
    runAt: n.type === `once` ? A(new Date(n.runAt)) : ``,
    savedRunAt: n.type === `once` ? n.runAt : ``,
    weekdays: i,
    projectId: t.projectId,
    threadId: t.threadId ?? ``,
    threadMode: e(t),
    workspaceMode: t.workspaceStrategy.type,
    baseRef: t.workspaceStrategy.type === `worktree` ? t.workspaceStrategy.baseRef : `main`,
    startFromOrigin:
      t.workspaceStrategy.type === `worktree` ? (t.workspaceStrategy.startFromOrigin ?? !1) : !0,
    existingWorktreePath:
      t.workspaceStrategy.type === `existing_worktree` ? t.workspaceStrategy.worktreePath : ``,
    modelKey: `${t.modelSelection.instanceId}:${t.modelSelection.model}`,
    runtimeMode: t.runtimeMode,
    interactionMode: t.interactionMode,
    baseModelSelection: t.modelSelection,
    ...(n.type === `webhook` && n.signature !== null
      ? {
          signatureEnabled: !0,
          signatureHeader: n.signature.header,
          signatureEncoding: n.signature.encoding,
          signaturePrefix: n.signature.prefix,
        }
      : { signatureEnabled: !1, ...k }),
    signatureSecret: ``,
    replayKey: n.type === `webhook` ? (n.dedupe?.replayKey ?? ``) : ``,
    coalesceKey: n.type === `webhook` ? (n.dedupe?.coalesceKey ?? ``) : ``,
    coalesceWindowSeconds:
      n.type === `webhook` && n.dedupe?.coalesceWindowSeconds !== void 0
        ? String(n.dedupe.coalesceWindowSeconds)
        : ``,
    maxDeliveryAgeMinutes:
      n.type === `webhook` && n.maxDeliveryAgeMinutes != null
        ? String(n.maxDeliveryAgeMinutes)
        : ``,
    filters: r,
    savedFilters: r,
  };
}
function F(e, t) {
  return {
    ...e,
    threadId: t.id,
    projectId: t.projectId,
    threadMode: e.threadMode === `new_thread` ? `continue` : e.threadMode,
  };
}
function I(e) {
  return e.threadId
    ? {
        ...e,
        threadId: ``,
        ...(e.workspaceMode === `root` ? { workspaceMode: `worktree`, startFromOrigin: !0 } : {}),
      }
    : e;
}
function L(e, t) {
  return t === e.projectId ? e : { ...I(e), projectId: t };
}
function R(e, n) {
  let r = n.query.trim().toLocaleLowerCase();
  return e
    .filter(
      (e) =>
        e.environmentId === n.environmentId &&
        e.projectId === n.projectId &&
        e.id !== n.currentThreadId &&
        e.archivedAt === null &&
        t(e.lineage) &&
        e.title.toLocaleLowerCase().includes(r),
    )
    .toSorted((e, t) => t.updatedAt.localeCompare(e.updatedAt));
}
function z(e, t, n) {
  let r = n.filter(
      (e) =>
        e.enabled && e.installed && e.isAvailable && e.snapshot.auth.status !== `unauthenticated`,
    ),
    i = d(e, t?.id ?? null, t).settings.defaultModelSelection;
  for (let t of [i, e.defaultModelSelection])
    if (
      t &&
      r.some(
        (e) =>
          e.instanceId === t.instanceId &&
          e.models.find((e) => e.slug === t.model)?.isLegacy !== !0,
      )
    )
      return t;
  let a = r.flatMap((e) =>
      e.models.filter((e) => !e.isLegacy).map((t) => ({ instanceId: e.instanceId, model: t })),
    ),
    o = a.find(({ model: e }) => e.isDefault) ?? a[0];
  return o ? { instanceId: o.instanceId, model: o.model.slug } : null;
}
function B(e, t) {
  let n = e.filter((e) => e.archivedAt == null),
    r = t.kind === `project` || t.kind === `checkout`;
  return (n.find((e) => e.pinnedAt != null) ?? n[0] ?? (r ? e[0] : void 0))?.id ?? ``;
}
export {
  v as S,
  C as _,
  D as a,
  _ as b,
  N as c,
  R as d,
  P as f,
  M as g,
  O as h,
  B as i,
  E as l,
  I as m,
  w as n,
  F as o,
  A as p,
  L as r,
  j as s,
  k as t,
  z as u,
  f as v,
  x,
  m as y,
};
