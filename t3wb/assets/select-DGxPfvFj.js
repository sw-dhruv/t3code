import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { a as t } from "./documentRoot-C5TBBqEL.js";
import { t as n } from "./react-BP46yLMB.js";
import { n as r, t as i } from "./jsx-runtime-BQExFN_X.js";
import { n as a, t as o } from "./chevron-up-BAGflp-L.js";
import {
  $s as s,
  Aa as c,
  Ao as l,
  As as u,
  Bs as d,
  Cs as f,
  Fi as p,
  Go as m,
  Gr as h,
  Ho as g,
  Jr as _,
  Ka as v,
  Ki as y,
  Kr as b,
  Ma as x,
  Mo as S,
  Na as C,
  Ni as w,
  Ns as T,
  Oo as E,
  Qi as D,
  Ri as O,
  Ro as k,
  Sa as A,
  To as j,
  Ur as M,
  Us as N,
  Va as P,
  Vo as F,
  Xs as I,
  Ya as L,
  Yo as R,
  Zo as z,
  _a as ee,
  aa as te,
  ac as ne,
  ao as re,
  as as ie,
  ca as ae,
  ea as oe,
  ec as se,
  es as ce,
  fo as le,
  ga as ue,
  gs as de,
  ha as fe,
  ho as pe,
  ic as me,
  io as he,
  ji as ge,
  ka as _e,
  ko as ve,
  la as ye,
  ls as B,
  nc as be,
  ns as V,
  oc as xe,
  oo as Se,
  ps as H,
  qo as U,
  qr as W,
  ra as Ce,
  rc as we,
  sa as G,
  sc as Te,
  so as Ee,
  ss as De,
  t as K,
  us as Oe,
  wO as ke,
  zs as Ae,
} from "./utils-1Y4QGQo8.js";
import { t as je } from "./useFloatingRootContext-DV-gLAOQ.js";
import { t as Me } from "./usePreviousValue-w8Zb6t_k.js";
import { t as Ne } from "./isElementDisabled-KSuuBj8D.js";
import {
  a as Pe,
  d as Fe,
  g as Ie,
  h as Le,
  i as Re,
  l as ze,
  m as q,
  n as Be,
  o as Ve,
  p as He,
  r as Ue,
  s as We,
  t as Ge,
} from "./itemEquality-BXQpg1dF.js";
import { a as Ke, i as qe, n as Je, r as Ye, t as Xe } from "./CSPContext-ChPmjJFv.js";
var J = e(n(), 1),
  Ze = {
    id: (e) => e.id,
    labelId: (e) => e.labelId,
    modal: (e) => e.modal,
    multiple: (e) => e.multiple,
    disabled: (e) => e.disabled,
    readOnly: (e) => e.readOnly,
    required: (e) => e.required,
    highlightItemOnHover: (e) => e.highlightItemOnHover,
    items: (e) => e.items,
    itemToStringLabel: (e) => e.itemToStringLabel,
    isItemEqualToValue: (e) => e.isItemEqualToValue,
    value: (e) => e.value,
    hasSelectedValue: (e) => {
      let { value: t, multiple: n, itemToStringValue: r } = e;
      return t == null ? !1 : n && Array.isArray(t) ? t.length > 0 : Ie(t, r) !== ``;
    },
    hasNullItemLabel: (e, t) => (t ? Fe(e.items) : !1),
    open: (e) => e.open,
    mounted: (e) => e.mounted,
    forceMount: (e) => e.forceMount,
    transitionStatus: (e) => e.transitionStatus,
    openMethod: (e) => e.openMethod,
    activeIndex: (e) => e.activeIndex,
    selectedIndex: (e) => e.selectedIndex,
    isActive: (e, t) => e.activeIndex === t,
    isSelected: (e, t) => {
      let n = e.isItemEqualToValue,
        r = e.value;
      return e.multiple ? Array.isArray(r) && r.some((e) => Ge(t, e, n)) : Ge(t, r, n);
    },
    isSelectedByFocus: (e, t) => e.selectedIndex === t,
    popupProps: (e) => e.popupProps,
    triggerProps: (e) => e.triggerProps,
    itemRoot: (e) => e.itemRoot,
    triggerElement: (e) => e.triggerElement,
    positionerElement: (e) => e.positionerElement,
    listElement: (e) => e.listElement,
    popupSide: (e) => e.popupSide,
    scrollUpArrowVisible: (e) => e.scrollUpArrowVisible,
    scrollDownArrowVisible: (e) => e.scrollDownArrowVisible,
    hasScrollArrows: (e) => e.hasScrollArrows,
  },
  Y = e(i(), 1);
