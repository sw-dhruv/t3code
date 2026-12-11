import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { a as t } from "./documentRoot-C5TBBqEL.js";
import { t as n } from "./react-BP46yLMB.js";
import { n as r, t as i } from "./jsx-runtime-BQExFN_X.js";
import {
  $a as a,
  $i as o,
  $s as s,
  Bo as c,
  Cs as l,
  Do as u,
  Eo as d,
  Fa as f,
  Ga as p,
  Ha as m,
  Hi as h,
  Ho as g,
  Hs as _,
  Is as v,
  Ji as y,
  Ka as b,
  La as x,
  Pa as S,
  Qa as C,
  Ra as w,
  Sa as T,
  Ua as E,
  Uo as D,
  Us as O,
  Va as k,
  Vs as A,
  Xa as j,
  Ya as M,
  Yo as N,
  Za as P,
  Zo as F,
  _a as I,
  _o as L,
  aa as R,
  ao as z,
  as as B,
  co as V,
  da as H,
  ds as U,
  eo as W,
  fa as G,
  fo as K,
  ga as q,
  ha as ee,
  hs as te,
  ic as ne,
  ja as re,
  ka as ie,
  la as ae,
  lo as oe,
  ls as J,
  ma as se,
  mo as ce,
  no as le,
  oa as ue,
  oo as de,
  pa as fe,
  ps as pe,
  qa as me,
  qo as he,
  ra as ge,
  rc as _e,
  ro as ve,
  sa as ye,
  sc as Y,
  so as be,
  ss as xe,
  t as Se,
  to as Ce,
  ua as we,
  uo as Te,
  us as X,
  wo as Ee,
  ys as De,
  za as Oe,
} from "./utils-1Y4QGQo8.js";
import { t as ke } from "./react-dom-BEKrT875.js";
import { t as Ae } from "./usePreviousValue-w8Zb6t_k.js";
var Z = e(n(), 1),
  je = e(ke(), 1),
  Q = e(i(), 1),
  Me = class {
    attachedStores = [];
    attachedStoreValue = null;
    storeListeners = new Set();
    constructor(e, t, n = !0) {
      ((this.fallbackStore = e), (this.componentName = t), (this.throwOnMissingTrigger = n));
    }
    get attachedStore() {
      return this.attachedStoreValue;
    }
    get store() {
      return this.attachedStoreValue ?? this.fallbackStore;
    }
    get serverStore() {
      return this.fallbackStore;
    }
    subscribeStore(e) {
      return (
        this.storeListeners.add(e),
        () => {
          this.storeListeners.delete(e);
        }
      );
    }
    attachStore(e) {
      return (
        this.attachedStores.push(e),
        this.setActiveStore(e),
        () => {
          let t = this.attachedStores.lastIndexOf(e);
          (t !== -1 && this.attachedStores.splice(t, 1),
            this.setActiveStore(this.attachedStores[this.attachedStores.length - 1] ?? null));
        }
      );
    }
    setActiveStore(e) {
      this.attachedStoreValue !== e &&
        ((this.attachedStoreValue = e),
        this.storeListeners.forEach((e) => {
          e();
        }));
    }
    openByTrigger(e) {
      let t = this.attachedStore;
      if (t === null) return;
      let n;
      if (e) {
        for (let t = this.attachedStores.length - 1; t >= 0 && !n; --t)
          n = this.attachedStores[t].context.triggerElements.getById(e);
        n ??= this.fallbackStore.context.triggerElements.getById(e);
      }
      if (e && !n && this.throwOnMissingTrigger)
        throw Error(Y(99, this.componentName, e, this.componentName));
      t.setOpen(!0, N(l, void 0, n));
    }
    closePopup() {
      let e = this.attachedStore;
      e !== null && e.setOpen(!1, N(l));
    }
  },
  Ne = class extends k {
    setState(e) {}
    update(e) {}
    set(e, t) {}
    notifyAll() {}
  };
function Pe(e) {
  let t = U(e),
    n = parseFloat(t.width) || 0,
    r = parseFloat(t.height) || 0,
    i = te(e),
    a = i ? e.offsetWidth : n,
    o = i ? e.offsetHeight : r;
  return ((d(n) !== a || d(r) !== o) && ((n = a), (r = o)), { width: n, height: r });
}
var Fe = `--popup-width`,
  Ie = `--popup-height`;
