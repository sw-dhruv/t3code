import {
  Ev as e,
  LC as t,
  Ov as n,
  Tv as r,
  ai as i,
  eg as a,
  ig as o,
  ng as s,
  rg as c,
  tg as l,
} from "./utils-1Y4QGQo8.js";
var u = `input,textarea,select,[contenteditable=""],[contenteditable="true"],[contenteditable="plaintext-only"],[role="textbox"]`;
function d(e = document.activeElement) {
  let t = e instanceof Element ? e : null;
  for (; t?.shadowRoot?.activeElement;) t = t.shadowRoot.activeElement;
  return t !== null && t.closest(u) !== null;
}
var f = t(e);
function p(e, t) {
  return {
    id: e,
    name: t.name,
    command: t.command,
    icon: t.icon,
    runOnWorktreeCreate: t.runOnWorktreeCreate,
    ...(t.runOnWorktreeCreate && t.waitForSetup ? { async: !1 } : {}),
    ...(t.runOnSettle ? { runOnSettle: !0 } : {}),
    ...(t.stopOnSettle ? { stopOnSettle: !0 } : {}),
    ...(t.previewUrl === null
      ? {}
      : { previewUrl: t.previewUrl, autoOpenPreview: t.autoOpenPreview }),
  };
}
function m(e, t) {
  let n = t.runOnWorktreeCreate && e.runOnWorktreeCreate,
    r = t.runOnSettle && e.runOnSettle === !0;
  return !n && !r
    ? e
    : { ...e, ...(n ? { runOnWorktreeCreate: !1 } : {}), ...(r ? { runOnSettle: !1 } : {}) };
}
function h(e) {
  let t = e
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, `-`)
    .replace(/^-+|-+$/g, ``);
  return t.length === 0
    ? `script`
    : t.length <= 24
      ? t
      : t.slice(0, 24).replace(/-+$/g, ``) || `script`;
}
function g(e) {
  let t = `script.${e}.run`;
  return f(t) ? t : null;
}
function _(t) {
  let n = t.trim();
  if (!f(n)) return null;
  let [r, , i] = e.parts;
  return n.slice(r.literal.length, -i.literal.length);
}
function v(e, t) {
  let n = new Set(Array.from(t)),
    r = h(e);
  if (!n.has(r)) return r;
  let i = 2;
  for (; i < 1e4;) {
    let e = `${r}-${i}`,
      t = e.length <= 24 ? e : `${r.slice(0, Math.max(1, 24 - String(i).length - 1))}-${i}`;
    if (!n.has(t)) return t;
    i += 1;
  }
  return `${r}-${Date.now()}`.slice(0, 24);
}
function y(e) {
  return (
    e.find((e) => !e.runOnWorktreeCreate && !e.runOnSettle) ?? e.find((e) => !e.runOnSettle) ?? null
  );
}
var b = `\x1Bb`,
  x = `\x1Bf`,
  S = ``,
  C = ``,
  w = ``;
