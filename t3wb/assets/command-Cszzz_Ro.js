import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { a as t } from "./documentRoot-C5TBBqEL.js";
import { t as n } from "./react-BP46yLMB.js";
import { n as r, t as i } from "./jsx-runtime-BQExFN_X.js";
import { t as a } from "./search-CTfj9FjD.js";
import { t as o } from "./chevrons-up-down-YLoK6YmY.js";
import { t as s } from "./x-CyvehhUj.js";
import {
  $s as c,
  Ui as l,
  Zo as u,
  ki as d,
  ls as f,
  ri as p,
  sc as m,
  t as h,
} from "./utils-1Y4QGQo8.js";
import {
  C as g,
  E as _,
  S as v,
  T as y,
  _ as b,
  b as x,
  f as S,
  g as C,
  h as w,
  m as T,
  p as E,
  v as D,
  w as O,
  x as k,
  y as A,
} from "./combobox-D3vz2731.js";
import { h as j } from "./itemEquality-BXQpg1dF.js";
import { C as M, E as ee, S as te, _ as ne, b as re, h as N, y as P } from "./dialog-UTxTeI0_.js";
import { t as F } from "./scroll-area-CyLmt-YO.js";
var I = e(n(), 1),
  L = I.createContext(void 0);
function R() {
  let e = I.useContext(L);
  if (e === void 0) throw Error(m(18));
  return e;
}
var z = e(i(), 1),
  B = I.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, items: a, ...o } = e,
      s = _().useState(`grid`),
      [l, u] = I.useState(),
      d = I.useMemo(() => ({ labelId: l, setLabelId: u, items: a }), [l, u, a]),
      f = c(`div`, e, {
        ref: t,
        props: [{ role: s ? `rowgroup` : `group`, "aria-labelledby": l }, o],
      }),
      p = (0, z.jsx)(L.Provider, { value: d, children: f });
    return a ? (0, z.jsx)(k, { items: a, children: p }) : p;
  }),
  V = I.forwardRef(function (e, t) {
    let { render: n, className: r, style: i, id: a, ...o } = e,
      { setLabelId: s } = R(),
      l = u(a);
    return (
      f(
        () => (
          s(l),
          () => {
            s((e) => (e === l ? void 0 : e));
          }
        ),
        [l, s],
      ),
      c(`div`, e, { ref: t, props: [{ id: l, "aria-hidden": !0 }, o] })
    );
  });
function H(e) {
  let {
      openOnInputClick: t = !1,
      value: n,
      defaultValue: r,
      onValueChange: i,
      mode: a = `list`,
      itemToStringValue: o,
      ...s
    } = e,
    c = (a === `inline` || a === `both`) && !e.readOnly,
    l = a === `inline` || a === `none`,
    u = n !== void 0,
    [d, f] = I.useState(r ?? ``),
    [p, m] = I.useState(``);
  I.useEffect(() => {
    (u || !c) && m(``);
  }, [n, u, c]);
  let h;
  h = c && p !== `` ? p : u ? (n ?? ``) : d;
  let g = y({ locale: s.locale }),
    _ = String((u ? n : d) ?? ``).trim(),
    v = l || s.filter === null ? null : (s.filter ?? g.contains);
  function b(e, t) {
    (m(``), u || f(e), i?.(e, t));
  }
  function x(t, n) {
    (e.onItemHighlighted?.(t, n), n.reason !== `pointer` && m(c && t != null ? j(t, o) : ``));
  }
  return (0, z.jsx)(O, {
    ...s,
    itemToStringLabel: o,
    openOnInputClick: t,
    selectionMode: `none`,
    fillInputOnItemPress: !0,
    filter: v,
    filterQuery: a === `both` ? _ : void 0,
    autoComplete: a,
    inputValue: h,
    defaultInputValue: r,
    onInputValueChange: b,
    onItemHighlighted: x,
  });
}
var U = v,
  W = T,
  G = r(),
  K = H;