function Le(e) {
  let {
      popupElement: t,
      positionerElement: n,
      content: r,
      mounted: i,
      onMeasureLayout: a,
      onMeasureLayoutComplete: o,
      side: s,
      direction: c,
    } = e,
    l = D(t, !0),
    u = he(),
    d = Z.useRef(null),
    f = X(a),
    p = X(o),
    m = Z.useMemo(() => Re(s, c), [s, c]);
  J(() => {
    if (!i) {
      d.current = null;
      return;
    }
    if (!t || !n) return;
    let e = Be(t, m);
    Ve(t, `auto`);
    let r = ze(t, `position`, `static`),
      a = ze(t, `transform`, `none`),
      o = ze(t, `scale`, `1`),
      s = Be(n, { [H]: `max-content`, [we]: `max-content` });
    function c() {
      (r(), a(), s(), o());
    }
    if ((f?.(), d.current === null)) {
      He(n, `max-content`);
      let r = Pe(t);
      return ((d.current = r), He(n, r), c(), p?.(null, r), e);
    }
    He(n, `max-content`);
    let h = d.current,
      g = Pe(t);
    ((d.current = g), Ve(t, h), c(), p?.(h, g), He(n, g));
    let _ = new AbortController();
    return (
      u.request(() => {
        (Ve(t, g),
          l(() => {
            (t.style.setProperty(Fe, `auto`), t.style.setProperty(Ie, `auto`));
          }, _.signal));
      }),
      () => {
        (_.abort(), u.cancel(), e());
      }
    );
  }, [r, t, n, l, u, i, f, p, m]);
}
function Re(e, t) {
  let n = e === `top`,
    r = e === `left` || e === (t === `rtl` ? `inline-end` : `inline-start`);
  return !n && !r
    ? _e
    : { position: `absolute`, [n ? `bottom` : `top`]: `0`, [r ? `right` : `left`]: `0` };
}
function ze(e, t, n) {
  let r = e.style.getPropertyValue(t);
  return (
    e.style.setProperty(t, n),
    () => {
      e.style.setProperty(t, r);
    }
  );
}
function Be(e, t) {
  let n = [];
  for (let [r, i] of Object.entries(t)) n.push(ze(e, r, i));
  return n.length
    ? () => {
        n.forEach((e) => e());
      }
    : ne;
}
function Ve(e, t) {
  let n = t === `auto` ? `auto` : `${t.width}px`,
    r = t === `auto` ? `auto` : `${t.height}px`;
  (e.style.setProperty(Fe, n), e.style.setProperty(Ie, r));
}
function He(e, t) {
  let n = t === `max-content` ? `max-content` : `${t.width}px`,
    r = t === `max-content` ? `max-content` : `${t.height}px`;
  (e.style.setProperty(fe, n), e.style.setProperty(G, r));
}
var Ue = {
    name: `adaptiveOrigin`,
    async fn(e) {
      let {
          x: t,
          y: n,
          rects: { floating: r },
          elements: { floating: i },
          platform: a,
          strategy: o,
          placement: s,
        } = e,
        c = pe(i),
        l = c.getComputedStyle(i);
      if (l.transitionDuration === `0s` || l.transitionDuration === ``)
        return { x: t, y: n, data: se };
      let u = await a.getOffsetParent?.(i),
        d = { width: 0, height: 0 };
      if (o === `fixed` && c?.visualViewport)
        d = { width: c.visualViewport.width, height: c.visualViewport.height };
      else if (u === c) {
        let e = xe(i);
        d = { width: e.documentElement.clientWidth, height: e.documentElement.clientHeight };
      } else (await a.isElement?.(u)) && (d = await a.getDimensions(u));
      let f = Ee(s),
        p = t,
        m = n;
      (f === `left` && (p = d.width - (t + r.width)),
        f === `top` && (m = d.height - (n + r.height)));
      let h = f === `left` ? `right` : se.sideX,
        g = f === `top` ? `bottom` : se.sideY;
      return { x: p, y: m, data: { sideX: h, sideY: g } };
    },
  },
  We = `data-activation-direction`,
  Ge = { activationDirection: (e) => (e ? { [We]: e } : null) };