function X(e) {
  let {
      id: t,
      value: n,
      defaultValue: r = null,
      onValueChange: i,
      open: a,
      defaultOpen: o = !1,
      onOpenChange: s,
      name: c,
      form: u,
      autoComplete: d,
      disabled: m = !1,
      readOnly: g = !1,
      required: _ = !1,
      modal: y = !0,
      actionsRef: S,
      inputRef: k,
      onOpenChangeComplete: A,
      items: j,
      multiple: M = !1,
      itemToStringLabel: N,
      itemToStringValue: F,
      isItemEqualToValue: I = Be,
      highlightItemOnHover: z = !0,
      children: ee,
    } = e,
    { clearErrors: te } = p(),
    {
      setDirty: ie,
      setTouched: ae,
      setFocused: ce,
      validityData: le,
      setFilled: ue,
      name: fe,
      disabled: pe,
      validation: _e,
      validationMode: ye,
    } = O(),
    V = w({ id: t }),
    H = pe || m,
    U = fe ?? c,
    [W, Ce] = de({ controlled: n, default: M ? (r ?? be) : r, name: `Select`, state: `value` }),
    [G, Te] = de({ controlled: a, default: o, name: `Select`, state: `open` }),
    Ee = J.useRef([]),
    De = J.useRef([]),
    K = J.useRef(null),
    ke = J.useRef(null),
    Ae = J.useRef(0),
    Fe = J.useRef(null),
    q = J.useRef([]),
    Ve = J.useRef(!1),
    He = J.useRef(null),
    Ue = J.useRef(null),
    We = J.useRef({ allowSelectedMouseUp: !1, allowUnselectedMouseUp: !1, dragY: 0 }),
    Ge = J.useRef(!1),
    Ke = J.useRef(W),
    { openMethod: Je, triggerProps: Xe } = D(G),
    X = xe(
      () =>
        new P(
          {
            id: V,
            labelId: void 0,
            modal: y,
            multiple: M,
            disabled: H,
            readOnly: g,
            required: _,
            highlightItemOnHover: z,
            itemToStringLabel: N,
            itemToStringValue: F,
            isItemEqualToValue: I,
            value: W,
            open: G,
            mounted: G,
            transitionStatus: void 0,
            items: j,
            forceMount: !1,
            openMethod: null,
            activeIndex: null,
            selectedIndex: null,
            popupProps: we,
            triggerProps: we,
            itemRoot: { props: we, multiple: M, disabled: H, readOnly: g, isItemEqualToValue: I },
            triggerElement: null,
            positionerElement: null,
            listElement: null,
            popupSide: null,
            scrollUpArrowVisible: !1,
            scrollDownArrowVisible: !1,
            hasScrollArrows: !1,
          },
          {
            setValue: me,
            setOpen: me,
            handleScrollArrowVisibility: me,
            onOpenChangeComplete: me,
            listRef: Ee,
            popupRef: K,
            scrollHandlerRef: ke,
            scrollArrowsMountedCountRef: Ae,
            valueRef: Fe,
            valuesRef: q,
            labelsRef: De,
            typingRef: Ve,
            selectionRef: We,
            firstItemTextRef: He,
            selectedItemTextRef: Ue,
            alignItemWithTriggerActiveRef: Ge,
            initialValueRef: Ke,
          },
          Ze,
        ),
    ).current,
    [Qe, $e] = J.useState(!1),
    {
      mounted: et,
      transitionStatus: tt,
      forceUnmount: nt,
    } = he({
      open: G,
      ref: K,
      preventUnmountOnClose: Qe,
      setPreventUnmountOnClose: $e,
      onUnmount() {
        (X.update({
          activeIndex: null,
          openMethod: null,
          scrollUpArrowVisible: !1,
          scrollDownArrowVisible: !1,
        }),
          A?.(!1));
      },
    }),
    rt = X.useState(`activeIndex`),
    it = X.useState(`selectedIndex`),
    at = X.useState(`triggerElement`),
    ot = X.useState(`positionerElement`),
    st = Me(Je),
    ct = Je ?? st,
    lt = J.useMemo(() => (M ? `` : Ie(W, F)), [M, W, F]),
    ut = J.useMemo(() => (M && Array.isArray(W) ? W.map((e) => Ie(e, F)) : Ie(W, F)), [M, W, F]),
    dt = l(at),
    ft = Oe(() => ut);
  ge(dt, V, W, ft, !H, c);
  let pt = M ? Array.isArray(W) && W.length > 0 : W != null && lt !== ``;
  (B(() => {
    ue(pt);
  }, [pt, ue]),
    B(
      function () {
        let e = Re(q.current, W, I, M);
        (e === null && (Ue.current = null), !G && X.set(`selectedIndex`, e));
      },
      [M, G, W, I, X],
    ),
    oe(W, () => {
      (te(U), ie(Pe(W, le.initialValue, I)), _e.change(W));
    }));
  let Z = Oe((e, t) => {
    let n = t,
      r = L(n);
    (s?.(e, n),
      !t.isCanceled &&
        (e || $e(r()),
        Te(e),
        e ||
          (t.reason !== `focus-out` && t.reason !== `outside-press`) ||
          (ae(!0), ce(!1), ye === `onBlur` && _e.commit(W))));
  });
  J.useImperativeHandle(
    S,
    () => ({
      unmount: nt,
      close: () => {
        X.state.open && Z(!1, R(f));
      },
    }),
    [nt, Z, X],
  );
  let Q = Oe((e, t) => {
      (i?.(e, t), !t.isCanceled && Ce(e));
    }),
    mt = Oe((e) => {
      let t = Ye(e.scrollHeight, e.clientHeight),
        n = qe(e.scrollTop, t),
        r = n > 0,
        i = n < t;
      (X.set(`scrollUpArrowVisible`, r), X.set(`scrollDownArrowVisible`, i));
    }),
    ht = je({ open: G, onOpenChange: Z, elements: { reference: at, floating: ot } }),
    gt = Se(ht, { enabled: !H, event: `mousedown` }),
    _t = re(ht),
    vt = C(ht, {
      enabled: !H,
      listRef: Ee,
      activeIndex: rt,
      selectedIndex: it,
      disabledIndices: be,
      onNavigate(e) {
        (e !== null || G) && X.set(`activeIndex`, e);
      },
      focusItemOnHover: z,
    }),
    yt = x(ht, {
      enabled: !H && (G || (!g && !M)),
      listRef: De,
      activeIndex: rt,
      selectedIndex: it,
      disabledIndices: (e) => Ne(Ee.current[e]),
      onMatch(e) {
        G ? X.set(`activeIndex`, e) : Q(q.current[e], R(T));
      },
      onTyping(e) {
        Ve.current = e;
      },
    }),
    bt = J.useMemo(
      () => se(yt.reference, vt.reference, _t.reference, gt.reference, Xe),
      [gt.reference, yt.reference, vt.reference, _t.reference, Xe],
    ),
    xt = J.useMemo(
      () => se(v, yt.floating, vt.floating, _t.floating),
      [yt.floating, vt.floating, _t.floating],
    ),
    St = vt.item ?? we,
    Ct = J.useMemo(
      () => ({ props: St, multiple: M, disabled: H, readOnly: g, isItemEqualToValue: I }),
      [St, M, H, g, I],
    );
  (X.useContextCallback(`setValue`, Q),
    X.useContextCallback(`setOpen`, Z),
    X.useContextCallback(`handleScrollArrowVisibility`, mt),
    X.useContextCallback(`onOpenChangeComplete`, A),
    ze(() => {
      X.update({ popupProps: xt, triggerProps: bt, itemRoot: Ct });
    }),
    X.useSyncedValues({
      id: V,
      modal: y,
      multiple: M,
      disabled: H,
      readOnly: g,
      required: _,
      highlightItemOnHover: z,
      value: W,
      open: G,
      mounted: et,
      transitionStatus: tt,
      popupProps: xt,
      triggerProps: bt,
      itemRoot: Ct,
      items: j,
      itemToStringLabel: N,
      itemToStringValue: F,
      isItemEqualToValue: I,
      openMethod: ct,
    }));
  let wt = ne(k, _e.inputRef),
    Tt = M ? void 0 : U,
    Et = J.useMemo(
      () =>
        !M || !Array.isArray(W) || !U
          ? null
          : W.map((e) => {
              let t = Ie(e, F);
              return (0, Y.jsx)(
                `input`,
                { type: `hidden`, form: u, name: U, value: t, disabled: H },
                t,
              );
            }),
      [M, W, u, U, F, H],
    );
  return (0, Y.jsxs)(b.Provider, {
    value: X,
    children: [
      (0, Y.jsx)(h.Provider, { value: ht, children: ee }),
      (0, Y.jsx)(`input`, {
        ..._e.getValidationProps(H, {
          onFocus() {
            X.state.triggerElement?.focus({ focusVisible: !0 });
          },
          onChange(e) {
            if (e.nativeEvent.defaultPrevented || H || g) return;
            let t = e.currentTarget.value,
              n = R(T, e.nativeEvent);
            function r() {
              if (M) return;
              let e = t.toLowerCase(),
                r = q.current.findIndex(
                  (t) => Ie(t, F).toLowerCase() === e || Le(t, N).toLowerCase() === e,
                );
              r === -1 &&
                (r = q.current.findIndex((t, n) => {
                  let r = De.current[n];
                  return r != null && r.toLowerCase() === e;
                }));
              let i = q.current[r];
              i != null && Q(i, n);
            }
            (X.set(`forceMount`, !0), queueMicrotask(r));
          },
        }),
        id: V && Tt == null ? `${V}-hidden-input` : void 0,
        form: u,
        name: Tt,
        autoComplete: d,
        value: lt,
        disabled: H,
        required: _ && !(M && pt),
        readOnly: g,
        ref: wt,
        style: U ? ve : E,
        tabIndex: -1,
        "aria-hidden": !0,
        suppressHydrationWarning: !0,
      }),
      Et,
    ],
  });
}
var Qe = { value: () => null },
  $e = J.forwardRef(function (e, t) {
    let { className: n, render: r, children: i, placeholder: a, style: o, ...c } = e,
      l = _(),
      u = l.useState(`value`),
      d = l.useState(`items`),
      f = l.useState(`itemToStringLabel`),
      p = l.useState(`hasSelectedValue`),
      m = !p && a != null && i == null,
      h = l.useState(`hasNullItemLabel`, m),
      g = { value: u, placeholder: !p },
      v = null;
    return (
      (v =
        typeof i == `function`
          ? i(u)
          : (i ?? (m && !h ? a : Array.isArray(u) ? He(u, d, f) : q(u, d, f)))),
      s(`span`, e, {
        state: g,
        ref: [t, l.context.valueRef],
        props: [{ children: v }, c],
        stateAttributesMapping: Qe,
      })
    );
  }),
  et = J.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, ...a } = e,
      o = { open: _().useState(`open`) };
    return s(`span`, e, {
      state: o,
      ref: t,
      props: [{ "aria-hidden": !0, children: `▼` }, a],
      stateAttributesMapping: N,
    });
  }),
  tt = J.forwardRef(function (e, t) {
    let n = _(),
      r = n.useState(`mounted`),
      i = n.useState(`forceMount`);
    return r || i ? (0, Y.jsx)(le, { ref: t, ...e }) : null;
  }),
  nt = J.createContext(void 0);
