import {
  LC as e,
  WC as t,
  _C as n,
  dC as r,
  hC as i,
  sC as a,
  xm as o,
  yC as s,
} from "./utils-1Y4QGQo8.js";
function c(e, t) {
  if (t === null) return null;
  try {
    let n = new URL(e),
      r = new URL(t);
    return (n.protocol !== `http:` && n.protocol !== `https:`) ||
      !n.pathname.startsWith(`/api/assets/`) ||
      !/\.pdf$/i.test(n.pathname)
      ? null
      : n.origin !== r.origin && !o(n.hostname) && n.hostname !== `0.0.0.0`
        ? n.href
        : new URL(`${n.pathname}${n.search}${n.hash}`, r).href;
  } catch {
    return null;
  }
}
var l = new Set([`localhost`, `127.0.0.1`, `0.0.0.0`, `::1`]);
[...l];
var u = /^(?:localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1?\])(?::|\/|$)/i;
function d(e) {
  return !!(l.has(e) || e === `[::1]`);
}
var f = class extends s()(`PreviewUrlNormalizationError`, {
    inputLength: i,
    reason: r([`empty`, `parse`, `unsupported-protocol`]),
    protocol: t(n),
    cause: t(a()),
  }) {
    get message() {
      let e = this.protocol === void 0 ? `` : `: ${this.protocol}`;
      return `Invalid preview URL (${this.reason}${e}; input length ${this.inputLength}). Use an http(s) URL or a schemeless host such as localhost:5173. With preview_open, omit url when creating a new tab to open a blank tab.`;
    }
  },
  p = e(f);
function m(e) {
  return /^([A-Za-z][A-Za-z\d+.-]*):/.exec(e)?.[1]?.toLowerCase().concat(`:`);
}
var h = /^(?:localhost|\d{1,3}(?:\.\d{1,3}){3}|\[[\da-f:.]+\])$/i,
  g = /^[^/?#:@]+:\d+(?:[/?#]|$)/,
  _ = /^[a-z][a-z\d+.-]*:\/\//i,
  v = new Set([
    `about:`,
    `blob:`,
    `chrome:`,
    `data:`,
    `file:`,
    `ftp:`,
    `javascript:`,
    `mailto:`,
    `sms:`,
    `ssh:`,
    `tel:`,
    `view-source:`,
    `ws:`,
    `wss:`,
  ]),
  y = {
    duckduckgo: `https://duckduckgo.com/?q=%s`,
    google: `https://www.google.com/search?q=%s`,
    bing: `https://www.bing.com/search?q=%s`,
    brave: `https://search.brave.com/search?q=%s`,
    kagi: `https://kagi.com/search?q=%s`,
    ecosia: `https://www.ecosia.org/search?q=%s`,
  };
function b(e, t) {
  return e.replaceAll(`%s`, encodeURIComponent(t));
}
function x(e) {
  if (!e.includes(`%s`)) return !1;
  try {
    let t = (e) => `${e.username}:${e.password}@${e.host}`,
      n = new URL(b(e, `a`)),
      r = new URL(b(e, `b`));
    return (n.protocol === `http:` || n.protocol === `https:`) && t(n) === t(r);
  } catch {
    return !1;
  }
}
function S(e) {
  if (e.browserSearchEngine !== `custom`) return y[e.browserSearchEngine];
  let t = e.browserCustomSearchUrl.trim();
  return x(t) ? t : y.duckduckgo;
}
function C(e, t = y.duckduckgo) {
  let n = e.trim();
  if (_.test(n) || n.length === 0) return w(n);
  if (!/\s/.test(n)) {
    let t = m(n);
    if (t !== void 0 && (v.has(t) || !g.test(n))) {
      if (t !== `http:` && t !== `https:`)
        throw new f({ inputLength: e.length, reason: `unsupported-protocol`, protocol: t });
      return w(n);
    }
    let r = n.split(/[/?#]/, 1)[0] ?? ``,
      i = r.replace(/^[^@]*@/, ``).replace(/:\d+$/, ``);
    if (i.length < r.replace(/^[^@]*@/, ``).length || h.test(i) || /^[^.]+(?:\.[^.]+)+\.?$/.test(i))
      try {
        return w(n);
      } catch {}
  }
  return b(t, n);
}
function w(e) {
  let t = e.trim();
  if (t.length === 0) throw new f({ inputLength: e.length, reason: `empty` });
  let n = m(t);
  if (n !== void 0 && v.has(n))
    throw new f({ inputLength: e.length, reason: `unsupported-protocol`, protocol: n });
  let r = u.test(t),
    i = _.test(t),
    a = i ? t : `${r ? `http` : `https`}://${t}`,
    s;
  try {
    s = new URL(a);
  } catch (t) {
    throw new f({ inputLength: e.length, reason: `parse`, protocol: m(a), cause: t });
  }
  if (s.protocol !== `http:` && s.protocol !== `https:`)
    throw new f({ inputLength: e.length, reason: `unsupported-protocol`, protocol: s.protocol });
  return !i && !r && o(s.hostname) ? new URL(`http://${t}`).href : s.href;
}
export { c as a, w as i, p as n, C as o, x as r, S as s, d as t };
