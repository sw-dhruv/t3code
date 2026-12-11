import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { a as t } from "./documentRoot-C5TBBqEL.js";
import { t as n } from "./react-BP46yLMB.js";
import { n as r, t as i } from "./jsx-runtime-BQExFN_X.js";
import { t as a } from "./search-CTfj9FjD.js";
import { t as o } from "./chevrons-up-down-YLoK6YmY.js";
import { t as s } from "./x-CyvehhUj.js";
import {
  $s as c,
  Ao as l,
  As as u,
  Bs as d,
  Cs as f,
  Ds as p,
  Es as m,
  Fi as h,
  Fo as g,
  Go as _,
  Ho as v,
  Hs as y,
  Ii as b,
  Io as x,
  Ka as S,
  Li as C,
  Lo as w,
  Ma as T,
  Mi as ee,
  Ms as E,
  Na as D,
  Ni as te,
  Ns as O,
  Oo as ne,
  Pi as k,
  Po as A,
  Qi as re,
  Ri as ie,
  So as ae,
  Us as j,
  Va as oe,
  Vi as M,
  Vo as se,
  Wr as ce,
  Xi as le,
  Xo as ue,
  Xs as de,
  Ya as fe,
  Yo as N,
  Zi as pe,
  Zo as me,
  _a as he,
  _s as ge,
  aa as _e,
  ac as ve,
  ao as ye,
  as as P,
  ca as be,
  ds as xe,
  ea as Se,
  ec as Ce,
  es as we,
  fo as Te,
  fs as Ee,
  ga as F,
  gs as De,
  ha as Oe,
  ho as ke,
  hs as Ae,
  ic as je,
  io as Me,
  is as Ne,
  ji as Pe,
  ki as Fe,
  ko as Ie,
  ks as Le,
  la as Re,
  ls as ze,
  nc as Be,
  oc as Ve,
  oo as He,
  ra as Ue,
  rc as We,
  rs as Ge,
  sa as Ke,
  sc as qe,
  so as Je,
  ss as Ye,
  t as Xe,
  ts as Ze,
  us as I,
  vs as Qe,
  xs as $e,
  yo as et,
  ys as tt,
  zi as nt,
  zo as rt,
} from "./utils-1Y4QGQo8.js";
import { t as L } from "./react-dom-BEKrT875.js";
import { t as it } from "./useFloatingRootContext-DV-gLAOQ.js";
import {
  a as at,
  c as ot,
  d as R,
  f as st,
  g as ct,
  h as lt,
  i as ut,
  l as dt,
  n as ft,
  o as pt,
  r as mt,
  s as ht,
  t as gt,
  u as _t,
} from "./itemEquality-BXQpg1dF.js";
import { t as vt } from "./scroll-area-CyLmt-YO.js";
var z = e(n(), 1);
function yt(e) {
  return Array.isArray(e) ? e.map((e) => yt(e)).join(`,`) : e == null ? `` : String(e);
}
var bt = new Map();
function xt(e = {}) {
  let { locale: t, ...n } = e,
    r = { usage: `search`, sensitivity: `base`, ignorePunctuation: !0, ...n },
    i = `${yt(t)}|${JSON.stringify(r)}`,
    a = bt.get(i);
  if (a) return a;
  let o = new Intl.Collator(t, r),
    s = {
      contains(e, t, n) {
        if (!t) return !0;
        let r = lt(e, n);
        for (let e = 0; e <= r.length - t.length; e += 1)
          if (o.compare(r.slice(e, e + t.length), t) === 0) return !0;
        return !1;
      },
      startsWith(e, t, n) {
        if (!t) return !0;
        let r = lt(e, n);
        return o.compare(r.slice(0, t.length), t) === 0;
      },
      endsWith(e, t, n) {
        if (!t) return !0;
        let r = lt(e, n),
          i = t.length;
        return r.length >= i && o.compare(r.slice(r.length - i), t) === 0;
      },
    };
  return (bt.set(i, s), s);
}
var B = e(i(), 1),
  St = `⁠`;
function Ct(e) {
  let t = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_TEXT),
    n = null;
  for (; t.nextNode();) {
    let e = t.currentNode;
    e.nodeValue !== `` && (n = e);
  }
  return n;
}
function wt(e = !0) {
  let t = se(),
    n = z.useRef(null);
  return (
    z.useEffect(() => {
      if (!e || Ne) return;
      let r = n.current;
      if (r == null) return;
      let i = Ct(r);
      if (i == null) return;
      let a = i.data,
        o = `${a}${St}`;
      return (
        (i.nodeValue = o),
        t.start(200, () => {
          i.nodeValue === o && (i.nodeValue = a);
        }),
        () => {
          (t.clear(), i.nodeValue === o && (i.nodeValue = a));
        }
      );
    }, [e, n, t]),
    n
  );
}
function Tt(e, t = !1) {
  let { overflowY: n } = xe(e);
  return n !== `auto` && n !== `scroll`
    ? !1
    : t
      ? e.clientHeight > 0
      : e.scrollHeight > e.clientHeight;
}
function Et(e, t, n, r, i, a, o, s, c, l = 2) {
  let u = et(n.current, {
    event: e,
    orientation: r,
    loopFocus: i,
    rtl: a,
    cols: l,
    disabledIndices: o,
    minIndex: s,
    maxIndex: c,
    prevIndex: t > c ? s : t,
    stopEvent: !0,
  });
  return ae(n.current, u) ? void 0 : u;
}
var Dt = z.createContext(void 0),
  Ot = z.createContext(void 0),
  kt = z.createContext(void 0),
  At = z.createContext(!1),
  jt = z.createContext(``);
function V() {
  let e = z.useContext(Dt);
  if (!e) throw Error(qe(22));
  return e;
}
function Mt() {
  let e = z.useContext(Ot);
  if (!e) throw Error(qe(23));
  return e;
}
function Nt() {
  let e = z.useContext(kt);
  if (!e) throw Error(qe(24));
  return e;
}
function Pt() {
  return z.useContext(jt);
}
function Ft() {
  return z.useContext(At);
}
var It = {
  id: (e) => e.id,
  labelId: (e) => e.labelId,
  items: (e) => e.items,
  selectedValue: (e) => e.selectedValue,
  hasSelectionChips: (e) => {
    let t = e.selectedValue;
    return Array.isArray(t) && t.length > 0;
  },
  hasSelectedValue: (e) => {
    let { selectedValue: t, selectionMode: n } = e;
    return t == null ? !1 : n === `multiple` && Array.isArray(t) ? t.length > 0 : !0;
  },
  hasNullItemLabel: (e, t) => (t ? R(e.items) : !1),
  open: (e) => e.open,
  mounted: (e) => e.mounted,
  forceMounted: (e) => e.forceMounted,
  inline: (e) => e.inline,
  activeIndex: (e) => e.activeIndex,
  selectedIndex: (e) => e.selectedIndex,
  isActive: (e, t) => e.activeIndex === t,
  isSelected: (e, t) => {
    let n = e.isItemEqualToValue,
      r = e.selectedValue;
    return Array.isArray(r) ? r.some((e) => gt(t, e, n)) : gt(t, r, n);
  },
  transitionStatus: (e) => e.transitionStatus,
  popupProps: (e) => e.popupProps,
  listProps: (e) => e.listProps,
  inputProps: (e) => e.inputProps,
  triggerProps: (e) => e.triggerProps,
  itemRoot: (e) => e.itemRoot,
  positionerElement: (e) => e.positionerElement,
  listElement: (e) => e.listElement,
  popupId: (e) => e.popupId,
  triggerElement: (e) => e.triggerElement,
  inputElement: (e) => e.inputElement,
  inputGroupElement: (e) => e.inputGroupElement,
  popupSide: (e) => e.popupSide,
  openMethod: (e) => e.openMethod,
  inputInsidePopup: (e) => e.inputInsidePopup,
  inputOwnsFormValue: (e) => e.inputOwnsFormValue,
  selectionMode: (e) => e.selectionMode,
  name: (e) => e.name,
  form: (e) => e.form,
  disabled: (e) => e.disabled,
  readOnly: (e) => e.readOnly,
  required: (e) => e.required,
  grid: (e) => e.grid,
  virtualized: (e) => e.virtualized,
  itemToStringLabel: (e) => e.itemToStringLabel,
  isItemEqualToValue: (e) => e.isItemEqualToValue,
  modal: (e) => e.modal,
  autoHighlight: (e) => e.autoHighlight,
};
function Lt(e) {
  return e == null ? void 0 : `${e}-popup`;
}
function Rt(e, t) {
  return (n, r) => n != null && e.contains(n, r, t);
}
function H(e, t, n) {
  return (r, i) => {
    if (r == null) return !1;
    if (!i) return !0;
    let a = t?.selected ?? t,
      o = n == null ? `` : lt(n, a);
    return o && e.contains(o, i) && o.length === i.length ? !0 : e.contains(r, i, t);
  };
}
var zt = xt;
function Bt(e = {}) {
  let { multiple: t = !1, value: n, ...r } = e,
    i = xt(r),
    a = z.useCallback((e, r, a) => (t ? Rt(i, a)(e, r) : H(i, a, n)(e, r)), [i, n, t]);
  return z.useMemo(() => ({ ...i, contains: a }), [a, i]);
}
var Vt = Symbol(`none`),
  Ht = { value: Vt, index: -1 };
