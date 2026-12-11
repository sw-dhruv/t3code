import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { n as t, t as n } from "./jsx-runtime-BQExFN_X.js";
import { t as r } from "./refresh-cw-CPM2yYHi.js";
import { Oi as i, t as a, wO as o } from "./utils-1Y4QGQo8.js";
var s = t(),
  c = e(n(), 1),
  l = o(``, { variants: { size: { xs: `size-3`, sm: `size-3.5`, md: `size-4`, lg: `size-5` } } });
function u(e) {
  let t = (0, s.c)(13),
    n,
    o,
    u,
    d;
  t[0] === e
    ? ((n = t[1]), (o = t[2]), (u = t[3]), (d = t[4]))
    : (({ refreshing: d, className: n, size: u, ...o } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = o),
      (t[3] = u),
      (t[4] = d));
  let f = d !== void 0 && d,
    p = f ? i : void 0,
    m;
  t[5] !== n || t[6] !== f || t[7] !== u
    ? ((m = a(l({ size: u }), f && `motion-safe:visible-animate-spin`, n)),
      (t[5] = n),
      (t[6] = f),
      (t[7] = u),
      (t[8] = m))
    : (m = t[8]);
  let h;
  return (
    t[9] !== o || t[10] !== p || t[11] !== m
      ? ((h = (0, c.jsx)(r, { "aria-hidden": !0, ref: p, className: m, ...o })),
        (t[9] = o),
        (t[10] = p),
        (t[11] = m),
        (t[12] = h))
      : (h = t[12]),
    h
  );
}
export { u as t };
