import { su as e } from "./utils-1Y4QGQo8.js";
var t = {
    working: `Working`,
    approval: `Needs approval`,
    input: `Needs your input`,
    done: `Done`,
    failed: `Failed`,
    stopped: `Stopped`,
  },
  n = new Set([`preparing`, `starting`, `running`, `waiting`]),
  r = new Set([`queued`, `preparing`, `starting`]);
function i(e) {
  switch (e) {
    case `completed`:
      return t.done;
    case `failed`:
      return t.failed;
    case `interrupted`:
    case `cancelled`:
      return t.stopped;
    default:
      return null;
  }
}
function a(e, t) {
  return t !== null && (e?.runId !== t.runId || e.status !== t.status);
}
function o(t, n) {
  if (t?.status !== `cancelled` || t.startedAt !== null) return t;
  let r = e(n);
  return r === null ? null : { runId: r.id, status: r.status };
}
function s(e, a) {
  let o = a.status === `idle`,
    s = o && !r.has(a.runStatus) ? a.runId : (e?.idleRunId ?? null),
    c = !o && n.has(a.runStatus) && a.runId !== s ? a.runId : null;
  if (e === null)
    return {
      memory: {
        snapshot: a,
        turnRunId: o ? null : (c ?? `unknown`),
        settledRunId: i(a.runStatus) === null ? null : a.runId,
        idleRunId: s,
      },
      announcement: null,
    };
  let l = { ...e, snapshot: a, idleRunId: s },
    { turnRunId: u } = e;
  if (!o) {
    let n = u === null || (c !== null && u !== `unknown` && c !== u),
      r = n || u === `unknown` ? (c ?? `unknown`) : u,
      i =
        a.status === `approval`
          ? e.snapshot.status === `approval` && e.snapshot.requestId === a.requestId
            ? null
            : t.approval
          : a.status === `input`
            ? e.snapshot.status === `input` && e.snapshot.requestId === a.requestId
              ? null
              : t.input
            : n
              ? t.working
              : null;
    return { memory: { ...l, turnRunId: r }, announcement: i };
  }
  let d = i(a.runStatus);
  if (u === null) {
    let t = d === null ? e.settledRunId : a.runId;
    return { memory: { ...l, settledRunId: t }, announcement: null };
  }
  return a.runStatus === `rolled_back`
    ? { memory: { ...l, turnRunId: null, settledRunId: a.runId }, announcement: null }
    : d === null
      ? { memory: l, announcement: null }
      : a.runId === e.settledRunId
        ? { memory: { ...l, turnRunId: null }, announcement: null }
        : u === `unknown` && a.runId === e.idleRunId
          ? { memory: { ...l, settledRunId: a.runId }, announcement: null }
          : { memory: { ...l, turnRunId: null, settledRunId: a.runId }, announcement: d };
}
export { i as a, s as i, o as n, a as r, t };
