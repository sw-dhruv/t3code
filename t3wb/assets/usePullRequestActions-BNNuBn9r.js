import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n } from "./jsx-runtime-BQExFN_X.js";
import {
  Bu as r,
  Cl as i,
  Hh as a,
  Ih as o,
  N as s,
  Nu as c,
  Rh as l,
  Tf as u,
  Tl as d,
  Xb as f,
  _f as p,
  lf as m,
  og as h,
  rx as g,
  sx as _,
  uf as v,
  vd as y,
  xE as b,
} from "./utils-1Y4QGQo8.js";
import { bt as x, gt as S, nt as C, tn as ee, yt as w } from "./themePalette-9POlM2pJ.js";
import { t as T } from "./runtime-Ds8xo4oH.js";
import { w as te } from "./entities-rSoMGcP1.js";
import { i as E } from "./toast-C60W5nmw.js";
import { o as ne, r as D } from "./session-Ccn5ptHQ.js";
import { n as O } from "./query-DMRAeGKJ.js";
import { t as k } from "./use-atom-command-BASHMMfv.js";
import { _ as A, d as j, p as M } from "./queries-DubXFZDD.js";
import { R as N, p as P, v as F } from "./useSettings-DgNTOQW4.js";
import { a as I, ct as L } from "./pullRequests-bBahavqZ.js";
import { _ as re, i as ie, q as R } from "./pullRequestDetail.logic-BDV4aaOb.js";
import { c as ae, n as oe, r as se } from "./projectGrouping-dodI5dl3.js";
import { n as ce } from "./sidebarProjectGrouping-BTw19hIz.js";
import { s as z } from "./useHandleNewThread-xf8OUu_K.js";
import { Lt as B } from "./workbench-B-DMPZT0.js";
var V = e(t(), 1),
  H = n();
function U(e) {
  return {
    pullRequestResolution: v(e, {
      label: `environment-data:git:resolve-pull-request`,
      tag: h.gitResolvePullRequest,
    }),
    preparePullRequestThread: m(e, {
      label: `environment-data:git:prepare-pull-request-thread`,
      tag: h.gitPreparePullRequestThread,
      scheduler: x,
      concurrency: w,
      onSettled: ({ environmentId: e, input: t }, n) => S(n, { environmentId: e, cwd: t.cwd }),
    }),
  };
}
var W = U(T),
  G = {
    init: `init`,
    pull: `pull`,
    publishRepository: `publish_repository`,
    runStackedAction: `run_change_request`,
    preparePullRequestThread: `prepare_pull_request_thread`,
  };
