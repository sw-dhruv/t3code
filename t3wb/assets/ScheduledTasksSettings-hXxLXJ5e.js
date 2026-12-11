import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { n as i } from "./chevron-up-BAGflp-L.js";
import { r as a } from "./triangle-alert-DdVHj3Ls.js";
import { n as o, t as s } from "./inbox-TBJMnKhX.js";
import { t as c } from "./ellipsis-4D4VP9Z-.js";
import { t as l } from "./message-square-DMppsz84.js";
import { t as u } from "./pencil-D7ZkQwzH.js";
import { t as d } from "./play-Bnl2Pyal.js";
import { t as f } from "./plus-J29_EOwO.js";
import { t as p } from "./trash-2-CZPBkVZ1.js";
import {
  $r as m,
  Bu as h,
  Cg as g,
  Ei as _,
  Gg as v,
  Hg as y,
  Il as b,
  Jl as x,
  Rh as S,
  Tf as C,
  Ui as w,
  Vg as T,
  Wn as E,
  Xr as D,
  Yr as O,
  _f as k,
  ci as A,
  gi as j,
  ki as M,
  li as N,
  pi as P,
  sr as F,
  t as I,
  vS as L,
  xi as R,
  xm as z,
  yd as B,
  yg as V,
} from "./utils-1Y4QGQo8.js";
import { Mt as H, xt as U } from "./themePalette-9POlM2pJ.js";
import { Vt as W } from "./runtime-Ds8xo4oH.js";
import {
  a as G,
  c as K,
  i as q,
  l as ee,
  n as te,
  o as ne,
  s as re,
  t as ie,
  u as ae,
} from "./combobox-D3vz2731.js";
import { a as J, c as Y, o as oe, s as X, t as se } from "./select-DGxPfvFj.js";
import { t as ce } from "./refresh-icon-tnaLTp9Y.js";
import { E as le, H as ue, I as de, nt as fe, w as pe } from "./entities-rSoMGcP1.js";
import { c as me, g as he, i as ge, w as _e } from "./toast-C60W5nmw.js";
import { d as ve, r as ye, u as be } from "./session-Ccn5ptHQ.js";
import { n as xe, t as Se } from "./query-DMRAeGKJ.js";
import { t as Ce } from "./use-atom-command-BASHMMfv.js";
import { n as we } from "./useNavigate-2eWU8JWM.js";
import { t as Te } from "./link-CpPlHRz0.js";
import { t as Ee } from "./toastHelpers-CSQRKo4F.js";
import { i as De, p as Oe, s as ke } from "./queries-DubXFZDD.js";
import { M as Ae, j as je, v as Me } from "./useSettings-DgNTOQW4.js";
import { s as Ne } from "./timestampFormat-DrL96KcE.js";
import { t as Pe } from "./textarea-CKNJBEVU.js";
import {
  a as Fe,
  c as Ie,
  d as Le,
  l as Re,
  n as ze,
  o as Be,
  s as Ve,
  u as He,
} from "./dialog-UTxTeI0_.js";
import { n as Ue } from "./scroll-area-CyLmt-YO.js";
import { a as We, i as Ge, o as Ke, r as qe, t as Je } from "./empty-BCUCp1Xb.js";
import { f as Ye } from "./settingsSearch-CmbQxk8c.js";
import { n as Xe } from "./EnvironmentMachineIcon-DRzFR4ls.js";
import { i as Ze } from "./managedPolicy-CWKNzbRf.js";
import { C as Qe, m as $e, p as et } from "./settingsScope-BNIcqqSl.js";
import { r as tt } from "./cloudLinkState-WsKsDT82.js";
import { n as nt, t as rt } from "./ConnectionStatusDot-B6gBTyAI.js";
import {
  S as it,
  _ as at,
  a as ot,
  b as st,
  c as ct,
  d as lt,
  f as ut,
  g as dt,
  i as ft,
  l as pt,
  m as mt,
  n as ht,
  o as gt,
  p as _t,
  r as vt,
  s as yt,
  t as bt,
  u as xt,
  v as St,
  x as Ct,
  y as wt,
} from "./scheduledTasksSettings.logic-CF1DG4ml.js";
import {
  Dn as Tt,
  La as Et,
  Nt as Dt,
  Tr as Ot,
  dn as kt,
  ga as At,
  ha as jt,
  jt as Mt,
  ma as Nt,
  wr as Pt,
} from "./workbench-B-DMPZT0.js";
import { C as Ft, a as It, i as Lt, n as Rt, s as zt, x as Bt } from "./settingsLayout-B-B14cLJ.js";
import { n as Vt } from "./ProviderModelPicker-DDiqey4B.js";
import { a as Ht, t as Ut } from "./EnvironmentRow-BnwWi3gX.js";
var Z = e(t(), 1),
  Q = n();
function Wt(e, t) {
  if (e.url !== null) return { address: e.url, copyable: !0, note: null };
  if (t === null)
    return {
      address: e.path,
      copyable: !1,
      note: `Link this environment to T3 Connect for a public URL.`,
    };
  let n = new URL(e.path, t);
  return {
    address: n.href,
    copyable: !0,
    note: z(n.hostname)
      ? `Only this computer can call this address. Link T3 Connect for a public URL.`
      : `Works wherever this environment's address is reachable, for example over Tailscale or your own proxy. Link T3 Connect for a public URL.`,
  };
}
var $ = e(r(), 1);
function Gt(e) {
  let t = (0, Q.c)(59),
    {
      items: n,
      filteredItems: r,
      value: i,
      query: a,
      onQueryChange: o,
      open: s,
      onOpenChange: c,
      onSelectItem: l,
      hasNextPage: u,
      isFetchingNextPage: d,
      onLoadNext: f,
      statusText: p,
      notice: h,
      originControl: g,
      popupProps: _,
      renderItem: v,
      getItemType: y,
      children: b,
    } = e,
    x = (0, Z.useRef)(null),
    S = (0, Z.useId)(),
    C;
  t[0] === c
    ? (C = t[1])
    : ((C = (e) => {
        (e || (x.current = null), c(e));
      }),
      (t[0] = c),
      (t[1] = C));
  let w = C,
    [T, E] = (0, Z.useState)(!1),
    [k, A] = (0, Z.useState)(!1),
    j;
  t[2] !== u || t[3] !== d || t[4] !== f
    ? ((j = () => {
        u && !d && f();
      }),
      (t[2] = u),
      (t[3] = d),
      (t[4] = f),
      (t[5] = j))
    : (j = t[5]);
  let M = j,
    N = (0, Z.useRef)(null),
    P;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = () => {
        let e = N.current?.getState();
        e && (E(!e.isAtStart), A(!e.isAtEnd));
      }),
      (t[6] = P))
    : (P = t[6]);
  let F = P,
    L = Dt(N, F),
    R;
  t[7] === s
    ? (R = t[8])
    : ((R = (e, t) => {
        ((x.current = typeof e == `string` ? e : null),
          !(!s || t.index < 0 || t.reason !== `keyboard`) &&
            N.current?.scrollIndexIntoView?.({ index: t.index, animated: !1 }));
      }),
      (t[7] = s),
      (t[8] = R));
  let z;
  t[9] === o
    ? (z = t[10])
    : ((z = (e) => {
        (o(e.target.value), N.current?.scrollToOffset?.({ offset: 0, animated: !1 }));
      }),
      (t[9] = o),
      (t[10] = z));
  let B;
  t[11] !== r || t[12] !== l
    ? ((B = (e) => {
        if (e.key !== `Enter` || e.nativeEvent.isComposing || e.keyCode === 229) return;
        let t = x.current;
        t !== null &&
          r.includes(t) &&
          (e.preventBaseUIHandler?.(),
          e.preventDefault(),
          e.stopPropagation(),
          (x.current = null),
          l(t));
      }),
      (t[11] = r),
      (t[12] = l),
      (t[13] = B))
    : (B = t[13]);
  let V;
  t[14] !== a || t[15] !== z || t[16] !== B
    ? ((V = (0, $.jsx)(K, { placeholder: `Search refs...`, value: a, onChange: z, onKeyDown: B })),
      (t[14] = a),
      (t[15] = z),
      (t[16] = B),
      (t[17] = V))
    : (V = t[17]);
  let H;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, $.jsx)(te, { children: `No refs found.` })), (t[18] = H))
    : (H = t[18]);
  let U;
  t[19] === y ? (U = t[20]) : ((U = y ? { getItemType: y } : {}), (t[19] = y), (t[20] = U));
  let W;
  t[21] === v
    ? (W = t[22])
    : ((W = (e) => {
        let { item: t, index: n } = e;
        return v(t, n);
      }),
      (t[21] = v),
      (t[22] = W));
  let G;
  t[23] !== k || t[24] !== T
    ? ((G = I(
        `min-h-0 max-h-56 scrollbar-gutter-stable overflow-x-hidden overscroll-y-contain ps-1 pe-0 py-2`,
        Ue({ top: T, bottom: k }),
      )),
      (t[23] = k),
      (t[24] = T),
      (t[25] = G))
    : (G = t[25]);
  let q;
  t[26] !== L ||
  t[27] !== M ||
  t[28] !== r ||
  t[29] !== v ||
  t[30] !== W ||
  t[31] !== G ||
  t[32] !== U
    ? ((q = (0, $.jsx)(`div`, {
        className: `relative flex min-h-0 w-full max-h-56 flex-1 flex-col overflow-hidden`,
        children: (0, $.jsx)(ne, {
          className: `flex size-full min-h-0 min-w-0 flex-col`,
          children: (0, $.jsx)(Mt, {
            ref: L,
            data: r,
            initialScrollOffset: 0,
            keyExtractor: Kt,
            ...U,
            renderItem: W,
            extraData: v,
            estimatedItemSize: 28,
            drawDistance: 336,
            onScroll: F,
            onLayout: F,
            onReady: F,
            onEndReached: M,
            onEndReachedThreshold: 0.5,
            className: G,
          }),
        }),
      })),
      (t[26] = L),
      (t[27] = M),
      (t[28] = r),
      (t[29] = v),
      (t[30] = W),
      (t[31] = G),
      (t[32] = U),
      (t[33] = q))
    : (q = t[33]);
  let ae;
  t[34] !== g || t[35] !== S
    ? ((ae = g
        ? (0, $.jsxs)(O, {
            children: [
              (0, $.jsx)(m, {
                render: (0, $.jsxs)(`label`, {
                  htmlFor: S,
                  className: `flex cursor-pointer items-center justify-between gap-3 border-t border-border/60 px-3 py-2 text-xs`,
                  children: [
                    (0, $.jsxs)(`span`, {
                      className: `flex min-w-0 items-center gap-1.5 font-medium text-muted-foreground`,
                      children: [
                        (0, $.jsx)(ce, { "aria-hidden": `true`, className: `size-3 shrink-0` }),
                        (0, $.jsx)(`span`, {
                          className: `truncate`,
                          children: `Start from remote`,
                        }),
                      ],
                    }),
                    (0, $.jsx)(Nt, {
                      id: S,
                      checked: g.checked,
                      size: `sm`,
                      "aria-label": `Start worktree from remote`,
                      onCheckedChange: (e) => g.onCheckedChange(!!e),
                    }),
                  ],
                }),
              }),
              (0, $.jsx)(D, {
                side: `top`,
                className: `max-w-72 whitespace-normal`,
                children: `Uses the latest commit of the base branch’s tracked remote branch, even if its name differs. Otherwise uses the same-named branch on origin. Uses your local branch if that remote branch is missing.`,
              }),
            ],
          })
        : null),
      (t[34] = g),
      (t[35] = S),
      (t[36] = ae))
    : (ae = t[36]);
  let J;
  t[37] === h
    ? (J = t[38])
    : ((J = h ? (0, $.jsx)(ee, { children: h }) : null), (t[37] = h), (t[38] = J));
  let Y;
  t[39] === p
    ? (Y = t[40])
    : ((Y = p ? (0, $.jsx)(ee, { children: p }) : null), (t[39] = p), (t[40] = Y));
  let oe;
  t[41] !== q || t[42] !== ae || t[43] !== J || t[44] !== Y
    ? ((oe = (0, $.jsxs)(`div`, {
        className: `flex min-h-0 flex-1 flex-col overflow-hidden`,
        children: [H, q, ae, J, Y],
      })),
      (t[41] = q),
      (t[42] = ae),
      (t[43] = J),
      (t[44] = Y),
      (t[45] = oe))
    : (oe = t[45]);
  let X;
  t[46] !== _ || t[47] !== oe || t[48] !== V
    ? ((X = (0, $.jsxs)(re, { ..._, children: [V, oe] })),
      (t[46] = _),
      (t[47] = oe),
      (t[48] = V),
      (t[49] = X))
    : (X = t[49]);
  let se;
  return (
    t[50] !== b ||
    t[51] !== r ||
    t[52] !== w ||
    t[53] !== n ||
    t[54] !== s ||
    t[55] !== X ||
    t[56] !== R ||
    t[57] !== i
      ? ((se = (0, $.jsxs)(ie, {
          items: n,
          filteredItems: r,
          autoHighlight: !0,
          virtualized: !0,
          onItemHighlighted: R,
          onOpenChange: w,
          open: s,
          value: i,
          children: [b, X],
        })),
        (t[50] = b),
        (t[51] = r),
        (t[52] = w),
        (t[53] = n),
        (t[54] = s),
        (t[55] = X),
        (t[56] = R),
        (t[57] = i),
        (t[58] = se))
      : (se = t[58]),
    se
  );
}
function Kt(e) {
  return e;
}
function qt(e) {
  let t = (0, Q.c)(15),
    { branch: n, projectCwd: r, index: i, value: a, disabled: o, onClick: s, onContextMenu: c } = e,
    l = n.name,
    u = n.worktreePath && r && n.worktreePath !== r,
    d = n.current
      ? `current`
      : u
        ? `worktree`
        : n.isRemote
          ? `remote`
          : n.isDefault
            ? `default`
            : null,
    f = a ?? l,
    p;
  t[0] === l
    ? (p = t[1])
    : ((p = (0, $.jsx)(kt, { value: l, className: `flex-1` })), (t[0] = l), (t[1] = p));
  let m;
  t[2] === d
    ? (m = t[3])
    : ((m =
        d &&
        (0, $.jsx)(`span`, {
          className: `shrink-0 text-3xs text-muted-foreground/45`,
          children: d,
        })),
      (t[2] = d),
      (t[3] = m));
  let h;
  t[4] !== p || t[5] !== m
    ? ((h = (0, $.jsxs)(`div`, {
        className: `flex w-full min-w-0 items-center justify-between gap-2`,
        children: [p, m],
      })),
      (t[4] = p),
      (t[5] = m),
      (t[6] = h))
    : (h = t[6]);
  let g;
  return (
    t[7] !== o ||
    t[8] !== i ||
    t[9] !== l ||
    t[10] !== s ||
    t[11] !== c ||
    t[12] !== f ||
    t[13] !== h
      ? ((g = (0, $.jsx)(
          q,
          {
            disabled: o,
            hideIndicator: !0,
            index: i,
            value: f,
            onClick: s,
            onContextMenu: c,
            children: h,
          },
          l,
        )),
        (t[7] = o),
        (t[8] = i),
        (t[9] = l),
        (t[10] = s),
        (t[11] = c),
        (t[12] = f),
        (t[13] = h),
        (t[14] = g))
      : (g = t[14]),
    g
  );
}
function Jt(e) {
  let t = (0, Q.c)(54),
    {
      environmentId: n,
      cwd: r,
      value: a,
      onValueChange: o,
      startFromOrigin: s,
      onStartFromOriginChange: c,
      disabled: l,
      id: u,
    } = e,
    d = l !== void 0 && l,
    [f, p] = (0, Z.useState)(!1),
    [m, h] = (0, Z.useState)(``),
    g;
  t[0] === m ? (g = t[1]) : ((g = b(m.trim())), (t[0] = m), (t[1] = g));
  let _;
  t[2] !== r || t[3] !== n || t[4] !== g
    ? ((_ = { environmentId: n, cwd: r, query: g }), (t[2] = r), (t[3] = n), (t[4] = g), (t[5] = _))
    : (_ = t[5]);
  let v = De(_),
    y;
  t[6] !== r || t[7] !== n || t[8] !== a
    ? ((y =
        r && a ? Oe.listRefs({ environmentId: n, input: { cwd: r, query: a, limit: 10 } }) : null),
      (t[6] = r),
      (t[7] = n),
      (t[8] = a),
      (t[9] = y))
    : (y = t[9]);
  let x = xe(y),
    S;
  t[10] !== v.refs || t[11] !== x || t[12] !== a
    ? ((S = v.refs.find((e) => e.name === a) ?? x.data?.refs.find((e) => e.name === a)),
      (t[10] = v.refs),
      (t[11] = x),
      (t[12] = a),
      (t[13] = S))
    : (S = t[13]);
  let C = S,
    T = a || null,
    E = C ? C.isRemote === !0 : null,
    D;
  t[14] !== s || t[15] !== T || t[16] !== E
    ? ((D = Qe({
        activeWorktreePath: null,
        effectiveEnvMode: `worktree`,
        resolvedActiveBranch: T,
        resolvedActiveBranchIsRemote: E,
        startFromOrigin: s,
      })),
      (t[14] = s),
      (t[15] = T),
      (t[16] = E),
      (t[17] = D))
    : (D = t[17]);
  let O = D,
    k,
    A;
  t[18] === v.refs
    ? ((k = t[19]), (A = t[20]))
    : ((k = new Map(v.refs.map(Yt))),
      (A = [...k.keys()]),
      (t[18] = v.refs),
      (t[19] = k),
      (t[20] = A));
  let j = A,
    M = v.data?.nextCursor != null,
    N =
      v.error ??
      (v.isPending && v.data === null
        ? `Loading refs...`
        : v.isFetchingNextPage
          ? `Loading more refs...`
          : M
            ? `Showing ${v.refs.length} of ${v.data?.totalCount} refs`
            : null),
    P;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (e) => {
        (p(e), e || h(``));
      }),
      (t[21] = P))
    : (P = t[21]);
  let F = P,
    I = a || null,
    L = f && !d,
    R;
  t[22] === o
    ? (R = t[23])
    : ((R = (e) => {
        (o(e), F(!1));
      }),
      (t[22] = o),
      (t[23] = R));
  let z;
  t[24] !== c || t[25] !== s
    ? ((z = { checked: s, onCheckedChange: c }), (t[24] = c), (t[25] = s), (t[26] = z))
    : (z = t[26]);
  let B;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = { align: `start`, side: `bottom`, className: `flex w-80 flex-col` }), (t[27] = B))
    : (B = t[27]);
  let V;
  t[28] !== k || t[29] !== r || t[30] !== o
    ? ((V = (e, t) => {
        let n = k.get(e);
        return n
          ? (0, $.jsx)(qt, {
              branch: n,
              projectCwd: r,
              index: t,
              onClick: () => {
                (o(n.name), F(!1));
              },
            })
          : null;
      }),
      (t[28] = k),
      (t[29] = r),
      (t[30] = o),
      (t[31] = V))
    : (V = t[31]);
  let H = d || !r,
    U;
  t[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, $.jsx)(w, { variant: `outline`, size: `sm` })), (t[32] = U))
    : (U = t[32]);
  let W;
  t[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, $.jsx)(Et, { className: `size-3.5 shrink-0 text-muted-foreground` })), (t[33] = W))
    : (W = t[33]);
  let G;
  t[34] === O
    ? (G = t[35])
    : ((G = (0, $.jsx)(kt, { value: O, className: `flex-1 text-left` })), (t[34] = O), (t[35] = G));
  let K;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = (0, $.jsx)(i, { className: `size-3.5 shrink-0 text-muted-foreground` })), (t[36] = K))
    : (K = t[36]);
  let q;
  t[37] !== u || t[38] !== H || t[39] !== G
    ? ((q = (0, $.jsxs)(ae, {
        id: u,
        disabled: H,
        render: U,
        className: `w-full justify-between `,
        children: [W, G, K],
      })),
      (t[37] = u),
      (t[38] = H),
      (t[39] = G),
      (t[40] = q))
    : (q = t[40]);
  let ee;
  return (
    t[41] !== v.isFetchingNextPage ||
    t[42] !== v.loadNext ||
    t[43] !== M ||
    t[44] !== j ||
    t[45] !== m ||
    t[46] !== N ||
    t[47] !== I ||
    t[48] !== L ||
    t[49] !== R ||
    t[50] !== z ||
    t[51] !== V ||
    t[52] !== q
      ? ((ee = (0, $.jsx)(Gt, {
          items: j,
          filteredItems: j,
          value: I,
          query: m,
          onQueryChange: h,
          open: L,
          onOpenChange: F,
          onSelectItem: R,
          hasNextPage: M,
          isFetchingNextPage: v.isFetchingNextPage,
          onLoadNext: v.loadNext,
          statusText: N,
          originControl: z,
          popupProps: B,
          renderItem: V,
          children: q,
        })),
        (t[41] = v.isFetchingNextPage),
        (t[42] = v.loadNext),
        (t[43] = M),
        (t[44] = j),
        (t[45] = m),
        (t[46] = N),
        (t[47] = I),
        (t[48] = L),
        (t[49] = R),
        (t[50] = z),
        (t[51] = V),
        (t[52] = q),
        (t[53] = ee))
      : (ee = t[53]),
    ee
  );
}
function Yt(e) {
  return [e.name, e];
}
var Xt = [1, 2, 3, 4, 5, 6, 0],
  Zt = [`Su`, `Mo`, `Tu`, `We`, `Th`, `Fr`, `Sa`],
  Qt = ` new-thread`,
  $t = {
    worktree: `Create a new worktree`,
    root: `Use the project checkout`,
    existing_worktree: `Use a specific checkout`,
  },
  en = {
    editingId: null,
    title: ``,
    prompt: ``,
    enabled: !0,
    scheduleMode: `fixed`,
    intervalMinutes: `15`,
    timeOfDay: `09:00`,
    runAt: ``,
    savedRunAt: ``,
    weekdays: new Set([1, 2, 3, 4, 5]),
    projectId: ``,
    threadId: ``,
    threadMode: `new_thread`,
    workspaceMode: `worktree`,
    baseRef: `main`,
    startFromOrigin: !0,
    existingWorktreePath: ``,
    modelKey: ``,
    runtimeMode: `full-access`,
    interactionMode: `default`,
    baseModelSelection: null,
    signatureEnabled: !1,
    ...bt,
    signatureSecret: ``,
    maxDeliveryAgeMinutes: ``,
    replayKey: ``,
    coalesceKey: ``,
    coalesceWindowSeconds: ``,
    filters: [],
    savedFilters: [],
  };
