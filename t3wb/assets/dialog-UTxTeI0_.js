import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { a as t } from "./documentRoot-C5TBBqEL.js";
import { t as n } from "./react-BP46yLMB.js";
import { n as r, t as i } from "./jsx-runtime-BQExFN_X.js";
import { t as a } from "./x-CyvehhUj.js";
import {
  $a as o,
  $i as s,
  $s as c,
  Bs as l,
  Cs as u,
  Ga as d,
  Ha as f,
  Ho as p,
  Io as m,
  Ka as h,
  Ki as g,
  La as _,
  Lo as v,
  Qa as y,
  Ra as b,
  Sa as x,
  Ua as S,
  Ui as C,
  Us as w,
  Va as T,
  Vs as E,
  Xa as D,
  Xs as O,
  Yo as k,
  Za as A,
  Zo as j,
  ao as M,
  as as N,
  eo as P,
  fo as F,
  ga as I,
  ia as L,
  ls as R,
  mo as ee,
  no as te,
  oo as ne,
  qa as re,
  ri as ie,
  ro as ae,
  sa as oe,
  sc as z,
  so as se,
  t as B,
  to as ce,
  ys as le,
  za as ue,
} from "./utils-1Y4QGQo8.js";
import { t as de } from "./scroll-area-CyLmt-YO.js";
var V = e(n(), 1),
  fe = V.createContext(void 0);
function H(e) {
  let t = V.useContext(fe);
  if (!e && t === void 0) throw Error(z(27));
  return t;
}
var pe = V.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, forceRender: a = !1, ...o } = e,
      s = H(),
      l = s.useState(`open`),
      u = s.useState(`nested`),
      d = s.useState(`mounted`),
      f = { open: l, transitionStatus: s.useState(`transitionStatus`) };
    return c(`div`, e, {
      state: f,
      ref: [s.context.backdropRef, t],
      stateAttributesMapping: E,
      props: [
        {
          role: `presentation`,
          hidden: !d,
          style: { userSelect: `none`, WebkitUserSelect: `none` },
        },
        o,
      ],
      enabled: a || !u,
    });
  }),
  U = V.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, disabled: a = !1, nativeButton: o = !0, ...s } = e,
      l = H(),
      u = l.useState(`open`),
      { getButtonProps: d, buttonRef: f } = N({ disabled: a, native: o }),
      p = { disabled: a };
    function m(e) {
      u && l.setOpen(!1, k(le, e.nativeEvent));
    }
    return c(`button`, e, { state: p, ref: [t, f], props: [{ onClick: m }, s, d] });
  }),
  me = V.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, id: a, ...o } = e,
      s = H(),
      l = j(a);
    return (
      s.useSyncedValueWithCleanup(`descriptionElementId`, l),
      c(`p`, e, { ref: t, props: [{ id: l }, o] })
    );
  }),
  he = V.createContext(void 0);
function W() {
  let e = V.useContext(he);
  if (e === void 0) throw Error(z(26));
  return e;
}
var ge = `--nested-dialogs`,
  _e = `data-nested-dialog-open`,
  G = {
    ...l,
    ...O,
    nestedDialogOpen(e) {
      return e ? { [_e]: `` } : null;
    },
  },
  K = e(i(), 1),
  q = V.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, finalFocus: a, initialFocus: o, ...s } = e,
      l = H(),
      u = l.useState(`descriptionElementId`),
      d = l.useState(`disablePointerDismissal`),
      f = l.useState(`floatingRootContext`),
      m = l.useState(`popupProps`),
      g = l.useState(`modal`),
      _ = l.useState(`mounted`),
      v = l.useState(`nested`),
      y = l.useState(`nestedOpenDialogCount`),
      b = l.useState(`open`),
      S = l.useState(`openMethod`),
      C = l.useState(`titleElementId`),
      w = l.useState(`transitionStatus`),
      T = l.useState(`role`),
      E = f.useState(`floatingId`);
    (W(),
      p({
        open: b,
        ref: l.context.popupRef,
        onComplete() {
          b && l.context.onOpenChangeComplete?.(!0);
        },
      }));
    let O = o === void 0 ? D(l.context.popupRef) : o,
      k = y > 0,
      A = l.useStateSetter(`popupElement`),
      j = c(`div`, e, {
        state: { open: b, nested: v, transitionStatus: w, nestedDialogOpen: k },
        props: [
          m,
          {
            id: E,
            "aria-labelledby": C,
            "aria-describedby": u,
            role: T,
            ...h,
            hidden: !_,
            onKeyDown(e) {
              x.has(e.key) && e.stopPropagation();
            },
            style: { [ge]: y },
          },
          s,
        ],
        ref: [t, l.context.popupRef, A],
        stateAttributesMapping: G,
      });
    return (0, K.jsx)(se, {
      context: f,
      openInteractionType: S,
      disabled: !_,
      closeOnFocusOut: !d,
      initialFocus: O,
      returnFocus: a,
      modal: g !== !1,
      restoreFocus: `popup`,
      children: j,
    });
  }),
  J = V.forwardRef(function (e, t) {
    let { keepMounted: n = !1, ...r } = e,
      i = H(),
      a = i.useState(`mounted`),
      o = i.useState(`modal`),
      s = i.useState(`open`);
    return a || n
      ? (0, K.jsx)(he.Provider, {
          value: n,
          children: (0, K.jsxs)(F, {
            ref: t,
            ...r,
            children: [
              a && o === !0 && (0, K.jsx)(oe, { ref: i.context.internalBackdropRef, inert: I(!s) }),
              e.children,
            ],
          }),
        })
      : null;
  });
