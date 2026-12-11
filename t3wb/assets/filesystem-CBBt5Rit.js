import { Gb as e, og as t, uf as n, ux as r } from "./utils-1Y4QGQo8.js";
import { a as i, c as a, n as o, o as s, s as c, u as l } from "./projects-DaLiVUd5.js";
function u(e, t) {
  let n = e.trim();
  return n
    ? t?.trimLeadingPattern
      ? n.replace(t.trimLeadingPattern, ``).toLowerCase()
      : n.toLowerCase()
    : ``;
}
function d(e, t, n) {
  if (!t) return 0;
  let r = 0,
    i = -1,
    a = -1,
    o = 0;
  for (let s = 0; s < e.length; s += 1)
    if (
      e[s] === t[r] &&
      (i === -1 && (i = s), a !== -1 && (o += s - a - 1), (a = s), (r += 1), r === t.length)
    ) {
      let r = s - i + 1 - t.length;
      if (n?.ignorePosition) return o * 3 + r;
      let a = Math.min(64, e.length - t.length);
      return i * 2 + o * 3 + r + a;
    }
  return null;
}
function f(e, t) {
  return Math.min(64, Math.max(0, e.length - t.length));
}
function p(e, t, n) {
  let r = null;
  for (let i of n) {
    let n = e.indexOf(`${i}${t}`);
    if (n === -1) continue;
    let a = n + i.length;
    (r === null || a < r) && (r = a);
  }
  return r;
}
function m(e) {
  let { value: t, query: n } = e,
    r = e.ignorePosition === !0,
    i = r ? 0 : f(t, n);
  if (!t || !n) return null;
  if (t === n) return e.exactBase;
  if (e.prefixBase !== void 0 && t.startsWith(n)) return e.prefixBase + i;
  if (e.boundaryBase !== void 0) {
    let a = p(t, n, e.boundaryMarkers ?? [` `, `-`, `_`, `/`]);
    if (a !== null) return e.boundaryBase + (r ? 0 : a * 2) + i;
  }
  if (e.includesBase !== void 0) {
    let a = t.indexOf(n);
    if (a !== -1) return e.includesBase + (r ? 0 : a * 2) + i;
  }
  if (e.fuzzyBase !== void 0) {
    let i = d(t, n, { ignorePosition: r });
    if (i !== null) return e.fuzzyBase + i;
  }
  return null;
}
function h(e, t) {
  let n = e.score - t.score;
  return n === 0 ? e.tieBreaker.localeCompare(t.tieBreaker) : n;
}
function g(e, t) {
  let n = 0,
    r = e.length;
  for (; n < r;) {
    let i = n + Math.floor((r - n) / 2),
      a = e[i];
    if (!a) break;
    h(t, a) < 0 ? (r = i) : (n = i + 1);
  }
  return n;
}
function _(e, t, n) {
  if (n <= 0) return;
  let r = g(e, t);
  e.length < n ? e.splice(r, 0, t) : r >= n || (e.splice(r, 0, t), e.pop());
}
var v = 5e3;
function y(t) {
  if (t.sessionError !== null) return { canReadFiles: !1, isPending: !1, error: t.sessionError };
  if (t.session === null) {
    let e =
      !t.isCatalogReady ||
      t.connection?.phase === `connected` ||
      t.connection?.phase === `connecting` ||
      t.connection?.phase === `reconnecting`;
    return {
      canReadFiles: !1,
      isPending: e,
      error: e ? null : (t.connection?.error ?? `This environment is not connected.`),
    };
  }
  return { canReadFiles: r(t.session, e), isPending: !1, error: null };
}
function b(e, t = ``, n = !0) {
  let r = n && l(e, t),
    u = r ? i(e) : ``;
  return {
    isBrowsing: r,
    directoryPath: u,
    filterQuery: r && !a(e) ? s(e) : ``,
    parentPath: r ? c(u) : null,
    canBrowseUp: r && o(u),
  };
}
function x(e, t) {
  let n = t.normalize(`NFC`),
    r = t.toLowerCase(),
    i = n.toLowerCase(),
    a = t.startsWith(`.`),
    o = e.filter((e) => a || !e.name.startsWith(`.`)),
    s =
      r.length === 0
        ? o
        : o
            .map((e) => {
              let t = {
                  query: i,
                  exactBase: 0,
                  prefixBase: 1e3,
                  boundaryBase: 2e3,
                  includesBase: 3e3,
                  fuzzyBase: 4e3,
                  boundaryMarkers: [` `, `-`, `_`, `.`],
                },
                n = m({ ...t, value: e.name.toLowerCase(), query: r }),
                a = m({ ...t, value: e.name.normalize(`NFC`).toLowerCase() });
              return { entry: e, score: n === null ? a : a === null ? n : Math.min(n, a) };
            })
            .filter((e) => e.score !== null)
            .sort((e, t) => e.score - t.score)
            .map((e) => e.entry),
    c = s.filter((e) => e.name.normalize(`NFC`) === n);
  return {
    visibleEntries: s,
    exactEntry:
      t.length > 0 ? (s.find((e) => e.name === t) ?? (c.length === 1 ? c[0] : null)) : null,
  };
}
function S(e, t) {
  let [n, ...r] = e;
  if (n === void 0) return null;
  if (r.length === 0) return { name: n.name, isComplete: !0 };
  let i = Array.from(n.name);
  for (let e of r) {
    let t = Array.from(e.name),
      n = 0;
    for (; n < i.length && i[n]?.toLowerCase() === t[n]?.toLowerCase();) n += 1;
    i = i.slice(0, n);
  }
  let a = i.join(``),
    o = a.toLowerCase();
  return o.length > t.toLowerCase().length && e.every((e) => e.name.toLowerCase().startsWith(o))
    ? { name: a, isComplete: !1 }
    : null;
}
function C() {
  let e = 0;
  return {
    invalidate: () => {
      e += 1;
    },
    run: async (t, n) => {
      let r = ++e;
      return (await t(), r === e && (n(), !0));
    },
  };
}
function w(e) {
  return e === `connected`;
}
function T(e) {
  return {
    getMetadata: n(e, {
      label: `environment-data:filesystem:get-metadata`,
      tag: t.filesystemGetMetadata,
    }),
    browse: n(e, {
      label: `environment-data:filesystem:browse`,
      tag: t.filesystemBrowse,
      idleTtlMs: v,
      staleTimeMs: 0,
    }),
  };
}
export { b as a, _ as c, x as i, u as l, C as n, S as o, T as r, y as s, w as t, m as u };
