import { Nu as e } from "./utils-1Y4QGQo8.js";
import { Et as t } from "./themePalette-9POlM2pJ.js";
import { N as n, v as r } from "./keybindings-B7FGES7l.js";
import { l as i } from "./terminalFocus-Cm9Z8TIq.js";
import { t as a } from "./previewFocus-CTQ3sbto.js";
import { t as o } from "./modelPickerVisibility-ouyFn1aq.js";
var s = [],
  c = [],
  l = [];
function u(e) {
  return {
    terminalFocus: i(),
    previewFocus: a(),
    editableFocus: n(e.target),
    modelPickerOpen: o(),
  };
}
function d(e) {
  return e instanceof Element && e.closest(`[role="alertdialog"]`) !== null;
}
function f(n, i) {
  let { commands: a, options: o } = n,
    s = r(i, o.keybindings?.() ?? e.get(t), { context: { ...u(i), ...o.context?.() } });
  return s === null ? void 0 : a[s];
}
function p(e, t) {
  let { options: n } = e;
  if (n.when && !n.when(t)) return !1;
  if (n.onKeyDown && n.onKeyDown(t) !== !1) return !0;
  let r = f(e, t);
  return r === void 0 ? !1 : d(t.target) ? (t.preventDefault(), !0) : r(t) !== !1;
}
function m(e) {
  return s.some((t) => (!t.options.when || t.options.when(e)) && f(t, e) !== void 0);
}
function h(e, t) {
  for (let n = e.length - 1; n >= 0; --n) {
    if (t.defaultPrevented) return !0;
    let r = e[n];
    if (r && p(r, t)) return !0;
  }
  return !1;
}
function g(e) {
  h(c, e);
}
function _(e) {
  let t = h(s, e) || e.defaultPrevented;
  for (let n of l.slice()) n.options.observe?.(e, t);
}
var v = !1;
function y() {
  v ||
    typeof window > `u` ||
    ((v = !0), window.addEventListener(`keydown`, g, !0), window.addEventListener(`keydown`, _));
}
function b(e, t) {
  return (
    y(),
    e.push(t),
    () => {
      let n = e.lastIndexOf(t);
      n !== -1 && e.splice(n, 1);
    }
  );
}
function x(e, t = {}) {
  return b(t.observe ? l : t.capture ? c : s, { commands: e, options: t });
}
var S = new Map(),
  C = !1;
function w(e) {
  S.get(e)?.at(-1)?.();
}
function T() {
  if (C || typeof window > `u`) return;
  let e = window.desktopBridge;
  typeof e?.onMenuAction == `function` && ((C = !0), e.onMenuAction(w));
}
function E(e, t) {
  T();
  let n = S.get(e) ?? [];
  return (
    n.push(t),
    S.set(e, n),
    () => {
      let e = n.lastIndexOf(t);
      e !== -1 && n.splice(e, 1);
    }
  );
}
export { x as n, E as r, m as t };