function ve({ store: e, parentContext: t, isDrawer: n }) {
  let r = e.useState(`open`),
    i = e.useState(`mounted`),
    a = e.useState(`disablePointerDismissal`),
    o = e.useState(`modal`),
    s = e.useState(`popupElement`),
    c = e.useState(`floatingRootContext`),
    [l, u] = V.useState(0),
    [d, f] = V.useState(0),
    p = l === 0,
    h = M(c, {
      outsidePressEvent() {
        return e.context.internalBackdropRef.current || e.context.backdropRef.current
          ? `intentional`
          : { mouse: o === `trap-focus` ? `sloppy` : `intentional`, touch: `sloppy` };
      },
      outsidePress(t) {
        if (!e.context.outsidePressEnabledRef.current || (`button` in t && t.button !== 0))
          return !1;
        if (`touches` in t) {
          if (t.type === `touchend`) {
            if (t.changedTouches.length !== 1 || t.touches.length !== 0) return !1;
          } else if (t.touches.length !== 1) return !1;
        }
        let n = v(t);
        if (p && !a) {
          if (o) {
            let t = e.context.internalBackdropRef.current,
              r = e.context.backdropRef.current;
            return t || r
              ? t === n || r === n || (m(n, s) && !n?.hasAttribute(`data-base-ui-portal`))
              : !0;
          }
          return !0;
        }
        return !1;
      },
      escapeKey: p,
    });
  return (
    L(r && o === !0, s),
    e.useContextCallback(`onNestedDialogOpen`, (t, n) => {
      (e.select(`open`) || e.select(`mounted`)) && (u(t), f(n));
    }),
    R(() => {
      !r && !i && (u(0), f(0));
    }, [r, i]),
    R(
      () => (
        t?.onNestedDialogOpen && r && t.onNestedDialogOpen(l + 1, d + +!!n),
        () => {
          t?.onNestedDialogOpen && r && t.onNestedDialogOpen(0, 0);
        }
      ),
      [n, r, l, d, t],
    ),
    P(e, {
      activeTriggerProps: h.reference,
      inactiveTriggerProps: h.trigger,
      popupProps: h.floating,
      nestedOpenDialogCount: l,
      nestedOpenDrawerCount: d,
    }),
    null
  );
}
var ye = {
    ...ue,
    modal: (e) => e.modal,
    nested: (e) => e.nested,
    nestedOpenDialogCount: (e) => e.nestedOpenDialogCount,
    nestedOpenDrawerCount: (e) => e.nestedOpenDrawerCount,
    disablePointerDismissal: (e) => e.disablePointerDismissal,
    openMethod: (e) => e.openMethod,
    descriptionElementId: (e) => e.descriptionElementId,
    titleElementId: (e) => e.titleElementId,
    viewportElement: (e) => e.viewportElement,
    role: (e) => e.role,
  },
  be = class extends T {
    constructor(e, t, n) {
      let r = new d(),
        i = xe(e, r, t, n);
      super(i, Se(r), ye);
    }
    setOpen = (e, t) => {
      ((t.preventUnmountOnClose = () => {
        this.set(`preventUnmountingOnClose`, !0);
      }),
        !e &&
          t.trigger == null &&
          this.state.activeTriggerId != null &&
          (t.trigger = this.state.activeTriggerElement ?? void 0),
        this.context.onOpenChange?.(e, t),
        !t.isCanceled &&
          (this.state.floatingRootContext.dispatchOpenChange(e, t),
          this.update(A(this.state, e, t.trigger))));
    };
  };
