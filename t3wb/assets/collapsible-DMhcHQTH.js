import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import {
  $s as i,
  Ao as a,
  Bo as o,
  Go as s,
  Ho as c,
  Ko as l,
  Ls as u,
  Mo as d,
  Ns as f,
  Qs as p,
  Uo as m,
  Xs as h,
  Yo as g,
  Zo as _,
  ac as v,
  as as y,
  gs as b,
  ls as x,
  ps as S,
  sc as C,
  t as w,
  tc as T,
  us as E,
} from "./utils-1Y4QGQo8.js";
var D = e(t(), 1);
function O(e) {
  let { open: t, defaultOpen: n = !1, onOpenChange: r, disabled: i } = e,
    [a, o] = b({ controlled: t, default: n, name: `Collapsible`, state: `open` }),
    { mounted: c, setMounted: l, transitionStatus: d } = s(a, !0, !0),
    f = _(),
    [p, m] = D.useState(),
    h = p === null ? void 0 : (p ?? f),
    v = E((e) => {
      let t = !a,
        n = g(u, e.nativeEvent);
      (r(t, n), !n.isCanceled && o(t));
    });
  return D.useMemo(
    () => ({
      defaultPanelId: f,
      disabled: i,
      handleTrigger: v,
      mounted: c,
      open: a,
      panelId: h,
      setMounted: l,
      setOpen: o,
      setPanelIdState: m,
      transitionStatus: d,
    }),
    [f, i, v, c, a, h, l, o, m, d],
  );
}
var k = D.createContext(void 0);
function A() {
  let e = D.useContext(k);
  if (e === void 0) throw Error(C(15));
  return e;
}
var j = `data-open`,
  M = `data-closed`,
  N = p,
  P = `data-panel-open`,
  F = { [j]: `` },
  I = { [M]: `` },
  L = {
    open(e) {
      return e ? { [P]: `` } : null;
    },
  },
  R = {
    open(e) {
      return e ? F : I;
    },
    ...h,
  },
  z = e(r(), 1),
  B = D.forwardRef(function (e, t) {
    let {
        render: n,
        className: r,
        defaultOpen: a = !1,
        disabled: o = !1,
        onOpenChange: s,
        open: c,
        style: l,
        ...u
      } = e,
      d = E(s),
      f = O({ open: c, defaultOpen: a, onOpenChange: d, disabled: o }),
      p = D.useMemo(
        () => ({ open: f.open, disabled: f.disabled, transitionStatus: f.transitionStatus }),
        [f.open, f.disabled, f.transitionStatus],
      ),
      m = D.useMemo(() => ({ ...f, onOpenChange: d, state: p }), [f, d, p]),
      h = i(`div`, e, { state: p, ref: t, props: u, stateAttributesMapping: R });
    return (0, z.jsx)(k.Provider, { value: m, children: h });
  }),
  V = { ...L, ...h },
  H = D.forwardRef(function (e, t) {
    let { panelId: n, open: r, handleTrigger: a, state: o, disabled: s } = A(),
      { className: c, disabled: l = s, render: u, nativeButton: d = !0, style: f, ...p } = e,
      { getButtonProps: m, buttonRef: h } = y({ disabled: l, native: d });
    return i(`button`, e, {
      state: o,
      ref: [t, h],
      props: [{ "aria-controls": r ? n : void 0, "aria-expanded": r, onClick: a }, p, m],
      stateAttributesMapping: V,
    });
  }),
  U = { height: void 0, width: void 0 };
