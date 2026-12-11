import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { t as i } from "./observeResize-CTGknFBf.js";
var a = n(),
  o = e(t(), 1),
  s = e(r(), 1);
function c(e) {
  let t = (0, a.c)(24),
    n = (0, o.useRef)(null),
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`) ? ((r = new Map()), (t[0] = r)) : (r = t[0]);
  let c = (0, o.useRef)(r),
    [d, f] = (0, o.useState)(0),
    [p, m] = (0, o.useState)(0),
    [h, g] = (0, o.useState)(6),
    _,
    v;
  (t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = () => {
        let e = n.current;
        if (!e) return;
        let t,
          r = i(e, (e) => {
            let [n] = e;
            if (!n) return;
            let r = n.contentRect.width;
            (f(r), clearTimeout(t), (t = setTimeout(() => m(r), 150)));
          });
        return () => {
          (clearTimeout(t), r());
        };
      }),
      (v = []),
      (t[1] = _),
      (t[2] = v))
    : ((_ = t[1]), (v = t[2])),
    (0, o.useEffect)(_, v));
  let y, b;
  (t[3] !== h || t[4] !== e.pages.length
    ? ((y = () => {
        if (h >= e.pages.length) return;
        let t = setTimeout(() => g((t) => Math.min(e.pages.length, t + 50)), 0);
        return () => clearTimeout(t);
      }),
      (b = [h, e.pages.length]),
      (t[3] = h),
      (t[4] = e.pages.length),
      (t[5] = y),
      (t[6] = b))
    : ((y = t[5]), (b = t[6])),
    (0, o.useEffect)(y, b));
  let x, S;
  (t[7] !== e.pages || t[8] !== d
    ? ((x = () => (t, r) => {
        let i = r === void 0 ? 0 : r,
          a = c.current.get(t),
          o = e.pages[t];
        a &&
          o &&
          n.current?.scrollTo({
            top: a.offsetTop + i * Math.min(1, Math.max(0, d - 48) / o.width) - 24,
          });
      }),
      (S = [e.pages, d]),
      (t[7] = e.pages),
      (t[8] = d),
      (t[9] = x),
      (t[10] = S))
    : ((x = t[9]), (S = t[10])),
    (0, o.useImperativeHandle)(e.scrollRef, x, S));
  let C;
  t[11] !== h || t[12] !== e
    ? ((C = () => {
        let t = n.current;
        if (t && e.onPageChange) {
          if (t.scrollHeight > t.clientHeight && t.scrollTop + t.clientHeight >= t.scrollHeight - 1)
            e.onPageChange(Math.min(h, e.pages.length) - 1);
          else
            for (let [n, r] of [...c.current].sort(l))
              if (r.offsetTop + r.offsetHeight > t.scrollTop + 24) {
                e.onPageChange(n);
                break;
              }
        }
      }),
      (t[11] = h),
      (t[12] = e),
      (t[13] = C))
    : (C = t[13]);
  let w;
  t[14] !== h || t[15] !== e || t[16] !== p || t[17] !== d
    ? ((w = e.pages.slice(0, h).map((t, r) =>
        (0, s.jsx)(
          u,
          {
            page: t,
            index: r,
            root: n,
            register: (e) => {
              e ? c.current.set(r, e) : c.current.delete(r);
            },
            scale: Math.min(1, Math.max(0, d - 48) / t.width),
            rasterScale: Math.min(1, Math.max(0, (p || d) - 48) / t.width),
            ...e,
          },
          r,
        ),
      )),
      (t[14] = h),
      (t[15] = e),
      (t[16] = p),
      (t[17] = d),
      (t[18] = w))
    : (w = t[18]);
  let T;
  t[19] === w
    ? (T = t[20])
    : ((T = (0, s.jsx)(`div`, { className: `flex flex-col items-center gap-4 py-6`, children: w })),
      (t[19] = w),
      (t[20] = T));
  let E;
  return (
    t[21] !== C || t[22] !== T
      ? ((E = (0, s.jsx)(`div`, {
          ref: n,
          className: `relative min-h-0 flex-1 overflow-auto bg-muted/60`,
          "data-office-pages": !0,
          onScroll: C,
          children: T,
        })),
        (t[21] = C),
        (t[22] = T),
        (t[23] = E))
      : (E = t[23]),
    E
  );
}
function l(e, t) {
  let [n] = e,
    [r] = t;
  return n - r;
}
function u(e) {
  let t = (0, a.c)(43),
    {
      root: n,
      rasterScale: r,
      index: i,
      onError: c,
      page: l,
      paint: u,
      scale: d,
      register: f,
      label: p,
      overlay: m,
      footer: h,
    } = e,
    g = (0, o.useRef)(null),
    _ = (0, o.useRef)(null),
    [v, y] = (0, o.useState)(!1),
    [b, x] = (0, o.useState)(window.devicePixelRatio || 1),
    S,
    C;
  (t[0] === n
    ? ((S = t[1]), (C = t[2]))
    : ((S = () => {
        if (!g.current) return;
        let e = new IntersectionObserver(
          (e) => {
            let [t] = e;
            return y(t?.isIntersecting ?? !1);
          },
          { root: n.current, rootMargin: `100% 0px` },
        );
        return (e.observe(g.current), () => e.disconnect());
      }),
      (C = [n]),
      (t[0] = n),
      (t[1] = S),
      (t[2] = C)),
    (0, o.useEffect)(S, C));
  let w, T;
  (t[3] === b
    ? ((w = t[4]), (T = t[5]))
    : ((w = () => {
        let e = matchMedia(`(resolution: ${b}dppx)`),
          t = () => x(window.devicePixelRatio || 1);
        return (e.addEventListener(`change`, t), () => e.removeEventListener(`change`, t));
      }),
      (T = [b]),
      (t[3] = b),
      (t[4] = w),
      (t[5] = T)),
    (0, o.useEffect)(w, T));
  let E, D;
  (t[6] !== i || t[7] !== v || t[8] !== c || t[9] !== l || t[10] !== u || t[11] !== r || t[12] !== b
    ? ((E = () => {
        let e = _.current;
        if (!e || !l || !v || b <= 0 || r <= 0) return;
        let t = new AbortController();
        return (
          u(i, e, r, t.signal).catch((e) => {
            t.signal.aborted || c(e);
          }),
          () => t.abort()
        );
      }),
      (D = [v, i, l, u, r, c, b]),
      (t[6] = i),
      (t[7] = v),
      (t[8] = c),
      (t[9] = l),
      (t[10] = u),
      (t[11] = r),
      (t[12] = b),
      (t[13] = E),
      (t[14] = D))
    : ((E = t[13]), (D = t[14])),
    (0, o.useEffect)(E, D));
  let O, k;
  (t[15] === v
    ? ((O = t[16]), (k = t[17]))
    : ((O = () => {
        let e = _.current;
        !v && e && ((e.width = 0), (e.height = 0));
      }),
      (k = [v]),
      (t[15] = v),
      (t[16] = O),
      (t[17] = k)),
    (0, o.useEffect)(O, k));
  let A = l.width * d,
    j;
  t[18] === A ? (j = t[19]) : ((j = { width: A }), (t[18] = A), (t[19] = j));
  let M;
  t[20] === f
    ? (M = t[21])
    : ((M = (e) => {
        ((g.current = e), f(e));
      }),
      (t[20] = f),
      (t[21] = M));
  let N = `${p} ${i + 1}`,
    P = l.width * d,
    F = l.height * d,
    I = l.background ?? `#fff`,
    L;
  t[22] !== P || t[23] !== F || t[24] !== I
    ? ((L = { width: P, height: F, background: I }),
      (t[22] = P),
      (t[23] = F),
      (t[24] = I),
      (t[25] = L))
    : (L = t[25]);
  let R;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, s.jsx)(`canvas`, {
        ref: _,
        "aria-hidden": `true`,
        className: `absolute inset-0 block size-full`,
      })),
      (t[26] = R))
    : (R = t[26]);
  let z;
  t[27] !== i || t[28] !== v || t[29] !== m
    ? ((z = v ? m?.(i) : null), (t[27] = i), (t[28] = v), (t[29] = m), (t[30] = z))
    : (z = t[30]);
  let B;
  t[31] !== M || t[32] !== N || t[33] !== L || t[34] !== z
    ? ((B = (0, s.jsxs)(`div`, {
        ref: M,
        role: `group`,
        "aria-label": N,
        className: `relative shrink-0 shadow-md`,
        style: L,
        children: [R, z],
      })),
      (t[31] = M),
      (t[32] = N),
      (t[33] = L),
      (t[34] = z),
      (t[35] = B))
    : (B = t[35]);
  let V;
  t[36] !== h || t[37] !== i ? ((V = h?.(i)), (t[36] = h), (t[37] = i), (t[38] = V)) : (V = t[38]);
  let H;
  return (
    t[39] !== B || t[40] !== V || t[41] !== j
      ? ((H = (0, s.jsxs)(`div`, {
          className: `flex shrink-0 flex-col gap-3`,
          style: j,
          children: [B, V],
        })),
        (t[39] = B),
        (t[40] = V),
        (t[41] = j),
        (t[42] = H))
      : (H = t[42]),
    H
  );
}
var d = 2560;
async function f(e) {
  let t = URL.createObjectURL(e.blob),
    n = new Image();
  n.src = t;
  try {
    await n.decode();
    let t = Math.min(1, d / Math.max(n.naturalWidth, n.naturalHeight)),
      r = e.size ?? {
        width: Math.max(1, Math.round(n.naturalWidth * t)),
        height: Math.max(1, Math.round(n.naturalHeight * t)),
      };
    return {
      asset: e.asset,
      bitmap: await createImageBitmap(n, {
        resizeWidth: r.width,
        resizeHeight: r.height,
        resizeQuality: `high`,
      }),
    };
  } catch {
    return { asset: e.asset, bitmap: void 0 };
  } finally {
    URL.revokeObjectURL(t);
  }
}
export { c as n, f as t };