function Ut(e, t, n) {
  let r = e.get(t);
  if (r !== void 0 || n === ft) return r;
  for (let [r, i] of e) if (gt(r, t, n)) return i;
}
function Wt(e) {
  let {
      id: t,
      onOpenChangeComplete: n,
      defaultSelectedValue: r = null,
      selectedValue: i,
      onSelectedValueChange: a,
      defaultInputValue: o,
      inputValue: s,
      open: c,
      defaultOpen: d = !1,
      selectionMode: _,
      onItemHighlighted: v,
      name: y,
      form: b,
      disabled: C = !1,
      readOnly: T = !1,
      required: ee = !1,
      inputRef: E,
      grid: k = !1,
      items: ae,
      filteredItems: j,
      filter: M,
      filterQuery: se,
      openOnInputClick: ce = !0,
      autoHighlight: le = !1,
      keepHighlight: de = !1,
      highlightItemOnHover: me = !0,
      loopFocus: he = !0,
      itemToStringLabel: ge,
      itemToStringValue: _e,
      isItemEqualToValue: P = ft,
      virtualized: be = !1,
      inline: xe = !1,
      fillInputOnItemPress: we = !0,
      modal: Te = !1,
      limit: F = -1,
      autoComplete: ke = `list`,
      formAutoComplete: Ne,
      locale: Fe,
      submitOnItemClick: Re = !1,
    } = e,
    { clearErrors: Ue } = h(),
    {
      setDirty: Ge,
      validityData: Ke,
      setFilled: Je,
      name: Ye,
      disabled: Xe,
      setTouched: Ze,
      setFocused: Qe,
      validationMode: $e,
      validation: et,
    } = ie(),
    tt = Oe(),
    nt = te({ id: t }),
    rt = zt({ locale: Fe }),
    L = Array.isArray(ae) ? null : ae;
  if (L && typeof L.label != `function`) throw Error(qe(100));
  let R = L ? L.data : ae,
    ht = L?.value,
    vt = ht ? void 0 : R,
    yt = z.useMemo(() => {
      if (!j || !ht) return;
      let e = _t(j),
        t = e.map(ht),
        n;
      return {
        values: t,
        findItem(r, i) {
          if (!n) {
            n = new Map();
            for (let r = 0; r < t.length; r += 1) n.has(t[r]) || n.set(t[r], e[r]);
          }
          return Ut(n, r, i);
        },
      };
    }, [j, ht]),
    bt = z.useMemo(
      () =>
        L
          ? (e) =>
              L.label(e, P, (e) => {
                let t = yt?.findItem(e, P);
                return t == null ? lt(e, ge) : L.itemLabel(t);
              })
          : ge,
      [L, ge, yt, P],
    ),
    xt = z.useMemo(
      () => (L ? Object.assign((e) => L.itemLabel(e), { selected: (e) => lt(e, bt) }) : ge),
      [L, bt, ge],
    );
  function St(e) {
    return lt(e, bt);
  }
  let [Ct, wt] = z.useState(!1),
    [V, Mt] = z.useState(null),
    Nt = z.useRef(V),
    Pt = z.useRef([]),
    Ft = z.useRef([]),
    Lt = z.useRef(null),
    H = z.useRef(null),
    Bt = z.useRef(null),
    Wt = z.useRef(null),
    Gt = z.useRef(null),
    Kt = z.useRef(!1),
    qt = z.useRef(null),
    Jt = z.useRef(null),
    Yt = z.useRef(null),
    Xt = z.useRef(Ht),
    U = z.useRef(null),
    Zt = z.useRef([]),
    Qt = z.useRef(null),
    W = Xe || C,
    $t = Ye ?? y,
    G = _ === `multiple`,
    en = _ === `single`,
    tn = s !== void 0 || o !== void 0,
    K = R !== void 0,
    nn = j !== void 0,
    q;
  q = le === `always` ? `always` : le ? `input-change` : !1;
  let [J, rn] = De({
      controlled: i,
      default: G ? (r ?? Be) : r,
      name: `Combobox`,
      state: `selectedValue`,
    }),
    an = z.useMemo(() => (M === null ? () => !0 : M === void 0 ? Rt(rt, xt) : M), [M, rt, xt]),
    on = Ve(() => (tn ? (o ?? ``) : en ? St(J) : ``)).current,
    [Y, sn] = De({ controlled: s, default: on, name: `Combobox`, state: `inputValue` }),
    [X, cn] = De({ controlled: c, default: d, name: `Combobox`, state: `open` }),
    ln = st(R),
    un = !X && V !== null ? V : String(Y).trim(),
    dn = en ? St(J) : ``,
    fn = en && !Ct && un !== `` && dn.length === un.length && rt.contains(dn, un),
    pn = fn ? `` : (se ?? un),
    mn = K && nn && fn && (!L || L.hasValue(J, P)),
    hn = z.useMemo(() => (R ? _t(R) : Be), [R]),
    gn = z.useMemo(() => {
      if (j && !mn) return j;
      if (!R) return Be;
      if (ln) {
        let e = R,
          t = [],
          n = 0;
        for (let r of e) {
          if (F > -1 && n >= F) break;
          let e = F > -1 ? F - n : 1 / 0,
            i = pn === `` ? r.items.slice(0, e) : [];
          if (pn !== ``)
            for (let t of r.items) {
              if (i.length >= e) break;
              an(t, pn, xt) && i.push(t);
            }
          if (i.length > 0) {
            let e = { ...r, items: i };
            (t.push(e), (n += i.length));
          }
        }
        return t;
      }
      if (pn === ``) return F > -1 ? hn.slice(0, F) : hn;
      let e = [];
      for (let t of hn) {
        if (F > -1 && e.length >= F) break;
        an(t, pn, xt) && e.push(t);
      }
      return e;
    }, [j, mn, R, ln, pn, F, an, xt, hn]),
    Z = z.useMemo(() => {
      if (yt && gn === j) return yt.values;
      let e = _t(gn);
      return ht ? e.map((e) => ht(e)) : e;
    }, [gn, j, yt, ht]),
    Q = Ve(() => {
      let e = null;
      return (
        xe && X && K && _ !== `none` && (e = ut(Z, J, P, G)),
        new oe(
          {
            id: nt,
            labelId: void 0,
            selectedValue: J,
            open: X,
            items: vt,
            selectionMode: _,
            name: $t,
            form: b,
            disabled: W,
            readOnly: T,
            required: ee,
            grid: k,
            virtualized: be,
            openOnInputClick: ce,
            itemToStringLabel: bt,
            isItemEqualToValue: P,
            modal: Te,
            autoHighlight: q,
            submitOnItemClick: Re,
            hasInputValue: tn,
            mounted: !1,
            forceMounted: !1,
            transitionStatus: `idle`,
            inline: xe,
            activeIndex: null,
            selectedIndex: e,
            popupProps: {},
            listProps: {},
            inputProps: {},
            triggerProps: {},
            itemRoot: {
              props: We,
              id: nt,
              selectionMode: _,
              disabled: W,
              readOnly: T,
              isItemEqualToValue: P,
            },
            positionerElement: null,
            listElement: null,
            popupId: void 0,
            triggerElement: null,
            inputElement: null,
            inputGroupElement: null,
            popupSide: null,
            openMethod: null,
            inputInsidePopup: !0,
            inputOwnsFormValue: _ === `none`,
          },
          {
            onOpenChangeComplete: je,
            setOpen: je,
            setInputValue: je,
            setSelectedValue: je,
            setIndices: je,
            handleSelection: je,
            forceMount: je,
            requestSubmit: je,
            listRef: Pt,
            labelsRef: Ft,
            popupRef: Lt,
            emptyRef: Gt,
            inputRef: H,
            startDismissRef: Bt,
            endDismissRef: Wt,
            chipsContainerRef: qt,
            clearRef: Jt,
            valuesRef: Zt,
            pointerDownItemRef: Qt,
            selectionEventRef: Yt,
          },
          It,
        )
      );
    }).current,
    _n = _ === `none` ? Y : J,
    vn = z.useMemo(
      () => (_ === `none` ? _n : Array.isArray(J) ? J.map((e) => ct(e, _e)) : ct(J, _e)),
      [_n, _e, _, J],
    ),
    yn = I(v),
    bn = I(n),
    xn = Q.useState(`activeIndex`),
    Sn = Q.useState(`selectedIndex`),
    Cn = Q.useState(`positionerElement`),
    wn = Q.useState(`listElement`),
    Tn = Q.useState(`triggerElement`),
    En = Q.useState(`inputElement`),
    Dn = Q.useState(`inputGroupElement`),
    $ = Q.useState(`inline`),
    On = Q.useState(`inputInsidePopup`),
    kn = Q.useState(`inputOwnsFormValue`),
    An = en && !On && Y === dn,
    jn = l(Tn),
    { openMethod: Mn, triggerProps: Nn } = re(X),
    Pn = I(() => vn);
  Pe(On ? jn : H, nt, _n, Pn, !W, y);
  let Fn = I(() => {
      R ? (Ft.current = Z.map(St)) : Q.set(`forceMounted`, !0);
    }),
    In = I((e, t, n, r) => {
      if (t === -1) {
        if (Xt.current === Ht) return;
        Xt.current = Ht;
      } else Xt.current = { value: e, index: t };
      yn(e, ue(n, r, { index: t }));
    }),
    Ln = I((e) => {
      let t = {};
      (e.activeIndex !== void 0 && (t.activeIndex = e.activeIndex),
        e.selectedIndex !== void 0 && (t.selectedIndex = e.selectedIndex),
        Q.update(t));
      let n = e.activeIndex;
      if (n === void 0) return;
      let r = e.type || `none`;
      n === null ? In(void 0, -1, r, e.event) : In(Zt.current[n], n, r, e.event);
    }),
    Rn = I((t, n) => {
      if ((e.onInputValueChange?.(t, n), !n.isCanceled)) {
        if (((Kt.current = n.reason === p), n.reason === `input-change`)) {
          X && V !== null && Mt(null);
          let e = n.event,
            r = e.inputType;
          if (
            e.type === `compositionend` ||
            (r != null && r !== `` && r !== `insertReplacementText`)
          ) {
            let e = t.trim() !== ``;
            (e && wt(!0), (U.current = { hasQuery: e }));
            let n = Q.state.listElement;
            if (!Q.state.virtualized && n) {
              let e = Lt.current;
              for (let t of Ee(n.firstElementChild ?? n)) {
                if (!Ae(t) || (e ? !x(e, t) : t.getAttribute(`role`) === `dialog`)) break;
                if (Tt(t)) {
                  t.scrollTop = 0;
                  break;
                }
              }
            }
            e && q && Q.state.activeIndex == null && (X || $) && Q.set(`activeIndex`, 0);
          }
        } else
          n.reason === `input-clear` &&
            t === `` &&
            Q.state.inputInsidePopup &&
            (U.current = { hasQuery: !1, selection: !0 });
        sn(t);
      }
    }),
    zn = I((e) => {
      let t = !e && On && !$ && Y !== `` && (String(Y).trim() === V || Y === dn);
      (!e && (t || Y === `` || An) && wt(!1), Mt(null), t && Rn(``, N(p)));
    }),
    [Bn, Vn] = z.useState(!1),
    Hn = I((t, n) => {
      if (X === t) return;
      n.reason === `escape-key` && K && Z.length === 0 && !Gt.current && n.allowPropagation();
      let r = n,
        i = fe(r);
      if (
        (e.onOpenChange?.(t, r),
        U.current?.hasQuery && (n.reason === `input-change`) === n.isCanceled && (U.current = null),
        !n.isCanceled &&
          (t && V !== null && zn(n.reason === m),
          !t &&
            Ct &&
            (en
              ? ($ || Mt(un), un === `` && wt(!1))
              : G &&
                ($ || Mt(un),
                On && Ln({ activeIndex: null }),
                (!On || $) && Rn(``, N(p, n.event, void 0, { isItemPress: n.reason === u })))),
          t || Vn(i()),
          cn(t),
          !t &&
            On &&
            (n.reason === `focus-out` || n.reason === `outside-press`) &&
            (Ze(!0), Qe(!1), $e === `onBlur`)))
      ) {
        let e = _ === `none` ? Y : J;
        et.commit(e);
      }
    }),
    Un = I((e, t) => {
      (a?.(e, t),
        !t.isCanceled &&
          (rn(e),
          ((_ === `none` && Lt.current && we) || (en && !Q.state.inputInsidePopup)) &&
            Rn(St(e), N(t.reason, t.event))));
    }),
    Wn = I((e, t) => {
      let n = w(e),
        r = Yt.current ?? e;
      Yt.current = null;
      let i = N(u, r),
        a = g(n, `a`)?.getAttribute(`href`);
      if (a) a.startsWith(`#`) && Hn(!1, i);
      else if (G) {
        let e = Array.isArray(J) ? J : [],
          n = ot(e, t, P),
          r = n ? pt(e, t, P) : [...e, t];
        if ((Un(r, i), i.isCanceled || !(H.current && H.current.value.trim() !== ``))) return;
        if (Q.state.inputInsidePopup) {
          Rn(``, N(p, i.event, void 0, { isItemPress: !0 }));
          let e = U.current;
          e && !n && (e.toggledValue = t);
        } else Hn(!1, i);
      } else {
        if ((Un(t, i), i.isCanceled)) return;
        Hn(!1, i);
      }
    }),
    Gn = I(() => {
      let e = et.inputRef.current?.form ?? Q.state.inputElement?.form;
      e && typeof e.requestSubmit == `function` && e.requestSubmit();
    }),
    Kn = I(() => {
      if (
        (bn?.(!1),
        wt(!1),
        Mt(null),
        Ln(_ === `none` ? { activeIndex: null, selectedIndex: null } : { activeIndex: null }),
        G && H.current && H.current.value !== `` && !Kt.current && Rn(``, N(p)),
        en)
      ) {
        if (Q.state.inputInsidePopup) H.current && H.current.value !== `` && Rn(``, N(p));
        else {
          let e = St(J);
          H.current && H.current.value !== e && Rn(e, N(e === `` ? p : O));
        }
      }
    }),
    qn = z.useMemo(() => ($ && Cn ? { current: g(Cn, `[role="dialog"]`) } : Lt), [$, Cn]),
    {
      mounted: Jn,
      transitionStatus: Yn,
      forceUnmount: Xn,
    } = Me({
      open: X,
      ref: qn,
      preventUnmountOnClose: Bn,
      setPreventUnmountOnClose: Vn,
      onUnmount: Kn,
    });
  (z.useImperativeHandle(e.actionsRef, () => ({ unmount: Xn, close: () => Hn(!1, N(f)) }), [
    Xn,
    Hn,
  ]),
    ze(
      function () {
        let e = Nt.current !== null && V === null;
        if (((Nt.current = V), (X && (!e || !K)) || (X || (Qt.current = null), _ === `none`)))
          return;
        let t = K ? Z : Zt.current;
        Ln({ selectedIndex: ut(t, J, P, G) });
      },
      [X, V, J, _, G, K, Z, P, Ln],
    ),
    ze(() => {
      R && ((Zt.current = Z), (Pt.current.length = Z.length));
    }, [R, Z]),
    ze(() => {
      !X && U.current?.hasQuery && (U.current = null);
    }, [X]),
    ze(() => {
      if (!X && $ && qn.current) {
        U.current = null;
        return;
      }
      let e = K || nn ? Z : Zt.current,
        t = U.current;
      if (t) {
        let n = X || $ || Q.state.positionerElement?.hidden === !1;
        if (t.hasQuery) {
          let t = H.current;
          !q || String(Y).trim() === `` || ($ && q !== `always` && (!t || A(t.ownerDocument) !== t))
            ? (U.current = null)
            : n &&
              (e[0] !== void 0 || (!K && !nn)) &&
              (Q.set(`activeIndex`, 0), (U.current = null));
        } else if (String(Y).trim() === `` && ((U.current = null), n)) {
          let e = t.selection;
          (q === `always` && !e && Q.state.selectionMode === `none` && Q.set(`activeIndex`, 0),
            queueMicrotask(() => {
              if (
                (!Q.state.open && (!Q.state.inline || qn.current)) ||
                (H.current && H.current.value.trim() !== ``)
              )
                return;
              let n = Q.state.selectedValue,
                r = Q.state.selectionMode === `multiple`;
              if (
                r && Array.isArray(n) ? n.length > 0 : Q.state.selectionMode !== `none` && n != null
              ) {
                let e = K || nn ? Z : Zt.current,
                  i = mt(e, t.toggledValue, Q.state.isItemEqualToValue);
                Q.set(`activeIndex`, i === -1 ? ut(e, n, Q.state.isItemEqualToValue, r) : i);
              } else e ? Q.set(`activeIndex`, null) : q === `always` && Q.set(`activeIndex`, 0);
            }));
        }
      }
      if (!X && !$) return;
      let n = Q.state.activeIndex;
      if (n == null) {
        if (q === `always` && e.length > 0) {
          Q.set(`activeIndex`, 0);
          return;
        }
        In(void 0, -1, O);
        return;
      }
      if (n >= e.length) {
        (In(void 0, -1, O), Q.set(`activeIndex`, null));
        return;
      }
      let r = e[n],
        i = Xt.current.value,
        a = i !== Vt && gt(r, i, Q.state.isItemEqualToValue);
      (Xt.current.index === n && a) || In(r, n, O);
    }, [xn, q, In, nn, K, Z, $, X, qn, Q, Y]),
    ze(() => {
      Je(_ === `none` ? String(Y) !== `` : G ? Array.isArray(J) && J.length > 0 : J != null);
    }, [Je, _, Y, J, G]),
    z.useEffect(() => {
      K && q && Z.length === 0 && Ln({ activeIndex: null });
    }, [K, q, Z.length, Ln]));
  function Zn() {
    X && un !== `` && un !== String(on) && !An && wt(!0);
  }
  function Qn() {
    X && V !== null && zn(!1);
  }
  let $n = !1;
  function er() {
    !$n && Y !== dn && (($n = !0), Rn(dn, N(O)));
  }
  function tr() {
    _ !== `none` && (Ue($t), Ge(at(J, Ke.initialValue, P)), et.change(J), en && !tn && !On && er());
  }
  function nr() {
    en && !tn && !On && !Ct && er();
  }
  function rr() {
    _ === `none` && (Ue($t), Ge(Y !== Ke.initialValue), et.change(Y));
  }
  (Se(un, Zn), Se(X, Qn), Se(J, tr), Se(dn, nr), Se(R, nr), Se(Y, rr));
  let ir = it({
      open: $ ? !0 : X,
      onOpenChange: Hn,
      elements: { reference: On ? Tn : En, floating: Cn },
    }),
    ar = k ? `grid` : `listbox`,
    or = X || $,
    sr = or ? `true` : `false`,
    cr = z.useMemo(() => {
      let e = En?.tagName === `INPUT`,
        t = En == null || e,
        n = t || or,
        r = t
          ? { autoComplete: `off`, spellCheck: `false`, autoCorrect: `off`, autoCapitalize: `none` }
          : {};
      return (
        n &&
          ((r.role = `combobox`),
          (r[`aria-expanded`] = sr),
          (r[`aria-haspopup`] = ar),
          (r[`aria-controls`] = or ? wn?.id : void 0),
          (r[`aria-autocomplete`] = T ? `none` : ke)),
        { reference: r, floating: { role: `presentation` } }
      );
    }, [En, or, sr, ar, wn?.id, ke, T]),
    lr = He(ir, {
      enabled: !W && ce,
      event: `mousedown-only`,
      toggle: !1,
      touchOpenDelay: On ? 0 : 100,
      reason: Le,
    }),
    ur = ye(ir, {
      enabled: !W && !$,
      outsidePressEvent: { mouse: `sloppy`, touch: `intentional` },
      bubbles: $ ? !0 : void 0,
      outsidePress(e) {
        let t = w(e);
        return !x(Tn, t) && !x(Jt.current, t) && !x(qt.current, t) && !x(Dn, t);
      },
    }),
    dr = D(ir, {
      enabled: !W,
      id: nt,
      listRef: Pt,
      activeIndex: xn,
      selectedIndex: Sn,
      virtual: !0,
      loopFocus: he,
      allowEscape: he && !q,
      focusItemOnOpen: Ct || (_ === `none` && !q) ? !1 : `auto`,
      focusItemOnHover: me,
      resetOnPointerLeave: !de,
      orientation: k ? `horizontal` : void 0,
      rtl: tt === `rtl`,
      disabledIndices: Be,
      grid: k ? Et : void 0,
      onNavigate(e, t) {
        (t || X || ($ && e === null)) &&
          Yn !== `ending` &&
          Ln({ activeIndex: e, type: pe(t), event: t?.nativeEvent });
      },
    }),
    fr = z.useMemo(
      () =>
        Ce(
          dr.reference,
          {
            onKeyDown(e) {
              k &&
                Q.state.activeIndex == null &&
                (e.key === `ArrowLeft` || e.key === `ArrowRight`) &&
                e.preventBaseUIHandler();
            },
          },
          ur.reference,
          lr.reference,
          cr.reference,
        ),
      [dr.reference, ur.reference, lr.reference, cr.reference, k, Q],
    ),
    pr = z.useMemo(() => Ce(S, ur.floating), [ur.floating]),
    mr = z.useMemo(() => Ce(dr.floating, cr.floating), [dr.floating, cr.floating]),
    hr = z.useMemo(() => {
      let e = dr.item;
      return {
        props: e ? { ...e, onFocus: void 0 } : We,
        id: nt,
        selectionMode: _,
        disabled: W,
        readOnly: T,
        isItemEqualToValue: P,
      };
    }, [dr.item, nt, _, W, T, P]);
  (Q.useContextCallback(`setOpen`, Hn),
    Q.useContextCallback(`setInputValue`, Rn),
    Q.useContextCallback(`setSelectedValue`, Un),
    Q.useContextCallback(`setIndices`, Ln),
    Q.useContextCallback(`handleSelection`, Wn),
    Q.useContextCallback(`forceMount`, Fn),
    Q.useContextCallback(`requestSubmit`, Gn),
    Q.useContextCallback(`onOpenChangeComplete`, n),
    dt(() => {
      Q.update({
        inline: xe,
        popupProps: pr,
        listProps: mr,
        inputProps: fr,
        triggerProps: Nn,
        itemRoot: hr,
      });
    }));
  let gr = {
    id: nt,
    selectedValue: J,
    open: X,
    mounted: Jn,
    transitionStatus: Yn,
    items: vt,
    inline: xe,
    popupProps: pr,
    listProps: mr,
    inputProps: fr,
    triggerProps: Nn,
    itemRoot: hr,
    openMethod: Mn,
    selectionMode: _,
    name: $t,
    form: b,
    disabled: W,
    readOnly: T,
    required: ee,
    grid: k,
    virtualized: be,
    openOnInputClick: ce,
    itemToStringLabel: bt,
    modal: Te,
    autoHighlight: q,
    isItemEqualToValue: P,
    submitOnItemClick: Re,
    hasInputValue: tn,
  };
  ze(() => {
    Q.update({ ...gr, inputOwnsFormValue: _ === `none` && (xe || !Q.state.inputInsidePopup) });
  }, [Q, ...Object.values(gr)]);
  let _r = ve(E, et.inputRef),
    vr = z.useMemo(
      () => ({ query: un, hasItems: K, filteredItems: gn, flatFilteredValues: Z }),
      [un, K, gn, Z],
    ),
    yr = z.useMemo(() => (Array.isArray(_n) ? `` : ct(_n, _e)), [_n, _e]),
    br = G && Array.isArray(J) && J.length > 0,
    xr = G || (_ === `none` && kn) ? void 0 : $t,
    Sr = z.useMemo(
      () =>
        !G || !Array.isArray(J) || !$t
          ? null
          : J.map((e) => {
              let t = ct(e, _e);
              return (0, B.jsx)(
                `input`,
                { type: `hidden`, form: b, name: $t, value: t, disabled: W },
                t,
              );
            }),
      [G, J, b, $t, _e, W],
    ),
    Cr = (0, B.jsxs)(z.Fragment, {
      children: [
        e.children,
        (0, B.jsx)(`input`, {
          ...et.getValidationProps(W, {
            onFocus() {
              On ? Tn?.focus() : (H.current || Tn)?.focus();
            },
            onChange(e) {
              if (e.nativeEvent.defaultPrevented || W || T) return;
              let t = e.currentTarget.value,
                n = t.toLowerCase(),
                r = N(O, e.nativeEvent),
                i = () =>
                  Zt.current.findIndex(
                    (e) => ct(e, _e).toLowerCase() === n || St(e).toLowerCase() === n,
                  );
              function a() {
                if (G) return;
                if (_ === `none`) {
                  Rn(t, r);
                  return;
                }
                let e = i();
                e === -1 &&
                  (e = Zt.current.findIndex((e, t) => {
                    let r = Ft.current[t];
                    return r != null && r.toLowerCase() === n;
                  }));
                let a = e === -1 ? void 0 : Zt.current[e];
                a != null && Un?.(a, r);
              }
              (en && (Fn(), R && i() === -1 && Q.set(`forceMounted`, !0)), queueMicrotask(a));
            },
          }),
          id: nt && xr == null ? `${nt}-hidden-input` : void 0,
          form: b,
          name: xr,
          autoComplete: Ne,
          disabled: W,
          required: ee && !br,
          readOnly: T,
          value: yr,
          ref: _r,
          style: xr ? Ie : ne,
          tabIndex: -1,
          "aria-hidden": !0,
          suppressHydrationWarning: !0,
        }),
        Sr,
      ],
    });
  return (0, B.jsx)(Dt.Provider, {
    value: Q,
    children: (0, B.jsx)(Ot.Provider, {
      value: ir,
      children: (0, B.jsx)(At.Provider, {
        value: K,
        children: (0, B.jsx)(kt.Provider, {
          value: vr,
          children: (0, B.jsx)(jt.Provider, { value: Y, children: Cr }),
        }),
      }),
    }),
  });
}
function Gt(e) {
  let { multiple: t = !1, defaultValue: n, value: r, onValueChange: i, autoComplete: a, ...o } = e;
  return (0, B.jsx)(Wt, {
    ...o,
    selectionMode: t ? `multiple` : `single`,
    selectedValue: r,
    defaultSelectedValue: n,
    onSelectedValueChange: i,
    formAutoComplete: a,
  });
}
var Kt = `data-popup-side`,
  qt = `data-list-empty`,
  Jt = {
    ...y,
    ...M,
    popupSide: (e) => (e ? { [Kt]: e } : null),
    listEmpty: (e) => (e ? { [qt]: `` } : null),
  },
  Yt = z.createContext(void 0);
