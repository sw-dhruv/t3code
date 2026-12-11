import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import {
  $s as i,
  Io as a,
  Lo as o,
  Mo as s,
  Vo as c,
  Wo as l,
  Zo as u,
  ha as d,
  ic as f,
  ls as p,
  ns as m,
  sc as h,
  t as g,
  us as _,
} from "./utils-1Y4QGQo8.js";
import { a as v, i as y, n as b, t as x } from "./CSPContext-ChPmjJFv.js";
var S = e(t(), 1),
  C = S.createContext(void 0);
function w() {
  let e = S.useContext(C);
  if (e === void 0) throw Error(h(53));
  return e;
}
function T(e, t, n) {
  if (!e) return 0;
  let r = getComputedStyle(e),
    i = `${t}${n === `x` ? `Inline` : `Block`}`,
    a = parseFloat(r[`${i}Start`]);
  return n === `x` && t === `margin` ? a * 2 : a + parseFloat(r[`${i}End`]);
}
var E = `data-has-overflow-x`,
  D = `data-has-overflow-y`,
  O = `data-overflow-x-start`,
  k = `data-overflow-x-end`,
  A = `data-overflow-y-start`,
  j = `data-overflow-y-end`,
  M = (e) => (t) => (t ? { [e]: `` } : null),
  N = {
    hasOverflowX: M(E),
    hasOverflowY: M(D),
    overflowXStart: M(O),
    overflowXEnd: M(k),
    overflowYStart: M(A),
    overflowYEnd: M(j),
    cornerHidden: () => null,
  },
  P = `--scroll-area-corner-height`,
  ee = `--scroll-area-corner-width`,
  F = `data-orientation`,
  I = e(r(), 1),
  L = { x: 0, y: 0 },
  R = { width: 0, height: 0 },
  z = { xStart: !1, xEnd: !1, yStart: !1, yEnd: !1 },
  te = { x: !0, y: !0, corner: !0 },
  B = S.forwardRef(function (e, t) {
    let { render: n, className: r, overflowEdgeThreshold: o, style: s, ...l } = e,
      { xStart: d, xEnd: f, yStart: p, yEnd: m } = V(o),
      h = u(),
      g = c(),
      v = c(),
      { nonce: y, disableStyleElements: w } = x(),
      [E, D] = S.useState(!1),
      [O, k] = S.useState(!1),
      [A, j] = S.useState(!1),
      [M, B] = S.useState(!1),
      [H, U] = S.useState(!1),
      [W, ne] = S.useState(R),
      [re, ie] = S.useState(R),
      [G, ae] = S.useState(z),
      [K, oe] = S.useState(te),
      se = S.useRef(null),
      q = S.useRef(null),
      J = S.useRef(null),
      ce = S.useRef(null),
      Y = S.useRef(null),
      X = S.useRef(null),
      le = S.useRef(null),
      Z = S.useRef(null),
      ue = S.useRef(0),
      Q = S.useRef(0),
      de = S.useRef(0),
      fe = S.useRef(0),
      $ = S.useRef(`vertical`),
      pe = S.useRef(L),
      me = S.useRef(null);
    function he(e) {
      let t = e ? j : k,
        n = e ? g : v;
      (t(!0),
        n.start(500, () => {
          t(!1);
        }));
    }
    let ge = _((e) => {
        let t = e.x - pe.current.x,
          n = e.y - pe.current.y;
        ((pe.current = e), n !== 0 && he(!0), t !== 0 && he(!1));
      }),
      _e = _(() => {
        let e = q.current;
        e &&
          me.current === null &&
          ((me.current = e.style.scrollSnapType), (e.style.scrollSnapType = `none`));
      }),
      ve = _((e) => {
        if (
          e.button !== 0 ||
          (Z.current !== null &&
            ($.current === `vertical` ? Y.current : X.current)?.hasPointerCapture(Z.current))
        )
          return;
        ((Z.current = e.pointerId),
          (ue.current = e.clientY),
          (Q.current = e.clientX),
          ($.current = e.currentTarget.getAttribute(F)));
        let t = q.current;
        (t && ((de.current = t.scrollTop), (fe.current = t.scrollLeft), _e()),
          ($.current === `vertical` ? Y.current : X.current)?.setPointerCapture(e.pointerId));
      }),
      ye = _((e) => {
        if (e.pointerId !== Z.current) return;
        ((Z.current = null),
          ($.current === `vertical` ? j : k)(!1),
          me.current !== null &&
            (q.current && (q.current.style.scrollSnapType = me.current), (me.current = null)));
        let t = $.current === `vertical` ? Y.current : X.current;
        t?.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId);
      }),
      be = _((e) => {
        if (e.pointerId !== Z.current) return;
        if (e.buttons % 2 == 0) {
          ye(e);
          return;
        }
        let t = q.current;
        if (!t) return;
        let n = $.current === `vertical`,
          r = n ? Y.current : X.current,
          i = n ? J.current : ce.current;
        if (!r || !i) return;
        let a = n ? `y` : `x`,
          o = T(i, `padding`, a),
          s = T(r, `margin`, a),
          c = n ? r.offsetHeight : r.offsetWidth,
          l = (n ? i.offsetHeight : i.offsetWidth) - c - o - s,
          u = n ? e.clientY - ue.current : e.clientX - Q.current,
          d = l <= 0 ? 0 : u / l,
          f = n ? t.scrollHeight : t.scrollWidth,
          p = n ? t.clientHeight : t.clientWidth,
          m = (n ? de.current : fe.current) + d * (f - p);
        (n ? (t.scrollTop = m) : (t.scrollLeft = m), e.preventDefault(), he(n));
      });
    function xe(e) {
      B(e.pointerType === `touch`);
    }
    function Se(e) {
      if ((xe(e), e.pointerType !== `touch`)) {
        let t = a(se.current, e.target);
        D(t);
      }
    }
    let Ce = S.useMemo(
        () => ({
          scrolling: O || A,
          hasOverflowX: !K.x,
          hasOverflowY: !K.y,
          overflowXStart: G.xStart,
          overflowXEnd: G.xEnd,
          overflowYStart: G.yStart,
          overflowYEnd: G.yEnd,
          cornerHidden: K.corner,
        }),
        [O, A, K.x, K.y, K.corner, G],
      ),
      we = {
        role: `presentation`,
        onPointerEnter: Se,
        onPointerMove: Se,
        onPointerDown: xe,
        onPointerLeave() {
          D(!1);
        },
        style: { position: `relative`, [P]: `${W.height}px`, [ee]: `${W.width}px` },
      },
      Te = i(`div`, e, { state: Ce, ref: [t, se], props: [we, l], stateAttributesMapping: N }),
      Ee = S.useMemo(
        () => ({
          handlePointerDown: ve,
          handlePointerMove: be,
          handlePointerUp: ye,
          handleScroll: ge,
          disableViewportSnap: _e,
          cornerSize: W,
          setCornerSize: ne,
          thumbSize: re,
          setThumbSize: ie,
          hasMeasuredScrollbar: H,
          setHasMeasuredScrollbar: U,
          touchModality: M,
          cornerRef: le,
          scrollingX: O,
          scrollingY: A,
          hovering: E,
          setHovering: D,
          viewportRef: q,
          scrollbarYRef: J,
          scrollbarXRef: ce,
          thumbYRef: Y,
          thumbXRef: X,
          rootId: h,
          hiddenState: K,
          setHiddenState: oe,
          overflowEdges: G,
          setOverflowEdges: ae,
          viewportState: Ce,
          overflowEdgeThreshold: { xStart: d, xEnd: f, yStart: p, yEnd: m },
        }),
        [ve, be, ye, ge, _e, W, re, H, M, O, A, E, h, K, G, Ce, d, f, p, m],
      );
    return (0, I.jsxs)(C.Provider, { value: Ee, children: [!w && b.getElement(y), Te] });
  });
