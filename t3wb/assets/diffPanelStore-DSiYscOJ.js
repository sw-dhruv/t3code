import { at as e, it as t, ot as n, q as r, xd as i } from "./utils-1Y4QGQo8.js";
import { r as a } from "./itemDetail-CvvbWehg.js";
var o = { kind: `branch`, baseRef: null };
function s(e) {
  return e?.trim() || null;
}
function c(e, t) {
  let n = e.byThreadKey[t];
  return n?.kind === `branch` || n?.kind === `commit`
    ? n.baseRef
    : (e.branchBaseRefByThreadKey[t] ?? null);
}
var l = n()(
    e(
      (e) => ({
        byThreadKey: {},
        branchBaseRefByThreadKey: {},
        selectGitScope: (t, n) =>
          e((e) => {
            let r = i(t),
              a = e.byThreadKey[r],
              o = c(e, r);
            return {
              byThreadKey: {
                ...e.byThreadKey,
                [r]: n === `branch` ? { kind: `branch`, baseRef: o } : { kind: `unstaged` },
              },
              branchBaseRefByThreadKey:
                a?.kind === `branch` || a?.kind === `commit`
                  ? { ...e.branchBaseRefByThreadKey, [r]: a.baseRef }
                  : e.branchBaseRefByThreadKey,
            };
          }),
        selectBranchBaseRef: (t, n) =>
          e((e) => {
            let r = i(t),
              a = s(n);
            return {
              byThreadKey: { ...e.byThreadKey, [r]: { kind: `branch`, baseRef: a } },
              branchBaseRefByThreadKey: { ...e.branchBaseRefByThreadKey, [r]: a },
            };
          }),
        selectToolCall: (t, n) =>
          e((e) => ({ byThreadKey: { ...e.byThreadKey, [i(t)]: { kind: `tool-call`, ...n } } })),
        selectTurn: (t, n, r) =>
          e((e) => {
            let a = i(t),
              o = e.byThreadKey[a];
            return {
              byThreadKey: {
                ...e.byThreadKey,
                [a]: {
                  kind: `turn`,
                  turnId: n,
                  filePath: r ?? null,
                  revealRequestId: o?.kind === `turn` ? o.revealRequestId + 1 : 1,
                },
              },
            };
          }),
        selectCommit: (t, n) =>
          e((e) => {
            let r = i(t),
              a = c(e, r);
            return {
              byThreadKey: { ...e.byThreadKey, [r]: { kind: `commit`, sha: n, baseRef: a } },
              branchBaseRefByThreadKey: { ...e.branchBaseRefByThreadKey, [r]: a },
            };
          }),
        reconcileTurnSelection: (t, n) =>
          e((e) => {
            let r = i(t),
              a = e.byThreadKey[r],
              o = n[0];
            return a?.kind !== `turn` || o === void 0 || n.includes(a.turnId)
              ? e
              : { byThreadKey: { ...e.byThreadKey, [r]: { ...a, turnId: o } } };
          }),
        removeThread: (t) =>
          e((e) => {
            let n = i(t);
            if (!(n in e.byThreadKey) && !(n in e.branchBaseRefByThreadKey)) return e;
            let { [n]: r, ...a } = e.byThreadKey,
              { [n]: o, ...s } = e.branchBaseRefByThreadKey;
            return { byThreadKey: a, branchBaseRefByThreadKey: s };
          }),
      }),
      {
        name: `t3code:diff-panel-state:v1`,
        version: 2,
        storage: t(() => r(typeof window < `u` ? window.localStorage : void 0)),
        partialize: (e) => ({
          byThreadKey: e.byThreadKey,
          branchBaseRefByThreadKey: e.branchBaseRefByThreadKey,
        }),
      },
    ),
  ),
  u = n()((e) => ({
    collapsedFileKeysByScopeKey: {},
    updateCollapsedFileKeys: (t, n, r) =>
      e((e) => {
        let i = e.collapsedFileKeysByScopeKey[t] ?? n,
          a = r(i);
        return a === i
          ? e
          : { collapsedFileKeysByScopeKey: { ...e.collapsedFileKeysByScopeKey, [t]: a } };
      }),
    ignoreWhitespace: null,
    setIgnoreWhitespace: (t) => e({ ignoreWhitespace: t }),
  }));
function d(e, t) {
  return t ? (e[i(t)] ?? o) : o;
}
function f(e, t) {
  return t ? c(e, i(t)) : null;
}
function p(e, t) {
  let n = t.find((t) => t.sourceThreadId === e.threadId && t.sourceItemId === e.itemId);
  if (n?.item.type !== `file_change`) return e;
  let r = a(n.item);
  return r === e.revision ? e : { ...e, revision: r };
}
export { l as a, u as i, f as n, d as r, p as t };
