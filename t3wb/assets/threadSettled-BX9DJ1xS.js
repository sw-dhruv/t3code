import { E_ as e, cw as t, nw as n, ow as r } from "./utils-1Y4QGQo8.js";
var i = 12e4;
function a(e, t) {
  if (
    e.runtime?.status === `preparing` ||
    e.runtime?.status === `queued` ||
    e.runtime?.status === `starting`
  )
    return !0;
  if (e.latestUserMessageAt == null || e.session?.status === `error`) return !1;
  let n = Date.parse(e.latestUserMessageAt);
  if (Number.isNaN(n)) return !1;
  let r = Date.parse(t.now);
  if (Number.isNaN(r) || Math.abs(r - n) > 12e4) return !1;
  let i = e.latestRun ?? e.latestTurn ?? null;
  return (
    i === null ||
    [i.requestedAt, i.startedAt, i.completedAt].every((e) => e == null || Date.parse(e) < n)
  );
}
function o(e) {
  let t = e.source?.pendingRuntimeRequest;
  return e.pendingUserInputAt ?? (t?.kind === `user_input` ? n(t.createdAt) : null);
}
function s(e) {
  let t = e.source?.pendingRuntimeRequest;
  if (e.hasPendingApprovals || (t != null && t.kind !== `user_input`)) return !0;
  let n = o(e);
  if (
    ((e.hasPendingUserInput || t?.kind === `user_input`) &&
      (e.snoozedAt == null || n == null || !(Date.parse(n) <= Date.parse(e.snoozedAt)))) ||
    e.pendingSubagentRequest != null ||
    (e.pendingGuestMessageCount ?? 0) > 0
  )
    return !0;
  let r = c(e);
  return (
    r !== void 0 && (e.snoozedAt == null || (r != null && Date.parse(r) > Date.parse(e.snoozedAt)))
  );
}
function c(e) {
  let t = e.runtime ?? e.session ?? null;
  if (t?.status !== `error` && t?.status !== `failed`) return;
  let n = e.latestRun ?? e.latestTurn ?? null;
  return n?.status === `failed` ? (n.completedAt ?? null) : (t.updatedAt ?? null);
}
function l(e, t) {
  if (e.hasPendingApprovals) return !1;
  let n = e.source?.pendingRuntimeRequest;
  return !(
    (n != null && n.kind !== `user_input`) ||
    e.pendingSubagentRequest != null ||
    (e.pendingGuestMessageCount ?? 0) > 0 ||
    a(e, t)
  );
}
function u(e, t) {
  if (e.snoozedUntil == null) return !1;
  let n = Date.parse(e.snoozedUntil);
  return Number.isNaN(n) || n <= Date.parse(t.now) ? !1 : !s(e);
}
function d(e, t) {
  if (e.snoozedUntil == null) return null;
  let n = Date.parse(e.snoozedUntil);
  if (Number.isNaN(n)) return null;
  if (s(e)) {
    let t = c(e),
      n = o(e),
      r = t != null && (e.snoozedAt == null || Date.parse(t) > Date.parse(e.snoozedAt)),
      i = n != null && e.snoozedAt != null && Date.parse(n) > Date.parse(e.snoozedAt);
    return r && (!i || Date.parse(t) >= Date.parse(n))
      ? t
      : i
        ? n
        : ((e.runtime ?? e.session ?? null)?.updatedAt ?? e.snoozedAt ?? null);
  }
  return n <= Date.parse(t.now) ? e.snoozedUntil : null;
}
var f = 36e5,
  p = { sunday: 0, monday: 1, tuesday: 2, wednesday: 3, thursday: 4, friday: 5, saturday: 6 };
