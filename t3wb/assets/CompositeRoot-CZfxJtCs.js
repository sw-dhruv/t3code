import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { t as n } from "./jsx-runtime-BQExFN_X.js";
import {
  $s as r,
  Co as i,
  Da as a,
  Ea as o,
  Lo as s,
  Sa as c,
  So as l,
  ac as u,
  ba as d,
  bo as f,
  ca as p,
  cs as m,
  ha as h,
  ls as g,
  nc as _,
  rc as v,
  us as y,
  va as b,
  vo as x,
  wa as S,
  xa as C,
  xo as w,
  ya as T,
} from "./utils-1Y4QGQo8.js";
import { t as E } from "./isElementDisabled-KSuuBj8D.js";
var D = e(t(), 1),
  O = `data-composite-item-active`;
function k(e) {
  let {
      loopFocus: t = !0,
      orientation: n = `both`,
      grid: r,
      onLoop: p,
      direction: m,
      highlightedIndex: h,
      onHighlightedIndexChange: v,
      rootRef: S,
      enableHomeAndEndKeys: O = !1,
      stopEventPropagation: k,
      disabledIndices: M,
      modifierKeys: N = _,
    } = e,
    [P, F] = D.useState(0),
    I = r != null,
    L = D.useRef(null),
    R = u(L, S),
    z = D.useRef([]),
    B = D.useRef(!1),
    V = D.useRef(null),
    H = h ?? P,
    U = y((e, t = !1) => {
      if (((V.current = z.current[e] ?? null), (v ?? F)(e), t)) {
        let t = z.current[e];
        a(L.current, t, m, n);
      }
    }),
    W = y((e) => {
      if (e.size === 0) return;
      if (B.current) {
        let e = z.current,
          t = e.indexOf(V.current);
        if (t === -1) {
          let t = e[H];
          !t || i(e, H, M) ? U(A(e, M)) : (V.current = t);
        } else t !== H && U(t);
        return;
      }
      B.current = !0;
      let t = Array.from(e.keys()),
        r = t.find((e) => e?.hasAttribute(`data-composite-item-active`)) ?? null,
        o = r ? (e.get(r)?.index ?? -1) : -1;
      if (o !== -1) U(o);
      else if (i(t, H, M)) {
        let e = x(t, { disabledIndices: M });
        l(t, e) || U(e);
      }
      a(L.current, r, m, n);
    });
  g(() => {
    if (M == null || h != null || !B.current) return;
    let e = z.current;
    if (i(e, H, M)) {
      let t = x(e, { disabledIndices: M });
      l(e, t) || U(t);
    }
  }, [M, h, H, z, U]);
  let G = y((e, t, n) => (p ? p(e, t, n, z) : n)),
    K = y((e) => {
      let i = e.key === `Home` || e.key === `End`;
      if (!c.has(e.key) || (!O && i) || j(e, N) || !L.current) return;
      let a = m === `rtl`,
        u = a ? T : d,
        h = a ? d : T,
        g = n === `vertical` ? b : u,
        _ = n === `vertical` ? C : h,
        v = s(e.nativeEvent);
      if (v != null && o(v) && !E(v)) {
        let t = v.selectionStart,
          n = v.selectionEnd,
          r = v.value;
        if (
          t == null ||
          e.shiftKey ||
          t !== n ||
          (e.key !== _ && t < r.length) ||
          (e.key !== g && t > 0)
        )
          return;
      }
      let y = H,
        S = w(z, M),
        D = f(z, M);
      r != null &&
        (y = r({
          disabledIndices: M,
          elementsRef: z,
          event: e,
          highlightedIndex: H,
          loopFocus: t,
          maxIndex: D,
          minIndex: S,
          onLoop: G,
          orientation: n,
          rtl: a,
        }));
      let A = (n !== `vertical` && e.key === u) || (n !== `horizontal` && e.key === `ArrowDown`),
        P = (n !== `vertical` && e.key === h) || (n !== `horizontal` && e.key === `ArrowUp`);
      (O && (e.key === `Home` ? (y = S) : e.key === `End` && (y = D)),
        y === H &&
          (A || P) &&
          (t && y === D && A
            ? ((y = S), p && (y = p(e, H, y, z)))
            : t && y === S && P
              ? ((y = D), p && (y = p(e, H, y, z)))
              : (y = x(z.current, { startingIndex: y, decrement: P, disabledIndices: M }))),
        y !== H &&
          !l(z.current, y) &&
          (k && e.stopPropagation(),
          (I || i || A || P) && e.preventDefault(),
          U(y, !0),
          queueMicrotask(() => {
            z.current[y]?.focus();
          })));
    });
  return {
    props: {
      ref: R,
      onFocus(e) {
        let t = L.current,
          n = s(e.nativeEvent);
        t && n != null && o(n) && n.setSelectionRange(0, n.value.length);
      },
      onKeyDown: K,
    },
    highlightedIndex: H,
    onHighlightedIndexChange: U,
    elementsRef: z,
    onMapChange: W,
    relayKeyboardEvent: K,
  };
}
function A(e, t) {
  let n = -1;
  for (let r = 0; r < e.length; r += 1) {
    let a = e[r];
    if (a && !i(e, r, t)) {
      if (a.hasAttribute(`data-composite-item-active`)) return r;
      n === -1 && (n = r);
    }
  }
  return Math.max(n, 0);
}
function j(e, t) {
  for (let n of S) if (!t.includes(n) && e.getModifierState(n)) return !0;
  return !1;
}
var M = e(n(), 1);
function N(e) {
  let {
      render: t,
      className: n,
      style: i,
      refs: a = _,
      props: o = _,
      state: s = v,
      stateAttributesMapping: c,
      highlightedIndex: l,
      onHighlightedIndexChange: u,
      orientation: d,
      grid: f,
      loopFocus: g,
      onLoop: y,
      enableHomeAndEndKeys: b,
      onMapChange: x,
      stopEventPropagation: S = !0,
      rootRef: C,
      disabledIndices: w,
      modifierKeys: T,
      highlightItemOnHover: E = !1,
      tag: O = `div`,
      ...A
    } = e,
    {
      props: j,
      highlightedIndex: N,
      onHighlightedIndexChange: P,
      elementsRef: F,
      onMapChange: I,
      relayKeyboardEvent: L,
    } = k({
      grid: f,
      loopFocus: g,
      onLoop: y,
      orientation: d,
      highlightedIndex: l,
      onHighlightedIndexChange: u,
      rootRef: C,
      stopEventPropagation: S,
      enableHomeAndEndKeys: b,
      direction: h(),
      disabledIndices: w,
      modifierKeys: T,
    }),
    R = r(O, e, { state: s, ref: a, props: [j, ...o, A], stateAttributesMapping: c }),
    z = D.useMemo(
      () => ({
        highlightedIndex: N,
        onHighlightedIndexChange: P,
        highlightItemOnHover: E,
        relayKeyboardEvent: L,
      }),
      [N, P, E, L],
    );
  return (0, M.jsx)(m.Provider, {
    value: z,
    children: (0, M.jsx)(p, {
      elementsRef: F,
      onMapChange: (e) => {
        (x?.(e), I(e));
      },
      children: R,
    }),
  });
}
export { O as n, N as t };