function xe(e, t, n, r = !1) {
  return {
    ...b(t, n, r),
    modal: !0,
    disablePointerDismissal: !1,
    viewportElement: null,
    descriptionElementId: void 0,
    titleElementId: void 0,
    openMethod: null,
    nested: !1,
    nestedOpenDialogCount: 0,
    nestedOpenDrawerCount: 0,
    role: `dialog`,
    ...e,
  };
}
function Se(e) {
  return {
    popupRef: V.createRef(),
    backdropRef: V.createRef(),
    internalBackdropRef: V.createRef(),
    outsidePressEnabledRef: { current: !0 },
    triggerElements: e,
    onOpenChange: void 0,
    onOpenChangeComplete: void 0,
  };
}
function Y(e, t) {
  let {
      children: n,
      open: r,
      defaultOpen: i = !1,
      onOpenChange: a,
      onOpenChangeComplete: s,
      disablePointerDismissal: c = !1,
      modal: l = !0,
      actionsRef: d,
      handle: f,
      triggerId: p,
      defaultTriggerId: m = null,
    } = t,
    h = e === `drawer`,
    g = e === `alert-dialog`,
    _ = g ? !0 : l,
    v = g || c,
    b = g ? `alertdialog` : `dialog`,
    x = H(!0),
    S = { modal: _, disablePointerDismissal: v, nested: x != null, role: b },
    C = ce(
      (e, t) => new be({ open: i, openProp: r, activeTriggerId: m, triggerIdProp: p, ...S }, e, t),
      !0,
    );
  (C.useControlledProp(`openProp`, r),
    C.useControlledProp(`triggerIdProp`, p),
    C.useSyncedValues(S),
    C.useContextCallback(`onOpenChange`, a),
    C.useContextCallback(`onOpenChangeComplete`, s));
  let w = C.useState(`open`),
    T = C.useState(`mounted`),
    E = C.useState(`payload`);
  (te(C, w), y(C));
  let { forceUnmount: D } = o(w, C);
  V.useImperativeHandle(d, () => ({ unmount: D, close: () => C.setOpen(!1, k(u)) }), [D, C]);
  let O = w || T || f != null;
  return (0, K.jsxs)(fe.Provider, {
    value: C,
    children: [
      f && (0, K.jsx)(re, { handle: f, store: C }),
      O && (0, K.jsx)(ve, { store: C, parentContext: x?.context, isDrawer: h }),
      typeof n == `function` ? n({ payload: E }) : n,
    ],
  });
}
var X = f(function (e) {
    return Y(`dialog`, e);
  }),
  Ce = V.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, children: a, ...o } = e,
      s = W(),
      l = H(),
      u = l.useState(`open`),
      d = l.useState(`nested`),
      f = l.useState(`transitionStatus`),
      p = l.useState(`nestedOpenDialogCount`),
      m = l.useState(`mounted`),
      h = l.useStateSetter(`viewportElement`);
    return c(`div`, e, {
      enabled: s || m,
      state: { open: u, nested: d, transitionStatus: f, nestedDialogOpen: p > 0 },
      ref: [t, h],
      stateAttributesMapping: G,
      props: [
        {
          role: `presentation`,
          hidden: !m,
          style: { pointerEvents: u ? void 0 : `none` },
          children: a,
        },
        o,
      ],
    });
  }),
  we = V.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, id: a, ...o } = e,
      s = H(),
      l = j(a);
    return (
      s.useSyncedValueWithCleanup(`titleElementId`, l),
      c(`h2`, e, { ref: t, props: [{ id: l }, o] })
    );
  }),
  Te = S(function (e, t) {
    let {
        render: n,
        className: r,
        style: i,
        disabled: a = !1,
        nativeButton: o = !0,
        id: l,
        payload: u,
        handle: d,
        ...f
      } = e,
      p = H(!0),
      m = _(d) ?? p;
    if (!m) throw Error(z(79));
    let h = j(l),
      g = m.useState(`floatingRootContext`),
      v = m.useState(`isOpenedByTrigger`, h),
      y = m.useState(`triggerPopupId`, h),
      b = V.useRef(null),
      { registerTrigger: x, isMountedByThisTrigger: S } = ae(h, b, m, { payload: u }),
      { getButtonProps: C, buttonRef: T } = N({ disabled: a, native: o }),
      E = ne(g),
      D = s(
        () => m.select(`open`),
        (e) => {
          m.set(`openMethod`, e);
        },
      ),
      O = { disabled: a, open: v },
      k = m.useState(`triggerProps`, S);
    return c(`button`, e, {
      state: O,
      ref: [T, t, x, b],
      props: [
        E.reference,
        k,
        D,
        { [ee]: ``, id: h, "aria-haspopup": `dialog`, "aria-expanded": v, "aria-controls": y },
        f,
        C,
      ],
      stateAttributesMapping: w,
    });
  }),
  Z = r(),
  Ee = `fixed inset-0 z-50 transition-all duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0`,
  De = `dialog-backdrop ${Ee}`,
  Oe = `${Ee} bg-black/75 backdrop-blur-none`,
  ke = `-translate-y-[calc(1.25rem*var(--nested-dialogs))] relative flex min-h-0 w-full min-w-0 scale-[calc(1-0.1*var(--nested-dialogs))] flex-col opacity-[calc(1-0.1*var(--nested-dialogs))] outline-none transition-[scale,opacity,translate] duration-200 ease-in-out will-change-transform data-nested:data-ending-style:translate-y-8 data-nested:data-starting-style:translate-y-8 data-nested-dialog-open:origin-top data-ending-style:scale-98 data-starting-style:scale-98 data-ending-style:opacity-0 data-starting-style:opacity-0 [-webkit-app-region:no-drag]`,
  Q = `dialog-glass ${ke} rounded-2xl border`,
  Ae = `${ke} max-h-[92vh] w-auto max-w-[92vw] overflow-visible rounded-none border border-transparent bg-transparent p-0 shadow-none`,
  je = `max-sm:max-w-none max-sm:rounded-none max-sm:border-x-0 max-sm:border-t max-sm:border-b-0 max-sm:opacity-[calc(1-min(var(--nested-dialogs),1))] max-sm:data-ending-style:translate-y-4 max-sm:data-starting-style:translate-y-4`,
  $ = (0, V.createContext)(void 0);
