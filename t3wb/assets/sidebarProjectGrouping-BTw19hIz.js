import { r as e, s as t, t as n } from "./projectGrouping-dodI5dl3.js";
var r = {
  repository: `Group by repository`,
  repository_path: `Group by repository path`,
  separate: `Keep separate`,
};
function i(e, t, n) {
  let r = { ...e };
  return (n === `inherit` ? delete r[t] : (r[t] = n), r);
}
function a(e) {
  let t = new Set();
  for (let n of e)
    for (let e of n.memberProjects) if ((t.add(e.environmentId), t.size > 1)) return !0;
  return !1;
}
function o(t, n, r, i) {
  if (!t.isScratch) return t.projectKey;
  let a =
    t.memberProjects.find((e) => e.environmentId === i?.environmentId && e.id === i.projectId) ??
    t.memberProjects.find((e) => e.environmentId === i?.environmentId) ??
    t;
  return l({ projects: r, settings: n, primaryEnvironmentId: null }).get(e(a)) ?? t.projectKey;
}
function s(e) {
  return e.key === null
    ? null
    : ((
        e.groups.find((t) => t.projectKey === e.key) ??
        e.groups.find((n) => n.isScratch && t(e.key, n.memberProjects, e.settings) === n.projectKey)
      )?.projectKey ?? (e.canClearMissingScope ? null : e.key));
}
function c(e) {
  return [...new Set(e.keys.flatMap((t) => s({ ...e, key: t }) ?? []))];
}
function l(e) {
  let t = new Map(),
    r = n({
      projects: e.projects,
      settings: e.settings,
      preferredEnvironmentId: e.primaryEnvironmentId,
    });
  for (let e of r) for (let n of e.members) t.set(n.physicalProjectKey, e.key);
  return t;
}
function u(e) {
  return n({
    projects: e.projects,
    groupScratchProjects: e.groupScratchProjects ?? !1,
    settings: e.settings,
    preferredEnvironmentId: e.primaryEnvironmentId,
  }).map((t) => {
    let n = t.members.map(({ physicalProjectKey: t, project: n }) => ({
        ...n,
        physicalProjectKey: t,
        environmentLabel: e.resolveEnvironmentLabel(n.environmentId),
      })),
      r =
        n.find(
          (e) => e.environmentId === t.representative.environmentId && e.id === t.representative.id,
        ) ?? n[0],
      i =
        e.primaryEnvironmentId !== null &&
        n.some((t) => t.environmentId === e.primaryEnvironmentId),
      a =
        e.primaryEnvironmentId !== null &&
        n.some((t) => t.environmentId !== e.primaryEnvironmentId),
      o = n.filter(
        (t) => e.primaryEnvironmentId !== null && t.environmentId !== e.primaryEnvironmentId,
      ),
      s = o
        .flatMap((e) => (e.environmentLabel ? [e.environmentLabel] : []))
        .filter((e, t, n) => n.indexOf(e) === t),
      c = e.isDesktopLocalEnvironment ?? (() => !1),
      l = e.isWslEnvironment ?? (() => !1),
      u = o.length > 0 && o.every((e) => c(e.environmentId)),
      d = o.length > 0 && o.every((e) => l(e.environmentId));
    return {
      ...r,
      projectKey: t.key,
      displayName: t.label,
      groupedProjectCount: n.length,
      environmentPresence: i && a ? `mixed` : a ? `remote-only` : `local-only`,
      allRemoteMembersAreDesktopLocal: u,
      allRemoteMembersAreWsl: d,
      memberProjects: n,
      memberProjectRefs: t.memberProjectRefs,
      remoteEnvironmentLabels: s,
      pinned: t.pinned,
      archived: t.archived,
    };
  });
}
function d(e) {
  let t = e.preferredProjectRef,
    n = e.groups.flatMap((e) => {
      let n = t
          ? e.memberProjectRefs.some(
              (e) => e.environmentId === t.environmentId && e.projectId === t.projectId,
            )
          : !1,
        r =
          (t
            ? (e.memberProjects.find(
                (e) => e.environmentId === t.environmentId && e.id === t.projectId,
              ) ?? e.memberProjects.find((e) => e.environmentId === t.environmentId))
            : null) ??
          e.memberProjects.find((t) => t.environmentId === e.environmentId && t.id === e.id) ??
          e.memberProjects[0];
      return r ? [{ group: e, targetProject: r, isPreferred: n }] : [];
    }),
    r = n.find((e) => e.isPreferred);
  return r ? [r, ...n.filter((e) => e !== r)] : n;
}
export { o as a, i as c, u as i, l as n, a as o, d as r, c as s, r as t };
