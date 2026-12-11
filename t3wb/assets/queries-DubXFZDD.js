import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n } from "./jsx-runtime-BQExFN_X.js";
import {
  AD as r,
  AE as i,
  Bu as a,
  Bx as o,
  Ex as s,
  FD as c,
  Ff as l,
  GT as u,
  Gh as d,
  Hh as f,
  Ih as p,
  Iy as m,
  Jf as h,
  Jw as g,
  Jx as _,
  KT as v,
  Kf as y,
  LC as b,
  LD as x,
  Lw as S,
  MC as C,
  Mh as w,
  Mx as T,
  Nl as E,
  Nu as ee,
  Nx as D,
  Oh as O,
  Ow as k,
  Ox as A,
  Pf as te,
  Rh as ne,
  Rw as j,
  SC as re,
  Sh as ie,
  Sx as ae,
  TD as oe,
  TE as se,
  Th as ce,
  Tl as le,
  UT as ue,
  Uw as de,
  Vf as fe,
  Vw as pe,
  Vx as me,
  Wf as he,
  XS as M,
  Xw as N,
  YT as ge,
  Yf as _e,
  Zx as ve,
  _C as P,
  _O as ye,
  _h as F,
  bC as be,
  bf as xe,
  bh as I,
  cO as Se,
  dC as Ce,
  df as we,
  eO as Te,
  ff as Ee,
  fp as L,
  hC as De,
  hE as Oe,
  hT as ke,
  jg as Ae,
  kf as je,
  kg as Me,
  kh as R,
  kw as Ne,
  kx as Pe,
  lO as Fe,
  lT as z,
  lf as B,
  lw as Ie,
  mC as Le,
  mE as Re,
  mv as ze,
  np as Be,
  og as V,
  pT as Ve,
  pf as He,
  qT as Ue,
  rE as We,
  rO as Ge,
  rT as Ke,
  sC as qe,
  sO as Je,
  sp as Ye,
  sw as Xe,
  xE as Ze,
  xT as Qe,
  xx as $e,
  yC as et,
  yh as tt,
  zf as nt,
} from "./utils-1Y4QGQo8.js";
import { _t as rt, bt as H, gt as it, vt as at, yt as U } from "./themePalette-9POlM2pJ.js";
import { t as ot } from "./runtime-Ds8xo4oH.js";
import {
  $ as st,
  J as ct,
  Tt as lt,
  Y as ut,
  at as dt,
  nt as ft,
  ot as pt,
  ut as mt,
} from "./entities-rSoMGcP1.js";
import { n as W } from "./query-DMRAeGKJ.js";
import { n as ht } from "./filesystem-r6tq1x7R.js";
import { t as G } from "./orchestration-3EKhdPNC.js";
var K = e(t(), 1),
  q = n();
function gt(e) {
  let t = e.at(-1);
  return e.length > 1 && t?.waiting === !0 && Ge(d(t));
}
function _t(e) {
  return le.get(e?.sourceControlProvider?.kind).changeRequest;
}
function vt(e, t) {
  return t
    ? e === `push` || e === `create_pr` || e === `commit_push` || e === `commit_push_pr`
    : !1;
}
var yt = Ce([
    `refresh_status`,
    `run_change_request`,
    `pull`,
    `switch_ref`,
    `create_ref`,
    `create_worktree`,
    `init`,
    `publish_repository`,
    `prepare_pull_request_thread`,
  ]),
  bt = class extends et()(`VcsActionUnavailableError`, {
    operation: yt,
    environmentId: Le(M),
    cwd: Le(P),
  }) {
    get message() {
      return `Source control operation '${this.operation.replaceAll(`_`, ` `)}' is unavailable.`;
    }
  },
  xt = class extends et()(`VcsActionRemoteFailureError`, {
    actionId: P,
    transportActionId: P,
    action: Ae,
    environmentId: M,
    cwd: P,
    phase: Le(Me),
    remoteMessageLength: De,
  }) {
    get message() {
      let e = this.phase === null ? `execution` : this.phase;
      return `Source control action '${this.action}' failed during ${e}.`;
    }
  },
  St = class extends et()(`VcsActionMissingTerminalEventError`, {
    actionId: P,
    transportActionId: P,
    action: Ae,
    environmentId: M,
    cwd: P,
  }) {
    get message() {
      return `Source control action '${this.action}' ended without a terminal result.`;
    }
  },
  Ct = class extends et()(`VcsActionTargetKeyParseError`, { keyLength: De, cause: qe() }) {
    get message() {
      return `Invalid source control action target key (${this.keyLength} characters).`;
    }
  };
re([xt, St]);
var J = Object.freeze({
    isRunning: !1,
    operation: null,
    actionId: null,
    action: null,
    currentLabel: null,
    currentPhaseLabel: null,
    hookName: null,
    lastOutputLine: null,
    phaseStartedAtMs: null,
    hookStartedAtMs: null,
    error: null,
  }),
  wt = () => Ie(Xe()),
  Tt = 0,
  Et = C(be([M, P])),
  Y = F((e) => I(J).pipe(tt, R(`vcs-action:${e}`))),
  Dt = I(J).pipe(tt, R(`vcs-action:null`));