function K(e) {
  let t = (0, H.c)(14),
    n = ne(e.scope.environmentId, g),
    i = G[e.kind],
    s;
  t[0] === e.scope ? (s = t[1]) : ((s = j.stateAtom(e.scope)), (t[0] = e.scope), (t[1] = s));
  let l = r(s),
    u = l.operation === i,
    d;
  t[2] !== e.scope || t[3] !== i
    ? ((d = () => {
        j.resetError(c, e.scope, i);
      }),
      (t[2] = e.scope),
      (t[3] = i),
      (t[4] = d))
    : (d = t[4]);
  let f = d,
    p;
  t[5] !== e || t[6] !== i
    ? ((p = async (...t) => {
        let n = t;
        if (e.scope.environmentId === null || !D(e.scope.environmentId, `source-control:write`))
          return o(
            b(
              new _({ requiredScope: g, message: `This connection cannot change source control.` }),
            ),
          );
        let r = async () => {
          let t = await e.action(...n);
          return (a(t) && e.onSuccess?.(), t);
        };
        return e.managedExternally === !0
          ? r()
          : j.track(c, e.scope, { operation: i, label: e.label }, r);
      }),
      (t[5] = e),
      (t[6] = i),
      (t[7] = p))
    : (p = t[7]);
  let m = p,
    h = u ? l.error : null,
    v = u && l.isRunning,
    y;
  return (
    t[8] !== n || t[9] !== f || t[10] !== m || t[11] !== h || t[12] !== v
      ? ((y = { isAllowed: n, error: h, isPending: v, resetError: f, run: m }),
        (t[8] = n),
        (t[9] = f),
        (t[10] = m),
        (t[11] = h),
        (t[12] = v),
        (t[13] = y))
      : (y = t[13]),
    y
  );
}
function q(e) {
  return e.environmentId === null || e.cwd === null
    ? null
    : { environmentId: e.environmentId, cwd: e.cwd };
}
function le(e, t) {
  let n = (0, H.c)(6),
    i;
  n[0] === e ? (i = n[1]) : ((i = j.stateAtom(e)), (n[0] = e), (n[1] = i));
  let a = r(i),
    o;
  return (
    n[2] !== t || n[3] !== a.isRunning || n[4] !== a.operation
      ? ((o = a.isRunning && a.operation !== null && t.some((e) => G[e] === a.operation)),
        (n[2] = t),
        (n[3] = a.isRunning),
        (n[4] = a.operation),
        (n[5] = o))
      : (o = n[5]),
    o
  );
}
function ue(e) {
  let t = (0, H.c)(7),
    n;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = { reportFailure: !1 }), (t[0] = n))
    : (n = t[0]);
  let r = k(M.init, n),
    i;
  t[1] !== r || t[2] !== e
    ? ((i = async () => {
        let t = q(e);
        return t === null
          ? o(b(new A({ operation: `init`, environmentId: e.environmentId, cwd: e.cwd })))
          : r({ environmentId: t.environmentId, input: { cwd: t.cwd } });
      }),
      (t[1] = r),
      (t[2] = e),
      (t[3] = i))
    : (i = t[3]);
  let a = i,
    s;
  return (
    t[4] !== a || t[5] !== e
      ? ((s = { kind: `init`, label: `Initializing repository`, scope: e, action: a }),
        (t[4] = a),
        (t[5] = e),
        (t[6] = s))
      : (s = t[6]),
    K(s)
  );
}
function de(e) {
  let t = (0, H.c)(11),
    n;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = { reportFailure: !1 }), (t[0] = n))
    : (n = t[0]);
  let r = k(M.pull, n),
    i;
  t[1] !== e.cwd || t[2] !== e.environmentId
    ? ((i =
        e.environmentId !== null && e.cwd !== null
          ? M.status({ environmentId: e.environmentId, input: { cwd: e.cwd } })
          : null),
      (t[1] = e.cwd),
      (t[2] = e.environmentId),
      (t[3] = i))
    : (i = t[3]);
  let a = O(i),
    s;
  t[4] !== r || t[5] !== e
    ? ((s = async () => {
        let t = q(e);
        return t === null
          ? o(b(new A({ operation: `pull`, environmentId: e.environmentId, cwd: e.cwd })))
          : r({ environmentId: t.environmentId, input: { cwd: t.cwd } });
      }),
      (t[4] = r),
      (t[5] = e),
      (t[6] = s))
    : (s = t[6]);
  let c = s,
    l;
  return (
    t[7] !== c || t[8] !== e || t[9] !== a.refresh
      ? ((l = {
          kind: `pull`,
          label: `Pulling latest changes...`,
          scope: e,
          action: c,
          onSuccess: a.refresh,
        }),
        (t[7] = c),
        (t[8] = e),
        (t[9] = a.refresh),
        (t[10] = l))
      : (l = t[10]),
    K(l)
  );
}
function fe(e) {
  let t = (0, H.c)(13),
    n;
  t[0] === e ? (n = t[1]) : ((n = j.runStackedAction(e)), (t[0] = e), (t[1] = n));
  let r;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = { reportFailure: !1 }), (t[2] = r))
    : (r = t[2]);
  let i = k(n, r),
    a;
  t[3] !== e.cwd || t[4] !== e.environmentId
    ? ((a =
        e.environmentId !== null && e.cwd !== null
          ? M.status({ environmentId: e.environmentId, input: { cwd: e.cwd } })
          : null),
      (t[3] = e.cwd),
      (t[4] = e.environmentId),
      (t[5] = a))
    : (a = t[5]);
  let s = O(a),
    c;
  t[6] !== i || t[7] !== e
    ? ((c = async (t) =>
        q(e) === null
          ? o(
              b(
                new A({
                  operation: `run_change_request`,
                  environmentId: e.environmentId,
                  cwd: e.cwd,
                }),
              ),
            )
          : i(t)),
      (t[6] = i),
      (t[7] = e),
      (t[8] = c))
    : (c = t[8]);
  let l = c,
    u;
  return (
    t[9] !== l || t[10] !== e || t[11] !== s.refresh
      ? ((u = {
          kind: `runStackedAction`,
          label: `Running source control action`,
          scope: e,
          action: l,
          onSuccess: s.refresh,
          managedExternally: !0,
        }),
        (t[9] = l),
        (t[10] = e),
        (t[11] = s.refresh),
        (t[12] = u))
      : (u = t[12]),
    K(u)
  );
}
function pe(e) {
  let t = (0, H.c)(11),
    n;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = { reportFailure: !1 }), (t[0] = n))
    : (n = t[0]);
  let r = k(C.publishRepository, n),
    i;
  t[1] !== e.cwd || t[2] !== e.environmentId
    ? ((i =
        e.environmentId !== null && e.cwd !== null
          ? M.status({ environmentId: e.environmentId, input: { cwd: e.cwd } })
          : null),
      (t[1] = e.cwd),
      (t[2] = e.environmentId),
      (t[3] = i))
    : (i = t[3]);
  let a = O(i),
    s;
  t[4] !== r || t[5] !== e
    ? ((s = async (t) => {
        let n = q(e);
        if (n === null)
          return o(
            b(
              new A({
                operation: `publish_repository`,
                environmentId: e.environmentId,
                cwd: e.cwd,
              }),
            ),
          );
        let i = await r({ environmentId: n.environmentId, input: { cwd: n.cwd, ...t } });
        return (i._tag === `Success` && B(n.environmentId, i.value.remoteUrl), i);
      }),
      (t[4] = r),
      (t[5] = e),
      (t[6] = s))
    : (s = t[6]);
  let c = s,
    l;
  return (
    t[7] !== c || t[8] !== e || t[9] !== a.refresh
      ? ((l = {
          kind: `publishRepository`,
          label: `Publishing repository`,
          scope: e,
          action: c,
          onSuccess: a.refresh,
        }),
        (t[7] = c),
        (t[8] = e),
        (t[9] = a.refresh),
        (t[10] = l))
      : (l = t[10]),
    K(l)
  );
}
function J(e) {
  let t = (0, H.c)(7),
    n;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = { reportFailure: !1 }), (t[0] = n))
    : (n = t[0]);
  let r = k(W.preparePullRequestThread, n),
    i;
  t[1] !== r || t[2] !== e
    ? ((i = async (t) => {
        let n = q(e);
        return n === null
          ? o(
              b(
                new A({
                  operation: `prepare_pull_request_thread`,
                  environmentId: e.environmentId,
                  cwd: e.cwd,
                }),
              ),
            )
          : t.mode === `worktree` &&
              t.threadId !== void 0 &&
              !D(n.environmentId, `orchestration:operate`)
            ? o(b(new _({ requiredScope: f, message: `This connection cannot change threads.` })))
            : r({
                environmentId: n.environmentId,
                input: {
                  cwd: n.cwd,
                  reference: t.reference,
                  mode: t.mode,
                  ...(t.threadId ? { threadId: t.threadId } : {}),
                },
              });
      }),
      (t[1] = r),
      (t[2] = e),
      (t[3] = i))
    : (i = t[3]);
  let a = i,
    s;
  return (
    t[4] !== a || t[5] !== e
      ? ((s = {
          kind: `preparePullRequestThread`,
          label: `Preparing pull request thread`,
          scope: e,
          action: a,
        }),
        (t[4] = a),
        (t[5] = e),
        (t[6] = s))
      : (s = t[6]),
    K(s)
  );
}
function Y(e) {
  return e.environmentId === null || e.cwd === null || e.reference === null
    ? null
    : l(
        c.get(
          W.pullRequestResolution({
            environmentId: e.environmentId,
            input: { cwd: e.cwd, reference: e.reference },
          }),
        ),
        () => null,
      );
}
function me(e) {
  let t = (0, H.c)(12),
    n;
  t[0] !== e.cwd || t[1] !== e.environmentId || t[2] !== e.reference
    ? ((n =
        e.environmentId !== null && e.cwd !== null && e.reference !== null
          ? W.pullRequestResolution({
              environmentId: e.environmentId,
              input: { cwd: e.cwd, reference: e.reference },
            })
          : null),
      (t[0] = e.cwd),
      (t[1] = e.environmentId),
      (t[2] = e.reference),
      (t[3] = n))
    : (n = t[3]);
  let r = O(n),
    i;
  t[4] === e ? (i = t[5]) : ((i = Y(e)), (t[4] = e), (t[5] = i));
  let a = i,
    o = r.data ?? a,
    s = r.isPending && a === null,
    c;
  return (
    t[6] !== r.error || t[7] !== r.isPending || t[8] !== r.refresh || t[9] !== o || t[10] !== s
      ? ((c = {
          data: o,
          error: r.error,
          isPending: s,
          isFetching: r.isPending,
          refresh: r.refresh,
        }),
        (t[6] = r.error),
        (t[7] = r.isPending),
        (t[8] = r.refresh),
        (t[9] = o),
        (t[10] = s),
        (t[11] = c))
      : (c = t[11]),
    c
  );
}
function X(e) {
  return {
    type: `warning`,
    title: `Checked out, but not confirmed on the latest commit`,
    description: `This checkout could not be confirmed at the ${e.singular}'s latest commit, so its code may differ. Local commits or uncommitted work keep a checkout where it is.`,
  };
}
function he(e, t) {
  let n = (0, H.c)(10),
    r;
  n[0] === t
    ? (r = n[1])
    : ((r = (e) => ee(e, t).settings.pullRequestMergeMethod), (n[0] = t), (n[1] = r));
  let i = F(e, r),
    a = P(ge),
    o = P(ae),
    s = te(),
    c = N(),
    l;
  return (
    n[2] !== e || n[3] !== o || n[4] !== a || n[5] !== c || n[6] !== i || n[7] !== t || n[8] !== s
      ? ((l = () => {
          if (i != null) return i;
          if (Object.keys(a).length === 0) return;
          let n = s.find((n) => n.environmentId === e && n.id === t);
          if (!n) return;
          let r = ce({ projects: s, settings: o, primaryEnvironmentId: c }).get(se(n)) ?? oe(n, o);
          return a[r];
        }),
        (n[2] = e),
        (n[3] = o),
        (n[4] = a),
        (n[5] = c),
        (n[6] = i),
        (n[7] = t),
        (n[8] = s),
        (n[9] = l))
      : (l = n[9]),
    l
  );
}
function ge(e) {
  return e.pullRequestMergeMethodOverrides;
}
var _e = (e) => ({
    merge: `Merge requested`,
    ready: `Marked ready for review`,
    draft: `Converted to draft`,
    close: `${i(e)} closed`,
    reopen: `${i(e)} reopened`,
    "update-branch": `Branch updated with the base branch`,
    "enable-auto-merge": `Auto-merge enabled`,
    "disable-auto-merge": `Auto-merge disabled`,
    revert: `Revert ${e} opened`,
    "delete-branch": `Branch deleted`,
    "approve-workflows": `Workflows approved`,
  }),
  ve = (e) => ({
    merge: `Could not merge this ${e}`,
    ready: `Could not mark this ready for review`,
    draft: `Could not convert this to a draft`,
    close: `Could not close this ${e}`,
    reopen: `Could not reopen this ${e}`,
    "update-branch": `Could not update this branch`,
    "enable-auto-merge": `Could not enable auto-merge`,
    "disable-auto-merge": `Could not disable auto-merge`,
    revert: `Could not open a revert ${e}`,
    "delete-branch": `Could not delete this branch`,
    "approve-workflows": `Could not approve workflows`,
  }),
  Z = (e) => ({
    merge: `The host refused the merge. Check that you have write access, that the checks it requires have passed, and that the branch is not conflicting.`,
    ready: `The host refused it. Check that you have write access to this repository.`,
    draft: `The host refused it. Check that you have write access to this repository.`,
    close: `The host refused it. Check that you have write access, or that you opened it.`,
    reopen: `The host refused it. Check that you have write access, and that the branch still exists.`,
    "update-branch": `The host refused it. Check that you have write access, and that the base branch has not diverged in a way the host cannot merge.`,
    "enable-auto-merge": `The host refused it. Check that auto-merge is enabled for this repository and that you have write access.`,
    "disable-auto-merge": `The host refused it. Check that you have write access to this repository.`,
    revert: `The host refused it. Check that you have write access and that this ${e} was merged on the host.`,
    "delete-branch": `The host refused it. Check that you have write access to the source repository and that the branch has not moved since this page loaded.`,
    "approve-workflows": `The host refused it. Check that you have Actions write access and that these workflow runs are still awaiting approval.`,
  });