function V(e) {
  let t = typeof e == `number` ? { xStart: e, xEnd: e, yStart: e, yEnd: e } : e;
  return {
    xStart: Math.max(0, t?.xStart || 0),
    xEnd: Math.max(0, t?.xEnd || 0),
    yStart: Math.max(0, t?.yStart || 0),
    yEnd: Math.max(0, t?.yEnd || 0),
  };
}
var H = S.createContext(void 0),
  U = `--scroll-area-overflow-x-start`,
  W = `--scroll-area-overflow-x-end`,
  ne = `--scroll-area-overflow-y-start`,
  re = `--scroll-area-overflow-y-end`,
  ie = `--scroll-area-thumb-height`,
  G = `--scroll-area-thumb-width`,
  ae = [U, W, ne, re],
  K = !1;
function oe() {
  K ||
    m ||
    (typeof CSS < `u` &&
      `registerProperty` in CSS &&
      ae.forEach((e) => {
        try {
          CSS.registerProperty({ name: e, syntax: `<length>`, inherits: !1, initialValue: `0px` });
        } catch {}
      }),
    (K = !0));
}
var se = S.forwardRef(function (e, t) {
  let { render: n, className: r, style: a, ...o } = e,
    {
      viewportRef: s,
      scrollbarYRef: u,
      scrollbarXRef: m,
      thumbYRef: h,
      thumbXRef: g,
      cornerRef: v,
      cornerSize: x,
      setCornerSize: C,
      setThumbSize: E,
      rootId: D,
      setHiddenState: O,
      hiddenState: k,
      setHasMeasuredScrollbar: A,
      handleScroll: j,
      touchModality: M,
      setHovering: P,
      setOverflowEdges: ee,
      overflowEdgeThreshold: F,
      viewportState: L,
    } = w(),
    R = d(),
    z = S.useRef(!0),
    te = S.useRef([NaN, NaN, NaN, NaN]),
    B = c(),
    V = c(),
    U = _(() => {
      let e = s.current,
        t = u.current,
        n = m.current,
        r = h.current,
        i = g.current,
        a = v.current;
      if (!e) return;
      let o = e.scrollHeight,
        c = e.scrollWidth,
        l = e.clientHeight,
        d = e.clientWidth,
        f = e.scrollTop,
        p = e.scrollLeft,
        _ = te.current,
        b = Number.isNaN(_[0]);
      if (((_[0] = l), (_[1] = o), (_[2] = d), (_[3] = c), b && A(!0), o === 0 || c === 0)) return;
      let S = q(e),
        w = S.y,
        D = S.x,
        k = d / c,
        j = l / o,
        M = Math.max(0, c - d),
        N = Math.max(0, o - l),
        P = 0,
        I = 0;
      D || ((P = y(R === `rtl` ? -p : p, M)), (I = M - P));
      let L = w ? 0 : y(f, N),
        z = w ? 0 : N - L,
        B = D ? 0 : d,
        V = w ? 0 : l,
        H = 0,
        U = 0;
      !D && !w && ((H = t?.offsetWidth || 0), (U = n?.offsetHeight || 0));
      let W = x.width === 0 && x.height === 0,
        ne = W ? H : 0,
        re = W ? U : 0,
        K = T(n, `padding`, `x`),
        oe = T(t, `padding`, `y`),
        se = T(i, `margin`, `x`),
        Y = T(r, `margin`, `y`),
        X = B - K - se,
        le = V - oe - Y,
        Z = n ? Math.min(n.offsetWidth - ne, X) : X,
        ue = t ? Math.min(t.offsetHeight - re, le) : le,
        Q = Math.max(16, Z * k),
        de = Math.max(16, ue * j);
      if ((E((e) => J(e, { width: Q, height: de })), t && r)) {
        let e = ce(r, ie, f, N, o, de, t.offsetHeight - de - oe - Y);
        r.style.transform = `translate3d(0,${e}px,0)`;
      }
      if (n && i) {
        let e = n.offsetWidth - Q - K - se,
          t = ce(i, G, R === `rtl` ? -p : p, M, c, Q, e);
        i.style.transform = `translate3d(${R === `rtl` ? -t : t}px,0,0)`;
      }
      let fe = [P, I, L, z];
      (ae.forEach((t, n) => {
        e.style.setProperty(t, `${fe[n]}px`);
      }),
        a && C((e) => J(e, { width: H, height: U })),
        O((e) => J(e, S)));
      let $ = {
        xStart: !D && P > F.xStart,
        xEnd: !D && I > F.xEnd,
        yStart: !w && L > F.yStart,
        yEnd: !w && z > F.yEnd,
      };
      ee((e) => J(e, $));
    });
  (p(() => {
    oe();
  }, []),
    p(() => {
      queueMicrotask(U);
    }, [U, k, R, F.xStart, F.xEnd, F.yStart, F.yEnd]),
    p(() => {
      s.current?.matches(`:hover`) && P(!0);
    }, [s, P]),
    p(() => {
      let e = s.current;
      if (typeof ResizeObserver > `u` || !e) return;
      let t = !1,
        n = new ResizeObserver(() => {
          if (!t) {
            t = !0;
            let n = te.current;
            if (
              n[0] === e.clientHeight &&
              n[1] === e.scrollHeight &&
              n[2] === e.clientWidth &&
              n[3] === e.scrollWidth
            )
              return;
          }
          U();
        });
      return (
        n.observe(e),
        V.start(0, () => {
          let t = l(e, { subtree: !0 });
          t.length !== 0 &&
            Promise.allSettled(t.map((e) => e.finished.then(f)))
              .then(U)
              .catch(() => {});
        }),
        () => {
          (n.disconnect(), V.clear());
        }
      );
    }, [U, s, V]));
  function W() {
    z.current = !1;
  }
  let ne = {
      ...(D && { "data-id": `${D}-viewport` }),
      tabIndex: k.x && k.y ? -1 : 0,
      className: b.className,
      style: { overflow: `scroll` },
      onScroll() {
        s.current &&
          (U(),
          (M || !z.current) && j({ x: s.current.scrollLeft, y: s.current.scrollTop }),
          B.start(100, () => {
            z.current = !0;
          }));
      },
      onWheel: W,
      onPointerMove: W,
      onPointerEnter: W,
      onKeyDown: W,
    },
    re = i(`div`, e, { ref: [t, s], state: L, props: [ne, o], stateAttributesMapping: N }),
    K = S.useMemo(() => ({ computeThumbPosition: U }), [U]);
  return (0, I.jsx)(H.Provider, { value: K, children: re });
});
function q(e) {
  let t = e.clientHeight >= e.scrollHeight,
    n = e.clientWidth >= e.scrollWidth;
  return { y: t, x: n, corner: t || n };
}
function J(e, t) {
  for (let n in t) if (e[n] !== t[n]) return t;
  return e;
}
function ce(e, t, n, r, i, a, o) {
  let s = v(n, 0, r),
    c = n - s,
    l = Math.max(16, (a * i) / (i + Math.abs(c)));
  return (e.style.setProperty(t, c ? `${l}px` : ``), (r ? (s / r) * o : 0) + (c > 0 ? a - l : 0));
}
var Y = S.createContext(void 0);
function X() {
  let e = S.useContext(Y);
  if (e === void 0) throw Error(h(54));
  return e;
}
var le = S.forwardRef(function (e, t) {
    let {
        render: n,
        className: r,
        orientation: c = `vertical`,
        keepMounted: l = !1,
        style: u,
        ...f
      } = e,
      {
        hovering: p,
        scrollingX: m,
        scrollingY: h,
        hiddenState: g,
        scrollbarYRef: _,
        scrollbarXRef: v,
        viewportRef: y,
        thumbYRef: b,
        thumbXRef: x,
        handlePointerDown: C,
        handlePointerUp: E,
        handleScroll: D,
        disableViewportSnap: O,
        rootId: k,
        thumbSize: A,
        hasMeasuredScrollbar: j,
        viewportState: M,
      } = w(),
      F = c === `vertical`,
      L = { ...M, hovering: p, scrolling: F ? h : m, orientation: c },
      R = d(),
      z = !j && !l,
      te = F ? g.y : g.x,
      B = l || !te;
    S.useEffect(() => {
      if (!B) return;
      let e = y.current,
        t = F ? _.current : v.current;
      if (!t) return;
      function n(t) {
        if (!e || t.ctrlKey) return;
        let n = !F,
          r = n ? `scrollLeft` : `scrollTop`,
          i = n ? t.deltaX : t.deltaY;
        if (i === 0) return;
        let a = n ? e.scrollWidth - e.clientWidth : e.scrollHeight - e.clientHeight,
          o = n && R === `rtl` ? -a : 0,
          s = n && R === `rtl` ? 0 : a,
          c = e[r];
        (c <= o && i < 0) ||
          (c >= s && i > 0) ||
          (t.preventDefault(),
          (e[r] = Math.min(s, Math.max(o, c + i))),
          D({ x: e.scrollLeft, y: e.scrollTop }));
      }
      return s(t, `wheel`, n, { passive: !1 });
    }, [R, D, F, v, _, B, y]);
    let V = {
        ...(k && { "data-id": `${k}-scrollbar` }),
        "aria-hidden": !0,
        onPointerDown(e) {
          if (e.button !== 0) return;
          let t = o(e.nativeEvent),
            n = F ? b.current : x.current;
          if (n && a(n, t)) return;
          let r = y.current;
          if (!r) return;
          let i = F ? _.current : v.current;
          if (!n || !i) return;
          let s = F ? `y` : `x`,
            c = T(n, `margin`, s),
            l = T(i, `padding`, s),
            u = F ? n.offsetHeight : n.offsetWidth,
            d = i.getBoundingClientRect(),
            f = F ? e.clientY - d.top - u / 2 - l + c / 2 : e.clientX - d.left - u / 2 - l + c / 2,
            p = F ? r.scrollHeight : r.scrollWidth,
            m = F ? r.clientHeight : r.clientWidth,
            h = (F ? i.offsetHeight : i.offsetWidth) - u - l - c;
          if (h <= 0) return;
          let g = f / h,
            S = p - m;
          (O(),
            F ? (r.scrollTop = g * S) : (r.scrollLeft = R === `rtl` ? -(1 - g) * S : g * S),
            D({ x: r.scrollLeft, y: r.scrollTop }),
            C(e));
        },
        onMouseDown(e) {
          e.preventDefault();
        },
        onPointerUp: E,
        onPointerCancel: E,
        style: {
          position: `absolute`,
          touchAction: `none`,
          WebkitUserSelect: `none`,
          userSelect: `none`,
          visibility: z ? `hidden` : void 0,
          ...(F
            ? { top: 0, bottom: `var(${P})`, insetInlineEnd: 0, [ie]: `${A.height}px` }
            : {
                insetInlineStart: 0,
                insetInlineEnd: `var(${ee})`,
                bottom: 0,
                [G]: `${A.width}px`,
              }),
        },
      },
      H = i(`div`, e, { ref: [t, F ? _ : v], state: L, props: [V, f], stateAttributesMapping: N });
    return B ? (0, I.jsx)(Y.Provider, { value: c, children: H }) : null;
  }),
  Z = S.forwardRef(function (e, t) {
    let { render: n, className: r, style: a, ...o } = e,
      {
        thumbYRef: s,
        thumbXRef: c,
        handlePointerDown: l,
        handlePointerMove: u,
        handlePointerUp: d,
        scrollingX: f,
        scrollingY: p,
        hasMeasuredScrollbar: m,
      } = w(),
      h = X(),
      g = h === `vertical`;
    return i(`div`, e, {
      ref: [t, g ? s : c],
      state: { scrolling: g ? p : f, orientation: h },
      props: [
        {
          onPointerDown: l,
          onPointerMove: u,
          onPointerUp: d,
          onPointerCancel: d,
          style: {
            visibility: m ? void 0 : `hidden`,
            ...(g
              ? { height: `var(--scroll-area-thumb-height)` }
              : { width: `var(--scroll-area-thumb-width)` }),
          },
        },
        o,
      ],
    });
  }),
  ue = S.forwardRef(function (e, t) {
    let { render: n, className: r, style: a, ...o } = e,
      { cornerRef: s, cornerSize: c, hiddenState: l } = w(),
      u = i(`div`, e, {
        ref: [t, s],
        props: [
          {
            "aria-hidden": !0,
            style: {
              position: `absolute`,
              bottom: 0,
              insetInlineEnd: 0,
              width: c.width,
              height: c.height,
            },
          },
          o,
        ],
      });
    return l.corner ? null : u;
  }),
  Q = n();
