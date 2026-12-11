import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { Ku as i, Uu as a, cC as o, t as s } from "./utils-1Y4QGQo8.js";
import { t as c } from "./useStableCallback-B86gD7bj.js";
import { t as l } from "./useResizeDrag-Y8xAsgL4.js";
var u = n(),
  d = e(r(), 1);
function f(e) {
  let t = (0, u.c)(13),
    n,
    r,
    i,
    a;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]))
    : (({ handlers: r, className: n, label: i, ...a } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a));
  let o;
  t[5] === n
    ? (o = t[6])
    : ((o = s(
        `group absolute inset-y-0 left-0 z-40 w-1 cursor-col-resize touch-none select-none any-pointer-coarse:-left-2 any-pointer-coarse:w-4`,
        n,
      )),
      (t[5] = n),
      (t[6] = o));
  let c;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, d.jsx)(`span`, {
        "aria-hidden": !0,
        className: `pointer-events-none absolute inset-y-0 left-0 w-px -translate-x-1/2 bg-transparent transition-colors duration-150 group-hover:bg-border group-focus-visible:bg-primary/60 group-active:bg-primary/60 any-pointer-coarse:left-2`,
      })),
      (t[7] = c))
    : (c = t[7]);
  let l;
  return (
    t[8] !== r || t[9] !== i || t[10] !== a || t[11] !== o
      ? ((l = (0, d.jsx)(`div`, {
          role: `separator`,
          "aria-label": i,
          "aria-orientation": `vertical`,
          ...a,
          className: o,
          ...r,
          children: c,
        })),
        (t[8] = r),
        (t[9] = i),
        (t[10] = a),
        (t[11] = o),
        (t[12] = l))
      : (l = t[12]),
    l
  );
}
var p = e(t(), 1),
  m = o,
  h = `--resizable-width`;
function g(e) {
  let t = (0, u.c)(42),
    { storageKey: n, defaultWidth: r, minWidth: o, maxWidth: s, edge: d } = e,
    f;
  t[0] !== r || t[1] !== s || t[2] !== o
    ? ((f = (e) => (Number.isFinite(e) ? Math.max(o, Math.min(s, e)) : r)),
      (t[0] = r),
      (t[1] = s),
      (t[2] = o),
      (t[3] = f))
    : (f = t[3]);
  let g = f,
    _;
  t[4] !== g || t[5] !== n
    ? ((_ = () => {
        if (typeof window > `u`) return null;
        try {
          let e = a(n, m);
          return e === null ? null : g(e);
        } catch (e) {
          return (console.error(`Could not read persisted panel width.`, e), null);
        }
      }),
      (t[4] = g),
      (t[5] = n),
      (t[6] = _))
    : (_ = t[6]);
  let v = _,
    y;
  t[7] !== v || t[8] !== n
    ? ((y = () => ({ storageKey: n, width: v() })), (t[7] = v), (t[8] = n), (t[9] = y))
    : (y = t[9]);
  let [b, x] = (0, p.useState)(y);
  b.storageKey !== n && x({ storageKey: n, width: v() });
  let S = b.width ?? r,
    C;
  t[10] !== g || t[11] !== S ? ((C = g(S)), (t[10] = g), (t[11] = S), (t[12] = C)) : (C = t[12]);
  let w = C,
    T;
  t[13] === w
    ? (T = t[14])
    : ((T = (e) => {
        e?.style.setProperty(h, `${w}px`);
      }),
      (t[13] = w),
      (t[14] = T));
  let E = c(T),
    D;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (e, t) => {
        x({ storageKey: e, width: t });
        try {
          i(e, t, m);
        } catch (e) {
          console.error(`Could not persist panel width.`, e);
        }
      }),
      (t[15] = D))
    : (D = t[15]);
  let O = D,
    k;
  t[16] !== w || t[17] !== d || t[18] !== s || t[19] !== o || t[20] !== E || t[21] !== n
    ? ((k = (e) => {
        let t = e.currentTarget.parentElement;
        t?.style.setProperty(`transition-property`, `none`);
        let r = n,
          i = w;
        return {
          width: i,
          edge: d,
          bounds: { min: o, max: s },
          resize(e) {
            return (t?.style.setProperty(h, `${e}px`), e);
          },
          finish(e, n) {
            n ? O(r, e) : E(t);
          },
          cleanup(e) {
            (t?.style.removeProperty(`transition-property`),
              e || t?.style.setProperty(h, `${i}px`));
          },
        };
      }),
      (t[16] = w),
      (t[17] = d),
      (t[18] = s),
      (t[19] = o),
      (t[20] = E),
      (t[21] = n),
      (t[22] = k))
    : (k = t[22]);
  let A = l(k),
    { refresh: j } = A,
    M,
    N;
  (t[23] !== s || t[24] !== o || t[25] !== j
    ? ((M = () => j({ min: o, max: s })),
      (N = [j, o, s]),
      (t[23] = s),
      (t[24] = o),
      (t[25] = j),
      (t[26] = M),
      (t[27] = N))
    : ((M = t[26]), (N = t[27])),
    (0, p.useLayoutEffect)(M, N));
  let P;
  t[28] !== g || t[29] !== n
    ? ((P = (e) => O(n, g(e))), (t[28] = g), (t[29] = n), (t[30] = P))
    : (P = t[30]);
  let F;
  t[31] !== A.onLostPointerCapture ||
  t[32] !== A.onPointerCancel ||
  t[33] !== A.onPointerDown ||
  t[34] !== A.onPointerMove ||
  t[35] !== A.onPointerUp ||
  t[36] !== A.ref
    ? ((F = {
        ref: A.ref,
        onPointerDown: A.onPointerDown,
        onPointerMove: A.onPointerMove,
        onPointerUp: A.onPointerUp,
        onPointerCancel: A.onPointerCancel,
        onLostPointerCapture: A.onLostPointerCapture,
      }),
      (t[31] = A.onLostPointerCapture),
      (t[32] = A.onPointerCancel),
      (t[33] = A.onPointerDown),
      (t[34] = A.onPointerMove),
      (t[35] = A.onPointerUp),
      (t[36] = A.ref),
      (t[37] = F))
    : (F = t[37]);
  let I;
  return (
    t[38] !== w || t[39] !== P || t[40] !== F
      ? ((I = { width: w, setWidth: P, handlers: F }),
        (t[38] = w),
        (t[39] = P),
        (t[40] = F),
        (t[41] = I))
      : (I = t[41]),
    I
  );
}
export { g as n, f as r, h as t };