function X(e) {
  return e.environmentId === null || e.cwd === null
    ? null
    : JSON.stringify([e.environmentId, e.cwd]);
}
function Ot(e) {
  try {
    let [t, n] = Et(JSON.parse(e));
    return { environmentId: t, cwd: n };
  } catch (t) {
    throw new Ct({ keyLength: e.length, cause: t });
  }
}
function kt(e) {
  let t = X(e);
  return t === null ? Dt : Y(t);
}
function At() {
  return ((Tt += 1), `local-vcs-action:${Tt}`);
}
function jt(e) {
  let t = e.actionId ?? At(),
    n = wt();
  return {
    ...J,
    isRunning: !0,
    operation: e.operation,
    actionId: t,
    currentLabel: e.label,
    currentPhaseLabel: e.label,
    phaseStartedAtMs: n,
  };
}
function Mt(e, t, n) {
  return {
    ...J,
    operation: e,
    actionId: t,
    error: n instanceof Error ? n.message : `Source control action failed.`,
  };
}
function Nt(e, t) {
  let n = JSON.stringify([e.environmentId, e.cwd]);
  return `${n.length}:${n}${t}`;
}
function Pt(e, t, n, r) {
  return r.actionId !== t || r.cwd !== e.cwd ? null : { ...r, actionId: n };
}
function Ft(e, t) {
  return u(() => {
    let n = null;
    return e.pipe(
      me((e) => {
        let r = Pt(t.target, t.transportActionId, t.actionId, e);
        return r === null
          ? We
          : ((r.kind === `action_finished` || r.kind === `action_failed`) && (n = r),
            t.onProgress(r));
      }),
      g(() =>
        n?.kind === `action_finished`
          ? ue(n.result)
          : n?.kind === `action_failed`
            ? de(
                new xt({
                  actionId: t.actionId,
                  transportActionId: t.transportActionId,
                  action: n.action,
                  environmentId: t.target.environmentId,
                  cwd: t.target.cwd,
                  phase: n.phase,
                  remoteMessageLength: n.message.length,
                }),
              )
            : de(
                new St({
                  actionId: t.actionId,
                  transportActionId: t.transportActionId,
                  action: t.action,
                  environmentId: t.target.environmentId,
                  cwd: t.target.cwd,
                }),
              ),
      ),
    );
  });
}
function It(e, t) {
  if (e.actionId !== t.actionId) return e;
  let n = wt();
  switch (t.kind) {
    case `action_started`:
      return {
        ...e,
        isRunning: !0,
        actionId: t.actionId,
        action: t.action,
        operation: `run_change_request`,
        phaseStartedAtMs: n,
        hookStartedAtMs: null,
        hookName: null,
        lastOutputLine: null,
        error: null,
      };
    case `phase_started`:
      return {
        ...e,
        isRunning: !0,
        actionId: t.actionId,
        action: t.action,
        operation: `run_change_request`,
        currentLabel: t.label,
        currentPhaseLabel: t.label,
        phaseStartedAtMs: n,
        hookStartedAtMs: null,
        hookName: null,
        lastOutputLine: null,
        error: null,
      };
    case `hook_started`:
      return {
        ...e,
        isRunning: !0,
        actionId: t.actionId,
        action: t.action,
        operation: `run_change_request`,
        currentLabel: `Running ${t.hookName}...`,
        hookName: t.hookName,
        hookStartedAtMs: n,
        lastOutputLine: null,
        error: null,
      };
    case `hook_output`:
      return {
        ...e,
        isRunning: !0,
        actionId: t.actionId,
        action: t.action,
        operation: `run_change_request`,
        lastOutputLine: t.text,
        error: null,
      };
    case `hook_finished`:
      return {
        ...e,
        isRunning: !0,
        actionId: t.actionId,
        action: t.action,
        operation: `run_change_request`,
        currentLabel: e.currentPhaseLabel,
        hookName: null,
        hookStartedAtMs: null,
        lastOutputLine: null,
        error: null,
      };
    case `action_finished`:
      return {
        ...e,
        isRunning: !0,
        actionId: t.actionId,
        action: t.action,
        operation: `run_change_request`,
        error: null,
      };
    case `action_failed`:
      return {
        ...e,
        isRunning: !0,
        actionId: t.actionId,
        action: t.action,
        operation: `run_change_request`,
        error: t.message,
      };
  }
}
function Lt(e) {
  let t = new Map(),
    n = (n) => {
      let r = X(n),
        i = r ?? JSON.stringify([`vcs-action-target:unavailable`, n.environmentId, n.cwd]),
        a = t.get(i);
      if (a !== void 0) return a;
      let o = r === null ? null : Ot(r),
        s = r === null ? Dt : Y(r),
        c = He(e, {
          label: `vcs-action:run-stacked:${i}`,
          scheduler: H,
          concurrency: { mode: `serial`, key: () => i },
          execute: N(`VcsAction.runStackedAction`)(function* (t, r) {
            if (o === null)
              return yield* new bt({
                operation: `run_change_request`,
                environmentId: n.environmentId,
                cwd: n.cwd,
              });
            let i = Nt(o, t.actionId);
            r.set(
              s,
              jt({
                operation: `run_change_request`,
                label: `Running source control action`,
                actionId: t.actionId,
              }),
            );
            let a = {
                actionId: i,
                cwd: o.cwd,
                action: t.action,
                ...(t.commitMessage ? { commitMessage: t.commitMessage } : {}),
                ...(t.featureBranch ? { featureBranch: !0 } : {}),
                ...(t.filePaths?.length ? { filePaths: [...t.filePaths] } : {}),
                ...(t.threadId === void 0 ? {} : { threadId: t.threadId }),
                ...(t.projectId === void 0 ? {} : { projectId: t.projectId }),
              },
              c = v(() => {
                r.get(s).actionId === t.actionId && r.set(s, J);
              });
            return yield* Ft(_e(o.environmentId, nt(V.gitRunStackedAction, a)), {
              target: o,
              transportActionId: i,
              actionId: t.actionId,
              action: t.action,
              onProgress: (e) =>
                v(() => {
                  let n = r.get(s);
                  if (n.actionId === t.actionId && (r.set(s, It(n, e)), t.onProgress !== void 0))
                    try {
                      t.onProgress(e);
                    } catch {}
                }),
            }).pipe(
              Qe(je, { authorize: (t, n, i) => y(e, n).authorize(r, t, i) }),
              pe(it(r, o)),
              Ue(() => c),
              ge((e) =>
                v(() => {
                  let n = r.get(s);
                  n.actionId === t.actionId &&
                    n.isRunning &&
                    r.set(s, Mt(`run_change_request`, t.actionId, e));
                }),
              ),
              ke(() => c),
            );
          }),
        });
      return (t.set(i, c), c);
    },
    r = (e, t, n) => {
      let r = X(t);
      if (r === null) return;
      let i = Y(r);
      e.set(i, n(e.get(i)));
    };
  return {
    stateAtom: kt,
    runStackedAction: (e) => n(e),
    track: async (e, t, n, r) => {
      let a = X(t);
      if (a === null)
        return p(
          Ze(new bt({ operation: n.operation, environmentId: t.environmentId, cwd: t.cwd })),
        );
      let o = Y(a),
        s = jt(n);
      e.set(o, s);
      let c = await r();
      return (
        e.get(o).actionId === s.actionId &&
          (f(c) || se(c.cause)
            ? e.set(o, J)
            : e.get(o).actionId === s.actionId &&
              e.set(o, Mt(n.operation, s.actionId, i(c.cause)))),
        c
      );
    },
    resetError: (e, t, n) => {
      r(e, t, (e) => (!e.isRunning && e.operation === n ? J : e));
    },
  };
}
function Rt(e) {
  let t = F((t) => {
      let { environmentId: n, cwd: r } = t,
        i = `${n}:${r}`,
        a = async (t) => {
          let i = await xe(
            t,
            e.refreshStatus,
            { environmentId: n, input: { cwd: r } },
            { reportFailure: !1 },
          );
          e.onRefreshed?.(i);
        },
        o = I((t) => {
          let n = e.subscribeWake;
          if (n === void 0) return;
          let r = t.registry,
            i,
            o = n(() => {
              (i !== void 0 && clearTimeout(i),
                (i = setTimeout(() => {
                  ((i = void 0), a(r));
                }, e.wakeDebounceMs ?? 0)));
            });
          t.addFinalizer(() => {
            (i !== void 0 && clearTimeout(i), o());
          });
        }).pipe(R(`vcs-status-revalidation:wake:${i}`));
      return I((t) => {
        t(o);
        let r = e.connected;
        r !== void 0 && t(r(n)) && a(t.registry);
      }).pipe(R(`vcs-status-revalidation:${i}`));
    }),
    n = I(void 0).pipe(R(`vcs-status-revalidation:idle`));
  return (e) => (e === null ? n : t({ environmentId: e.environmentId, cwd: e.cwd }));
}
var zt = F((e) => I(0).pipe(tt)),
  Bt = 100,
  Vt = 3e4,
  Ht = 1e4,
  Ut = Re(`1 second`).pipe(Oe(({ duration: e }) => ue(c(e, x(30)))));