function rt() {
  let e = J.useContext(nt);
  if (!e) throw Error(Te(59));
  return e;
}
function it(e, t) {
  e && Object.assign(e.style, t);
}
var at = { position: `relative`, maxHeight: `100%`, overflowX: `hidden`, overflowY: `auto` },
  ot = { position: `fixed` },
  st = J.forwardRef(function (e, t) {
    let {
        anchor: n,
        className: r,
        render: i,
        positionMethod: a,
        side: o,
        align: s,
        sideOffset: c,
        alignOffset: l,
        collisionBoundary: u = `clipping-ancestors`,
        collisionPadding: d,
        arrowPadding: f,
        sticky: p,
        disableAnchorTracking: m,
        alignItemWithTrigger: h = !0,
        collisionAvoidance: g = pe,
        style: v,
        ...y
      } = e,
      b = _(),
      x = W(),
      S = b.useState(`open`),
      C = b.useState(`mounted`),
      w = b.useState(`modal`),
      E = b.useState(`value`),
      D = b.useState(`openMethod`),
      O = b.useState(`positionerElement`),
      k = b.useState(`triggerElement`),
      A = b.useState(`isItemEqualToValue`),
      j = b.useState(`transitionStatus`),
      M = J.useRef(null),
      N = J.useRef(null),
      [P, F] = J.useState(h),
      I = C && P && D !== `touch`;
    (!C && P !== h && F(h),
      J.useImperativeHandle(b.context.alignItemWithTriggerActiveRef, () => I),
      Ce((I || w) && S, D === `touch`, O, k));
    let L = ye({
        anchor: n,
        floatingRootContext: x,
        positionMethod: a,
        mounted: C,
        side: o,
        sideOffset: c,
        align: s,
        alignOffset: l,
        arrowPadding: f,
        collisionBoundary: u,
        collisionPadding: d,
        sticky: p,
        disableAnchorTracking: m ?? I,
        collisionAvoidance: g,
        keepMounted: !0,
      }),
      z = I ? `none` : L.side,
      ee = I ? ot : L.positionerStyles,
      ne = { open: S, side: z, align: L.align, anchorHidden: L.anchorHidden };
    B(() => {
      b.set(`popupSide`, L.side);
    }, [b, L.side]);
    let re = b.useStateSetter(`positionerElement`),
      ie = te(e, ne, {
        styles: ee,
        transitionStatus: j,
        props: y,
        refs: [t, re],
        hidden: !C,
        inert: !S,
      }),
      oe = J.useRef(0),
      se = Oe((e) => {
        if (b.context.valuesRef.current.length === 0) return;
        let t = oe.current;
        oe.current = e.size;
        let n = R(T);
        if (
          t !== 0 &&
          !b.state.multiple &&
          E !== null &&
          Ue(b.context.valuesRef.current, E, A) === -1
        ) {
          let e = b.context.initialValueRef.current,
            t = e != null && Ue(b.context.valuesRef.current, e, A) !== -1 ? e : null;
          (b.context.setValue(t, n),
            t === null &&
              (b.set(`selectedIndex`, null), (b.context.selectedItemTextRef.current = null)));
        }
        if (t !== 0 && b.state.multiple && Array.isArray(E)) {
          let e = E.filter((e) => Ue(b.context.valuesRef.current, e, A) !== -1);
          e.length !== E.length &&
            (b.context.setValue(e, n),
            e.length === 0 &&
              (b.set(`selectedIndex`, null), (b.context.selectedItemTextRef.current = null)));
        }
        if (S && I) {
          b.update({ scrollUpArrowVisible: !1, scrollDownArrowVisible: !1 });
          let e = { height: `` };
          (it(O, e), it(b.context.popupRef.current, e));
        }
      }),
      ce = J.useMemo(
        () => ({
          ...L,
          side: z,
          alignItemWithTriggerActive: I,
          setControlledAlignItemWithTrigger: F,
          scrollUpArrowRef: M,
          scrollDownArrowRef: N,
        }),
        [L, z, I, F],
      );
    return (0, Y.jsx)(ae, {
      elementsRef: b.context.listRef,
      labelsRef: b.context.labelsRef,
      onMapChange: se,
      children: (0, Y.jsxs)(nt.Provider, {
        value: ce,
        children: [C && w && (0, Y.jsx)(G, { inert: ue(!S), cutout: k }), ie],
      }),
    });
  }),
  ct = `--transform-origin`,
  lt = { ...d, ...I },
  ut = J.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, finalFocus: a, ...o } = e,
      c = _(),
      l = c.useState(`multiple`),
      u = c.useState(`readOnly`),
      d = c.useState(`highlightItemOnHover`),
      f = W(),
      {
        side: p,
        align: m,
        alignItemWithTriggerActive: h,
        isPositioned: v,
        setControlledAlignItemWithTrigger: y,
      } = rt(),
      b = _e(!0) != null,
      x = fe(),
      { nonce: C, disableStyleElements: w } = Xe(),
      T = c.useState(`id`),
      E = c.useState(`open`),
      D = c.useState(`openMethod`),
      O = c.useState(`mounted`),
      k = c.useState(`popupProps`),
      j = c.useState(`transitionStatus`),
      M = c.useState(`triggerElement`),
      N = c.useState(`positionerElement`),
      P = c.useState(`listElement`),
      F = J.useRef(!1),
      I = J.useRef(!1),
      L = J.useRef({}),
      z = U(),
      te = Oe((e) => {
        if (!N || !c.context.popupRef.current || !I.current) return;
        let t = N.style.top === `0px`,
          n = N.style.bottom === `0px`;
        if (F.current || !h || (!t && !n)) {
          c.context.handleScrollArrowVisibility(e);
          return;
        }
        let r = pt(N),
          i = Z(N.getBoundingClientRect().height, `y`, r),
          a = De(N),
          o = H(N),
          s = o.getComputedStyle(N),
          l = parseFloat(s.marginTop),
          u = parseFloat(s.marginBottom),
          d = dt(o.getComputedStyle(c.context.popupRef.current)),
          f = Math.min(a.documentElement.clientHeight - l - u, d),
          p = e.scrollTop,
          m = ft(e),
          g = null,
          _ = (e) => {
            N.style.height = `${e}px`;
          },
          v = t ? m - p : p,
          y = Math.min(i + v, f);
        if (v <= 1) {
          let n = Ke(v, 0, f - i);
          (n > 0 && _(i + n),
            (e.scrollTop = t ? m : 0),
            f - (i + n) <= 1 && (F.current = !0),
            c.context.handleScrollArrowVisibility(e));
          return;
        }
        f - y > 1 ? (g = t ? 1 / 0 : 0) : n && p < m && (g = p - (v - (i + v - f)));
        let b = Math.ceil(y);
        if ((b !== 0 && _(b), g != null)) {
          let t = Ke(g, 0, ft(e));
          Math.abs(e.scrollTop - t) > 1 && (e.scrollTop = t);
        }
        (b >= f - 1 && (F.current = !0), c.context.handleScrollArrowVisibility(e));
      });
    (J.useImperativeHandle(c.context.scrollHandlerRef, () => te, [te]),
      g({
        open: E,
        ref: c.context.popupRef,
        onComplete() {
          E && c.context.onOpenChangeComplete(!0);
        },
      }));
    let ne = { open: E, transitionStatus: j, side: p, align: m };
    (B(() => {
      N &&
        c.context.popupRef.current &&
        !Object.keys(L.current).length &&
        (L.current = {
          top: N.style.top || `0`,
          left: N.style.left || `0`,
          right: N.style.right,
          height: N.style.height,
          bottom: N.style.bottom,
          minHeight: N.style.minHeight,
          maxHeight: N.style.maxHeight,
          marginTop: N.style.marginTop,
          marginBottom: N.style.marginBottom,
        });
    }, [c, N]),
      B(() => {
        E || h || ((I.current = !1), (F.current = !1), it(N, L.current));
      }, [E, h, N]),
      B(() => {
        let e = c.context.popupRef.current;
        if (!E || !M || !N || !e || (h && !v) || c.state.transitionStatus === `ending`) return;
        if (((I.current = !0), e.style.removeProperty(ct), !h)) {
          z.request(() => c.context.handleScrollArrowVisibility(P || e));
          return;
        }
        let t = ht(e);
        try {
          let t = c.context.selectedItemTextRef.current;
          t?.isConnected ||
            (t =
              !c.select(`hasSelectedValue`) && c.context.firstItemTextRef.current?.isConnected
                ? c.context.firstItemTextRef.current
                : null);
          let n = c.context.valueRef.current,
            r = H(N),
            i = r.getComputedStyle(N),
            a = r.getComputedStyle(e),
            o = De(M),
            s = pt(M),
            l = Q(M.getBoundingClientRect(), s),
            u = Q(N.getBoundingClientRect(), s),
            f = l.height,
            p = P || e,
            m = p.scrollHeight,
            h = parseFloat(a.borderBottomWidth),
            g = parseFloat(i.marginTop) || 10,
            _ = parseFloat(i.marginBottom) || 10,
            v = parseFloat(i.minHeight) || 100,
            b = dt(a),
            S = o.documentElement.clientHeight - g - _,
            C = o.documentElement.clientWidth,
            w = S - l.bottom + f,
            T,
            E = x === `rtl` ? l.right - u.width : l.left,
            D = 0;
          if (t && n) {
            let e = Q(n.getBoundingClientRect(), s);
            ((T = Q(t.getBoundingClientRect(), s)),
              (E = u.left + (x === `rtl` ? e.right - T.right : e.left - T.left)));
            let r = e.top - l.top + e.height / 2;
            D = T.top - u.top + T.height / 2 - r;
          }
          let O = w + D + _ + h,
            k = Math.min(S, O),
            A = S - g - _,
            j = O - k,
            I = C - 5;
          ((N.style.left = `${Ke(E, 5, I - u.width)}px`),
            (N.style.height = `${k}px`),
            (N.style.maxHeight = `none`),
            (N.style.marginTop = `${g}px`),
            (N.style.marginBottom = `${_}px`),
            (e.style.height = `100%`));
          let R = ft(p),
            z = j >= R - 1;
          z && (k = Math.min(S, u.height) - (j - R));
          let ee = l.top < 20 || l.bottom > S - 20 || Math.ceil(k) + 1 < Math.min(m, v),
            te = (r.visualViewport?.scale ?? 1) !== 1 && V;
          if (ee || te) {
            (it(N, L.current), y(!1));
            return;
          }
          let ne = Math.max(v, k);
          if (z) {
            let e = Math.max(0, S - O);
            ((N.style.top = u.height >= A ? `0` : `${e}px`),
              (N.style.height = `${k}px`),
              (p.scrollTop = ft(p)));
          } else ((N.style.bottom = `0`), (p.scrollTop = j));
          if (T) {
            let t = u.top,
              n = u.height,
              r = T.top + T.height / 2,
              i = Ke(n > 0 ? ((r - t) / n) * 100 : 50, 0, 100);
            e.style.setProperty(ct, `50% ${i}%`);
          }
          ((ne === S || k >= b) && (F.current = !0),
            c.context.handleScrollArrowVisibility(p),
            d &&
              c.state.selectedIndex === null &&
              c.state.activeIndex === null &&
              c.context.listRef.current[0] != null &&
              c.set(`activeIndex`, 0));
        } finally {
          t();
        }
      }, [c, E, N, M, h, y, z, P, d, x, v]),
      J.useEffect(() => {
        if (!h || !N || !E) return;
        let e = H(N);
        function t(e) {
          c.context.setOpen(!1, R(Ae, e));
        }
        return S(e, `resize`, t);
      }, [c, h, N, E]));
    let re = {
        ...(P
          ? { role: `presentation` }
          : {
              role: `listbox`,
              "aria-multiselectable": l || void 0,
              "aria-readonly": u || void 0,
              id: `${T}-list`,
            }),
        onKeyDown(e) {
          b && A.has(e.key) && e.stopPropagation();
        },
        onScroll(e) {
          P || te(e.currentTarget);
        },
        ...(h && { style: P ? { height: `100%` } : at }),
        className: !P && h ? Je.className : void 0,
      },
      ie = s(`div`, e, {
        ref: [t, c.context.popupRef],
        state: ne,
        stateAttributesMapping: lt,
        props: [k, re, ee(j), o],
      });
    return (0, Y.jsxs)(J.Fragment, {
      children: [
        !w && Je.getElement(C),
        (0, Y.jsx)(Ee, {
          context: f,
          modal: !1,
          disabled: !O,
          openInteractionType: D,
          returnFocus: a,
          restoreFocus: !0,
          children: ie,
        }),
      ],
    });
  });
