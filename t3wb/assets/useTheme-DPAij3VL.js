import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { n as t, o as n, r } from "./documentRoot-C5TBBqEL.js";
import { t as i } from "./react-BP46yLMB.js";
import { n as a } from "./jsx-runtime-BQExFN_X.js";
import {
  LC as o,
  Lm as s,
  Rm as c,
  SO as l,
  Tg as ee,
  WC as te,
  _C as ne,
  dC as re,
  fp as u,
  sC as d,
  yC as f,
} from "./utils-1Y4QGQo8.js";
import {
  F as p,
  I as ie,
  P as m,
  T as ae,
  V as h,
  b as g,
  c as oe,
  i as _,
  k as se,
  l as ce,
  n as v,
  o as le,
  r as ue,
  w as de,
  x as y,
} from "./themePalette-9POlM2pJ.js";
var fe = a(),
  b = o(ee);
function pe(e) {
  return b(e) && e.bootstrapThreadDisposition === `deleted`;
}
function me(e) {
  return b(e) && e.bootstrapThreadDisposition === `not-created`;
}
var he = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`),
  ge = [
    /\bSocketCloseError\b/i,
    /\bSocketOpenError\b/i,
    /\bSocket is not connected\b/i,
    /Unable to connect to the T3 server WebSocket\./i,
    RegExp(
      `\\b(?:is not connected|disconnected|stopped responding|could not establish a WebSocket connection)\\.(?: ${he(s)})?$`,
      `i`,
    ),
    RegExp(`\\bstopped responding for \\d+s\\. ${he(c)}$`, `i`),
    /\bClientProtocolError\b/i,
    /\bRpcClientError\b/i,
    /\bping timeout\b/i,
  ];
function _e(e) {
  if (typeof e != `string`) return !1;
  let t = e.trim();
  return t.length !== 0 && ge.some((e) => e.test(t));
}
function ve(e) {
  return _e(e) ? null : (e ?? null);
}
var x = e(i(), 1),
  S = `t3code:theme`,
  ye = `(prefers-color-scheme: dark)`,
  C = {
    theme: `system`,
    resolvedTheme: `light`,
    systemDark: !1,
    followSystem: !0,
    appearanceMode: `system`,
    themeHalves: null,
  };
function be() {
  return w();
}
function xe() {
  return typeof window > `u` ? {} : T();
}
function w() {
  if (typeof window > `u`) return null;
  try {
    return se(window.localStorage.getItem(_));
  } catch {
    return null;
  }
}
function T() {
  try {
    let e = JSON.parse(window.localStorage.getItem(`t3code:theme-halves:v1`) ?? `null`);
    if (typeof e != `object` || !e) return {};
    let t = {};
    for (let n of [`light`, `dark`]) {
      let r = e[n];
      typeof r == `string` && (t[n] = r);
    }
    return t;
  } catch {
    return {};
  }
}
function E(e) {
  return `${e?.light ?? ``}|${e?.dark ?? ``}`;
}
var D = `theme-color`,
  Se = `meta[name="${D}"][data-dynamic-theme-color="true"]`,
  O = class extends f()(`ThemeStorageError`, {
    operation: re([`read`, `write`]),
    storageKey: ne,
    theme: te(le),
    cause: d(),
  }) {
    get message() {
      return `Failed to ${this.operation} theme preference for ${this.storageKey}.`;
    }
  },
  k = o(O),
  A = class extends f()(`DesktopThemeSyncError`, { theme: le, cause: d() }) {
    get message() {
      return `Failed to sync the ${this.theme} theme to the desktop shell.`;
    }
  },
  Ce = o(A),
  j = [],
  M = null,
  N = !0,
  P = null,
  F = null,
  I = null;
function L() {
  N = !0;
  for (let e of j) e();
}
function R() {
  return (
    typeof window < `u` && typeof window.matchMedia == `function` && window.matchMedia(ye).matches
  );
}
function we(e) {
  if (typeof window > `u`) return e === `system`;
  try {
    let e = window.localStorage.getItem(ue);
    if (e === `true`) return !0;
    if (e === `false`) return !1;
  } catch {}
  return e === `system`;
}
function Te(e) {
  return e === `light` || e === `dark` || e === `system`;
}
function z(e) {
  if (typeof window < `u`)
    try {
      let e = window.localStorage.getItem(v);
      if (Te(e)) return e;
    } catch {}
  return we(e) ? `system` : (g(e) ?? `light`);
}
function B(e) {
  if (typeof window < `u`)
    try {
      window.localStorage.setItem(v, e);
    } catch (e) {
      throw new O({ operation: `write`, storageKey: v, cause: e });
    }
}
function V() {
  if (typeof window > `u`) return C.theme;
  let e;
  try {
    e = window.localStorage.getItem(S);
  } catch (e) {
    throw new O({ operation: `read`, storageKey: S, cause: e });
  }
  return e !== null && ae(e) ? ce(e) : C.theme;
}
function Ee(e) {
  if (typeof window < `u`)
    try {
      (window.localStorage.setItem(S, e), (I = null));
    } catch (t) {
      throw new O({ operation: `write`, storageKey: S, theme: e, cause: t });
    }
}
function H() {
  if (I !== null) return C.theme;
  try {
    return V();
  } catch (e) {
    let t = k(e) ? e : new O({ operation: `read`, storageKey: S, cause: e });
    return (
      (I = t),
      console.error(t.message, { operation: t.operation, storageKey: t.storageKey, ...u(t) }),
      C.theme
    );
  }
}
function De() {
  let e = document.querySelector(Se);
  return (
    e ||
    ((e = document.createElement(`meta`)),
    (e.name = D),
    e.setAttribute(`data-dynamic-theme-color`, `true`),
    document.head.append(e),
    e)
  );
}
function U(e) {
  let t = e?.trim().toLowerCase();
  return !t || t === `transparent` || t === `rgba(0, 0, 0, 0)` || t === `rgba(0 0 0 / 0)`
    ? null
    : (e?.trim() ?? null);
}
function Oe() {
  return (
    document.querySelector(`main[data-slot='sidebar-inset']`) ??
    document.querySelector(`[data-slot='sidebar-inner']`) ??
    r()
  );
}
function W() {
  if (typeof document > `u` || typeof getComputedStyle > `u`) return;
  let e = getComputedStyle(t()),
    n = t().dataset.themeId ? U(e.getPropertyValue(`--app-chrome-background`)) : null,
    i = U(getComputedStyle(Oe()).backgroundColor),
    a = U(getComputedStyle(r()).backgroundColor),
    o = n ?? i ?? a;
  if (!o) return;
  ((t().style.backgroundColor = o), (r().style.backgroundColor = o));
  let s = document.querySelectorAll(`meta[name="${D}"]`);
  if (s.length === 0) De().setAttribute(`content`, o);
  else for (let e of s) e.setAttribute(`content`, o);
}
function G(e, { suppressTransitions: r = !1, preservePreview: i = !0 } = {}) {
  if (typeof document > `u` || typeof window > `u` || (i && t().dataset?.themeId === `__preview`))
    return;
  let a = z(e),
    o = a === `system`,
    s = o ? R() : !1,
    c = w();
  if (
    F?.theme === e &&
    F.systemDark === s &&
    F.followSystem === o &&
    F.appearanceMode === a &&
    E(F.themeHalves) === E(c)
  ) {
    K(e, o, a);
    return;
  }
  r && t().classList.add(n(`no-transitions`));
  let l = p(e, s, o, a, c);
  (oe(ie(e, c, l), l),
    t().classList.toggle(n(`dark`), l === `dark`),
    (F = { theme: e, systemDark: s, followSystem: o, appearanceMode: a, themeHalves: c }),
    W(),
    K(e, o, a),
    r &&
      (t().offsetHeight,
      requestAnimationFrame(() => {
        t().classList.remove(n(`no-transitions`));
      })));
}
async function ke(e, t, n, r, i = w()) {
  try {
    await e.setTheme(m(t, n, r, i));
  } catch (e) {
    throw new A({ theme: t, cause: e });
  }
}
function K(e, t, n) {
  if (typeof window > `u`) return;
  let r = window.desktopBridge,
    i = w(),
    a = m(e, t, n, i);
  r &&
    typeof r.setTheme == `function` &&
    P !== a &&
    ((P = a),
    ke(r, e, t, n, i).catch((t) => {
      let n = Ce(t) ? t : new A({ theme: e, cause: t });
      (console.error(n.message, { theme: n.theme, ...u(n) }), P === a && (P = null));
    }));
}
typeof document < `u` && typeof window < `u` && G(H());
function q() {
  if (typeof window > `u`) return C;
  if (!N && M) return M;
  N = !1;
  let e = H(),
    t = z(e),
    n = t === `system`,
    r = n ? R() : !1,
    i = w(),
    a = p(e, r, n, t, i);
  return (
    (M &&
      M.theme === e &&
      M.resolvedTheme === a &&
      M.systemDark === r &&
      M.followSystem === n &&
      M.appearanceMode === t &&
      E(M.themeHalves) === E(i)) ||
      (M = {
        theme: e,
        resolvedTheme: a,
        systemDark: r,
        followSystem: n,
        appearanceMode: t,
        themeHalves: i,
      }),
    M
  );
}
function J() {
  return C;
}
function Y() {
  let e = H();
  (z(e) === `system` && G(e, { suppressTransitions: !0 }), L());
}
function Ae(e) {
  e.key === S
    ? ((I = null), G(H(), { suppressTransitions: !0 }), L())
    : e.key === `t3code:theme-follow-system` ||
        e.key === `t3code:theme-appearance-mode` ||
        e.key === `t3code:theme-halves:v1`
      ? (G(H(), { suppressTransitions: !0 }), L())
      : (e.key === `t3code:themes:v1` || e.key === null) &&
        (e.key === null && (I = null), de(), (F = null), G(H(), { suppressTransitions: !0 }), L());
}
var X = null;
function Z(e) {
  if (typeof window > `u`) return () => {};
  if ((j.push(e), !X)) {
    let e = typeof window.matchMedia == `function` ? window.matchMedia(ye) : null;
    (e?.addEventListener(`change`, Y),
      window.addEventListener(`storage`, Ae),
      (X = () => {
        (e?.removeEventListener(`change`, Y), window.removeEventListener(`storage`, Ae));
      }));
  }
  return () => {
    ((j = j.filter((t) => t !== e)), j.length === 0 && (X?.(), (X = null)));
  };
}
function je() {
  return q();
}
function Me(e) {
  let t = Z(e),
    n = h(e);
  return () => {
    (t(), n());
  };
}
function Ne() {
  return y() ?? q().resolvedTheme;
}
function Pe() {
  let { resolvedTheme: e } = (0, x.useSyncExternalStore)(Z, q, J);
  return (0, x.useSyncExternalStore)(h, y, Fe) ?? e;
}
function Fe() {
  return null;
}
function Ie(e) {
  if (typeof window > `u`) return !1;
  try {
    l(H(), z, B);
    let t = window.localStorage.getItem(_);
    window.localStorage.removeItem(_);
    try {
      Ee(e);
    } catch (e) {
      if (t !== null)
        try {
          window.localStorage.setItem(_, t);
        } catch {}
      throw e;
    }
  } catch (t) {
    let n = k(t) ? t : new O({ operation: `write`, storageKey: S, theme: e, cause: t });
    return (
      console.error(n.message, {
        operation: n.operation,
        storageKey: n.storageKey,
        theme: e,
        ...u(n),
      }),
      !1
    );
  }
  return (G(e, { suppressTransitions: !0 }), L(), !0);
}
function Q(e) {
  if (typeof window > `u`) return !1;
  try {
    B(e);
  } catch (e) {
    let t = k(e) ? e : new O({ operation: `write`, storageKey: v, cause: e });
    return (
      console.error(t.message, { operation: t.operation, storageKey: t.storageKey, ...u(t) }), !1
    );
  }
  return ((I = null), G(H(), { suppressTransitions: !0 }), L(), !0);
}
function Le(e, t) {
  if (typeof window > `u`) return !1;
  try {
    let n = { ...T() };
    (t === null ? delete n[e] : (n[e] = t),
      n.light === void 0 && n.dark === void 0
        ? window.localStorage.removeItem(_)
        : window.localStorage.setItem(_, JSON.stringify(n)));
  } catch (e) {
    let t = new O({ operation: `write`, storageKey: _, cause: e });
    return (
      console.error(t.message, { operation: t.operation, storageKey: t.storageKey, ...u(t) }), !1
    );
  }
  return (G(H(), { suppressTransitions: !0 }), L(), !0);
}
function Re() {
  if (typeof window > `u`) return !1;
  try {
    window.localStorage.removeItem(_);
  } catch (e) {
    let t = new O({ operation: `write`, storageKey: _, cause: e });
    return (
      console.error(t.message, { operation: t.operation, storageKey: t.storageKey, ...u(t) }), !1
    );
  }
  return (G(H(), { suppressTransitions: !0 }), L(), !0);
}
function $({ preservePreview: e = !1 } = {}) {
  typeof window < `u` && ((F = null), G(H(), { suppressTransitions: !0, preservePreview: e }), L());
}
function ze() {
  let e = (0, fe.c)(9),
    t = (0, x.useSyncExternalStore)(Z, q, J),
    { theme: n, resolvedTheme: r } = t,
    i;
  e[0] === n
    ? (i = e[1])
    : ((i = (e) => {
        let t = z(n);
        return Q(e ? `system` : t === `system` ? (g(n) ?? `light`) : t);
      }),
      (e[0] = n),
      (e[1] = i));
  let a = i,
    o;
  return (
    e[2] !== r ||
    e[3] !== a ||
    e[4] !== t.appearanceMode ||
    e[5] !== t.followSystem ||
    e[6] !== t.themeHalves ||
    e[7] !== n
      ? ((o = {
          theme: n,
          setTheme: Ie,
          setAppearanceMode: Q,
          setFollowSystem: a,
          setThemeHalf: Le,
          clearThemeHalves: Re,
          refreshTheme: $,
          followSystem: t.followSystem,
          appearanceMode: t.appearanceMode,
          resolvedTheme: r,
          themeHalves: t.themeHalves,
        }),
        (e[2] = r),
        (e[3] = a),
        (e[4] = t.appearanceMode),
        (e[5] = t.followSystem),
        (e[6] = t.themeHalves),
        (e[7] = n),
        (e[8] = o))
      : (o = e[8]),
    o
  );
}
export {
  xe as a,
  Q as c,
  W as d,
  Pe as f,
  me as g,
  pe as h,
  be as i,
  Ie as l,
  ve as m,
  je as n,
  V as o,
  ze as p,
  z as r,
  $ as s,
  Ne as t,
  Me as u,
};