function Wt(e) {
  return (
    e.query === void 0 &&
    e.cursor === void 0 &&
    e.includeMatchingRemoteRefs === void 0 &&
    e.refKind === void 0 &&
    e.limit === Bt
  );
}
var Gt = N(`CachedVcsRefsState.commitRefresh`)(function* (e, t, n) {
    return yield* at(
      n.environmentId,
      Ke(function* () {
        let r = rt({ environmentId: n.environmentId }),
          i = e.get(r);
        if (i.revision !== n.expectedRevision) return !1;
        let a = i.persistedCacheReadable;
        return (
          n.persist &&
            ((a ||= yield* t.clearVcsRefs(n.environmentId).pipe(
              Ne(!0),
              j((e) =>
                z(`Could not recover invalidated cached Git refs.`).pipe(
                  k({ environmentId: n.environmentId, cwd: n.cwd, ...L(e) }),
                  Ne(!1),
                ),
              ),
            )),
            yield* t
              .saveVcsRefs(n.environmentId, n.cwd, n.refs)
              .pipe(
                j((e) =>
                  z(`Could not persist cached Git refs.`).pipe(
                    k({ environmentId: n.environmentId, cwd: n.cwd, ...L(e) }),
                  ),
                ),
              ),
            a !== i.persistedCacheReadable &&
              e.update(r, (e) =>
                e.revision === n.expectedRevision ? { ...e, persistedCacheReadable: a } : e,
              )),
          !0
        );
      }),
    );
  }),
  Kt = N(`CachedVcsRefsState.makeChanges`)(function* (e, t, n, i = !0) {
    let a = yield* Ye,
      c = yield* Be,
      u = a.target.environmentId,
      d = Wt(e),
      f =
        d && i
          ? yield* c
              .loadVcsRefs(u, e.cwd)
              .pipe(
                j((t) =>
                  z(`Could not load cached Git refs.`).pipe(
                    k({ environmentId: u, cwd: e.cwd, ...L(t) }),
                    Ne(Se()),
                  ),
                ),
              )
          : Se(),
      p = N(`CachedVcsRefsState.refresh`)(function* () {
        let r = zt(`${u.length}:${u}${e.cwd}`),
          i = t !== void 0 && n !== void 0 && t > n.get(r),
          o = yield* l(V.vcsListRefs, i ? { ...e, refresh: !0 } : e).pipe(Qe(Ye, a)),
          s = c
            .saveVcsRefs(u, e.cwd, o)
            .pipe(
              j((t) =>
                z(`Could not persist cached Git refs.`).pipe(
                  k({ environmentId: u, cwd: e.cwd, ...L(t) }),
                ),
              ),
            );
        if (t === void 0 || n === void 0) return (d && (yield* s), Fe(o));
        let f = yield* Gt(n, c, {
          environmentId: u,
          cwd: e.cwd,
          refs: o,
          expectedRevision: t,
          persist: d,
        });
        return (f && i && n.set(r, t), f ? Fe(o) : Se());
      }),
      m = Pe(ue(f)).pipe(A((e) => Je(e, { onNone: () => oe, onSome: r }))),
      h = ze(a.session).pipe(
        T(Te),
        $e,
        _((t) =>
          t === null
            ? s
            : Pe(
                p().pipe(
                  S({ EnvironmentRpcUnavailableError: () => Ve }),
                  ge((t) =>
                    z(`Could not refresh Git refs.`).pipe(
                      k({ environmentId: u, cwd: e.cwd, ...L(t) }),
                    ),
                  ),
                ),
              ).pipe(
                o(Ut),
                A((e) => Je(e, { onNone: () => oe, onSome: r })),
              ),
        ),
      );
    return ae(m, h);
  });