function T(e) {
  return e?.platform ?? navigator.platform;
}
function E(e) {
  return {
    terminalFocus: !1,
    terminalOpen: !1,
    previewFocus: !1,
    previewOpen: !1,
    isWeb: !i,
    isDesktop: i,
    editableFocus: !1,
    ...e?.context,
  };
}
function D(e, t) {
  switch (e.type) {
    case `identifier`:
      return e.name === `true` || (e.name !== `false` && !!t[e.name]);
    case `not`:
      return !D(e.node, t);
    case `and`:
      return D(e.left, t) && D(e.right, t);
    case `or`:
      return D(e.left, t) || D(e.right, t);
  }
}
function O(e, t) {
  return !e || D(e, t);
}
function k(e, t = navigator.platform) {
  let n = a(t),
    r = e.metaKey || (e.modKey && n),
    i = e.ctrlKey || (e.modKey && !n);
  return [
    e.key,
    r ? `meta` : ``,
    i ? `ctrl` : ``,
    e.shiftKey ? `shift` : ``,
    e.altKey ? `alt` : ``,
  ].join(`|`);
}
function A(e, t) {
  let n = e.shortcut;
  return t.composerRequiresModifier &&
    (e.command === `composer.sendAlternate` || e.command === `composer.sendBackground`) &&
    n.key === `enter` &&
    n.modKey &&
    !n.metaKey &&
    !n.ctrlKey &&
    !n.altKey &&
    !n.shiftKey
    ? { ...n, shiftKey: !0 }
    : n;
}
function j(e, t, n) {
  let r = T(n),
    i = E(n),
    a = new Set(),
    o = [];
  for (let n = e.length - 1; n >= 0; --n) {
    let s = e[n];
    if (!s || !O(s.whenAst, i)) continue;
    let c = A(s, i),
      l = k(c, r);
    a.has(l) || (a.add(l), s.command === t && o.push(c));
  }
  return o;
}
function M(e, t, n) {
  return j(e, t, n)[0] ?? null;
}
function N(e, t, n, r) {
  return P(e, t, r) === n;
}
function P(e, t, n) {
  let r = T(n),
    i = E(n);
  n?.context?.editableFocus === void 0 &&
    typeof document < `u` &&
    (i.editableFocus = d(e.target ?? document.activeElement));
  for (let n = t.length - 1; n >= 0; --n) {
    let a = t[n];
    if (a && O(a.whenAst, i) && l(e, A(a, i), r)) return a.command;
  }
  return null;
}
function F(e, t, n, r) {
  let i = P(e, t, r);
  if (i !== null && _(i) === null) return i;
  let a = P(e, n, r);
  return a !== null && _(a) !== null ? a : null;
}
function I(e) {
  return e === ` `
    ? `Space`
    : e.length === 1
      ? e.toUpperCase()
      : e === `escape`
        ? `Esc`
        : e === `arrowup`
          ? `Up`
          : e === `arrowdown`
            ? `Down`
            : e === `arrowleft`
              ? `Left`
              : e === `arrowright`
                ? `Right`
                : e === `pageup`
                  ? `PageUp`
                  : e === `pagedown`
                    ? `PageDown`
                    : e.slice(0, 1).toUpperCase() + e.slice(1);
}
function L(e, t = navigator.platform) {
  let n = I(e.key),
    r = a(t),
    i = e.metaKey || (e.modKey && r),
    o = e.ctrlKey || (e.modKey && !r),
    s = e.altKey,
    c = e.shiftKey;
  if (r) return `${o ? `⌃` : ``}${s ? `⌥` : ``}${c ? `⇧` : ``}${i ? `⌘` : ``}${n}`;
  let l = [];
  return (
    o && l.push(`Ctrl`),
    s && l.push(`Alt`),
    c && l.push(`Shift`),
    i && l.push(`Meta`),
    l.push(n),
    l.join(`+`)
  );
}
function R(e, t, n) {
  if (t === null) return null;
  let r = typeof n == `string` ? { platform: n } : n,
    i = T(r),
    a = M(e, t, r);
  return a ? L(a, i) : null;
}
function z(e) {
  return n[e] ?? null;
}
function B(e) {
  let t = n.indexOf(e);
  return t === -1 ? null : t;
}
function V(e) {
  return e === `thread.previous` ? `previous` : e === `thread.next` ? `next` : null;
}
function H(e, t, n) {
  let r = P(e, t, n);
  return V(r) !== null || B(r ?? ``) !== null;
}
function U(e, t, r) {
  if (E(r).terminalFocus) return !1;
  let i = T(r);
  for (let a of n) {
    let n = M(t, a, r);
    if (n && s(e, n, i)) return !0;
  }
  return !1;
}
function W(e) {
  return r[e] ?? null;
}
function G(e) {
  let t = r.indexOf(e);
  return t === -1 ? null : t;
}
function K(e, t, n) {
  return N(e, t, `terminal.toggle`, n);
}
function q(e, t, n) {
  return N(e, t, `terminal.split`, n);
}
function J(e, t, n) {
  return N(e, t, `terminal.splitVertical`, n);
}
function Y(e, t, n) {
  return N(e, t, `terminal.new`, n);
}
function X(e, t, n) {
  return N(e, t, `terminal.close`, n);
}
function Z(e, t, n) {
  return N(e, t, `diff.toggle`, n);
}
function Q(e, t, n) {
  return e.repeat !== !0 && N(e, t, `editor.openFavorite`, n);
}
function $(e, t) {
  return e.type !== void 0 && e.type !== `keydown`
    ? !1
    : t !== null &&
        !t.isCollapsed &&
        o(e).has(`b`) &&
        (e.metaKey || e.ctrlKey) &&
        !e.altKey &&
        !e.shiftKey;
}
function ee(e) {
  if (!(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey) return !1;
  let t = o(e);
  return t.has(`b`) || t.has(`i`) || t.has(`e`);
}
function te(e, t = navigator.platform) {
  if (e.type !== void 0 && e.type !== `keydown`) return !1;
  let n = e.key.toLowerCase();
  return n === `l` && e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey
    ? !0
    : a(t) && n === `k` && e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey;
}
function ne(e, t = navigator.platform) {
  return (e.type !== void 0 && e.type !== `keydown`) || !a(t) || c(e.key) !== `backspace`
    ? null
    : e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey
      ? w
      : null;
}
function re(e, t = navigator.platform) {
  if ((e.type !== void 0 && e.type !== `keydown`) || e.shiftKey) return null;
  let n = c(e.key);
  if (n !== `arrowleft` && n !== `arrowright`) return null;
  let r = n === `arrowleft` ? b : x,
    i = n === `arrowleft` ? S : C;
  return a(t)
    ? e.altKey && !e.metaKey && !e.ctrlKey
      ? r
      : e.metaKey && !e.altKey && !e.ctrlKey
        ? i
        : null
    : e.altKey && !e.metaKey && !e.ctrlKey
      ? r
      : null;
}
export {
  y as A,
  re as C,
  p as D,
  V as E,
  m as M,
  d as N,
  g as O,
  ne as S,
  B as T,
  F as _,
  Q as a,
  R as b,
  te as c,
  q as d,
  J as f,
  G as g,
  W as h,
  Z as i,
  _ as j,
  v as k,
  X as l,
  H as m,
  I as n,
  $ as o,
  K as p,
  L as r,
  ee as s,
  j as t,
  Y as u,
  P as v,
  z as w,
  U as x,
  k as y,
};
