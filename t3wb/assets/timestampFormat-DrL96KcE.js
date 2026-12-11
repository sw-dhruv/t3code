function e(e, t) {
  let n = { hour: `numeric`, minute: `2-digit`, ...(t ? { second: `2-digit` } : {}) };
  return e === `locale` ? n : { ...n, hour12: e === `12-hour` };
}
function t(e) {
  let t = e?.trim();
  if (t)
    try {
      return (Intl.DateTimeFormat.supportedLocalesOf([t]), t);
    } catch {
      return;
    }
}
function n() {
  return typeof window > `u` ? null : (window.desktopBridge?.getSystemLocale() ?? null);
}
var r = t(n()),
  i = [0, 1, 2, 3, 4, 5, 6];
function a(e) {
  try {
    let t = new Intl.Locale(e ?? Intl.DateTimeFormat().resolvedOptions().locale),
      n = t.getWeekInfo?.().firstDay ?? t.weekInfo?.firstDay;
    return n === void 0 ? void 0 : i[n % 7];
  } catch {
    return;
  }
}
var o = a(r),
  s = new Map();
function c(t, n, i) {
  let a = `${t}:${n ? `seconds` : `minutes`}:${i ?? ``}`,
    o = s.get(a);
  if (o) return o;
  let c = new Intl.DateTimeFormat(r, { ...e(t, n), ...(i ? { timeZone: i } : {}) });
  return (s.set(a, c), c);
}
function l(e) {
  return c(e, !1).resolvedOptions().hour12 ?? !1;
}
function u(e) {
  let t = new Date(e);
  return Number.isNaN(t.getTime()) ? null : t;
}
var d = new Intl.DateTimeFormat(`en-US`, { month: `long` });
function f(e) {
  let t = e % 100;
  if (t >= 11 && t <= 13) return `th`;
  switch (e % 10) {
    case 1:
      return `st`;
    case 2:
      return `nd`;
    case 3:
      return `rd`;
    default:
      return `th`;
  }
}
function p(e, t) {
  let n = u(e);
  if (!n) return ``;
  let r = h(e, t),
    i = n.getDate(),
    a = d.format(n),
    o = n.getFullYear();
  return `${r}, ${i}${f(i)} ${a} ${o}`;
}
function m(e, t) {
  return new Date(e).toLocaleString(void 0, t === `locale` ? void 0 : { hour12: t === `12-hour` });
}
function h(e, t) {
  let n = u(e);
  return n ? c(t, !1).format(n) : ``;
}
var g = { month: `numeric`, day: `numeric` },
  _ = { ...g, year: `numeric` },
  v = new Intl.DateTimeFormat(r, g),
  y = new Intl.DateTimeFormat(r, _);
function b(e, t) {
  if (!t) {
    let t = e.getFullYear();
    return { year: t, index: Date.UTC(t, e.getMonth(), e.getDate()) / 864e5 };
  }
  let n = new Intl.DateTimeFormat(`en-US`, {
      timeZone: t,
      year: `numeric`,
      month: `numeric`,
      day: `numeric`,
    }).formatToParts(e),
    r = (e) => Number(n.find((t) => t.type === e)?.value),
    i = r(`year`);
  return { year: i, index: Date.UTC(i, r(`month`) - 1, r(`day`)) / 864e5 };
}
function x(e, t, n) {
  return n
    ? new Intl.DateTimeFormat(r, { ...(t ? g : _), timeZone: n }).format(e)
    : (t ? v : y).format(e);
}
function S(e, t, n = Date.now(), r) {
  let i = u(e);
  if (!i) return ``;
  let a = c(t, !1, r).format(i),
    o = b(new Date(n), r),
    s = b(i, r),
    l = o.index - s.index;
  return l <= 0 ? a : l === 1 ? `yesterday at ${a}` : `${x(i, s.year === o.year, r)} ${a}`;
}
function C(e, t, n = Date.now(), r) {
  let i = u(e);
  if (!i) return ``;
  let a = c(t, !1, r).format(i),
    o = b(new Date(n), r),
    s = b(i, r),
    l = s.index - o.index;
  return l < 0
    ? S(e, t, n, r)
    : l === 0
      ? a
      : l === 1
        ? `tomorrow at ${a}`
        : `${x(i, s.year === o.year, r)} ${a}`;
}
var w = 6e4,
  T = 36e5,
  E = 864e5;