function Ke(e) {
  let { store: t, side: n, children: r } = e,
    i = ee(),
    a = t.useState(`activeTriggerElement`),
    o = t.useState(`activeTriggerId`),
    s = t.useState(`open`),
    c = t.useState(`payload`),
    l = t.useState(`mounted`),
    u = t.useState(`popupElement`),
    d = t.useState(`positionerElement`),
    f = Ae(s ? a : null),
    p = Xe(o, c),
    m = Z.useRef(null),
    [h, g] = Z.useState(null),
    [_, v] = Z.useState(null),
    y = Z.useRef(null),
    b = Z.useRef(null),
    x = D(y, !0),
    S = he(),
    C = Z.useRef(null),
    [w, T] = Z.useState(null),
    [E, O] = Z.useState(!1);
  J(
    () => (
      t.set(`adaptiveOrigin`, Ue),
      () => {
        t.set(`adaptiveOrigin`, void 0);
      }
    ),
    [t],
  );
  let k = X(() => {
      (y.current?.style.setProperty(`animation`, `none`),
        y.current?.style.setProperty(`transition`, `none`),
        b.current?.style.setProperty(`display`, `none`));
    }),
    A = X((e) => {
      (y.current?.style.removeProperty(`animation`),
        y.current?.style.removeProperty(`transition`),
        b.current?.style.removeProperty(`display`),
        e && T(e));
    }),
    j = X(() => {
      C.current?.abort();
      let e = new AbortController();
      ((C.current = e),
        x(() => {
          (g(null), T(null), (m.current = null));
        }, e.signal));
    }),
    M = Z.useRef(null);
  (J(() => {
    (s && l) || (M.current = null);
  }, [s, l]),
    J(() => {
      if (s && a && f && a !== f && M.current !== a && m.current) {
        (g(m.current), O(!0));
        let e = Ye(f, a);
        (v(e), (M.current = a));
      }
    }, [s, a, f]),
    J(() => {
      h != null &&
        (C.current?.abort(),
        O(!0),
        S.request(() => {
          (je.flushSync(() => {
            O(!1);
          }),
            j());
        }));
    }, [p, h, j, S]),
    J(() => {
      let e = y.current;
      if (!e) return;
      let t = xe(e).createElement(`div`);
      for (let n of Array.from(e.childNodes)) t.appendChild(n.cloneNode(!0));
      m.current = t;
    }));
  let N = h != null,
    P;
  ((P = N
    ? (0, Q.jsxs)(Z.Fragment, {
        children: [
          (0, Q.jsx)(
            `div`,
            {
              "data-previous": !0,
              inert: q(!0),
              ref: b,
              style: {
                ...(w ? { [Fe]: `${w.width}px`, [Ie]: `${w.height}px` } : null),
                position: `absolute`,
              },
              "data-ending-style": E ? void 0 : ``,
            },
            `previous`,
          ),
          (0, Q.jsx)(
            `div`,
            { "data-current": !0, ref: y, "data-starting-style": E ? `` : void 0, children: r },
            p,
          ),
        ],
      })
    : (0, Q.jsx)(`div`, { "data-current": !0, ref: y, children: r }, p)),
    J(() => {
      let e = b.current;
      e && h && e.replaceChildren(...Array.from(h.childNodes));
    }, [h]),
    Le({
      popupElement: u,
      positionerElement: d,
      mounted: l,
      content: c,
      onMeasureLayout: k,
      onMeasureLayoutComplete: A,
      side: n,
      direction: i,
    }));
  let F = { activationDirection: qe(_), transitioning: N };
  return { children: P, state: F };
}
function qe(e) {
  if (e) return `${Je(e.horizontal, 5, `right`, `left`)} ${Je(e.vertical, 5, `down`, `up`)}`;
}
function Je(e, t, n, r) {
  return e > t ? n : e < -t ? r : ``;
}
function Ye(e, t) {
  let n = e.getBoundingClientRect(),
    r = t.getBoundingClientRect(),
    i = { x: n.left + n.width / 2, y: n.top + n.height / 2 },
    a = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  return { horizontal: a.x - i.x, vertical: a.y - i.y };
}
function Xe(e, t) {
  let [n, r] = Z.useState(0),
    i = Z.useRef(e),
    a = Z.useRef(t),
    o = Z.useRef(!1);
  return (
    J(() => {
      let n = i.current,
        s = a.current,
        c = e !== n,
        l = t !== s;
      (c
        ? (r((e) => e + 1), (o.current = !l))
        : o.current && l && (r((e) => e + 1), (o.current = !1)),
        (i.current = e),
        (a.current = t));
    }, [e, t]),
    `${e ?? `current`}-${n}`
  );
}
var Ze = Z.createContext(void 0);
function $(e) {
  let t = Z.useContext(Ze);
  if (t === void 0 && !e) throw Error(Y(47));
  return t;
}
var Qe = {
    ...Oe,
    disabled: (e) => e.disabled,
    instantType: (e) =>
      e.instantType === `trigger-change` && !Oe.open(e) ? void 0 : e.instantType,
    openMethod: (e) => e.openMethod,
    openChangeReason: (e) => e.openChangeReason,
    isPressOpenedByTrigger: (e, t) =>
      e.openChangeReason === `trigger-press` && Oe.isOpenedByTrigger(e, t),
    isTouchPressOpen: (e, t) =>
      t && e.openMethod === `touch` && e.openChangeReason === `trigger-press`,
    hasTriggerFocusGuards: (e, t) => Oe.isOpenedByTrigger(e, t) && !e.focusManagerModal,
    modal: (e) => e.modal,
    titleElementId: (e) => e.titleElementId,
    descriptionElementId: (e) => e.descriptionElementId,
    openOnHover: (e) => e.openOnHover,
    closeDelay: (e) => e.closeDelay,
    adaptiveOrigin: (e) => e.adaptiveOrigin,
  },
  $e = class extends k {
    constructor(e, t, n) {
      let r = new p();
      super(tt(e, r, t, n), nt(r), Qe);
    }
    setOpen = (e, t) => {
      let n = t.reason === v,
        r = t.reason === `trigger-press` && t.event.detail === 0,
        i = !e && (t.reason === `escape-key` || t.reason == null),
        a = M(t),
        o = this.select(`activeTriggerId`);
      if (
        (!e &&
          t.reason === `close-press` &&
          t.trigger == null &&
          o != null &&
          (t.trigger =
            this.context.triggerElements.getById(o) ??
            this.select(`activeTriggerElement`) ??
            void 0),
        this.context.onOpenChange?.(e, t),
        t.isCanceled)
      )
        return;
      this.state.floatingRootContext.dispatchOpenChange(e, t);
      let s = () => {
        let n = P(this.state, e, t.trigger, a());
        ((n.openChangeReason = t.reason), this.update(n));
      };
      n
        ? ((this.context.stickIfOpen = !0),
          this.context.stickIfOpenTimeout.start(500, () => {
            this.context.stickIfOpen = !1;
          }),
          je.flushSync(s))
        : s();
      let c;
      (r ? (c = `click`) : i ? (c = `dismiss`) : t.reason === `focus-out` && (c = `focus`),
        this.set(`instantType`, c));
    };
  };
