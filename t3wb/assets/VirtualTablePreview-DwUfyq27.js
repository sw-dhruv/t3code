import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { $r as i, Xr as a, Yr as o } from "./utils-1Y4QGQo8.js";
import { t as s } from "./observeResize-CTGknFBf.js";
var c = n(),
  l = e(t(), 1),
  u = e(r(), 1);
function d(e) {
  let t = (0, c.c)(48),
    n = (0, l.useRef)(null),
    [r, d] = (0, l.useState)(0),
    p;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = { width: 0, height: 600 }), (t[0] = p))
    : (p = t[0]);
  let [g, _] = (0, l.useState)(p),
    { width: y } = g,
    x = (0, l.useRef)(0),
    S = (0, l.useRef)(null),
    [C, w] = (0, l.useState)(null),
    T,
    E;
  (t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = () => {
        let e = n.current;
        if (!e) return;
        let t = () => {
          let t = e.clientWidth,
            n = e.clientHeight;
          (_((e) => (e.width === t && e.height === n ? e : { width: t, height: n })),
            x.current !== t && ((x.current = t), w(null)));
        };
        return (t(), s(e, t));
      }),
      (E = []),
      (t[1] = T),
      (t[2] = E))
    : ((T = t[1]), (E = t[2])),
    (0, l.useLayoutEffect)(T, E));
  let D, O;
  (t[3] !== C || t[4] !== e.header || t[5] !== y
    ? ((D = () => {
        if (!y || !e.header || !S.current || C) return;
        let t = [...S.current.querySelectorAll(`thead th`)].map(h);
        t.length && w(t);
      }),
      (O = [C, y, e.header]),
      (t[3] = C),
      (t[4] = e.header),
      (t[5] = y),
      (t[6] = D),
      (t[7] = O))
    : ((D = t[6]), (O = t[7])),
    (0, l.useLayoutEffect)(D, O));
  let k = e.source ? 0 : Math.max(128, Math.min(320, (y - 56) / Math.min(e.columns, 6))),
    A;
  if (t[8] !== k || t[9] !== C || t[10] !== e.columns) {
    let n;
    (t[12] !== k || t[13] !== C
      ? ((n = (e, t) => C?.[t] ?? k), (t[12] = k), (t[13] = C), (t[14] = n))
      : (n = t[14]),
      (A = Array.from({ length: e.columns }, n)),
      (t[8] = k),
      (t[9] = C),
      (t[10] = e.columns),
      (t[11] = A));
  } else A = t[11];
  let j = A,
    M;
  if (t[15] !== j) {
    M = [0];
    for (let e of j) M.push(M[M.length - 1] + e);
    ((t[15] = j), (t[16] = M));
  } else M = t[16];
  let N;
  t[17] !== r || t[18] !== M || t[19] !== e.source || t[20] !== j
    ? ((N = e.source ? 0 : Math.max(0, j.findIndex((e, t) => M[t + 1] > r - 56) - 1)),
      (t[17] = r),
      (t[18] = M),
      (t[19] = e.source),
      (t[20] = j),
      (t[21] = N))
    : (N = t[21]);
  let P = N,
    F;
  t[22] !== r || t[23] !== M || t[24] !== e.columns || t[25] !== e.source || t[26] !== y
    ? ((F = e.source
        ? 1
        : Math.min(e.columns, M.findIndex((e) => e >= r + y - 56) + 1 || e.columns)),
      (t[22] = r),
      (t[23] = M),
      (t[24] = e.columns),
      (t[25] = e.source),
      (t[26] = y),
      (t[27] = F))
    : (F = t[27]);
  let I = F,
    L;
  if (
    t[28] !== P ||
    t[29] !== I ||
    t[30] !== C ||
    t[31] !== M ||
    t[32] !== e ||
    t[33] !== g ||
    t[34] !== j ||
    t[35] !== y
  ) {
    let r;
    t[37] === P ? (r = t[38]) : ((r = (e, t) => P + t), (t[37] = P), (t[38] = r));
    let s = Array.from({ length: Math.max(0, I - P) }, r),
      c;
    t[39] === M ? (c = t[40]) : ((c = (e) => M[e]), (t[39] = M), (t[40] = c));
    let l = c,
      p = e.source ? `100%` : Math.max(y, l(e.columns) + 56),
      h;
    t[41] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((h = (e) => {
          (e.currentTarget.style.setProperty(
            `--preview-scroll-left`,
            `${e.currentTarget.scrollLeft}px`,
          ),
            d(e.currentTarget.scrollLeft));
        }),
        (t[41] = h))
      : (h = t[41]);
    let _;
    (t[42] !== C || t[43] !== e.columns || t[44] !== e.getRows || t[45] !== e.header || t[46] !== y
      ? ((_ =
          e.header && e.columns <= 30 && !C && y > 0
            ? (0, u.jsxs)(`table`, {
                ref: S,
                "aria-hidden": `true`,
                className: `invisible absolute top-0 border-separate border-spacing-0 text-xs`,
                style: { width: Math.max(y - 56, e.columns * 128) },
                children: [
                  (0, u.jsx)(`thead`, {
                    children: (0, u.jsx)(`tr`, { children: e.header.map(m) }),
                  }),
                  (0, u.jsx)(`tbody`, { children: e.getRows(0)?.slice(1, 20).map(f) }),
                ],
              })
            : null),
        (t[42] = C),
        (t[43] = e.columns),
        (t[44] = e.getRows),
        (t[45] = e.header),
        (t[46] = y),
        (t[47] = _))
      : (_ = t[47]),
      (L = (0, u.jsxs)(`div`, {
        ref: n,
        className: `relative min-h-0 flex-1 overflow-x-auto contain-strict`,
        onScroll: h,
        children: [
          _,
          y > 0 && (!e.header || e.columns > 30 || C)
            ? (0, u.jsxs)(`div`, {
                role: e.source ? `region` : `table`,
                "aria-label": e.name,
                "aria-rowcount": e.count,
                "aria-colcount": e.source ? void 0 : e.columns,
                className: `flex h-full min-h-0 flex-col text-xs`,
                style: { width: p },
                children: [
                  e.source
                    ? null
                    : (0, u.jsxs)(`div`, {
                        role: `row`,
                        className: `relative z-10 flex min-h-[29px] shrink-0 border-b border-border bg-muted/60 font-medium backdrop-blur`,
                        children: [
                          (0, u.jsx)(`div`, {
                            className: `sticky left-0 z-10 w-14 shrink-0 border-r border-border bg-background`,
                          }),
                          (0, u.jsx)(`div`, { style: { width: l(P), flexShrink: 0 } }),
                          s.map((t) =>
                            (0, u.jsxs)(
                              o,
                              {
                                children: [
                                  (0, u.jsx)(i, {
                                    render: (0, u.jsx)(`div`, {
                                      role: `columnheader`,
                                      "aria-colindex": t + 1,
                                      className: `shrink-0 overflow-hidden border-r border-border/40 px-3 py-1.5 text-ellipsis whitespace-pre`,
                                      style: { width: j[t] },
                                      children: e.header?.[t] ?? b(t),
                                    }),
                                  }),
                                  (0, u.jsx)(a, { children: e.header?.[t] ?? b(t) }),
                                ],
                              },
                              t,
                            ),
                          ),
                        ],
                      }),
                  (0, u.jsx)(v, {
                    ...e,
                    columnsVisible: s,
                    sizes: j,
                    rowHeader: 56,
                    firstColumn: P,
                    viewportHeight: g.height - (e.source ? 0 : 29),
                  }),
                ],
              })
            : null,
        ],
      })),
      (t[28] = P),
      (t[29] = I),
      (t[30] = C),
      (t[31] = M),
      (t[32] = e),
      (t[33] = g),
      (t[34] = j),
      (t[35] = y),
      (t[36] = L));
  } else L = t[36];
  return L;
}
function f(e, t) {
  return (0, u.jsx)(`tr`, { children: e.map(p) }, t);
}
function p(e, t) {
  return (0, u.jsx)(
    `td`,
    {
      className: `max-w-80 border-b px-3 py-1.5 whitespace-pre-wrap break-words tabular-nums`,
      children: e,
    },
    t,
  );
}
function m(e, t) {
  return (0, u.jsx)(
    `th`,
    {
      className: `min-w-32 max-w-80 border-b px-3 py-1.5 text-left font-medium whitespace-nowrap`,
      children: e,
    },
    t,
  );
}
function h(e) {
  return e.getBoundingClientRect().width;
}
function g(e) {
  let t = (0, c.c)(34),
    n;
  t[0] !== e.getRows || t[1] !== e.page
    ? ((n = e.getRows(e.page)), (t[0] = e.getRows), (t[1] = e.page), (t[2] = n))
    : (n = t[2]);
  let r = n,
    { loadPage: i, page: a } = e,
    o,
    s;
  (t[3] !== i || t[4] !== a || t[5] !== e.count || t[6] !== r
    ? ((o = () => {
        let t = Math.min(32, e.count - a * 32);
        (!r || r.length < t) && i?.(a);
      }),
      (s = [r, a, i, e.count]),
      (t[3] = i),
      (t[4] = a),
      (t[5] = e.count),
      (t[6] = r),
      (t[7] = o),
      (t[8] = s))
    : ((o = t[7]), (s = t[8])),
    (0, l.useEffect)(o, s));
  let d = e.page * 32,
    f = Math.min(32, e.count - d, e.limit ?? 32),
    p;
  if (
    t[9] !== f ||
    t[10] !== e.columnsVisible ||
    t[11] !== e.count ||
    t[12] !== e.firstColumn ||
    t[13] !== e.header ||
    t[14] !== e.revealLine ||
    t[15] !== e.rowHeader ||
    t[16] !== e.sizes ||
    t[17] !== e.source ||
    t[18] !== e.wrap ||
    t[19] !== r ||
    t[20] !== d
  ) {
    let n;
    (t[22] !== e.columnsVisible ||
    t[23] !== e.count ||
    t[24] !== e.firstColumn ||
    t[25] !== e.header ||
    t[26] !== e.revealLine ||
    t[27] !== e.rowHeader ||
    t[28] !== e.sizes ||
    t[29] !== e.source ||
    t[30] !== e.wrap ||
    t[31] !== r ||
    t[32] !== d
      ? ((n = (t, n) => {
          let i = r?.[n],
            a = d + n;
          return e.header && a === 0
            ? null
            : (0, u.jsxs)(
                `div`,
                {
                  "data-preview-row": a,
                  role: e.source ? void 0 : `row`,
                  "aria-rowindex": e.source ? void 0 : a + 1,
                  className: e.source
                    ? `flex min-h-[29px] font-mono ${e.revealLine != null && Math.min(e.count, Math.max(1, e.revealLine)) === a + 1 ? `bg-primary/10` : ``}`
                    : `flex min-h-[29px] border-b border-border/60 ${(a - +!!e.header) % 2 ? `bg-muted/30` : ``}`,
                  "data-preview-reveal":
                    e.revealLine != null && Math.min(e.count, Math.max(1, e.revealLine)) === a + 1
                      ? `true`
                      : void 0,
                  children: [
                    (0, u.jsx)(`div`, {
                      role: e.source ? void 0 : `rowheader`,
                      className: `${e.source ? `sticky left-0` : `relative`} z-1 shrink-0 border-r border-border bg-background px-2 py-1.5 text-right font-normal text-muted-foreground tabular-nums select-none`,
                      style: {
                        width: e.rowHeader,
                        transform: e.source
                          ? void 0
                          : `translateX(var(--preview-scroll-left, 0px))`,
                      },
                      children: (0, u.jsx)(`span`, {
                        className: `sticky top-0 block`,
                        children: a + +!e.header,
                      }),
                    }),
                    e.source
                      ? null
                      : (0, u.jsx)(`div`, {
                          style: {
                            width: e.sizes.slice(0, e.firstColumn).reduce(_, 0),
                            flexShrink: 0,
                          },
                        }),
                    e.columnsVisible.map((t) =>
                      (0, u.jsx)(
                        `div`,
                        {
                          role: e.source ? void 0 : `cell`,
                          "aria-colindex": e.source ? void 0 : t + 1,
                          className: e.source
                            ? `min-w-0 flex-1 px-3 py-1 ${e.wrap ? `whitespace-pre-wrap break-words` : `whitespace-pre`}`
                            : `shrink-0 border-r border-border/40 px-3 py-1.5 whitespace-pre-wrap break-words tabular-nums`,
                          style: e.source ? void 0 : { width: e.sizes[t] },
                          children: i?.[t] ?? ``,
                        },
                        t,
                      ),
                    ),
                  ],
                },
                n,
              );
        }),
        (t[22] = e.columnsVisible),
        (t[23] = e.count),
        (t[24] = e.firstColumn),
        (t[25] = e.header),
        (t[26] = e.revealLine),
        (t[27] = e.rowHeader),
        (t[28] = e.sizes),
        (t[29] = e.source),
        (t[30] = e.wrap),
        (t[31] = r),
        (t[32] = d),
        (t[33] = n))
      : (n = t[33]),
      (p = (0, u.jsx)(`div`, { role: `rowgroup`, children: Array.from({ length: f }, n) })),
      (t[9] = f),
      (t[10] = e.columnsVisible),
      (t[11] = e.count),
      (t[12] = e.firstColumn),
      (t[13] = e.header),
      (t[14] = e.revealLine),
      (t[15] = e.rowHeader),
      (t[16] = e.sizes),
      (t[17] = e.source),
      (t[18] = e.wrap),
      (t[19] = r),
      (t[20] = d),
      (t[21] = p));
  } else p = t[21];
  return p;
}
function _(e, t) {
  return e + t;
}
function v(e) {
  let t = (0, c.c)(68),
    n = (0, l.useRef)(null),
    r = (0, l.useRef)(null),
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = { offset: 0, height: 0, rowHeight: 29 }), (t[0] = i))
    : (i = t[0]);
  let [a, o] = (0, l.useState)(i),
    [d, f] = (0, l.useState)(0),
    p = (0, l.useRef)(null),
    m = (0, l.useRef)(null),
    h = (0, l.useRef)(!1),
    _;
  t[1] !== e.viewportHeight || t[2] !== d
    ? ((_ = { top: d, height: e.viewportHeight }),
      (t[1] = e.viewportHeight),
      (t[2] = d),
      (t[3] = _))
    : (_ = t[3]);
  let v = _,
    b = Math.min(8e6, e.count * 29),
    x = +!!e.header,
    S = Math.max(0, e.count - x - Math.floor(v.height / 29)),
    C = Math.max(1, b - v.height) / Math.max(1, S * 29),
    w = Math.min(S, Math.floor(v.top / C / 29)) + x,
    T = w - x === S,
    E;
  t[4] === Symbol.for(`react.memo_cache_sentinel`) ? ((E = []), (t[4] = E)) : (E = t[4]);
  let D;
  t[5] !== S || t[6] !== C
    ? ((D = { scale: C, maxFirst: S, heights: E }), (t[5] = S), (t[6] = C), (t[7] = D))
    : (D = t[7]);
  let O = (0, l.useRef)(D),
    k;
  (t[8] !== w || t[9] !== S || t[10] !== T || t[11] !== C
    ? ((k = () => {
        let e = O.current,
          t = T
            ? Array.from(r.current?.querySelectorAll(`[data-preview-row]`) ?? [])
                .filter((e) => Number(e.dataset.previewRow) >= w)
                .map(y)
            : [];
        O.current = { scale: C, maxFirst: S, heights: t };
        let i = n.current;
        if (!i || (e.scale === C && e.maxFirst === S)) return;
        let a = e.maxFirst * 29 * e.scale,
          o = Math.min(e.maxFirst * 29, i.scrollTop / e.scale),
          s = Math.max(0, i.scrollTop - a);
        for (let t of e.heights)
          if (((o += Math.min(1, s / t) * 29), (s = Math.max(0, s - t)), !s)) break;
        let c = 0;
        s = Math.max(0, o / 29 - S);
        for (let e of t) if (((c += Math.min(1, s) * e), (s = Math.max(0, s - 1)), !s)) break;
        ((i.scrollTop = Math.min(S * 29, o) * C + c), f(i.scrollTop));
      }),
      (t[8] = w),
      (t[9] = S),
      (t[10] = T),
      (t[11] = C),
      (t[12] = k))
    : (k = t[12]),
    (0, l.useLayoutEffect)(k));
  let A, j;
  (t[13] !== x ||
  t[14] !== e.count ||
  t[15] !== e.revealLine ||
  t[16] !== e.revealRequestId ||
  t[17] !== C
    ? ((A = () => {
        let t = n.current;
        if (e.revealLine == null) {
          ((p.current = null), (m.current = null));
          return;
        }
        let r = `${e.revealRequestId}:${e.revealLine}`;
        if (!t || !e.count || p.current === r) return;
        let i = Math.min(e.count, Math.max(1, e.revealLine)) - 1;
        ((t.scrollTop = Math.max(0, (i - x) * 29) * C),
          f(t.scrollTop),
          (h.current = !1),
          (m.current = { row: i, attempts: 0 }),
          (p.current = r));
      }),
      (j = [e.revealLine, e.revealRequestId, e.count, x, C]),
      (t[13] = x),
      (t[14] = e.count),
      (t[15] = e.revealLine),
      (t[16] = e.revealRequestId),
      (t[17] = C),
      (t[18] = A),
      (t[19] = j))
    : ((A = t[18]), (j = t[19])),
    (0, l.useLayoutEffect)(A, j));
  let M = v.top === 0,
    N;
  t[20] === w
    ? (N = t[21])
    : ((N = () => r.current?.querySelector(`[data-preview-row="${w}"]`)?.offsetHeight || 29),
      (t[20] = w),
      (t[21] = N));
  let P = N,
    F;
  t[22] !== T || t[23] !== P || t[24] !== C
    ? ((F = (e) => {
        let t = n.current;
        if (!t || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        let r = e.deltaY * (e.deltaMode === 1 ? 29 : e.deltaMode === 2 ? t.clientHeight : 1);
        r && (e.preventDefault(), (h.current = !1), (t.scrollTop += r * (T ? 1 : (C * 29) / P())));
      }),
      (t[22] = T),
      (t[23] = P),
      (t[24] = C),
      (t[25] = F))
    : (F = t[25]);
  let I = (0, l.useEffectEvent)(F),
    L;
  t[26] === I
    ? (L = t[27])
    : ((L = () => {
        let e = n.current;
        if (!e) return;
        let t = (e) => I(e);
        return (
          e.addEventListener(`wheel`, t, { passive: !1 }),
          () => {
            e.removeEventListener(`wheel`, t);
          }
        );
      }),
      (t[26] = I),
      (t[27] = L));
  let R;
  (t[28] === Symbol.for(`react.memo_cache_sentinel`) ? ((R = []), (t[28] = R)) : (R = t[28]),
    (0, l.useEffect)(L, R));
  let z = Math.floor(w / 32),
    B = (w % 32) + Math.ceil(v.height / 29) + 1,
    V,
    H;
  (t[29] !== M || t[30] !== w
    ? ((V = () => {
        if (M) return;
        let e = r.current;
        if (!e) return;
        let t = () => {
          let t = e.querySelector(`[data-preview-row="${w}"]`),
            n = t ? t.getBoundingClientRect().top - e.getBoundingClientRect().top : 0,
            r = e.clientHeight,
            i = t?.offsetHeight || 29;
          o((e) =>
            e.offset === n && e.height === r && e.rowHeight === i
              ? e
              : { offset: n, height: r, rowHeight: i },
          );
        };
        return (t(), s(e, t));
      }),
      (H = [w, M]),
      (t[29] = M),
      (t[30] = w),
      (t[31] = V),
      (t[32] = H))
    : ((V = t[31]), (H = t[32])),
    (0, l.useLayoutEffect)(V, H));
  let U;
  (t[33] !== M || t[34] !== w || t[35] !== a || t[36] !== T || t[37] !== e || t[38] !== C
    ? ((U = () => {
        let t = m.current,
          i = n.current,
          o = t && r.current?.querySelector(`[data-preview-row="${t.row}"]`);
        if (!t || !i || !o || !e.getRows(Math.floor(t.row / 32))?.[t.row % 32]) return;
        let s = r.current,
          c = s.querySelector(`[data-preview-row="${w}"]`);
        if (
          !M &&
          (a.height !== s.clientHeight ||
            a.offset !== (c ? c.getBoundingClientRect().top - s.getBoundingClientRect().top : 0))
        )
          return;
        let l = o.getBoundingClientRect(),
          u = i.getBoundingClientRect(),
          d =
            l.top < u.top
              ? l.top - u.top
              : Math.min(l.bottom, l.top + u.height) > u.bottom
                ? Math.min(l.bottom, l.top + u.height) - u.bottom
                : 0;
        Math.abs(d) < 1 || ((t.attempts += 1), t.attempts >= 8)
          ? (m.current = null)
          : ((i.scrollTop += d * (T ? 1 : (C * 29) / Math.max(29, l.height))), f(i.scrollTop));
      }),
      (t[33] = M),
      (t[34] = w),
      (t[35] = a),
      (t[36] = T),
      (t[37] = e),
      (t[38] = C),
      (t[39] = U))
    : (U = t[39]),
    (0, l.useLayoutEffect)(U));
  let W;
  (t[40] !== M || t[41] !== w || t[42] !== a || t[43] !== T || t[44] !== e
    ? ((W = () => {
        let t = n.current,
          i = r.current;
        if (!h.current || !T || !t || !i || !e.count) return;
        let o = e.count - 1;
        if (!e.getRows(Math.floor(o / 32))?.[o % 32]) return;
        let s = i.querySelector(`[data-preview-row="${o}"]`),
          c = i.querySelector(`[data-preview-row="${w}"]`);
        s &&
          (M ||
            (a.height === i.clientHeight &&
              a.offset ===
                (c ? c.getBoundingClientRect().top - i.getBoundingClientRect().top : 0))) &&
          ((t.scrollTop = t.scrollHeight),
          f(t.scrollTop),
          Math.abs(s.getBoundingClientRect().bottom - t.getBoundingClientRect().bottom) < 1 &&
            (h.current = !1));
      }),
      (t[40] = M),
      (t[41] = w),
      (t[42] = a),
      (t[43] = T),
      (t[44] = e),
      (t[45] = W))
    : (W = t[45]),
    (0, l.useLayoutEffect)(W));
  let G;
  t[46] !== T || t[47] !== P || t[48] !== C
    ? ((G = (e) => {
        let t = e.currentTarget,
          n =
            e.key === `ArrowDown`
              ? 29
              : e.key === `ArrowUp`
                ? -29
                : e.key === `PageDown`
                  ? t.clientHeight
                  : e.key === `PageUp`
                    ? -t.clientHeight
                    : null;
        n === null
          ? (e.key === `Home` || e.key === `End`) &&
            (e.preventDefault(),
            (h.current = e.key === `End`),
            (m.current = null),
            (t.scrollTop = e.key === `Home` ? 0 : t.scrollHeight),
            f(t.scrollTop))
          : ((h.current = !1), e.preventDefault(), (t.scrollTop += n * (T ? 1 : (C * 29) / P())));
      }),
      (t[46] = T),
      (t[47] = P),
      (t[48] = C),
      (t[49] = G))
    : (G = t[49]);
  let K;
  t[50] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = (e) => f(e.currentTarget.scrollTop)), (t[50] = K))
    : (K = t[50]);
  let q;
  t[51] === b ? (q = t[52]) : ((q = { height: b }), (t[51] = b), (t[52] = q));
  let J =
      S === 0
        ? 0
        : T
          ? S * C * 29 - a.offset
          : v.top + (M ? 0 : -a.offset - ((v.top / C / 29) % 1) * a.rowHeight),
    Y;
  t[53] === J ? (Y = t[54]) : ((Y = { top: J }), (t[53] = J), (t[54] = Y));
  let X;
  t[55] !== z || t[56] !== e || t[57] !== B
    ? ((X = Array.from(
        { length: Math.min(Math.ceil(B / 32), Math.ceil(e.count / 32) - z) },
        (t, n) => (0, u.jsx)(g, { ...e, page: z + n, limit: B - n * 32 }, z + n),
      )),
      (t[55] = z),
      (t[56] = e),
      (t[57] = B),
      (t[58] = X))
    : (X = t[58]);
  let Z;
  t[59] !== Y || t[60] !== X
    ? ((Z = (0, u.jsx)(`div`, { ref: r, className: `absolute inset-x-0`, style: Y, children: X })),
      (t[59] = Y),
      (t[60] = X),
      (t[61] = Z))
    : (Z = t[61]);
  let Q;
  t[62] !== q || t[63] !== Z
    ? ((Q = (0, u.jsx)(`div`, { className: `relative`, style: q, children: Z })),
      (t[62] = q),
      (t[63] = Z),
      (t[64] = Q))
    : (Q = t[64]);
  let $;
  return (
    t[65] !== G || t[66] !== Q
      ? (($ = (0, u.jsx)(`div`, {
          ref: n,
          tabIndex: 0,
          className: `min-h-0 flex-1 overflow-auto`,
          onKeyDown: G,
          onScroll: K,
          children: Q,
        })),
        (t[65] = G),
        (t[66] = Q),
        (t[67] = $))
      : ($ = t[67]),
    $
  );
}
function y(e) {
  return e.offsetHeight;
}
function b(e) {
  let t = ``;
  for (let n = e + 1; n > 0; n = Math.floor((n - 1) / 26))
    t = String.fromCharCode(65 + ((n - 1) % 26)) + t;
  return t;
}
export { d as t };
