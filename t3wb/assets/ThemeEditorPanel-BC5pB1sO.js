import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { n as t } from "./documentRoot-C5TBBqEL.js";
import { t as n } from "./react-BP46yLMB.js";
import { n as r, t as i } from "./jsx-runtime-BQExFN_X.js";
import { i as a } from "./search-CTfj9FjD.js";
import { n as o, t as s } from "./chevron-up-BAGflp-L.js";
import { t as c } from "./mouse-pointer-2-BCFeKQW-.js";
import { t as l } from "./paintbrush-CV4jnpvN.js";
import { t as u } from "./plus-J29_EOwO.js";
import { t as d } from "./x-CyvehhUj.js";
import { $r as f, Ui as p, Xr as m, Yr as h, ki as g, t as _ } from "./utils-1Y4QGQo8.js";
import {
  C as v,
  D as y,
  G as b,
  K as x,
  O as S,
  U as C,
  W as w,
  _ as T,
  d as E,
  g as D,
  ht as O,
  j as k,
  m as A,
  p as j,
  s as ee,
  y as M,
} from "./themePalette-9POlM2pJ.js";
import { i as N, o as P, t as F } from "./popover-4uUk3PUf.js";
import { i as I, n as te, r as L, t as ne } from "./color-picker-BS8ZTQbf.js";
import { ga as re, ha as ie, ma as ae } from "./workbench-B-DMPZT0.js";
var oe = r(),
  R = e(n(), 1),
  z = (e) => (window.addEventListener(`resize`, e), () => window.removeEventListener(`resize`, e)),
  B = () => window.innerWidth,
  V = () => window.innerHeight;
