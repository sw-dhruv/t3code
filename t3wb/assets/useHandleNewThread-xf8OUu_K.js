import { n as e } from "./jsx-runtime-BQExFN_X.js";
import {
  Bu as t,
  E as n,
  Ju as r,
  N as i,
  Nu as a,
  Q as o,
  T_ as s,
  Uu as c,
  X as l,
  Y as u,
  Z as d,
  _ as f,
  _C as p,
  _g as m,
  bd as h,
  gf as g,
  i as _,
  lr as v,
  mC as y,
  s as ee,
  tt as te,
  vd as b,
  yd as ne,
} from "./utils-1Y4QGQo8.js";
import { St as re, en as ie, tn as ae } from "./themePalette-9POlM2pJ.js";
import { a as x } from "./useParams-B8cb_ys_.js";
import { E as S, K as C, l as w, o as oe, s as se, u as ce, w as T } from "./entities-rSoMGcP1.js";
import { k as le, m as E, o as D } from "./toast-C60W5nmw.js";
import { r as ue } from "./useSettings-DgNTOQW4.js";
import { a as O, c as de, n as fe } from "./projectGrouping-dodI5dl3.js";
import { i as pe, s as k } from "./projectFilesQueryState-DpmZKvbB.js";
import { r as A, t as j } from "./uiStateStore-CCdN_Jzr.js";
import { m as M } from "./Sidebar.logic-BjlsfGgi.js";
import { t as N } from "./t3ProjectFile-blok1mJm.js";
import { t as me } from "./olderSettledShelf-D0gqhVv9.js";
import { S as he } from "./usageLimits-m4NJfv9j.js";
var P = e();
async function ge(e, t) {
  let n = await g(a, pe(e, t, m), { reportDefect: !1, reportFailure: !1 }),
    r = k(e, t, m, n._tag === `Success` ? n.value : null);
  return r === null || r.exists === !1 || r.truncated ? null : N(r.contents);
}
var F = `t3code:last-used-project:v1`,
  I = y(p);
