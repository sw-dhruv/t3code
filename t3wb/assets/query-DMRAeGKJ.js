import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n } from "./jsx-runtime-BQExFN_X.js";
import {
  AE as r,
  Bu as i,
  Lu as a,
  Rh as o,
  SE as s,
  Vu as c,
  bh as l,
  eO as u,
  kh as d,
  zh as f,
} from "./utils-1Y4QGQo8.js";
var p = n(),
  m = e(t(), 1),
  h = l(f(!1)).pipe(d(`web-environment-query:empty`));
function g(e) {
  let t = r(e);
  return t instanceof Error && t.message.trim().length > 0
    ? t.message
    : `The environment request failed.`;
}
function _(e) {
  return e._tag === `Success`
    ? e.timestamp
    : e._tag === `Failure`
      ? (u(e.previousSuccess)?.timestamp ?? 0)
      : 0;
}
function v(e) {
  let t = (0, p.c)(18),
    n = e ?? h,
    r = i(n),
    c = a(n),
    l;
  t[0] === r ? (l = t[1]) : ((l = o(r, y)), (t[0] = r), (t[1] = l));
  let d;
  t[2] === r ? (d = t[3]) : ((d = _(r)), (t[2] = r), (t[3] = d));
  let f;
  t[4] !== r._tag || t[5] !== r.cause
    ? ((f = r._tag === `Failure` ? g(r.cause) : null),
      (t[4] = r._tag),
      (t[5] = r.cause),
      (t[6] = f))
    : (f = t[6]);
  let m;
  t[7] !== r._tag || t[8] !== r.cause
    ? ((m = r._tag === `Failure` ? u(s(r.cause)) : null),
      (t[7] = r._tag),
      (t[8] = r.cause),
      (t[9] = m))
    : (m = t[9]);
  let v = e !== null && r.waiting,
    b = r._tag === `Success`,
    x;
  return (
    t[10] !== c ||
    t[11] !== l ||
    t[12] !== d ||
    t[13] !== f ||
    t[14] !== m ||
    t[15] !== v ||
    t[16] !== b
      ? ((x = {
          data: l,
          dataUpdatedAt: d,
          error: f,
          failure: m,
          isPending: v,
          isSuccess: b,
          refresh: c,
        }),
        (t[10] = c),
        (t[11] = l),
        (t[12] = d),
        (t[13] = f),
        (t[14] = m),
        (t[15] = v),
        (t[16] = b),
        (t[17] = x))
      : (x = t[17]),
    x
  );
}
function y() {
  return null;
}
function b(e, t) {
  return i(e ?? h, t);
}
var x = new WeakMap();
function S(e, t) {
  let n = x.get(e);
  n === void 0 && ((n = new WeakMap()), x.set(e, n));
  let r = n.get(t);
  return (r === void 0 && ((r = l((n) => _(n(e)) >= _(n(t)))), n.set(t, r)), r);
}
function C(e, t) {
  let n = (0, p.c)(3),
    r = e ?? h,
    a = t ?? h,
    o;
  return (
    n[0] !== r || n[1] !== a ? ((o = S(r, a)), (n[0] = r), (n[1] = a), (n[2] = o)) : (o = n[2]),
    i(o)
  );
}
function w(e) {
  let t = (0, p.c)(7),
    n = (0, m.useContext)(c),
    r = e ?? h,
    i = a(r),
    o;
  t[0] !== e || t[1] !== n || t[2] !== r
    ? ((o = () => e !== null && n.get(r).waiting), (t[0] = e), (t[1] = n), (t[2] = r), (t[3] = o))
    : (o = t[3]);
  let s;
  return (
    t[4] !== i || t[5] !== o
      ? ((s = { refresh: i, isPending: o }), (t[4] = i), (t[5] = o), (t[6] = s))
      : (s = t[6]),
    s
  );
}
export { b as a, w as i, v as n, C as r, g as t };
