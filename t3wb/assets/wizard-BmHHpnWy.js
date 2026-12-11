import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { n as t, t as n } from "./jsx-runtime-BQExFN_X.js";
import { a as r } from "./search-CTfj9FjD.js";
import { t as i } from "./utils-1Y4QGQo8.js";
import { c as a, d as o, o as s, s as c, u as l } from "./dialog-UTxTeI0_.js";
import { t as u } from "./scroll-area-CyLmt-YO.js";
import { t as d } from "./AnimatedHeight-CNXwd3Vz.js";
var f = t(),
  p = e(n(), 1);
function m(e) {
  let t = (0, f.c)(10),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ children: n, size: i, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r), (t[3] = i));
  let a = (i === void 0 ? `default` : i) === `wide` ? `max-w-3xl` : `max-w-xl`,
    o;
  t[4] === n
    ? (o = t[5])
    : ((o = (0, p.jsx)(u, {
        className: `*:data-[slot=scroll-area-scrollbar]:data-[orientation=vertical]:my-4`,
        children: (0, p.jsx)(`div`, { className: `flex min-h-0 flex-col`, children: n }),
      })),
      (t[4] = n),
      (t[5] = o));
  let s;
  return (
    t[6] !== r || t[7] !== a || t[8] !== o
      ? ((s = (0, p.jsx)(l, { ...r, className: a, children: o })),
        (t[6] = r),
        (t[7] = a),
        (t[8] = o),
        (t[9] = s))
      : (s = t[9]),
    s
  );
}
function h(e) {
  let t = (0, f.c)(10),
    { title: n, description: r, identity: i, children: c } = e,
    l = i ? `sr-only` : void 0,
    u;
  t[0] !== l || t[1] !== n
    ? ((u = (0, p.jsx)(o, { className: l, children: n })), (t[0] = l), (t[1] = n), (t[2] = u))
    : (u = t[2]);
  let d;
  t[3] === r
    ? (d = t[4])
    : ((d = r ? (0, p.jsx)(s, { children: r }) : null), (t[3] = r), (t[4] = d));
  let m;
  return (
    t[5] !== c || t[6] !== i || t[7] !== u || t[8] !== d
      ? ((m = (0, p.jsxs)(a, { children: [u, i, d, c] })),
        (t[5] = c),
        (t[6] = i),
        (t[7] = u),
        (t[8] = d),
        (t[9] = m))
      : (m = t[9]),
    m
  );
}
function g(e) {
  let t = (0, f.c)(7),
    { children: n, leading: r } = e,
    i = r ? `sm:justify-between` : void 0,
    a;
  t[0] !== n || t[1] !== r
    ? ((a = r
        ? (0, p.jsx)(`div`, { className: `flex flex-col-reverse gap-2 sm:flex-row`, children: n })
        : n),
      (t[0] = n),
      (t[1] = r),
      (t[2] = a))
    : (a = t[2]);
  let o;
  return (
    t[3] !== r || t[4] !== i || t[5] !== a
      ? ((o = (0, p.jsxs)(c, { variant: `bare`, className: i, children: [r, a] })),
        (t[3] = r),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function _(e) {
  let t = (0, f.c)(17),
    {
      steps: n,
      currentStep: a,
      summaries: o,
      showSummaries: s,
      onStepChange: c,
      isStepDisabled: l,
    } = e,
    u = s !== void 0 && s,
    d = c ? `button` : `div`,
    m;
  if (
    t[0] !== d ||
    t[1] !== a ||
    t[2] !== l ||
    t[3] !== c ||
    t[4] !== u ||
    t[5] !== n ||
    t[6] !== o
  ) {
    let e;
    (t[8] !== d || t[9] !== a || t[10] !== l || t[11] !== c || t[12] !== u || t[13] !== o
      ? ((e = (e, t) =>
          (0, p.jsx)(
            `li`,
            {
              className: `min-w-0`,
              children: (0, p.jsxs)(d, {
                ...(c ? { type: `button`, disabled: l?.(t) } : {}),
                className: i(
                  `flex w-full min-w-0 items-center gap-2 rounded-lg px-2.5 py-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring max-sm:justify-center max-sm:px-2`,
                  c &&
                    `cursor-pointer hover:bg-card disabled:cursor-default disabled:hover:bg-transparent`,
                  t === a &&
                    `bg-card text-foreground shadow-xs ring-1 ring-inset ring-black/5 hover:bg-card dark:shadow-none dark:ring-white/5`,
                ),
                "aria-current": t === a ? `step` : void 0,
                "aria-label": `${e}, step ${t + 1}${t < a && o?.[t] ? `, ${o?.[t]}` : ``}`,
                onClick: c ? () => c(t) : void 0,
                children: [
                  (0, p.jsx)(`span`, {
                    className: i(
                      `grid size-5 shrink-0 place-items-center rounded-full text-sm font-medium ring-1`,
                      t < a
                        ? `bg-primary text-primary-foreground ring-primary`
                        : t === a
                          ? `bg-primary/10 text-primary ring-primary/30`
                          : `bg-card text-muted-foreground ring-black/10 dark:bg-white/5 dark:ring-white/10`,
                    ),
                    "aria-hidden": !0,
                    children: t < a ? (0, p.jsx)(r, { className: `size-4 shrink-0` }) : t + 1,
                  }),
                  (0, p.jsxs)(`span`, {
                    className: i(
                      `min-w-0 truncate text-sm font-medium max-sm:hidden`,
                      t === a ? `text-foreground` : `text-muted-foreground`,
                    ),
                    children: [e, u && t < a && o?.[t] ? `: ${o[t]}` : null],
                  }),
                ],
              }),
            },
            e,
          )),
        (t[8] = d),
        (t[9] = a),
        (t[10] = l),
        (t[11] = c),
        (t[12] = u),
        (t[13] = o),
        (t[14] = e))
      : (e = t[14]),
      (m = n.map(e)),
      (t[0] = d),
      (t[1] = a),
      (t[2] = l),
      (t[3] = c),
      (t[4] = u),
      (t[5] = n),
      (t[6] = o),
      (t[7] = m));
  } else m = t[7];
  let h;
  return (
    t[15] === m
      ? (h = t[16])
      : ((h = (0, p.jsx)(`ol`, {
          className: `grid auto-cols-fr grid-flow-col gap-1 rounded-xl bg-background p-1 ring-1 ring-black/5 dark:bg-white/4 dark:ring-white/5`,
          role: `list`,
          "aria-label": `Setup progress`,
          children: m,
        })),
        (t[15] = m),
        (t[16] = h)),
    h
  );
}
function v(e) {
  let t = (0, f.c)(8),
    { children: n, holdHeight: r, className: a } = e,
    o = r !== void 0 && r,
    s;
  t[0] === a
    ? (s = t[1])
    : ((s = i(
        `min-w-0 space-y-4 bg-background/80 px-6 py-5 ring-1 ring-black/5 dark:bg-white/2 dark:ring-white/5`,
        a,
      )),
      (t[0] = a),
      (t[1] = s));
  let c;
  t[2] !== n || t[3] !== o
    ? ((c = (0, p.jsx)(d, { holdHeight: o, children: n })), (t[2] = n), (t[3] = o), (t[4] = c))
    : (c = t[4]);
  let l;
  return (
    t[5] !== s || t[6] !== c
      ? ((l = (0, p.jsx)(`div`, { "data-slot": `dialog-panel`, className: s, children: c })),
        (t[5] = s),
        (t[6] = c),
        (t[7] = l))
      : (l = t[7]),
    l
  );
}
export { _ as a, m as i, h as n, v as r, g as t };
