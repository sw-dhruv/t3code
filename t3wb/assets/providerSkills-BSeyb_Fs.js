import {
  Bg as e,
  _h as t,
  bf as n,
  bh as r,
  gp as i,
  jh as a,
  kh as o,
  zg as s,
} from "./utils-1Y4QGQo8.js";
function c(e) {
  return e.replaceAll(`\\`, `/`);
}
function l(e) {
  let t = new Set();
  return e.filter((e) => {
    let n = e.name.trim().toLowerCase();
    return !t.has(n) && (t.add(n), !0);
  });
}
function u(e) {
  return e.enabled && e.userInvocable !== !1;
}
function d(e, t) {
  return t ? l(e.filter(u)) : [];
}
function f(e, t) {
  let n = new Set(t.map((e) => e.name.trim().toLowerCase()));
  return e.filter((e) => !n.has(e.name.trim().toLowerCase()));
}
function p(e) {
  let t = c(e.path);
  if (t.includes(`/.codex/plugins/`) || t.includes(`/.agents/plugins/`)) return `app`;
  switch (e.scope?.trim().toLowerCase()) {
    case `repo`:
    case `repository`:
      return `repo`;
    case `project`:
    case `workspace`:
    case `local`:
      return `project`;
    case `user`:
    case `personal`:
      return `personal`;
    case `system`:
      return `system`;
    case void 0:
    case ``:
      return `other`;
    default:
      return `other`;
  }
}
function m(e, t) {
  if (t) return e.workspaceSnapshots?.find((e) => e.cwd === t);
}
function h(t, n) {
  let r = t && m(t, n);
  return !(!r || e(r));
}
function g(t, n, r) {
  let i = t && m(t, n);
  return !!(i && !e(i) && s(i, r));
}
function _(e, t) {
  return m(e, t)?.skills ?? e.skills;
}
function v(e, t) {
  return m(e, t)?.slashCommands ?? e.slashCommands;
}
function y(e, t) {
  return m(e, t)?.models ?? e.models;
}
function b(e, t) {
  let n = e.map((e) => {
    let n = y(e, t);
    return n === e.models ? e : { ...e, models: n };
  });
  return n.every((t, n) => t === e[n]) ? e : n;
}
var x = 1e4,
  S = 3,
  C = {
    requestedAt: null,
    retryNotBefore: null,
    failedAttempts: 0,
    hadSnapshot: !1,
    snapshotPending: !1,
  };
function w(t, n, r, i) {
  let a = h(n, r),
    o = n && m(n, r),
    s = !!(o && e(o)),
    c = t.hadSnapshot && !a,
    l = c ? null : t.requestedAt,
    u = c || (t.retryNotBefore !== null && i >= t.retryNotBefore) ? null : t.retryNotBefore,
    d = {
      requestedAt: l,
      retryNotBefore: u,
      failedAttempts: c || (l !== null && i - l >= 3e5) ? 0 : t.failedAttempts,
      hadSnapshot: a,
      snapshotPending: s,
    };
  return (l === null || i - l >= 3e5) && !g(n, r, i) && u === null
    ? { state: { ...d, requestedAt: i }, refresh: !0, recheckAt: null }
    : { state: d, refresh: !1, recheckAt: s ? u : null };
}
function T(e, t, n, r = x) {
  if (e.requestedAt !== t) return e;
  let i = e.failedAttempts + 1;
  return i >= S
    ? { ...e, failedAttempts: i }
    : { ...e, requestedAt: null, retryNotBefore: r === 0 ? null : n + r, failedAttempts: i };
}
function E(e) {
  return (
    e !== void 0 &&
    (e.requestedAt !== null || e.snapshotPending) &&
    !e.hadSnapshot &&
    e.failedAttempts < S
  );
}
function D(t, n) {
  let r = t && m(t, n);
  return r ? (e(r) ? `pending` : `complete`) : `absent`;
}
function O(e) {
  let s = t((t) => {
    let { environmentId: s, instanceId: c, cwd: l } = t,
      u = `${s}:${c}:${l}`,
      d = (e) => e?.find((e) => e.instanceId === c),
      f = r((t) => D(d(t(e.providers(s))), l)).pipe(o(`provider-workspace-snapshot-status:${u}`)),
      p = a(
        (t) => {
          t(f);
          let r = d(t.once(e.providers(s))),
            a = Date.now(),
            o = t.self(),
            u = w(o._tag === `Some` ? o.value : C, r, l, a);
          if (
            (u.recheckAt !== null &&
              t.addFinalizer(i(u.recheckAt).subscribe(() => t.refreshSelf())),
            !u.refresh)
          )
            return u.state;
          let _ = t.registry,
            v = (e) => {
              let t = _.getNodes().get(p);
              t === void 0 || t.canBeRemoved || _.set(p, (t) => T(t, a, Date.now(), e));
            },
            y = () => v();
          return (
            n(
              _,
              e.refreshProviders,
              { environmentId: s, input: { instanceId: c, cwd: l } },
              { reportFailure: !1 },
            ).then((t) => {
              let n = t._tag === `Success` ? d(t.value.providers) : void 0,
                i = n && m(n, l),
                a = Date.now();
              if (!h(n, l) || (!g(n, l, a) && i?.checkedAt === (r && m(r, l))?.checkedAt))
                return y();
              h(d(_.get(e.providers(s))), l) || v(0);
            }, y),
            u.state
          );
        },
        (e, t) => {
          (e.setSelf(t(e.get(p))), e.refreshSelf());
        },
      ).pipe(o(`provider-workspace-snapshot-refresh:${u}`));
    return p;
  });
  return (e) => s({ environmentId: e.environmentId, instanceId: e.instanceId, cwd: e.cwd });
}
export { u as a, _ as c, f as i, v as l, l as n, E as o, d as r, p as s, O as t, b as u };