function W(e) {
  let {
      externalRef: t,
      hiddenUntilFound: n,
      id: r,
      keepMounted: i,
      mounted: s,
      onOpenChange: u,
      open: p,
      setMounted: h,
      setOpen: _,
      transitionStatus: y,
    } = e,
    b = D.useRef(null),
    S = D.useRef(null),
    [C, w] = D.useState(U),
    T = D.useRef(U),
    O = D.useRef(!1),
    k = D.useRef(p),
    A = D.useRef(!1),
    [j, M] = D.useState(!1),
    P = D.useRef(null),
    F = v(t, b),
    I = a(p),
    L = m(b),
    R = !p && !s,
    z = j ? `idle` : y,
    B = p && (k.current || A.current),
    V =
      !p && s && S.current === `css-animation` && C.height === void 0 && C.width === void 0
        ? T.current
        : C,
    H = n && R && S.current !== `css-animation`,
    W = E((e, t = !0) => {
      (t && (T.current = e), w(e));
    }),
    q = E(() => {
      (P.current?.(), (P.current = null));
    }),
    X = E((e) => {
      (q(),
        (P.current = () => {
          ((P.current = null), e());
        }));
    }),
    Z = E(() => {
      p && s && S.current === `css-animation` && (A.current = !0);
    });
  (x(() => {
    j && y !== `starting` && M(!1);
  }, [j, y]),
    D.useEffect(
      () => () => {
        (Z(), q());
      },
      [Z, q],
    ),
    x(() => {
      p || ((k.current = !1), (A.current = !1));
      let e = b.current;
      if (!e) return;
      !p && P.current && q();
      let t = K(e, B);
      if (((S.current = t), p && y === `idle` && k.current && t === `css-animation`)) {
        T.current = G(e);
        return;
      }
      if (p && y === `starting`) {
        let n = O.current;
        if (((O.current = !1), t === `none`)) {
          (W(G(e)), M(!0));
          return;
        }
        if (t === `css-transition`) {
          let t = Y(e);
          if ((W(G(e)), !n)) return t;
          let r = J(e, `transition-duration`, `0s`);
          return (X(r), M(!0), t);
        }
        W(G(e));
        let r = J(e, `animation-name`, `none`);
        if (!n) {
          r();
          return;
        }
        let i = J(e, `animation-duration`, `0s`);
        (r(), X(i), M(!0));
        return;
      }
      if (!p && s && (y === `idle` || y === `starting`)) {
        if (t === `none`) {
          (W(U, !1), h(!1));
          return;
        }
        W(G(e));
        return;
      }
      if (y !== `ending`) return;
      if (t === `none`) {
        h(!1);
        return;
      }
      let n = G(e);
      n.height > 0 || n.width > 0
        ? (W(n), t === `css-animation` && J(e, `animation-name`, `none`)())
        : h(!1);
    }, [s, p, q, W, h, X, B, y]),
    c({
      enabled: p && s && z === `idle`,
      open: !0,
      ref: b,
      onComplete() {
        p && W(U, !1);
      },
    }),
    D.useEffect(() => {
      if (p || !s || z !== `ending`) return;
      if (!b.current) {
        (h(!1), W(U, !1));
        return;
      }
      let e = new AbortController(),
        t = -1;
      function n() {
        I.current || (h(!1), W(U, !1));
      }
      return (
        (t = l.request(() => {
          L(n, e.signal);
        })),
        () => {
          (l.cancel(t), e.abort());
        }
      );
    }, [I, s, p, z, L, W, h]),
    x(() => {
      let e = b.current;
      e && n && R && e.setAttribute(`hidden`, `until-found`);
    }, [R, n]),
    D.useEffect(
      function () {
        let e = b.current;
        if (!e) return;
        let t = o.create(),
          n = -1,
          r = (r, i) => {
            t.start(0, () => {
              I.current ||
                (n = l.request(() => {
                  I.current ||
                    (r && (O.current = !1),
                    i && e.setAttribute(N, ``),
                    e.setAttribute(`hidden`, `until-found`));
                }));
            });
          },
          i = d(e, `beforematch`, (t) => {
            let n = g(f, t);
            if ((u(!0, n), n.isCanceled)) {
              r(!1, !1);
              return;
            }
            O.current = !0;
            let i = e.hasAttribute(N);
            (e.removeAttribute(N), _(!0), r(!0, i));
          });
        return () => {
          (t.clear(), l.cancel(n), i());
        };
      },
      [I, u, _],
    ));
  let Q = i || n || s || p;
  return {
    height: V.height,
    props: { ...(H ? { [N]: `` } : void 0), hidden: R, id: r },
    ref: F,
    shouldPreventOpenAnimation: B,
    shouldRender: Q,
    transitionStatus: z,
    width: V.width,
  };
}
function G(e) {
  return { height: e.scrollHeight, width: e.scrollWidth };
}
function K(e, t) {
  let n = S(e).getComputedStyle(e),
    r =
      (n.animationName
        .split(`,`)
        .map((e) => e.trim())
        .some((e) => e !== `` && e !== `none`) ||
        t) &&
      q(n.animationDuration),
    i = q(n.transitionDuration);
  return (r && i) || i ? `css-transition` : r ? `css-animation` : `none`;
}
function q(e) {
  return e
    .split(`,`)
    .map((e) => e.trim())
    .some((e) => e !== `` && Number.parseFloat(e) > 0);
}
function J(e, t, n) {
  let r = e.style.getPropertyValue(t),
    i = e.style.getPropertyPriority(t);
  return (
    e.style.setProperty(t, n),
    () => {
      r === `` ? e.style.removeProperty(t) : e.style.setProperty(t, r, i);
    }
  );
}
function Y(e) {
  let t = {
    "justify-content": e.style.justifyContent,
    "align-items": e.style.alignItems,
    "align-content": e.style.alignContent,
    "justify-items": e.style.justifyItems,
  };
  Object.keys(t).forEach((t) => {
    e.style.setProperty(t, `initial`, `important`);
  });
  function n() {
    Object.entries(t).forEach(([t, n]) => {
      n === `` ? e.style.removeProperty(t) : e.style.setProperty(t, n);
    });
  }
  let r = l.request(n);
  return () => {
    (l.cancel(r), n());
  };
}
var X = `--collapsible-panel-height`,
  Z = `--collapsible-panel-width`,
  Q = D.forwardRef(function (e, t) {
    let { className: n, hiddenUntilFound: r, keepMounted: a, render: o, id: s, style: c, ...l } = e,
      {
        defaultPanelId: u,
        mounted: d,
        onOpenChange: f,
        open: p,
        setMounted: m,
        setPanelIdState: h,
        setOpen: g,
        state: _,
        transitionStatus: v,
      } = A(),
      y = r ?? !1,
      b = a ?? !1,
      S = s || void 0,
      C = S ?? u;
    x(
      () => (
        h((e) => S ?? (e === null ? void 0 : e)),
        () => {
          h((e) => (e === S ? null : e));
        }
      ),
      [S, h],
    );
    let {
        height: w,
        props: E,
        ref: D,
        shouldPreventOpenAnimation: O,
        shouldRender: k,
        transitionStatus: j,
        width: M,
      } = W({
        externalRef: t,
        hiddenUntilFound: y,
        id: C,
        keepMounted: b,
        mounted: d,
        onOpenChange: f,
        open: p,
        setMounted: m,
        setOpen: g,
        transitionStatus: v,
      }),
      N = { ..._, transitionStatus: j },
      P = T(c, N),
      F = i(
        `div`,
        { ...e, style: void 0 },
        {
          state: N,
          ref: D,
          props: [
            E,
            {
              style: {
                [X]: w === void 0 ? `auto` : `${w}px`,
                [Z]: M === void 0 ? `auto` : `${M}px`,
              },
            },
            l,
            P ? { style: P } : void 0,
            O ? { style: { animationName: `none` } } : void 0,
          ],
          stateAttributesMapping: R,
        },
      );
    return k ? F : null;
  }),
  $ = n();