function tn(e) {
  let t = (0, Q.c)(18),
    { filters: n, onChange: r } = e,
    i;
  t[0] !== n || t[1] !== r
    ? ((i = (e, t) => r(n.map((n, r) => (r === e ? { ...n, ...t } : n)))),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i))
    : (i = t[2]);
  let a = i,
    o;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, $.jsxs)(`div`, {
        className: `min-w-0 space-y-1`,
        children: [
          (0, $.jsx)(Pt, { children: `Filters` }),
          (0, $.jsx)(`p`, {
            className: `text-sm text-muted-foreground`,
            children: `Run only when every filter matches. Other requests are logged as filtered. Separate “is one of” values with commas; a value can't contain a comma.`,
          }),
        ],
      })),
      (t[3] = o))
    : (o = t[3]);
  let s = n.length >= 16,
    c;
  t[4] !== n || t[5] !== r
    ? ((c = () => r([...n, st()])), (t[4] = n), (t[5] = r), (t[6] = c))
    : (c = t[6]);
  let l;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, $.jsx)(f, {})), (t[7] = l))
    : (l = t[7]);
  let u;
  t[8] !== s || t[9] !== c
    ? ((u = (0, $.jsxs)(`div`, {
        className: `flex items-center justify-between gap-2`,
        children: [
          o,
          (0, $.jsxs)(w, {
            className: `shrink-0`,
            variant: `outline`,
            size: `sm`,
            disabled: s,
            onClick: c,
            children: [l, `Add filter`],
          }),
        ],
      })),
      (t[8] = s),
      (t[9] = c),
      (t[10] = u))
    : (u = t[10]);
  let d;
  t[11] !== n || t[12] !== r || t[13] !== a
    ? ((d = n.map((e, t) =>
        (0, $.jsxs)(
          `div`,
          {
            className: `space-y-2 pt-1`,
            children: [
              (0, $.jsxs)(`div`, {
                className: `flex items-center gap-2`,
                children: [
                  (0, $.jsx)(`div`, {
                    className: `grid min-w-0 flex-1 grid-cols-1`,
                    children: (0, $.jsx)(M, {
                      "aria-label": `Filter ${t + 1} path`,
                      placeholder: `body.action`,
                      value: e.path,
                      onChange: (e) => a(t, { path: e.target.value }),
                    }),
                  }),
                  (0, $.jsx)(w, {
                    variant: `ghost`,
                    size: `icon-sm`,
                    "aria-label": `Remove filter ${t + 1}`,
                    onClick: () => r(it(n, e.id)),
                    children: (0, $.jsx)(p, {}),
                  }),
                ],
              }),
              (0, $.jsxs)(`div`, {
                className: `flex items-center gap-2`,
                children: [
                  (0, $.jsxs)(se, {
                    value: e.op,
                    onValueChange: (e) => {
                      let n = wt.find((t) => t.op === e);
                      n && a(t, { op: n.op });
                    },
                    children: [
                      (0, $.jsx)(`div`, {
                        className: `grid w-44 shrink-0 grid-cols-1`,
                        children: (0, $.jsx)(X, {
                          size: `sm`,
                          "aria-label": `Filter ${t + 1} test`,
                          children: (0, $.jsx)(Y, {
                            children: wt.find((t) => t.op === e.op)?.label,
                          }),
                        }),
                      }),
                      (0, $.jsx)(oe, { children: wt.map(nn) }),
                    ],
                  }),
                  e.op === `exists`
                    ? null
                    : (0, $.jsx)(`div`, {
                        className: `grid min-w-0 flex-1 grid-cols-1`,
                        children: (0, $.jsx)(M, {
                          "aria-label": `Filter ${t + 1} value`,
                          placeholder: e.op === `in` ? `opened, reopened` : `opened`,
                          value: e.value,
                          onChange: (e) => a(t, { value: e.target.value }),
                        }),
                      }),
                ],
              }),
            ],
          },
          e.id,
        ),
      )),
      (t[11] = n),
      (t[12] = r),
      (t[13] = a),
      (t[14] = d))
    : (d = t[14]);
  let m;
  return (
    t[15] !== u || t[16] !== d
      ? ((m = (0, $.jsxs)(`div`, { className: `space-y-2`, children: [u, d] })),
        (t[15] = u),
        (t[16] = d),
        (t[17] = m))
      : (m = t[17]),
    m
  );
}
function nn(e) {
  return (0, $.jsx)(J, { value: e.op, children: e.label }, e.op);
}
function rn(e) {
  let t = (0, Q.c)(11),
    { label: n, hint: r, htmlFor: i, children: a } = e,
    o;
  t[0] === n ? (o = t[1]) : ((o = (0, $.jsx)(`span`, { children: n })), (t[0] = n), (t[1] = o));
  let s;
  t[2] === r
    ? (s = t[3])
    : ((s = r
        ? (0, $.jsx)(`span`, {
            className: `font-normal text-2xs text-muted-foreground/80`,
            children: r,
          })
        : null),
      (t[2] = r),
      (t[3] = s));
  let c;
  t[4] !== i || t[5] !== o || t[6] !== s
    ? ((c = (0, $.jsxs)(Pt, {
        className: `flex items-baseline justify-between`,
        htmlFor: i,
        children: [o, s],
      })),
      (t[4] = i),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c))
    : (c = t[7]);
  let l;
  return (
    t[8] !== a || t[9] !== c
      ? ((l = (0, $.jsxs)(`div`, { className: `space-y-1.5`, children: [c, a] })),
        (t[8] = a),
        (t[9] = c),
        (t[10] = l))
      : (l = t[10]),
    l
  );
}
function an(e) {
  let t = e.indexOf(`:`);
  return t <= 0 || t === e.length - 1
    ? null
    : { instanceId: L.make(e.slice(0, t)), model: e.slice(t + 1) };
}
function on(e, t) {
  if (!e) return `Not scheduled`;
  let n = new Date(e).getTime() - t;
  if (n <= 0) {
    let n = Ne(e, t);
    return n ? (n.suffix ? `${n.value} ${n.suffix}` : n.value) : `Not scheduled`;
  }
  let r = Math.ceil(n / 6e4);
  if (r < 2) return `in under a minute`;
  if (r < 60) return `in ${r}m`;
  let i = Math.round(r / 60);
  return i < 24 ? `in ${i}h` : `in ${Math.round(i / 24)}d`;
}
function sn(e) {
  let t = (0, Q.c)(3),
    n = Ot(),
    r;
  return (
    t[0] !== n || t[1] !== e.value
      ? ((r = on(e.value, Date.parse(`${n}:00.000Z`))), (t[0] = n), (t[1] = e.value), (t[2] = r))
      : (r = t[2]),
    r
  );
}
function cn(e) {
  return e === `accepted`
    ? `success`
    : e === `duplicate` ||
        e === `coalesced` ||
        e === `disabled` ||
        e === `rate_limited` ||
        e === `expired`
      ? `warning`
      : e === `dispatch_failed` || e === `rejected_signature`
        ? `error`
        : `outline`;
}
function ln(e) {
  return e === `failed`
    ? `error`
    : e === `succeeded`
      ? `success`
      : e === `running`
        ? `info`
        : `outline`;
}
function un(e) {
  let t = (0, Q.c)(44),
    { scope: n, environments: r, connectedEnvironments: i, environment: a } = Bt(),
    [s, c] = (0, Z.useState)(null),
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (e, t) => {
        c({ environmentId: e, task: t });
      }),
      (t[0] = l))
    : (l = t[0]);
  let u = l,
    d = a ?? i[0],
    p = e.environmentId ?? d?.environmentId,
    m;
  if (t[1] !== r || t[2] !== p) {
    let e;
    (t[4] === p
      ? (e = t[5])
      : ((e = (e) =>
          e.environmentId === p && e.connection.phase === `connected` && e.serverConfig !== null),
        (t[4] = p),
        (t[5] = e)),
      (m = r.some(e)),
      (t[1] = r),
      (t[2] = p),
      (t[3] = m));
  } else m = t[3];
  let g = m,
    _;
  t[6] !== g || t[7] !== p || t[8] !== e.taskId
    ? ((_ =
        e.taskId !== void 0 && p !== void 0 && g
          ? H.scheduledTasksLive({ environmentId: p, input: {} })
          : null),
      (t[6] = g),
      (t[7] = p),
      (t[8] = e.taskId),
      (t[9] = _))
    : (_ = t[9]);
  let v = xe(_).data?.tasks.find((t) => t.id === e.taskId && p !== void 0 && ot(n, p, t.projectId)),
    [y, b] = (0, Z.useState)();
  (e.taskId === void 0 && y !== void 0 && b(void 0),
    v &&
      p !== void 0 &&
      y !== e.taskId &&
      (b(e.taskId), s === null && c({ environmentId: p, task: v })));
  let x;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = { from: `/settings/scheduled-tasks` }), (t[10] = x))
    : (x = t[10]);
  let S = we(x),
    C;
  t[11] !== S || t[12] !== e.taskId
    ? ((C = () => {
        (c(null),
          e.taskId !== void 0 && S({ to: `/settings/scheduled-tasks`, search: fn, replace: !0 }));
      }),
      (t[11] = S),
      (t[12] = e.taskId),
      (t[13] = C))
    : (C = t[13]);
  let T = C,
    E;
  t[14] === i ? (E = t[15]) : ((E = pn(ve(i.map(dn)))), (t[14] = i), (t[15] = E));
  let D = h(E),
    O;
  if (t[16] !== i || t[17] !== D || t[18] !== d?.environmentId) {
    let e;
    t[20] === D ? (e = t[21]) : ((e = (e, t) => D[t]), (t[20] = D), (t[21] = e));
    let n = i.filter(e);
    ((O = n.find((e) => e.environmentId === d?.environmentId) ?? n[0]),
      (t[16] = i),
      (t[17] = D),
      (t[18] = d?.environmentId),
      (t[19] = O));
  } else O = t[19];
  let k = O,
    A;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = Ye(`scheduled-tasks`)), (t[22] = A))
    : (A = t[22]);
  let j = !k,
    M;
  t[23] === k
    ? (M = t[24])
    : ((M = () => k && c({ environmentId: k.environmentId, task: null })),
      (t[23] = k),
      (t[24] = M));
  let N;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, $.jsx)(f, { className: `size-3` })), (t[25] = N))
    : (N = t[25]);
  let P;
  t[26] !== j || t[27] !== M
    ? ((P = (0, $.jsxs)(w, {
        size: `xs`,
        variant: `ghost-muted`,
        disabled: j,
        onClick: M,
        children: [N, `New task`],
      })),
      (t[26] = j),
      (t[27] = M),
      (t[28] = P))
    : (P = t[28]);
  let F;
  t[29] !== r || t[30] !== p || t[31] !== n.kind || t[32] !== n.message || t[33] !== e.taskId
    ? ((F =
        n.kind === `unavailable`
          ? (0, $.jsx)(zt, {
              title: `Unavailable selection`,
              children: (0, $.jsx)(It, { title: n.message }),
            })
          : r.length === 0
            ? (0, $.jsx)(Je, {
                children: (0, $.jsxs)(Ge, {
                  children: [
                    (0, $.jsx)(We, { variant: `icon`, children: (0, $.jsx)(o, {}) }),
                    (0, $.jsx)(Ke, { children: `No environments available` }),
                    (0, $.jsx)(qe, {
                      children: `Connect an environment to manage scheduled tasks.`,
                    }),
                  ],
                }),
              })
            : r.length > 1
              ? (0, $.jsx)(hn, { environmentId: p, taskId: e.taskId, onEdit: u })
              : (0, $.jsx)(`div`, {
                  className: `space-y-8`,
                  children: r.map((t) =>
                    (0, $.jsx)(
                      Sn,
                      {
                        environment: t,
                        taskId: p === t.environmentId ? e.taskId : void 0,
                        onEdit: u,
                      },
                      t.environmentId,
                    ),
                  ),
                })),
      (t[29] = r),
      (t[30] = p),
      (t[31] = n.kind),
      (t[32] = n.message),
      (t[33] = e.taskId),
      (t[34] = F))
    : (F = t[34]);
  let I;
  t[35] !== P || t[36] !== F
    ? ((I = (0, $.jsx)(zt, { ...A, variant: `plain`, headerAction: P, children: F })),
      (t[35] = P),
      (t[36] = F),
      (t[37] = I))
    : (I = t[37]);
  let L;
  t[38] !== T || t[39] !== s
    ? ((L = s
        ? (0, $.jsx)(
            jn,
            { initialEnvironmentId: s.environmentId, task: s.task, onClose: T },
            `${s.environmentId}:${s.task?.id ?? `new`}`,
          )
        : null),
      (t[38] = T),
      (t[39] = s),
      (t[40] = L))
    : (L = t[40]);
  let R;
  return (
    t[41] !== I || t[42] !== L
      ? ((R = (0, $.jsxs)(Lt, { children: [I, L] })), (t[41] = I), (t[42] = L), (t[43] = R))
      : (R = t[43]),
    R
  );
}
function dn(e) {
  return e.environmentId;
}
function fn(e) {
  let { taskId: t, ...n } = e;
  return n;
}
var pn = be(`web-scheduled-task-create-permissions`, H.upsertScheduledTask.permissionAtom),
  mn = be(`web-scheduled-tasks-list`, (e) => H.scheduledTasksLive({ environmentId: e, input: {} }));
