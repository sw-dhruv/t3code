import { Ba as e, Ga as t, Qo as n, do as r, ls as i, ms as a, oc as o } from "./utils-1Y4QGQo8.js";
function s(s) {
  let { open: c = !1, onOpenChange: l, elements: u = {} } = s,
    d = n(),
    f = r() != null,
    p = o(
      () =>
        new e({
          open: c,
          transitionStatus: void 0,
          onOpenChange: l,
          referenceElement: u.reference ?? null,
          floatingElement: u.floating ?? null,
          triggerElements: new t(),
          floatingId: d,
          syncOnly: !1,
          nested: f,
        }),
    ).current;
  return (
    i(() => {
      let e = { open: c, floatingId: d };
      (u.reference !== void 0 &&
        ((e.referenceElement = u.reference),
        (e.domReferenceElement = a(u.reference) ? u.reference : null)),
        u.floating !== void 0 && (e.floatingElement = u.floating),
        p.update(e));
    }, [c, d, u.reference, u.floating, p]),
    (p.context.onOpenChange = l),
    (p.context.nested = f),
    p
  );
}
export { s as t };