function et() {
  let e = new p(),
    t = new Ne(Object.freeze(tt(void 0, e)), Object.freeze(nt(e)), Qe);
  return Object.assign(t, { setOpen: ne });
}
function tt(e, t, n, r = !1) {
  let i = {
    ...w(t, n, r),
    disabled: !1,
    modal: !1,
    focusManagerModal: !1,
    instantType: void 0,
    openMethod: null,
    openChangeReason: null,
    titleElementId: void 0,
    descriptionElementId: void 0,
    openOnHover: !1,
    closeDelay: 0,
    adaptiveOrigin: void 0,
    ...e,
  };
  return (i.open && e?.mounted === void 0 && (i.mounted = !0), i);
}
function nt(e) {
  return {
    popupRef: Z.createRef(),
    onOpenChange: void 0,
    onOpenChangeComplete: void 0,
    triggerFocusTargetRef: Z.createRef(),
    beforeTriggerFocusGuardRef: Z.createRef(),
    beforeContentFocusGuardRef: Z.createRef(),
    stickIfOpenTimeout: new c(),
    stickIfOpen: !0,
    triggerElements: e,
  };
}
var rt = m(function ({ props: e }) {
  let {
      children: t,
      open: n,
      defaultOpen: r = !1,
      onOpenChange: i,
      onOpenChangeComplete: o,
      modal: s = !1,
      handle: c,
      triggerId: u,
      defaultTriggerId: d = null,
    } = e,
    f = at(c, { modal: s, open: r, openProp: n, activeTriggerId: d, triggerIdProp: u });
  (f.useControlledProp(`openProp`, n), f.useControlledProp(`triggerIdProp`, u));
  let p = f.useState(`open`),
    m = f.useState(`mounted`),
    h = f.useState(`payload`);
  (f.useContextCallback(`onOpenChange`, i),
    f.useContextCallback(`onOpenChangeComplete`, o),
    le(f, p),
    C(f));
  let { forceUnmount: g } = a(p, f, () => {
    ((f.context.stickIfOpen = !0), f.set(`openChangeReason`, null));
  });
  (f.useSyncedValues({ modal: s }),
    Z.useEffect(() => {
      p || f.context.stickIfOpenTimeout.clear();
    }, [f, p]),
    Z.useImperativeHandle(e.actionsRef, () => ({ unmount: g, close: () => f.setOpen(!1, N(l)) }), [
      g,
      f,
    ]));
  let _ = p || m || c != null;
  return (0, Q.jsxs)(Ze.Provider, {
    value: f,
    children: [
      c && (0, Q.jsx)(me, { handle: c, store: f }),
      _ && (0, Q.jsx)(ot, { store: f, modal: s }),
      typeof t == `function` ? t({ payload: h }) : t,
    ],
  });
});
function it(e) {
  return $(!0)
    ? (0, Q.jsx)(rt, { props: e })
    : (0, Q.jsx)(oe, { children: (0, Q.jsx)(rt, { props: e }) });
}
function at(e, t) {
  let n = Ce((e, n) => new $e(t, e, n));
  return (Z.useEffect(() => n.context.stickIfOpenTimeout.disposeEffect(), [n]), n);
}
function ot({ store: e, modal: t }) {
  let n = e.useState(`floatingRootContext`),
    r = z(n, {
      outsidePressEvent: { mouse: t === `trap-focus` ? `sloppy` : `intentional`, touch: `sloppy` },
    }),
    i = r.reference,
    a = r.floating;
  return (W(e, { activeTriggerProps: i, inactiveTriggerProps: i, popupProps: a }), null);
}
var st = E(function (e, t) {
    let {
        render: n,
        className: r,
        style: i,
        disabled: a = !1,
        nativeButton: c = !0,
        handle: l,
        payload: d,
        openOnHover: f = !1,
        delay: p = 300,
        closeDelay: m = 0,
        id: h,
        ...g
      } = e,
      v = $(!0),
      b = x(l) ?? v;
    if (!b) throw Error(Y(74));
    let C = F(h),
      w = b.useState(`isTriggerActive`, C),
      T = b.useState(`floatingRootContext`),
      E = b.useState(`isOpenedByTrigger`, C),
      D = b.useState(`triggerPopupId`, C),
      k = Z.useRef(null),
      { registerTrigger: A, isMountedByThisTrigger: j } = ve(C, k, b, {
        payload: d,
        disabled: a,
        openOnHover: f,
        closeDelay: m,
      }),
      M = b.useState(`isPressOpenedByTrigger`, C),
      N = b.useState(`isTouchPressOpen`, f),
      P = b.useState(`hasTriggerFocusGuards`, C),
      I = S(T, {
        enabled: !a && f && !N,
        mouseOnly: !0,
        move: !1,
        handleClose: re(),
        restMs: p,
        delay: { close: m },
        triggerElementRef: k,
        isActiveTrigger: w,
        isClosing: () => b.select(`transitionStatus`) === `ending`,
      }),
      L = X(() => b.context.stickIfOpen),
      R = de(T, { stickIfOpen: L }),
      z = o(
        () => b.select(`open`),
        (e) => {
          b.set(`openMethod`, e);
        },
      ),
      V = b.useState(`triggerProps`, j),
      { getButtonProps: H, buttonRef: U } = B({ disabled: a, native: c }),
      W = {
        open(e) {
          return M ? _.open(e) : O.open(e);
        },
      },
      { handlePreFocusGuardFocus: G, handleFocusTargetFocus: K } = y(b, k),
      q = s(`button`, e, {
        state: { disabled: a, open: E },
        ref: [U, t, A, k],
        props: [
          R.reference,
          I,
          V,
          z,
          { [ce]: ``, id: C, "aria-haspopup": `dialog`, "aria-expanded": E, "aria-controls": D },
          g,
          H,
        ],
        stateAttributesMapping: W,
      }),
      ee = (0, Q.jsx)(Z.Fragment, { children: q }, C);
    return P
      ? (0, Q.jsxs)(Z.Fragment, {
          children: [
            (0, Q.jsx)(u, { ref: b.context.beforeTriggerFocusGuardRef, onFocus: G }),
            ee,
            (0, Q.jsx)(u, { ref: b.context.triggerFocusTargetRef, onFocus: K }),
          ],
        })
      : ee;
  }),
  ct = Z.createContext(void 0);
