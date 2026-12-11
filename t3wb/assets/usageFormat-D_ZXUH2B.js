import { kv as e } from "./utils-1Y4QGQo8.js";
var t = new Intl.NumberFormat(`en-US`, {
    style: `currency`,
    currency: `USD`,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }),
  n = new Intl.NumberFormat(`en-US`);
function r(e) {
  return `${e} malformed or inconsistent usage record(s) were skipped; usage may be incomplete.`;
}
function i(e) {
  let t = new Set(),
    n = new Map();
  for (let i of e) {
    if (
      i.status !== `partial` &&
      i.status !== `failed` &&
      i.fingerprint.provider !== `cursor` &&
      !(i.status === `missing` && i.malformedRecords > 0)
    )
      continue;
    let e = i.message;
    if (i.malformedRecords > 0) {
      let { hostId: t, provider: a, resolvedHomePath: o, volumeId: s } = i.fingerprint,
        c = JSON.stringify([t, a, o, s]);
      n.set(c, Math.max(n.get(c) ?? 0, i.malformedRecords));
      let l = r(i.malformedRecords);
      e?.endsWith(l) && (e = e.slice(0, -l.length).trim());
    }
    e && t.add(e);
  }
  let i = [...n.values()].reduce((e, t) => e + t, 0);
  return (i > 0 && t.add(r(i)), [...t]);
}
function a(e) {
  return t.format(e);
}
function o(e) {
  return n.format(Math.round(e));
}
var s = [`K`, `M`, `B`, `T`];
function c(e) {
  if (Math.abs(Math.round(e)) < 1e3) return n.format(Math.round(e));
  let t = e / 1e3,
    r = 0;
  for (; Math.abs(Number(l(t))) >= 1e3 && r < s.length - 1;) ((t /= 1e3), (r += 1));
  return `${l(t)}${s[r]}`;
}
function l(e) {
  let t = Math.abs(e),
    n = t >= 100 ? 0 : t >= 10 ? 1 : 2;
  return e.toFixed(n).replace(/\.0+$/, ``);
}
function u(e, t = 1) {
  let n = e * 100,
    r = 10 ** -t;
  return n > 0 && n < r ? `<${r.toFixed(t)}%` : `${n.toFixed(t)}%`;
}
function d(e, t) {
  return t.direction === `serverBehind`
    ? `${e} runs an older server version and is excluded from totals.`
    : `This client is older than the server on ${e}; its usage is excluded from totals.`;
}
function f(e) {
  let [t, n, r] = e.split(`-`).map((e) => Number(e));
  return t === void 0 || n === void 0 || r === void 0
    ? e
    : `${[`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`][n - 1] ?? ``} ${r}`;
}
function p(e, t) {
  let n = [],
    r = Date.parse(`${e}T00:00:00Z`),
    i = Date.parse(`${t}T00:00:00Z`);
  if (Number.isNaN(r) || Number.isNaN(i) || i < r) return n;
  for (let e = r; e <= i; e += 864e5) n.push(new Date(e).toISOString().slice(0, 10));
  return n;
}
var m = 36e5,
  h = new Map();
function g(e, t) {
  if (t.timeZone === void 0) return new Intl.DateTimeFormat(e, t);
  let n = JSON.stringify([e, t]),
    r = h.get(n);
  return (
    r === void 0 && ((r = new Intl.DateTimeFormat(e, t)), h.size >= 16 && h.clear(), h.set(n, r)), r
  );
}
function _(e, t) {
  let n = [],
    r = Date.parse(e),
    i = Date.parse(t);
  if (Number.isNaN(r) || Number.isNaN(i) || i <= r) return n;
  for (let e = r; e < i; e += m) n.push(new Date(e).toISOString());
  return n;
}
function v(e) {
  return e ? { hour: `numeric` } : { hour: `2-digit`, hourCycle: `h23` };
}
function y(e, t, n) {
  return n
    ? e.format(t)
    : e
        .formatToParts(t)
        .map((e) => (e.type === `hour` ? `${e.value}:00` : e.value))
        .join(``);
}
function b(e, t, n = !0) {
  let r = new Date(e);
  if (Number.isNaN(r.getTime())) return e;
  let i = t === void 0 ? {} : { timeZone: t },
    a = g(`en-US`, { ...i, ...v(n) }),
    o = g(`en-CA`, {
      ...i,
      year: `numeric`,
      month: `2-digit`,
      day: `2-digit`,
      hour: `2-digit`,
      hourCycle: `h23`,
    }),
    s = o.format(r);
  return [-36e5, m].some((e) => o.format(new Date(r.getTime() + e)) === s)
    ? y(g(`en-US`, { ...i, ...v(n), timeZoneName: `short` }), r, n)
    : y(a, r, n);
}
function x(e, t, n = !0) {
  let r = new Date(e);
  return Number.isNaN(r.getTime())
    ? e
    : y(
        g(`en-US`, {
          ...(t === void 0 ? {} : { timeZone: t }),
          month: `short`,
          day: `numeric`,
          ...v(n),
        }),
        r,
        n,
      );
}
function S(e, t, n, r = !0) {
  let i = new Date(e),
    a = new Date(t);
  if (Number.isNaN(i.getTime()) || Number.isNaN(a.getTime())) return x(e, n, r);
  let o = g(`en-CA`, {
      ...(n === void 0 ? {} : { timeZone: n }),
      year: `numeric`,
      month: `2-digit`,
      day: `2-digit`,
    }),
    s = Date.parse(`${o.format(i)}T00:00:00Z`),
    c = Date.parse(`${o.format(a)}T00:00:00Z`),
    l = Math.round((c - s) / (24 * m)),
    u = b(e, n, r);
  return l === 0 ? `${u} today` : l === 1 ? `${u} yesterday` : x(e, n, r);
}
function C(t, n = new Date(), r = `day`) {
  let i = Intl.DateTimeFormat().resolvedOptions().timeZone || `UTC`,
    a;
  try {
    a = new Intl.DateTimeFormat(`en-CA`, {
      timeZone: i,
      year: `numeric`,
      month: `2-digit`,
      day: `2-digit`,
    });
  } catch {
    ((i = `UTC`),
      (a = new Intl.DateTimeFormat(`en-CA`, {
        timeZone: `UTC`,
        year: `numeric`,
        month: `2-digit`,
        day: `2-digit`,
      })));
  }
  let o = a.format(n);
  if (r === `hour`) {
    let t = Math.floor(n.getTime() / 6e4) * 6e4,
      o = t - 24 * m,
      s = new Date(o),
      c = new Date(t);
    return {
      sinceDay: e.make(a.format(s)),
      untilDay: e.make(a.format(c)),
      timeZone: i,
      resolution: r,
      sinceTime: s.toISOString(),
      untilTime: c.toISOString(),
    };
  }
  let [s = 0, c = 1, l = 1] = o.split(`-`).map((e) => Number.parseInt(e, 10)),
    u = new Date(Date.UTC(s, c - 1, l - (t - 1)));
  return {
    sinceDay: e.make(u.toISOString().slice(0, 10)),
    untilDay: e.make(o),
    timeZone: i,
    resolution: r,
  };
}
export {
  f as a,
  S as c,
  a as d,
  C as f,
  x as i,
  c as l,
  _ as n,
  b as o,
  i as p,
  o as r,
  u as s,
  p as t,
  d as u,
};