function hn(e) {
  let t = (0, Q.c)(11),
    { environmentId: n, taskId: r, onEdit: i } = e,
    { scope: a, environments: o } = Bt(),
    s = o.flatMap(bn),
    c = h(mn(ve(s))),
    l = o.map((e) => {
      let t = s.indexOf(e.environmentId),
        n = t < 0 ? null : c[t],
        r = n === null ? null : S(n, yn);
      return {
        environment: e,
        connected: t >= 0,
        timeZone: r?.timeZone,
        tasks: r?.tasks.filter((t) => ot(a, e.environmentId, t.projectId)),
        error: n?._tag === `Failure` ? Se(n.cause) : null,
      };
    }),
    u;
  t[0] === n
    ? (u = t[1])
    : ((u = (e) => e.environment.environmentId === n), (t[0] = n), (t[1] = u));
  let d = l.find(u),
    f = d?.tasks?.find((e) => e.id === r),
    p = l.filter(vn),
    m = p.filter(_n),
    g = {
      "Not connected:": [],
      "Loading scheduled tasks on": [],
      "Could not load scheduled tasks:": [],
      "No tasks on": [],
    };
  for (let { environment: e, connected: t, tasks: n, error: r } of l) {
    let i = et(e, o);
    t
      ? r === null
        ? n
          ? n.length === 0 && m.length > 0 && g[`No tasks on`].push(i)
          : g[`Loading scheduled tasks on`].push(i)
        : g[`Could not load scheduled tasks:`].push(`${i}: ${r}`)
      : g[`Not connected:`].push(`${i} (${W(e.connection)})`);
  }
  let _ = Ft,
    v;
  t[2] !== o || t[3] !== i
    ? ((v = (e) => {
        let { environment: t, tasks: n, timeZone: r } = e,
          { primary: a, secondary: s } = $e(t, o);
        return (0, $.jsxs)(
          `div`,
          {
            className: `divide-y divide-border/50`,
            children: [
              (0, $.jsxs)(Ut, {
                kind: T(t.serverConfig),
                label: a,
                subtitle: (0, $.jsx)(xn, { environment: t, secondary: s }),
                children: [
                  (0, $.jsx)(rt, {
                    dotClassName: nt(t.connection.phase),
                    tooltipText: W(t.connection),
                  }),
                  (0, $.jsx)(`span`, {
                    className: `text-xs text-muted-foreground`,
                    children: W(t.connection),
                  }),
                ],
              }),
              n?.map((e) =>
                (0, $.jsx)(
                  Cn,
                  {
                    environmentId: t.environmentId,
                    task: e,
                    timeZone: r,
                    onEdit: () => i(t.environmentId, e),
                  },
                  e.id,
                ),
              ),
            ],
          },
          t.environmentId,
        );
      }),
      (t[2] = o),
      (t[3] = i),
      (t[4] = v))
    : (v = t[4]);
  let y = m.map(v),
    b =
      r && d?.tasks && d.error === null && !f
        ? (0, $.jsx)(It, {
            title: `Task unavailable`,
            description: `This task was deleted or belongs to a different project. Check your project filter.`,
            role: `status`,
          })
        : null,
    x =
      m.length === 0 && p.length > 0
        ? (0, $.jsx)(It, {
            title: `No scheduled tasks`,
            description: `No tasks match this environment and project selection.`,
          })
        : null,
    C = Object.entries(g).map(gn),
    w;
  return (
    t[5] !== _ || t[6] !== y || t[7] !== b || t[8] !== x || t[9] !== C
      ? ((w = (0, $.jsxs)(_, { children: [y, b, x, C] })),
        (t[5] = _),
        (t[6] = y),
        (t[7] = b),
        (t[8] = x),
        (t[9] = C),
        (t[10] = w))
      : (w = t[10]),
    w
  );
}
function gn(e) {
  let [t, n] = e;
  if (n.length === 0) return null;
  let r = `${t} ${n.join(`, `)}`;
  return (0, $.jsxs)(
    O,
    {
      children: [
        (0, $.jsx)(m, {
          render: (0, $.jsx)(`p`, {
            className: `truncate px-3 py-2.5 text-xs text-muted-foreground sm:px-4`,
            role: `status`,
          }),
          children: r,
        }),
        (0, $.jsx)(D, { children: r }),
      ],
    },
    t,
  );
}
function _n(e) {
  return e.tasks && e.tasks.length > 0;
}
function vn(e) {
  return e.connected && e.error === null && e.tasks;
}
function yn() {
  return null;
}
function bn(e) {
  return e.connection.phase === `connected` && e.serverConfig !== null ? [e.environmentId] : [];
}
function xn(e) {
  let t = (0, Q.c)(8),
    { environment: n, secondary: r } = e,
    i = Ht(n),
    a;
  t[0] !== r || t[1] !== i
    ? ((a = r && r !== i ? (0, $.jsx)(`span`, { className: `block truncate`, children: r }) : null),
      (t[0] = r),
      (t[1] = i),
      (t[2] = a))
    : (a = t[2]);
  let o;
  t[3] === i
    ? (o = t[4])
    : ((o = (0, $.jsx)(`span`, { className: `block truncate`, children: i })),
      (t[3] = i),
      (t[4] = o));
  let s;
  return (
    t[5] !== a || t[6] !== o
      ? ((s = (0, $.jsxs)($.Fragment, { children: [a, o] })), (t[5] = a), (t[6] = o), (t[7] = s))
      : (s = t[7]),
    s
  );
}
function Sn(e) {
  let t = (0, Q.c)(18),
    { environment: n, taskId: r, onEdit: i } = e,
    { scope: a } = Bt(),
    o = n.connection.phase === `connected` && n.serverConfig !== null,
    s;
  t[0] !== o || t[1] !== n.environmentId
    ? ((s = o ? H.scheduledTasksLive({ environmentId: n.environmentId, input: {} }) : null),
      (t[0] = o),
      (t[1] = n.environmentId),
      (t[2] = s))
    : (s = t[2]);
  let c = xe(s),
    l;
  if (
    t[3] !== o ||
    t[4] !== n.environmentId ||
    t[5] !== n.label ||
    t[6] !== n.serverConfig ||
    t[7] !== i ||
    t[8] !== a ||
    t[9] !== r ||
    t[10] !== c.data?.tasks ||
    t[11] !== c.data?.timeZone ||
    t[12] !== c.error
  ) {
    let e = c.data?.tasks.filter((e) => ot(a, n.environmentId, e.projectId)),
      s = e?.find((e) => e.id === r),
      u = n.label,
      d;
    t[14] === n.serverConfig
      ? (d = t[15])
      : ((d = T(n.serverConfig)), (t[14] = n.serverConfig), (t[15] = d));
    let f;
    (t[16] === d
      ? (f = t[17])
      : ((f = (0, $.jsx)(Xe, { kind: d, className: `size-3.5` })), (t[16] = d), (t[17] = f)),
      (l = (0, $.jsx)(zt, {
        title: u,
        hideTitle: !0,
        icon: f,
        children: o
          ? c.error
            ? (0, $.jsx)(It, { title: `Could not load scheduled tasks`, description: c.error })
            : e
              ? (0, $.jsxs)($.Fragment, {
                  children: [
                    r && !s
                      ? (0, $.jsx)(It, {
                          title: `Task unavailable`,
                          description: `This task was deleted or belongs to a different project. Check your project filter.`,
                          role: `status`,
                        })
                      : null,
                    e.length === 0
                      ? (0, $.jsx)(It, {
                          title: `No scheduled tasks`,
                          description: `No tasks match this environment and project selection.`,
                        })
                      : e.map((e) =>
                          (0, $.jsx)(
                            Cn,
                            {
                              environmentId: n.environmentId,
                              task: e,
                              timeZone: c.data?.timeZone,
                              onEdit: () => i(n.environmentId, e),
                            },
                            e.id,
                          ),
                        ),
                  ],
                })
              : (0, $.jsx)(It, { title: `Loading scheduled tasks…`, role: `status` })
          : (0, $.jsx)(It, {
              title: `Environment disconnected`,
              description: `Reconnect ${n.label} to view its scheduled tasks.`,
            }),
      })),
      (t[3] = o),
      (t[4] = n.environmentId),
      (t[5] = n.label),
      (t[6] = n.serverConfig),
      (t[7] = i),
      (t[8] = a),
      (t[9] = r),
      (t[10] = c.data?.tasks),
      (t[11] = c.data?.timeZone),
      (t[12] = c.error),
      (t[13] = l));
  } else l = t[13];
  return l;
}
function Cn(e) {
  let t = (0, Q.c)(85),
    { environmentId: n, task: r, timeZone: i, onEdit: a } = e,
    o;
  t[0] === n ? (o = t[1]) : ((o = H.upsertScheduledTask.permissionAtom(n)), (t[0] = n), (t[1] = o));
  let l = h(o),
    [f, m] = (0, Z.useState)(!1),
    [v, y] = (0, Z.useState)(!1),
    b = r.schedule.type === `webhook`,
    x;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = { label: `scheduled task enabled` }), (t[2] = x))
    : (x = t[2]);
  let S = Ce(H.setScheduledTaskEnabled, x),
    T;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = { label: `scheduled task run now` }), (t[3] = T))
    : (T = t[3]);
  let E = Ce(H.runScheduledTaskNow, T),
    D;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = { label: `scheduled task delete` }), (t[4] = D))
    : (D = t[4]);
  let O = Ce(H.deleteScheduledTask, D),
    M;
  t[5] !== f ||
  t[6] !== n ||
  t[7] !== O ||
  t[8] !== E ||
  t[9] !== r.enabled ||
  t[10] !== r.id ||
  t[11] !== r.title ||
  t[12] !== S
    ? ((M = async (e) => {
        if (f || !ye(n, `orchestration:operate`)) return;
        if (e === `delete`) {
          let e = `Delete "${r.title}"?\nThis cannot be undone.`;
          if (!((await _e(e, { variant: `destructive` })) ?? window.confirm(e))) return;
        }
        m(!0);
        let t =
          e === `toggle`
            ? await S({ environmentId: n, input: { id: r.id, enabled: !r.enabled } })
            : e === `run`
              ? await E({ environmentId: n, input: { id: r.id } })
              : await O({ environmentId: n, input: { id: r.id } });
        (m(!1),
          t._tag === `Failure` &&
            !k(t) &&
            ge.add(
              Ee({
                type: `error`,
                title: `Could not update scheduled task`,
                description: String(C(t)),
              }),
            ));
      }),
      (t[5] = f),
      (t[6] = n),
      (t[7] = O),
      (t[8] = E),
      (t[9] = r.enabled),
      (t[10] = r.id),
      (t[11] = r.title),
      (t[12] = S),
      (t[13] = M))
    : (M = t[13]);
  let F = M,
    I = r.title,
    L;
  t[14] === r.prompt
    ? (L = t[15])
    : ((L = (0, $.jsx)(`span`, { className: `line-clamp-2`, children: r.prompt })),
      (t[14] = r.prompt),
      (t[15] = L));
  let z;
  t[16] !== r.nextRunAt || t[17] !== r.schedule || t[18] !== i
    ? ((z = pt(r.schedule, i, r.nextRunAt)),
      (t[16] = r.nextRunAt),
      (t[17] = r.schedule),
      (t[18] = i),
      (t[19] = z))
    : (z = t[19]);
  let B;
  t[20] !== b || t[21] !== r.blockedByPolicy || t[22] !== r.enabled || t[23] !== r.nextRunAt
    ? ((B =
        r.blockedByPolicy === void 0
          ? r.enabled
            ? b
              ? `Listening`
              : r.nextRunAt
                ? (0, $.jsxs)($.Fragment, {
                    children: [`Next run `, (0, $.jsx)(sn, { value: r.nextRunAt })],
                  })
                : `Not scheduled`
            : `Paused`
          : r.blockedByPolicy),
      (t[20] = b),
      (t[21] = r.blockedByPolicy),
      (t[22] = r.enabled),
      (t[23] = r.nextRunAt),
      (t[24] = B))
    : (B = t[24]);
  let V;
  t[25] !== z || t[26] !== B
    ? ((V = (0, $.jsxs)(`span`, { children: [z, ` ·`, ` `, B] })),
      (t[25] = z),
      (t[26] = B),
      (t[27] = V))
    : (V = t[27]);
  let U;
  t[28] === r.lastRunStatus
    ? (U = t[29])
    : ((U =
        r.lastRunStatus === `never`
          ? null
          : (0, $.jsx)(A, { variant: ln(r.lastRunStatus), children: r.lastRunStatus })),
      (t[28] = r.lastRunStatus),
      (t[29] = U));
  let W;
  t[30] !== n || t[31] !== r
    ? ((W =
        r.threadId !== null && g(r) !== `new_thread`
          ? (0, $.jsx)(wn, { environmentId: n, threadId: r.threadId })
          : null),
      (t[30] = n),
      (t[31] = r),
      (t[32] = W))
    : (W = t[32]);
  let G;
  t[33] === r.lastRunError
    ? (G = t[34])
    : ((G = r.lastRunError
        ? (0, $.jsx)(`span`, { className: `text-destructive`, children: r.lastRunError })
        : null),
      (t[33] = r.lastRunError),
      (t[34] = G));
  let K;
  t[35] !== V || t[36] !== U || t[37] !== W || t[38] !== G
    ? ((K = (0, $.jsxs)(`div`, {
        className: `flex flex-wrap items-center gap-2`,
        children: [V, U, W, G],
      })),
      (t[35] = V),
      (t[36] = U),
      (t[37] = W),
      (t[38] = G),
      (t[39] = K))
    : (K = t[39]);
  let q = f || !l,
    ee = `Enable ${r.title}`,
    te;
  t[40] === F ? (te = t[41]) : ((te = () => void F(`toggle`)), (t[40] = F), (t[41] = te));
  let ne;
  t[42] !== q || t[43] !== ee || t[44] !== te || t[45] !== r.enabled
    ? ((ne = (0, $.jsx)(Nt, {
        checked: r.enabled,
        disabled: q,
        "aria-label": ee,
        onCheckedChange: te,
      })),
      (t[42] = q),
      (t[43] = ee),
      (t[44] = te),
      (t[45] = r.enabled),
      (t[46] = ne))
    : (ne = t[46]);
  let re = f || !l,
    ie = `Actions for ${r.title}`,
    ae;
  t[47] !== re || t[48] !== ie
    ? ((ae = (0, $.jsx)(w, { size: `icon-sm`, variant: `ghost`, disabled: re, "aria-label": ie })),
      (t[47] = re),
      (t[48] = ie),
      (t[49] = ae))
    : (ae = t[49]);
  let J;
  t[50] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((J = (0, $.jsx)(c, { className: `size-4` })), (t[50] = J))
    : (J = t[50]);
  let Y;
  t[51] === ae
    ? (Y = t[52])
    : ((Y = (0, $.jsx)(_, { render: ae, children: J })), (t[51] = ae), (t[52] = Y));
  let oe;
  t[53] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((oe = (0, $.jsx)(u, {})), (t[53] = oe))
    : (oe = t[53]);
  let X;
  t[54] === a
    ? (X = t[55])
    : ((X = (0, $.jsxs)(P, { onClick: a, children: [oe, `Edit`] })), (t[54] = a), (t[55] = X));
  let se;
  t[56] !== F || t[57] !== b
    ? ((se = b
        ? (0, $.jsxs)(P, { onClick: () => y(!0), children: [(0, $.jsx)(s, {}), `Deliveries`] })
        : (0, $.jsxs)(P, {
            onClick: () => void F(`run`),
            children: [(0, $.jsx)(d, {}), `Run now`],
          })),
      (t[56] = F),
      (t[57] = b),
      (t[58] = se))
    : (se = t[58]);
  let ce;
  t[59] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ce = (0, $.jsx)(R, {})), (t[59] = ce))
    : (ce = t[59]);
  let le;
  t[60] === F ? (le = t[61]) : ((le = () => void F(`delete`)), (t[60] = F), (t[61] = le));
  let ue;
  t[62] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = (0, $.jsx)(p, {})), (t[62] = ue))
    : (ue = t[62]);
  let de;
  t[63] === le
    ? (de = t[64])
    : ((de = (0, $.jsxs)(P, { onClick: le, children: [ue, `Delete`] })),
      (t[63] = le),
      (t[64] = de));
  let fe;
  t[65] !== X || t[66] !== se || t[67] !== de
    ? ((fe = (0, $.jsxs)(j, { align: `end`, children: [X, se, ce, de] })),
      (t[65] = X),
      (t[66] = se),
      (t[67] = de),
      (t[68] = fe))
    : (fe = t[68]);
  let pe;
  t[69] !== Y || t[70] !== fe
    ? ((pe = (0, $.jsxs)(N, { children: [Y, fe] })), (t[69] = Y), (t[70] = fe), (t[71] = pe))
    : (pe = t[71]);
  let me;
  t[72] !== v || t[73] !== n || t[74] !== r
    ? ((me = v ? (0, $.jsx)(Tn, { environmentId: n, task: r, onClose: () => y(!1) }) : null),
      (t[72] = v),
      (t[73] = n),
      (t[74] = r),
      (t[75] = me))
    : (me = t[75]);
  let he;
  t[76] !== ne || t[77] !== pe || t[78] !== me
    ? ((he = (0, $.jsxs)(`div`, { className: `flex items-center gap-2`, children: [ne, pe, me] })),
      (t[76] = ne),
      (t[77] = pe),
      (t[78] = me),
      (t[79] = he))
    : (he = t[79]);
  let ve;
  return (
    t[80] !== K || t[81] !== he || t[82] !== L || t[83] !== r.title
      ? ((ve = (0, $.jsx)(It, { title: I, description: L, status: K, control: he })),
        (t[80] = K),
        (t[81] = he),
        (t[82] = L),
        (t[83] = r.title),
        (t[84] = ve))
      : (ve = t[84]),
    ve
  );
}
function wn(e) {
  let t = (0, Q.c)(8),
    { environmentId: n, threadId: r } = e,
    i;
  t[0] !== n || t[1] !== r ? ((i = B(n, r)), (t[0] = n), (t[1] = r), (t[2] = i)) : (i = t[2]);
  let a = i,
    o = le(a)?.title.trim(),
    s;
  t[3] === a ? (s = t[4]) : ((s = me(a)), (t[3] = a), (t[4] = s));
  let c = o || `Open thread`,
    l;
  return (
    t[5] !== s || t[6] !== c
      ? ((l = (0, $.jsx)(Te, {
          to: `/$environmentId/$threadId`,
          params: s,
          className: `max-w-64 truncate underline underline-offset-2 hover:text-foreground`,
          children: c,
        })),
        (t[5] = s),
        (t[6] = c),
        (t[7] = l))
      : (l = t[7]),
    l
  );
}
function Tn(e) {
  let t = (0, Q.c)(38),
    { environmentId: n, task: r, onClose: i } = e,
    a;
  t[0] !== n || t[1] !== r.id
    ? ((a = H.scheduledTaskWebhookDeliveries({
        environmentId: n,
        input: { id: r.id, acceptAnyOutcome: !0 },
      })),
      (t[0] = n),
      (t[1] = r.id),
      (t[2] = a))
    : (a = t[2]);
  let o = xe(a),
    [s, c] = (0, Z.useState)(null),
    l;
  t[3] !== n || t[4] !== s || t[5] !== r.id
    ? ((l =
        s === null
          ? null
          : H.scheduledTaskWebhookDelivery({
              environmentId: n,
              input: { id: r.id, deliveryId: s, acceptAnyOutcome: !0 },
            })),
      (t[3] = n),
      (t[4] = s),
      (t[5] = r.id),
      (t[6] = l))
    : (l = t[6]);
  let u = xe(l),
    d = o.data?.deliveries ?? null,
    f = u.data?.delivery ?? null,
    p = s === null ? o.error : u.error,
    m;
  t[7] === i
    ? (m = t[8])
    : ((m = (e) => {
        e || i();
      }),
      (t[7] = i),
      (t[8] = m));
  let h;
  t[9] === r.title
    ? (h = t[10])
    : ((h = (0, $.jsxs)(Le, { children: [`Deliveries · `, r.title] })),
      (t[9] = r.title),
      (t[10] = h));
  let g;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, $.jsx)(Be, { children: `Recent requests to this task's webhook URL.` })),
      (t[11] = g))
    : (g = t[11]);
  let _;
  t[12] === h
    ? (_ = t[13])
    : ((_ = (0, $.jsxs)(Ie, { children: [h, g] })), (t[12] = h), (t[13] = _));
  let v;
  t[14] === p
    ? (v = t[15])
    : ((v = p ? (0, $.jsx)(`p`, { className: `text-sm text-destructive`, children: p }) : null),
      (t[14] = p),
      (t[15] = v));
  let y;
  t[16] !== d || t[17] !== f || t[18] !== s || t[19] !== u.error
    ? ((y =
        s !== null && f === null && u.error === null
          ? (0, $.jsx)(`p`, {
              className: `text-sm text-muted-foreground`,
              role: `status`,
              children: `Loading delivery…`,
            })
          : f
            ? (0, $.jsxs)(`div`, {
                className: `space-y-4`,
                children: [
                  (0, $.jsxs)(`div`, {
                    className: `flex flex-wrap items-center gap-2 text-sm`,
                    children: [
                      (0, $.jsx)(A, {
                        variant: cn(f.pendingWindow ? `coalesced` : f.outcome),
                        children: dt(f),
                      }),
                      (0, $.jsxs)(`span`, {
                        children: [f.method, ` · `, (0, $.jsx)(sn, { value: f.receivedAt })],
                      }),
                      f.signatureVerified
                        ? (0, $.jsx)(`span`, {
                            className: `text-muted-foreground`,
                            children: `Signature verified`,
                          })
                        : null,
                    ],
                  }),
                  f.error
                    ? (0, $.jsx)(`p`, {
                        className:
                          f.outcome === `filtered`
                            ? `text-sm text-muted-foreground`
                            : `text-sm text-destructive`,
                        children: f.error,
                      })
                    : null,
                  (0, $.jsx)(Dn, {
                    title: f.pendingWindow ? `Scheduled run` : `Prompt sent to the agent`,
                    children:
                      f.renderedPrompt ??
                      (f.pendingWindow
                        ? `Run scheduled when the window closes; no run started yet.`
                        : `No run was started for this request.`),
                  }),
                  f.missingFields.length > 0
                    ? (0, $.jsxs)(`p`, {
                        className: `text-sm text-muted-foreground`,
                        children: [`Empty placeholders: `, f.missingFields.join(`, `)],
                      })
                    : null,
                  (0, $.jsx)(Dn, {
                    title: `Headers`,
                    children: Object.entries(f.headers).map(En).join(`
`),
                  }),
                  f.query ? (0, $.jsx)(Dn, { title: `Query`, children: f.query }) : null,
                  (0, $.jsx)(Dn, {
                    title: f.bodyTruncated ? `Body (truncated)` : `Body`,
                    children: f.body || `(empty)`,
                  }),
                ],
              })
            : s === null
              ? d === null
                ? (0, $.jsx)(`p`, {
                    className: `text-sm text-muted-foreground`,
                    role: `status`,
                    children: `Loading deliveries…`,
                  })
                : d.length === 0
                  ? (0, $.jsx)(`p`, {
                      className: `text-sm text-muted-foreground`,
                      children: `No requests yet.`,
                    })
                  : (0, $.jsx)(`ul`, {
                      className: `divide-y divide-border`,
                      children: d.map((e) =>
                        (0, $.jsx)(
                          `li`,
                          {
                            children: (0, $.jsxs)(`button`, {
                              type: `button`,
                              className: `flex w-full flex-wrap items-center gap-2 py-2 text-left text-sm hover:bg-accent/40`,
                              onClick: () => c(e.id),
                              children: [
                                (0, $.jsx)(A, {
                                  variant: cn(e.pendingWindow ? `coalesced` : e.outcome),
                                  children: dt(e),
                                }),
                                (0, $.jsx)(`span`, { children: e.method }),
                                (0, $.jsx)(`span`, {
                                  className: `text-muted-foreground`,
                                  children: (0, $.jsx)(sn, { value: e.receivedAt }),
                                }),
                                e.outcome === `filtered` && e.error
                                  ? (0, $.jsx)(`span`, {
                                      className: `text-muted-foreground`,
                                      children: e.error,
                                    })
                                  : null,
                                e.missingFields.length > 0
                                  ? (0, $.jsxs)(`span`, {
                                      className: `text-muted-foreground`,
                                      children: [
                                        e.missingFields.length,
                                        ` empty placeholder`,
                                        e.missingFields.length === 1 ? `` : `s`,
                                      ],
                                    })
                                  : null,
                              ],
                            }),
                          },
                          e.id,
                        ),
                      ),
                    })
              : null),
      (t[16] = d),
      (t[17] = f),
      (t[18] = s),
      (t[19] = u.error),
      (t[20] = y))
    : (y = t[20]);
  let b;
  t[21] !== v || t[22] !== y
    ? ((b = (0, $.jsxs)(Re, { children: [v, y] })), (t[21] = v), (t[22] = y), (t[23] = b))
    : (b = t[23]);
  let x;
  t[24] !== o.isPending || t[25] !== o.refresh || t[26] !== s
    ? ((x =
        s === null
          ? (0, $.jsx)(w, {
              variant: `outline`,
              size: `sm`,
              disabled: o.isPending,
              onClick: o.refresh,
              children: `Refresh`,
            })
          : (0, $.jsx)(w, {
              variant: `outline`,
              size: `sm`,
              onClick: () => c(null),
              children: `Back`,
            })),
      (t[24] = o.isPending),
      (t[25] = o.refresh),
      (t[26] = s),
      (t[27] = x))
    : (x = t[27]);
  let S;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, $.jsx)(Fe, { render: (0, $.jsx)(w, { size: `sm` }), children: `Done` })),
      (t[28] = S))
    : (S = t[28]);
  let C;
  t[29] === x
    ? (C = t[30])
    : ((C = (0, $.jsxs)(Ve, { children: [x, S] })), (t[29] = x), (t[30] = C));
  let T;
  t[31] !== C || t[32] !== _ || t[33] !== b
    ? ((T = (0, $.jsxs)(He, { className: `max-w-2xl`, children: [_, b, C] })),
      (t[31] = C),
      (t[32] = _),
      (t[33] = b),
      (t[34] = T))
    : (T = t[34]);
  let E;
  return (
    t[35] !== T || t[36] !== m
      ? ((E = (0, $.jsx)(ze, { open: !0, onOpenChange: m, children: T })),
        (t[35] = T),
        (t[36] = m),
        (t[37] = E))
      : (E = t[37]),
    E
  );
}
function En(e) {
  let [t, n] = e;
  return `${t}: ${n}`;
}
function Dn(e) {
  let t = (0, Q.c)(7),
    { title: n, children: r } = e,
    i;
  t[0] === n ? (i = t[1]) : ((i = (0, $.jsx)(Pt, { children: n })), (t[0] = n), (t[1] = i));
  let a;
  t[2] === r
    ? (a = t[3])
    : ((a = (0, $.jsx)(`pre`, {
        className: `max-h-64 overflow-auto rounded-md bg-muted p-2 text-xs whitespace-pre-wrap break-all`,
        children: r,
      })),
      (t[2] = r),
      (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, $.jsxs)(`div`, { className: `space-y-1`, children: [i, a] })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function On(e) {
  let t = (0, Q.c)(40),
    { environmentId: n, task: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = H.rotateScheduledTaskWebhookToken.permissionAtom(n)), (t[0] = n), (t[1] = i));
  let o = h(i),
    s = Ae(n),
    c;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = { target: `webhook URL` }), (t[2] = c))
    : (c = t[2]);
  let { copyToClipboard: l, isCopied: u } = he(c),
    d;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = { label: `scheduled task rotate webhook token` }), (t[3] = d))
    : (d = t[3]);
  let f = Ce(H.rotateScheduledTaskWebhookToken, d),
    [p, m] = (0, Z.useState)(!1),
    g = r?.webhook;
  if (!r || !g) {
    let e;
    return (
      t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(`p`, {
            className: `text-sm text-muted-foreground`,
            children: `The URL appears after you save.`,
          })),
          (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  let _;
  t[5] !== g || t[6] !== s ? ((_ = Wt(g, s)), (t[5] = g), (t[6] = s), (t[7] = _)) : (_ = t[7]);
  let { address: v, copyable: y, note: b } = _,
    x;
  t[8] !== n || t[9] !== f || t[10] !== r
    ? ((x = async () => {
        if (
          !(
            (await _e(
              `Rotate this webhook URL?
The current URL stops working.`,
              { variant: `destructive` },
            )) ?? window.confirm(`Rotate this webhook URL? The current URL stops working.`)
          )
        )
          return;
        m(!0);
        let e = await f({ environmentId: n, input: { id: r.id } });
        (m(!1),
          e._tag === `Failure` &&
            !k(e) &&
            ge.add(
              Ee({
                type: `error`,
                title: `Could not rotate webhook URL`,
                description: String(C(e)),
              }),
            ));
      }),
      (t[8] = n),
      (t[9] = f),
      (t[10] = r),
      (t[11] = x))
    : (x = t[11]);
  let S = x,
    T;
  t[12] === v
    ? (T = t[13])
    : ((T = (0, $.jsx)(M, { readOnly: !0, "aria-label": `Webhook URL`, value: v, onFocus: kn })),
      (t[12] = v),
      (t[13] = T));
  let E = !y,
    D;
  t[14] !== l || t[15] !== v
    ? ((D = () => l(v, void 0)), (t[14] = l), (t[15] = v), (t[16] = D))
    : (D = t[16]);
  let O;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, $.jsx)(a, {})), (t[17] = O))
    : (O = t[17]);
  let A = u ? `Copied` : `Copy`,
    j;
  t[18] !== A || t[19] !== E || t[20] !== D
    ? ((j = (0, $.jsxs)(w, {
        size: `sm`,
        variant: `outline`,
        type: `button`,
        disabled: E,
        onClick: D,
        children: [O, A],
      })),
      (t[18] = A),
      (t[19] = E),
      (t[20] = D),
      (t[21] = j))
    : (j = t[21]);
  let N = p || !o,
    P;
  t[22] === S ? (P = t[23]) : ((P = () => void S()), (t[22] = S), (t[23] = P));
  let F;
  t[24] !== N || t[25] !== P
    ? ((F = (0, $.jsx)(w, {
        size: `sm`,
        variant: `outline`,
        type: `button`,
        disabled: N,
        onClick: P,
        children: `Rotate`,
      })),
      (t[24] = N),
      (t[25] = P),
      (t[26] = F))
    : (F = t[26]);
  let I;
  t[27] !== j || t[28] !== F || t[29] !== T
    ? ((I = (0, $.jsxs)(`div`, { className: `flex items-center gap-2`, children: [T, j, F] })),
      (t[27] = j),
      (t[28] = F),
      (t[29] = T),
      (t[30] = I))
    : (I = t[30]);
  let L;
  t[31] === b
    ? (L = t[32])
    : ((L =
        b === null
          ? null
          : (0, $.jsx)(`p`, { className: `text-xs text-muted-foreground`, children: b })),
      (t[31] = b),
      (t[32] = L));
  let R;
  t[33] !== g.url || t[34] !== n
    ? ((R = g.url === null ? null : (0, $.jsx)(An, { environmentId: n })),
      (t[33] = g.url),
      (t[34] = n),
      (t[35] = R))
    : (R = t[35]);
  let z;
  return (
    t[36] !== I || t[37] !== L || t[38] !== R
      ? ((z = (0, $.jsxs)(`div`, { className: `space-y-1.5`, children: [I, L, R] })),
        (t[36] = I),
        (t[37] = L),
        (t[38] = R),
        (t[39] = z))
      : (z = t[39]),
    z
  );
}
function kn(e) {
  return e.currentTarget.select();
}
function An(e) {
  let t = (0, Q.c)(3),
    { environmentId: n } = e,
    r = tt();
  if (r.target?.environmentId !== n || r.data === null) return null;
  let i = r.data.holdWebhooksWhileOffline
      ? `Held for up to 24 hours while this environment is offline. `
      : `Forwarded live. Requests fail while this environment is offline. `,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, $.jsx)(Te, {
        to: `/settings/access`,
        className: `underline underline-offset-2`,
        children: `Change in Sharing & access`,
      })),
      (t[0] = a))
    : (a = t[0]);
  let o;
  return (
    t[1] === i
      ? (o = t[2])
      : ((o = (0, $.jsxs)(`p`, { className: `text-xs text-muted-foreground`, children: [i, a] })),
        (t[1] = i),
        (t[2] = o)),
    o
  );
}
function jn(e) {
  let t = (0, Q.c)(11),
    { initialEnvironmentId: n, task: r, onClose: i } = e,
    [a, o] = (0, Z.useState)(!1),
    s;
  t[0] !== i || t[1] !== a
    ? ((s = (e) => {
        !e && !a && i();
      }),
      (t[0] = i),
      (t[1] = a),
      (t[2] = s))
    : (s = t[2]);
  let c;
  t[3] !== n || t[4] !== i || t[5] !== a || t[6] !== r
    ? ((c = (0, $.jsx)(He, {
        className: `max-w-xl`,
        children: (0, $.jsx)(Ln, {
          initialEnvironmentId: n,
          task: r,
          saving: a,
          onSavingChange: o,
          onClose: i,
        }),
      })),
      (t[3] = n),
      (t[4] = i),
      (t[5] = a),
      (t[6] = r),
      (t[7] = c))
    : (c = t[7]);
  let l;
  return (
    t[8] !== s || t[9] !== c
      ? ((l = (0, $.jsx)(ze, { open: !0, onOpenChange: s, children: c })),
        (t[8] = s),
        (t[9] = c),
        (t[10] = l))
      : (l = t[10]),
    l
  );
}
var Mn = {
  new_thread: `New thread each run`,
  continue: `One thread, continuing the conversation`,
  fresh_session: `One thread, fresh session each run`,
};
function Nn(e, t) {
  let n = (0, Q.c)(11),
    r;
  n[0] !== e || n[1] !== t
    ? ((r = t === null ? null : B(e, t)), (n[0] = e), (n[1] = t), (n[2] = r))
    : (r = n[2]);
  let i = r,
    a = de(i),
    o;
  n[3] !== e || n[4] !== i || n[5] !== a
    ? ((o = i !== null && a === null ? fe.familyAtom(e, i.threadId) : null),
      (n[3] = e),
      (n[4] = i),
      (n[5] = a),
      (n[6] = o))
    : (o = n[6]);
  let s = xe(o),
    c;
  return (
    n[7] !== s || n[8] !== a || n[9] !== t
      ? ((c = a ?? s.data?.threads.find((e) => e.id === t) ?? null),
        (n[7] = s),
        (n[8] = a),
        (n[9] = t),
        (n[10] = c))
      : (c = n[10]),
    c
  );
}
function Pn(e) {
  let t = (0, Q.c)(25),
    {
      environmentId: n,
      projectId: r,
      threadId: a,
      threadMode: o,
      disabled: s,
      onSelect: c,
      onThreadModeChange: u,
    } = e,
    [d, f] = (0, Z.useState)(!1),
    [p, m] = (0, Z.useState)(``),
    h;
  t[0] !== n || t[1] !== a
    ? ((h = a === null ? null : B(n, a)), (t[0] = n), (t[1] = a), (t[2] = h))
    : (h = t[2]);
  let g = h,
    _ = Nn(n, a),
    v =
      g === null
        ? o === `new_thread`
          ? `New thread each run`
          : `Started by the first run`
        : _?.title.trim() || `Thread ${g.threadId}`,
    y = ue(d),
    b;
  t[3] !== n || t[4] !== d || t[5] !== r
    ? ((b = d && r ? [n] : []), (t[3] = n), (t[4] = d), (t[5] = r), (t[6] = b))
    : (b = t[6]);
  let x = r,
    S;
  (t[7] === x ? (S = t[8]) : ((S = { titlesOnly: !0, projectIds: [x] }), (t[7] = x), (t[8] = S)),
    ke(b, p, S));
  let C = lt(y, { environmentId: n, projectId: r, currentThreadId: a, query: p }),
    T = p.trim().toLocaleLowerCase(),
    E = [
      ...(T ? [] : [Qt]),
      ...(a !== null && v.toLocaleLowerCase().includes(T) ? [a] : []),
      ...C.map(In),
    ],
    D;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (e) => {
        (f(e), e || m(``));
      }),
      (t[9] = D))
    : (D = t[9]);
  let O = D,
    k =
      o === `new_thread`
        ? `Each run starts a new thread with the workspace and model below.`
        : g === null
          ? o === `continue`
            ? `The first run starts a thread with the workspace and model below. Later runs continue that conversation.`
            : `The first run starts a thread with the workspace and model below. Later runs post there, each in a fresh session without earlier runs' context.`
          : o === `continue`
            ? `Each run continues this conversation, in its workspace and with its current model.`
            : `Each run starts a fresh session in this thread, without earlier runs' context.`,
    A = rn,
    j;
  t[10] !== u || t[11] !== o
    ? ((j = u
        ? (0, $.jsxs)(se, {
            value: o,
            onValueChange: (e) => u(e),
            children: [
              (0, $.jsx)(X, {
                size: `sm`,
                id: `scheduled-task-destination`,
                children: (0, $.jsx)(Y, { children: Mn[o] }),
              }),
              (0, $.jsx)(oe, { children: Object.keys(Mn).map(Fn) }),
            ],
          })
        : null),
      (t[10] = u),
      (t[11] = o),
      (t[12] = j))
    : (j = t[12]);
  let M =
      !u || o !== `new_thread`
        ? (0, $.jsxs)(ie, {
            items: E,
            filteredItems: E,
            filter: null,
            autoHighlight: !0,
            open: d && !s,
            onOpenChange: O,
            value: a ?? (o === `new_thread` ? Qt : null),
            onValueChange: (e) => {
              if (e === Qt) {
                (c(null), O(!1));
                return;
              }
              let t = C.find((t) => t.id === e);
              (t && c(t), O(!1));
            },
            children: [
              (0, $.jsxs)(ae, {
                id: u ? `scheduled-task-destination-thread` : `scheduled-task-destination`,
                "aria-label": u ? `Destination thread` : void 0,
                disabled: s,
                render: (0, $.jsx)(w, { variant: `outline`, size: `sm` }),
                className: `w-full justify-between`,
                children: [
                  (0, $.jsx)(l, { className: `size-3.5 shrink-0 text-muted-foreground` }),
                  (0, $.jsx)(`span`, {
                    className: `min-w-0 flex-1 truncate text-left`,
                    children: v,
                  }),
                  (0, $.jsx)(i, { className: `size-3.5 shrink-0 text-muted-foreground` }),
                ],
              }),
              (0, $.jsxs)(re, {
                align: `start`,
                side: `bottom`,
                className: `w-80`,
                children: [
                  (0, $.jsx)(K, {
                    "aria-label": `Search threads`,
                    placeholder: `Search all threads...`,
                    value: p,
                    onChange: (e) => m(e.target.value),
                  }),
                  (0, $.jsx)(te, { children: `No threads found.` }),
                  (0, $.jsx)(G, {
                    className: `max-h-72`,
                    children: E.map((e, t) =>
                      (0, $.jsx)(
                        q,
                        {
                          index: t,
                          value: e,
                          children: (0, $.jsx)(`span`, {
                            className: `block truncate`,
                            children:
                              e === Qt
                                ? `New thread each run`
                                : e === a
                                  ? v
                                  : C.find((t) => t.id === e)?.title || `Untitled thread`,
                          }),
                        },
                        e,
                      ),
                    ),
                  }),
                ],
              }),
            ],
          })
        : null,
    N;
  t[13] === k
    ? (N = t[14])
    : ((N = (0, $.jsx)(`p`, { className: `text-muted-foreground`, children: k })),
      (t[13] = k),
      (t[14] = N));
  let P;
  t[15] === o
    ? (P = t[16])
    : ((P =
        o === `new_thread`
          ? null
          : (0, $.jsx)(`p`, {
              className: `text-muted-foreground`,
              children: `Deleting the thread also deletes this task.`,
            })),
      (t[15] = o),
      (t[16] = P));
  let F;
  t[17] !== N || t[18] !== P
    ? ((F = (0, $.jsxs)(`div`, { className: `space-y-1 text-sm`, children: [N, P] })),
      (t[17] = N),
      (t[18] = P),
      (t[19] = F))
    : (F = t[19]);
  let I;
  return (
    t[20] !== A || t[21] !== F || t[22] !== j || t[23] !== M
      ? ((I = (0, $.jsxs)(A, {
          label: `Destination`,
          htmlFor: `scheduled-task-destination`,
          children: [j, M, F],
        })),
        (t[20] = A),
        (t[21] = F),
        (t[22] = j),
        (t[23] = M),
        (t[24] = I))
      : (I = t[24]),
    I
  );
}
function Fn(e) {
  return (0, $.jsx)(J, { value: e, children: Mn[e] }, e);
}
function In(e) {
  return e.id;
}
function Ln(e) {
  let t = (0, Q.c)(165),
    { initialEnvironmentId: n, task: r, saving: i, onSavingChange: a, onClose: o } = e,
    { scope: s, connectedEnvironments: c } = Bt(),
    [l, u] = (0, Z.useState)(n),
    d = je(l),
    f =
      d?.serverConfig?.environment.capabilities.oneTimeSchedules === !0 ||
      r?.schedule.type === `once`,
    p = d?.serverConfig?.environment.capabilities.scheduledTaskThreadModes === !0,
    m = d?.connection.phase === `connected` && d.serverConfig !== null,
    g;
  t[0] !== m || t[1] !== l
    ? ((g = m ? H.scheduledTasksLive({ environmentId: l, input: {} }) : null),
      (t[0] = m),
      (t[1] = l),
      (t[2] = g))
    : (g = t[2]);
  let _ = xe(g),
    b = pe(),
    S;
  t[3] !== b || t[4] !== s
    ? ((S = (e) => b.filter((t) => t.environmentId === e && ot(s, e, t.id))),
      (t[3] = b),
      (t[4] = s),
      (t[5] = S))
    : (S = t[5]);
  let D = S,
    O;
  t[6] !== l || t[7] !== D ? ((O = D(l)), (t[6] = l), (t[7] = D), (t[8] = O)) : (O = t[8]);
  let A = O,
    j = Me(l),
    N = h(H.providersValueAtom(l)) ?? U,
    P;
  t[9] === l
    ? (P = t[10])
    : ((P = H.upsertScheduledTask.permissionAtom(l)), (t[9] = l), (t[10] = P));
  let I = h(P),
    L;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = { label: `scheduled task upsert` }), (t[11] = L))
    : (L = t[11]);
  let R = Ce(H.upsertScheduledTask, L),
    z = Ze(l),
    B;
  t[12] === z ? (B = t[13]) : ((B = v(z, `webhookTasks`)), (t[12] = z), (t[13] = B));
  let W = B,
    G;
  t[14] !== s || t[15] !== A || t[16] !== r
    ? ((G = () => (r ? ut(r) : { ...en, projectId: ft(A, s) })),
      (t[14] = s),
      (t[15] = A),
      (t[16] = r),
      (t[17] = G))
    : (G = t[17]);
  let [K, q] = (0, Z.useState)(G),
    ee;
  t[18] !== K.projectId || t[19] !== r?.projectId
    ? ((ee = (e) => e.archivedAt == null || e.id === K.projectId || e.id === r?.projectId),
      (t[18] = K.projectId),
      (t[19] = r?.projectId),
      (t[20] = ee))
    : (ee = t[20]);
  let te = A.filter(ee).sort(Bn),
    ne = (0, Z.useRef)(!1),
    re;
  t[21] !== K.editingId || t[22] !== _.data
    ? ((re =
        K.editingId !== null && _.data !== null && !_.data.tasks.some((e) => e.id === K.editingId)),
      (t[21] = K.editingId),
      (t[22] = _.data),
      (t[23] = re))
    : (re = t[23]);
  let ie = re,
    ae = _.data?.timeZone,
    ce;
  t[24] === ae ? (ce = t[25]) : ((ce = at(ae)), (t[24] = ae), (t[25] = ce));
  let le = ce,
    ue;
  t[26] !== K.editingId || t[27] !== r || t[28] !== _.data
    ? ((ue = _.data ? (_.data.tasks.find((e) => e.id === K.editingId) ?? null) : r),
      (t[26] = K.editingId),
      (t[27] = r),
      (t[28] = _.data),
      (t[29] = ue))
    : (ue = t[29]);
  let de = ue,
    fe = K.projectId || te[0]?.id || ``,
    me = te.find((e) => e.id === fe),
    he = F(N, j, me?.id ?? null),
    ge = he[0],
    _e = K.modelKey ? an(K.modelKey) : null,
    ve =
      _e && he.some((e) => e.instanceId === _e.instanceId && e.enabled)
        ? _e
        : xt(j, me ?? null, he),
    be = ve?.instanceId ?? ge?.instanceId ?? ``,
    Se = ve?.model ?? ``,
    we = Nn(l, K.threadId ? K.threadId : null),
    Te = K.threadId ? (we?.modelSelection ?? null) : { instanceId: be, model: Se },
    Ee = Te?.instanceId ?? be,
    De = Te?.model ?? ``,
    Oe = E(j, N, Ee, De),
    ke = zn,
    Ae = async () => {
      if (!ye(l, `orchestration:operate`) || ne.current || i || ie || !m || _.data === null) return;
      let e = ve;
      if (!K.title.trim() || !K.prompt.trim() || !te.some((e) => e.id === fe) || e === null) {
        ke(`Scheduled task is incomplete`, `Add a title, prompt, project, and model.`);
        return;
      }
      let t = Ct(K.filters);
      if (K.scheduleMode === `webhook` && `error` in t) {
        ke(`Invalid filter`, t.error);
        return;
      }
      let n = ct(K);
      if (n === null) {
        for (let e of yt(K)) ke(e.title, e.description);
        return;
      }
      if (
        n.type === `webhook` &&
        n.signature &&
        (!n.signature.header ||
          (!n.signature.secret && !(de?.schedule.type === `webhook` && de.webhook?.hasSecret)))
      ) {
        ke(`Signing secret is required`, `Enter the signature header and secret.`);
        return;
      }
      if (n.type === `interval` && (!Number.isSafeInteger(n.everyMs) || n.everyMs < 6e4)) {
        ke(`Invalid interval`, `Enter an interval of at least one minute.`);
        return;
      }
      if (n.type === `once` && !f) {
        ke(
          `Once is not available here`,
          `This environment runs an older T3 Code. Update it to schedule a one-time task, or pick another schedule.`,
        );
        return;
      }
      if (K.workspaceMode === `existing_worktree` && !K.existingWorktreePath.trim()) {
        ke(`Checkout path is required`, `Enter the path of the checkout to run in.`);
        return;
      }
      let r =
          K.baseModelSelection !== null &&
          K.baseModelSelection.instanceId === e.instanceId &&
          K.baseModelSelection.model === e.model
            ? K.baseModelSelection
            : e,
        s =
          K.workspaceMode === `root`
            ? { type: `root` }
            : K.workspaceMode === `existing_worktree`
              ? { type: `existing_worktree`, worktreePath: K.existingWorktreePath.trim() }
              : {
                  type: `worktree`,
                  baseRef: K.baseRef.trim() || `main`,
                  startFromOrigin: K.startFromOrigin,
                },
        c = {
          ...(K.editingId ? { id: K.editingId, requireExisting: !0 } : {}),
          title: K.title.trim(),
          prompt: K.prompt.trim(),
          enabled: K.enabled,
          schedule: n,
          projectId: fe,
          threadId: K.threadId ? K.threadId : null,
          ...(p ? { threadMode: K.threadMode } : {}),
          workspaceStrategy: s,
          modelSelection: r,
          runtimeMode: y(d?.serverConfig?.managedPolicy, K.runtimeMode) ?? K.runtimeMode,
          interactionMode: K.interactionMode,
          creationSource: `web`,
        };
      ((ne.current = !0), a(!0));
      let u = await R({ environmentId: l, input: c });
      (a(!1),
        u._tag === `Failure`
          ? ((ne.current = !1), k(u) || ke(`Could not save scheduled task`, C(u)))
          : o());
    },
    Ne = K.editingId ? `Edit task` : `New task`,
    ze;
  t[30] === Ne
    ? (ze = t[31])
    : ((ze = (0, $.jsx)(Le, { children: Ne })), (t[30] = Ne), (t[31] = ze));
  let He;
  t[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((He = (0, $.jsx)(Be, {
        children: `Run a prompt automatically on an interval, at a fixed time, once at a set date, or when a webhook is called.`,
      })),
      (t[32] = He))
    : (He = t[32]);
  let Ue;
  t[33] === ze
    ? (Ue = t[34])
    : ((Ue = (0, $.jsxs)(Ie, { children: [ze, He] })), (t[33] = ze), (t[34] = Ue));
  let We;
  t[35] === m
    ? (We = t[36])
    : ((We = m
        ? null
        : (0, $.jsx)(`p`, {
            className: `text-sm text-destructive`,
            children: `Reconnect this environment before saving.`,
          })),
      (t[35] = m),
      (t[36] = We));
  let Ge = r !== null || i,
    Ke;
  t[37] !== c || t[38] !== D || t[39] !== s
    ? ((Ke = (e) => {
        let t = c.find((t) => t.environmentId === e);
        t &&
          (u(t.environmentId),
          q((e) => ({
            ...mt(e),
            projectId: ft(D(t.environmentId), s),
            modelKey: ``,
            baseModelSelection: null,
            baseRef: `main`,
            startFromOrigin: !0,
            existingWorktreePath: ``,
          })));
      }),
      (t[37] = c),
      (t[38] = D),
      (t[39] = s),
      (t[40] = Ke))
    : (Ke = t[40]);
  let qe = d?.serverConfig ?? null,
    Je;
  t[41] === qe ? (Je = t[42]) : ((Je = T(qe)), (t[41] = qe), (t[42] = Je));
  let Ye;
  t[43] === Je
    ? (Ye = t[44])
    : ((Ye = (0, $.jsx)(Xe, { kind: Je, className: `size-4` })), (t[43] = Je), (t[44] = Ye));
  let Qe = d?.label ?? `Unavailable environment`,
    et;
  t[45] !== Ye || t[46] !== Qe
    ? ((et = (0, $.jsx)(X, {
        id: `scheduled-task-environment`,
        size: `sm`,
        children: (0, $.jsx)(Y, {
          children: (0, $.jsxs)(`span`, {
            className: `flex items-center gap-2`,
            children: [Ye, Qe],
          }),
        }),
      })),
      (t[45] = Ye),
      (t[46] = Qe),
      (t[47] = et))
    : (et = t[47]);
  let tt;
  t[48] === c
    ? (tt = t[49])
    : ((tt = c.map((e) => {
        let { secondary: t } = $e(e, c);
        return (0, $.jsx)(
          J,
          {
            value: e.environmentId,
            label: e.label,
            children: (0, $.jsxs)(`span`, {
              className: `flex min-w-0 items-center gap-2`,
              children: [
                (0, $.jsx)(Xe, { kind: T(e.serverConfig), className: `size-4` }),
                (0, $.jsxs)(`span`, {
                  className: `min-w-0`,
                  children: [
                    (0, $.jsx)(`span`, { className: `block truncate`, children: e.label }),
                    t
                      ? (0, $.jsx)(`span`, {
                          className: `block max-w-72 truncate text-xs text-muted-foreground`,
                          children: t,
                        })
                      : null,
                  ],
                }),
              ],
            }),
          },
          e.environmentId,
        );
      })),
      (t[48] = c),
      (t[49] = tt));
  let nt;
  t[50] === tt
    ? (nt = t[51])
    : ((nt = (0, $.jsx)(oe, { children: tt })), (t[50] = tt), (t[51] = nt));
  let rt;
  t[52] !== l || t[53] !== Ge || t[54] !== Ke || t[55] !== et || t[56] !== nt
    ? ((rt = (0, $.jsx)(rn, {
        label: `Runs on`,
        htmlFor: `scheduled-task-environment`,
        children: (0, $.jsxs)(se, {
          value: l,
          disabled: Ge,
          onValueChange: Ke,
          children: [et, nt],
        }),
      })),
      (t[52] = l),
      (t[53] = Ge),
      (t[54] = Ke),
      (t[55] = et),
      (t[56] = nt),
      (t[57] = rt))
    : (rt = t[57]);
  let it;
  t[58] === _.error
    ? (it = t[59])
    : ((it = _.error
        ? (0, $.jsx)(`p`, {
            className: `text-sm text-destructive`,
            role: `status`,
            children: _.error,
          })
        : null),
      (t[58] = _.error),
      (t[59] = it));
  let st;
  t[60] === ie
    ? (st = t[61])
    : ((st = ie
        ? (0, $.jsx)(`p`, {
            className: `text-xs text-destructive`,
            role: `status`,
            children: `This scheduled task no longer exists.`,
          })
        : null),
      (t[60] = ie),
      (t[61] = st));
  let lt;
  t[62] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((lt = (e) => q((t) => ({ ...t, title: e.target.value }))), (t[62] = lt))
    : (lt = t[62]);
  let dt;
  t[63] === K.title
    ? (dt = t[64])
    : ((dt = (0, $.jsx)(rn, {
        label: `Name`,
        htmlFor: `scheduled-task-title`,
        children: (0, $.jsx)(M, {
          id: `scheduled-task-title`,
          placeholder: `e.g. Check for Sentry issues`,
          value: K.title,
          onChange: lt,
        }),
      })),
      (t[63] = K.title),
      (t[64] = dt));
  let pt;
  t[65] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pt = (e) => q((t) => (e === null ? { ...mt(t), threadMode: `new_thread` } : gt(t, e)))),
      (t[65] = pt))
    : (pt = t[65]);
  let ht;
  t[66] === p
    ? (ht = t[67])
    : ((ht = p
        ? (e) => q((t) => ({ ...(e === `new_thread` ? mt(t) : t), threadMode: e }))
        : void 0),
      (t[66] = p),
      (t[67] = ht));
  let bt;
  t[68] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((bt = (e) => q((t) => vt(t, e ?? ``))), (t[68] = bt))
    : (bt = t[68]);
  let wt = oe,
    Et;
  t[69] === b
    ? (Et = t[70])
    : ((Et = (e) =>
        (0, $.jsxs)(
          J,
          {
            value: e.id,
            label: e.title,
            children: [
              (0, $.jsx)(`span`, { className: `block truncate`, children: e.title }),
              b.some(
                (t) =>
                  t.title === e.title && (t.environmentId !== e.environmentId || t.id !== e.id),
              )
                ? (0, $.jsx)(`span`, {
                    className: `block max-w-72 truncate text-xs text-muted-foreground`,
                    children: e.workspaceRoot,
                  })
                : null,
            ],
          },
          e.id,
        )),
      (t[69] = b),
      (t[70] = Et));
  let Dt = te.map(Et),
    Ot;
  t[71] !== wt || t[72] !== Dt
    ? ((Ot = (0, $.jsx)(wt, { children: Dt })), (t[71] = wt), (t[72] = Dt), (t[73] = Ot))
    : (Ot = t[73]);
  let kt;
  t[74] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((kt = (e) => q((t) => ({ ...t, workspaceMode: e }))), (t[74] = kt))
    : (kt = t[74]);
  let Mt = $t[K.workspaceMode],
    Ft;
  t[75] === Mt
    ? (Ft = t[76])
    : ((Ft = (0, $.jsx)(X, {
        size: `sm`,
        id: `scheduled-task-workspace`,
        children: (0, $.jsx)(Y, { children: Mt }),
      })),
      (t[75] = Mt),
      (t[76] = Ft));
  let It;
  t[77] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((It = (0, $.jsxs)(oe, {
        children: [
          (0, $.jsx)(J, { value: `worktree`, children: `Create a new worktree` }),
          (0, $.jsx)(J, { value: `root`, children: `Use the project checkout` }),
          (0, $.jsx)(J, { value: `existing_worktree`, children: `Use a specific checkout` }),
        ],
      })),
      (t[77] = It))
    : (It = t[77]);
  let Lt;
  t[78] !== K.workspaceMode || t[79] !== Ft
    ? ((Lt = (0, $.jsx)(rn, {
        label: `Workspace`,
        htmlFor: `scheduled-task-workspace`,
        children: (0, $.jsxs)(se, {
          value: K.workspaceMode,
          onValueChange: kt,
          children: [Ft, It],
        }),
      })),
      (t[78] = K.workspaceMode),
      (t[79] = Ft),
      (t[80] = Lt))
    : (Lt = t[80]);
  let zt;
  t[81] !== m ||
  t[82] !== K.baseRef ||
  t[83] !== K.startFromOrigin ||
  t[84] !== K.workspaceMode ||
  t[85] !== l ||
  t[86] !== i ||
  t[87] !== me?.workspaceRoot ||
  t[88] !== fe
    ? ((zt =
        K.workspaceMode === `worktree`
          ? (0, $.jsx)(rn, {
              label: `Base branch`,
              htmlFor: `scheduled-task-base-ref`,
              children: (0, $.jsx)(
                Jt,
                {
                  id: `scheduled-task-base-ref`,
                  environmentId: l,
                  cwd: me?.workspaceRoot ?? null,
                  value: K.baseRef,
                  onValueChange: (e) => q((t) => ({ ...t, baseRef: e })),
                  startFromOrigin: K.startFromOrigin,
                  onStartFromOriginChange: (e) => q((t) => ({ ...t, startFromOrigin: e })),
                  disabled: i || !m,
                },
                `${l}:${fe}`,
              ),
            })
          : null),
      (t[81] = m),
      (t[82] = K.baseRef),
      (t[83] = K.startFromOrigin),
      (t[84] = K.workspaceMode),
      (t[85] = l),
      (t[86] = i),
      (t[87] = me?.workspaceRoot),
      (t[88] = fe),
      (t[89] = zt))
    : (zt = t[89]);
  let Ht;
  t[90] !== K.existingWorktreePath || t[91] !== K.workspaceMode
    ? ((Ht =
        K.workspaceMode === `existing_worktree`
          ? (0, $.jsx)(rn, {
              label: `Checkout path`,
              htmlFor: `scheduled-task-checkout`,
              children: (0, $.jsx)(M, {
                id: `scheduled-task-checkout`,
                value: K.existingWorktreePath,
                placeholder: `/path/to/checkout`,
                onChange: (e) =>
                  q((t) => ({
                    ...t,
                    existingWorktreePath: x(t.existingWorktreePath, e.target.value),
                  })),
              }),
            })
          : null),
      (t[90] = K.existingWorktreePath),
      (t[91] = K.workspaceMode),
      (t[92] = Ht))
    : (Ht = t[92]);
  let Ut;
  t[93] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ut = (e) => q((t) => ({ ...t, prompt: e.target.value }))), (t[93] = Ut))
    : (Ut = t[93]);
  let Wt;
  t[94] === K.prompt
    ? (Wt = t[95])
    : ((Wt = (0, $.jsx)(rn, {
        label: `Prompt`,
        htmlFor: `scheduled-task-prompt`,
        children: (0, $.jsx)(Pe, {
          id: `scheduled-task-prompt`,
          className: `max-h-64 overflow-y-auto`,
          placeholder: `What should the agent do each time this runs?`,
          value: K.prompt,
          onChange: Ut,
        }),
      })),
      (t[94] = K.prompt),
      (t[95] = Wt));
  let Gt = i || !m || K.threadId !== ``,
    Kt;
  t[96] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Kt = (e, t) => q((n) => ({ ...n, modelKey: `${e}:${t}` }))), (t[96] = Kt))
    : (Kt = t[96]);
  let qt;
  t[97] !== l || t[98] !== he || t[99] !== Oe || t[100] !== Ee || t[101] !== De || t[102] !== Gt
    ? ((qt = (0, $.jsx)(rn, {
        label: `Model`,
        children: (0, $.jsx)(`div`, {
          children: (0, $.jsx)(Vt, {
            environmentId: l,
            disabled: Gt,
            activeInstanceId: Ee,
            model: De,
            lockedProvider: null,
            instanceEntries: he,
            modelOptionsByInstance: Oe,
            isComposerOwned: !1,
            triggerClassName: Rt,
            onInstanceModelChange: Kt,
          }),
        }),
      })),
      (t[97] = l),
      (t[98] = he),
      (t[99] = Oe),
      (t[100] = Ee),
      (t[101] = De),
      (t[102] = Gt),
      (t[103] = qt))
    : (qt = t[103]);
  let Yt;
  t[104] === r
    ? (Yt = t[105])
    : ((Yt =
        r?.schedule.type === `interval` && r.schedule.everyMs < 6e4
          ? (0, $.jsx)(`p`, {
              className: `text-sm text-muted-foreground`,
              role: `status`,
              children: `This task uses a legacy interval below one minute. Saving updates it to at least one minute.`,
            })
          : null),
      (t[104] = r),
      (t[105] = Yt));
  let Zt;
  t[106] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Zt = (0, $.jsx)(Pt, { children: `Schedule` })), (t[106] = Zt))
    : (Zt = t[106]);
  let Qt;
  t[107] === K.scheduleMode
    ? (Qt = t[108])
    : ((Qt = [K.scheduleMode]), (t[107] = K.scheduleMode), (t[108] = Qt));
  let nn, on;
  t[109] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((nn = (e) => {
        let t = e[0];
        (t === `fixed` || t === `once` || t === `interval` || t === `webhook`) &&
          q((e) => {
            let n = t === `once` && !e.runAt ? new Date(Math.ceil(Date.now() / 36e5) * 36e5) : null;
            return {
              ...e,
              scheduleMode: t,
              ...(n === null ? {} : { runAt: _t(n), savedRunAt: n.toISOString() }),
              prompt: t === `webhook` && !e.prompt.trim() ? St : e.prompt,
            };
          });
      }),
      (on = (0, $.jsx)(jt, { value: `fixed`, children: `At a time` })),
      (t[109] = nn),
      (t[110] = on))
    : ((nn = t[109]), (on = t[110]));
  let sn;
  t[111] !== K.scheduleMode || t[112] !== f
    ? ((sn =
        f || K.scheduleMode === `once`
          ? (0, $.jsx)(jt, { value: `once`, children: `Once` })
          : null),
      (t[111] = K.scheduleMode),
      (t[112] = f),
      (t[113] = sn))
    : (sn = t[113]);
  let cn;
  t[114] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((cn = (0, $.jsx)(jt, { value: `interval`, children: `Every interval` })), (t[114] = cn))
    : (cn = t[114]);
  let ln = W !== void 0 && K.scheduleMode !== `webhook`,
    un;
  t[115] === ln
    ? (un = t[116])
    : ((un = (0, $.jsx)(jt, { value: `webhook`, disabled: ln, children: `On webhook` })),
      (t[115] = ln),
      (t[116] = un));
  let dn;
  t[117] !== Qt || t[118] !== sn || t[119] !== un
    ? ((dn = (0, $.jsxs)(`div`, {
        className: `flex flex-wrap items-center justify-between gap-2`,
        children: [
          Zt,
          (0, $.jsxs)(At, {
            "aria-label": `Schedule type`,
            value: Qt,
            onValueChange: nn,
            children: [on, sn, cn, un],
          }),
        ],
      })),
      (t[117] = Qt),
      (t[118] = sn),
      (t[119] = un),
      (t[120] = dn))
    : (dn = t[120]);
  let fn;
  t[121] !== K.scheduleMode || t[122] !== W
    ? ((fn =
        W === void 0
          ? null
          : (0, $.jsx)(Tt, {
              children:
                K.scheduleMode === `webhook`
                  ? `${W} Switch this task to a time or an interval, or turn it off, to save it.`
                  : W,
            })),
      (t[121] = K.scheduleMode),
      (t[122] = W),
      (t[123] = fn))
    : (fn = t[123]);
  let pn;
  t[124] !== K.coalesceKey ||
  t[125] !== K.coalesceWindowSeconds ||
  t[126] !== K.enabled ||
  t[127] !== K.filters ||
  t[128] !== K.intervalMinutes ||
  t[129] !== K.maxDeliveryAgeMinutes ||
  t[130] !== K.replayKey ||
  t[131] !== K.runAt ||
  t[132] !== K.scheduleMode ||
  t[133] !== K.signatureEnabled ||
  t[134] !== K.signatureEncoding ||
  t[135] !== K.signatureHeader ||
  t[136] !== K.signaturePrefix ||
  t[137] !== K.signatureSecret ||
  t[138] !== K.timeOfDay ||
  t[139] !== K.weekdays ||
  t[140] !== l ||
  t[141] !== de ||
  t[142] !== le ||
  t[143] !== W
    ? ((pn =
        K.scheduleMode === `webhook` && W !== void 0 && K.enabled
          ? null
          : K.scheduleMode === `webhook`
            ? (0, $.jsxs)(`div`, {
                className: `space-y-4`,
                children: [
                  (0, $.jsx)(On, { environmentId: l, task: de }),
                  (0, $.jsx)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: `Each request runs the prompt. Use {{body.path}}, {{headers.name}}, {{query.name}}, {{body}} or {{request}} in the prompt; only what it names reaches the agent.`,
                  }),
                  (0, $.jsx)(rn, {
                    label: `Skip requests older than`,
                    hint: `minutes, optional`,
                    htmlFor: `scheduled-task-max-age`,
                    children: (0, $.jsx)(M, {
                      id: `scheduled-task-max-age`,
                      type: `number`,
                      nativeInput: !0,
                      min: 1,
                      max: V,
                      placeholder: `Run every request`,
                      value: K.maxDeliveryAgeMinutes,
                      onChange: (e) => q((t) => ({ ...t, maxDeliveryAgeMinutes: e.target.value })),
                    }),
                  }),
                  (0, $.jsx)(tn, {
                    filters: K.filters,
                    onChange: (e) => q((t) => ({ ...t, filters: e })),
                  }),
                  (0, $.jsx)(rn, {
                    label: `Duplicate request key`,
                    hint: `template, optional`,
                    htmlFor: `scheduled-task-replay-key`,
                    children: (0, $.jsx)(M, {
                      id: `scheduled-task-replay-key`,
                      placeholder: `{{headers.delivery-id}}`,
                      value: K.replayKey,
                      onChange: (e) => q((t) => ({ ...t, replayKey: e.target.value })),
                    }),
                  }),
                  (0, $.jsx)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: `Requests with the same key run only once within 7 days.`,
                  }),
                  (0, $.jsx)(rn, {
                    label: `Coalesce key`,
                    hint: `template, optional`,
                    htmlFor: `scheduled-task-coalesce-key`,
                    children: (0, $.jsx)(M, {
                      id: `scheduled-task-coalesce-key`,
                      placeholder: `{{body.id}}`,
                      value: K.coalesceKey,
                      onChange: (e) => q((t) => ({ ...t, coalesceKey: e.target.value })),
                    }),
                  }),
                  (0, $.jsx)(rn, {
                    label: `Coalesce window`,
                    hint: `seconds, 10–3600`,
                    htmlFor: `scheduled-task-coalesce-window`,
                    children: (0, $.jsx)(M, {
                      id: `scheduled-task-coalesce-window`,
                      type: `number`,
                      nativeInput: !0,
                      min: 10,
                      max: 3600,
                      placeholder: `120`,
                      value: K.coalesceWindowSeconds,
                      onChange: (e) => q((t) => ({ ...t, coalesceWindowSeconds: e.target.value })),
                    }),
                  }),
                  (0, $.jsx)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: `Coalescing runs the latest payload once when the window from the first delivery closes. Empty keys run normally.`,
                  }),
                  (0, $.jsxs)(`div`, {
                    className: `flex items-center justify-between gap-4`,
                    children: [
                      (0, $.jsxs)(`div`, {
                        className: `min-w-0 space-y-1`,
                        children: [
                          (0, $.jsx)(Pt, {
                            htmlFor: `scheduled-task-signature`,
                            children: `Require signature`,
                          }),
                          (0, $.jsx)(`p`, {
                            className: `text-sm text-muted-foreground`,
                            children: `Reject requests without a valid HMAC-SHA256 signature of the body.`,
                          }),
                        ],
                      }),
                      (0, $.jsx)(Nt, {
                        id: `scheduled-task-signature`,
                        checked: K.signatureEnabled,
                        onCheckedChange: (e) => q((t) => ({ ...t, signatureEnabled: e })),
                      }),
                    ],
                  }),
                  K.signatureEnabled
                    ? (0, $.jsxs)(`div`, {
                        className: `grid gap-3 sm:grid-cols-2`,
                        children: [
                          (0, $.jsx)(rn, {
                            label: `Header`,
                            htmlFor: `scheduled-task-signature-header`,
                            children: (0, $.jsx)(M, {
                              id: `scheduled-task-signature-header`,
                              value: K.signatureHeader,
                              onChange: (e) =>
                                q((t) => ({ ...t, signatureHeader: e.target.value })),
                            }),
                          }),
                          (0, $.jsx)(rn, {
                            label: `Prefix`,
                            htmlFor: `scheduled-task-signature-prefix`,
                            children: (0, $.jsx)(M, {
                              id: `scheduled-task-signature-prefix`,
                              value: K.signaturePrefix,
                              placeholder: `None`,
                              onChange: (e) =>
                                q((t) => ({ ...t, signaturePrefix: e.target.value })),
                            }),
                          }),
                          (0, $.jsx)(rn, {
                            label: `Encoding`,
                            htmlFor: `scheduled-task-signature-encoding`,
                            children: (0, $.jsxs)(se, {
                              value: K.signatureEncoding,
                              onValueChange: (e) =>
                                q((t) => ({
                                  ...t,
                                  signatureEncoding: e === `base64` ? `base64` : `hex`,
                                })),
                              children: [
                                (0, $.jsx)(X, {
                                  size: `sm`,
                                  id: `scheduled-task-signature-encoding`,
                                  children: (0, $.jsx)(Y, { children: K.signatureEncoding }),
                                }),
                                (0, $.jsxs)(oe, {
                                  children: [
                                    (0, $.jsx)(J, { value: `hex`, children: `hex` }),
                                    (0, $.jsx)(J, { value: `base64`, children: `base64` }),
                                  ],
                                }),
                              ],
                            }),
                          }),
                          (0, $.jsx)(rn, {
                            label: `Secret`,
                            htmlFor: `scheduled-task-signature-secret`,
                            children: (0, $.jsx)(M, {
                              id: `scheduled-task-signature-secret`,
                              type: `password`,
                              autoComplete: `off`,
                              value: K.signatureSecret,
                              placeholder:
                                de?.schedule.type === `webhook` && de.webhook?.hasSecret
                                  ? `Unchanged`
                                  : `Shared secret`,
                              onChange: (e) =>
                                q((t) => ({ ...t, signatureSecret: e.target.value })),
                            }),
                          }),
                        ],
                      })
                    : null,
                ],
              })
            : K.scheduleMode === `once`
              ? (0, $.jsxs)(`div`, {
                  className: `flex items-center gap-2`,
                  children: [
                    (0, $.jsx)(Pt, { htmlFor: `scheduled-task-run-at`, children: `Run on` }),
                    (0, $.jsx)(M, {
                      type: `datetime-local`,
                      id: `scheduled-task-run-at`,
                      nativeInput: !0,
                      className: `w-56`,
                      value: K.runAt,
                      onChange: (e) => q((t) => ({ ...t, runAt: e.target.value })),
                    }),
                  ],
                })
              : K.scheduleMode === `fixed`
                ? (0, $.jsxs)(`div`, {
                    className: `flex flex-wrap items-center gap-3`,
                    children: [
                      (0, $.jsxs)(`div`, {
                        className: `flex items-center gap-2`,
                        children: [
                          (0, $.jsx)(Pt, { htmlFor: `scheduled-task-time`, children: `Run at` }),
                          (0, $.jsx)(M, {
                            type: `time`,
                            id: `scheduled-task-time`,
                            "aria-describedby": le === void 0 ? void 0 : `scheduled-task-time-zone`,
                            nativeInput: !0,
                            className: `w-32`,
                            value: K.timeOfDay,
                            onChange: (e) => q((t) => ({ ...t, timeOfDay: e.target.value })),
                          }),
                          le === void 0
                            ? null
                            : (0, $.jsx)(`span`, {
                                id: `scheduled-task-time-zone`,
                                className: `text-xs text-muted-foreground`,
                                children: le,
                              }),
                          (0, $.jsx)(`span`, {
                            className: `text-xs text-muted-foreground`,
                            children: `on`,
                          }),
                        ],
                      }),
                      (0, $.jsx)(At, {
                        multiple: !0,
                        variant: `outline`,
                        size: `sm`,
                        "aria-label": `Days to run`,
                        value: [...K.weekdays].map(String),
                        onValueChange: (e) => {
                          e.length !== 0 && q((t) => ({ ...t, weekdays: new Set(e.map(Number)) }));
                        },
                        children: Xt.map(Rn),
                      }),
                    ],
                  })
                : (0, $.jsxs)(`div`, {
                    className: `flex items-center gap-2`,
                    children: [
                      (0, $.jsx)(Pt, { htmlFor: `scheduled-task-interval`, children: `Run every` }),
                      (0, $.jsx)(M, {
                        type: `number`,
                        id: `scheduled-task-interval`,
                        nativeInput: !0,
                        min: 1,
                        step: `any`,
                        className: `w-24`,
                        value: K.intervalMinutes,
                        onChange: (e) => q((t) => ({ ...t, intervalMinutes: e.target.value })),
                      }),
                      (0, $.jsx)(`span`, {
                        className: `text-xs text-muted-foreground`,
                        children: `minutes`,
                      }),
                    ],
                  })),
      (t[124] = K.coalesceKey),
      (t[125] = K.coalesceWindowSeconds),
      (t[126] = K.enabled),
      (t[127] = K.filters),
      (t[128] = K.intervalMinutes),
      (t[129] = K.maxDeliveryAgeMinutes),
      (t[130] = K.replayKey),
      (t[131] = K.runAt),
      (t[132] = K.scheduleMode),
      (t[133] = K.signatureEnabled),
      (t[134] = K.signatureEncoding),
      (t[135] = K.signatureHeader),
      (t[136] = K.signaturePrefix),
      (t[137] = K.signatureSecret),
      (t[138] = K.timeOfDay),
      (t[139] = K.weekdays),
      (t[140] = l),
      (t[141] = de),
      (t[142] = le),
      (t[143] = W),
      (t[144] = pn))
    : (pn = t[144]);
  let mn;
  t[145] !== Yt || t[146] !== dn || t[147] !== fn || t[148] !== pn
    ? ((mn = (0, $.jsxs)(`div`, { className: `space-y-3`, children: [Yt, dn, fn, pn] })),
      (t[145] = Yt),
      (t[146] = dn),
      (t[147] = fn),
      (t[148] = pn),
      (t[149] = mn))
    : (mn = t[149]);
  let hn;
  t[150] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((hn = (0, $.jsxs)(`div`, {
        className: `min-w-0 space-y-1`,
        children: [
          (0, $.jsx)(Pt, { htmlFor: `scheduled-task-enabled`, children: `Enabled` }),
          (0, $.jsx)(`p`, {
            id: `scheduled-task-enabled-description`,
            className: `text-sm text-muted-foreground`,
            children: `Disabled tasks stay saved but do not run.`,
          }),
        ],
      })),
      (t[150] = hn))
    : (hn = t[150]);
  let gn;
  t[151] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((gn = (e) => q((t) => ({ ...t, enabled: e }))), (t[151] = gn))
    : (gn = t[151]);
  let _n;
  t[152] === K.enabled
    ? (_n = t[153])
    : ((_n = (0, $.jsxs)(`div`, {
        className: `flex items-center justify-between gap-4`,
        children: [
          hn,
          (0, $.jsx)(Nt, {
            id: `scheduled-task-enabled`,
            "aria-describedby": `scheduled-task-enabled-description`,
            checked: K.enabled,
            onCheckedChange: gn,
          }),
        ],
      })),
      (t[152] = K.enabled),
      (t[153] = _n));
  let vn;
  t[154] === i
    ? (vn = t[155])
    : ((vn = (0, $.jsx)(Fe, {
        render: (0, $.jsx)(w, { variant: `outline`, size: `sm`, disabled: i }),
        children: `Cancel`,
      })),
      (t[154] = i),
      (t[155] = vn));
  let yn =
      !I || i || ie || !m || !_.data || (K.enabled && K.scheduleMode === `webhook` && W !== void 0),
    bn;
  t[156] === Ae ? (bn = t[157]) : ((bn = () => void Ae()), (t[156] = Ae), (t[157] = bn));
  let xn = K.editingId ? `Save task` : `Create task`,
    Sn;
  t[158] !== yn || t[159] !== bn || t[160] !== xn
    ? ((Sn = (0, $.jsx)(w, { size: `sm`, disabled: yn, onClick: bn, children: xn })),
      (t[158] = yn),
      (t[159] = bn),
      (t[160] = xn),
      (t[161] = Sn))
    : (Sn = t[161]);
  let Cn;
  return (
    t[162] !== vn || t[163] !== Sn
      ? ((Cn = (0, $.jsxs)(Ve, { children: [vn, Sn] })),
        (t[162] = vn),
        (t[163] = Sn),
        (t[164] = Cn))
      : (Cn = t[164]),
    (0, $.jsxs)($.Fragment, {
      children: [
        Ue,
        (0, $.jsx)(Re, {
          children: (0, $.jsxs)(`fieldset`, {
            disabled: i,
            className: `min-w-0 space-y-5`,
            children: [
              We,
              rt,
              it,
              st,
              dt,
              (0, $.jsx)(Pn, {
                environmentId: l,
                projectId: fe,
                threadId: K.threadId ? K.threadId : null,
                threadMode: K.threadMode,
                disabled: i || !m,
                onSelect: pt,
                onThreadModeChange: ht,
              }),
              (0, $.jsxs)(`div`, {
                className: `grid gap-3 sm:grid-cols-2`,
                children: [
                  (0, $.jsx)(rn, {
                    label: `Project`,
                    htmlFor: `scheduled-task-project`,
                    children: (0, $.jsxs)(se, {
                      value: fe,
                      onValueChange: bt,
                      children: [
                        (0, $.jsx)(X, {
                          size: `sm`,
                          id: `scheduled-task-project`,
                          children: (0, $.jsx)(Y, {
                            placeholder: `Select a project`,
                            children: me?.title,
                          }),
                        }),
                        Ot,
                      ],
                    }),
                  }),
                  Lt,
                ],
              }),
              zt,
              Ht,
              Wt,
              qt,
              mn,
              _n,
            ],
          }),
        }),
        Cn,
      ],
    })
  );
}
function Rn(e) {
  return (0, $.jsx)(jt, { value: String(e), "aria-label": ht[e], children: Zt[e] }, e);
}
function zn(e, t) {
  ge.add(Ee({ type: `error`, title: e, description: t instanceof Error ? t.message : String(t) }));
}
function Bn(e, t) {
  return Number(t.pinnedAt != null) - Number(e.pinnedAt != null);
}
export { qt as i, un as n, Gt as r, sn as t };