function H() {
  let e = (0, oe.c)(3),
    t = (0, R.useSyncExternalStore)(z, B),
    n = (0, R.useSyncExternalStore)(z, V),
    r;
  return (
    e[0] !== n || e[1] !== t
      ? ((r = { width: t, height: n }), (e[0] = n), (e[1] = t), (e[2] = r))
      : (r = e[2]),
    r
  );
}
var U = e(i(), 1);
function se(e) {
  return (
    {
      canvas: `Background`,
      toolbar: `Toolbar background`,
      toolbarForeground: `Toolbar text`,
      toolbarBorder: `Toolbar border`,
      toolbarControl: `Toolbar control`,
      toolbarControlForeground: `Toolbar control text`,
      toolbarControlHover: `Toolbar control hover`,
      accent: `Accent color`,
      errorForeground: `Error text`,
      errorSurface: `Error background`,
      warningForeground: `Warning text`,
      warningSurface: `Warning background`,
      updateForeground: `Update text`,
      updateSurface: `Update background`,
    }[e] || e.replace(/([A-Z])/g, ` $1`).replace(/^./, (e) => e.toUpperCase())
  );
}
function ce(e) {
  let t = C(e) ?? ``,
    n = t.length === 9 ? t.slice(7) : ``;
  return n === `ff` ? `` : n;
}
function le(e) {
  return (C(e) ?? `#000000`).slice(0, 7);
}
function W(e) {
  let t = Number.parseInt(le(e).slice(1), 16);
  return [t >> 16, (t >> 8) & 255, t & 255];
}
function ue(e) {
  let t = e
    .trim()
    .replace(/^rgb\(\s*/i, ``)
    .replace(/\s*\)$/, ``)
    .split(/[,\s]+/)
    .filter(Boolean)
    .map(Number);
  return t.length !== 3 || t.some((e) => !Number.isInteger(e) || e < 0 || e > 255)
    ? null
    : `#${t.map((e) => e.toString(16).padStart(2, `0`)).join(``)}`;
}
function de(e) {
  return W(e).join(`, `);
}
function fe() {
  let e = null,
    t = null,
    n = () => {
      t !== null && (cancelAnimationFrame(t), (t = null));
      let n = e;
      ((e = null), n?.commit(n.color));
    };
  return {
    schedule(r, i) {
      ((e = { color: r, commit: i }),
        t === null &&
          (t = requestAnimationFrame(() => {
            ((t = null), n());
          })));
    },
    flush: n,
  };
}
function pe(e) {
  let t = (0, oe.c)(83),
    { label: n, value: r, committer: i, onChange: a } = e,
    o;
  t[0] === r ? (o = t[1]) : ((o = le(r)), (t[0] = r), (t[1] = o));
  let s = o,
    c = ce(r),
    l;
  t[2] === s ? (l = t[3]) : ((l = () => L(s)), (t[2] = s), (t[3] = l));
  let [u, d] = (0, R.useState)(l),
    [f, p] = (0, R.useState)(s),
    m;
  t[4] === s ? (m = t[5]) : ((m = () => de(s)), (t[4] = s), (t[5] = m));
  let [h, g] = (0, R.useState)(m),
    [_, v] = (0, R.useState)(!1),
    [y, b] = (0, R.useState)(s),
    x,
    S;
  t[6] !== u.h || t[7] !== u.s || t[8] !== u.v
    ? ((x = I(u.h, u.s, u.v)),
      (S = de(x)),
      (t[6] = u.h),
      (t[7] = u.s),
      (t[8] = u.v),
      (t[9] = x),
      (t[10] = S))
    : ((x = t[9]), (S = t[10]));
  let C = S;
  y !== s && (b(s), _ || (p(s), g(de(s))), x !== s && d(L(s)));
  let w;
  t[11] !== c || t[12] !== i || t[13] !== a
    ? ((w = (e) => {
        d(e);
        let t = I(e.h, e.s, e.v);
        (p(t), g(de(t)), i.schedule(t + c, a));
      }),
      (t[11] = c),
      (t[12] = i),
      (t[13] = a),
      (t[14] = w))
    : (w = t[14]);
  let T = w,
    E;
  t[15] !== c || t[16] !== a
    ? ((E = (e) => {
        if ((p(e), !/^#[0-9a-f]{6}$/i.test(e))) return;
        let t = L(e);
        (d(t), g(de(e)), a(e.toLowerCase() + c));
      }),
      (t[15] = c),
      (t[16] = a),
      (t[17] = E))
    : (E = t[17]);
  let D = E,
    O;
  t[18] !== c || t[19] !== a
    ? ((O = (e) => {
        g(e);
        let t = ue(e);
        t && (d(L(t)), p(t), a(t + c));
      }),
      (t[18] = c),
      (t[19] = a),
      (t[20] = O))
    : (O = t[20]);
  let k = O,
    A;
  t[21] === n
    ? (A = t[22])
    : ((A = (0, U.jsx)(`p`, {
        className: `truncate text-xs font-semibold text-foreground`,
        children: n,
      })),
      (t[21] = n),
      (t[22] = A));
  let j;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, U.jsx)(`p`, {
        className: `text-2xs text-muted-foreground`,
        children: `Choose a color`,
      })),
      (t[23] = j))
    : (j = t[23]);
  let ee;
  t[24] === A
    ? (ee = t[25])
    : ((ee = (0, U.jsxs)(`div`, { className: `min-w-0`, children: [A, j] })),
      (t[24] = A),
      (t[25] = ee));
  let M;
  t[26] === x
    ? (M = t[27])
    : ((M = (0, U.jsx)(`span`, {
        className: `size-7 shrink-0 rounded-full shadow-sm`,
        style: { backgroundColor: x },
      })),
      (t[26] = x),
      (t[27] = M));
  let N;
  t[28] !== ee || t[29] !== M
    ? ((N = (0, U.jsxs)(`div`, {
        className: `flex items-center justify-between border-b border-border/70 px-4 py-3`,
        children: [ee, M],
      })),
      (t[28] = ee),
      (t[29] = M),
      (t[30] = N))
    : (N = t[30]);
  let P;
  t[31] !== T || t[32] !== i.flush || t[33] !== u || t[34] !== n
    ? ((P = (0, U.jsx)(te, { label: n, value: u, onChange: T, onInteractionEnd: i.flush })),
      (t[31] = T),
      (t[32] = i.flush),
      (t[33] = u),
      (t[34] = n),
      (t[35] = P))
    : (P = t[35]);
  let F = `${n} hue`,
    re;
  t[36] !== T || t[37] !== u
    ? ((re = (e) => T({ ...u, h: e })), (t[36] = T), (t[37] = u), (t[38] = re))
    : (re = t[38]);
  let ie;
  t[39] !== i.flush || t[40] !== u.h || t[41] !== F || t[42] !== re
    ? ((ie = (0, U.jsx)(ne, { label: F, value: u.h, onChange: re, onInteractionEnd: i.flush })),
      (t[39] = i.flush),
      (t[40] = u.h),
      (t[41] = F),
      (t[42] = re),
      (t[43] = ie))
    : (ie = t[43]);
  let ae;
  t[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = (0, U.jsx)(`span`, {
        className: `px-1 text-3xs font-semibold uppercase tracking-widest text-muted-foreground`,
        children: `HEX`,
      })),
      (t[44] = ae))
    : (ae = t[44]);
  let z;
  t[45] === x
    ? (z = t[46])
    : ((z = (0, U.jsx)(`span`, {
        className: `size-3.5 shrink-0 rounded-full`,
        style: { backgroundColor: x },
      })),
      (t[45] = x),
      (t[46] = z));
  let B = `${n} picker hex value`,
    V;
  t[47] !== x || t[48] !== C
    ? ((V = () => {
        (v(!1), p(x), g(C));
      }),
      (t[47] = x),
      (t[48] = C),
      (t[49] = V))
    : (V = t[49]);
  let H;
  t[50] === D ? (H = t[51]) : ((H = (e) => D(e.currentTarget.value)), (t[50] = D), (t[51] = H));
  let se;
  t[52] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((se = () => {
        v(!0);
      }),
      (t[52] = se))
    : (se = t[52]);
  let W;
  t[53] !== f || t[54] !== B || t[55] !== V || t[56] !== H
    ? ((W = (0, U.jsx)(`input`, {
        "aria-label": B,
        className: `h-8 min-w-0 flex-1 bg-transparent font-mono text-xs text-foreground outline-none`,
        onBlur: V,
        onChange: H,
        onFocus: se,
        spellCheck: !1,
        value: f,
      })),
      (t[53] = f),
      (t[54] = B),
      (t[55] = V),
      (t[56] = H),
      (t[57] = W))
    : (W = t[57]);
  let fe;
  t[58] !== z || t[59] !== W
    ? ((fe = (0, U.jsxs)(`label`, {
        className: `grid min-w-0 gap-1`,
        children: [
          ae,
          (0, U.jsxs)(`span`, {
            className: `flex min-w-0 items-center gap-2 rounded-lg border border-input bg-background px-2 focus-within:border-ring`,
            children: [z, W],
          }),
        ],
      })),
      (t[58] = z),
      (t[59] = W),
      (t[60] = fe))
    : (fe = t[60]);
  let pe;
  t[61] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pe = (0, U.jsx)(`span`, {
        className: `px-1 text-3xs font-semibold uppercase tracking-widest text-muted-foreground`,
        children: `RGB`,
      })),
      (t[61] = pe))
    : (pe = t[61]);
  let me = `${n} picker RGB value`,
    he;
  t[62] !== x || t[63] !== C
    ? ((he = () => {
        (v(!1), p(x), g(C));
      }),
      (t[62] = x),
      (t[63] = C),
      (t[64] = he))
    : (he = t[64]);
  let ge;
  t[65] === k ? (ge = t[66]) : ((ge = (e) => k(e.currentTarget.value)), (t[65] = k), (t[66] = ge));
  let _e;
  t[67] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_e = () => {
        v(!0);
      }),
      (t[67] = _e))
    : (_e = t[67]);
  let G;
  t[68] !== h || t[69] !== me || t[70] !== he || t[71] !== ge
    ? ((G = (0, U.jsxs)(`label`, {
        className: `grid min-w-0 gap-1`,
        children: [
          pe,
          (0, U.jsx)(`span`, {
            className: `flex min-w-0 items-center rounded-lg border border-input bg-background px-2 focus-within:border-ring`,
            children: (0, U.jsx)(`input`, {
              "aria-label": me,
              className: `h-8 min-w-0 flex-1 bg-transparent font-mono text-xs text-foreground outline-none`,
              onBlur: he,
              onChange: ge,
              onFocus: _e,
              spellCheck: !1,
              value: h,
            }),
          }),
        ],
      })),
      (t[68] = h),
      (t[69] = me),
      (t[70] = he),
      (t[71] = ge),
      (t[72] = G))
    : (G = t[72]);
  let K;
  t[73] !== fe || t[74] !== G
    ? ((K = (0, U.jsxs)(`div`, {
        className: `grid grid-cols-[1fr_1.2fr] gap-2`,
        children: [fe, G],
      })),
      (t[73] = fe),
      (t[74] = G),
      (t[75] = K))
    : (K = t[75]);
  let ve;
  t[76] !== P || t[77] !== ie || t[78] !== K
    ? ((ve = (0, U.jsxs)(`div`, { className: `grid gap-3 px-3 pb-3 pt-3`, children: [P, ie, K] })),
      (t[76] = P),
      (t[77] = ie),
      (t[78] = K),
      (t[79] = ve))
    : (ve = t[79]);
  let q;
  return (
    t[80] !== N || t[81] !== ve
      ? ((q = (0, U.jsxs)(`div`, { className: `w-72`, children: [N, ve] })),
        (t[80] = N),
        (t[81] = ve),
        (t[82] = q))
      : (q = t[82]),
    q
  );
}
function me(e) {
  let t = (0, oe.c)(30),
    { label: n, value: r, onChange: i, onEditStart: a, onEditCancel: o, onInteract: s } = e,
    [c] = (0, R.useState)(fe),
    l = (0, R.useRef)(!1),
    u;
  t[0] === c.flush ? (u = t[1]) : ((u = () => c.flush), (t[0] = c.flush), (t[1] = u));
  let d;
  (t[2] === c ? (d = t[3]) : ((d = [c]), (t[2] = c), (t[3] = d)), (0, R.useEffect)(u, d));
  let p;
  t[4] !== c || t[5] !== o || t[6] !== a
    ? ((p = (e, t) => {
        ((l.current = !e && t.reason === `escape-key`),
          e ? a?.() : (c.flush(), l.current && o?.()));
      }),
      (t[4] = c),
      (t[5] = o),
      (t[6] = a),
      (t[7] = p))
    : (p = t[7]);
  let g = `Choose ${n} color`,
    _;
  t[8] === r
    ? (_ = t[9])
    : ((_ = (0, U.jsx)(`span`, {
        className: `absolute inset-0 rounded-full shadow-sm`,
        style: { backgroundColor: r },
      })),
      (t[8] = r),
      (t[9] = _));
  let v;
  t[10] !== s || t[11] !== g || t[12] !== _
    ? ((v = (0, U.jsx)(f, {
        render: (0, U.jsx)(P, {
          render: (0, U.jsx)(`button`, {
            "aria-label": g,
            className: `relative flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full border border-foreground/30 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-ring`,
            onFocus: s,
            onPointerDown: s,
            type: `button`,
            children: _,
          }),
        }),
      })),
      (t[10] = s),
      (t[11] = g),
      (t[12] = _),
      (t[13] = v))
    : (v = t[13]);
  let y = `Choose ${n} color`,
    b;
  t[14] === y
    ? (b = t[15])
    : ((b = (0, U.jsx)(m, { side: `top`, children: y })), (t[14] = y), (t[15] = b));
  let x;
  t[16] !== v || t[17] !== b
    ? ((x = (0, U.jsxs)(h, { children: [v, b] })), (t[16] = v), (t[17] = b), (t[18] = x))
    : (x = t[18]);
  let S;
  t[19] === i
    ? (S = t[20])
    : ((S = (e) => {
        l.current || i(e);
      }),
      (t[19] = i),
      (t[20] = S));
  let C;
  t[21] !== c || t[22] !== n || t[23] !== S || t[24] !== r
    ? ((C = (0, U.jsx)(N, {
        align: `end`,
        padding: `none`,
        "data-theme-editor-panel": ``,
        side: `bottom`,
        sideOffset: 10,
        children: (0, U.jsx)(pe, { committer: c, label: n, onChange: S, value: r }),
      })),
      (t[21] = c),
      (t[22] = n),
      (t[23] = S),
      (t[24] = r),
      (t[25] = C))
    : (C = t[25]);
  let w;
  return (
    t[26] !== C || t[27] !== p || t[28] !== x
      ? ((w = (0, U.jsxs)(F, { onOpenChange: p, children: [x, C] })),
        (t[26] = C),
        (t[27] = p),
        (t[28] = x),
        (t[29] = w))
      : (w = t[29]),
    w
  );
}
var he = (0, R.memo)(function (e) {
  let t = (0, oe.c)(66),
    {
      role: n,
      value: r,
      onChange: i,
      onEditStart: a,
      onEditCancel: o,
      onSelect: s,
      onToggleSelected: c,
      selected: l,
      label: u,
    } = e,
    d = l !== void 0 && l,
    p;
  t[0] !== u || t[1] !== n ? ((p = u ?? se(n)), (t[0] = u), (t[1] = n), (t[2] = p)) : (p = t[2]);
  let v = p,
    b;
  t[3] === r ? (b = t[4]) : ((b = y(r)), (t[3] = r), (t[4] = b));
  let x = b,
    S = x ? r : `#000000`,
    w;
  t[5] === r
    ? (w = t[6])
    : ((w = r.trim().toLowerCase().startsWith(`oklch(`) ? (C(r) ?? r) : r), (t[5] = r), (t[6] = w));
  let T = w,
    E = d && `bg-accent/60 inset-ring inset-ring-ring`,
    D;
  t[7] === E
    ? (D = t[8])
    : ((D = _(
        `flex min-h-11 min-w-0 items-center gap-2 rounded-lg px-2 py-1.5 transition-[background-color,box-shadow]`,
        E,
      )),
      (t[7] = E),
      (t[8] = D));
  let O = `${d ? `Hide` : `Show`} ${v} usage`,
    k;
  t[9] !== c || t[10] !== n
    ? ((k = () => c?.(n)), (t[9] = c), (t[10] = n), (t[11] = k))
    : (k = t[11]);
  let A;
  t[12] === v
    ? (A = t[13])
    : ((A = (0, U.jsx)(`span`, { className: `min-w-0 flex-1 truncate`, children: v })),
      (t[12] = v),
      (t[13] = A));
  let j;
  t[14] !== d || t[15] !== O || t[16] !== k || t[17] !== A
    ? ((j = (0, U.jsx)(f, {
        render: (0, U.jsx)(`button`, {
          "aria-label": O,
          "aria-pressed": d,
          className: `flex min-w-0 flex-1 cursor-pointer items-center rounded-md text-left text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring`,
          onClick: k,
          type: `button`,
          children: A,
        }),
      })),
      (t[14] = d),
      (t[15] = O),
      (t[16] = k),
      (t[17] = A),
      (t[18] = j))
    : (j = t[18]);
  let ee = `${d ? `Hide` : `Show`} where ${v} is used`,
    M;
  t[19] === ee
    ? (M = t[20])
    : ((M = (0, U.jsx)(m, { side: `top`, children: ee })), (t[19] = ee), (t[20] = M));
  let N;
  t[21] !== j || t[22] !== M
    ? ((N = (0, U.jsxs)(h, { children: [j, M] })), (t[21] = j), (t[22] = M), (t[23] = N))
    : (N = t[23]);
  let P;
  t[24] !== i || t[25] !== n
    ? ((P = (e) => i(n, e)), (t[24] = i), (t[25] = n), (t[26] = P))
    : (P = t[26]);
  let F;
  t[27] !== o || t[28] !== n
    ? ((F = () => o?.(n)), (t[27] = o), (t[28] = n), (t[29] = F))
    : (F = t[29]);
  let I;
  t[30] !== a || t[31] !== n
    ? ((I = () => a?.(n)), (t[30] = a), (t[31] = n), (t[32] = I))
    : (I = t[32]);
  let te;
  t[33] !== s || t[34] !== n
    ? ((te = () => s?.(n)), (t[33] = s), (t[34] = n), (t[35] = te))
    : (te = t[35]);
  let L;
  t[36] !== v || t[37] !== S || t[38] !== P || t[39] !== F || t[40] !== I || t[41] !== te
    ? ((L = (0, U.jsx)(me, {
        label: v,
        onChange: P,
        onEditCancel: F,
        onEditStart: I,
        onInteract: te,
        value: S,
      })),
      (t[36] = v),
      (t[37] = S),
      (t[38] = P),
      (t[39] = F),
      (t[40] = I),
      (t[41] = te),
      (t[42] = L))
    : (L = t[42]);
  let ne = !x,
    re = `${v} hex value`,
    ie = `${n}-hex`,
    ae;
  t[43] !== i || t[44] !== n
    ? ((ae = (e) => i(n, e.currentTarget.value)), (t[43] = i), (t[44] = n), (t[45] = ae))
    : (ae = t[45]);
  let R, z;
  t[46] !== s || t[47] !== n
    ? ((R = () => s?.(n)), (z = () => s?.(n)), (t[46] = s), (t[47] = n), (t[48] = R), (t[49] = z))
    : ((R = t[48]), (z = t[49]));
  let B;
  t[50] !== T ||
  t[51] !== ne ||
  t[52] !== re ||
  t[53] !== ie ||
  t[54] !== ae ||
  t[55] !== R ||
  t[56] !== z
    ? ((B = (0, U.jsx)(g, {
        "aria-invalid": ne,
        "aria-label": re,
        className: `w-28 shrink-0`,
        font: `mono`,
        id: ie,
        nativeInput: !0,
        onChange: ae,
        onFocus: R,
        onPointerDown: z,
        size: `compact`,
        value: T,
      })),
      (t[50] = T),
      (t[51] = ne),
      (t[52] = re),
      (t[53] = ie),
      (t[54] = ae),
      (t[55] = R),
      (t[56] = z),
      (t[57] = B))
    : (B = t[57]);
  let V;
  t[58] !== L || t[59] !== B
    ? ((V = (0, U.jsxs)(`div`, {
        className: `ml-auto flex shrink-0 items-center gap-2`,
        children: [L, B],
      })),
      (t[58] = L),
      (t[59] = B),
      (t[60] = V))
    : (V = t[60]);
  let H;
  return (
    t[61] !== n || t[62] !== N || t[63] !== V || t[64] !== D
      ? ((H = (0, U.jsxs)(`div`, { className: D, "data-theme-color-role": n, children: [N, V] })),
        (t[61] = n),
        (t[62] = N),
        (t[63] = V),
        (t[64] = D),
        (t[65] = H))
      : (H = t[65]),
    H
  );
});
function ge(e) {
  let t = (0, oe.c)(37),
    { value: n, onChange: r } = e,
    i = (0, R.useId)(),
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = { line: 1, column: 1 }), (t[0] = a))
    : (a = t[0]);
  let [o, s] = (0, R.useState)(a),
    [c, l] = (0, R.useState)(!0),
    u;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = function (e) {
        let t = e.value.slice(0, e.selectionStart).split(`
`);
        s({ line: t.length, column: (t.at(-1)?.length ?? 0) + 1 });
      }),
      (t[1] = u))
    : (u = t[1]);
  let d = u,
    f;
  t[2] === r
    ? (f = t[3])
    : ((f = function (e, t) {
        (document.execCommand(`insertText`, !1, t) ||
          e.setRangeText(t, e.selectionStart, e.selectionEnd, `end`),
          r(e.value),
          d(e));
      }),
      (t[2] = r),
      (t[3] = f));
  let m = f,
    h;
  t[4] !== m || t[5] !== c
    ? ((h = function (e) {
        if (e.nativeEvent.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
        let t = e.currentTarget;
        if (e.key === `Escape`) (e.preventDefault(), e.stopPropagation(), l(!1));
        else if (e.key === `Tab` && c) {
          e.preventDefault();
          let n = t.selectionStart,
            r = t.selectionEnd,
            i =
              n === 0
                ? 0
                : t.value.lastIndexOf(
                    `
`,
                    n - 1,
                  ) + 1;
          if (n === r && !e.shiftKey) m(t, `  `);
          else if (n === r) {
            let e = t.value.slice(i).match(/^(?: {1,2}|\t)/)?.[0] ?? ``;
            if (!e) return;
            (t.setSelectionRange(i, i + e.length),
              m(t, ``),
              t.setSelectionRange(Math.max(i, n - e.length), Math.max(i, r - e.length)));
          } else {
            let a =
                r > n &&
                t.value[r - 1] ===
                  `
`
                  ? r - 1
                  : r,
              o = t.value
                .slice(i, a)
                .split(`
`)
                .map((t) => (e.shiftKey ? t.replace(/^(?: {1,2}|\t)/, ``) : `  ${t}`)).join(`
`);
            (t.setSelectionRange(i, a), m(t, o), t.setSelectionRange(i, i + o.length));
          }
          d(t);
        } else if (e.key === `Enter` && t.selectionStart === t.selectionEnd) {
          let n =
              t.value
                .slice(0, t.selectionStart)
                .split(`
`)
                .at(-1) ?? ``,
            r = n.match(/^[\t ]*/)?.[0] ?? ``;
          (e.preventDefault(), m(t, `\n${r}${n.trimEnd().endsWith(`{`) ? `  ` : ``}`));
        }
      }),
      (t[4] = m),
      (t[5] = c),
      (t[6] = h))
    : (h = t[6]);
  let g = h,
    _;
  t[7] === Symbol.for(`react.memo_cache_sentinel`) ? ((_ = () => l(!0)), (t[7] = _)) : (_ = t[7]);
  let v;
  t[8] === r
    ? (v = t[9])
    : ((v = (e) => {
        (r(e.currentTarget.value), d(e.currentTarget));
      }),
      (t[8] = r),
      (t[9] = v));
  let y;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (e) => d(e.currentTarget)), (t[10] = y))
    : (y = t[10]);
  let b;
  t[11] !== g || t[12] !== i || t[13] !== v || t[14] !== n
    ? ((b = (0, U.jsx)(`textarea`, {
        "aria-label": `Custom CSS`,
        "aria-describedby": i,
        autoCapitalize: `off`,
        autoComplete: `off`,
        autoCorrect: `off`,
        spellCheck: !1,
        wrap: `off`,
        className: `block h-52 w-full resize-none bg-transparent p-3 font-mono text-xs leading-5 outline-none`,
        value: n,
        onFocus: _,
        onChange: v,
        onSelect: y,
        onKeyDown: g,
      })),
      (t[11] = g),
      (t[12] = i),
      (t[13] = v),
      (t[14] = n),
      (t[15] = b))
    : (b = t[15]);
  let x;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, U.jsx)(`span`, { children: `CSS` })), (t[16] = x))
    : (x = t[16]);
  let S;
  t[17] !== o.column || t[18] !== o.line
    ? ((S = (0, U.jsxs)(`div`, {
        className: `flex items-center justify-between border-t border-input px-3 py-1 font-mono text-xs`,
        children: [x, (0, U.jsxs)(`span`, { children: [`Ln `, o.line, `, Col `, o.column] })],
      })),
      (t[17] = o.column),
      (t[18] = o.line),
      (t[19] = S))
    : (S = t[19]);
  let C;
  t[20] !== S || t[21] !== b
    ? ((C = (0, U.jsxs)(`div`, {
        className: `overflow-hidden rounded-lg border border-input bg-code text-foreground focus-within:border-ring focus-within:ring-3 focus-within:ring-inset focus-within:ring-ring/24`,
        children: [b, S],
      })),
      (t[20] = S),
      (t[21] = b),
      (t[22] = C))
    : (C = t[22]);
  let w = c
      ? `Tab indents. Shift+Tab unindents. Press Escape, then Tab to leave.`
      : `Tab moves to the next control.`,
    T;
  t[23] !== i || t[24] !== w
    ? ((T = (0, U.jsx)(`p`, { id: i, className: `text-xs text-muted-foreground`, children: w })),
      (t[23] = i),
      (t[24] = w),
      (t[25] = T))
    : (T = t[25]);
  let E = !n,
    D;
  t[26] === r
    ? (D = t[27])
    : ((D = () => {
        (r(``), s({ line: 1, column: 1 }));
      }),
      (t[26] = r),
      (t[27] = D));
  let O;
  t[28] !== E || t[29] !== D
    ? ((O = (0, U.jsx)(p, {
        size: `xs`,
        variant: `ghost`,
        disabled: E,
        onClick: D,
        children: `Clear CSS`,
      })),
      (t[28] = E),
      (t[29] = D),
      (t[30] = O))
    : (O = t[30]);
  let k;
  t[31] !== T || t[32] !== O
    ? ((k = (0, U.jsxs)(`div`, {
        className: `flex items-start justify-between gap-2`,
        children: [T, O],
      })),
      (t[31] = T),
      (t[32] = O),
      (t[33] = k))
    : (k = t[33]);
  let A;
  return (
    t[34] !== C || t[35] !== k
      ? ((A = (0, U.jsxs)(`div`, { className: `space-y-2`, children: [C, k] })),
        (t[34] = C),
        (t[35] = k),
        (t[36] = A))
      : (A = t[36]),
    A
  );
}
var _e = [`background`, `border`, `foreground`],
  G = `data-theme-inspector-match`,
  K = `data-theme-token-probe`,
  ve = `#01fea7`,
  q = `#fe01a7`,
  ye = `theme-inspector-spotlight`,
  J = `theme-inspector-spotlight-mask`,
  be = `theme-inspector-spotlight-glow`,
  Y = `theme-inspector-hover`,
  xe = `http://www.w3.org/2000/svg`,
  Se = {
    background: `canvas`,
    foreground: `text`,
    card: `surface`,
    "card-foreground": `text`,
    popover: `surfaceOverlay`,
    "popover-foreground": `text`,
    "surface-raised": `surfaceRaised`,
    primary: `messageAction`,
    "primary-foreground": `messageActionForeground`,
    secondary: `secondary`,
    "secondary-foreground": `secondaryForeground`,
    muted: `muted`,
    "muted-foreground": `mutedForeground`,
    placeholder: `placeholder`,
    "secondary-label": `secondaryLabel`,
    "icon-muted": `iconMuted`,
    accent: `accentSurface`,
    "accent-foreground": `accentSurfaceForeground`,
    destructive: `error`,
    "destructive-foreground": `errorForeground`,
    error: `error`,
    "error-foreground": `errorForeground`,
    "error-surface": `errorSurface`,
    warning: `warning`,
    "warning-foreground": `warningForeground`,
    "warning-surface": `warningSurface`,
    update: `update`,
    "update-foreground": `updateForeground`,
    "update-surface": `updateSurface`,
    message: `messageSurface`,
    "message-foreground": `messageForeground`,
    "message-action": `messageAction`,
    "message-action-foreground": `messageActionForeground`,
    "message-action-hover": `messageActionHover`,
    sidebar: `sidebar`,
    "sidebar-foreground": `sidebarForeground`,
    "sidebar-muted-foreground": `sidebarMutedForeground`,
    "sidebar-control-surface": `sidebarControlSurface`,
    "sidebar-row-hover": `sidebarRowHover`,
    "sidebar-row-active": `sidebarRowActive`,
    "sidebar-row-selected": `sidebarRowSelected`,
    "sidebar-border": `sidebarBorder`,
    border: `border`,
    input: `input`,
    ring: `focus`,
  },
  Ce = {
    background: [`bg-`],
    border: [`border-`, `outline-`, `ring-`],
    foreground: [`text-`, `caret-`, `fill-`, `stroke-`],
  };