function Me(e) {
  let { open: t, children: n } = e,
    r = (0, V.use)($),
    i = t && r !== !1,
    [a, o] = (0, V.useState)(n);
  return (i && a !== n && o(n), i ? n : a);
}
function Ne(e, t) {
  return (0, K.jsx)(`div`, {
    ...e,
    children: (0, K.jsx)(Me, { open: t.open, children: e.children }),
  });
}
function Pe(e) {
  let t = (0, Z.c)(5),
    n;
  t[0] === e ? (n = t[1]) : ((n = (0, K.jsx)(X, { ...e })), (t[0] = e), (t[1] = n));
  let r;
  return (
    t[2] !== e.open || t[3] !== n
      ? ((r = (0, K.jsx)($, { value: e.open, children: n })),
        (t[2] = e.open),
        (t[3] = n),
        (t[4] = r))
      : (r = t[4]),
    r
  );
}
function Fe() {
  let e = (0, Z.c)(1),
    t = (0, V.useRef)(null),
    n;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = {
          popupRef: t,
          initialFocus: (e) =>
            e === `touch`
              ? t.current
              : (t.current?.querySelector(
                  `[data-slot="dialog-action"]:not(:disabled):not([aria-disabled="true"])`,
                ) ?? !0),
        }),
        (e[0] = n))
      : (n = e[0]),
    n
  );
}
var Ie = J;
function Le(e) {
  let t = (0, Z.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, K.jsx)(Te, { "data-slot": `dialog-trigger`, ...e })), (t[0] = e), (t[1] = n)),
    n
  );
}
function Re(e) {
  let t = (0, Z.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, K.jsx)(U, { "data-slot": `dialog-close`, ...e })), (t[0] = e), (t[1] = n)),
    n
  );
}
function ze(e) {
  let t = (0, Z.c)(10),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ className: n, variant: i, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r), (t[3] = i));
  let a = (i === void 0 ? `default` : i) === `media` ? Oe : De,
    o;
  t[4] !== n || t[5] !== a ? ((o = B(a, n)), (t[4] = n), (t[5] = a), (t[6] = o)) : (o = t[6]);
  let s;
  return (
    t[7] !== r || t[8] !== o
      ? ((s = (0, K.jsx)(pe, {
          forceRender: !0,
          className: o,
          "data-slot": `dialog-backdrop`,
          ...r,
        })),
        (t[7] = r),
        (t[8] = o),
        (t[9] = s))
      : (s = t[9]),
    s
  );
}
function Be(e) {
  let t = (0, Z.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = B(
        `fixed inset-0 z-50 grid grid-rows-[1fr_auto_1fr] justify-items-center p-4 [-webkit-app-region:no-drag]`,
        n,
      )),
      (t[3] = n),
      (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, K.jsx)(Ce, { className: i, "data-slot": `dialog-viewport`, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function Ve(e) {
  let n = (0, Z.c)(42),
    r,
    i,
    o,
    s,
    c,
    l,
    u;
  n[0] === e
    ? ((r = n[1]), (i = n[2]), (o = n[3]), (s = n[4]), (c = n[5]), (l = n[6]), (u = n[7]))
    : (({
        className: i,
        children: r,
        showCloseButton: s,
        bottomStickOnMobile: c,
        variant: l,
        mediaControlsPlacement: u,
        ...o
      } = e),
      (n[0] = e),
      (n[1] = r),
      (n[2] = i),
      (n[3] = o),
      (n[4] = s),
      (n[5] = c),
      (n[6] = l),
      (n[7] = u));
  let d = s === void 0 || s,
    f = c === void 0 || c,
    p = l === void 0 ? `default` : l,
    m = u === void 0 ? `outside` : u,
    { popupRef: h, initialFocus: _ } = Fe(),
    v = p === `media` ? Ae : Q,
    y = p === "default" && `max-h-full max-w-lg`,
    b =
      f &&
      `max-sm:max-w-none max-sm:rounded-none max-sm:border-x-0 max-sm:border-t max-sm:border-b-0 max-sm:opacity-[calc(1-min(var(--nested-dialogs),1))] max-sm:data-ending-style:translate-y-4 max-sm:data-starting-style:translate-y-4`,
    x;
  n[8] !== i || n[9] !== v || n[10] !== y || n[11] !== b
    ? ((x = B(v, `row-start-2 text-popover-foreground`, y, b, i)),
      (n[8] = i),
      (n[9] = v),
      (n[10] = y),
      (n[11] = b),
      (n[12] = x))
    : (x = n[12]);
  let S;
  n[13] === d
    ? (S = n[14])
    : ((S =
        d &&
        (0, K.jsx)(U, {
          "aria-label": `Close`,
          className: `absolute end-2 top-2`,
          render: (0, K.jsx)(C, { size: `icon`, variant: `ghost` }),
          children: (0, K.jsx)(a, {}),
        })),
      (n[13] = d),
      (n[14] = S));
  let w;
  n[15] !== r || n[16] !== _ || n[17] !== o || n[18] !== x || n[19] !== S
    ? ((w = (0, K.jsxs)(q, {
        className: x,
        "data-slot": `dialog-popup`,
        initialFocus: _,
        render: Ne,
        ...o,
        children: [r, S],
      })),
      (n[15] = r),
      (n[16] = _),
      (n[17] = o),
      (n[18] = x),
      (n[19] = S),
      (n[20] = w))
    : (w = n[20]);
  let T;
  n[21] !== h || n[22] !== w
    ? ((T = { ref: h, render: w }), (n[21] = h), (n[22] = w), (n[23] = T))
    : (T = n[23]);
  let E = g(T),
    D = ie(),
    O;
  n[24] === Symbol.for(`react.memo_cache_sentinel`) ? ((O = t()), (n[24] = O)) : (O = n[24]);
  let k = p === `media` ? `z-[60]` : void 0,
    A;
  n[25] !== k || n[26] !== p
    ? ((A = (0, K.jsx)(ze, { className: k, variant: p })), (n[25] = k), (n[26] = p), (n[27] = A))
    : (A = n[27]);
  let j = f && `max-sm:grid-rows-[1fr_auto] max-sm:p-0 max-sm:pt-12`,
    M =
      p === `media` &&
      `z-[60] grid-rows-1 place-items-center px-4 max-[8rem]:px-0 pb-6 pt-[calc(var(--media-dialog-titlebar-height,0px)+1.5rem)] [-webkit-app-region:no-drag]`,
    N =
      p === `media` &&
      m === `inside` &&
      `pt-[min(calc(var(--media-dialog-titlebar-height,0px)+1.5rem),50dvh)]`,
    P;
  n[28] !== j || n[29] !== M || n[30] !== N
    ? ((P = B(j, M, N)), (n[28] = j), (n[29] = M), (n[30] = N), (n[31] = P))
    : (P = n[31]);
  let F;
  n[32] !== D || n[33] !== p
    ? ((F = p === `media` ? { "--media-dialog-titlebar-height": `${D}px` } : void 0),
      (n[32] = D),
      (n[33] = p),
      (n[34] = F))
    : (F = n[34]);
  let I;
  n[35] !== E || n[36] !== P || n[37] !== F
    ? ((I = (0, K.jsx)(Be, { className: P, style: F, children: E })),
      (n[35] = E),
      (n[36] = P),
      (n[37] = F),
      (n[38] = I))
    : (I = n[38]);
  let L;
  return (
    n[39] !== A || n[40] !== I
      ? ((L = (0, K.jsxs)(Ie, { container: O, children: [A, I] })),
        (n[39] = A),
        (n[40] = I),
        (n[41] = L))
      : (L = n[41]),
    L
  );
}
function He(e) {
  let t = (0, Z.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, K.jsx)(C, { "data-slot": `dialog-action`, ...e })), (t[0] = e), (t[1] = n)),
    n
  );
}
function Ue(e) {
  let t = (0, Z.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = B(
        `flex flex-col gap-2 p-6 in-[[data-slot=dialog-popup]:has([data-slot=dialog-panel])]:pb-3 max-sm:pb-4`,
        n,
      )),
      (t[3] = n),
      (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, K.jsx)(`div`, { className: i, "data-slot": `dialog-header`, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function We(e) {
  let t = (0, Z.c)(11),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ className: n, variant: i, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r), (t[3] = i));
  let a = i === void 0 ? `default` : i,
    o = a === "default" && `border-t bg-muted/72 py-4`,
    s = a === `bare` && `py-4`,
    c;
  t[4] !== n || t[5] !== o || t[6] !== s
    ? ((c = B(
        `flex flex-col-reverse gap-2 px-6 sm:flex-row sm:justify-end sm:rounded-b-[calc(var(--radius-2xl)-1px)]`,
        o,
        s,
        n,
      )),
      (t[4] = n),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c))
    : (c = t[7]);
  let l;
  return (
    t[8] !== r || t[9] !== c
      ? ((l = (0, K.jsx)(`div`, { className: c, "data-slot": `dialog-footer`, ...r })),
        (t[8] = r),
        (t[9] = c),
        (t[10] = l))
      : (l = t[10]),
    l
  );
}
function Ge(e) {
  let t = (0, Z.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = B(`wrap-anywhere font-semibold text-xl leading-snug`, n)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, K.jsx)(we, { className: i, "data-slot": `dialog-title`, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function Ke(e) {
  let t = (0, Z.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n ? (i = t[4]) : ((i = B(`text-muted-foreground text-sm`, n)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, K.jsx)(me, { className: i, "data-slot": `dialog-description`, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function qe(e) {
  let t = (0, Z.c)(12),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ className: n, scrollFade: i, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r), (t[3] = i));
  let a = i === void 0 || i,
    o;
  t[4] === n
    ? (o = t[5])
    : ((o = B(
        `space-y-4 p-6 in-[[data-slot=dialog-popup]:has([data-slot=dialog-header])]:pt-1 in-[[data-slot=dialog-popup]:has([data-slot=dialog-footer]:not(.border-t))]:pb-1`,
        n,
      )),
      (t[4] = n),
      (t[5] = o));
  let s;
  t[6] !== r || t[7] !== o
    ? ((s = (0, K.jsx)(`div`, { className: o, "data-slot": `dialog-panel`, ...r })),
      (t[6] = r),
      (t[7] = o),
      (t[8] = s))
    : (s = t[8]);
  let c;
  return (
    t[9] !== a || t[10] !== s
      ? ((c = (0, K.jsx)(de, { scrollFade: a, children: s })), (t[9] = a), (t[10] = s), (t[11] = c))
      : (c = t[11]),
    c
  );
}
export {
  q as C,
  pe as E,
  J as S,
  U as T,
  Q as _,
  Re as a,
  X as b,
  Ue as c,
  Ge as d,
  Le as f,
  je as g,
  De as h,
  ze as i,
  qe as l,
  Fe as m,
  Pe as n,
  Ke as o,
  Ne as p,
  He as r,
  We as s,
  $ as t,
  Ve as u,
  we as v,
  me as w,
  Y as x,
  Ce as y,
};
