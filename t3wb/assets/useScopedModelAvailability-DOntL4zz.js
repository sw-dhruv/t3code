import { n as e } from "./jsx-runtime-BQExFN_X.js";
import { Gn as t, Wn as n, er as r, rr as i, rv as a } from "./utils-1Y4QGQo8.js";
import { F as o, I as s, o as c } from "./useSettings-DgNTOQW4.js";
import { x as l } from "./settingsLayout-B-B14cLJ.js";
var u = e();
function d(e, d, f) {
  let p = (0, u.c)(7),
    m = f !== void 0 && f,
    { targets: h } = l(),
    { environments: g } = s(),
    _ = o(),
    v;
  return (
    p[0] !== d || p[1] !== g || p[2] !== _ || p[3] !== e || p[4] !== h || p[5] !== m
      ? ((v = (o, s) => {
          let l = d.find((e) => e.instanceId === o),
            u = a(e, o);
          for (let d of h) {
            let f = g.find((e) => e.environmentId === d.environmentId),
              p = `This model is unavailable on ${f?.label ?? `a selected environment`}. Select that environment to choose its model separately.`,
              h = a(d.settings, o);
            if (u !== void 0 || h !== void 0) {
              if (!h?.enabled || h.kind !== u?.kind || h.baseUrl !== u.baseUrl) return p;
              continue;
            }
            let v = _.get(d.environmentId);
            if (!f?.serverConfig || !v) continue;
            let y = r(i(v), d.settings, d.projectId).find((e) => e.instanceId === o),
              b = (m ? t : n)(c(d.settings, e), v).get(o);
            if (
              !y?.enabled ||
              !y.isAvailable ||
              y.driverKind !== l?.driverKind ||
              !b?.some((e) => e.slug === s && !e.isUnavailable)
            )
              return p;
          }
          return null;
        }),
        (p[0] = d),
        (p[1] = g),
        (p[2] = _),
        (p[3] = e),
        (p[4] = h),
        (p[5] = m),
        (p[6] = v))
      : (v = p[6]),
    v
  );
}
export { d as t };