function we(e) {
  document.querySelectorAll(`[${e}]`).forEach((t) => t.removeAttribute(e));
}
function Te() {
  (we(G), document.getElementById(ye)?.remove());
}
function Ee() {
  document.getElementById(Y)?.remove();
}
function X(e) {
  return document.createElementNS(xe, e);
}
function De(e) {
  let t = e.getBoundingClientRect();
  if (
    t.width <= 0 ||
    t.height <= 0 ||
    t.right < 0 ||
    t.bottom < 0 ||
    t.left > window.innerWidth ||
    t.top > window.innerHeight
  )
    return null;
  let n = t.left - 5,
    r = t.top - 5,
    i = Number.parseFloat(window.getComputedStyle(e).borderTopLeftRadius) || 0;
  return {
    x: n,
    y: r,
    width: t.width + 10,
    height: t.height + 10,
    radius: Math.min(18, Math.max(7, i + 5)),
  };
}
function Oe(e, t) {
  let n = De(e.element);
  if (!n) {
    Ee();
    return;
  }
  let r = document.getElementById(Y);
  if (!r) {
    ((r = document.createElement(`div`)), (r.id = Y), r.setAttribute(`aria-hidden`, `true`));
    let e = document.createElement(`span`);
    ((e.dataset.themeInspectorHoverLabel = ``), r.append(e), document.body.append(r));
  }
  ((r.style.left = `${n.x}px`),
    (r.style.top = `${n.y}px`),
    (r.style.width = `${n.width}px`),
    (r.style.height = `${n.height}px`),
    (r.style.borderRadius = `${n.radius}px`),
    (r.dataset.placement = n.y < 32 ? `below` : `above`));
  let i = r.querySelector(`[data-theme-inspector-hover-label]`);
  i && (i.textContent = t);
}
function ke(e) {
  let t = new Map();
  for (let n of e) {
    let e = De(n);
    if (!e) continue;
    let r = [e.x, e.y, e.width, e.height].map((e) => Math.round(e)).join(`:`);
    t.set(r, e);
  }
  if (t.size === 0) {
    document.getElementById(ye)?.remove();
    return;
  }
  let n = document.getElementById(ye);
  (n ||
    ((n = X(`svg`)),
    (n.id = ye),
    n.setAttribute(`aria-hidden`, `true`),
    n.setAttribute(`focusable`, `false`),
    document.body.append(n)),
    n.setAttribute(`viewBox`, `0 0 ${window.innerWidth} ${window.innerHeight}`));
  let r = X(`defs`),
    i = X(`mask`);
  ((i.id = J), i.setAttribute(`maskUnits`, `userSpaceOnUse`));
  let a = X(`rect`);
  (a.setAttribute(`width`, String(window.innerWidth)),
    a.setAttribute(`height`, String(window.innerHeight)),
    a.setAttribute(`fill`, `white`),
    i.append(a));
  let o = X(`filter`);
  ((o.id = be),
    o.setAttribute(`x`, `-50%`),
    o.setAttribute(`y`, `-50%`),
    o.setAttribute(`width`, `200%`),
    o.setAttribute(`height`, `200%`));
  let s = X(`feGaussianBlur`);
  (s.setAttribute(`stdDeviation`, `5`), s.setAttribute(`result`, `blur`));
  let c = X(`feMerge`),
    l = X(`feMergeNode`);
  l.setAttribute(`in`, `blur`);
  let u = X(`feMergeNode`);
  (u.setAttribute(`in`, `SourceGraphic`), c.append(l, u), o.append(s, c), r.append(i, o));
  let d = X(`g`);
  for (let e of t.values()) {
    let t = X(`rect`);
    (t.setAttribute(`x`, String(e.x)),
      t.setAttribute(`y`, String(e.y)),
      t.setAttribute(`width`, String(e.width)),
      t.setAttribute(`height`, String(e.height)),
      t.setAttribute(`rx`, String(e.radius)),
      t.setAttribute(`fill`, `black`),
      i.append(t));
    let n = t.cloneNode(!1);
    (n.removeAttribute(`fill`),
      n.setAttribute(`class`, `theme-inspector-spotlight-glow`),
      n.setAttribute(`filter`, `url(#${be})`),
      d.append(n));
  }
  let f = X(`rect`);
  (f.setAttribute(`class`, `theme-inspector-spotlight-dimmer`),
    f.setAttribute(`width`, String(window.innerWidth)),
    f.setAttribute(`height`, String(window.innerHeight)),
    f.setAttribute(`mask`, `url(#${J})`),
    n.replaceChildren(r, f, d));
}
function Ae() {
  ke([...document.querySelectorAll(`[${G}]`)]);
}
function je(e) {
  return e.matches(`input, textarea, select, option`)
    ? !0
    : Array.from(e.childNodes).some(
        (e) => e.nodeType === Node.TEXT_NODE && !!e.textContent?.trim(),
      );
}
function Me(e, { forHitTest: t = !1 } = {}) {
  let n = window.getComputedStyle(e);
  if (n.display === `none` || n.visibility === `hidden` || Number(n.opacity) === 0) return null;
  let r = [];
  for (let [e, t, i] of [
    [n.borderTopColor, n.borderTopStyle, n.borderTopWidth],
    [n.borderRightColor, n.borderRightStyle, n.borderRightWidth],
    [n.borderBottomColor, n.borderBottomStyle, n.borderBottomWidth],
    [n.borderLeftColor, n.borderLeftStyle, n.borderLeftWidth],
  ])
    t !== `none` && Number.parseFloat(i) > 0 && r.push(e);
  (n.outlineStyle !== `none` && Number.parseFloat(n.outlineWidth) > 0 && r.push(n.outlineColor),
    n.borderImageSource !== `none` && r.push(n.borderImageSource),
    n.boxShadow !== `none` && r.push(n.boxShadow));
  let i = [];
  return (
    (t || je(e)) && i.push(n.color),
    e instanceof SVGElement && i.push(n.fill, n.stroke),
    e.matches(`input, textarea`) && i.push(n.caretColor),
    n.textDecorationLine !== `none` && i.push(n.textDecorationColor),
    n.textShadow !== `none` && i.push(n.textShadow),
    {
      background: [n.backgroundColor, n.backgroundImage].join(`
`),
      border: r.join(`
`),
      foreground: i.join(`
`),
    }
  );
}
function Ne(e, t) {
  return _e.filter((n) => e[n] !== t[n]);
}
function Pe(e) {
  let n = t(),
    r = n.hasAttribute(K);
  r || n.setAttribute(K, ``);
  try {
    return e();
  } finally {
    (window.getComputedStyle(n).color, r || n.removeAttribute(K));
  }
}
function Fe(e) {
  let n = t(),
    r = D(e),
    i = n.style.getPropertyValue(r),
    a = n.style.getPropertyPriority(r),
    o = i.trim().toLowerCase() === ve ? q : ve;
  return (
    n.style.setProperty(r, o, `important`),
    () => {
      i ? n.style.setProperty(r, i, a) : n.style.removeProperty(r);
    }
  );
}
function Ie(e) {
  let t = e.map(Fe);
  return () => {
    for (let e of t.toReversed()) e();
  };
}
function Le() {
  return [document.body, ...document.body.querySelectorAll(`*`)].filter(
    (e) => !e.closest(`[data-theme-editor-panel]`) && !e.closest(`#${ye}, #${Y}`),
  );
}
function Re(e, t) {
  if (e.includes(`:`)) return null;
  for (let n of Ce[t])
    if (e.startsWith(n)) return Se[e.slice(n.length).split(`/`, 1)[0] ?? ``] ?? null;
  return null;
}
function ze(e) {
  for (let t of _e)
    for (let n of e.classList) {
      let e = Re(n, t);
      if (e) return e;
    }
  return null;
}
function Be(e) {
  let t = [],
    n = e;
  for (; n && n !== document.documentElement;)
    (n.closest(`[data-theme-editor-panel]`) || t.push(n), (n = n.parentElement));
  return t;
}
function Ve(e) {
  if (e.closest(`[data-theme-editor-panel]`)) return null;
  for (let t of Be(e)) {
    let e = ze(t);
    if (e) return { element: t, role: e };
  }
  return null;
}
function He(e) {
  we(G);
  let t = Le(),
    n = Pe(() => {
      let n = new Map();
      for (let e of t) {
        let t = Me(e);
        t && n.set(e, t);
      }
      let r = Ie(e),
        i = new Set();
      try {
        for (let [e, t] of n) {
          let n = Me(e);
          n && Ne(t, n).length > 0 && i.add(e);
        }
      } finally {
        r();
      }
      return i;
    }),
    r = new Set();
  for (let e of n) r.add(e instanceof SVGElement ? (e.closest(`svg`) ?? e) : e);
  for (let e of r) e.setAttribute(G, ``);
  return (ke([...r]), r.size);
}
function Ue(e) {
  if (e.closest(`[data-theme-editor-panel]`)) return null;
  let t = Be(e),
    n = Ve(e);
  if (n) return n;
  let r = Pe(() => {
    let e = new Map(),
      n = new Map();
    for (let n of t) {
      let t = Me(n, { forHitTest: !0 });
      t && e.set(n, t);
    }
    for (let t of O) {
      let r = Fe(t);
      try {
        for (let [r, i] of e) {
          let e = Me(r, { forHitTest: !0 });
          if (!e) continue;
          let a = n.get(r) ?? {};
          for (let n of Ne(i, e)) a[n] ??= t;
          n.set(r, a);
        }
      } finally {
        r();
      }
    }
    return n;
  });
  for (let e of t) {
    let t = r.get(e);
    if (t)
      for (let n of _e) {
        let r = t[n];
        if (r) return { element: e, role: r };
      }
  }
  return null;
}
var We = [`canvas`, `accent`],
  Ge = [
    {
      id: `foundation`,
      title: `Foundation`,
      families: [
        {
          id: `background`,
          label: `Background`,
          role: `canvas`,
          roles: [`canvas`, `chrome`, `toolbar`],
        },
        { id: `surface`, label: `Surface`, role: `surface`, roles: [`surface`] },
        {
          id: `raised-surface`,
          label: `Raised surface`,
          role: `surfaceRaised`,
          roles: [`surfaceRaised`],
        },
        { id: `overlay`, label: `Overlay`, role: `surfaceOverlay`, roles: [`surfaceOverlay`] },
        {
          id: `text`,
          label: `Text`,
          role: `text`,
          roles: [`text`, `toolbarForeground`, `toolbarControlForeground`],
        },
        {
          id: `muted-text`,
          label: `Muted text`,
          role: `mutedForeground`,
          roles: [
            `textMuted`,
            `mutedForeground`,
            `placeholder`,
            `secondaryLabel`,
            `iconMuted`,
            `sidebarMutedForeground`,
          ],
        },
        {
          id: `border`,
          label: `Border`,
          role: `border`,
          roles: [`border`, `toolbarBorder`, `sidebarBorder`],
        },
        { id: `input`, label: `Input`, role: `input`, roles: [`input`] },
      ],
    },
    {
      id: `brand-content`,
      title: `Brand & content`,
      families: [
        {
          id: `subtle-surface`,
          label: `Subtle surface`,
          role: `secondary`,
          roles: [`secondary`, `secondaryForeground`, `muted`, `toolbarControl`],
        },
        {
          id: `highlight-surface`,
          label: `Highlight surface`,
          role: `accentSurface`,
          roles: [`accentSurface`, `accentSurfaceForeground`, `toolbarControlHover`],
        },
        {
          id: `accent`,
          label: `Accent`,
          role: `accent`,
          roles: [
            `accent`,
            `accentForeground`,
            `focus`,
            `update`,
            `updateForeground`,
            `updateSurface`,
            `terminalCursor`,
          ],
        },
        {
          id: `action`,
          label: `Action`,
          role: `messageAction`,
          roles: [`messageAction`, `messageActionForeground`, `messageActionHover`],
        },
        {
          id: `message-surface`,
          label: `Message surface`,
          role: `messageSurface`,
          roles: [`messageSurface`, `messageForeground`],
        },
        {
          id: `code-surface`,
          label: `Code surface`,
          role: `codeBackground`,
          roles: [`codeBackground`, `codeForeground`],
        },
      ],
    },
    {
      id: `search`,
      title: `Search`,
      families: [
        {
          id: `search-matches`,
          label: `Search matches`,
          role: `searchMatchBackground`,
          roles: [`searchMatchBackground`, `searchMatchForeground`],
        },
        {
          id: `current-match`,
          label: `Current match`,
          role: `searchMatchActiveBackground`,
          roles: [`searchMatchActiveBackground`, `searchMatchActiveForeground`],
        },
      ],
    },
    {
      id: `context`,
      title: `Context`,
      families: [
        {
          id: `sidebar-background`,
          label: `Sidebar background`,
          role: `sidebar`,
          roles: [`sidebar`, `sidebarForeground`],
        },
        {
          id: `sidebar-controls`,
          label: `Sidebar controls`,
          role: `sidebarControlSurface`,
          roles: [`sidebarControlSurface`],
        },
        {
          id: `sidebar-selection`,
          label: `Sidebar selection`,
          role: `sidebarRowSelected`,
          roles: [`sidebarRowHover`, `sidebarRowActive`, `sidebarRowSelected`],
        },
        {
          id: `terminal-background`,
          label: `Terminal background`,
          role: `terminalBackground`,
          roles: [
            `terminalBackground`,
            `terminalForeground`,
            `terminalSelection`,
            `terminalScrollbar`,
            `terminalScrollbarHover`,
          ],
        },
      ],
    },
    {
      id: `status`,
      title: `Status`,
      families: [
        {
          id: `error`,
          label: `Error`,
          role: `error`,
          roles: [`error`, `errorForeground`, `errorSurface`],
        },
        {
          id: `warning`,
          label: `Warning`,
          role: `warning`,
          roles: [`warning`, `warningForeground`, `warningSurface`],
        },
      ],
    },
  ],
  Z = Ge.flatMap((e) => e.families),
  Ke = new Map(Z.flatMap((e) => e.roles.map((t) => [t, e])));