function qt(e, t, n, r) {
  return h(
    e,
    ve(
      Ke(function* () {
        return yield* Kt(t, n, yield* w, r);
      }),
    ),
  );
}
function Jt(e) {
  let t = F((t) => {
      let [n, r] = JSON.parse(t);
      return e
        .atom((e) => {
          let t = e(rt({ environmentId: n }));
          return qt(n, r, t.revision, t.persistedCacheReadable);
        })
        .pipe(ce(Vt), R(`environment-data:vcs:list-refs:${t}`));
    }),
    n = (e) => t(JSON.stringify([e.environmentId, e.input])),
    r = (e, t) => it(t, { environmentId: e.environmentId, cwd: e.input.cwd });
  return {
    listRefs: n,
    readRefs: B(e, { label: `environment-data:vcs:read-refs`, tag: V.vcsListRefs }),
    branch: Ee(e, { label: `environment-data:vcs:branch`, idleTtlMs: Ht, subscribe: (e) => he(e) }),
    refreshBranch: B(e, {
      label: `environment-data:vcs:refresh-branch`,
      tag: V.vcsRefreshBranch,
      execute: te,
      scheduler: H,
      concurrency: U,
    }),
    status: Ee(e, {
      label: `environment-data:vcs:status`,
      idleTtlMs: Ht,
      subscribe: (e) =>
        fe(V.subscribeVcsStatus, e).pipe(
          D(
            () => null,
            (e, t) => {
              let n = E(e, t);
              return [n, [n]];
            },
          ),
        ),
    }),
    pull: B(e, {
      label: `environment-data:vcs:pull`,
      tag: V.vcsPull,
      scheduler: H,
      concurrency: U,
      onSettled: r,
    }),
    refreshStatus: B(e, {
      label: `environment-data:vcs:refresh-status`,
      tag: V.vcsRefreshStatus,
      scheduler: H,
      concurrency: U,
      onSettled: r,
    }),
    refreshLocalStatusForPicker: B(e, {
      label: `environment-data:vcs:refresh-local-status-for-picker`,
      tag: V.vcsRefreshStatus,
      onSettled: r,
    }),
    createWorktree: B(e, {
      label: `environment-data:vcs:create-worktree`,
      tag: V.vcsCreateWorktree,
      scheduler: H,
      concurrency: U,
      onSettled: r,
    }),
    worktreeSetup: we(e, {
      label: `environment-data:vcs:worktree-setup`,
      tag: V.subscribeWorktreeSetup,
      idleTtlMs: Ht,
    }),
    cancelWorktreeSetup: B(e, {
      label: `environment-data:vcs:cancel-worktree-setup`,
      tag: V.worktreeSetupCancel,
    }),
    removeWorktree: B(e, {
      label: `environment-data:vcs:remove-worktree`,
      tag: V.vcsRemoveWorktree,
      scheduler: H,
      concurrency: U,
      onSettled: r,
    }),
    createRef: B(e, {
      label: `environment-data:vcs:create-ref`,
      tag: V.vcsCreateRef,
      scheduler: H,
      concurrency: U,
      onSettled: r,
    }),
    switchRef: B(e, {
      label: `environment-data:vcs:switch-ref`,
      tag: V.vcsSwitchRef,
      scheduler: H,
      concurrency: U,
      onSettled: r,
    }),
    init: B(e, {
      label: `environment-data:vcs:init`,
      tag: V.vcsInit,
      scheduler: H,
      concurrency: U,
      onSettled: r,
    }),
  };
}
var Yt = { visible: !0, focused: !0 },
  Z = new Set(),
  Q = Yt;