function m(e) {
  return e.toLocaleTimeString(void 0, { hour: `numeric`, minute: `2-digit` });
}
function h(e, n) {
  let i = t(r(e));
  return (i.setDate(i.getDate() + n), i);
}
function g(e, t) {
  return `${e} ${t}${e === 1 ? `` : `s`}`;
}
function _(e) {
  return e % 1440 == 0 ? g(e / 1440, `day`) : e % 60 == 0 ? g(e / 60, `hour`) : g(e, `minute`);
}
function v(e) {
  return e[0].toUpperCase() + e.slice(1);
}
function y(e, t) {
  return e.day === `today` ? 0 : e.day === `tomorrow` ? 1 : (p[e.day] - t.getDay() + 7) % 7 || 7;
}
function b(e, t) {
  if (e.kind === `after`) return `In ${_(e.minutes)}`;
  if (t === 0) {
    let t = Number(e.time.slice(0, 2));
    return t < 12 ? `This morning` : t < 17 ? `This afternoon` : `This evening`;
  }
  return t === 1
    ? `Tomorrow`
    : e.day === `monday`
      ? `Next week`
      : t === 7
        ? `Next ${v(e.day)}`
        : v(e.day);
}
function x(e) {
  return e.kind === `after` ? `after:${e.minutes}` : `at:${e.day}:${e.time}`;
}
function S(e, n, i = m) {
  let a,
    o = 0;
  if (e.kind === `after`) a = t(r(n.getTime() + e.minutes * 6e4));
  else if (
    ((o = y(e, n)),
    (a = h(n, o)),
    a.setHours(Number(e.time.slice(0, 2)), Number(e.time.slice(3)), 0, 0),
    a.getTime() <= n.getTime())
  )
    return null;
  let s = b(e, o),
    c = e.kind === `at` && s !== `Next week`,
    l = i(a);
  return {
    id: x(e),
    label: s,
    whenLabel:
      c || a.toDateString() === n.toDateString()
        ? l
        : `${a.toLocaleDateString(void 0, { weekday: `short` })} ${l}`,
    snoozedUntil: a.toISOString(),
  };
}
function C(t, n = {}) {
  let r = (e) => Math.floor(Date.parse(e.snoozedUntil) / 6e4),
    i = new Set();
  return (n.presets ?? e)
    .flatMap((e) => S(e, t, n.formatTime) ?? [])
    .sort((e, t) => r(e) - r(t))
    .filter((e) => !i.has(r(e)) && (i.add(r(e)), !0));
}
function w(t) {
  let n = t.shown.find((e) => e.id === t.id),
    r = n && Date.parse(n.snoozedUntil) > t.now.getTime() ? n : void 0,
    i = (t.presets ?? e).find((e) => e.kind === `after` && x(e) === t.id);
  return (i && S(i, t.now, t.formatTime)) ?? r;
}
function T(e, t) {
  let n = Date.parse(e),
    r = Date.parse(t.now);
  if (Number.isNaN(n) || Number.isNaN(r) || n <= r) return `now`;
  let i = Math.max(1, Math.floor(n / 6e4) - Math.floor(r / 6e4));
  return i < 60 ? `${i}m` : i < 1440 ? `${Math.ceil(i / 60)}h` : `${Math.ceil(i / 1440)}d`;
}
function E(e, t) {
  let n;
  if (e.mode === `duration`) {
    let r = Number(e.amount);
    if (!Number.isFinite(r) || r <= 0) return null;
    let i = { minutes: 6e4, hours: f, days: 24 * f }[e.unit];
    n = new Date(t.getTime() + r * i);
  } else if (
    !/^\d{4}-\d{2}-\d{2}$/.test(e.date) ||
    !/^\d{2}:\d{2}$/.test(e.time) ||
    ((n = new Date(`${e.date}T${e.time}:00`)), D(n) !== e.date || O(n) !== e.time)
  )
    return null;
  return Number.isFinite(n.getTime()) && n.getTime() > t.getTime() ? n.toISOString() : null;
}
function D(e) {
  return `${String(e.getFullYear()).padStart(4, `0`)}-${String(e.getMonth() + 1).padStart(2, `0`)}-${String(e.getDate()).padStart(2, `0`)}`;
}
function O(e) {
  return `${String(e.getHours()).padStart(2, `0`)}:${String(e.getMinutes()).padStart(2, `0`)}`;
}
function k(e) {
  if (e.wokeAt === null || e.settled) return !1;
  let t = Date.parse(e.wokeAt);
  return (
    !Number.isNaN(t) &&
    [e.lastVisitedAt, e.latestRunCompletedAt]
      .map((e) => (e ? Date.parse(e) : NaN))
      .filter((e) => !Number.isNaN(e))
      .every((e) => e < t)
  );
}
function A(e) {
  let t = e.latestRun;
  if (t?.status !== `failed`) return !1;
  if (!e.lastVisitedAt) return !0;
  let n = Date.parse(t.completedAt ?? t.startedAt ?? t.requestedAt ?? ``),
    r = Date.parse(e.lastVisitedAt);
  return Number.isNaN(n) || Number.isNaN(r) ? !0 : n > r;
}
export {
  A as a,
  O as c,
  S as d,
  C as f,
  d as h,
  a as i,
  w as l,
  T as m,
  l as n,
  k as o,
  x as p,
  u as r,
  D as s,
  i as t,
  E as u,
};
