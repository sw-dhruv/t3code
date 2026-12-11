import { Hd as e, Ld as t, Ll as n, Ud as r, Ul as i, Vl as a, Zl as o } from "./utils-1Y4QGQo8.js";
import {
  S as s,
  d as c,
  f as l,
  g as u,
  n as d,
  r as f,
  t as p,
} from "./mediaReference-B01TaCs4.js";
var m = /^(?:https?:|data:|blob:|\/\/)/i,
  h = /^[A-Za-z][A-Za-z0-9+.-]*:/;
function g(e) {
  return u(l(e)).hash;
}
function _(e, t) {
  let n = i(e) ? `\\` : `/`;
  return `${e.replace(/[\\/]+$/, ``)}${n}${t.replace(/[\\/]/g, n).replace(/^[\\/]+/, ``)}`;
}
function v(e, t) {
  return a(e) && o(e, t) === null ? { _tag: `Blocked` } : { _tag: `WorkspaceFile`, path: e };
}
function y(e, t) {
  if (e == null) return { _tag: `Blocked` };
  let n = l(e);
  if (n.length === 0 || n.startsWith(`#`) || n.startsWith(`?`)) return { _tag: `Blocked` };
  if (m.test(n)) return { _tag: `Direct`, uri: n };
  let r = c(n);
  return r === null
    ? { _tag: `Blocked` }
    : /^file:/i.test(n)
      ? v(r, t)
      : r.length === 0
        ? { _tag: `Blocked` }
        : r.startsWith(`/`) || i(r)
          ? v(r, t)
          : h.test(r) || r.startsWith(`~/`) || r.startsWith(`~\\`) || !t
            ? { _tag: `Blocked` }
            : { _tag: `WorkspaceFile`, path: _(t, r), relative: !0 };
}
function b(e, t) {
  return t.resolvedFilePath === void 0
    ? y(e, t.workspaceRoot)
    : { _tag: `WorkspaceFile`, path: t.resolvedFilePath };
}
function x(i, a) {
  let o = b(i, a);
  if (o._tag === `Blocked`) return null;
  let c = o._tag === `Direct` ? u(o.uri).path : s(o.path).path,
    l = /^data:/i.test(c) ? `` : n(c),
    m = l.lastIndexOf(`.`),
    h =
      (o._tag === `Direct` ? e(o.uri) : m < 0 ? null : (r(l.slice(m)) ?? t(l.slice(m)))) ??
      (a.imageEmbed ? `image/*` : null);
  if (h === null || h.startsWith(`audio/`)) return null;
  let _ = h.startsWith(`video/`) ? `video` : `image`,
    v = o._tag === `Direct` ? f(o.uri) : p(c, a.workspaceRoot),
    y = {
      kind: _,
      mimeType: h,
      name: (v && d(v)) || l || _,
      ...(v ? { reference: v } : {}),
      srcFragment: g(i),
    };
  return o._tag === `Direct`
    ? { ...y, access: `direct`, uri: o.uri }
    : a.threadId === void 0
      ? { ...y, access: `unavailable` }
      : {
          ...y,
          access: `environment`,
          resource: {
            _tag: `media-file`,
            threadId: a.threadId,
            path: c,
            ...(o.relative ? { hostOnly: !0 } : {}),
          },
        };
}
export { y as n, g as r, x as t };