function qe(e) {
  return Ke.get(e) ?? null;
}
function Q(e) {
  return { ...A(e) };
}
function Je() {
  return { light: Q(`light`), dark: Q(`dark`) };
}
function Ye(e) {
  return y(e.trim());
}
function Xe(e, t) {
  let n = A(e);
  return E(e, Ye(t.canvas) ? t.canvas : n.canvas, Ye(t.accent) ? t.accent : n.accent);
}
var Ze = 8,
  Qe = 280,
  $e = 220;
function et(e, t, n, r) {
  let i = Math.max(Ze, e.width - r - Ze),
    a = Math.max(Ze, e.height - 48);
  return { x: Math.min(Math.max(t, Ze), i), y: Math.min(Math.max(n, Ze), a) };
}
var tt = () => ({ width: window.innerWidth, height: window.innerHeight });
function nt(e, t) {
  try {
    k(e.id);
  } catch (e) {
    try {
      b(t);
    } catch {}
    throw e;
  }
}
function rt(e) {
  let t = (0, oe.c)(140),
    {
      open: n,
      onOpenChange: r,
      onSaved: i,
      editingTheme: y,
      initialAppearance: C,
      seedTheme: E,
      seedName: D,
      restoreTheme: A,
    } = e,
    N = y !== null,
    [P, F] = (0, R.useState)(``),
    [I, te] = (0, R.useState)(C),
    [L, ne] = (0, R.useState)(!1),
    [z, B] = (0, R.useState)(st),
    V;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = { light: !1, dark: !1 }), (t[0] = V))
    : (V = t[0]);
  let [ce, le] = (0, R.useState)(V),
    [W, ue] = (0, R.useState)(!1),
    [de, fe] = (0, R.useState)(``),
    [pe, me] = (0, R.useState)(!1),
    [_e, G] = (0, R.useState)(null),
    [K, ve] = (0, R.useState)(!1),
    [q, ye] = (0, R.useState)(``),
    [J, be] = (0, R.useState)(!1),
    [Y, xe] = (0, R.useState)(null),
    [Se, Ce] = (0, R.useState)(null),
    [we, X] = (0, R.useState)(null),
    [De, ke] = (0, R.useState)(null),
    je = (0, R.useRef)(null),
    Me = (0, R.useRef)(null),
    Ne = (0, R.useRef)(null),
    Pe = (0, R.useRef)(null),
    [Fe, Ie] = (0, R.useState)(!1);
  if (Fe !== n && (Ie(n), n)) {
    let e = y ?? E ?? null,
      t = Je(),
      n = e ? (T(e, C) ? C : e.appearance) : C;
    if (e) {
      t[e.appearance] = { ...e.colors };
      for (let n of [`light`, `dark`]) {
        let r = e.variants?.[n];
        r && (t[n] = { ...r });
      }
    }
    (F(y?.label ?? D ?? ``),
      te(n),
      ne(e !== null && e.managed !== !0),
      le({ light: !1, dark: !1 }),
      ue(e !== null && e.managed !== !0),
      B(t),
      fe(e?.css ?? ``),
      me(!!e?.css),
      xe(null),
      Ce(null),
      be(!1),
      G(null));
  }
  let Le;
  t[1] === P ? (Le = t[2]) : ((Le = w(P)), (t[1] = P), (t[2] = Le));
  let Re = Le,
    ze;
  t[3] === P ? (ze = t[4]) : ((ze = P.trim().toLowerCase()), (t[3] = P), (t[4] = ze));
  let Be = ze,
    Z =
      Be === ``
        ? null
        : (j().find(
            (e) => e.id !== y?.id && (e.id === Re || e.label.trim().toLowerCase() === Be),
          ) ?? null),
    Ke = Z ? M(Z) : [],
    Q = de.trim() ? de : (Z?.css ?? ``),
    rt = y ? M(y) : null,
    ct = (e) =>
      rt && !rt.includes(e)
        ? `“${y?.label}” has no ${e} palette. Create a theme with the same name to add one.`
        : !N && Ke.includes(e)
          ? `“${Z?.label}” already has a ${e} palette.`
          : null,
    lt = N || Z === null ? null : `${Z.id}:${Ke.join(`,`)}`,
    [ut, dt] = (0, R.useState)(null);
  (ut !== lt &&
    (dt(lt),
    lt !== null && Ke.length === 1 && Ke.includes(I) && te(Ke[0] === `light` ? `dark` : `light`)),
    (0, R.useEffect)(() => {
      n && ee(z[I], I, Q);
    }, [I, z, Q, n]));
  let ft, pt;
  (t[5] !== n || t[6] !== A
    ? ((ft = () => {
        if (n)
          return () => {
            A();
          };
      }),
      (pt = [n, A]),
      (t[5] = n),
      (t[6] = A),
      (t[7] = ft),
      (t[8] = pt))
    : ((ft = t[7]), (pt = t[8])),
    (0, R.useEffect)(ft, pt));
  let mt;
  t[9] !== I || t[10] !== L
    ? ((mt = (e, t) => {
        (B((n) => {
          let r = { ...n[I], [e]: t },
            i = !L && We.includes(e) && Ye(t);
          return { ...n, [I]: L ? x(I, n[I], e, t) : i ? Xe(I, r) : r };
        }),
          !L && We.includes(e) && Ye(t) && le((e) => ({ ...e, [I]: !0 })),
          L && ue(!0));
      }),
      (t[9] = I),
      (t[10] = L),
      (t[11] = mt))
    : (mt = t[11]);
  let ht = mt,
    gt;
  t[12] !== z || t[13] !== W || t[14] !== ce
    ? ((gt = () => {
        Me.current = {
          colorsByAppearance: z,
          simpleColorsDirtyByAppearance: ce,
          shouldRegenerateGuidedColors: W,
        };
      }),
      (t[12] = z),
      (t[13] = W),
      (t[14] = ce),
      (t[15] = gt))
    : (gt = t[15]);
  let _t = gt,
    vt;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((vt = () => {
        let e = Me.current;
        ((Me.current = null),
          e &&
            (B(e.colorsByAppearance),
            le(e.simpleColorsDirtyByAppearance),
            ue(e.shouldRegenerateGuidedColors)));
      }),
      (t[16] = vt))
    : (vt = t[16]);
  let yt = vt,
    bt;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((bt = (e, t) => {
        let n = t !== void 0 && t,
          r = qe(e)?.role ?? e;
        (xe(r),
          We.includes(r) || (ne(!0), ye(``)),
          n &&
            requestAnimationFrame(() => {
              je.current
                ?.querySelector(`[data-theme-color-role="${r}"]`)
                ?.scrollIntoView({
                  behavior: window.matchMedia(`(prefers-reduced-motion: reduce)`).matches
                    ? `auto`
                    : `smooth`,
                  block: `nearest`,
                });
            }));
      }),
      (t[17] = bt))
    : (bt = t[17]);
  let xt = bt,
    St;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((St = (e) => {
        xe((t) => (t === e ? null : e));
      }),
      (t[18] = St))
    : (St = t[18]);
  let Ct = St,
    wt;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((wt = () => {
        (xe(null), Ce(null), be(!1));
      }),
      (t[19] = wt))
    : (wt = t[19]);
  let Tt = wt,
    Et;
  t[20] !== I || t[21] !== z || t[22] !== L || t[23] !== Y
    ? ((Et = (
        Y
          ? L
            ? (qe(Y)?.roles ?? [Y])
            : We.includes(Y)
              ? O.filter((e) => z[I][e].trim().toLowerCase() === z[I][Y].trim().toLowerCase())
              : [Y]
          : []
      ).join(`,`)),
      (t[20] = I),
      (t[21] = z),
      (t[22] = L),
      (t[23] = Y),
      (t[24] = Et))
    : (Et = t[24]);
  let Dt = Et,
    Ot,
    kt;
  (t[25] !== J || t[26] !== n || t[27] !== Dt || t[28] !== Y
    ? ((Ot = () => {
        if ((Te(), !n || Y === null || J)) return;
        let e = Dt.split(`,`),
          t = () => Ce(He(e));
        t();
        let r = null,
          i = null,
          a = performance.now(),
          o = () => {
            if (r !== null || i !== null) return;
            let e = Math.max(0, 500 - (performance.now() - a)),
              n = () => {
                ((r = null), (i = null), (a = performance.now()), t());
              };
            e === 0 ? (r = requestAnimationFrame(n)) : (i = setTimeout(n, e));
          },
          s = new MutationObserver((e) => {
            e.every(ot) || o();
          });
        s.observe(document.body, { childList: !0, subtree: !0 });
        let c = null,
          l = () => {
            c === null &&
              (c = requestAnimationFrame(() => {
                ((c = null), Ae());
              }));
          };
        return (
          window.addEventListener(`resize`, l),
          window.addEventListener(`scroll`, l, !0),
          () => {
            (s.disconnect(),
              r !== null && cancelAnimationFrame(r),
              i !== null && clearTimeout(i),
              c !== null && cancelAnimationFrame(c),
              window.removeEventListener(`resize`, l),
              window.removeEventListener(`scroll`, l, !0),
              Te(),
              Ce(null));
          }
        );
      }),
      (kt = [J, n, Dt, Y]),
      (t[25] = J),
      (t[26] = n),
      (t[27] = Dt),
      (t[28] = Y),
      (t[29] = Ot),
      (t[30] = kt))
    : ((Ot = t[29]), (kt = t[30])),
    (0, R.useEffect)(Ot, kt));
  let At, jt;
  (t[31] !== J || t[32] !== n
    ? ((At = () => {
        if (!n || !J) {
          Ee();
          return;
        }
        let e = !1,
          t = null,
          r = null,
          i = null,
          a = null,
          o = () => {
            i !== null && (window.clearTimeout(i), (i = null));
          },
          s = () => {
            (o(), (t = null), (r = null), Ee());
          },
          c = (e) => {
            ((r = e), Oe(e, qe(e.role)?.label ?? se(e.role)));
          },
          l = (e) => {
            let n = e.target;
            if (!(n instanceof Element) || n.closest(`[data-theme-editor-panel]`)) {
              s();
              return;
            }
            (o(), (t = n), (r = null));
            let a = Ve(n);
            a
              ? c(a)
              : (Ee(),
                (i = window.setTimeout(() => {
                  if (((i = null), t !== n || !n.isConnected)) return;
                  let e = Ue(n);
                  e && c(e);
                }, 140)));
          },
          u = (e) => {
            e.relatedTarget === null && s();
          },
          d = (n) => {
            let i = n.target;
            if (!(i instanceof Element) || i.closest(`[data-theme-editor-panel]`)) return;
            (n.preventDefault(), n.stopPropagation(), o());
            let a = t === i && r ? r : Ue(i);
            a && (s(), xt(a.role, !0), (e = !0));
          },
          f = (t) => {
            let n = t.target;
            n instanceof Element &&
              !n.closest(`[data-theme-editor-panel]`) &&
              (t.preventDefault(), t.stopPropagation(), e && be(!1), (e = !1));
          },
          p = (e) => {
            e.key === `Escape` && (e.preventDefault(), e.stopImmediatePropagation(), s(), Tt());
          },
          m = () => {
            r &&
              a === null &&
              (a = requestAnimationFrame(() => {
                ((a = null), r && Oe(r, qe(r.role)?.label ?? se(r.role)));
              }));
          },
          h = () => s();
        return (
          document.addEventListener(`pointerover`, l, !0),
          document.addEventListener(`pointerout`, u, !0),
          document.addEventListener(`pointerdown`, d, !0),
          document.addEventListener(`click`, f, !0),
          document.addEventListener(`keydown`, p, !0),
          window.addEventListener(`resize`, m),
          window.addEventListener(`scroll`, h, !0),
          () => {
            (document.removeEventListener(`pointerover`, l, !0),
              document.removeEventListener(`pointerout`, u, !0),
              document.removeEventListener(`pointerdown`, d, !0),
              document.removeEventListener(`click`, f, !0),
              document.removeEventListener(`keydown`, p, !0),
              window.removeEventListener(`resize`, m),
              window.removeEventListener(`scroll`, h, !0),
              o(),
              a !== null && cancelAnimationFrame(a),
              Ee());
          }
        );
      }),
      (jt = [Tt, J, n, xt]),
      (t[31] = J),
      (t[32] = n),
      (t[33] = At),
      (t[34] = jt))
    : ((At = t[33]), (jt = t[34])),
    (0, R.useEffect)(At, jt));
  let Mt;
  t[35] !== I || t[36] !== y || t[37] !== Y || t[38] !== W
    ? ((Mt = (e) => {
        if ((ne(e), e || (Y && !We.includes(Y) && xe(null), !W))) return;
        let t = y && M(y).length > 1 ? [`light`, `dark`] : [I];
        (le((e) => {
          let n = { ...e };
          for (let e of t) n[e] = !0;
          return n;
        }),
          B((e) => {
            let n = { ...e };
            for (let r of t) n[r] = Xe(r, e[r]);
            return n;
          }),
          ue(!1));
      }),
      (t[35] = I),
      (t[36] = y),
      (t[37] = Y),
      (t[38] = W),
      (t[39] = Mt))
    : (Mt = t[39]);
  let Nt = Mt,
    Pt = () => {
      if (!P.trim()) G(`Name your theme first.`);
      else if (Z?.css && de.trim() && Z.css !== de)
        G(`“${Z.label}” has different custom CSS. Use the same CSS or pick another name.`);
      else
        try {
          let e = L
              ? z
              : {
                  light: ce.light ? Xe(`light`, z.light) : z.light,
                  dark: ce.dark ? Xe(`dark`, z.dark) : z.dark,
                },
            t,
            n = null,
            a = null;
          if (y && Z) {
            let r = M(y),
              i = r.find((e) => Ke.includes(e));
            if (i) {
              G(`“${Z.label}” already has a ${i} palette. Pick another name.`);
              return;
            }
            ((n = r[0] ?? null),
              (t = b({
                ...S({
                  version: 1,
                  id: Z.id,
                  name: Z.label,
                  appearance: Z.appearance,
                  colors: Z.colors,
                  variants: { ...Z.variants, ...Object.fromEntries(r.map((t) => [t, e[t]])) },
                  ...(Z.managed === !0 && !L ? { managed: !0 } : {}),
                  ...(Q ? { css: Q } : {}),
                }),
                ...(Z.collection ? { collection: Z.collection } : {}),
              })),
              (a = y),
              nt(y, Z));
          } else if (y) {
            let n = y.appearance,
              r = n === `light` ? `dark` : `light`;
            t = b({
              ...S({
                version: 1,
                id: y.id,
                name: P,
                appearance: n,
                colors: e[n],
                ...(M(y).length > 1 ? { variants: { [r]: e[r] } } : {}),
                ...(L ? {} : { managed: !0 }),
                ...(Q ? { css: Q } : {}),
              }),
              ...(y.collection ? { collection: y.collection } : {}),
            });
          } else if (Z) {
            if (Ke.includes(I)) {
              G(`“${Z.label}” already has light and dark palettes. Pick another name.`);
              return;
            }
            ((n = I),
              (t = b({
                ...S({
                  version: 1,
                  id: Z.id,
                  name: Z.label,
                  appearance: Z.appearance,
                  colors: Z.colors,
                  variants: { ...Z.variants, [I]: e[I] },
                  ...(Z.managed === !0 && !L ? { managed: !0 } : {}),
                  ...(Q ? { css: Q } : {}),
                }),
                ...(Z.collection ? { collection: Z.collection } : {}),
              })));
          } else
            t = v(
              S({
                version: 1,
                name: P,
                appearance: I,
                colors: e[I],
                ...(L ? {} : { managed: !0 }),
                ...(Q ? { css: Q } : {}),
              }),
            );
          if (!i(t, { created: y === null && n === null, ...(n ? { mergedAppearance: n } : {}) })) {
            if (!y && n === null)
              try {
                k(t.id);
              } catch {}
            else if (Z && n !== null)
              try {
                (b(Z), a && v(a));
              } catch {}
            G(`Theme saved, but it could not be made active. Try again.`);
            return;
          }
          r(!1);
        } catch (e) {
          let t = e;
          G(
            t instanceof Error
              ? t.message
              : N
                ? `Could not save the theme.`
                : `Could not create the theme.`,
          );
        }
    },
    Ft;
  t[40] !== N || t[41] !== P
    ? ((Ft = () =>
        (0, U.jsxs)(`label`, {
          className: `grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-center gap-3`,
          children: [
            (0, U.jsx)(`span`, { className: `text-sm font-medium`, children: `Theme name` }),
            (0, U.jsx)(g, {
              autoFocus: !0,
              size: `sm`,
              onChange: (e) => {
                (F(e.currentTarget.value), G(null));
              },
              placeholder: N ? `Theme name` : `e.g. Aurora`,
              value: P,
            }),
          ],
        })),
      (t[40] = N),
      (t[41] = P),
      (t[42] = Ft))
    : (Ft = t[42]);
  let It = Ft,
    Lt = (e) => {
      let t = ct(e),
        n = (0, U.jsx)(ie, {
          "aria-disabled": t !== null,
          value: e,
          children: e === `light` ? `Light` : `Dark`,
        });
      return t === null
        ? n
        : (0, U.jsxs)(h, {
            children: [(0, U.jsx)(f, { render: n }), (0, U.jsx)(m, { children: t })],
          });
    },
    Rt = () =>
      (0, U.jsxs)(`div`, {
        className: `grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-center gap-3`,
        children: [
          (0, U.jsx)(`span`, { className: `text-sm font-medium`, children: `Appearance` }),
          (0, U.jsxs)(re, {
            "aria-label": `Theme appearance`,
            variant: `segmented`,
            value: [I],
            onValueChange: (e) => {
              let t = e[0];
              (t === `light` || t === `dark`) && ct(t) === null && te(t);
            },
            children: [Lt(`light`), Lt(`dark`)],
          }),
        ],
      }),
    zt;
  t[43] !== Nt || t[44] !== L || t[45] !== q
    ? ((zt = () =>
        (0, U.jsxs)(`div`, {
          className: `grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-start gap-3`,
          children: [
            (0, U.jsxs)(`div`, {
              children: [
                (0, U.jsx)(`h3`, { className: `text-sm font-medium`, children: `Colors` }),
                L
                  ? null
                  : (0, U.jsx)(`p`, {
                      className: `text-xs text-muted-foreground`,
                      children: `Two colors, rest derived`,
                    }),
              ],
            }),
            (0, U.jsxs)(`div`, {
              className: `flex min-w-0 items-start gap-3`,
              children: [
                L
                  ? (0, U.jsx)(g, {
                      "aria-label": `Filter colors`,
                      className: `min-w-0 flex-1`,
                      onChange: (e) => ye(e.currentTarget.value),
                      placeholder: `Filter colors`,
                      size: `sm`,
                      value: q,
                    })
                  : null,
                (0, U.jsxs)(`label`, {
                  className: `ml-auto flex shrink-0 cursor-pointer items-center gap-2 pt-0.5 text-sm font-medium`,
                  children: [
                    (0, U.jsx)(`span`, { children: `Advanced` }),
                    (0, U.jsx)(ae, {
                      "aria-label": `Use advanced theme colors`,
                      checked: L,
                      onCheckedChange: (e) => Nt(!!e),
                    }),
                  ],
                }),
              ],
            }),
          ],
        })),
      (t[43] = Nt),
      (t[44] = L),
      (t[45] = q),
      (t[46] = zt))
    : (zt = t[46]);
  let Bt = zt,
    Vt;
  t[47] !== I || t[48] !== z || t[49] !== Y || t[50] !== _t || t[51] !== ht
    ? ((Vt = (e, t) =>
        (0, U.jsx)(`div`, {
          className: t === void 0 ? `grid gap-2 sm:grid-cols-2` : t,
          children: e.map((e) =>
            (0, U.jsx)(
              he,
              {
                label: e.label,
                onChange: ht,
                onEditCancel: yt,
                onEditStart: _t,
                onSelect: xt,
                onToggleSelected: Ct,
                role: e.role,
                selected: Y === e.role,
                value: z[I][e.role],
              },
              e.id,
            ),
          ),
        })),
      (t[47] = I),
      (t[48] = z),
      (t[49] = Y),
      (t[50] = _t),
      (t[51] = ht),
      (t[52] = Vt))
    : (Vt = t[52]);
  let Ht = Vt,
    Ut;
  t[53] !== I ||
  t[54] !== z ||
  t[55] !== L ||
  t[56] !== Ht ||
  t[57] !== q ||
  t[58] !== Y ||
  t[59] !== _t ||
  t[60] !== ht
    ? ((Ut = () => {
        let e = q.trim().toLowerCase(),
          t = Ge.map((t) => ({
            ...t,
            families: t.families.filter(
              (t) => !e || [t.label, ...t.roles.map(at)].join(` `).toLowerCase().includes(e),
            ),
          })).filter(it);
        return L
          ? (0, U.jsxs)(`div`, {
              className: `space-y-5`,
              children: [
                t.map((e) =>
                  (0, U.jsxs)(
                    `section`,
                    {
                      className: `space-y-2`,
                      children: [
                        (0, U.jsx)(`h4`, {
                          className: `text-sm font-medium text-foreground`,
                          children: e.title,
                        }),
                        Ht(e.families, `grid gap-1`),
                      ],
                    },
                    e.id,
                  ),
                ),
                t.length === 0
                  ? (0, U.jsx)(`p`, {
                      className: `text-xs text-muted-foreground`,
                      children: `No matches.`,
                    })
                  : null,
              ],
            })
          : (0, U.jsx)(`div`, {
              className: `grid gap-1`,
              children: We.map((e) =>
                (0, U.jsx)(
                  he,
                  {
                    onChange: ht,
                    onEditCancel: yt,
                    onEditStart: _t,
                    onSelect: xt,
                    onToggleSelected: Ct,
                    role: e,
                    label: e === `canvas` ? `Background` : `Accent`,
                    selected: Y === e,
                    value: z[I][e],
                  },
                  e,
                ),
              ),
            });
      }),
      (t[53] = I),
      (t[54] = z),
      (t[55] = L),
      (t[56] = Ht),
      (t[57] = q),
      (t[58] = Y),
      (t[59] = _t),
      (t[60] = ht),
      (t[61] = Ut))
    : (Ut = t[61]);
  let Wt = Ut,
    Gt = H(),
    Kt;
  t[62] !== De || t[63] !== Gt
    ? ((Kt = De && {
        width: Math.max(Qe, Math.min(De.width, Gt.width - 16)),
        height: Math.max($e, Math.min(De.height, Gt.height - 16)),
      }),
      (t[62] = De),
      (t[63] = Gt),
      (t[64] = Kt))
    : (Kt = t[64]);
  let $ = Kt,
    qt;
  t[65] !== we || t[66] !== $?.width || t[67] !== Gt
    ? ((qt = we && et(Gt, we.x, we.y, $?.width ?? we.width)),
      (t[65] = we),
      (t[66] = $?.width),
      (t[67] = Gt),
      (t[68] = qt))
    : (qt = t[68]);
  let Jt = qt,
    Yt;
  t[69] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Yt = (e) => {
        if (e.target.closest(`button, input, a`)) return;
        let t = je.current?.getBoundingClientRect();
        t &&
          ((Ne.current = { dx: e.clientX - t.x, dy: e.clientY - t.y, width: t.width }),
          e.currentTarget.setPointerCapture(e.pointerId));
      }),
      (t[69] = Yt))
    : (Yt = t[69]);
  let Xt = Yt,
    Zt;
  t[70] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Zt = (e) => {
        let t = Ne.current;
        if (!t) return;
        let n = et(tt(), e.clientX - t.dx, e.clientY - t.dy, t.width);
        X({ ...n, width: t.width });
      }),
      (t[70] = Zt))
    : (Zt = t[70]);
  let Qt = Zt,
    $t;
  t[71] === Symbol.for(`react.memo_cache_sentinel`)
    ? (($t = () => {
        Ne.current = null;
      }),
      (t[71] = $t))
    : ($t = t[71]);
  let en = $t,
    tn;
  t[72] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((tn = (e) => {
        let t = je.current?.getBoundingClientRect();
        if (!t) return;
        e.preventDefault();
        let n = et(tt(), t.x, t.y, t.width);
        (X({ ...n, width: t.width }),
          (Pe.current = {
            pointerX: e.clientX,
            pointerY: e.clientY,
            left: t.x,
            top: t.y,
            width: t.width,
            height: t.height,
          }),
          e.currentTarget.setPointerCapture(e.pointerId));
      }),
      (t[72] = tn))
    : (tn = t[72]);
  let nn = tn,
    rn;
  t[73] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((rn = (e) => {
        let t = Pe.current;
        if (!t) return;
        let n = Math.max(Qe, window.innerWidth - Ze - t.left),
          r = Math.max($e, window.innerHeight - Ze - t.top);
        ke({
          width: Math.min(Math.max(t.width + e.clientX - t.pointerX, Qe), n),
          height: Math.min(Math.max(t.height + e.clientY - t.pointerY, $e), r),
        });
      }),
      (t[73] = rn))
    : (rn = t[73]);
  let an = rn,
    on;
  t[74] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((on = () => {
        Pe.current = null;
      }),
      (t[74] = on))
    : (on = t[74]);
  let sn = on,
    cn = N ? `Edit theme` : `Create theme`,
    ln = we === null && `bottom-4 right-4`,
    un = K && `max-h-none`,
    dn;
  t[75] !== ln || t[76] !== un
    ? ((dn = _(
        `dialog-glass fixed z-[110] flex max-h-[min(42rem,calc(100dvh-6rem))] w-[min(26rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border text-popover-foreground`,
        ln,
        un,
      )),
      (t[75] = ln),
      (t[76] = un),
      (t[77] = dn))
    : (dn = t[77]);
  let fn;
  t[78] === r
    ? (fn = t[79])
    : ((fn = (e) => {
        e.key !== `Escape` ||
          e.defaultPrevented ||
          (e.currentTarget.contains(e.target) && (e.stopPropagation(), r(!1)));
      }),
      (t[78] = r),
      (t[79] = fn));
  let pn;
  t[80] === Jt
    ? (pn = t[81])
    : ((pn = Jt ? { left: Jt.x, top: Jt.y } : {}), (t[80] = Jt), (t[81] = pn));
  let mn;
  t[82] === $ ? (mn = t[83]) : ((mn = $ ? { width: $.width } : {}), (t[82] = $), (t[83] = mn));
  let hn;
  t[84] !== K || t[85] !== $
    ? ((hn = $ && !K ? { height: $.height, maxHeight: `calc(100dvh - 1rem)` } : {}),
      (t[84] = K),
      (t[85] = $),
      (t[86] = hn))
    : (hn = t[86]);
  let gn;
  t[87] !== pn || t[88] !== mn || t[89] !== hn
    ? ((gn = { ...pn, ...mn, ...hn }), (t[87] = pn), (t[88] = mn), (t[89] = hn), (t[90] = gn))
    : (gn = t[90]);
  let _n = N ? `Edit theme` : `Create theme`,
    vn;
  t[91] === _n
    ? (vn = t[92])
    : ((vn = (0, U.jsx)(`h2`, {
        className: `shrink-0 truncate text-sm font-medium`,
        children: _n,
      })),
      (t[91] = _n),
      (t[92] = vn));
  let yn;
  t[93] !== L || t[94] !== J || t[95] !== K || t[96] !== Y || t[97] !== Se
    ? ((yn = K
        ? null
        : (0, U.jsx)(`p`, {
            className: `truncate text-xs text-muted-foreground`,
            children: J
              ? `Select an element · Esc to cancel`
              : Y
                ? `${L ? (qe(Y)?.label ?? se(Y)) : se(Y)} · ${Se ?? 0} ${Se === 1 ? `use` : `uses`}`
                : `Select a color below`,
          })),
      (t[93] = L),
      (t[94] = J),
      (t[95] = K),
      (t[96] = Y),
      (t[97] = Se),
      (t[98] = yn))
    : (yn = t[98]);
  let bn;
  t[99] !== vn || t[100] !== yn
    ? ((bn = (0, U.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 items-baseline gap-2`,
        children: [vn, yn],
      })),
      (t[99] = vn),
      (t[100] = yn),
      (t[101] = bn))
    : (bn = t[101]);
  let xn = J ? `Cancel inspecting app colors` : `Inspect app colors`,
    Sn = J ? `secondary` : `ghost`,
    Cn;
  t[102] === J
    ? (Cn = t[103])
    : ((Cn = () => {
        J ? Tt() : be(!0);
      }),
      (t[102] = J),
      (t[103] = Cn));
  let wn;
  t[104] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((wn = (0, U.jsx)(c, {})), (t[104] = wn))
    : (wn = t[104]);
  let Tn = J ? `Cancel` : `Inspect`,
    En;
  t[105] !== J || t[106] !== xn || t[107] !== Sn || t[108] !== Cn || t[109] !== Tn
    ? ((En = (0, U.jsx)(f, {
        render: (0, U.jsxs)(p, {
          "aria-label": xn,
          "aria-pressed": J,
          size: `xs`,
          variant: Sn,
          onClick: Cn,
          children: [wn, Tn],
        }),
      })),
      (t[105] = J),
      (t[106] = xn),
      (t[107] = Sn),
      (t[108] = Cn),
      (t[109] = Tn),
      (t[110] = En))
    : (En = t[110]);
  let Dn = J ? `Cancel and clear the selection` : `Pick a color from the app`,
    On;
  t[111] === Dn
    ? (On = t[112])
    : ((On = (0, U.jsx)(m, { "data-theme-editor-panel": ``, children: Dn })),
      (t[111] = Dn),
      (t[112] = On));
  let kn;
  t[113] !== En || t[114] !== On
    ? ((kn = (0, U.jsxs)(h, { children: [En, On] })), (t[113] = En), (t[114] = On), (t[115] = kn))
    : (kn = t[115]);
  let An = K ? `Expand the theme editor` : `Minimize the theme editor`,
    jn,
    Mn;
  t[116] === K
    ? ((jn = t[117]), (Mn = t[118]))
    : ((jn = () => ve(!K)),
      (Mn = K ? (0, U.jsx)(s, {}) : (0, U.jsx)(o, {})),
      (t[116] = K),
      (t[117] = jn),
      (t[118] = Mn));
  let Nn;
  t[119] !== An || t[120] !== jn || t[121] !== Mn
    ? ((Nn = (0, U.jsx)(p, {
        "aria-label": An,
        size: `icon-xs`,
        variant: `ghost`,
        onClick: jn,
        children: Mn,
      })),
      (t[119] = An),
      (t[120] = jn),
      (t[121] = Mn),
      (t[122] = Nn))
    : (Nn = t[122]);
  let Pn;
  t[123] === r ? (Pn = t[124]) : ((Pn = () => r(!1)), (t[123] = r), (t[124] = Pn));
  let Fn;
  t[125] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Fn = (0, U.jsx)(d, {})), (t[125] = Fn))
    : (Fn = t[125]);
  let In;
  t[126] === Pn
    ? (In = t[127])
    : ((In = (0, U.jsx)(p, {
        "aria-label": `Close the theme editor`,
        size: `icon-xs`,
        variant: `ghost`,
        onClick: Pn,
        children: Fn,
      })),
      (t[126] = Pn),
      (t[127] = In));
  let Ln;
  t[128] !== bn || t[129] !== kn || t[130] !== Nn || t[131] !== In
    ? ((Ln = (0, U.jsxs)(`div`, {
        className: `flex cursor-grab touch-none select-none items-center gap-1 border-b border-border/70 px-3 py-2 active:cursor-grabbing`,
        onPointerCancel: en,
        onPointerDown: Xt,
        onPointerMove: Qt,
        onPointerUp: en,
        children: [bn, kn, Nn, In],
      })),
      (t[128] = bn),
      (t[129] = kn),
      (t[130] = Nn),
      (t[131] = In),
      (t[132] = Ln))
    : (Ln = t[132]);
  let Rn = K
      ? null
      : (0, U.jsxs)(U.Fragment, {
          children: [
            (0, U.jsxs)(`div`, {
              className: `min-h-0 flex-1 space-y-3 overflow-y-auto py-3 pl-3 pr-1.5`,
              children: [
                It(),
                _e
                  ? (0, U.jsx)(`p`, {
                      "aria-live": `polite`,
                      className: `text-sm text-destructive`,
                      children: _e,
                    })
                  : null,
                Rt(),
                (0, U.jsxs)(`div`, { className: `space-y-3`, children: [Bt(), Wt()] }),
                (0, U.jsxs)(`div`, {
                  className: `space-y-2`,
                  children: [
                    (0, U.jsxs)(p, {
                      "aria-expanded": pe,
                      size: `xs`,
                      variant: `ghost`,
                      onClick: () => me(!pe),
                      children: [pe ? (0, U.jsx)(o, {}) : (0, U.jsx)(a, {}), `Custom CSS`],
                    }),
                    pe
                      ? (0, U.jsxs)(U.Fragment, {
                          children: [
                            (0, U.jsx)(`p`, {
                              className: `text-xs text-muted-foreground`,
                              children: `Saved with this theme and included when you export it. Web and desktop only. Rules that load remote files are ignored.`,
                            }),
                            (0, U.jsx)(ge, { value: de, onChange: fe }),
                          ],
                        })
                      : null,
                  ],
                }),
              ],
            }),
            (0, U.jsxs)(`div`, {
              className: `flex items-center justify-end gap-2 border-t border-border/70 px-3 py-2`,
              children: [
                (0, U.jsx)(p, {
                  size: `sm`,
                  variant: `ghost`,
                  onClick: () => r(!1),
                  children: `Cancel`,
                }),
                (0, U.jsx)(p, {
                  disabled: !P.trim(),
                  size: `sm`,
                  onClick: Pt,
                  children: N
                    ? Z
                      ? `Merge into “${Z.label}”`
                      : `Save changes`
                    : Z
                      ? (0, U.jsxs)(U.Fragment, {
                          children: [(0, U.jsx)(u, {}), `Add ${I} palette`],
                        })
                      : (0, U.jsxs)(U.Fragment, { children: [(0, U.jsx)(l, {}), `Create theme`] }),
                }),
              ],
            }),
            (0, U.jsx)(`div`, {
              "aria-hidden": !0,
              className: `absolute bottom-0 right-0 z-10 flex size-5 cursor-se-resize touch-none select-none items-end justify-end p-1 text-muted-foreground/70`,
              onPointerCancel: sn,
              onPointerDown: nn,
              onPointerMove: an,
              onPointerUp: sn,
              children: (0, U.jsx)(`svg`, {
                className: `size-2.5`,
                fill: `none`,
                stroke: `currentColor`,
                strokeLinecap: `round`,
                strokeWidth: `1.2`,
                viewBox: `0 0 8 8`,
                children: (0, U.jsx)(`path`, { d: `M7 1 1 7M7 4.5 4.5 7` }),
              }),
            }),
          ],
        }),
    zn;
  return (
    t[133] !== cn ||
    t[134] !== dn ||
    t[135] !== fn ||
    t[136] !== gn ||
    t[137] !== Ln ||
    t[138] !== Rn
      ? ((zn = (0, U.jsxs)(`div`, {
          "aria-label": cn,
          className: dn,
          "data-theme-editor-panel": !0,
          onKeyDown: fn,
          ref: je,
          role: `dialog`,
          style: gn,
          children: [Ln, Rn],
        })),
        (t[133] = cn),
        (t[134] = dn),
        (t[135] = fn),
        (t[136] = gn),
        (t[137] = Ln),
        (t[138] = Rn),
        (t[139] = zn))
      : (zn = t[139]),
    zn
  );
}
function it(e) {
  return e.families.length > 0;
}
function at(e) {
  return se(e);
}
function ot(e) {
  return (
    e.target instanceof Element &&
    (e.target.closest(`#theme-inspector-spotlight`) ||
      e.target.closest(`[data-theme-editor-panel]`))
  );
}
function st() {
  return Je();
}
export { rt as ThemeEditorPanel };