function lt() {
  let e = Z.useContext(ct);
  if (e === void 0) throw Error(Y(45));
  return e;
}
var ut = Z.forwardRef(function (e, t) {
    let { keepMounted: n = !1, ...r } = e;
    return $().useState(`mounted`) || n
      ? (0, Q.jsx)(ct.Provider, { value: n, children: (0, Q.jsx)(K, { ref: t, ...r }) })
      : null;
  }),
  dt = Z.createContext(void 0);
function ft() {
  let e = Z.useContext(dt);
  if (!e) throw Error(Y(46));
  return e;
}
var pt = Z.forwardRef(function (e, t) {
    let {
        render: n,
        className: r,
        style: i,
        anchor: a,
        positionMethod: o,
        side: s,
        align: c,
        sideOffset: l,
        alignOffset: u,
        collisionBoundary: d = `clipping-ancestors`,
        collisionPadding: f,
        arrowPadding: p,
        sticky: m,
        disableAnchorTracking: h = !1,
        collisionAvoidance: g = L,
        ..._
      } = e,
      v = $(),
      y = lt(),
      b = Te(),
      x = v.useState(`floatingRootContext`),
      S = v.useState(`mounted`),
      C = v.useState(`open`),
      w = v.useState(`openChangeReason`),
      T = v.useState(`activeTriggerElement`),
      E = v.useState(`modal`),
      D = v.useState(`openMethod`),
      O = v.useState(`positionerElement`),
      k = v.useState(`instantType`),
      A = v.useState(`transitionStatus`),
      j = v.useState(`adaptiveOrigin`),
      M = ae({
        anchor: a,
        floatingRootContext: x,
        positionMethod: o,
        mounted: S,
        side: s,
        sideOffset: l,
        align: c,
        alignOffset: u,
        arrowPadding: p,
        collisionBoundary: d,
        collisionPadding: f,
        sticky: m,
        disableAnchorTracking: h,
        keepMounted: y,
        nodeId: b,
        collisionAvoidance: g,
        adaptiveOrigin: j,
      }),
      N = x.useState(`domReferenceElement`);
    ue({ store: v, domReference: N, positionerElement: O, open: C });
    let P = E === !0 && w !== `trigger-hover`;
    ge(C && P, D === `touch`, O, T);
    let F = v.useStateSetter(`positionerElement`),
      I = { open: C, side: M.side, align: M.align, anchorHidden: M.anchorHidden, instant: k },
      z = R(e, I, {
        styles: M.positionerStyles,
        transitionStatus: A,
        props: _,
        refs: [t, F],
        hidden: !S,
        inert: !C,
      });
    return (0, Q.jsxs)(dt.Provider, {
      value: M,
      children: [
        S && P && (0, Q.jsx)(ye, { inert: q(!C), cutout: T }),
        (0, Q.jsx)(V, { id: b, children: z }),
      ],
    });
  }),
  mt = Z.createContext(void 0);