function Xt() {
  return z.useContext(Yt);
}
var U = z.createContext(void 0);
function Zt(e) {
  let t = z.useContext(U);
  if (t === void 0 && !e) throw Error(qe(21));
  return t;
}
var Qt = z.forwardRef(function (e, t) {
  let n = V(),
    { buttonRef: r, getButtonProps: i } = P({ native: !1 }),
    a = ve(t, r);
  function o(e) {
    n.context.setOpen(!1, N(tt, e.nativeEvent, e.currentTarget));
  }
  let s = i({ onClick: o });
  return (0, B.jsx)(`span`, { ref: a, ...s, "aria-label": `Dismiss`, tabIndex: void 0, style: Ie });
});
function W(e) {
  let t = e.useState(`mounted`),
    n = e.useState(`popupSide`),
    r = e.useState(`positionerElement`);
  return t && r ? n : null;
}
function $t() {
  return Nt().filteredItems.length === 0;
}
function G(e) {
  return e === `rtl` ? [`ArrowRight`, `ArrowLeft`] : [`ArrowLeft`, `ArrowRight`];
}
function en(e, t, n) {
  let r = e.context.listRef.current[t];
  r &&
    ((e.context.selectionEventRef.current = n),
    r.click(),
    (e.context.selectionEventRef.current = null));
}
var tn = z.forwardRef(function (e, t) {
    let { render: n, className: r, disabled: i = !1, id: a, style: o, ...s } = e,
      { state: l, disabled: u, setTouched: d, validationMode: f, validation: h } = ie(),
      { labelId: g } = k(),
      _ = Xt(),
      v = !!Zt(!0),
      y = V(),
      x = Pt(),
      S = Oe(),
      w = y.useState(`required`),
      T = y.useState(`disabled`),
      E = y.useState(`readOnly`),
      D = y.useState(`name`),
      te = y.useState(`form`),
      ne = y.useState(`selectionMode`),
      A = y.useState(`autoHighlight`),
      re = y.useState(`inputProps`),
      ae = y.useState(`triggerProps`),
      j = y.useState(`open`),
      oe = y.useState(`mounted`),
      M = y.useState(`selectedValue`),
      se = y.useState(`id`),
      ce = y.useState(`inline`),
      le = y.useState(`modal`),
      ue = !!A,
      de = W(y),
      fe = u || T || i,
      he = $t(),
      ge = ee(fe, y.context.inputRef),
      _e = v || ce,
      ve = !_e || le,
      ye = me(a ?? (_e ? void 0 : se)),
      P = v ? nt : l,
      [be, xe] = z.useState(null),
      Se = z.useRef(!1),
      Ce = z.useRef(null);
    ze(() => {
      j || (Ce.current = null);
    }, [j]);
    let we = ne === `none` && !v,
      Te = I((e) => {
        let t = v || y.state.inline;
        (t && !y.state.hasInputValue && y.context.setInputValue(``, N(O)),
          y.update({ inputElement: e, inputInsidePopup: t, inputOwnsFormValue: we }));
      }),
      Ee = v ? s : h.getValidationProps(fe, s);
    function F(e) {
      y.context.setIndices({ activeIndex: null, selectedIndex: null, type: pe(e), event: e });
    }
    let De = { ...P, open: j, disabled: fe, readOnly: E, popupSide: de, listEmpty: he };
    function ke(e) {
      if (!_) return;
      let t,
        n = _.chipsRef.current.length,
        [r] = G(S);
      return (
        e.key === r &&
          (e.currentTarget.selectionStart ?? 0) === 0 &&
          M.length > 0 &&
          (e.preventDefault(), (t = n > 0 ? n - 1 : void 0)),
        t
      );
    }
    let Ae = c(`input`, e, {
        state: De,
        ref: [t, y.context.inputRef, Te],
        props: [
          re,
          ae,
          {
            value: be ?? x,
            "aria-readonly": E || void 0,
            "aria-required": w || void 0,
            "aria-labelledby": g,
            disabled: fe,
            readOnly: E,
            required: ne === `none` ? w : void 0,
            form: te,
            ...(we && D && { name: D }),
            id: ye,
            onFocus() {
              if ((ge(!0), !ce)) return;
              let e = Ce.current;
              ((Ce.current = null),
                e != null &&
                  Object.hasOwn(y.context.valuesRef.current, e) &&
                  y.context.setIndices({ activeIndex: e }));
            },
            onBlur() {
              (d(!0), ge(!1));
              let e = y.state.activeIndex;
              if (
                (ce &&
                  e !== null &&
                  A !== `always` &&
                  ((Ce.current = e), y.context.setIndices({ activeIndex: null })),
                f === `onBlur`)
              ) {
                let e = ne === `none` ? x : M;
                h.commit(e);
              }
            },
            onCompositionStart(e) {
              Ge || ((Se.current = !0), xe(e.currentTarget.value));
            },
            onCompositionEnd(e) {
              Se.current = !1;
              let t = e.currentTarget.value;
              (xe(null), y.context.setInputValue(t, N(m, e.nativeEvent)));
            },
            onChange(e) {
              let t = e.nativeEvent,
                n = t.inputType,
                r = !n || n === `insertReplacementText`,
                i = Se.current || !r;
              function a(e) {
                !E && !fe && e && i && (y.context.setOpen(!0, N(m, t)), ue || F(t));
              }
              if (Se.current) {
                let n = e.currentTarget.value;
                (xe(n),
                  n === `` &&
                    !y.state.openOnInputClick &&
                    !y.state.inputInsidePopup &&
                    y.context.setOpen(!1, N(p, t)));
                let r = n.trim(),
                  i = ue && r !== ``;
                (a(r), j && y.state.activeIndex !== null && !i && F(t));
                return;
              }
              let o = N(m, t);
              if ((y.context.setInputValue(e.currentTarget.value, o), o.isCanceled)) return;
              let s = e.currentTarget.value === ``,
                c = N(p, t);
              (s &&
                !y.state.inputInsidePopup &&
                (ne === `single` && y.context.setSelectedValue(null, c),
                y.state.openOnInputClick || y.context.setOpen(!1, c)),
                a(e.currentTarget.value.trim()),
                j && y.state.activeIndex !== null && !ue && F(t));
            },
            onKeyDown(e) {
              if (e.ctrlKey || e.shiftKey || e.altKey || e.metaKey) return;
              if (fe || E) {
                E && e.key === `Enter` && j && y.state.activeIndex !== null && rt(e);
                return;
              }
              let t = e.currentTarget,
                n = t.scrollWidth - t.clientWidth,
                r = S === `rtl`;
              if (e.key === `Home`) {
                rt(e);
                let n = Ze && r ? t.value.length : 0;
                (t.setSelectionRange(n, n), (t.scrollLeft = 0));
                return;
              }
              if (e.key === `End`) {
                rt(e);
                let i = Ze && r ? 0 : t.value.length;
                (t.setSelectionRange(i, i), (t.scrollLeft = r ? -n : n));
                return;
              }
              if (!oe && e.key === `Escape`) {
                let t = ne === `multiple` && Array.isArray(M) ? M.length === 0 : M === null,
                  n = N($e, e.nativeEvent),
                  r = ne === `multiple` ? [] : null;
                (y.context.setInputValue(``, n),
                  y.context.setSelectedValue(r, n),
                  t || y.state.inline || n.isPropagationAllowed || e.stopPropagation());
                return;
              }
              if (
                _ &&
                e.key === `Backspace` &&
                t.value === `` &&
                Array.isArray(M) &&
                M.length > 0
              ) {
                let t = _.chipsRef.current.length,
                  n = t > 0 ? t - 1 : M.length - 1,
                  r = M.filter((e, t) => t !== n);
                (F(e.nativeEvent), y.context.setSelectedValue(r, N(O, e.nativeEvent)));
                return;
              }
              let i = ke(e);
              if (
                (i !== void 0 && _?.chipsRef.current[i]?.focus(),
                e.which !== 229 && e.key === `Enter` && j)
              ) {
                let t = y.state.activeIndex,
                  n = e.nativeEvent;
                if (t === null) {
                  if (ce) return;
                  y.context.setOpen(!1, N(O, n));
                  return;
                }
                (rt(e), en(y, t, n));
              }
            },
          },
          Ee,
        ],
        stateAttributesMapping: Jt,
      }),
      je = v ? (0, B.jsx)(C.Provider, { value: b, children: Ae }) : Ae;
    return (0, B.jsxs)(z.Fragment, {
      children: [j && ve && (0, B.jsx)(Qt, { ref: y.context.startDismissRef }), je],
    });
  }),
  K = z.forwardRef(function (e, t) {
    let {
        render: n,
        className: r,
        nativeButton: i = !0,
        disabled: a = !1,
        id: o,
        style: s,
        ...l
      } = e,
      { state: u, disabled: d, setTouched: f, validationMode: p, validation: m } = ie(),
      { labelId: h } = k(),
      g = V(),
      _ = g.useState(`selectionMode`),
      v = g.useState(`disabled`),
      y = g.useState(`readOnly`),
      b = g.useState(`required`),
      S = g.useState(`positionerElement`),
      C = g.useState(`listElement`),
      D = g.useState(`popupId`),
      ne = g.useState(`triggerProps`),
      A = g.useState(`inputInsidePopup`),
      re = g.useState(`id`),
      ae = g.useState(`labelId`),
      j = g.useState(`open`),
      oe = g.useState(`selectedValue`),
      M = g.useState(`activeIndex`),
      ue = g.useState(`selectedIndex`),
      de = g.useState(`hasSelectedValue`),
      fe = Mt(),
      pe = Pt(),
      me = se(),
      he = d || v || a,
      _e = $t(),
      ve = W(g),
      ye = z.useRef(null),
      be = ee(he, ye);
    te({ id: A ? o : void 0 });
    let xe = A ? (o ?? re) : o,
      Se = ce(h, ae),
      Ce;
    j && A ? (Ce = D ?? Lt(re)) : j && (Ce = C?.id);
    let we = z.useRef(``);
    function Te(e) {
      we.current = e.pointerType;
    }
    let { reference: Ee } = T(fe, {
        enabled: !j && !y && !v && _ === `single`,
        listRef: g.context.labelsRef,
        activeIndex: M,
        selectedIndex: ue,
        onMatch(e) {
          let t = g.context.valuesRef.current[e];
          t !== void 0 && g.context.setSelectedValue(t, N(O));
        },
      }),
      { reference: F } = He(fe, { enabled: !v, event: `mousedown` }),
      { buttonRef: De, getButtonProps: Oe } = P({ native: i, disabled: he }),
      ke = {
        ...u,
        readOnly: y,
        open: j,
        disabled: he,
        popupSide: ve,
        listEmpty: _e,
        placeholder: _ !== `none` && !de,
      },
      Ae = I((e) => {
        g.set(`triggerElement`, e);
      });
    return c(`button`, e, {
      ref: [t, De, ye, Ae],
      state: ke,
      props: [
        ne,
        F,
        Ee,
        {
          id: xe,
          tabIndex: A ? 0 : -1,
          role: A ? `combobox` : void 0,
          "aria-expanded": j,
          "aria-haspopup": A ? `dialog` : `listbox`,
          "aria-controls": Ce,
          "aria-required": (A && b) || void 0,
          "aria-readonly": (A && y) || void 0,
          "aria-labelledby": Se,
          onPointerDown: Te,
          onPointerEnter: Te,
          onFocus() {
            (be(!0), !he && me.start(0, g.context.forceMount));
          },
          onBlur(e) {
            if (!x(S, e.relatedTarget) && (f(!0), be(!1), p === `onBlur`)) {
              let e = _ === `none` ? pe : oe;
              m.commit(e);
            }
          },
          onMouseDown(e) {
            if (
              he ||
              (A || fe.set(`domReferenceElement`, e.currentTarget),
              g.context.forceMount(),
              we.current !== `touch` &&
                (g.context.inputRef.current?.focus(), A || e.preventDefault()),
              j)
            )
              return;
            let t = Ye(e.currentTarget);
            function n(e) {
              let t = g.state.triggerElement;
              if (!t) return;
              let n = w(e),
                r = g.state.positionerElement,
                i = g.state.listElement;
              x(t, n) || x(r, n) || x(i, n) || le(e, t) || g.context.setOpen(!1, N(ge, e));
            }
            A && t.addEventListener(`mouseup`, n, { once: !0 });
          },
          onKeyDown(e) {
            (e.key === `ArrowDown` || e.key === `ArrowUp`) &&
              (rt(e),
              g.context.setOpen(!0, N(E, e.nativeEvent)),
              g.context.inputRef.current?.focus());
          },
        },
        m.getValidationProps(he, l),
        Oe,
      ],
      stateAttributesMapping: Jt,
    });
  }),
  nn = z.createContext(null);