function dt(e) {
  let t = e.maxHeight;
  return (t.endsWith(`px`) && parseFloat(t)) || 1 / 0;
}
function ft(e) {
  return Ye(e.scrollHeight, e.clientHeight);
}
function pt(e) {
  return c.getScale(e);
}
function Z(e, t, n) {
  return e / n[t];
}
function Q(e, t) {
  return j({
    x: Z(e.x, `x`, t),
    y: Z(e.y, `y`, t),
    width: Z(e.width, `x`, t),
    height: Z(e.height, `y`, t),
  });
}
var mt = [
  [`transform`, `none`],
  [`scale`, `1`],
  [`translate`, `0 0`],
];
function ht(e) {
  let { style: t } = e,
    n = {};
  for (let [e, r] of mt) ((n[e] = t.getPropertyValue(e)), t.setProperty(e, r, `important`));
  return () => {
    for (let [e] of mt) {
      let r = n[e];
      r ? t.setProperty(e, r) : t.removeProperty(e);
    }
  };
}
var gt = J.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, ...a } = e,
      o = _(),
      c = o.useState(`multiple`),
      l = o.useState(`readOnly`),
      { alignItemWithTriggerActive: u } = rt(),
      d = o.useState(`hasScrollArrows`),
      f = o.useState(`openMethod`),
      p = {
        id: `${o.useState(`id`)}-list`,
        role: `listbox`,
        "aria-multiselectable": c || void 0,
        "aria-readonly": l || void 0,
        onScroll(e) {
          o.context.scrollHandlerRef.current?.(e.currentTarget);
        },
        ...(u && { style: at }),
        className: d && f !== `touch` ? Je.className : void 0,
      },
      m = o.useStateSetter(`listElement`);
    return s(`div`, e, { ref: [t, m], props: [p, a] });
  }),
  _t = J.createContext(void 0);