function de({ top: e, bottom: t }) {
  if (e || t)
    return g(
      `virtualized-scroll-fade [--fade-size:1.5rem]`,
      e &&
        t &&
        `[--virtualized-scroll-fade-mask:linear-gradient(to_bottom,transparent,black_var(--fade-size),black_calc(100%-var(--fade-size)),transparent)]`,
      e &&
        !t &&
        `[--virtualized-scroll-fade-mask:linear-gradient(to_bottom,transparent,black_var(--fade-size))]`,
      !e &&
        t &&
        `[--virtualized-scroll-fade-mask:linear-gradient(to_bottom,black_calc(100%-var(--fade-size)),transparent)]`,
    );
}
function fe(e) {
  let t = (0, Q.c)(34),
    n,
    r,
    i,
    a,
    o,
    s,
    c,
    l,
    u,
    d;
  t[0] === e
    ? ((n = t[1]),
      (r = t[2]),
      (i = t[3]),
      (a = t[4]),
      (o = t[5]),
      (s = t[6]),
      (c = t[7]),
      (l = t[8]),
      (u = t[9]),
      (d = t[10]))
    : (({
        className: r,
        children: n,
        scrollFade: a,
        scrollFadePadding: o,
        scrollbarGutter: s,
        hideScrollbars: c,
        chainVerticalScroll: l,
        radius: u,
        viewportTabIndex: d,
        ...i
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l),
      (t[9] = u),
      (t[10] = d));
  let f = a !== void 0 && a,
    p = o === void 0 || o,
    m = s !== void 0 && s,
    h = c !== void 0 && c,
    _ = l !== void 0 && l,
    v = (u === void 0 ? `inherit` : u) === `none` ? `rounded-none` : `rounded-[inherit]`,
    y;
  t[11] !== r || t[12] !== v
    ? ((y = g(`relative size-full min-h-0 overflow-hidden`, v, r)),
      (t[11] = r),
      (t[12] = v),
      (t[13] = y))
    : (y = t[13]);
  let b;
  t[14] === d ? (b = t[15]) : ((b = d === void 0 ? {} : { tabIndex: d }), (t[14] = d), (t[15] = b));
  let x = _ && `overscroll-y-auto`,
    S =
      f &&
      `mask-t-from-[calc(100%-min(var(--fade-size),var(--scroll-area-overflow-y-start)))] mask-b-from-[calc(100%-min(var(--fade-size),var(--scroll-area-overflow-y-end)))] mask-l-from-[calc(100%-min(var(--fade-size),var(--scroll-area-overflow-x-start)))] mask-r-from-[calc(100%-min(var(--fade-size),var(--scroll-area-overflow-x-end)))] focus-visible:mask-none [--fade-size:1.5rem]`,
    C = f && p && `scroll-p-[var(--fade-size)]`,
    w = f && !p && `has-focus-visible:mask-none`,
    T = m && `scrollbar-gutter-stable`,
    E = h && `[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`,
    D;
  t[16] !== x || t[17] !== S || t[18] !== C || t[19] !== w || t[20] !== T || t[21] !== E
    ? ((D = g(
        `h-full max-h-[inherit] overflow-auto overscroll-contain rounded-[inherit] outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-has-overflow-x:overscroll-x-contain`,
        x,
        S,
        C,
        w,
        T,
        E,
      )),
      (t[16] = x),
      (t[17] = S),
      (t[18] = C),
      (t[19] = w),
      (t[20] = T),
      (t[21] = E),
      (t[22] = D))
    : (D = t[22]);
  let O;
  t[23] !== n || t[24] !== D || t[25] !== b
    ? ((O = (0, I.jsx)(se, {
        ...b,
        className: D,
        "data-slot": `scroll-area-viewport`,
        children: n,
      })),
      (t[23] = n),
      (t[24] = D),
      (t[25] = b),
      (t[26] = O))
    : (O = t[26]);
  let k;
  t[27] === h
    ? (k = t[28])
    : ((k =
        !h &&
        (0, I.jsxs)(I.Fragment, {
          children: [
            (0, I.jsx)($, { orientation: `vertical` }),
            (0, I.jsx)($, { orientation: `horizontal` }),
            (0, I.jsx)(ue, { "data-slot": `scroll-area-corner` }),
          ],
        })),
      (t[27] = h),
      (t[28] = k));
  let A;
  return (
    t[29] !== i || t[30] !== O || t[31] !== k || t[32] !== y
      ? ((A = (0, I.jsxs)(B, { className: y, ...i, children: [O, k] })),
        (t[29] = i),
        (t[30] = O),
        (t[31] = k),
        (t[32] = y),
        (t[33] = A))
      : (A = t[33]),
    A
  );
}
function $(e) {
  let t = (0, Q.c)(11),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ className: n, orientation: i, ...r } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i));
  let a = i === void 0 ? `vertical` : i,
    o;
  t[4] === n
    ? (o = t[5])
    : ((o = g(
        `flex opacity-0 transition-opacity delay-300 data-[orientation=horizontal]:mx-1 data-[orientation=horizontal]:mb-px data-[orientation=horizontal]:h-1.5 data-[orientation=vertical]:my-1 data-[orientation=vertical]:mr-px data-[orientation=vertical]:w-1.5 data-[orientation=horizontal]:flex-col data-hovering:opacity-100 data-scrolling:opacity-100 data-hovering:delay-0 data-scrolling:delay-0 data-hovering:duration-100 data-scrolling:duration-100`,
        n,
      )),
      (t[4] = n),
      (t[5] = o));
  let s;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, I.jsx)(Z, {
        className: `relative flex-1 rounded-full bg-[var(--app-scrollbar-thumb)] transition-colors hover:bg-[var(--app-scrollbar-thumb-hover)]`,
        "data-slot": `scroll-area-thumb`,
      })),
      (t[6] = s))
    : (s = t[6]);
  let c;
  return (
    t[7] !== a || t[8] !== r || t[9] !== o
      ? ((c = (0, I.jsx)(le, {
          className: o,
          "data-slot": `scroll-area-scrollbar`,
          orientation: a,
          ...r,
          children: s,
        })),
        (t[7] = a),
        (t[8] = r),
        (t[9] = o),
        (t[10] = c))
      : (c = t[10]),
    c
  );
}
export { de as n, fe as t };