function q() {
  return z.useContext(nn);
}
function J(e) {
  let { children: t, items: n } = e,
    r = z.useMemo(() => ({ items: n }), [n]);
  return (0, B.jsx)(nn.Provider, { value: r, children: t });
}
function rn(e) {
  let { children: t } = e,
    { filteredItems: n } = Nt(),
    r = q(),
    i = r ? r.items : n;
  return (0, B.jsx)(z.Fragment, { children: i.map(t) });
}
var an = z.forwardRef(function (e, t) {
    var n;
    let { render: r, className: i, style: a, children: o, ...s } = e,
      l = V(),
      u = Mt(),
      d = !!Zt(!0),
      { filteredItems: f, hasItems: p } = Nt(),
      m = l.useState(`selectionMode`),
      h = l.useState(`grid`),
      g = l.useState(`readOnly`),
      _ = l.useState(`listProps`),
      v = l.useState(`virtualized`),
      y = l.useState(`forceMounted`),
      b = m === `multiple`,
      x = f.length === 0,
      S = I((e) => {
        l.set(`positionerElement`, e);
      }),
      C = I((e) => {
        l.set(`listElement`, e);
      }),
      w = z.useMemo(
        () => (typeof o == `function` ? (n ||= (0, B.jsx)(rn, { children: o })) : o),
        [o],
      ),
      T = { empty: x },
      ee = u.useState(`floatingId`),
      E = c(`div`, e, {
        state: T,
        ref: [t, C, d ? null : S],
        props: [
          _,
          {
            children: w,
            tabIndex: -1,
            id: ee,
            role: h ? `grid` : `listbox`,
            "aria-multiselectable": b ? `true` : void 0,
            "aria-readonly": !h && g ? !0 : void 0,
            onKeyDown(e) {
              if (!(l.state.disabled || l.state.readOnly) && e.key === `Enter`) {
                let t = l.state.activeIndex;
                if (t == null) return;
                (rt(e), en(l, t, e.nativeEvent));
              }
            },
          },
          s,
        ],
      });
    if (v) return E;
    let D = p && !y ? void 0 : l.context.labelsRef;
    return (0, B.jsx)(be, { elementsRef: l.context.listRef, labelsRef: D, children: E });
  }),
  on = z.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, children: a, ...o } = e,
      s = wt();
    return c(`div`, e, {
      ref: [t, s],
      props: [{ children: a, role: `status`, "aria-live": `polite`, "aria-atomic": !0 }, o],
    });
  }),
  Y = z.createContext(void 0);
