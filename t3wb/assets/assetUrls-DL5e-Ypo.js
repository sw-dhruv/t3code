import { n as e } from "./jsx-runtime-BQExFN_X.js";
import { Bu as t, Hh as n, Tf as r } from "./utils-1Y4QGQo8.js";
import { J as i, at as a, ct as o, ot as s, rt as c, st as l } from "./themePalette-9POlM2pJ.js";
import { l as u } from "./session-Ccn5ptHQ.js";
import { n as d } from "./filesystem-r6tq1x7R.js";
import { t as f } from "./use-atom-query-runner-CCLMTSyf.js";
var p = e(),
  m = l(i.createUrl);
function h(e, n, r) {
  let o = (0, p.c)(16),
    l = d(e),
    f;
  o[0] !== n || o[1] !== l ? ((f = s(n, l)), (o[0] = n), (o[1] = l), (o[2] = f)) : (f = o[2]);
  let h = f,
    g = u(e),
    _;
  o[3] !== h || o[4] !== e || o[5] !== n || o[6] !== r
    ? ((_ =
        h !== null || e === null || n === null
          ? c
          : r === void 0
            ? i.createUrl({ environmentId: e, input: { resource: n } })
            : m({ environmentId: e, input: { resource: n }, revision: r })),
      (o[3] = h),
      (o[4] = e),
      (o[5] = n),
      (o[6] = r),
      (o[7] = _))
    : (_ = o[7]);
  let v = t(_);
  if (h !== null) return h;
  let y = g._tag === `Some` ? g.value.httpBaseUrl : null,
    b;
  o[8] !== v || o[9] !== y ? ((b = a(v, y)), (o[8] = v), (o[9] = y), (o[10] = b)) : (b = o[10]);
  let x;
  o[11] === v.waiting
    ? (x = o[12])
    : ((x = v.waiting ? { waiting: !0 } : {}), (o[11] = v.waiting), (o[12] = x));
  let S;
  return (
    o[13] !== b || o[14] !== x
      ? ((S = { ...b, ...x }), (o[13] = b), (o[14] = x), (o[15] = S))
      : (S = o[15]),
    S
  );
}
function g(e, t) {
  let n = (0, p.c)(6),
    a = u(e),
    s = a._tag === `Some` ? a.value.httpBaseUrl : null,
    c;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = { reportFailure: !1, refresh: !0 }), (n[0] = c))
    : (c = n[0]);
  let l = f(i.createUrl, c),
    d;
  return (
    n[1] !== e || n[2] !== s || n[3] !== l || n[4] !== t
      ? ((d = async () => {
          if (e === null || t === null || s === null) return null;
          let n = await l({ environmentId: e, input: { resource: t } });
          if (n._tag === `Failure`) throw r(n);
          return o(s, n.value.relativeUrl);
        }),
        (n[1] = e),
        (n[2] = s),
        (n[3] = l),
        (n[4] = t),
        (n[5] = d))
      : (d = n[5]),
    d
  );
}
function _(e, r) {
  let a = (0, p.c)(13),
    s = u(e),
    { canReadFiles: c } = d(e),
    l;
  a[0] !== c || a[1] !== r
    ? ((l = c ? r : r.filter(y)), (a[0] = c), (a[1] = r), (a[2] = l))
    : (l = a[2]);
  let f = l,
    m;
  a[3] !== f || a[4] !== e
    ? ((m = i.createUrls({ environmentId: e, resources: f })), (a[3] = f), (a[4] = e), (a[5] = m))
    : (m = a[5]);
  let h = t(m);
  if (s._tag === `None`) {
    let e;
    return (a[6] === r ? (e = a[7]) : ((e = r.map(v)), (a[6] = r), (a[7] = e)), e);
  }
  let g;
  if (a[8] !== c || a[9] !== s.value || a[10] !== r || a[11] !== h) {
    g = [];
    let e = 0;
    for (let t of r) {
      if (!c && b(t)) {
        g.push(null);
        continue;
      }
      let r = h[e];
      ((e += 1), g.push(r && n(r) ? o(s.value.httpBaseUrl, r.value.relativeUrl) : null));
    }
    ((a[8] = c), (a[9] = s.value), (a[10] = r), (a[11] = h), (a[12] = g));
  } else g = a[12];
  return g;
}
function v() {
  return null;
}
function y(e) {
  return !b(e);
}
function b(e) {
  return (
    e._tag === `workspace-file` ||
    e._tag === `media-file` ||
    e._tag === `draft-workspace-file` ||
    (e._tag === `native-app-icon` && e.app._tag === `app-path`)
  );
}
export { h as n, _ as r, g as t };