function Xt() {
  if (typeof document > `u`) return Yt;
  let e = document.visibilityState === `visible`,
    t = document.hasFocus();
  return Q.visible === e && Q.focused === t ? Q : { visible: e, focused: t };
}
function $() {
  let e = Xt();
  if (e !== Q) {
    Q = e;
    for (let e of Z) e();
  }
}
function Zt() {
  return (Z.size === 0 && (Q = Xt()), Q);
}
function Qt(e) {
  return typeof document > `u`
    ? () => {}
    : (Z.size === 0 &&
        ((Q = Xt()),
        document.addEventListener(`visibilitychange`, $),
        window.addEventListener(`focus`, $),
        window.addEventListener(`blur`, $)),
      Z.add(e),
      () => {
        !Z.delete(e) ||
          Z.size > 0 ||
          (document.removeEventListener(`visibilitychange`, $),
          window.removeEventListener(`focus`, $),
          window.removeEventListener(`blur`, $));
      });
}
function $t(e) {
  if (typeof document > `u`) return () => {};
  let t = () => {
    document.visibilityState === `visible` && e();
  };
  return (
    window.addEventListener(`focus`, e),
    document.addEventListener(`visibilitychange`, t),
    () => {
      (window.removeEventListener(`focus`, e), document.removeEventListener(`visibilitychange`, t));
    }
  );
}
var en = Jt(ot),
  tn = Lt(ot),
  nn = F((e) =>
    ie(e, (e) => {
      let t = ne(e, () => null);
      if (t === null) return null;
      let { isRepo: n, refName: r, hasWorkingTreeChanges: i, pr: a } = t;
      return { isRepo: n, refName: r, hasWorkingTreeChanges: i, pr: a };
    }).pipe(O(ye)),
  ),
  rn = I(null),
  an = Rt({ refreshStatus: en.refreshStatus, subscribeWake: $t, wakeDebounceMs: 250 }),
  on = Rt({ refreshStatus: en.refreshBranch, subscribeWake: $t, wakeDebounceMs: 250 }),
  sn = 120,
  cn = 80,
  ln = 120,
  un = 500,
  dn = 3e4,
  fn = b(m),
  pn = 120,
  mn = 100,
  hn = [],
  gn = [],
  _n = [],
  vn = [void 0],
  yn = Object.freeze([]),
  bn = I({ matches: yn, isLoading: !1, rows: [] }).pipe(R(`web:thread-search:empty`)),
  xn = F((e) =>
    I((t) => t(st.olderSettledAtom(e))?.before ?? null).pipe(R(`web:older-settled-before:${e}`)),
  ),
  Sn = F((e) =>
    I((t) => JSON.parse(e).some((e) => t(xn(e)) !== null)).pipe(R(`web:any-older-settled:${e}`)),
  ),
  Cn = dt({
    getSearchAtom: (e, t) =>
      t.olderSettledBefore === void 0
        ? G.threadSearch({ environmentId: e, input: t })
        : st.searchAtom(e, t),
    olderSettledBefore: xn,
    labelPrefix: `web:thread-search`,
  });