function ht() {
  let [e, t] = Z.useState(0),
    n = X(
      () => (
        t((e) => e + 1),
        () => {
          t((e) => Math.max(0, e - 1));
        }
      ),
    );
  return { context: Z.useMemo(() => ({ register: n }), [n]), hasClosePart: e > 0 };
}
function gt() {
  let e = Z.useContext(mt);
  J(() => e?.register(), [e]);
}
var _t = Z.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, initialFocus: a, finalFocus: o, ...c } = e,
      l = $(),
      u = ft(),
      d = ie(!0) != null,
      { context: p, hasClosePart: m } = ht(),
      h = l.useState(`open`),
      _ = l.useState(`openMethod`),
      v = l.useState(`instantType`),
      y = l.useState(`transitionStatus`),
      x = l.useState(`popupProps`),
      S = l.useState(`titleElementId`),
      C = l.useState(`descriptionElementId`),
      w = l.useState(`modal`),
      E = l.useState(`mounted`),
      D = l.useState(`openChangeReason`),
      O = l.useState(`activeTriggerElement`),
      k = l.useState(`floatingRootContext`),
      M = k.useState(`floatingId`),
      N = l.useState(`disabled`),
      P = l.useState(`openOnHover`),
      F = l.useState(`closeDelay`);
    (g({
      open: h,
      ref: l.context.popupRef,
      onComplete() {
        h && l.context.onOpenChangeComplete?.(!0);
      },
    }),
      f(k, { enabled: P && !N, closeDelay: F }));
    let L = a === void 0 ? j(l.context.popupRef) : a,
      R = w !== !1 && m;
    l.useSyncedValue(`focusManagerModal`, R);
    let z = l.useStateSetter(`popupElement`),
      B = { open: h, side: u.side, align: u.align, instant: v, transitionStatus: y },
      V = s(`div`, e, {
        state: B,
        ref: [t, l.context.popupRef, z],
        props: [
          x,
          {
            id: M,
            role: `dialog`,
            ...b,
            "aria-labelledby": S,
            "aria-describedby": C,
            onKeyDown(e) {
              d && T.has(e.key) && e.stopPropagation();
            },
          },
          I(y),
          c,
        ],
        stateAttributesMapping: A,
      });
    return (0, Q.jsx)(be, {
      context: k,
      openInteractionType: _,
      modal: R,
      disabled: !E || D === `trigger-hover`,
      initialFocus: L,
      returnFocus: o,
      restoreFocus: `popup`,
      getInsideElements: () => [l.context.beforeTriggerFocusGuardRef.current],
      previousFocusableElement: te(O) ? O : void 0,
      nextFocusableElement: l.context.triggerFocusTargetRef,
      beforeContentFocusGuardRef: l.context.beforeContentFocusGuardRef,
      children: (0, Q.jsx)(mt.Provider, { value: p, children: V }),
    });
  }),
  vt = Z.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, ...a } = e,
      o = $(),
      c = o.useState(`open`),
      l = o.useState(`mounted`),
      u = o.useState(`transitionStatus`),
      d = o.useState(`openChangeReason`);
    return s(`div`, e, {
      state: { open: c, transitionStatus: u },
      ref: t,
      props: [
        {
          role: `presentation`,
          hidden: !l,
          style: {
            pointerEvents: d === `trigger-hover` ? `none` : void 0,
            userSelect: `none`,
            WebkitUserSelect: `none`,
          },
        },
        a,
      ],
      stateAttributesMapping: A,
    });
  }),
  yt = Z.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, ...a } = e,
      o = $(),
      c = F(a.id);
    return (
      o.useSyncedValueWithCleanup(`titleElementId`, c),
      s(`h2`, e, { ref: t, props: [{ id: c }, a] })
    );
  }),
  bt = Z.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, disabled: a = !1, nativeButton: o = !0, ...c } = e,
      { buttonRef: l, getButtonProps: u } = B({
        disabled: a,
        focusableWhenDisabled: !1,
        native: o,
      }),
      d = $();
    return (
      gt(),
      s(`button`, e, {
        ref: [t, l],
        props: [
          {
            onClick(e) {
              d.setOpen(!1, N(De, e.nativeEvent));
            },
          },
          c,
          u,
        ],
      })
    );
  }),
  xt = Z.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, children: a, ...o } = e,
      c = $(),
      { side: l } = ft(),
      u = c.useState(`instantType`),
      { children: d, state: f } = Ke({ store: c, side: l, children: a }),
      p = {
        activationDirection: f.activationDirection,
        transitioning: f.transitioning,
        instant: u,
      };
    return s(`div`, e, {
      state: p,
      ref: t,
      props: [o, { children: d }],
      stateAttributesMapping: Ge,
    });
  }),
  St = class extends Me {
    constructor() {
      super(et(), `Popover`);
    }
    open(e) {
      this.openByTrigger(e);
    }
    close() {
      this.closePopup();
    }
    get isOpen() {
      return this.attachedStore?.select(`open`) ?? !1;
    }
  };
