var e = null,
  t = null;
function n(n, r) {
  ((e = n), (t = r));
}
function r() {
  return e !== null;
}
function i() {
  return e ?? document.documentElement;
}
function a() {
  return e ?? document.body;
}
function o() {
  return t ?? void 0;
}
function s(t) {
  return e ? `t3wb-${t}` : t;
}
export { o as a, r as i, i as n, s as o, a as r, n as t };