function wn(e, t) {
  let n = (0, q.c)(4),
    [r, i] = (0, K.useState)(e),
    a,
    o;
  return (
    n[0] !== t || n[1] !== e
      ? ((a = () => {
          let n = window.setTimeout(() => {
            i(e);
          }, t);
          return () => {
            window.clearTimeout(n);
          };
        }),
        (o = [t, e]),
        (n[0] = t),
        (n[1] = e),
        (n[2] = a),
        (n[3] = o))
      : ((a = n[2]), (o = n[3])),
    (0, K.useEffect)(a, o),
    r
  );
}
function Tn(e, t, n) {
  let r = (0, q.c)(35),
    i;
  r[0] === n ? (i = r[1]) : ((i = n === void 0 ? {} : n), (r[0] = n), (r[1] = i));
  let o = i,
    s;
  r[2] === t ? (s = r[3]) : ((s = t.trim().slice(0, 200).trim()), (r[2] = t), (r[3] = s));
  let c = s,
    l = wn(c, pn),
    u;
  r[4] === e ? (u = r[5]) : ((u = Sn(JSON.stringify(e))), (r[4] = e), (r[5] = u));
  let d = a(u),
    f;
  r[6] !== d || r[7] !== e.length || r[8] !== c || r[9] !== o
    ? ((f =
        e.length > 0 && ((o.titlesOnly !== !0 && lt(c).long.length > 0) || (d && c.length >= 2))),
      (r[6] = d),
      (r[7] = e.length),
      (r[8] = c),
      (r[9] = o),
      (r[10] = f))
    : (f = r[10]);
  let p = f,
    m = p && c === l ? l : null,
    h;
  r[11] !== e || r[12] !== o
    ? ((h = (t) => pt(e, t, o)), (r[11] = e), (r[12] = o), (r[13] = h))
    : (h = r[13]);
  let g = h,
    _,
    v;
  if (r[14] !== g || r[15] !== m) {
    let e = m === null ? null : g(m);
    ((_ = a),
      (v = e === null ? bn : Cn.results(e)),
      (r[14] = g),
      (r[15] = m),
      (r[16] = _),
      (r[17] = v));
  } else ((_ = r[16]), (v = r[17]));
  let y = _(v),
    b = p && (c !== l || y.isLoading),
    x;
  r[18] !== y || r[19] !== m
    ? ((x =
        m !== null && (!y.isLoading || y.matches.length > 0 || y.rows.length > 0)
          ? { query: m, matches: y.matches }
          : null),
      (r[18] = y),
      (r[19] = m),
      (r[20] = x))
    : (x = r[20]);
  let S = x,
    [C, w] = (0, K.useState)(null);
  S !== null && C?.matches !== S.matches && w(S);
  let T, E;
  r[21] !== p || r[22] !== c || r[23] !== C || r[24] !== S || r[25] !== g
    ? ((E = p ? mt(c, S, C) : { query: ``, matches: yn }),
      (T = E.query === `` ? null : g(E.query)),
      (r[21] = p),
      (r[22] = c),
      (r[23] = C),
      (r[24] = S),
      (r[25] = g),
      (r[26] = T),
      (r[27] = E))
    : ((T = r[26]), (E = r[27]));
  let D = T,
    O,
    k;
  (r[28] === D
    ? ((O = r[29]), (k = r[30]))
    : ((O = () => {
        if (D === null) return;
        let e = JSON.parse(D)[0].map((e) => ft.mountRows(ee, e, `search:${D}`, Cn.rows(D, e)));
        return () => {
          for (let t of e) t();
        };
      }),
      (k = [D]),
      (r[28] = D),
      (r[29] = O),
      (r[30] = k)),
    (0, K.useEffect)(O, k));
  let A;
  return (
    r[31] !== b || r[32] !== E.matches || r[33] !== E.query
      ? ((A = { matches: E.matches, query: E.query, isPending: b }),
        (r[31] = b),
        (r[32] = E.matches),
        (r[33] = E.query),
        (r[34] = A))
      : (A = r[34]),
    A
  );
}
function En(e, t) {
  let [n, r, i] = JSON.parse(e);
  return en.listRefs({
    environmentId: n,
    input: {
      cwd: r,
      ...(i.length > 0 ? { query: i } : {}),
      ...(t === void 0 ? {} : { cursor: t }),
      limit: mn,
    },
  });
}
var Dn = I([]).pipe(R(`web:vcs-ref-pages:empty`)),
  On = F((e) => {
    let [t, n] = JSON.parse(e),
      r = n.map((e) => En(t, e ?? void 0));
    return I((e) => r.map((t) => e(t))).pipe(R(`web:vcs-ref-pages:${e}`));
  });