function Ct() {
  return new St();
}
var wt = r(),
  Tt = Ct,
  Et = it;
function Dt(e) {
  let t = (0, wt.c)(8),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ className: r, children: n, ...i } = e), (t[0] = e), (t[1] = n), (t[2] = r), (t[3] = i));
  let a;
  return (
    t[4] !== n || t[5] !== r || t[6] !== i
      ? ((a = (0, Q.jsx)(st, { className: r, "data-slot": `popover-trigger`, ...i, children: n })),
        (t[4] = n),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
var Ot = { auto: ``, sm: `w-64`, md: `w-80`, lg: `w-96` },
  kt = {
    default: `py-4 [--viewport-inline-padding:--spacing(4)]`,
    compact: `py-2 [--viewport-inline-padding:--spacing(3)]`,
    none: `rounded-[calc(var(--radius-lg)-1px)] py-0 [--viewport-inline-padding:0px]`,
  };
function At(e) {
  let n = (0, wt.c)(55),
    r,
    i,
    a,
    o,
    s,
    c,
    l,
    u,
    d,
    f,
    p,
    m,
    g,
    _,
    v;
  n[0] === e
    ? ((r = n[1]),
      (i = n[2]),
      (a = n[3]),
      (o = n[4]),
      (s = n[5]),
      (c = n[6]),
      (l = n[7]),
      (u = n[8]),
      (d = n[9]),
      (f = n[10]),
      (p = n[11]),
      (m = n[12]),
      (g = n[13]),
      (_ = n[14]),
      (v = n[15]))
    : (({
        children: i,
        className: a,
        padding: c,
        variant: u,
        width: d,
        side: f,
        align: p,
        sideOffset: m,
        alignOffset: g,
        collisionAvoidance: o,
        tooltipStyle: _,
        keepMounted: v,
        anchor: r,
        touchBackdrop: l,
        ...s
      } = e),
      (n[0] = e),
      (n[1] = r),
      (n[2] = i),
      (n[3] = a),
      (n[4] = o),
      (n[5] = s),
      (n[6] = c),
      (n[7] = l),
      (n[8] = u),
      (n[9] = d),
      (n[10] = f),
      (n[11] = p),
      (n[12] = m),
      (n[13] = g),
      (n[14] = _),
      (n[15] = v));
  let y = c === void 0 ? `default` : c,
    b = u === void 0 ? `default` : u,
    x = d === void 0 ? `auto` : d,
    S = f === void 0 ? `bottom` : f,
    C = p === void 0 ? `center` : p,
    w = m === void 0 ? 4 : m,
    T = g === void 0 ? 0 : g,
    E = _ !== void 0 && _,
    D = v !== void 0 && v,
    O = l !== void 0 && l,
    k = D ? `div` : xt,
    A;
  n[16] === Symbol.for(`react.memo_cache_sentinel`) ? ((A = t()), (n[16] = A)) : (A = n[16]);
  let j;
  n[17] === O
    ? (j = n[18])
    : ((j = O
        ? (0, Q.jsx)(vt, {
            className: `fixed inset-0 z-[130] hidden pointer-coarse:block`,
            "data-slot": `popover-backdrop`,
          })
        : null),
      (n[17] = O),
      (n[18] = j));
  let M = b === `panel` ? 0 : void 0,
    N = !D && `transition-transform data-instant:transition-none`,
    P =
      b === `panel`
        ? `z-(--z-sheet) w-[min(calc(var(--thread-details-panel-width)+--spacing(4)),calc(var(--anchor-width)---spacing(2)))] transition-[top] duration-150 ease-out data-instant:transition-[top] motion-reduce:transition-none motion-reduce:data-instant:transition-none`
        : `z-[130]`,
    F;
  n[19] !== N || n[20] !== P
    ? ((F = Se(
        `h-(--positioner-height) max-h-(--available-height) w-(--positioner-width) max-w-(--available-width)`,
        N,
        P,
      )),
      (n[19] = N),
      (n[20] = P),
      (n[21] = F))
    : (F = n[21]);
  let I = b !== `panel` && `dropdown-glass`,
    L = E && `w-fit rounded-md text-xs shadow-md/5 before:rounded-[calc(var(--radius-md)-1px)]`,
    R =
      !E &&
      b !== `panel` &&
      `shadow-[0_16px_40px_-18px_rgb(0_0_0/55%)] dark:shadow-[0_18px_44px_-18px_rgb(0_0_0/80%)]`,
    z;
  n[22] !== a || n[23] !== I || n[24] !== L || n[25] !== R || n[26] !== b || n[27] !== x
    ? ((z = Se(
        `relative flex h-(--popup-height,auto) w-(--popup-width,auto) origin-(--transform-origin) rounded-lg text-popover-foreground outline-none transition-[width,height,scale,opacity] before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] has-data-[slot=calendar]:rounded-xl has-data-[slot=calendar]:before:rounded-[calc(var(--radius-xl)-1px)] data-ending-style:scale-98 data-starting-style:scale-98 data-ending-style:opacity-0 data-starting-style:opacity-0 dark:before:shadow-[0_-1px_--theme(--color-white/6%)]`,
        I,
        `will-change-[scale]`,
        `[-webkit-app-region:no-drag]`,
        L,
        R,
        x !== `auto` && [`max-w-[calc(100vw-2rem)]`, Ot[x]],
        b === `panel` &&
          `w-full overflow-visible rounded-none border-0 bg-transparent shadow-none before:hidden [backdrop-filter:none] [-webkit-backdrop-filter:none]`,
        a,
      )),
      (n[22] = a),
      (n[23] = I),
      (n[24] = L),
      (n[25] = R),
      (n[26] = b),
      (n[27] = x),
      (n[28] = z))
    : (z = n[28]);
  let B = E && y === "default" ? `py-1 [--viewport-inline-padding:--spacing(2)]` : kt[y],
    V = !E && `not-data-transitioning:overflow-y-auto`,
    H = b === `panel` && `overflow-visible py-2 [--viewport-inline-padding:--spacing(2)]`,
    U;
  n[29] !== B || n[30] !== V || n[31] !== H
    ? ((U = Se(
        `relative size-full max-h-(--available-height) overflow-clip px-(--viewport-inline-padding) has-data-[slot=calendar]:p-2 data-instant:transition-none **:data-current:data-ending-style:opacity-0 **:data-current:data-starting-style:opacity-0 **:data-previous:data-ending-style:opacity-0 **:data-previous:data-starting-style:opacity-0 **:data-current:w-[calc(var(--popup-width)-2*var(--viewport-inline-padding)-2px)] **:data-previous:w-[calc(var(--popup-width)-2*var(--viewport-inline-padding)-2px)] **:data-current:opacity-100 **:data-previous:opacity-100 **:data-current:transition-opacity **:data-previous:transition-opacity`,
        B,
        V,
        H,
      )),
      (n[29] = B),
      (n[30] = V),
      (n[31] = H),
      (n[32] = U))
    : (U = n[32]);
  let W;
  n[33] !== k || n[34] !== i || n[35] !== U
    ? ((W = (0, Q.jsx)(k, { className: U, "data-slot": `popover-viewport`, children: i })),
      (n[33] = k),
      (n[34] = i),
      (n[35] = U),
      (n[36] = W))
    : (W = n[36]);
  let G;
  n[37] !== s || n[38] !== z || n[39] !== W
    ? ((G = (0, Q.jsx)(_t, { className: z, "data-slot": `popover-popup`, ...s, children: W })),
      (n[37] = s),
      (n[38] = z),
      (n[39] = W),
      (n[40] = G))
    : (G = n[40]);
  let K;
  n[41] !== C ||
  n[42] !== T ||
  n[43] !== r ||
  n[44] !== o ||
  n[45] !== S ||
  n[46] !== w ||
  n[47] !== M ||
  n[48] !== F ||
  n[49] !== G
    ? ((K = (0, Q.jsx)(pt, {
        align: C,
        alignOffset: T,
        anchor: r,
        collisionAvoidance: o,
        collisionPadding: M,
        className: F,
        "data-slot": `popover-positioner`,
        render: h,
        side: S,
        sideOffset: w,
        children: G,
      })),
      (n[41] = C),
      (n[42] = T),
      (n[43] = r),
      (n[44] = o),
      (n[45] = S),
      (n[46] = w),
      (n[47] = M),
      (n[48] = F),
      (n[49] = G),
      (n[50] = K))
    : (K = n[50]);
  let q;
  return (
    n[51] !== D || n[52] !== j || n[53] !== K
      ? ((q = (0, Q.jsxs)(ut, { container: A, keepMounted: D, children: [j, K] })),
        (n[51] = D),
        (n[52] = j),
        (n[53] = K),
        (n[54] = q))
      : (q = n[54]),
    q
  );
}
function jt(e) {
  let t = (0, wt.c)(4),
    n;
  t[0] === e ? (n = t[1]) : (({ ...n } = e), (t[0] = e), (t[1] = n));
  let r;
  return (
    t[2] === n
      ? (r = t[3])
      : ((r = (0, Q.jsx)(bt, { "data-slot": `popover-close`, ...n })), (t[2] = n), (t[3] = r)),
    r
  );
}
function Mt(e) {
  let t = (0, wt.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = Se(`font-semibold text-sm leading-none`, n)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, Q.jsx)(yt, { className: i, "data-slot": `popover-title`, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
export { Mt as a, At as i, jt as n, Dt as o, Tt as r, Et as t };