function ee(e) {
  let t = (0, $.c)(4),
    n;
  t[0] === e ? (n = t[1]) : (({ ...n } = e), (t[0] = e), (t[1] = n));
  let r;
  return (
    t[2] === n
      ? (r = t[3])
      : ((r = (0, z.jsx)(B, { "data-slot": `collapsible`, ...n })), (t[2] = n), (t[3] = r)),
    r
  );
}
function te(e) {
  let t = (0, $.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n ? (i = t[4]) : ((i = w(`cursor-pointer`, n)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, z.jsx)(H, { className: i, "data-slot": `collapsible-trigger`, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function ne(e) {
  let t = (0, $.c)(10),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ className: n, animate: i, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r), (t[3] = i));
  let a =
      (i === void 0 || i) &&
      `h-(--collapsible-panel-height) transition-[height] duration-200 motion-reduce:transition-none data-ending-style:h-0 data-starting-style:h-0 data-open:data-ending-style:[height:var(--collapsible-panel-height)]`,
    o;
  t[4] !== n || t[5] !== a
    ? ((o = w(`overflow-hidden`, a, n)), (t[4] = n), (t[5] = a), (t[6] = o))
    : (o = t[6]);
  let s;
  return (
    t[7] !== r || t[8] !== o
      ? ((s = (0, z.jsx)(Q, { className: o, "data-slot": `collapsible-panel`, ...r })),
        (t[7] = r),
        (t[8] = o),
        (t[9] = s))
      : (s = t[9]),
    s
  );
}
export { ne as n, te as r, ee as t };
