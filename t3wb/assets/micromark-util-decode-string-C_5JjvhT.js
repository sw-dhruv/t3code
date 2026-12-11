var e = document.createElement(`i`);
function t(t) {
  let n = `&` + t + `;`;
  e.innerHTML = n;
  let r = e.textContent;
  return r.charCodeAt(r.length - 1) === 59 && t !== `semi` ? !1 : r !== n && r;
}
function n(e, t) {
  let n = Number.parseInt(e, t);
  return n < 9 ||
    n === 11 ||
    (n > 13 && n < 32) ||
    (n > 126 && n < 160) ||
    (n > 55295 && n < 57344) ||
    (n > 64975 && n < 65008) ||
    (n & 65535) == 65535 ||
    (n & 65535) == 65534 ||
    n > 1114111
    ? `�`
    : String.fromCodePoint(n);
}
var r = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
function i(e) {
  return e.replace(r, a);
}
function a(e, r, i) {
  if (r) return r;
  if (i.charCodeAt(0) === 35) {
    let e = i.charCodeAt(1),
      t = e === 120 || e === 88;
    return n(i.slice(t ? 2 : 1), t ? 16 : 10);
  }
  return t(i) || e;
}
export { n, t as r, i as t };
