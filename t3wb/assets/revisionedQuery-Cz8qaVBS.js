import { Ch as e, _h as t, gh as n, rO as r, vh as i } from "./utils-1Y4QGQo8.js";
var a = new WeakMap(),
  o = (e, t) => e.getNodes().has(i(t) ? t[n].key : t),
  s = (e, t) => o(e, t) || (t.initialValueTarget !== void 0 && o(e, t.initialValueTarget)),
  c = (n) =>
    t((t) =>
      e(
        (e) => {
          if (r(e.self())) {
            let r = a.get(e.registry);
            if (
              (r === void 0 && ((r = new WeakMap()), a.set(e.registry, r)),
              r.has(n) ? r.get(n) !== t : t !== null && s(e.registry, n))
            ) {
              let t = e.registry;
              queueMicrotask(() => {
                s(t, n) && t.refresh(n);
              });
            }
            r.set(n, t);
          }
          return e(n);
        },
        (e) => e(n),
      ),
    ),
  l = new WeakMap(),
  u = (e) => {
    let t = l.get(e);
    return (t === void 0 && ((t = c(e)), l.set(e, t)), t);
  };
function d(e, t) {
  return t === void 0 ? e : u(e)(t);
}
export { d as t };
