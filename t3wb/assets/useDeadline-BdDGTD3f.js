import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n } from "./jsx-runtime-BQExFN_X.js";
import { gp as r } from "./utils-1Y4QGQo8.js";
var i = n(),
  a = e(t(), 1);
function o(e) {
  let t = (0, i.c)(2),
    n;
  t[0] === e ? (n = t[1]) : ((n = r(e)), (t[0] = e), (t[1] = n));
  let o = n;
  return (0, a.useSyncExternalStore)(o.subscribe, o.getSnapshot, o.getSnapshot);
}
function s(e) {
  let t = (0, i.c)(3),
    n = o(e),
    r;
  t[0] !== e || t[1] !== n
    ? ((r = () => ({ deadlineMs: e, passed: n, nowMs: Date.now() })),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r))
    : (r = t[2]);
  let s = r,
    [c, l] = (0, a.useState)(s);
  return ((c.deadlineMs !== e || c.passed !== n) && l(s), c.nowMs);
}
export { s as n, o as t };