function D(e) {
  return e < T ? w : e < E ? T : E;
}
function O(e, t = Date.now()) {
  let n = u(e);
  if (!n) return null;
  let r = Math.max(0, t - n.getTime()),
    i = D(r);
  return Math.floor(r / i) * i;
}
function k(e, t = Date.now()) {
  let n = u(e);
  if (!n) return null;
  let r = Math.max(0, t - n.getTime()),
    i = D(r),
    a = n.getTime() + (Math.floor(r / i) + 1) * i;
  return Math.min(a - t, E);
}
function A(e) {
  let t = Math.floor(e / 1e3);
  if (t < 60) return { value: `just now`, suffix: null };
  let n = Math.floor(t / 60);
  if (n < 60) return { value: `${n}m`, suffix: `ago` };
  let r = Math.floor(n / 60);
  return r < 24
    ? { value: `${r}h`, suffix: `ago` }
    : { value: `${Math.floor(r / 24)}d`, suffix: `ago` };
}
function j(e, t = Date.now()) {
  let n = O(e, t);
  return n === null ? null : A(n);
}
function M(e, t = Date.now()) {
  let n = j(e, t);
  return n ? (n.suffix ? `${n.value} ${n.suffix}` : n.value) : ``;
}
function N(e, t = Date.now()) {
  let n = u(e);
  if (!n) return ``;
  let r = t - n.getTime();
  if (r <= 0) return `just now`;
  let i = Math.floor(r / 1e3);
  if (i < 5) return `just now`;
  if (i < 60) return `${i}s`;
  let a = Math.floor(i / 60);
  if (a < 60) return `${a}m`;
  let o = Math.floor(a / 60);
  return o < 24 ? `${o}h` : `${Math.floor(o / 24)}d`;
}
function P(e, t = Date.now()) {
  let n = u(e);
  if (!n) return ``;
  let r = n.getTime() - t;
  if (r <= 0) return `Expired`;
  let i = Math.floor(r / 1e3);
  if (i < 5) return `Expires in a moment`;
  if (i < 60) return `Expires in ${i}s`;
  if (i < 3600) {
    let e = Math.floor(i / 60),
      t = i % 60;
    return t === 0 ? `Expires in ${e}m` : `Expires in ${e}m ${t}s`;
  }
  if (i < 86400) {
    let e = Math.floor(i / 3600),
      t = i % 3600,
      n = Math.floor(t / 60),
      r = t % 60,
      a = [`${e}h`];
    return (n > 0 && a.push(`${n}m`), r > 0 && a.push(`${r}s`), `Expires in ${a.join(` `)}`);
  }
  let a = Math.floor(i / 86400),
    o = i % 86400;
  if (o === 0) return `Expires in ${a}d`;
  let s = Math.floor(o / 3600),
    c = o % 3600,
    l = Math.floor(c / 60),
    d = c % 60,
    f = [];
  return (
    s > 0 && f.push(`${s}h`),
    l > 0 && f.push(`${l}m`),
    d > 0 && f.push(`${d}s`),
    f.length > 0 ? `Expires in ${a}d ${f.join(` `)}` : `Expires in ${a}d`
  );
}
export {
  m as a,
  M as c,
  k as d,
  u as f,
  o as h,
  P as i,
  h as l,
  l as m,
  S as n,
  A as o,
  O as p,
  N as r,
  j as s,
  p as t,
  C as u,
};