function vt() {
  let e = J.useContext(_t);
  if (!e) throw Error(Te(57));
  return e;
}
var yt = J.memo(
    J.forwardRef(function (e, t) {
      let {
          render: n,
          className: r,
          style: i,
          value: a = null,
          label: o,
          disabled: c = !1,
          nativeButton: l = !1,
          ...d
        } = e,
        f = J.useRef(null),
        p = ce({ guess: !0, label: o, textRef: f }),
        m = _(),
        {
          props: h,
          multiple: g,
          disabled: v,
          readOnly: y,
          isItemEqualToValue: b,
        } = m.useState(`itemRoot`),
        x = v || c,
        S = m.useState(`isActive`, p.index),
        C = m.useState(`open`),
        w = m.useState(`isSelected`, a),
        T = m.useState(`isSelectedByFocus`, p.index),
        E = p.index,
        D = J.useRef(null);
      (B(() => {
        let e = m.context.valuesRef.current;
        return (
          (e[E] = a),
          () => {
            delete e[E];
          }
        );
      }, [E, a, m]),
        B(() => {
          let e = m.state.value,
            t = m.state.selectedIndex,
            n = t,
            r;
          (g && Array.isArray(e)
            ? ((n = We(E, a, m.context.valuesRef.current, e, b, t)),
              (r = n === E),
              E === t && !r && (m.context.selectedItemTextRef.current = null))
            : ((r = e !== void 0 && Ge(a, e, b)), r && (n = E)),
            m.set(`selectedIndex`, n),
            r && f.current && (m.context.selectedItemTextRef.current = f.current));
        }, [E, g, b, m, a]));
      let O = J.useRef(`mouse`),
        A = J.useRef(!1),
        { getButtonProps: j, buttonRef: M } = ie({
          disabled: x,
          focusableWhenDisabled: !0,
          native: l,
          composite: !0,
        }),
        N = { disabled: x, selected: w, highlighted: S };
      function P(e) {
        if (v || y) return;
        let t = m.state.value;
        if (g) {
          let n = Array.isArray(t) ? t : [],
            r = w ? Ve(n, a, b) : [...n, a];
          m.context.setValue(r, R(u, e));
        } else (m.context.setValue(a, R(u, e)), m.context.setOpen(!1, R(u, e)));
      }
      function F() {
        m.context.selectionRef.current.dragY = 0;
      }
      let I = {
          role: `option`,
          "aria-selected": w,
          tabIndex: C && S ? 0 : -1,
          onKeyDown(e) {
            (m.set(`activeIndex`, E),
              e.key === ` ` && m.context.typingRef.current && e.preventDefault());
          },
          onClick(e) {
            let t = O.current !== `touch`,
              n = e.nativeEvent.pointerType,
              r = t && k(e.nativeEvent) && (n !== void 0 || S),
              i = t && !r && !A.current;
            ((A.current = !1), !(x || i) && P(e.nativeEvent));
          },
          onPointerEnter(e) {
            O.current = e.pointerType;
          },
          onPointerMove(e) {
            if (e.pointerType === `mouse` && e.buttons === 1) {
              let t = m.context.selectionRef.current;
              ((t.dragY += e.movementY), t.dragY ** 2 >= 64 && (t.allowUnselectedMouseUp = !0));
            }
          },
          onPointerDown(e) {
            ((O.current = e.pointerType), (A.current = !0), F());
          },
          onMouseUp() {
            if ((F(), x || O.current === `touch` || A.current)) return;
            let e = !m.context.selectionRef.current.allowSelectedMouseUp && w,
              t = !m.context.selectionRef.current.allowUnselectedMouseUp && !w;
            e || t || ((A.current = !0), D.current?.click(), (A.current = !1));
          },
        },
        L = s(`div`, e, { ref: [M, t, p.ref, D], state: N, props: [h, I, d, j] }),
        z = J.useMemo(
          () => ({ selected: w, index: E, textRef: f, selectedByFocus: T }),
          [w, E, f, T],
        );
      return (0, Y.jsx)(_t.Provider, { value: z, children: L });
    }),
  ),
  bt = J.memo(
    J.forwardRef(function (e, t) {
      let { index: n, textRef: r, selectedByFocus: i } = vt(),
        a = _(),
        { render: o, className: c, style: l, ...u } = e,
        d = J.useCallback(
          (e) => {
            e &&
              (n === 0 && (a.context.firstItemTextRef.current = e),
              i && (a.context.selectedItemTextRef.current = e));
          },
          [a, n, i],
        );
      return s(`div`, e, { ref: [d, t, r], props: u });
    }),
  ),
  xt = J.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, direction: a, keepMounted: o, ...c } = e,
      l = a === `up`,
      u = _(),
      { side: d, scrollDownArrowRef: f, scrollUpArrowRef: p } = rt(),
      h = l ? `scrollUpArrowVisible` : `scrollDownArrowVisible`,
      v = u.useState(h),
      y = u.useState(`openMethod`),
      b = v && y !== `touch`,
      x = F(),
      S = l ? p : f,
      { mounted: C, transitionStatus: w, setMounted: T } = m(b);
    (B(
      () => (
        (u.context.scrollArrowsMountedCountRef.current += 1),
        u.set(`hasScrollArrows`, !0),
        () => {
          ((u.context.scrollArrowsMountedCountRef.current = Math.max(
            0,
            u.context.scrollArrowsMountedCountRef.current - 1,
          )),
            u.context.scrollArrowsMountedCountRef.current === 0 && u.set(`hasScrollArrows`, !1));
        }
      ),
      [u],
    ),
      g({
        open: b,
        ref: S,
        onComplete() {
          b || T(!1);
        },
      }));
    let E = s(`div`, e, {
      ref: [t, S],
      state: { direction: a, visible: b, side: d, transitionStatus: w },
      props: [
        {
          "aria-hidden": !0,
          children: l ? `▲` : `▼`,
          style: { position: `absolute` },
          onMouseMove(e) {
            if ((e.movementX === 0 && e.movementY === 0) || x.isStarted()) return;
            u.set(`activeIndex`, null);
            function t() {
              let e = u.state.listElement ?? u.context.popupRef.current;
              if (!e) return;
              (u.set(`activeIndex`, null), u.context.handleScrollArrowVisibility(e));
              let n = Ye(e.scrollHeight, e.clientHeight),
                r = qe(e.scrollTop, n),
                i = r === (l ? 0 : n),
                a = u.context.listRef.current;
              if ((r !== e.scrollTop && (e.scrollTop = r), i)) x.clear();
              else {
                if (a.length > 0) {
                  let t = S.current?.offsetHeight || 0;
                  e.scrollTop = St(a, l, r, e.clientHeight, t, n);
                }
                x.start(40, t);
              }
            }
            x.start(40, t);
          },
          onMouseLeave() {
            x.clear();
          },
        },
        c,
      ],
      stateAttributesMapping: I,
    });
    return C || o ? E : null;
  });
