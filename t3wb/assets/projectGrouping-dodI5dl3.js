import { Kl as e, Lb as t, Rb as n, bd as r, vd as i } from "./utils-1Y4QGQo8.js";
import "./projects-DaLiVUd5.js";
var a = `\0no-project`;
function o(e) {
  return {
    sidebarProjectGroupingMode: e.sidebarProjectGroupingMode,
    sidebarProjectGroupingOverrides: e.sidebarProjectGroupingOverrides,
  };
}
function s(e) {
  let t = new Set(),
    n = [];
  for (let r of e) {
    let e = r?.trim();
    e && !t.has(e) && (t.add(e), n.push(e));
  }
  return n;
}
function c(t) {
  let n = t.repositoryIdentity?.rootPath?.trim();
  if (!n) return null;
  let r = e(t.workspaceRoot),
    i = e(n);
  if (r.length === 0 || i.length === 0) return null;
  if (r === i) return ``;
  let a = `${i}${i.includes(`\\`) ? `\\` : `/`}`;
  return r.startsWith(a) ? r.slice(a.length).replaceAll(`\\`, `/`) : null;
}
function l(t, n) {
  return `${t}:${e(n)}`;
}
function u(e) {
  return l(e.environmentId, e.workspaceRoot);
}
function d(e) {
  return u(e);
}
function f(e) {
  return u(e);
}
function p(e, t) {
  return t.sidebarProjectGroupingOverrides?.[d(e)] ?? t.sidebarProjectGroupingMode;
}
function m(e, t) {
  let r = e.repositoryIdentity ? n(e.repositoryIdentity) : null;
  if (!r || r.includes(`\0`)) return null;
  if (t === `repository`) return r;
  let i = c(e);
  return i === null || i.length === 0 ? r : `${r}::${i}`;
}
function h(e, t) {
  if (t?.groupScratchProjects && e.isScratch) return a;
  let n = t?.groupingMode ?? `repository`;
  return n === `separate` ? u(e) : (m(e, n) ?? u(e) ?? r(i(e.environmentId, e.id)));
}
function g(e, t, n) {
  return h(e, { groupingMode: p(e, t), groupScratchProjects: n?.groupScratchProjects ?? !1 });
}
function _(
  e,
  t,
  n = { sidebarProjectGroupingMode: `repository`, sidebarProjectGroupingOverrides: {} },
) {
  return e === null || e === a || t.some((t) => g(t, n, { groupScratchProjects: !0 }) === e)
    ? e
    : t.some((t) => {
          if (!t.isScratch) return !1;
          let r = p(t, n);
          return u(t) === e || (r !== `separate` && m(t, r) === e);
        })
      ? a
      : e;
}
function v(e) {
  let r = s(e.members.map((e) => e.title)),
    i = s(e.members.map((e) => (e.repositoryIdentity ? t(e.repositoryIdentity) : null))),
    a = s(e.members.map((e) => e.repositoryIdentity?.name)),
    o = r[0];
  if (
    r.length === 1 &&
    o !== void 0 &&
    (e.members.some((e) => e.hasCustomTitle === !0) || (!i.includes(o) && !a.includes(o)))
  )
    return o;
  if (i.length === 1) return i[0];
  if (a.length === 1) return a[0];
  let c = e.representative.repositoryIdentity;
  return c && e.groupKey === n(c)
    ? (t(c) ?? c.name ?? e.representative.title)
    : e.representative.title;
}
function y(e) {
  let t = e.filter((e) => !e.archived);
  return [...t.filter((e) => e.pinned), ...t.filter((e) => !e.pinned)];
}
function b(e) {
  let t = Date.parse(e.updatedAt);
  if (Number.isFinite(t)) return t;
  let n = Date.parse(e.createdAt);
  return Number.isFinite(n) ? n : 0;
}
function x(e, t) {
  let n = b(t) - b(e);
  return n > 0 || (n === 0 && t.id > e.id);
}
function S(e, t) {
  if (t.repositoryIdentity !== null) return t;
  let n = null;
  for (let t of e) t.repositoryIdentity !== null && (n === null || x(n, t)) && (n = t);
  return n ?? t;
}
function C(e) {
  let t = new Map();
  for (let n of e.projects) {
    let e = u(n),
      r = t.get(e);
    r ? r.push(n) : t.set(e, [n]);
  }
  let n = new Map(),
    a = new Map();
  for (let [r, i] of t) {
    let t = i.reduce((e, t) => (x(e, t) ? t : e)),
      o = h(S(i, t), {
        groupingMode: p(t, e.settings),
        groupScratchProjects: e.groupScratchProjects ?? !1,
      });
    n.set(r, o);
    let s = { physicalProjectKey: r, project: t },
      c = a.get(o);
    c ? c.push(s) : a.set(o, [s]);
  }
  let o = new Map(),
    s = new Set();
  for (let t of e.projects) {
    let a = u(t),
      c = n.get(a) ?? g(t, e.settings, { groupScratchProjects: e.groupScratchProjects ?? !1 }),
      l = r(i(t.environmentId, t.id));
    if (s.has(l)) continue;
    s.add(l);
    let d = i(t.environmentId, t.id),
      f = o.get(c);
    f ? f.push(d) : o.set(c, [d]);
  }
  let c = e.preferredEnvironmentId ?? null;
  return Array.from(a, ([t, n]) => {
    let r = (c ? n.find((e) => e.project.environmentId === c)?.project : null) ?? n[0].project;
    return {
      key: t,
      label:
        e.groupScratchProjects && r.isScratch
          ? `No project`
          : n.length > 1
            ? v({ groupKey: t, representative: r, members: n.map((e) => e.project) })
            : r.title,
      representative: r,
      members: n,
      memberProjectRefs: o.get(t) ?? [],
      pinned: n.some((e) => e.project.pinnedAt != null),
      archived: n.every((e) => e.project.archivedAt != null),
    };
  });
}
function w(e, t) {
  let n = new Map();
  y(t).forEach((e, t) => {
    for (let r of e.memberProjectRefs) {
      let e = `${r.environmentId}\0${r.projectId}`;
      n.has(e) || n.set(e, t);
    }
  });
  let r = (e) => n.get(`${e.environmentId}\0${e.id}`) ?? t.length;
  return [...e].sort((e, t) => r(e) - r(t));
}
export { f as a, o as c, l as i, w as l, g as n, y as o, u as r, _ as s, C as t };