function q(e) {
  let t = (0, G.c)(30),
    n,
    r,
    i,
    a,
    c,
    l;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (c = t[5]), (l = t[6]))
    : (({ className: n, showTrigger: c, showClear: l, startAddon: a, size: i, ...r } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = c),
      (t[6] = l));
  let u = c !== void 0 && c,
    f = l !== void 0 && l,
    p = i ?? `default`,
    m;
  t[7] === a
    ? (m = t[8])
    : ((m =
        a &&
        (0, z.jsx)(`div`, {
          "aria-hidden": `true`,
          className: `[&_svg]:-mx-0.5 pointer-events-none has-[button]:pointer-events-auto absolute inset-y-0 start-px z-10 flex items-center ps-[calc(--spacing(3)-1px)] opacity-80 has-[+[data-size=sm]]:ps-[calc(--spacing(2.5)-1px)] [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4`,
          "data-slot": `autocomplete-start-addon`,
          children: a,
        })),
      (t[7] = a),
      (t[8] = m));
  let _ =
      a &&
      `data-[size=sm]:*:data-[slot=autocomplete-input]:ps-[calc(--spacing(7.5)-1px)] *:data-[slot=autocomplete-input]:ps-[calc(--spacing(8.5)-1px)] sm:data-[size=sm]:*:data-[slot=autocomplete-input]:ps-[calc(--spacing(7)-1px)] sm:*:data-[slot=autocomplete-input]:ps-[calc(--spacing(8)-1px)]`,
    v =
      p === `sm`
        ? `has-[+[data-slot=autocomplete-trigger],+[data-slot=autocomplete-clear]]:*:data-[slot=autocomplete-input]:pe-6.5`
        : `has-[+[data-slot=autocomplete-trigger],+[data-slot=autocomplete-clear]]:*:data-[slot=autocomplete-input]:pe-7`,
    y;
  t[9] !== n || t[10] !== _ || t[11] !== v
    ? ((y = h(_, v, n)), (t[9] = n), (t[10] = _), (t[11] = v), (t[12] = y))
    : (y = t[12]);
  let b;
  t[13] === p
    ? (b = t[14])
    : ((b = (0, z.jsx)(d, { nativeInput: !0, size: p })), (t[13] = p), (t[14] = b));
  let x;
  t[15] !== r || t[16] !== y || t[17] !== b
    ? ((x = (0, z.jsx)(g, { className: y, "data-slot": `autocomplete-input`, render: b, ...r })),
      (t[15] = r),
      (t[16] = y),
      (t[17] = b),
      (t[18] = x))
    : (x = t[18]);
  let S;
  t[19] !== u || t[20] !== p
    ? ((S =
        u &&
        (0, z.jsx)(ue, {
          className: h(
            `-translate-y-1/2 absolute top-1/2 inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent opacity-80 outline-none transition-colors pointer-coarse:after:absolute pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 hover:opacity-100 has-[+[data-slot=autocomplete-clear]]:hidden sm:size-7 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0`,
            p === `sm` ? `end-0` : `end-0.5`,
          ),
          children: (0, z.jsx)(w, {
            "data-slot": `autocomplete-icon`,
            children: (0, z.jsx)(o, {}),
          }),
        })),
      (t[19] = u),
      (t[20] = p),
      (t[21] = S))
    : (S = t[21]);
  let C;
  t[22] !== f || t[23] !== p
    ? ((C =
        f &&
        (0, z.jsx)(ce, {
          className: h(
            `-translate-y-1/2 absolute top-1/2 inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent opacity-80 outline-none transition-colors pointer-coarse:after:absolute pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 hover:opacity-100 has-[+[data-slot=autocomplete-clear]]:hidden sm:size-7 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0`,
            p === `sm` ? `end-0` : `end-0.5`,
          ),
          children: (0, z.jsx)(s, {}),
        })),
      (t[22] = f),
      (t[23] = p),
      (t[24] = C))
    : (C = t[24]);
  let T;
  return (
    t[25] !== C || t[26] !== m || t[27] !== x || t[28] !== S
      ? ((T = (0, z.jsxs)(`div`, {
          className: `relative not-has-[>*.w-full]:w-fit w-full text-foreground has-disabled:opacity-64`,
          children: [m, x, S, C],
        })),
        (t[25] = C),
        (t[26] = m),
        (t[27] = x),
        (t[28] = S),
        (t[29] = T))
      : (T = t[29]),
    T
  );
}
function J(e) {
  let n = (0, G.c)(25),
    r,
    i,
    a,
    o,
    s,
    c,
    l,
    u;
  n[0] === e
    ? ((r = n[1]),
      (i = n[2]),
      (a = n[3]),
      (o = n[4]),
      (s = n[5]),
      (c = n[6]),
      (l = n[7]),
      (u = n[8]))
    : (({
        className: o,
        children: a,
        side: c,
        sideOffset: l,
        alignOffset: r,
        align: u,
        anchor: i,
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
      (n[8] = u));
  let d = c === void 0 ? `bottom` : c,
    f = l === void 0 ? 4 : l,
    p = u === void 0 ? `start` : u,
    m;
  n[9] === Symbol.for(`react.memo_cache_sentinel`) ? ((m = t()), (n[9] = m)) : (m = n[9]);
  let g;
  n[10] === o
    ? (g = n[11])
    : ((g = h(
        `relative flex max-h-full min-w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) rounded-lg border bg-popover not-dark:bg-clip-padding shadow-lg/5 transition-[scale,opacity] before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] dark:before:shadow-[0_-1px_--theme(--color-white/6%)]`,
        o,
      )),
      (n[10] = o),
      (n[11] = g));
  let _;
  n[12] !== a || n[13] !== s
    ? ((_ = (0, z.jsx)(C, {
        className: `flex max-h-[min(var(--available-height),23rem)] flex-1 flex-col text-foreground [-webkit-app-region:no-drag]`,
        "data-slot": `autocomplete-popup`,
        ...s,
        children: a,
      })),
      (n[12] = a),
      (n[13] = s),
      (n[14] = _))
    : (_ = n[14]);
  let v;
  n[15] !== g || n[16] !== _
    ? ((v = (0, z.jsx)(`span`, { className: g, children: _ })),
      (n[15] = g),
      (n[16] = _),
      (n[17] = v))
    : (v = n[17]);
  let y;
  return (
    n[18] !== p || n[19] !== r || n[20] !== i || n[21] !== d || n[22] !== f || n[23] !== v
      ? ((y = (0, z.jsx)(D, {
          container: m,
          children: (0, z.jsx)(b, {
            align: p,
            alignOffset: r,
            anchor: i,
            className: `z-[130] select-none`,
            "data-slot": `autocomplete-positioner`,
            side: d,
            sideOffset: f,
            children: v,
          }),
        })),
        (n[18] = p),
        (n[19] = r),
        (n[20] = i),
        (n[21] = d),
        (n[22] = f),
        (n[23] = v),
        (n[24] = y))
      : (y = n[24]),
    y
  );
}
function Y(e) {
  let t = (0, G.c)(10),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ className: r, children: n, ...i } = e), (t[0] = e), (t[1] = n), (t[2] = r), (t[3] = i));
  let a;
  t[4] === r
    ? (a = t[5])
    : ((a = h(
        `flex min-h-8 cursor-default select-none items-center gap-2 rounded-sm px-2 py-1 text-base outline-none hover:bg-accent data-disabled:pointer-events-none data-selected:bg-accent/50 data-selected:text-foreground data-highlighted:bg-accent data-highlighted:text-accent-foreground [&[data-highlighted][data-selected]]:bg-accent [&[data-highlighted][data-selected]]:text-accent-foreground data-disabled:opacity-64 sm:min-h-7 sm:text-sm [&_svg:not([class*='text-'])]:text-muted-foreground`,
        r,
      )),
      (t[4] = r),
      (t[5] = a));
  let o;
  return (
    t[6] !== n || t[7] !== i || t[8] !== a
      ? ((o = (0, z.jsx)(W, { className: a, "data-slot": `autocomplete-item`, ...i, children: n })),
        (t[6] = n),
        (t[7] = i),
        (t[8] = a),
        (t[9] = o))
      : (o = t[9]),
    o
  );
}
function X(e) {
  let t = (0, G.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n ? (i = t[4]) : ((i = h(`[[role=group]+&]:mt-1.5`, n)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, z.jsx)(B, { className: i, "data-slot": `autocomplete-group`, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
var Z = `px-2 py-1.5 font-medium text-muted-foreground text-xs`;
function ie(e) {
  let t = (0, G.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n ? (i = t[4]) : ((i = h(Z, n)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, z.jsx)(V, { className: i, "data-slot": `autocomplete-group-label`, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function ae(e) {
  let t = (0, G.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n ? (i = t[4]) : ((i = h(Z, n)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, z.jsx)(`div`, {
          className: i,
          "data-slot": `autocomplete-group-label`,
          role: `presentation`,
          ...r,
        })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function oe(e) {
  let t = (0, G.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n ? (i = t[4]) : ((i = h(`size-full min-w-0`, n)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, z.jsx)(A, { className: i, "data-slot": `autocomplete-list`, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function se(e) {
  let t = (0, G.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = h(`not-empty:p-2 text-center text-base text-muted-foreground sm:text-sm`, n)),
      (t[3] = n),
      (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, z.jsx)(E, { className: i, "data-slot": `autocomplete-empty`, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function Q(e) {
  let t = (0, G.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = h(`not-empty:scroll-py-1 not-empty:p-1`, n)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, z.jsx)(F, {
          className: `flex flex-col`,
          scrollbarGutter: !0,
          scrollFade: !0,
          children: (0, z.jsx)(A, { className: i, "data-slot": `autocomplete-list`, ...r }),
        })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function ce(e) {
  let t = (0, G.c)(9),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = h(
        `-translate-y-1/2 absolute end-0.5 top-1/2 inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent opacity-80 outline-none transition-[color,background-color,box-shadow,opacity] pointer-coarse:after:absolute pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 hover:opacity-100 sm:size-7 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0`,
        n,
      )),
      (t[3] = n),
      (t[4] = i));
  let a;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, z.jsx)(s, {})), (t[5] = a))
    : (a = t[5]);
  let o;
  return (
    t[6] !== r || t[7] !== i
      ? ((o = (0, z.jsx)(S, {
          className: i,
          "data-slot": `autocomplete-clear`,
          ...r,
          children: a,
        })),
        (t[6] = r),
        (t[7] = i),
        (t[8] = o))
      : (o = t[8]),
    o
  );
}
function le(e) {
  let t = (0, G.c)(4),
    n;
  t[0] === e ? (n = t[1]) : (({ ...n } = e), (t[0] = e), (t[1] = n));
  let r;
  return (
    t[2] === n
      ? (r = t[3])
      : ((r = (0, z.jsx)(x, { "data-slot": `autocomplete-collection`, ...n })),
        (t[2] = n),
        (t[3] = r)),
    r
  );
}
function ue(e) {
  let t = (0, G.c)(8),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ className: r, children: n, ...i } = e), (t[0] = e), (t[1] = n), (t[2] = r), (t[3] = i));
  let a;
  return (
    t[4] !== n || t[5] !== r || t[6] !== i
      ? ((a = (0, z.jsx)(U, {
          className: r,
          "data-slot": `autocomplete-trigger`,
          ...i,
          children: n,
        })),
        (t[4] = n),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
var de = re,
  fe = te;
function pe(e) {
  let t = (0, G.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = h(N, `data-ending-style:pointer-events-none`, n)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, z.jsx)(ee, { className: i, "data-slot": `command-dialog-backdrop`, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function me(e) {
  let t = (0, G.c)(11),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i = `${p()}px`,
    a;
  t[3] === i ? (a = t[4]) : ((a = { "--command-titlebar-height": i }), (t[3] = i), (t[4] = a));
  let o = a,
    s;
  t[5] === n
    ? (s = t[6])
    : ((s = h(
        `pointer-events-none fixed inset-0 z-50 flex flex-col items-center px-4 [-webkit-app-region:no-drag] pt-[max(--spacing(4),4vh,calc(var(--command-titlebar-height)+--spacing(2)))] pb-[max(--spacing(4),4vh)] sm:pt-[max(10vh,calc(var(--command-titlebar-height)+--spacing(2)))] sm:pb-[10vh]`,
        n,
      )),
      (t[5] = n),
      (t[6] = s));
  let c;
  return (
    t[7] !== r || t[8] !== s || t[9] !== o
      ? ((c = (0, z.jsx)(P, {
          className: s,
          "data-slot": `command-dialog-viewport`,
          style: o,
          ...r,
        })),
        (t[7] = r),
        (t[8] = s),
        (t[9] = o),
        (t[10] = c))
      : (c = t[10]),
    c
  );
}
function he(e) {
  let n = (0, G.c)(18),
    r,
    i,
    a,
    o;
  n[0] === e
    ? ((r = n[1]), (i = n[2]), (a = n[3]), (o = n[4]))
    : (({ className: i, children: r, onBackdropPointerDown: a, ...o } = e),
      (n[0] = e),
      (n[1] = r),
      (n[2] = i),
      (n[3] = a),
      (n[4] = o));
  let s = (0, I.useRef)(null),
    c;
  n[5] === Symbol.for(`react.memo_cache_sentinel`) ? ((c = t()), (n[5] = c)) : (c = n[5]);
  let l;
  n[6] === a ? (l = n[7]) : ((l = (0, z.jsx)(pe, { onPointerDown: a })), (n[6] = a), (n[7] = l));
  let u;
  n[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = () => s.current?.querySelector(`input`) ?? !0), (n[8] = u))
    : (u = n[8]);
  let d;
  n[9] === i
    ? (d = n[10])
    : ((d = h(
        ne,
        `pointer-events-auto max-h-105 max-w-xl text-foreground data-ending-style:pointer-events-none`,
        i,
      )),
      (n[9] = i),
      (n[10] = d));
  let f;
  n[11] !== r || n[12] !== o || n[13] !== d
    ? ((f = (0, z.jsx)(me, {
        children: (0, z.jsx)(M, {
          initialFocus: u,
          ref: s,
          className: d,
          "data-slot": `command-dialog-popup`,
          ...o,
          children: r,
        }),
      })),
      (n[11] = r),
      (n[12] = o),
      (n[13] = d),
      (n[14] = f))
    : (f = n[14]);
  let p;
  return (
    n[15] !== l || n[16] !== f
      ? ((p = (0, z.jsxs)(fe, { container: c, children: [l, f] })),
        (n[15] = l),
        (n[16] = f),
        (n[17] = p))
      : (p = n[17]),
    p
  );
}
function ge(e) {
  let t = (0, G.c)(8),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ autoHighlight: r, keepHighlight: i, ...n } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i));
  let a = r === void 0 ? `always` : r,
    o = i === void 0 || i,
    s;
  return (
    t[4] !== a || t[5] !== o || t[6] !== n
      ? ((s = (0, z.jsx)(K, { autoHighlight: a, inline: !0, keepHighlight: o, open: !0, ...n })),
        (t[4] = a),
        (t[5] = o),
        (t[6] = n),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
function _e(e) {
  let t = (0, G.c)(11),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ className: n, placeholder: r, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i));
  let o;
  t[4] === n
    ? (o = t[5])
    : ((o = h(
        `border-transparent! bg-transparent! shadow-none before:hidden has-focus-visible:ring-0 placeholder:text-placeholder *:data-[slot=autocomplete-input]:ps-9! sm:*:data-[slot=autocomplete-input]:ps-[calc(var(--command-shell-inset)+1.5rem)]!`,
        n,
      )),
      (t[4] = n),
      (t[5] = o));
  let s;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, z.jsx)(a, { className: `translate-x-0.5 text-icon-muted` })), (t[6] = s))
    : (s = t[6]);
  let c;
  return (
    t[7] !== r || t[8] !== i || t[9] !== o
      ? ((c = (0, z.jsx)(`div`, {
          className: `px-[var(--command-shell-inset)] py-1.5 [&_[data-slot=autocomplete-start-addon]]:ps-[calc(var(--command-shell-inset)+0.0625rem)]`,
          children: (0, z.jsx)(q, {
            autoFocus: !0,
            className: o,
            placeholder: r,
            size: `lg`,
            startAddon: s,
            ...i,
          }),
        })),
        (t[7] = r),
        (t[8] = i),
        (t[9] = o),
        (t[10] = c))
      : (c = t[10]),
    c
  );
}
function ve(e) {
  let t = (0, G.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = h(`not-empty:scroll-py-2 not-empty:p-2`, n)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, z.jsx)(Q, { className: i, "data-slot": `command-list`, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function ye(e) {
  let t = (0, G.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = h(`flex max-h-[inherit] min-h-0 flex-col`, n)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, z.jsx)(oe, { className: i, "data-slot": `command-list`, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function be(e) {
  let t = (0, G.c)(6),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  return (
    t[3] !== n || t[4] !== r
      ? ((i = (0, z.jsx)(ae, { className: n, "data-slot": `command-group-label`, ...r })),
        (t[3] = n),
        (t[4] = r),
        (t[5] = i))
      : (i = t[5]),
    i
  );
}
function $(e) {
  let t = (0, G.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = h(
        `relative min-h-0 overflow-hidden rounded-t-xl not-has-[+[data-slot=command-footer]]:rounded-b-2xl bg-transparent **:data-[slot=scroll-area-scrollbar]:mt-2 [touch-action:pan-y]`,
        n,
      )),
      (t[3] = n),
      (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, z.jsx)(`div`, { className: i, ...r })), (t[5] = r), (t[6] = i), (t[7] = a))
      : (a = t[7]),
    a
  );
}
function xe(e) {
  let t = (0, G.c)(6),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  return (
    t[3] !== n || t[4] !== r
      ? ((i = (0, z.jsx)(X, { className: n, "data-slot": `command-group`, ...r })),
        (t[3] = n),
        (t[4] = r),
        (t[5] = i))
      : (i = t[5]),
    i
  );
}
function Se(e) {
  let t = (0, G.c)(6),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  return (
    t[3] !== n || t[4] !== r
      ? ((i = (0, z.jsx)(ie, { className: n, "data-slot": `command-group-label`, ...r })),
        (t[3] = n),
        (t[4] = r),
        (t[5] = i))
      : (i = t[5]),
    i
  );
}
function Ce(e) {
  let t = (0, G.c)(4),
    n;
  t[0] === e ? (n = t[1]) : (({ ...n } = e), (t[0] = e), (t[1] = n));
  let r;
  return (
    t[2] === n
      ? (r = t[3])
      : ((r = (0, z.jsx)(le, { "data-slot": `command-collection`, ...n })), (t[2] = n), (t[3] = r)),
    r
  );
}
function we(e) {
  let t = (0, G.c)(12),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ className: r, active: n, ...i } = e), (t[0] = e), (t[1] = n), (t[2] = r), (t[3] = i));
  let a =
      n !== void 0 &&
      `cursor-pointer hover:bg-transparent hover:text-inherit data-highlighted:bg-transparent data-highlighted:text-inherit data-selected:bg-transparent data-selected:text-inherit [&[data-highlighted][data-selected]]:bg-transparent [&[data-highlighted][data-selected]]:text-inherit`,
    o = n && `bg-accent! text-accent-foreground!`,
    s;
  t[4] !== r || t[5] !== a || t[6] !== o
    ? ((s = h(
        `py-1.5 data-selected:bg-foreground/[0.06] data-highlighted:bg-foreground/[0.09] data-highlighted:text-foreground [&[data-highlighted][data-selected]]:bg-foreground/[0.09] [&[data-highlighted][data-selected]]:text-foreground`,
        a,
        o,
        r,
      )),
      (t[4] = r),
      (t[5] = a),
      (t[6] = o),
      (t[7] = s))
    : (s = t[7]);
  let c = n || void 0,
    l;
  return (
    t[8] !== i || t[9] !== s || t[10] !== c
      ? ((l = (0, z.jsx)(Y, { className: s, "data-active": c, "data-slot": `command-item`, ...i })),
        (t[8] = i),
        (t[9] = s),
        (t[10] = c),
        (t[11] = l))
      : (l = t[11]),
    l
  );
}
function Te(e) {
  let t = (0, G.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = h(`ms-auto font-medium font-sans text-secondary-label text-xs tracking-widest`, n)),
      (t[3] = n),
      (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, z.jsx)(`kbd`, { className: i, "data-slot": `command-shortcut`, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function Ee(e) {
  let t = (0, G.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = h(
        `relative flex items-center justify-between gap-2 rounded-b-[calc(var(--radius-2xl)-1px)] border-t border-foreground/[0.07] bg-foreground/[0.025] px-[var(--command-content-inset)] py-2.5 font-medium text-sm text-muted-foreground [&_[data-slot=kbd-group]]:font-sans [&_[data-slot=kbd]]:bg-foreground/[0.08] [&_[data-slot=kbd]]:text-foreground [&_[data-slot=kbd]]:ring-0`,
        n,
      )),
      (t[3] = n),
      (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, z.jsx)(`div`, { className: i, "data-slot": `command-footer`, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function De(e) {
  let t = (0, G.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = h(`h-auto px-2 text-xs hover:bg-transparent`, n)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, z.jsx)(l, { ...r, variant: `ghost-muted`, size: `xs`, className: i })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
export {
  se as _,
  Ee as a,
  Q as b,
  Se as c,
  ve as d,
  be as f,
  K as g,
  Te as h,
  he as i,
  _e as l,
  $ as m,
  Ce as n,
  De as o,
  ye as p,
  de as r,
  xe as s,
  ge as t,
  we as u,
  q as v,
  J as x,
  Y as y,
};