function sn() {
  let e = z.useContext(Y);
  if (e === void 0) throw Error(qe(20));
  return e;
}
var X = z.forwardRef(function (e, t) {
    let { keepMounted: n = !1, ...r } = e,
      i = V(),
      a = i.useState(`mounted`),
      o = i.useState(`forceMounted`);
    return a || n || o
      ? (0, B.jsx)(Y.Provider, { value: n, children: (0, B.jsx)(Te, { ref: t, ...r }) })
      : null;
  }),
  cn = z.forwardRef(function (e, t) {
    let {
        render: n,
        className: r,
        anchor: i,
        positionMethod: a,
        side: o,
        align: s,
        sideOffset: c,
        alignOffset: l,
        collisionBoundary: u = `clipping-ancestors`,
        collisionPadding: d,
        arrowPadding: f,
        sticky: p,
        disableAnchorTracking: m = !1,
        collisionAvoidance: h = ke,
        style: g,
        ..._
      } = e,
      v = V(),
      y = Mt(),
      b = sn(),
      x = v.useState(`modal`),
      S = v.useState(`open`),
      C = v.useState(`mounted`),
      w = v.useState(`openMethod`),
      T = v.useState(`positionerElement`),
      ee = v.useState(`triggerElement`),
      E = v.useState(`inputElement`),
      D = v.useState(`inputGroupElement`),
      te = v.useState(`inputInsidePopup`),
      O = v.useState(`transitionStatus`),
      ne = $t(),
      k = Re({
        anchor: i ?? (te ? ee : (D ?? E)),
        floatingRootContext: y,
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
        disableAnchorTracking: m,
        keepMounted: b,
        collisionAvoidance: h,
        lazyFlip: !0,
      });
    Ue(S && x, w === `touch`, T, ee);
    let A = { open: S, side: k.side, align: k.align, anchorHidden: k.anchorHidden, empty: ne };
    ze(() => {
      v.set(`popupSide`, k.side);
    }, [v, k.side]);
    let re = I((e) => {
        v.set(`positionerElement`, e);
      }),
      ie = _e(e, A, {
        styles: k.positionerStyles,
        transitionStatus: O,
        props: _,
        refs: [t, re],
        hidden: !C,
        inert: !S,
      });
    return (0, B.jsxs)(U.Provider, {
      value: k,
      children: [C && x && (0, B.jsx)(Ke, { inert: F(!S), cutout: D ?? E ?? ee }), ie],
    });
  }),
  ln = { ...d, ...de },
  un = z.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, initialFocus: a, finalFocus: o, ...s } = e,
      l = V(),
      u = Zt(),
      d = Mt(),
      f = l.useState(`mounted`),
      p = l.useState(`open`),
      m = l.useState(`openMethod`),
      h = l.useState(`popupProps`),
      g = l.useState(`transitionStatus`),
      _ = l.useState(`inputInsidePopup`),
      y = l.useState(`inputElement`),
      b = l.useState(`modal`),
      S = l.useState(`id`),
      C = $t(),
      T = s.id ?? (_ ? Lt(S) : void 0);
    (ze(
      () => (
        l.set(`popupId`, l.context.popupRef.current?.id || T),
        () => {
          l.set(`popupId`, void 0);
        }
      ),
      [l, T],
    ),
      v({
        open: p,
        ref: l.context.popupRef,
        onComplete() {
          p && l.context.onOpenChangeComplete(!0);
        },
      }));
    let ee = {
        open: p,
        side: u.side,
        align: u.align,
        anchorHidden: u.anchorHidden,
        transitionStatus: g,
        empty: C,
      },
      E = c(`div`, e, {
        state: ee,
        ref: [t, l.context.popupRef],
        props: [
          h,
          {
            id: T,
            role: _ ? `dialog` : `presentation`,
            onFocus(e) {
              let t = w(e.nativeEvent);
              m !== `touch` &&
                (x(l.state.listElement, t) || t === e.currentTarget) &&
                l.context.inputRef.current?.focus();
            },
          },
          he(g),
          s,
        ],
        stateAttributesMapping: ln,
      }),
      D = a === void 0 ? (_ ? (e) => (e === `touch` ? l.context.popupRef.current : y) : !1) : a,
      te;
    te = o ?? (_ ? void 0 : !1);
    let O = !_ || b;
    return (0, B.jsx)(Je, {
      context: d,
      disabled: !f,
      modal: O,
      openInteractionType: m,
      initialFocus: D,
      returnFocus: te,
      getInsideElements: () => [l.context.startDismissRef.current, l.context.endDismissRef.current],
      children: (0, B.jsxs)(z.Fragment, {
        children: [E, O && (0, B.jsx)(Qt, { ref: l.context.endDismissRef })],
      }),
    });
  }),
  dn = z.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, ...a } = e;
    return c(`span`, e, { ref: t, props: [{ "aria-hidden": !0, children: `▼` }, a] });
  }),
  fn = e(L(), 1),
  pn = z.createContext(void 0),
  mn = z.createContext(!1);