function St(e, t, n, r, i, a) {
  if (t) {
    let t = 0,
      r = n + i - 1;
    for (let n = 0; n < e.length; n += 1) {
      let i = e[n];
      if (i && i.offsetTop >= r) {
        t = n;
        break;
      }
    }
    let o = Math.max(0, t - 1),
      s = e[o];
    return o < t && s ? qe(s.offsetTop - i, a) : 0;
  }
  let o = e.length - 1,
    s = n + r - i + 1;
  for (let t = 0; t < e.length; t += 1) {
    let n = e[t];
    if (n && n.offsetTop + n.offsetHeight > s) {
      o = Math.max(0, t - 1);
      break;
    }
  }
  let c = Math.min(e.length - 1, o + 1),
    l = e[c];
  return c > o && l ? qe(l.offsetTop + l.offsetHeight - r + i, a) : a;
}
var Ct = J.forwardRef(function (e, t) {
    return (0, Y.jsx)(xt, { ...e, ref: t, direction: `down` });
  }),
  wt = J.forwardRef(function (e, t) {
    return (0, Y.jsx)(xt, { ...e, ref: t, direction: `up` });
  }),
  Tt = J.createContext(void 0);
function Et() {
  let e = J.useContext(Tt);
  if (e === void 0) throw Error(Te(56));
  return e;
}
var Dt = J.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, ...a } = e,
      [o, c] = J.useState(),
      l = J.useMemo(() => ({ labelId: o, setLabelId: c }), [o, c]),
      u = s(`div`, e, { ref: t, props: [{ role: `group`, "aria-labelledby": o }, a] });
    return (0, Y.jsx)(Tt.Provider, { value: l, children: u });
  }),
  Ot = J.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, id: a, ...o } = e,
      { setLabelId: c } = Et(),
      l = z(a);
    return (
      B(
        () => (
          c(l),
          () => {
            c((e) => (e === l ? void 0 : e));
          }
        ),
        [l, c],
      ),
      s(`div`, e, { ref: t, props: [{ id: l, "aria-hidden": !0 }, o] })
    );
  }),
  $ = r(),
  kt = X,
  At = ke(
    `relative inline-flex cursor-pointer select-none items-center justify-between gap-2 border rounded-lg text-left text-base outline-none transition-[color,box-shadow,background-color] data-disabled:pointer-events-none data-disabled:opacity-64 sm:text-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4`,
    {
      defaultVariants: { size: `default`, variant: `default` },
      variants: {
        variant: {
          default: `w-full min-w-36 border-input bg-background not-dark:bg-clip-padding text-foreground shadow-xs/5 ring-ring/24 before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] not-data-disabled:not-focus-visible:not-aria-invalid:not-data-pressed:before:shadow-[0_1px_--theme(--color-black/4%)] pointer-coarse:after:absolute pointer-coarse:after:size-full pointer-coarse:after:min-h-11 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-inset aria-invalid:border-destructive/36 focus-visible:aria-invalid:border-destructive/64 focus-visible:aria-invalid:ring-destructive/16 dark:bg-input/32 dark:aria-invalid:ring-destructive/24 dark:not-data-disabled:not-focus-visible:not-aria-invalid:not-data-pressed:before:shadow-[0_-1px_--theme(--color-white/6%)] [&_svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='text-'])]:text-icon-muted [[data-disabled],:focus-visible,[aria-invalid],[data-pressed]]:shadow-none`,
          ghost: `border-transparent text-secondary-label focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring data-pressed:bg-accent [:hover,[data-pressed]]:bg-accent [:hover,[data-pressed]]:text-foreground`,
        },
        size: {
          compact: `h-7 gap-1 rounded-md px-[calc(--spacing(2)-1px)] text-xs before:rounded-[calc(var(--radius-md)-1px)] [&_svg:not([class*='size-'])]:size-3.5`,
          default: `min-h-9 px-[calc(--spacing(3)-1px)] sm:min-h-8`,
          lg: `min-h-10 px-[calc(--spacing(3)-1px)] sm:min-h-9`,
          sm: `min-h-8 gap-1.5 px-[calc(--spacing(2.5)-1px)] sm:min-h-7`,
          xs: `h-7 gap-1 rounded-md px-[calc(--spacing(2)-1px)] text-sm before:rounded-[calc(var(--radius-md)-1px)] sm:h-6 sm:text-xs [&_svg:not([class*='size-'])]:size-4 sm:[&_svg:not([class*='size-'])]:size-3.5`,
        },
      },
    },
  );
