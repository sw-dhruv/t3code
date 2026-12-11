import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { n as t, t as n } from "./jsx-runtime-BQExFN_X.js";
import { iO as r, nm as i, rm as a, t as o, tm as s } from "./utils-1Y4QGQo8.js";
import { l as c } from "./runtime-Ds8xo4oH.js";
import { l } from "./session-Ccn5ptHQ.js";
import { n as u } from "./EnvironmentMachineIcon-DRzFR4ls.js";
var d = t(),
  f = e(n(), 1);
function p(e) {
  let t = e.username ? `${e.username}@${e.hostname}` : e.hostname;
  return e.port ? `${t}:${e.port}` : t;
}
function m(e, t = null) {
  let { entry: n } = e;
  if (n.target._tag === `PrimaryConnectionTarget`) return `This machine`;
  let o = a(n);
  if (o.length > 1) {
    let e = t === null ? void 0 : o.find((e) => s(e.target) === s(t));
    return e === void 0 ? i(o[0]) : `via ${i(e)}`;
  }
  return e.relayManaged
    ? `T3 Connect`
    : c(n.target)
      ? `WSL`
      : n.target._tag === `SshConnectionTarget` &&
          r(n.profile) &&
          n.profile.value._tag === `SshConnectionProfile`
        ? `SSH ${p(n.profile.value.target)}`
        : (e.displayUrl ?? `Remote link`);
}
function h(e) {
  let t = (0, d.c)(3),
    n = l(e.environmentId),
    r = e.connection.phase === `connected` && n._tag === `Some` ? n.value.target : null,
    i;
  return (
    t[0] !== e || t[1] !== r ? ((i = m(e, r)), (t[0] = e), (t[1] = r), (t[2] = i)) : (i = t[2]), i
  );
}
function g(e) {
  return h(e.environment);
}
function _(e) {
  let t = (0, d.c)(28),
    {
      kind: n,
      label: r,
      subtitle: i,
      below: a,
      detail: s,
      dimmed: c,
      className: l,
      children: p,
    } = e,
    m = c !== void 0 && c,
    h;
  t[0] === l
    ? (h = t[1])
    : ((h = o(
        `grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 px-3 py-2.5 sm:px-4`,
        l,
      )),
      (t[0] = l),
      (t[1] = h));
  let g = m && `opacity-60`,
    _;
  t[2] === g ? (_ = t[3]) : ((_ = o(`size-4 text-muted-foreground`, g)), (t[2] = g), (t[3] = _));
  let v;
  t[4] !== n || t[5] !== _
    ? ((v = (0, f.jsx)(u, { "aria-hidden": !0, kind: n, className: _ })),
      (t[4] = n),
      (t[5] = _),
      (t[6] = v))
    : (v = t[6]);
  let y = m && `opacity-60`,
    b;
  t[7] === y ? (b = t[8]) : ((b = o(`min-w-0`, y)), (t[7] = y), (t[8] = b));
  let x;
  t[9] === r
    ? (x = t[10])
    : ((x = (0, f.jsx)(`p`, {
        className: `truncate text-sm font-medium text-foreground`,
        children: r,
      })),
      (t[9] = r),
      (t[10] = x));
  let S;
  t[11] === i
    ? (S = t[12])
    : ((S = (0, f.jsx)(`div`, {
        className: `truncate text-xs text-muted-foreground`,
        children: i,
      })),
      (t[11] = i),
      (t[12] = S));
  let C;
  t[13] !== a || t[14] !== b || t[15] !== x || t[16] !== S
    ? ((C = (0, f.jsxs)(`div`, { className: b, children: [x, S, a] })),
      (t[13] = a),
      (t[14] = b),
      (t[15] = x),
      (t[16] = S),
      (t[17] = C))
    : (C = t[17]);
  let w;
  t[18] === p
    ? (w = t[19])
    : ((w = (0, f.jsx)(`div`, { className: `flex shrink-0 items-center gap-1`, children: p })),
      (t[18] = p),
      (t[19] = w));
  let T;
  t[20] === s
    ? (T = t[21])
    : ((T = s
        ? (0, f.jsx)(`div`, { className: `col-span-2 col-start-2 min-w-0`, children: s })
        : null),
      (t[20] = s),
      (t[21] = T));
  let E;
  return (
    t[22] !== C || t[23] !== w || t[24] !== T || t[25] !== h || t[26] !== v
      ? ((E = (0, f.jsxs)(`div`, { className: h, children: [v, C, w, T] })),
        (t[22] = C),
        (t[23] = w),
        (t[24] = T),
        (t[25] = h),
        (t[26] = v),
        (t[27] = E))
      : (E = t[27]),
    E
  );
}
export { h as a, p as i, g as n, m as r, _ as t };