function hn() {
  return z.useContext(mn);
}
function gn(e) {
  let { componentProps: t, forwardedRef: n, virtualized: r, indexFromFilter: i } = e,
    {
      render: a,
      className: o,
      style: s,
      value: l = null,
      index: u,
      disabled: d = !1,
      nativeButton: f = !1,
      ...p
    } = t,
    m = z.useRef(null),
    h = we({ guess: !0, index: u, textRef: m }),
    g = V(),
    _ = hn(),
    v = Ft(),
    {
      props: y,
      id: b,
      selectionMode: x,
      disabled: S,
      readOnly: C,
      isItemEqualToValue: w,
    } = g.useState(`itemRoot`),
    T = S || d,
    ee = x !== `none`,
    E = u ?? i ?? h.index,
    D = E !== -1,
    te = g.useState(`isActive`, E),
    O = g.useState(`isSelected`, l),
    ne = z.useRef(null),
    k = b != null && D ? `${b}-${E}` : void 0,
    A = O && ee;
  (ze(() => {
    if (!D || (!r && u == null)) return;
    let e = g.context.listRef.current;
    return (
      (e[E] = ne.current),
      () => {
        delete e[E];
      }
    );
  }, [D, r, E, u, g]),
    ze(() => {
      if (!D || v) return;
      let e = g.context.valuesRef.current;
      return (
        (e[E] = l),
        () => {
          delete e[E];
        }
      );
    }, [D, v, E, l, g]),
    ze(() => {
      if (!D || v) return;
      let e = g.state.selectedValue,
        t = g.state.selectedIndex;
      (g.state.selectionMode === `multiple` && Array.isArray(e)
        ? (t = ht(E, l, g.context.valuesRef.current, e, w, t))
        : gt(l, e, w) && (t = E),
        g.set(`selectedIndex`, t));
    }, [D, v, g, E, l, w]));
  let { getButtonProps: re, buttonRef: ie } = P({
      disabled: T,
      focusableWhenDisabled: !0,
      native: f,
      composite: !0,
    }),
    ae = { disabled: T, selected: A, highlighted: te };
  function j(e) {
    function t() {
      g.context.handleSelection(e, l);
    }
    g.state.submitOnItemClick ? (fn.flushSync(t), g.context.requestSubmit()) : t();
  }
  let oe = {
      id: k,
      role: _ ? `gridcell` : `option`,
      "aria-selected": ee ? A : void 0,
      tabIndex: void 0,
      onPointerDownCapture(e) {
        (e.isPrimary && (g.context.pointerDownItemRef.current = e.currentTarget),
          e.preventDefault());
      },
      onMouseDown(e) {
        e.preventDefault();
      },
      onClick(e) {
        T || C || j(e.nativeEvent);
      },
      onMouseUp(e) {
        let t = g.context.pointerDownItemRef.current === e.currentTarget;
        ((g.context.pointerDownItemRef.current = null),
          !(T || C || e.button !== 0 || t || !te) && j(e.nativeEvent));
      },
    },
    M = c(`div`, t, { ref: [ie, n, h.ref, ne], state: ae, props: [y, oe, p, re] }),
    se = z.useMemo(() => ({ selected: A, textRef: m }), [A, m]);
  return (0, B.jsx)(pn.Provider, { value: se, children: M });
}
function Z(e) {
  let { componentProps: t, forwardedRef: n } = e,
    r = V().useState(`isItemEqualToValue`),
    { flatFilteredValues: i } = Nt(),
    a = t.value ?? null,
    o = mt(i, a, r);
  return (0, B.jsx)(gn, {
    componentProps: t,
    forwardedRef: n,
    virtualized: !0,
    indexFromFilter: o,
  });
}
var Q = z.memo(
    z.forwardRef(function (e, t) {
      let n = V().useState(`virtualized`);
      return n && e.index == null
        ? (0, B.jsx)(Z, { componentProps: e, forwardedRef: t })
        : (0, B.jsx)(gn, {
            componentProps: e,
            forwardedRef: t,
            virtualized: n,
            indexFromFilter: void 0,
          });
    }),
  ),
  _n = z.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, children: a, ...o } = e,
      { filteredItems: s } = Nt(),
      l = V(),
      u = wt(),
      d = s.length === 0 ? a : null;
    return c(`div`, e, {
      ref: [t, l.context.emptyRef, u],
      props: [{ children: d, role: `status`, "aria-live": `polite`, "aria-atomic": !0 }, o],
    });
  }),
  vn = { ...de, ...j },
  yn = z.forwardRef(function (e, t) {
    let {
        render: n,
        className: r,
        disabled: i = !1,
        nativeButton: a = !0,
        keepMounted: o = !1,
        style: s,
        ...l
      } = e,
      { disabled: u } = ie(),
      d = V(),
      f = d.useState(`selectionMode`),
      p = d.useState(`disabled`),
      m = d.useState(`readOnly`),
      h = d.useState(`open`),
      g = d.useState(`selectedValue`),
      y = d.useState(`hasSelectionChips`),
      b = Pt(),
      x = !1;
    x = f === `none` ? b !== `` : f === `single` ? g != null : y;
    let S = u || p || i,
      { buttonRef: C, getButtonProps: w } = P({ native: a, disabled: S }),
      { mounted: T, transitionStatus: ee, setMounted: E } = _(x),
      D = { disabled: S, visible: x, open: h, transitionStatus: ee };
    v({
      open: x,
      ref: d.context.clearRef,
      onComplete() {
        x || E(!1);
      },
    });
    let te = c(`button`, e, {
      state: D,
      ref: [t, C, d.context.clearRef],
      props: [
        {
          tabIndex: -1,
          children: `x`,
          onMouseDown(e) {
            e.preventDefault();
          },
          onClick(e) {
            if (S || m) return;
            let t = pe(e);
            (d.context.setInputValue(``, N(Qe, e.nativeEvent)),
              f === `none`
                ? d.context.setIndices({ activeIndex: null, type: t, event: e.nativeEvent })
                : (d.context.setSelectedValue(Array.isArray(g) ? [] : null, N(Qe, e.nativeEvent)),
                  d.context.setIndices({
                    activeIndex: null,
                    selectedIndex: null,
                    type: t,
                    event: e.nativeEvent,
                  })),
              d.context.inputRef.current?.focus());
          },
        },
        l,
        w,
      ],
      stateAttributesMapping: vn,
    });
    return o || T ? te : null;
  }),
  bn = r(),
  xn = z.createContext({ chipsRef: null, multiple: !1 });
