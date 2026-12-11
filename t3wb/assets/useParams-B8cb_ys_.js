import { i as e, t } from "./rolldown-runtime-COiEfhsA.js";
import { t as n } from "./react-BP46yLMB.js";
var r = t((e) => {
    var t = n();
    function r(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var i = typeof Object.is == `function` ? Object.is : r,
      a = t.useState,
      o = t.useEffect,
      s = t.useLayoutEffect,
      c = t.useDebugValue;
    function l(e, t) {
      var n = t(),
        r = a({ inst: { value: n, getSnapshot: t } }),
        i = r[0].inst,
        l = r[1];
      return (
        s(
          function () {
            ((i.value = n), (i.getSnapshot = t), u(i) && l({ inst: i }));
          },
          [e, n, t],
        ),
        o(
          function () {
            return (
              u(i) && l({ inst: i }),
              e(function () {
                u(i) && l({ inst: i });
              })
            );
          },
          [e],
        ),
        c(n),
        n
      );
    }
    function u(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !i(e, n);
      } catch {
        return !0;
      }
    }
    function d(e, t) {
      return t();
    }
    var f =
      typeof window > `u` || window.document === void 0 || window.document.createElement === void 0
        ? d
        : l;
    e.useSyncExternalStore = t.useSyncExternalStore === void 0 ? f : t.useSyncExternalStore;
  }),
  i = t((e, t) => {
    t.exports = r();
  }),
  a = t((e) => {
    var t = n(),
      r = i();
    function a(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var o = typeof Object.is == `function` ? Object.is : a,
      s = r.useSyncExternalStore,
      c = t.useRef,
      l = t.useEffect,
      u = t.useMemo,
      d = t.useDebugValue;
    e.useSyncExternalStoreWithSelector = function (e, t, n, r, i) {
      var a = c(null);
      if (a.current === null) {
        var f = { hasValue: !1, value: null };
        a.current = f;
      } else f = a.current;
      a = u(
        function () {
          function e(e) {
            if (!a) {
              if (((a = !0), (s = e), (e = r(e)), i !== void 0 && f.hasValue)) {
                var t = f.value;
                if (i(t, e)) return (c = t);
              }
              return (c = e);
            }
            if (((t = c), o(s, e))) return t;
            var n = r(e);
            return i !== void 0 && i(t, n) ? ((s = e), t) : ((s = e), (c = n));
          }
          var a = !1,
            s,
            c,
            l = n === void 0 ? null : n;
          return [
            function () {
              return e(t());
            },
            l === null
              ? void 0
              : function () {
                  return e(l());
                },
          ];
        },
        [t, n, r, i],
      );
      var p = s(e, a[0], a[1]);
      return (
        l(
          function () {
            ((f.hasValue = !0), (f.value = p));
          },
          [p],
        ),
        d(p),
        p
      );
    };
  }),
  o = t((e, t) => {
    t.exports = a();
  });
function s(e) {
  return e[e.length - 1];
}
function c(e) {
  return typeof e == `function`;
}
function l(e, t) {
  return c(e) ? e(t) : e;
}
var u = Object.prototype.hasOwnProperty,
  d = Object.prototype.propertyIsEnumerable;
function f(e) {
  for (let t in e) if (u.call(e, t)) return !0;
  return !1;
}
var p = () => Object.create(null),
  m = (e, t) => h(e, t, p);
function h(e, t, n = () => ({}), r = 0) {
  if (e === t) return e;
  if (r > 500) return t;
  let i = t,
    a = y(e) && y(i);
  if (!a && !(_(e) && _(i))) return i;
  let o = a ? e : g(e);
  if (!o) return i;
  let s = a ? i : g(i);
  if (!s) return i;
  let c = o.length,
    l = s.length,
    d = a ? Array(l) : n(),
    f = 0;
  for (let t = 0; t < l; t++) {
    let o = a ? t : s[t],
      l = e[o],
      p = i[o];
    if (l === p) {
      ((d[o] = l), (a ? t < c : u.call(e, o)) && f++);
      continue;
    }
    if (l === null || p === null || typeof l != `object` || typeof p != `object`) {
      d[o] = p;
      continue;
    }
    let m = h(l, p, n, r + 1);
    ((d[o] = m), m === l && f++);
  }
  return c === l && f === c ? e : d;
}
function g(e) {
  let t = Object.getOwnPropertyNames(e);
  for (let n of t) if (!d.call(e, n)) return !1;
  let n = Object.getOwnPropertySymbols(e);
  if (n.length === 0) return t;
  let r = t;
  for (let t of n) {
    if (!d.call(e, t)) return !1;
    r.push(t);
  }
  return r;
}
function _(e) {
  if (!v(e)) return !1;
  let t = e.constructor;
  if (t === void 0) return !0;
  let n = t.prototype;
  return !(!v(n) || !n.hasOwnProperty(`isPrototypeOf`));
}
function v(e) {
  return Object.prototype.toString.call(e) === `[object Object]`;
}
function y(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function b(e, t, n) {
  if (e === t) return !0;
  if (typeof e != typeof t) return !1;
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length) return !1;
    for (let r = 0, i = e.length; r < i; r++) if (!b(e[r], t[r], n)) return !1;
    return !0;
  }
  if (_(e) && _(t)) {
    let r = n?.ignoreUndefined ?? !0;
    if (n?.partial) {
      for (let i in t) if ((!r || t[i] !== void 0) && !b(e[i], t[i], n)) return !1;
      return !0;
    }
    let i = 0;
    if (!r) i = Object.keys(e).length;
    else for (let t in e) e[t] !== void 0 && i++;
    let a = 0;
    for (let o in t) if ((!r || t[o] !== void 0) && (a++, a > i || !b(e[o], t[o], n))) return !1;
    return i === a;
  }
  return !1;
}
function x(e) {
  let t,
    n,
    r = new Promise((e, r) => {
      ((t = e), (n = r));
    });
  return (
    (r.status = `pending`),
    (r.resolve = (n) => {
      ((r.status = `resolved`), (r.value = n), t(n), e?.(n));
    }),
    (r.reject = (e) => {
      ((r.status = `rejected`), n(e));
    }),
    r
  );
}
function S(e) {
  return typeof e?.message == `string`
    ? e.message.startsWith(`Failed to fetch dynamically imported module`) ||
        e.message.startsWith(`error loading dynamically imported module`) ||
        e.message.startsWith(`Importing a module script failed`)
    : !1;
}
function C(e) {
  return !!(e && typeof e == `object` && typeof e.then == `function`);
}
function w(e) {
  return e.replace(/[\x00-\x1f\x7f]/g, ``);
}
function T(e) {
  let t;
  try {
    t = decodeURI(e);
  } catch {
    t = e.replaceAll(/%[0-9A-F]{2}/gi, (e) => {
      try {
        return decodeURI(e);
      } catch {
        return e;
      }
    });
  }
  return w(t);
}
var E = [`http:`, `https:`, `mailto:`, `tel:`];
function D(e, t) {
  if (!e) return !1;
  try {
    let n = new URL(e);
    return !t.has(n.protocol);
  } catch {
    return !1;
  }
}
function O(e) {
  if (!e || (!/[%\\\x00-\x1f\x7f]/.test(e) && !e.startsWith(`//`)))
    return { path: e, handledProtocolRelativeURL: !1 };
  let t = /%25|%5C/gi,
    n = 0,
    r = ``,
    i;
  for (; (i = t.exec(e)) !== null;) ((r += T(e.slice(n, i.index)) + i[0]), (n = t.lastIndex));
  r += T(n ? e.slice(n) : e);
  let a = !1;
  return (
    r.startsWith(`//`) && ((a = !0), (r = `/` + r.replace(/^\/+/, ``))),
    { path: r, handledProtocolRelativeURL: a }
  );
}
function k(e) {
  return /\s|[^\u0000-\u007F]/.test(e) ? e.replace(/\s|[^\u0000-\u007F]/gu, encodeURIComponent) : e;
}
function A(e, t) {
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function j() {
  throw Error(`Invariant failed`);
}
var M = o(),
  N = e(n(), 1),
  P = N.createContext(null);
function F(e) {
  return N.useContext(P);
}
var I = N.createContext(void 0),
  L = N.createContext(void 0);
function R(e, t) {
  return e === t;
}
function z(e, t, n = R) {
  let r = (0, N.useCallback)(
      (t) => {
        if (!e) return () => {};
        let { unsubscribe: n } = e.subscribe(t);
        return n;
      },
      [e],
    ),
    i = (0, N.useCallback)(() => e?.get(), [e]);
  return (0, M.useSyncExternalStoreWithSelector)(r, i, i, t, n);
}
var B = { get: () => void 0, subscribe: () => ({ unsubscribe: () => {} }) };
function V(e) {
  let t = F(),
    n = N.useContext(e.from ? L : I),
    r = e.from ?? n,
    i = r ? (e.from ? t.stores.getRouteMatchStore(r) : t.stores.matchStores.get(r)) : void 0,
    a = N.useRef(void 0);
  return z(i ?? B, (n) => {
    if (((e.shouldThrow ?? !0) && !n && j(), n === void 0)) return;
    let r = e.select ? e.select(n) : n;
    if (e.structuralSharing ?? t.options.defaultStructuralSharing) {
      let e = h(a.current, r);
      return ((a.current = e), e);
    }
    return r;
  });
}
function H(e) {
  return V({
    from: e.from,
    shouldThrow: e.shouldThrow,
    structuralSharing: e.structuralSharing,
    strict: e.strict,
    select: (t) => {
      let n = e.strict === !1 ? t.params : t._strictParams;
      return e.select ? e.select(n) : n;
    },
  });
}
export {
  i as C,
  o as S,
  S as _,
  F as a,
  m as b,
  E as c,
  O as d,
  b as f,
  D as g,
  f as h,
  I as i,
  A as l,
  l as m,
  V as n,
  P as o,
  k as p,
  z as r,
  j as s,
  H as t,
  x as u,
  C as v,
  h as x,
  s as y,
};