function jt(e) {
  let t = (0, $.c)(20),
    n,
    r,
    i,
    o,
    s,
    c;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (o = t[4]), (s = t[5]), (c = t[6]))
    : (({ className: r, size: s, variant: c, children: n, icon: i, ...o } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = o),
      (t[5] = s),
      (t[6] = c));
  let l = s === void 0 ? `default` : s,
    u = c === void 0 ? `default` : c,
    d;
  t[7] !== r || t[8] !== l || t[9] !== u
    ? ((d = K(At({ size: l, variant: u }), r)), (t[7] = r), (t[8] = l), (t[9] = u), (t[10] = d))
    : (d = t[10]);
  let f;
  t[11] === i
    ? (f = t[12])
    : ((f = i ?? (0, Y.jsx)(a, { className: `-me-1 size-3.5 opacity-70` })),
      (t[11] = i),
      (t[12] = f));
  let p;
  t[13] === f
    ? (p = t[14])
    : ((p = (0, Y.jsx)(et, { "data-slot": `select-icon`, children: f })), (t[13] = f), (t[14] = p));
  let m;
  return (
    t[15] !== n || t[16] !== o || t[17] !== d || t[18] !== p
      ? ((m = (0, Y.jsxs)(M, {
          className: d,
          "data-slot": `select-trigger`,
          ...o,
          children: [n, p],
        })),
        (t[15] = n),
        (t[16] = o),
        (t[17] = d),
        (t[18] = p),
        (t[19] = m))
      : (m = t[19]),
    m
  );
}
function Mt(e) {
  let t = (0, $.c)(18),
    n,
    r,
    i,
    o,
    s;
  if (t[0] !== e) {
    let { className: a, size: c, children: l, render: u, ...d } = e;
    ((n = l), (r = u));
    let f = {
      className: K(At({ size: c === void 0 ? `default` : c }), a),
      "data-slot": `select-trigger`,
      type: r ? void 0 : `button`,
    };
    ((s = y),
      (o = `button`),
      (i = se(f, d)),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = o),
      (t[5] = s));
  } else ((n = t[1]), (r = t[2]), (i = t[3]), (o = t[4]), (s = t[5]));
  let c;
  t[6] === n
    ? (c = t[7])
    : ((c = (0, Y.jsx)(`span`, { className: `min-w-0 flex-1 truncate text-left`, children: n })),
      (t[6] = n),
      (t[7] = c));
  let l;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Y.jsx)(a, { "aria-hidden": !0, className: `-me-1 size-3.5 shrink-0 opacity-70` })),
      (t[8] = l))
    : (l = t[8]);
  let u;
  t[9] === c
    ? (u = t[10])
    : ((u = (0, Y.jsxs)(Y.Fragment, { children: [c, l] })), (t[9] = c), (t[10] = u));
  let d;
  t[11] !== i || t[12] !== u
    ? ((d = { ...i, children: u }), (t[11] = i), (t[12] = u), (t[13] = d))
    : (d = t[13]);
  let f;
  return (
    t[14] !== r || t[15] !== o || t[16] !== d
      ? ((f = { defaultTagName: o, props: d, render: r }),
        (t[14] = r),
        (t[15] = o),
        (t[16] = d),
        (t[17] = f))
      : (f = t[17]),
    s(f)
  );
}
function Nt(e) {
  let t = (0, $.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = K(`flex-1 truncate data-placeholder:text-placeholder`, n)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, Y.jsx)($e, { className: i, "data-slot": `select-value`, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function Pt(e) {
  let n = (0, $.c)(35),
    r,
    i,
    s,
    c,
    l,
    u,
    d,
    f,
    p,
    m;
  n[0] === e
    ? ((r = n[1]),
      (i = n[2]),
      (s = n[3]),
      (c = n[4]),
      (l = n[5]),
      (u = n[6]),
      (d = n[7]),
      (f = n[8]),
      (p = n[9]),
      (m = n[10]))
    : (({
        className: s,
        children: i,
        side: l,
        sideOffset: u,
        align: d,
        alignOffset: f,
        alignItemWithTrigger: p,
        matchTriggerWidth: m,
        anchor: r,
        ...c
      } = e),
      (n[0] = e),
      (n[1] = r),
      (n[2] = i),
      (n[3] = s),
      (n[4] = c),
      (n[5] = l),
      (n[6] = u),
      (n[7] = d),
      (n[8] = f),
      (n[9] = p),
      (n[10] = m));
  let h = l === void 0 ? `bottom` : l,
    g = u === void 0 ? 4 : u,
    _ = d === void 0 ? `start` : d,
    v = f === void 0 ? 0 : f,
    y = p === void 0 || p,
    b = m === void 0 || m,
    x;
  n[11] === Symbol.for(`react.memo_cache_sentinel`) ? ((x = t()), (n[11] = x)) : (x = n[11]);
  let S;
  n[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, Y.jsx)(wt, {
        className: `top-0 z-50 flex h-6 w-full cursor-default items-center justify-center before:pointer-events-none before:absolute before:inset-x-px before:top-px before:h-[200%] before:rounded-t-[calc(var(--radius-lg)-1px)] before:bg-linear-to-b before:from-50% before:from-popover`,
        "data-slot": `select-scroll-up-arrow`,
        children: (0, Y.jsx)(o, { className: `relative size-4.5 sm:size-4` }),
      })),
      (n[12] = S))
    : (S = n[12]);
  let C = b && `min-w-(--anchor-width)`,
    w;
  n[13] === C
    ? (w = n[14])
    : ((w = K(
        `dropdown-glass relative h-full rounded-lg shadow-[0_16px_40px_-18px_rgb(0_0_0/55%)] dark:shadow-[0_18px_44px_-18px_rgb(0_0_0/80%)]`,
        C,
      )),
      (n[13] = C),
      (n[14] = w));
  let T;
  n[15] === s
    ? (T = n[16])
    : ((T = K(`max-h-(--available-height) overflow-y-auto p-1`, s)), (n[15] = s), (n[16] = T));
  let E;
  n[17] !== i || n[18] !== T
    ? ((E = (0, Y.jsx)(gt, { className: T, "data-slot": `select-list`, children: i })),
      (n[17] = i),
      (n[18] = T),
      (n[19] = E))
    : (E = n[19]);
  let D;
  n[20] !== w || n[21] !== E
    ? ((D = (0, Y.jsx)(`div`, { className: w, children: E })),
      (n[20] = w),
      (n[21] = E),
      (n[22] = D))
    : (D = n[22]);
  let O;
  n[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, Y.jsx)(Ct, {
        className: `bottom-0 z-50 flex h-6 w-full cursor-default items-center justify-center before:pointer-events-none before:absolute before:inset-x-px before:bottom-px before:h-[200%] before:rounded-b-[calc(var(--radius-lg)-1px)] before:bg-linear-to-t before:from-50% before:from-popover`,
        "data-slot": `select-scroll-down-arrow`,
        children: (0, Y.jsx)(a, { className: `relative size-4.5 sm:size-4` }),
      })),
      (n[23] = O))
    : (O = n[23]);
  let k;
  n[24] !== c || n[25] !== D
    ? ((k = (0, Y.jsxs)(ut, {
        className: `origin-(--transform-origin) rounded-lg text-foreground outline-none [-webkit-app-region:no-drag]`,
        "data-slot": `select-popup`,
        ...c,
        children: [S, D, O],
      })),
      (n[24] = c),
      (n[25] = D),
      (n[26] = k))
    : (k = n[26]);
  let A;
  return (
    n[27] !== _ ||
    n[28] !== y ||
    n[29] !== v ||
    n[30] !== r ||
    n[31] !== h ||
    n[32] !== g ||
    n[33] !== k
      ? ((A = (0, Y.jsx)(tt, {
          container: x,
          children: (0, Y.jsx)(st, {
            align: _,
            alignItemWithTrigger: y,
            alignOffset: v,
            anchor: r,
            className: `z-[130] select-none`,
            "data-slot": `select-positioner`,
            side: h,
            sideOffset: g,
            children: k,
          }),
        })),
        (n[27] = _),
        (n[28] = y),
        (n[29] = v),
        (n[30] = r),
        (n[31] = h),
        (n[32] = g),
        (n[33] = k),
        (n[34] = A))
      : (A = n[34]),
    A
  );
}
function Ft(e) {
  let t = (0, $.c)(13),
    n,
    r,
    i,
    a;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]))
    : (({ className: r, children: n, hideIndicator: a, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a));
  let o;
  t[5] === r
    ? (o = t[6])
    : ((o = K(
        `flex min-h-8 in-data-[side=none]:min-w-[calc(var(--anchor-width)+1.25rem)] cursor-pointer items-center rounded-sm px-2 py-1 text-base outline-none data-selected:bg-foreground/[0.08] data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-64 sm:min-h-7 sm:text-sm [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0`,
        r,
      )),
      (t[5] = r),
      (t[6] = o));
  let s;
  t[7] === n
    ? (s = t[8])
    : ((s = (0, Y.jsx)(bt, {
        className: `min-w-0 flex-1 [&_svg:not([class*='text-'])]:text-muted-foreground`,
        "data-slot": `select-item-text`,
        children: n,
      })),
      (t[7] = n),
      (t[8] = s));
  let c;
  return (
    t[9] !== i || t[10] !== o || t[11] !== s
      ? ((c = (0, Y.jsx)(yt, { className: o, "data-slot": `select-item`, ...i, children: s })),
        (t[9] = i),
        (t[10] = o),
        (t[11] = s),
        (t[12] = c))
      : (c = t[12]),
    c
  );
}
function It(e) {
  let t = (0, $.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, Y.jsx)(Dt, { "data-slot": `select-group`, ...e })), (t[0] = e), (t[1] = n)),
    n
  );
}
function Lt(e) {
  let t = (0, $.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, Y.jsx)(Ot, {
          className: `px-2 py-1.5 font-medium text-muted-foreground text-xs`,
          "data-slot": `select-group-label`,
          ...e,
        })),
        (t[0] = e),
        (t[1] = n)),
    n
  );
}
export { Ft as a, Nt as c, Lt as i, Mt as n, Pt as o, It as r, jt as s, kt as t };