function Sn(e) {
  let t = (0, bn.c)(7),
    n = z.useRef(null),
    r = !!e.multiple,
    i;
  t[0] === r ? (i = t[1]) : ((i = { chipsRef: n, multiple: r }), (t[0] = r), (t[1] = i));
  let a = i,
    o;
  t[2] === e ? (o = t[3]) : ((o = (0, B.jsx)(Gt, { ...e })), (t[2] = e), (t[3] = o));
  let s;
  return (
    t[4] !== o || t[5] !== a
      ? ((s = (0, B.jsx)(xn, { value: a, children: o })), (t[4] = o), (t[5] = a), (t[6] = s))
      : (s = t[6]),
    s
  );
}
function Cn(e) {
  let t = (0, bn.c)(35),
    n,
    r,
    i,
    a,
    c,
    l,
    u;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (c = t[5]), (l = t[6]), (u = t[7]))
    : (({
        className: n,
        showTrigger: c,
        showClear: l,
        startAddon: a,
        size: i,
        unstyled: u,
        ...r
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = c),
      (t[6] = l),
      (t[7] = u));
  let d = c === void 0 || c,
    f = l !== void 0 && l,
    p = u !== void 0 && u,
    m = i ?? `default`,
    h;
  t[8] === a
    ? (h = t[9])
    : ((h =
        a &&
        (0, B.jsx)(`div`, {
          "aria-hidden": `true`,
          className: `[&_svg]:-mx-0.5 pointer-events-none absolute inset-y-0 start-px z-10 flex items-center ps-[calc(--spacing(3)-1px)] opacity-80 has-[+[data-size=sm]]:ps-[calc(--spacing(2.5)-1px)] [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4`,
          "data-slot": `combobox-start-addon`,
          children: a,
        })),
      (t[8] = a),
      (t[9] = h));
  let g =
      a &&
      `data-[size=sm]:*:data-[slot=combobox-input]:ps-[calc(--spacing(7.5)-1px)] *:data-[slot=combobox-input]:ps-[calc(--spacing(8.5)-1px)] sm:data-[size=sm]:*:data-[slot=combobox-input]:ps-[calc(--spacing(7)-1px)] sm:*:data-[slot=combobox-input]:ps-[calc(--spacing(8)-1px)]`,
    _ =
      m === `sm`
        ? `has-[+[data-slot=combobox-trigger],+[data-slot=combobox-clear]]:*:data-[slot=combobox-input]:pe-6.5`
        : `has-[+[data-slot=combobox-trigger],+[data-slot=combobox-clear]]:*:data-[slot=combobox-input]:pe-7`,
    v;
  t[10] !== n || t[11] !== g || t[12] !== _
    ? ((v = Xe(g, _, n)), (t[10] = n), (t[11] = g), (t[12] = _), (t[13] = v))
    : (v = t[13]);
  let y = p && `rounded-none bg-transparent text-sm`,
    b;
  t[14] === y ? (b = t[15]) : ((b = Xe(`has-disabled:opacity-100`, y)), (t[14] = y), (t[15] = b));
  let x;
  t[16] !== m || t[17] !== b || t[18] !== p
    ? ((x = (0, B.jsx)(Fe, { className: b, nativeInput: !0, size: m, unstyled: p })),
      (t[16] = m),
      (t[17] = b),
      (t[18] = p),
      (t[19] = x))
    : (x = t[19]);
  let S;
  t[20] !== r || t[21] !== x || t[22] !== v
    ? ((S = (0, B.jsx)(tn, { className: v, "data-slot": `combobox-input`, render: x, ...r })),
      (t[20] = r),
      (t[21] = x),
      (t[22] = v),
      (t[23] = S))
    : (S = t[23]);
  let C;
  t[24] !== d || t[25] !== m
    ? ((C =
        d &&
        (0, B.jsx)(Tn, {
          className: Xe(
            `-translate-y-1/2 absolute top-1/2 inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent opacity-80 outline-none transition-opacity pointer-coarse:after:absolute pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 hover:opacity-100 has-[+[data-slot=combobox-clear]]:hidden sm:size-7 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0`,
            m === `sm` ? `end-0` : `end-0.5`,
          ),
          children: (0, B.jsx)(dn, { "data-slot": `combobox-icon`, children: (0, B.jsx)(o, {}) }),
        })),
      (t[24] = d),
      (t[25] = m),
      (t[26] = C))
    : (C = t[26]);
  let w;
  t[27] !== f || t[28] !== m
    ? ((w =
        f &&
        (0, B.jsx)(An, {
          className: Xe(
            `-translate-y-1/2 absolute top-1/2 inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent opacity-80 outline-none transition-opacity pointer-coarse:after:absolute pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 hover:opacity-100 has-[+[data-slot=combobox-clear]]:hidden sm:size-7 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0`,
            m === `sm` ? `end-0` : `end-0.5`,
          ),
          children: (0, B.jsx)(s, {}),
        })),
      (t[27] = f),
      (t[28] = m),
      (t[29] = w))
    : (w = t[29]);
  let T;
  return (
    t[30] !== S || t[31] !== C || t[32] !== w || t[33] !== h
      ? ((T = (0, B.jsxs)(`div`, {
          className: `relative not-has-[>*.w-full]:w-fit w-full text-foreground has-disabled:opacity-64`,
          children: [h, S, C, w],
        })),
        (t[30] = S),
        (t[31] = C),
        (t[32] = w),
        (t[33] = h),
        (t[34] = T))
      : (T = t[34]),
    T
  );
}
function wn(e) {
  let t = (0, bn.c)(3),
    n;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = (0, B.jsx)(a, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute top-1.5 left-0 size-4 shrink-0 text-muted-foreground/55`,
      })),
      (t[0] = n))
    : (n = t[0]);
  let r;
  return (
    t[1] === e
      ? (r = t[2])
      : ((r = (0, B.jsx)(`div`, {
          className: `min-w-0 shrink-0 px-3 pt-2.5`,
          children: (0, B.jsxs)(`div`, {
            className: `relative -translate-y-px border-b border-border/70 pb-1.5 transition-colors focus-within:border-ring`,
            children: [
              n,
              (0, B.jsx)(Cn, {
                ...e,
                className: `flex w-full [&_input]:h-6.5 [&_input]:ps-5 [&_input]:font-sans [&_input]:leading-6.5`,
                showTrigger: !1,
                size: `sm`,
                unstyled: !0,
              }),
            ],
          }),
        })),
        (t[1] = e),
        (t[2] = r)),
    r
  );
}
function Tn(e) {
  let t = (0, bn.c)(8),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ className: r, children: n, ...i } = e), (t[0] = e), (t[1] = n), (t[2] = r), (t[3] = i));
  let a;
  return (
    t[4] !== n || t[5] !== r || t[6] !== i
      ? ((a = (0, B.jsx)(K, { className: r, "data-slot": `combobox-trigger`, ...i, children: n })),
        (t[4] = n),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function En(e) {
  let n = (0, bn.c)(27),
    r,
    i,
    a,
    o,
    s,
    c,
    l,
    u,
    d;
  n[0] === e
    ? ((r = n[1]),
      (i = n[2]),
      (a = n[3]),
      (o = n[4]),
      (s = n[5]),
      (c = n[6]),
      (l = n[7]),
      (u = n[8]),
      (d = n[9]))
    : (({
        className: o,
        children: a,
        side: l,
        sideOffset: u,
        alignOffset: r,
        align: d,
        collisionAvoidance: s,
        anchor: i,
        ...c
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
      (n[9] = d));
  let f = l === void 0 ? `bottom` : l,
    p = u === void 0 ? 4 : u,
    m = d === void 0 ? `start` : d,
    { chipsRef: h, multiple: g } = z.use(xn),
    _ = i ?? (g ? h : void 0),
    v;
  n[10] === Symbol.for(`react.memo_cache_sentinel`) ? ((v = t()), (n[10] = v)) : (v = n[10]);
  let y;
  n[11] === o
    ? (y = n[12])
    : ((y = Xe(
        `dropdown-glass relative flex max-h-full min-w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) rounded-lg shadow-[0_16px_40px_-18px_rgb(0_0_0/55%)] transition-[scale,opacity] dark:shadow-[0_18px_44px_-18px_rgb(0_0_0/80%)]`,
        o,
      )),
      (n[11] = o),
      (n[12] = y));
  let b;
  n[13] !== a || n[14] !== c
    ? ((b = (0, B.jsx)(un, {
        className: `flex min-w-0 max-h-[min(var(--available-height),23rem)] flex-1 flex-col overflow-hidden text-foreground [-webkit-app-region:no-drag]`,
        "data-slot": `combobox-popup`,
        ...c,
        children: a,
      })),
      (n[13] = a),
      (n[14] = c),
      (n[15] = b))
    : (b = n[15]);
  let x;
  n[16] !== y || n[17] !== b
    ? ((x = (0, B.jsx)(`span`, { className: y, children: b })),
      (n[16] = y),
      (n[17] = b),
      (n[18] = x))
    : (x = n[18]);
  let S;
  return (
    n[19] !== m ||
    n[20] !== r ||
    n[21] !== _ ||
    n[22] !== s ||
    n[23] !== f ||
    n[24] !== p ||
    n[25] !== x
      ? ((S = (0, B.jsx)(X, {
          container: v,
          children: (0, B.jsx)(cn, {
            align: m,
            alignOffset: r,
            anchor: _,
            collisionAvoidance: s,
            className: `z-[130] select-none`,
            "data-slot": `combobox-positioner`,
            side: f,
            sideOffset: p,
            children: x,
          }),
        })),
        (n[19] = m),
        (n[20] = r),
        (n[21] = _),
        (n[22] = s),
        (n[23] = f),
        (n[24] = p),
        (n[25] = x),
        (n[26] = S))
      : (S = n[26]),
    S
  );
}
function Dn(e) {
  let t = (0, bn.c)(15),
    n,
    r,
    i,
    a,
    o;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]))
    : (({ className: r, children: n, hideIndicator: a, selectedFill: o, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o));
  let s = (o === void 0 || o) && `data-selected:bg-foreground/[0.06]`,
    c;
  t[6] !== r || t[7] !== s
    ? ((c = Xe(
        `flex min-h-8 in-data-[side=none]:min-w-[calc(var(--anchor-width)+1.25rem)] cursor-pointer items-center rounded-sm px-2 py-1 text-base outline-none not-data-disabled:hover:bg-foreground/[0.09] data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-selected:text-foreground data-highlighted:bg-foreground/[0.09] data-highlighted:text-accent-foreground [&[data-highlighted][data-selected]]:bg-foreground/[0.09] [&[data-highlighted][data-selected]]:text-accent-foreground data-disabled:opacity-64 sm:min-h-7 sm:text-sm [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0`,
        s,
        r,
      )),
      (t[6] = r),
      (t[7] = s),
      (t[8] = c))
    : (c = t[8]);
  let l;
  t[9] === n
    ? (l = t[10])
    : ((l = (0, B.jsx)(`div`, {
        className: `flex min-w-0 flex-1 items-center gap-2 [&_svg:not([class*='text-'])]:text-muted-foreground`,
        "data-slot": `combobox-item-content`,
        children: n,
      })),
      (t[9] = n),
      (t[10] = l));
  let u;
  return (
    t[11] !== i || t[12] !== c || t[13] !== l
      ? ((u = (0, B.jsx)(Q, { className: c, "data-slot": `combobox-item`, ...i, children: l })),
        (t[11] = i),
        (t[12] = c),
        (t[13] = l),
        (t[14] = u))
      : (u = t[14]),
    u
  );
}
function $(e) {
  let t = (0, bn.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = Xe(`not-empty:p-2 text-center text-base text-muted-foreground sm:text-sm`, n)),
      (t[3] = n),
      (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, B.jsx)(_n, { className: i, "data-slot": `combobox-empty`, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function On(e) {
  let t = (0, bn.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = Xe(`not-empty:scroll-py-1 not-empty:px-1 not-empty:py-1`, n)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, B.jsx)(vt, {
          scrollbarGutter: !0,
          scrollFade: !0,
          children: (0, B.jsx)(an, { className: i, "data-slot": `combobox-list`, ...r }),
        })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function kn(e) {
  let t = (0, bn.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = Xe(`size-full min-w-0 not-empty:px-1 not-empty:py-1`, n)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, B.jsx)(an, { className: i, "data-slot": `combobox-list`, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function An(e) {
  let t = (0, bn.c)(6),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  return (
    t[3] !== n || t[4] !== r
      ? ((i = (0, B.jsx)(yn, { className: n, "data-slot": `combobox-clear`, ...r })),
        (t[3] = n),
        (t[4] = r),
        (t[5] = i))
      : (i = t[5]),
    i
  );
}
function jn(e) {
  let t = (0, bn.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = Xe(`px-3 py-2 font-medium text-muted-foreground text-xs empty:m-0 empty:p-0`, n)),
      (t[3] = n),
      (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, B.jsx)(on, { className: i, "data-slot": `combobox-status`, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
var Mn = Bt;
export {
  tn as C,
  yt as D,
  V as E,
  K as S,
  zt as T,
  cn as _,
  On as a,
  rn as b,
  wn as c,
  Mn as d,
  yn as f,
  un as g,
  dn as h,
  Dn as i,
  jn as l,
  Q as m,
  $ as n,
  kn as o,
  _n as p,
  Cn as r,
  En as s,
  Sn as t,
  Tn as u,
  X as v,
  Wt as w,
  J as x,
  an as y,
};
