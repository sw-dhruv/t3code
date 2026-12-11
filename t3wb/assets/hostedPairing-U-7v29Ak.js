import { Mn as e, Tn as t, kn as n } from "./utils-1Y4QGQo8.js";
function r() {
  return t;
}
function i() {
  return ``;
}
function a() {
  return null;
}
function o(e) {
  try {
    return new URL(e).origin;
  } catch {
    return null;
  }
}
function s(e) {
  if (i()) return !1;
  if (a()) return !0;
  if (e === void 0 && (typeof window > `u` || window.location === void 0)) return !1;
  let t = o(r());
  return t !== null && (e ?? new URL(window.location.href)).origin === t;
}
function c(e = new URL(window.location.href)) {
  let t = e.searchParams.get(`host`)?.trim() ?? ``,
    r = n(e)?.trim() ?? ``,
    i = e.searchParams.get(`label`)?.trim() ?? ``;
  return !t || !r ? null : { host: t, token: r, label: i };
}
function l(e = new URL(window.location.href)) {
  return c(e) !== null;
}
function u(t) {
  let n = new URL(`/pair`, r());
  n.searchParams.set(`host`, t.host);
  let i = t.label?.trim();
  return (i && n.searchParams.set(`label`, i), e(n, t.token).toString());
}
function d(e) {
  let t = new URL(`/__t3code/channel`, r());
  return (t.searchParams.set(`channel`, e.channel), t.toString());
}
export { s as a, l as i, u as n, c as o, r, d as t };
