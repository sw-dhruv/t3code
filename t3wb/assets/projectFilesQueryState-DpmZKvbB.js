import { n as e } from "./jsx-runtime-BQExFN_X.js";
import {
  AE as t,
  Bu as n,
  Fy as r,
  Gh as i,
  LC as a,
  Lu as o,
  Nu as s,
  Rh as c,
  bh as l,
  kh as u,
  nO as d,
  zh as f,
} from "./utils-1Y4QGQo8.js";
import { Y as p } from "./entities-rSoMGcP1.js";
import { n as m } from "./filesystem-r6tq1x7R.js";
import { o as h } from "./queries-DubXFZDD.js";
import { t as g } from "./revisionedQuery-Cz8qaVBS.js";
var _ = e(),
  v = ``,
  y = l(f(!1)),
  b = l(f(!1)).pipe(u(`project-file-query:empty`));
function x(e, t, n) {
  return p.optimisticFile({ environmentId: e, cwd: t, relativePath: n });
}
var S = new Map();
function C(e) {
  let t = S.get(e);
  (S.delete(e), t?.());
}
function w(e, t, n) {
  return p.listEntries({
    environmentId: e,
    input: { cwd: t, ...(n === void 0 ? {} : { directoryPath: n }) },
  });
}
function T(e, t, n) {
  return p.readFile({
    environmentId: e,
    input: { cwd: t, relativePath: n ?? v, ...(n === `t3.json` ? { allowMissing: !0 } : {}) },
  });
}
function E(e, t, n, r) {
  let i = x(e, t, n);
  (S.has(i) || S.set(i, s.mount(i)),
    s.set(i, {
      saved: !1,
      data: {
        relativePath: n,
        contents: r,
        byteLength: new TextEncoder().encode(r).byteLength,
        truncated: !1,
      },
    }));
}
function D(e, t, n) {
  return s.get(x(e, t, n))?.data ?? null;
}
function O(e, t, n) {
  let r = D(e, t, n);
  if (r) return r.contents;
  let a = s.get(T(e, t, n)),
    o = d(i(a));
  return o?.exists === !1 ? void 0 : o?.contents;
}
function k(e, t, n) {
  let r = s.get(x(e, t, n));
  return r?.saved ? null : (r?.data ?? null);
}
function A(e, t, n, r) {
  let i = x(e, t, n),
    a = s.get(i);
  if (a?.data.contents !== r) return !1;
  let o = T(e, t, n);
  return (s.set(i, { ...a, saved: !0, confirmingQuery: o }), C(i), s.refresh(o), !0);
}
function j(e, t, n, r) {
  return n === null ? r : (s.get(x(e, t, n))?.data ?? r);
}
function M(e) {
  return e._tag === `Failure` ? t(e.cause) : null;
}
function N(e) {
  return e === null ? null : e instanceof Error ? e.message : `Workspace query failed.`;
}
var P = a(r);
function F(e, t, r, i) {
  let a = (0, _.c)(22),
    s = m(e),
    { canReadFiles: l } = s,
    u,
    d,
    f;
  a[0] !== l || a[1] !== t || a[2] !== r || a[3] !== e || a[4] !== i
    ? ((u = l ? w(e, t, r) : y),
      (d = n),
      (f = g(u, l ? i : void 0)),
      (a[0] = l),
      (a[1] = t),
      (a[2] = r),
      (a[3] = e),
      (a[4] = i),
      (a[5] = u),
      (a[6] = d),
      (a[7] = f))
    : ((u = a[5]), (d = a[6]), (f = a[7]));
  let p = d(f),
    h = o(u),
    v;
  a[8] === h ? (v = a[9]) : ((v = () => h()), (a[8] = h), (a[9] = v));
  let b = v,
    x;
  a[10] === p ? (x = a[11]) : ((x = c(p, I)), (a[10] = p), (a[11] = x));
  let S;
  a[12] !== l || a[13] !== s.error || a[14] !== s.isPending || a[15] !== p
    ? ((S = s.isPending
        ? null
        : l
          ? N(M(p))
          : (s.error ?? `This connection cannot read host files.`)),
      (a[12] = l),
      (a[13] = s.error),
      (a[14] = s.isPending),
      (a[15] = p),
      (a[16] = S))
    : (S = a[16]);
  let C = s.isPending || p.waiting,
    T;
  return (
    a[17] !== b || a[18] !== x || a[19] !== S || a[20] !== C
      ? ((T = { data: x, error: S, isPending: C, refresh: b }),
        (a[17] = b),
        (a[18] = x),
        (a[19] = S),
        (a[20] = C),
        (a[21] = T))
      : (T = a[21]),
    T
  );
}
function I() {
  return null;
}
function L(e, t, n, r, i) {
  let a = (0, _.c)(16),
    o;
  a[0] === i?.imageOnly
    ? (o = a[1])
    : ((o = i?.imageOnly ? { imageOnly: !0 } : {}), (a[0] = i?.imageOnly), (a[1] = o));
  let s;
  a[2] !== t || a[3] !== e || a[4] !== n || a[5] !== o
    ? ((s = { environmentId: e, cwd: t, query: n, kind: `file`, ...o }),
      (a[2] = t),
      (a[3] = e),
      (a[4] = n),
      (a[5] = o),
      (a[6] = s))
    : (s = a[6]);
  let c;
  a[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = { allowEmptyQuery: !0 }), (a[7] = c))
    : (c = a[7]);
  let l = h(s, r, c),
    u;
  a[8] !== l.entries || a[9] !== l.isPending
    ? ((u = l.isPending ? [] : l.entries), (a[8] = l.entries), (a[9] = l.isPending), (a[10] = u))
    : (u = a[10]);
  let d;
  return (
    a[11] !== l.error || a[12] !== l.isPending || a[13] !== l.searchedQuery || a[14] !== u
      ? ((d = {
          entries: u,
          error: l.error,
          isPending: l.isPending,
          matchedQuery: l.searchedQuery,
        }),
        (a[11] = l.error),
        (a[12] = l.isPending),
        (a[13] = l.searchedQuery),
        (a[14] = u),
        (a[15] = d))
      : (d = a[15]),
    d
  );
}
function R(e, t, r, i) {
  let a = (0, _.c)(36),
    s = i === void 0 || i,
    l = m(e),
    { canReadFiles: u } = l,
    d = s,
    f;
  a[0] !== u || a[1] !== t || a[2] !== s || a[3] !== e || a[4] !== r
    ? ((f = s && u ? T(e, t, r) : b),
      (a[0] = u),
      (a[1] = t),
      (a[2] = s),
      (a[3] = e),
      (a[4] = r),
      (a[5] = f))
    : (f = a[5]);
  let p = f,
    h = n(p),
    g = o(p),
    y;
  a[6] === g ? (y = a[7]) : ((y = () => g()), (a[6] = g), (a[7] = y));
  let S = y,
    C;
  a[8] === h ? (C = a[9]) : ((C = c(h, z)), (a[8] = h), (a[9] = C));
  let w = C,
    E = w?.exists === !1,
    D = r ?? v,
    O;
  a[10] !== t || a[11] !== e || a[12] !== D
    ? ((O = x(e, t, D)), (a[10] = t), (a[11] = e), (a[12] = D), (a[13] = O))
    : (O = a[13]);
  let k = n(O),
    A = r === null ? null : k,
    j,
    F,
    I,
    L,
    R;
  if (
    a[14] !== u ||
    a[15] !== l.error ||
    a[16] !== l.isPending ||
    a[17] !== E ||
    a[18] !== d ||
    a[19] !== A ||
    a[20] !== w ||
    a[21] !== r ||
    a[22] !== h
  ) {
    let e = M(h);
    ((I = P(e) ? e : null),
      (j = u ? (A?.data ?? (E ? null : w)) : null),
      (F = I?.failure === `path_not_file`),
      (L = j),
      (R =
        !d || l.isPending
          ? null
          : u
            ? E && !A
              ? `'${r}' does not exist.`
              : N(e)
            : (l.error ?? `This connection cannot read host files.`)),
      (a[14] = u),
      (a[15] = l.error),
      (a[16] = l.isPending),
      (a[17] = E),
      (a[18] = d),
      (a[19] = A),
      (a[20] = w),
      (a[21] = r),
      (a[22] = h),
      (a[23] = j),
      (a[24] = F),
      (a[25] = I),
      (a[26] = L),
      (a[27] = R));
  } else ((j = a[23]), (F = a[24]), (I = a[25]), (L = a[26]), (R = a[27]));
  let B = d && (l.isPending || h.waiting),
    V = !F && (j !== null || I?.failure === `binary_file`),
    H;
  return (
    a[28] !== F ||
    a[29] !== I ||
    a[30] !== S ||
    a[31] !== L ||
    a[32] !== R ||
    a[33] !== B ||
    a[34] !== V
      ? ((H = {
          data: L,
          error: R,
          isPending: B,
          readError: I,
          isNotFile: F,
          isFile: V,
          refresh: S,
        }),
        (a[28] = F),
        (a[29] = I),
        (a[30] = S),
        (a[31] = L),
        (a[32] = R),
        (a[33] = B),
        (a[34] = V),
        (a[35] = H))
      : (H = a[35]),
    H
  );
}
function z() {
  return null;
}
export { k as a, E as c, R as d, T as i, F as l, D as n, x as o, O as r, j as s, A as t, L as u };