function ye(e) {
  let t = (0, H.c)(18),
    { environmentId: n, reference: r, terminology: i, onSuccess: a, resolveMergeMethod: o } = e,
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = { reportFailure: !1 }), (t[0] = s))
    : (s = t[0]);
  let c = k(I.runAction, s),
    l;
  t[1] === Symbol.for(`react.memo_cache_sentinel`) ? ((l = new Set()), (t[1] = l)) : (l = t[1]);
  let d = (0, V.useRef)(l),
    [f, p] = (0, V.useState)(be),
    m,
    h;
  t[2] !== n || t[3] !== f || t[4] !== r
    ? ((m = r === null ? null : JSON.stringify([n, r.host ?? null, r.repository, r.number])),
      (h = m !== null && f.has(m)),
      (t[2] = n),
      (t[3] = f),
      (t[4] = r),
      (t[5] = m),
      (t[6] = h))
    : ((m = t[5]), (h = t[6]));
  let g = h,
    _;
  t[7] !== m || t[8] !== n || t[9] !== a || t[10] !== r || t[11] !== o || t[12] !== c || t[13] !== i
    ? ((_ = async (e, t) => {
        if (m === null || r === null || d.current.has(m)) return;
        (d.current.add(m), p(new Set(d.current)));
        let s = await c({
          environmentId: n,
          input: {
            ...r,
            action: e,
            ...(t ? { mergeMethod: t } : o ? { resolveMergeMethod: o } : {}),
          },
        });
        (d.current.delete(m),
          p(new Set(d.current)),
          s._tag === `Failure`
            ? E.add({
                type: `error`,
                title: ve(i.singular)[e],
                description: R(u(s), Z(i.singular)[e]),
              })
            : (E.add({ type: `success`, title: _e(i.singular)[e] }), a?.(e, s.value)));
      }),
      (t[7] = m),
      (t[8] = n),
      (t[9] = a),
      (t[10] = r),
      (t[11] = o),
      (t[12] = c),
      (t[13] = i),
      (t[14] = _))
    : (_ = t[14]);
  let v = _,
    y;
  return (
    t[15] !== g || t[16] !== v
      ? ((y = { actionPending: g, perform: v }), (t[15] = g), (t[16] = v), (t[17] = y))
      : (y = t[17]),
    y
  );
}
function be() {
  return new Set();
}
function xe(e) {
  let t = (0, H.c)(8),
    n;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = { reportFailure: !1 }), (t[0] = n))
    : (n = t[0]);
  let r = k(I.runAction, n),
    i;
  t[1] === Symbol.for(`react.memo_cache_sentinel`) ? ((i = new Set()), (t[1] = i)) : (i = t[1]);
  let a = (0, V.useRef)(i),
    [o, s] = (0, V.useState)(Se),
    c;
  t[2] !== e || t[3] !== r
    ? ((c = async (t) => {
        let n = t.filter((e) => {
          let t = L(e);
          return e.state !== `open` || a.current.has(t) ? !1 : (a.current.add(t), !0);
        });
        if (n.length === 0) return;
        s(new Set(a.current));
        let i = [],
          o = (
            await Promise.all(
              n.map(async (t) => {
                let n = await r({
                  environmentId: t.environmentId,
                  input: {
                    projectId: t.projectId,
                    host: t.host,
                    repository: t.repository,
                    number: t.number,
                    action: `close`,
                  },
                });
                if ((a.current.delete(L(t)), s(new Set(a.current)), n._tag === `Failure`))
                  i.push(
                    `#${t.number}: ${R(u(n), Z(d.get(t.provider).changeRequest.singular).close)}`,
                  );
                else return (e(t, n.value), !0);
              }),
            )
          ).filter(Boolean).length;
        E.add({
          type: i.length > 0 ? `error` : `success`,
          title:
            i.length > 0
              ? `Closed ${o} of ${n.length} pull requests`
              : `Closed ${o} pull request${o === 1 ? `` : `s`}`,
          ...(i.length > 0
            ? {
                description: i.slice(0, 3).join(`
`),
              }
            : {}),
        });
      }),
      (t[2] = e),
      (t[3] = r),
      (t[4] = c))
    : (c = t[4]);
  let l = c,
    f;
  return (
    t[5] !== l || t[6] !== o
      ? ((f = { close: l, closingKeys: o }), (t[5] = l), (t[6] = o), (t[7] = f))
      : (f = t[7]),
    f
  );
}
function Se() {
  return new Set();
}
function Q(e, t) {
  let n = s.getState(),
    r = n.getComposerDraft(e),
    i = ie({ prompt: r?.prompt ?? ``, reviewComments: r?.reviewComments ?? [] }, t);
  (n.setPrompt(e, i.prompt), n.setReviewComments(e, i.reviewComments));
}
function Ce(e) {
  let t = (0, H.c)(25),
    { environmentId: n, detail: r } = e,
    i = z(),
    a = r?.workspaceRoot ?? null,
    o;
  t[0] !== n || t[1] !== a
    ? ((o = { environmentId: n, cwd: a }), (t[0] = n), (t[1] = a), (t[2] = o))
    : (o = t[2]);
  let c = J(o),
    [l, f] = (0, V.useState)(null),
    m;
  t[3] === r
    ? (m = t[4])
    : ((m = (r && d.findByChangeRequestUrl(r.url)) || d.get(void 0)), (t[3] = r), (t[4] = m));
  let h = m.changeRequest,
    g;
  t[5] === i
    ? (g = t[6])
    : ((g = async (e, t, n) => {
        let r = n ?? (await i(e).then(Oe, De));
        return r === null ? null : (t === null || Q(r.draftId, t), r);
      }),
      (t[5] = i),
      (t[6] = g));
  let _ = g,
    v;
  t[7] !== r || t[8] !== n || t[9] !== l || t[10] !== _ || t[11] !== h
    ? ((v = async (e, t) => {
        if (!r || l !== null) return;
        f(e);
        let i = y(n, r.projectId),
          a = await _(i, t);
        (f(null),
          a === null
            ? E.add({
                type: `error`,
                title: `Could not open a thread`,
                description: `Try again from the project, or open a thread first.`,
              })
            : E.add({
                type: `success`,
                title: `Asked in a thread`,
                description:
                  t.prompt.length > 0
                    ? `The question is in the composer. Read it over, then send.`
                    : `The ${h.singular} is in the composer. Type your question, then send.`,
              }));
      }),
      (t[7] = r),
      (t[8] = n),
      (t[9] = l),
      (t[10] = _),
      (t[11] = h),
      (t[12] = v))
    : (v = t[12]);
  let b = v,
    x;
  t[13] !== r ||
  t[14] !== n ||
  t[15] !== l ||
  t[16] !== i ||
  t[17] !== _ ||
  t[18] !== c ||
  t[19] !== h
    ? ((x = async (e, t, a) => {
        let o = a === void 0 ? `worktree` : a;
        if (!r || l !== null) return;
        f(e);
        let d = !1,
          m = E.add({
            type: `loading`,
            title: `Preparing the ${h.singular} checkout...`,
            data: {
              onClose: () => {
                d = !0;
              },
            },
          }),
          g = y(n, r.projectId),
          v = await i(g).then(Ee, Te);
        if (d) {
          f(null);
          return;
        }
        if (v === null) {
          (f(null),
            E.update(m, {
              type: `error`,
              title: `Could not open a thread for the checkout`,
              description: `Try again from the project, or open a thread first.`,
            }));
          return;
        }
        let b = await c.run({ reference: r.url, mode: o, threadId: v.threadId });
        if (d) {
          f(null);
          return;
        }
        if (b._tag === `Failure`) {
          (f(null),
            E.update(m, {
              type: `error`,
              title: `Could not prepare the ${h.singular} checkout`,
              description: re(p(b) ? void 0 : u(b)),
            }));
          return;
        }
        let x = await i(g, {
          branch: b.value.branch,
          worktreePath: b.value.worktreePath,
          envMode: b.value.worktreePath === null ? `local` : `worktree`,
        }).then(we, $);
        d
          ? f(null)
          : x === null
            ? (f(null),
              E.update(m, {
                type: `error`,
                title: `Checked out, but the thread stayed where it was`,
                description: `The checkout is ready on \`${b.value.branch}\`. Point a thread at it from the branch picker, then ask again.`,
              }))
            : (s
                .getState()
                .setDraftThreadContext(x.draftId, {
                  checkoutPullRequest: { url: b.value.pullRequest.url, branch: b.value.branch },
                }),
              f(null),
              t === null
                ? E.update(
                    m,
                    b.value.isOnPullRequestHead
                      ? {
                          type: `success`,
                          title: o === `local` ? `Checked out here` : `Checked out`,
                          description:
                            o === `local`
                              ? `This repository is on the ${h.singular}'s branch, with a thread open on it.`
                              : `The ${h.singular} is in its own worktree, with a thread open on it.`,
                        }
                      : X(h),
                  )
                : (await _(g, t, x),
                  E.update(
                    m,
                    b.value.isOnPullRequestHead
                      ? {
                          type: `success`,
                          title: `Checkout ready`,
                          description: `The task is in the composer. Read it over, then send.`,
                        }
                      : X(h),
                  )));
      }),
      (t[13] = r),
      (t[14] = n),
      (t[15] = l),
      (t[16] = i),
      (t[17] = _),
      (t[18] = c),
      (t[19] = h),
      (t[20] = x))
    : (x = t[20]);
  let S = x,
    C;
  return (
    t[21] !== l || t[22] !== b || t[23] !== S
      ? ((C = { handoff: l, startAsk: b, startHandoff: S }),
        (t[21] = l),
        (t[22] = b),
        (t[23] = S),
        (t[24] = C))
      : (C = t[24]),
    C
  );
}
function $() {
  return null;
}
function we(e) {
  return e;
}
function Te() {
  return null;
}
function Ee(e) {
  return e;
}
function De() {
  return null;
}
function Oe(e) {
  return e;
}
export {
  Q as a,
  fe as c,
  le as d,
  pe as f,
  Ce as i,
  J as l,
  de as m,
  xe as n,
  X as o,
  ue as p,
  he as r,
  Y as s,
  ye as t,
  me as u,
};
