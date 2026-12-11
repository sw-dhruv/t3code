import { n as e } from "./jsx-runtime-BQExFN_X.js";
import {
  Bu as t,
  Nu as n,
  Rh as r,
  _h as i,
  bh as a,
  cO as o,
  eO as s,
  kh as c,
  qf as l,
  ux as u,
  zh as d,
} from "./utils-1Y4QGQo8.js";
import { t as f } from "./runtime-Ds8xo4oH.js";
var p = e(),
  m = (e) =>
    e.join(`
`);
function h(e, t) {
  return i((n) =>
    a((e) =>
      n === ``
        ? []
        : n
            .split(`
`)
            .map((n) => e(t(n))),
    ).pipe(c(`${e}:${n}`)),
  );
}
var g = l(f),
  _ = h(`web-environment-session-states`, g.sessionStateAtom),
  v = a(d());
function y(e, n) {
  let r = (0, p.c)(4),
    i;
  r[0] === e ? (i = r[1]) : ((i = e === null ? v : g.sessionStateAtom(e)), (r[0] = e), (r[1] = i));
  let a;
  return (r[2] === n ? (a = r[3]) : ((a = (e) => b(e, n)), (r[2] = n), (r[3] = a)), t(i, a));
}
function b(e, t) {
  let n = r(e, () => null);
  return e._tag !== `Failure` && n !== null && u(n, t);
}
var x = i((e) => {
  let [t, n = ``] = e.split(/\n(.*)/s),
    r =
      n === ``
        ? []
        : n.split(`
`),
    i = _(n);
  return a((e) => {
    let n = e(i);
    return new Set(r.filter((e, r) => b(n[r], t)));
  }).pipe(c(`web-environments-with-scope:${e}`));
});
function S(e, n) {
  let r = (0, p.c)(4),
    i;
  r[0] === e ? (i = r[1]) : ((i = m(e.map(C))), (r[0] = e), (r[1] = i));
  let a = `${n}\n${i}`,
    o;
  return (r[2] === a ? (o = r[3]) : ((o = x(a)), (r[2] = a), (r[3] = o)), t(o));
}
function C(e) {
  let { environmentId: t } = e;
  return t;
}
function w(e, t) {
  return b(n.get(g.sessionStateAtom(e)), t);
}
var T = a(o()).pipe(c(`web-prepared-connection:empty`));
function E(e) {
  let n = (0, p.c)(2),
    r;
  return (
    n[0] === e
      ? (r = n[1])
      : ((r = e === null ? T : g.preparedConnectionValueAtom(e)), (n[0] = e), (n[1] = r)),
    t(r)
  );
}
function D(e) {
  return s(n.get(g.preparedConnectionValueAtom(e)));
}
function O(e) {
  let n = (0, p.c)(8),
    i;
  n[0] === e ? (i = n[1]) : ((i = e === null ? v : g.sessionStateAtom(e)), (n[0] = e), (n[1] = i));
  let a = t(i),
    o;
  n[2] === a ? (o = n[3]) : ((o = r(a, k)), (n[2] = a), (n[3] = o));
  let s = a._tag === `Failure`,
    c;
  return (
    n[4] !== a.waiting || n[5] !== o || n[6] !== s
      ? ((c = { data: o, hasError: s, isPending: a.waiting }),
        (n[4] = a.waiting),
        (n[5] = o),
        (n[6] = s),
        (n[7] = c))
      : (c = n[7]),
    c
  );
}
function k() {
  return null;
}
export { b as a, S as c, m as d, D as i, E as l, _ as n, y as o, w as r, O as s, g as t, h as u };
