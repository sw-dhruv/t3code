import { J as e, Kl as t, LC as n, Qy as r, ot as i } from "./utils-1Y4QGQo8.js";
import "./projects-DaLiVUd5.js";
var a = `t3code:ui-state:v1`,
  o = 2,
  s = [
    `t3code:renderer-state:v8`,
    `t3code:renderer-state:v7`,
    `t3code:renderer-state:v6`,
    `t3code:renderer-state:v5`,
    `t3code:renderer-state:v4`,
    `t3code:renderer-state:v3`,
    `codething:renderer-state:v4`,
    `codething:renderer-state:v3`,
    `codething:renderer-state:v2`,
    `codething:renderer-state:v1`,
  ],
  c = {
    projectExpandedById: {},
    projectOrder: [],
    sidebarProjectScopeKeys: [],
    threadLastVisitedAtById: {},
    threadChangedFilesExpandedById: {},
    defaultAdvertisedEndpointKey: null,
    pullRequestMergeMethod: `merge`,
  },
  l = `legacy-project-cwd:`,
  u = `legacy-project-expansion-default`,
  d = !1;
function f(e) {
  return `${l}${t(e)}`;
}
function p(e) {
  return Array.isArray(e)
    ? [...new Set(e.filter((e) => typeof e == `string` && e.length > 0))]
    : [];
}
function m(e) {
  return !e || typeof e != `object`
    ? {}
    : Object.fromEntries(
        Object.entries(e).filter((e) => e[0].length > 0 && typeof e[1] == `boolean`),
      );
}
function h(e) {
  return typeof e == `string` && e.length > 0 ? e : null;
}
var g = n(r);
function _(e) {
  return !e || typeof e != `object`
    ? {}
    : Object.fromEntries(
        Object.entries(e).filter(
          (e) =>
            e[0].length > 0 &&
            typeof e[1] == `string` &&
            e[1].length > 0 &&
            Number.isFinite(Date.parse(e[1])),
        ),
      );
}
function v(e) {
  return {
    projectExpandedById:
      e.projectExpandedById === void 0
        ? (() => {
            let t = {},
              n = p(e.collapsedProjectCwds),
              r = p(e.expandedProjectCwds);
            for (let e of n) t[f(e)] = !1;
            for (let e of r) t[f(e)] = !0;
            return (!Array.isArray(e.collapsedProjectCwds) && r.length > 0 && (t[u] = !1), t);
          })()
        : m(e.projectExpandedById),
    projectOrder: e.projectOrder === void 0 ? p(e.projectOrderCwds).map(f) : p(e.projectOrder),
    threadLastVisitedAtById: _(e.threadLastVisitedAtById),
    threadChangedFilesExpandedById:
      e.threadChangedFilesExpansionVersion === o ? b(e.threadChangedFilesExpandedById) : {},
    defaultAdvertisedEndpointKey: h(e.defaultAdvertisedEndpointKey),
    sidebarProjectScopeKeys: p(e.sidebarProjectScopeKeys ?? [e.sidebarProjectScopeKey]),
    pullRequestMergeMethod: g(e.pullRequestMergeMethod)
      ? e.pullRequestMergeMethod
      : c.pullRequestMergeMethod,
  };
}
function y() {
  if (typeof window > `u`) return c;
  try {
    let e = window.localStorage.getItem(a);
    if (!e) {
      for (let e of s) {
        let t = window.localStorage.getItem(e);
        if (t) return v(JSON.parse(t));
      }
      return c;
    }
    return v(JSON.parse(e));
  } catch {
    return c;
  }
}
function b(e) {
  if (!e || typeof e != `object`) return {};
  let t = {};
  for (let [n, r] of Object.entries(e)) {
    if (!n || !r || typeof r != `object`) continue;
    let e = {};
    for (let [t, n] of Object.entries(r)) t && typeof n == `boolean` && (e[t] = n);
    Object.keys(e).length > 0 && (t[n] = e);
  }
  return t;
}
function x(e) {
  if (typeof window < `u`)
    try {
      if (
        (window.localStorage.setItem(
          a,
          JSON.stringify({
            projectExpandedById: e.projectExpandedById,
            projectOrder: e.projectOrder,
            threadLastVisitedAtById: e.threadLastVisitedAtById,
            defaultAdvertisedEndpointKey: e.defaultAdvertisedEndpointKey,
            sidebarProjectScopeKeys: e.sidebarProjectScopeKeys,
            sidebarProjectScopeKey:
              e.sidebarProjectScopeKeys.length === 1
                ? (e.sidebarProjectScopeKeys[0] ?? null)
                : null,
            threadChangedFilesExpansionVersion: o,
            threadChangedFilesExpandedById: e.threadChangedFilesExpandedById,
            pullRequestMergeMethod: e.pullRequestMergeMethod,
          }),
        ),
        !d)
      ) {
        d = !0;
        for (let e of s) window.localStorage.removeItem(e);
      }
    } catch {}
}
var S = new e(x, { wait: 500 });
function C(e, t, n) {
  let r = Date.parse(n);
  if (!Number.isFinite(r)) return e;
  let i = e.threadLastVisitedAtById[t],
    a = i ? Date.parse(i) : NaN;
  return Number.isFinite(a) && Number.isFinite(r) && a >= r
    ? e
    : { ...e, threadLastVisitedAtById: { ...e.threadLastVisitedAtById, [t]: n } };
}
function w(e, t, n) {
  if (!n) return e;
  let r = Date.parse(n);
  if (Number.isNaN(r)) return e;
  let i = new Date(r - 1).toISOString();
  return e.threadLastVisitedAtById[t] === i
    ? e
    : { ...e, threadLastVisitedAtById: { ...e.threadLastVisitedAtById, [t]: i } };
}
function T(e, t, n, r) {
  let i = e.threadChangedFilesExpandedById[t] ?? {};
  return i[n] === r
    ? e
    : {
        ...e,
        threadChangedFilesExpandedById: {
          ...e.threadChangedFilesExpandedById,
          [t]: { ...i, [n]: r },
        },
      };
}
function E(e, t) {
  let n = t && t.length > 0 ? t : null;
  return e.defaultAdvertisedEndpointKey === n ? e : { ...e, defaultAdvertisedEndpointKey: n };
}
function D(e, t) {
  let n = p(t);
  return n.length === e.sidebarProjectScopeKeys.length &&
    n.every((t, n) => t === e.sidebarProjectScopeKeys[n])
    ? e
    : { ...e, sidebarProjectScopeKeys: n };
}
function O(e, t) {
  return e.pullRequestMergeMethod === t ? e : { ...e, pullRequestMergeMethod: t };
}
function k(e, t) {
  for (let n of t) {
    let t = e[n];
    if (t !== void 0) return t;
  }
  return e[u] ?? !0;
}
function A(e, t, n) {
  let r = (typeof t == `string` ? [t] : t).filter((t) => e.projectExpandedById[t] !== n);
  if (r.length === 0) return e;
  let i = { ...e.projectExpandedById };
  for (let e of r) i[e] = n;
  return { ...e, projectExpandedById: i };
}
function j(e, t, n, r) {
  if (n.length === 0) return e;
  let i = new Set(n),
    a = new Set(r);
  if (n.every((e) => a.has(e))) return e;
  let o = t.findIndex((e) => a.has(e));
  if (o < 0) return e;
  let s = [...t],
    c = [],
    l = 0;
  for (let e = s.length - 1; e >= 0; e--)
    i.has(s[e]) && (c.unshift(s.splice(e, 1)[0]), e < o && l++);
  if (c.length === 0) return e;
  let u = o - Math.max(0, l - 1);
  return (s.splice(u, 0, ...c), { ...e, projectOrder: s });
}
var M = i((e) => ({
  ...y(),
  markThreadVisited: (t, n) => e((e) => C(e, t, n)),
  markThreadUnread: (t, n) => e((e) => w(e, t, n)),
  setThreadChangedFilesExpanded: (t, n, r) => e((e) => T(e, t, n, r)),
  setDefaultAdvertisedEndpointKey: (t) => e((e) => E(e, t)),
  setSidebarProjectScopeKeys: (t) => e((e) => D(e, t)),
  setPullRequestMergeMethod: (t) => e((e) => O(e, t)),
  setProjectExpanded: (t, n) => e((e) => A(e, t, n)),
  reorderProjects: (t, n, r) => e((e) => j(e, t, n, r)),
}));
(M.subscribe((e) => S.maybeExecute(e)),
  typeof window < `u` &&
    typeof window.addEventListener == `function` &&
    window.addEventListener(`beforeunload`, () => {
      S.flush();
    }));
export { k as n, M as r, f as t };