function kn(e) {
  let t = (0, q.c)(29),
    n;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = { targetKey: null, cursors: vn }), (t[0] = n))
    : (n = t[0]);
  let [r, o] = (0, K.useState)(n),
    { environmentId: s, cwd: c } = e,
    l,
    u,
    d;
  if (t[1] !== c || t[2] !== s || t[3] !== r.cursors || t[4] !== r.targetKey || t[5] !== e.query) {
    let n = e.query?.trim() ?? ``;
    d = s !== null && c !== null ? JSON.stringify([s, c, n]) : null;
    let i = r.targetKey === d ? r.cursors : vn,
      o = d === null ? null : JSON.stringify([d, i]);
    ((l = a),
      (u = o === null ? Dn : On(o)),
      (t[1] = c),
      (t[2] = s),
      (t[3] = r.cursors),
      (t[4] = r.targetKey),
      (t[5] = e.query),
      (t[6] = l),
      (t[7] = u),
      (t[8] = d));
  } else ((l = t[6]), (u = t[7]), (d = t[8]));
  let f = l(u),
    p;
  if (t[9] !== f) {
    let e = f.flatMap(Nn),
      n = new Map();
    for (let t of e) for (let e of t.refs) n.set(e.name, e);
    let r = e[0] ?? null,
      i = e.at(-1) ?? null;
    ((p =
      r === null || i === null
        ? null
        : {
            refs: [...n.values()],
            isRepo: r.isRepo,
            hasPrimaryRemote: r.hasPrimaryRemote,
            nextCursor: i.nextCursor,
            totalCount: Math.max(...e.map(Mn)),
          }),
      (t[9] = f),
      (t[10] = p));
  } else p = t[10];
  let m = p,
    h,
    g;
  if (t[11] !== f) {
    let e = f.find(jn);
    ((h = gt(f)),
      (g =
        e?._tag === `Failure`
          ? (() => {
              let t = i(e.cause);
              return t instanceof Error && t.message.trim().length > 0
                ? t.message
                : `Failed to load refs.`;
            })()
          : null),
      (t[11] = f),
      (t[12] = h),
      (t[13] = g));
  } else ((h = t[12]), (g = t[13]));
  let _ = g,
    v;
  t[14] === d
    ? (v = t[15])
    : ((v = () => {
        (o({ targetKey: d, cursors: vn }), d !== null && ee.refresh(En(d, void 0)));
      }),
      (t[14] = d),
      (t[15] = v));
  let y = v,
    b = m?.nextCursor,
    x;
  t[16] !== b || t[17] !== d
    ? ((x = () => {
        d !== null &&
          b != null &&
          o((e) => {
            let t = e.targetKey === d ? e.cursors : vn;
            return t.includes(b)
              ? { targetKey: d, cursors: t }
              : { targetKey: d, cursors: [...t, b] };
          });
      }),
      (t[16] = b),
      (t[17] = d),
      (t[18] = x))
    : (x = t[18]);
  let S = x,
    C = m?.refs ?? hn,
    w;
  t[19] === f ? (w = t[20]) : ((w = f.some(An)), (t[19] = f), (t[20] = w));
  let T;
  return (
    t[21] !== m ||
    t[22] !== _ ||
    t[23] !== h ||
    t[24] !== S ||
    t[25] !== y ||
    t[26] !== C ||
    t[27] !== w
      ? ((T = {
          data: m,
          refs: C,
          error: _,
          isPending: w,
          isFetchingNextPage: h,
          refresh: y,
          loadNext: S,
        }),
        (t[21] = m),
        (t[22] = _),
        (t[23] = h),
        (t[24] = S),
        (t[25] = y),
        (t[26] = C),
        (t[27] = w),
        (t[28] = T))
      : (T = t[28]),
    T
  );
}
function An(e) {
  return e.waiting;
}
function jn(e) {
  return e._tag === `Failure`;
}
function Mn(e) {
  return e.totalCount;
}
function Nn(e) {
  let t = ne(e, Pn);
  return t === null ? [] : [t];
}
function Pn() {
  return null;
}
function Fn(e, t) {
  return (
    e.environmentId === t.environmentId &&
    e.cwd === t.cwd &&
    e.query === t.query &&
    e.kind === t.kind &&
    e.imageOnly === t.imageOnly
  );
}
function In(e, t, n) {
  let r = (0, q.c)(33),
    i = n?.allowEmptyQuery === !0,
    a;
  r[0] === e.query
    ? (a = r[1])
    : ((a = e.query == null ? null : e.query.trim()), (r[0] = e.query), (r[1] = a));
  let o;
  r[2] !== a ||
  r[3] !== e.cwd ||
  r[4] !== e.environmentId ||
  r[5] !== e.imageOnly ||
  r[6] !== e.kind
    ? ((o = {
        environmentId: e.environmentId,
        cwd: e.cwd,
        query: a,
        kind: e.kind,
        imageOnly: e.imageOnly,
      }),
      (r[2] = a),
      (r[3] = e.cwd),
      (r[4] = e.environmentId),
      (r[5] = e.imageOnly),
      (r[6] = e.kind),
      (r[7] = o))
    : (o = r[7]);
  let s = o,
    c = wn(s, sn),
    l = ht(c.environmentId),
    { canReadFiles: u } = l,
    d,
    f,
    p;
  r[8] !== i ||
  r[9] !== u ||
  r[10] !== c.cwd ||
  r[11] !== c.environmentId ||
  r[12] !== c.imageOnly ||
  r[13] !== c.kind ||
  r[14] !== c.query ||
  r[15] !== t
    ? ((d =
        c.environmentId !== null && c.cwd !== null && c.query !== null && (i || c.query.length > 0)
          ? {
              environmentId: c.environmentId,
              input: {
                cwd: c.cwd,
                query: c.query.slice(0, 256).replace(/[\uD800-\uDBFF]$/, ``),
                limit: t,
                ...(c.kind ? { kind: c.kind } : {}),
                ...(c.imageOnly ? { imageOnly: !0 } : {}),
              },
            }
          : null),
      (f = W),
      (p = u && d !== null ? ut.searchEntries(d) : null),
      (r[8] = i),
      (r[9] = u),
      (r[10] = c.cwd),
      (r[11] = c.environmentId),
      (r[12] = c.imageOnly),
      (r[13] = c.kind),
      (r[14] = c.query),
      (r[15] = t),
      (r[16] = d),
      (r[17] = f),
      (r[18] = p))
    : ((d = r[16]), (f = r[17]), (p = r[18]));
  let m = f(p),
    h = d !== null,
    g = m.data?.entries ?? gn,
    _ =
      !h || l.isPending
        ? null
        : u
          ? m.error
          : (l.error ?? `This connection cannot search host files.`),
    v;
  r[19] !== c || r[20] !== l.isPending || r[21] !== h || r[22] !== s || r[23] !== m.isPending
    ? ((v = !Fn(s, c) || (h && (l.isPending || m.isPending))),
      (r[19] = c),
      (r[20] = l.isPending),
      (r[21] = h),
      (r[22] = s),
      (r[23] = m.isPending),
      (r[24] = v))
    : (v = r[24]);
  let y = c.query ?? ``,
    b = m.data?.truncated ?? !1,
    x;
  return (
    r[25] !== c ||
    r[26] !== m.refresh ||
    r[27] !== g ||
    r[28] !== _ ||
    r[29] !== v ||
    r[30] !== y ||
    r[31] !== b
      ? ((x = {
          entries: g,
          error: _,
          isPending: v,
          searchedTarget: c,
          searchedQuery: y,
          truncated: b,
          refresh: m.refresh,
        }),
        (r[25] = c),
        (r[26] = m.refresh),
        (r[27] = g),
        (r[28] = _),
        (r[29] = v),
        (r[30] = y),
        (r[31] = b),
        (r[32] = x))
      : (x = r[32]),
    x
  );
}
function Ln(e) {
  let t = (0, q.c)(1),
    n;
  return (
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = { allowEmptyQuery: !0 }), (t[0] = n))
      : (n = t[0]),
    In(e, cn, n)
  );
}
function Rn(e) {
  let t = (0, q.c)(28),
    n = e.environmentId !== null && e.cwd !== null,
    r = ht(e.environmentId),
    i = n && r.canReadFiles,
    a = n && r.isPending,
    o = e.query,
    s;
  t[0] === o ? (s = t[1]) : ((s = o.trim()), (t[0] = o), (t[1] = s));
  let c = s.length > 0,
    l = o.length > 256,
    u = wn(o, ln),
    d;
  t[2] !== i ||
  t[3] !== u ||
  t[4] !== c ||
  t[5] !== l ||
  t[6] !== e.caseSensitive ||
  t[7] !== e.cwd ||
  t[8] !== e.environmentId ||
  t[9] !== e.useRegex ||
  t[10] !== e.wholeWord
    ? ((d =
        i &&
        e.environmentId !== null &&
        e.cwd !== null &&
        c &&
        !l &&
        u.trim().length > 0 &&
        u.length <= 256
          ? ct({
              environmentId: e.environmentId,
              input: {
                cwd: e.cwd,
                query: u,
                limit: un,
                caseSensitive: e.caseSensitive,
                wholeWord: e.wholeWord,
                useRegex: e.useRegex,
              },
            })
          : null),
      (t[2] = i),
      (t[3] = u),
      (t[4] = c),
      (t[5] = l),
      (t[6] = e.caseSensitive),
      (t[7] = e.cwd),
      (t[8] = e.environmentId),
      (t[9] = e.useRegex),
      (t[10] = e.wholeWord),
      (t[11] = d))
    : (d = t[11]);
  let f = W(d),
    p;
  t[12] !== f.failure || t[13] !== f.isPending
    ? ((p =
        !f.isPending && fn(f.failure) && f.failure.failure === `search_index_scan_timed_out`
          ? f.failure
          : null),
      (t[12] = f.failure),
      (t[13] = f.isPending),
      (t[14] = p))
    : (p = t[14]);
  let m = p,
    { refresh: h } = f,
    g,
    _;
  (t[15] !== h || t[16] !== m
    ? ((g = () => {
        if (m === null) return;
        let e = window.setTimeout(h, dn);
        return () => {
          window.clearTimeout(e);
        };
      }),
      (_ = [h, m]),
      (t[15] = h),
      (t[16] = m),
      (t[17] = g),
      (t[18] = _))
    : ((g = t[17]), (_ = t[18])),
    (0, K.useEffect)(g, _));
  let v = f.data?.matches ?? _n,
    y =
      !n || a
        ? null
        : i
          ? l
            ? `Search is limited to 256 characters.`
            : f.error
          : (r.error ?? `This connection cannot search host files.`),
    b = a || (i && c && !l && (o !== u || f.isPending)),
    x = f.data?.truncated ?? !1,
    S = e.useRegex && f.data?.regexFallbackError !== void 0,
    C;
  return (
    t[19] !== i ||
    t[20] !== c ||
    t[21] !== a ||
    t[22] !== v ||
    t[23] !== y ||
    t[24] !== b ||
    t[25] !== x ||
    t[26] !== S
      ? ((C = {
          canReadFiles: i,
          isCheckingAccess: a,
          matches: v,
          error: y,
          isPending: b,
          hasQuery: c,
          truncated: x,
          invalidRegex: S,
        }),
        (t[19] = i),
        (t[20] = c),
        (t[21] = a),
        (t[22] = v),
        (t[23] = y),
        (t[24] = b),
        (t[25] = x),
        (t[26] = S),
        (t[27] = C))
      : (C = t[27]),
    C
  );
}
function zn(e, t) {
  let n =
      t?.enabled !== !1 &&
      e.environmentId !== null &&
      e.threadId !== null &&
      e.fromTurnCount !== null &&
      e.toTurnCount !== null,
    r =
      n && e.fromTurnCount === 0
        ? {
            environmentId: e.environmentId,
            input: {
              threadId: e.threadId,
              toTurnCount: e.toTurnCount,
              ignoreWhitespace: e.ignoreWhitespace,
            },
          }
        : null,
    i =
      n && e.fromTurnCount !== 0
        ? {
            environmentId: e.environmentId,
            input: {
              threadId: e.threadId,
              fromTurnCount: e.fromTurnCount,
              toTurnCount: e.toTurnCount,
              ignoreWhitespace: e.ignoreWhitespace,
            },
          }
        : null,
    a = W(r === null ? null : G.fullThreadDiff(r)),
    o = W(i === null ? null : G.turnDiff(i));
  return r === null ? o : a;
}
function Bn(e, t) {
  let n = (0, q.c)(4),
    r,
    i;
  if (n[0] !== t || n[1] !== e) {
    let a = e === null ? null : { threadId: e.threadId, itemId: e.itemId, revision: e.revision };
    ((r = W),
      (i =
        e === null || a === null
          ? null
          : t
            ? t(a)
            : G.turnItem({ environmentId: e.environmentId, input: a })),
      (n[0] = t),
      (n[1] = e),
      (n[2] = r),
      (n[3] = i));
  } else ((r = n[2]), (i = n[3]));
  return r(i);
}
export {
  bt as _,
  Rn as a,
  Bn as c,
  tn as d,
  on as f,
  Qt as g,
  Zt as h,
  kn as i,
  rn as l,
  an as m,
  Ln as n,
  In as o,
  en as p,
  wn as r,
  Tn as s,
  zn as t,
  nn as u,
  _t as v,
  vt as y,
};