function L() {
  try {
    return c(F, I);
  } catch {
    return null;
  }
}
function R(e) {
  return {
    ...(e?.branch === void 0 ? {} : { branch: e.branch }),
    ...(e?.worktreePath === void 0 ? {} : { worktreePath: e.worktreePath }),
    ...(e?.envMode === void 0 ? {} : { envMode: e.envMode }),
    ...(e?.startFromOrigin === void 0 ? {} : { startFromOrigin: e.startFromOrigin }),
  };
}
function z() {
  let e = (0, P.c)(2),
    t = x(),
    n;
  return (e[0] === t ? (n = e[1]) : ((n = B(t)), (e[0] = t), (e[1] = n)), n);
}
function B(e) {
  let t = () => {
    let t = e.state.matches[e.state.matches.length - 1]?.params ?? {};
    return E(t);
  };
  return (r, c) => {
    let p = se(),
      m = de(ue()),
      g = a.get(re),
      y = g.get(r.environmentId)?.settings ?? s,
      {
        getComposerDraft: b,
        getDraftSessionByLogicalProjectKey: x,
        getDraftSession: S,
        getDraftThread: C,
        applyStickyState: T,
        setDraftThreadContext: E,
        setLogicalProjectDraftThreadId: D,
        setModelSelection: O,
        setPrompt: pe,
      } = i.getState(),
      k = (e) => {
        c?.prompt !== void 0 && (f(b(e)) || pe(e, c.prompt));
      },
      A = e.state.location.href,
      j = () => e.state.location.href !== A,
      M = t(),
      N = M?.kind === `server` ? w(M.threadRef) : null,
      P = M?.kind === `draft` ? S(M.draftId) : null,
      F = M ? b(M.kind === `server` ? M.threadRef : M.draftId) : null,
      I = u(F, te(N)) ? (F?.activeProvider ?? null) : null,
      L = (I ? (F?.modelSelectionByProvider[I] ?? null) : null) ?? N?.modelSelection ?? null,
      z = F?.interactionMode ?? N?.interactionMode ?? P?.interactionMode ?? null,
      B = p.find((e) => e.id === r.projectId && e.environmentId === r.environmentId),
      V = () => j() || (B !== void 0 && oe(r) === null),
      H = ae(y, B?.id ?? null, B),
      U = H.settings.defaultModelSelection ?? null,
      W = he({
        defaultSelection:
          U ??
          (L || i.getState().stickyActiveProvider !== null
            ? null
            : v(g.get(r.environmentId)?.providers ?? [], y, r.projectId)),
        fallbackSelection: y.fallbackModelSelection ?? null,
        providers: g.get(r.environmentId)?.providers ?? [],
        settings: y,
        projectId: r.projectId,
        now: Date.now(),
      }),
      _e = W.fallback ? W.selection : U,
      G = H.settings.defaultRuntimeMode,
      K = (e) =>
        o({
          projectDefaultSelection: _e ?? null,
          carrySelection: L,
          carrySourceDraftId: M?.kind === `draft` ? M.draftId : null,
          destinationDraftId: e,
        }),
      ve = async () => {
        let e =
          B !== void 0 &&
          H.settings.defaultThreadEnvMode === null &&
          a.get(le.connectedEnvironmentIdsAtom).includes(B.environmentId)
            ? await ge(B.environmentId, B.workspaceRoot)
            : null;
        return ie({
          projectSettings: ae(y, B?.id ?? null, B, e),
          workspaceRoot: B?.workspaceRoot ?? null,
          newProjectsRoot: g.get(r.environmentId)?.newProjectsRoot,
          projectHasThreads:
            ce().some((e) => e.environmentId === r.environmentId && e.projectId === r.projectId) ||
            me([{ environmentId: r.environmentId, id: r.projectId }], []) > 0,
        });
      },
      q = B ? fe(B, m) : h(r),
      ye = c?.branch !== void 0,
      be = c?.worktreePath !== void 0,
      xe = c?.envMode !== void 0,
      Se = c?.startFromOrigin !== void 0,
      J = x(q),
      Y = J ? ne(J.environmentId, J.threadId) : null,
      X = J !== null && J.promotedTo == null && Y !== null && w(Y) === null ? J : null;
    Y && X === null && n(Y);
    let Z = X && !f(b(X.draftId)) ? X : null,
      Q = M ? (M.kind === `server` ? C(M.threadRef) : S(M.draftId)) : null;
    if (Z)
      return (async () => {
        let n = M?.kind === `draft` && M.draftId === Z.draftId,
          i = ye || be || xe || Se,
          a = null;
        if (i) a = R(c);
        else if (!n) {
          let e = await ve();
          if (V()) return null;
          let n = t(),
            r = n?.kind === `draft` && n.draftId === Z.draftId,
            i = Y !== null && w(Y) !== null,
            o = x(q)?.draftId !== Z.draftId,
            s = f(b(Z.draftId));
          if (r || i || o || s) return null;
          a = {
            branch: null,
            worktreePath: null,
            envMode: e,
            startFromOrigin: d({
              envMode: e,
              newWorktreesStartFromOrigin: H.settings.newWorktreesStartFromOrigin,
            }),
          };
        }
        a &&
          E(Z.draftId, {
            ...a,
            ...(n ? {} : { runtimeMode: G }),
            ...(z ? { interactionMode: z } : {}),
          });
        let o = b(Z.draftId);
        if (!l(o)) {
          T(Z.draftId);
          let e = K(Z.draftId);
          e && O(Z.draftId, e, { replaceOptions: !0 });
        }
        D(q, r, Z.draftId, {
          threadId: Z.threadId,
          ...a,
          ...(n ? {} : { runtimeMode: G }),
          ...(z ? { interactionMode: z } : {}),
        });
        let s = { draftId: Z.draftId, threadId: Z.threadId };
        k(Z.draftId);
        let u = t();
        return (
          (u?.kind === `draft` && u.draftId === Z.draftId) ||
            (await e.navigate({
              to: `/draft/$draftId`,
              params: { draftId: Z.draftId },
              replace: c?.replace ?? !1,
            })),
          s
        );
      })();
    if (
      Q &&
      M?.kind === `draft` &&
      Q.logicalProjectKey === q &&
      Q.promotedTo == null &&
      !f(b(M.draftId))
    )
      return (
        (ye || be || xe || Se) && E(M.draftId, R(c)),
        D(q, r, M.draftId, {
          threadId: Q.threadId,
          createdAt: Q.createdAt,
          runtimeMode: Q.runtimeMode,
          interactionMode: Q.interactionMode,
          ...R(c),
        }),
        k(M.draftId),
        Promise.resolve({ draftId: M.draftId, threadId: Q.threadId })
      );
    let $ = _(),
      Ce = ee(),
      we = new Date().toISOString();
    return (async () => {
      let t = c?.envMode ?? (await ve());
      if (V()) return null;
      let n = x(q);
      if (n && n.draftId !== J?.draftId && w(ne(n.environmentId, n.threadId)) === null)
        return (
          D(q, r, n.draftId, {
            threadId: n.threadId,
            createdAt: n.createdAt,
            runtimeMode: n.runtimeMode,
            interactionMode: n.interactionMode,
            ...R(c),
          }),
          k(n.draftId),
          await e.navigate({
            to: `/draft/$draftId`,
            params: { draftId: n.draftId },
            replace: c?.replace ?? !1,
          }),
          { draftId: n.draftId, threadId: n.threadId }
        );
      (D(q, r, $, {
        threadId: Ce,
        createdAt: we,
        branch: c?.branch ?? null,
        worktreePath: c?.worktreePath ?? null,
        envMode: t,
        startFromOrigin:
          c?.startFromOrigin ??
          d({ envMode: t, newWorktreesStartFromOrigin: H.settings.newWorktreesStartFromOrigin }),
        runtimeMode: G,
        ...(z ? { interactionMode: z } : {}),
      }),
        T($));
      let i = K($);
      return (
        i && O($, i, { replaceOptions: !0 }),
        k($),
        await e.navigate({
          to: `/draft/$draftId`,
          params: { draftId: $ },
          replace: c?.replace ?? !1,
        }),
        { draftId: $, threadId: Ce }
      );
    })();
  };
}
function V(e, t, n, r = !0) {
  let i = e.find((e) => e.archivedAt == null && h(b(e.environmentId, e.id)) === n);
  if (i) return b(i.environmentId, i.id);
  if (!r) return null;
  let [a] = M({
    items: e.filter((e) => e.archivedAt == null),
    preferredIds: t,
    getId: O,
    getPreferenceIds: (e) => [O(e), j(e.workspaceRoot)],
  });
  return a ? b(a.environmentId, a.id) : null;
}
function H() {
  let e = (0, P.c)(18),
    n = A(W),
    [a] = r(F, null, I),
    o;
  e[0] === a ? (o = e[1]) : ((o = C(a)), (e[0] = a), (e[1] = o));
  let s = t(o),
    c = D(),
    l = c?.kind === `server` ? c.threadRef : null,
    u = c?.kind === `draft` ? c.draftId : null,
    d = S(l),
    f = i(U),
    p;
  e[2] !== f || e[3] !== c
    ? ((p = () =>
        c
          ? c.kind === `server`
            ? f(c.threadRef)
            : i.getState().getDraftSession(c.draftId)
          : null),
      (e[2] = f),
      (e[3] = c),
      (e[4] = p))
    : (p = e[4]);
  let m = i(p),
    h = T(),
    g = z(),
    _;
  e[5] !== s || e[6] !== a || e[7] !== n || e[8] !== h
    ? ((_ = V(h, n, a, s)), (e[5] = s), (e[6] = a), (e[7] = n), (e[8] = h), (e[9] = _))
    : (_ = e[9]);
  let v = _,
    y;
  return (
    e[10] !== m ||
    e[11] !== d ||
    e[12] !== s ||
    e[13] !== v ||
    e[14] !== g ||
    e[15] !== u ||
    e[16] !== l
      ? ((y = {
          activeDraftThread: m,
          activeThread: d,
          defaultProjectRef: v,
          defaultProjectFallbackReady: s,
          handleNewThread: g,
          routeDraftId: u,
          routeThreadRef: l,
        }),
        (e[10] = m),
        (e[11] = d),
        (e[12] = s),
        (e[13] = v),
        (e[14] = g),
        (e[15] = u),
        (e[16] = l),
        (e[17] = y))
      : (y = e[17]),
    y
  );
}
function U(e) {
  return e.getDraftThread;
}
function W(e) {
  return e.projectOrder;
}
export { V as a, L as i, B as n, H as o, I as r, z as s, F as t };
