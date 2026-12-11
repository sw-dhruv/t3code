import { Gd as e, _d as t, at as n, it as r, ot as i, q as a, xd as o } from "./utils-1Y4QGQo8.js";
import { d as s, u as c } from "./rightPanelStore-BaKlQ8Wn.js";
var l = `t3code:terminal-state:v1`;
function u(e, n) {
  if (!e || typeof e != `object`) return { terminalUiStateByThreadKey: {} };
  let r = e,
    i = r.terminalUiStateByThreadKey ?? r.terminalStateByThreadKey ?? {};
  return {
    terminalUiStateByThreadKey: Object.fromEntries(Object.entries(i).filter(([e]) => t(e))),
  };
}
function d() {
  return a(typeof window < `u` ? window.localStorage : void 0);
}
function f(e) {
  let t = [],
    n = new Set();
  for (let r of e) {
    let e = r.trim();
    e.length === 0 || n.has(e) || (n.add(e), t.push(e));
  }
  return t;
}
function p(e) {
  return `group-${e}`;
}
function m(e, t) {
  let n = e,
    r = 2;
  for (; t.has(n);) ((n = `${e}-${r}`), (r += 1));
  return (t.add(n), n);
}
function h(e, t) {
  return e.findIndex((e) => e.terminalIds.includes(t));
}
function g(e) {
  return f(e);
}
function _(e, t) {
  if (t.length === 0) return [];
  let n = new Set(t),
    r = new Set(),
    i = [],
    a = new Set();
  for (let o of e) {
    let e = g(o.terminalIds).filter((e) => !(!n.has(e) || r.has(e)));
    if (e.length === 0) continue;
    for (let t of e) r.add(t);
    let s = o.id.trim().length > 0 ? o.id.trim() : p(e[0] ?? t[0] ?? ``);
    i.push({
      id: m(s, a),
      terminalIds: e,
      ...(o.splitDirection === `vertical` ? { splitDirection: `vertical` } : {}),
    });
  }
  for (let e of t) r.has(e) || i.push({ id: m(p(e), a), terminalIds: [e] });
  return i;
}
function v(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]) return !1;
  return !0;
}
function y(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) {
    let r = e[n],
      i = t[n];
    if (
      !r ||
      !i ||
      r.id !== i.id ||
      (r.splitDirection ?? `horizontal`) !== (i.splitDirection ?? `horizontal`) ||
      !v(r.terminalIds, i.terminalIds)
    )
      return !1;
  }
  return !0;
}
function b(e, t) {
  return (
    e.terminalOpen === t.terminalOpen &&
    e.terminalHeight === t.terminalHeight &&
    e.activeTerminalId === t.activeTerminalId &&
    e.activeTerminalGroupId === t.activeTerminalGroupId &&
    v(e.terminalIds, t.terminalIds) &&
    y(e.terminalGroups, t.terminalGroups)
  );
}
var x = Object.freeze({
  terminalOpen: !1,
  terminalHeight: 280,
  terminalIds: [],
  activeTerminalId: ``,
  terminalGroups: [],
  activeTerminalGroupId: ``,
});
function S() {
  return { ...x, terminalIds: [...x.terminalIds], terminalGroups: O(x.terminalGroups) };
}
function C() {
  return x;
}
function w(e) {
  let t = f(e.terminalIds),
    n = t.includes(e.activeTerminalId) ? e.activeTerminalId : (t[0] ?? ``),
    r = _(e.terminalGroups, t),
    i = r.some((t) => t.id === e.activeTerminalGroupId) ? e.activeTerminalGroupId : null,
    a = r.find((e) => e.terminalIds.includes(n))?.id ?? null,
    o = {
      terminalOpen: e.terminalOpen,
      terminalHeight:
        Number.isFinite(e.terminalHeight) && e.terminalHeight > 0 ? e.terminalHeight : 280,
      terminalIds: t,
      activeTerminalId: n,
      terminalGroups: r,
      activeTerminalGroupId: i ?? a ?? r[0]?.id ?? ``,
    };
  return b(e, o) ? e : o;
}
function T(e) {
  return b(w(e), x);
}
function E(e) {
  return e.trim().length > 0;
}
function D(e) {
  return o(e);
}
function O(e) {
  return e.map((e) => ({
    id: e.id,
    terminalIds: [...e.terminalIds],
    ...(e.splitDirection === `vertical` ? { splitDirection: `vertical` } : {}),
  }));
}
function k(e, t, n, r = `horizontal`) {
  let i = w(e),
    a = i.terminalIds.length === 0 ? `new` : n;
  if (!E(t)) return i;
  let o = !i.terminalIds.includes(t),
    s = o ? [...i.terminalIds, t] : i.terminalIds,
    c = O(i.terminalGroups),
    l = h(c, t);
  if (
    (l >= 0 &&
      ((c[l].terminalIds = c[l].terminalIds.filter((e) => e !== t)),
      c[l].terminalIds.length === 0 && c.splice(l, 1)),
    a === `new`)
  ) {
    let e = new Set(c.map((e) => e.id)),
      n = m(p(t), e);
    return (
      c.push({ id: n, terminalIds: [t] }),
      w({
        ...i,
        terminalOpen: !0,
        terminalIds: s,
        activeTerminalId: t,
        terminalGroups: c,
        activeTerminalGroupId: n,
      })
    );
  }
  let u = c.findIndex((e) => e.id === i.activeTerminalGroupId);
  if ((u < 0 && (u = h(c, i.activeTerminalId)), u < 0)) {
    let e = new Set(c.map((e) => e.id)),
      t = m(p(i.activeTerminalId), e);
    (c.push({ id: t, terminalIds: [i.activeTerminalId] }), (u = c.length - 1));
  }
  let d = c[u];
  if (!d) return i;
  let f = new Set(d.terminalIds);
  if (o && !f.has(t) && d.terminalIds.length >= 4) return i;
  if (!f.has(t)) {
    let e = d.terminalIds.indexOf(i.activeTerminalId);
    e >= 0 ? d.terminalIds.splice(e + 1, 0, t) : d.terminalIds.push(t);
  }
  return (
    r === `vertical` ? (d.splitDirection = `vertical`) : delete d.splitDirection,
    w({
      ...i,
      terminalOpen: !0,
      terminalIds: s,
      activeTerminalId: t,
      terminalGroups: c,
      activeTerminalGroupId: d.id,
    })
  );
}
function A(t, n) {
  let r = w(t);
  return n && r.terminalIds.length === 0
    ? k(r, e, `new`)
    : r.terminalOpen === n
      ? r
      : { ...r, terminalOpen: n };
}
function j(e, t) {
  let n = w(e);
  return !Number.isFinite(t) || t <= 0 || n.terminalHeight === t ? n : { ...n, terminalHeight: t };
}
function M(e, t, n = `horizontal`) {
  return k(e, t, `split`, n);
}
function N(e, t) {
  return k(e, t, `new`);
}
function P(e, t) {
  let n = w(e);
  if (!n.terminalIds.includes(t)) return n;
  let r = n.terminalGroups.find((e) => e.terminalIds.includes(t))?.id ?? n.activeTerminalGroupId;
  return n.activeTerminalId === t && n.activeTerminalGroupId === r
    ? n
    : { ...n, activeTerminalId: t, activeTerminalGroupId: r };
}
function ee(e, t) {
  let n = w(e);
  if (!n.terminalIds.includes(t)) return n;
  let r = n.terminalIds.filter((e) => e !== t);
  if (r.length === 0) return S();
  let i = n.terminalIds.indexOf(t),
    a = n.terminalGroups.find((e) => e.terminalIds.includes(t))?.terminalIds ?? [],
    o = a.indexOf(t),
    s =
      n.activeTerminalId === t
        ? (a[o + 1] ?? a[o - 1] ?? r[Math.min(i, r.length - 1)] ?? r[0] ?? ``)
        : n.activeTerminalId,
    c = [];
  for (let e of n.terminalGroups) {
    let n = e.terminalIds.filter((e) => e !== t);
    n.length > 0 && c.push({ ...e, terminalIds: n });
  }
  let l = c.find((e) => e.terminalIds.includes(s))?.id ?? c[0]?.id ?? p(s);
  return w({
    terminalOpen: n.terminalOpen,
    terminalHeight: n.terminalHeight,
    terminalIds: r,
    activeTerminalId: s,
    terminalGroups: c,
    activeTerminalGroupId: l,
  });
}
function F(e, t) {
  let n = w(e);
  if (v(n.terminalIds, t)) return n;
  let r = t.includes(n.activeTerminalId) ? n.activeTerminalId : (t[0] ?? ``),
    i = _(n.terminalGroups, t),
    a = i.find((e) => e.terminalIds.includes(r))?.id ?? null;
  return w({
    ...n,
    terminalIds: t,
    activeTerminalId: r,
    terminalGroups: i,
    activeTerminalGroupId: a ?? i[0]?.id ?? ``,
  });
}
function I(e, t) {
  return !t || t.threadId.length === 0 ? C() : (e[D(t)] ?? C());
}
function L(e, t, n) {
  if (t.threadId.length === 0) return e;
  let r = D(t),
    i = I(e, t),
    a = n(i);
  if (a === i) return e;
  if (T(a)) {
    if (e[r] === void 0) return e;
    let { [r]: t, ...n } = e;
    return n;
  }
  return { ...e, [r]: a };
}
function R(e, t, n, r) {
  let i = n.trim();
  if (i.length === 0) return e;
  let a = D(t),
    o = e[a] ?? [];
  if (o.includes(i) === r) return e;
  if (r) return { ...e, [a]: [...o, i] };
  let s = o.filter((e) => e !== i);
  return s.length > 0 ? { ...e, [a]: s } : z(e, a);
}
function z(e, t) {
  if (e[t] === void 0) return e;
  let { [t]: n, ...r } = e;
  return r;
}
var B = i()(
  n(
    (t, n) => {
      let r = (e, n, r) => {
        t((t) => {
          let i = D(e),
            a = t.suppressedTerminalIdsByThreadKey[i] ?? [],
            o = L(t.terminalUiStateByThreadKey, e, (e) => n(e, a)),
            s = r
              ? R(t.suppressedTerminalIdsByThreadKey, e, r.terminalId, r.suppressed)
              : t.suppressedTerminalIdsByThreadKey;
          return o === t.terminalUiStateByThreadKey && s === t.suppressedTerminalIdsByThreadKey
            ? t
            : { terminalUiStateByThreadKey: o, suppressedTerminalIdsByThreadKey: s };
        });
      };
      return {
        terminalUiStateByThreadKey: {},
        suppressedTerminalIdsByThreadKey: {},
        setTerminalOpen: (t, i) => {
          let a = I(n().terminalUiStateByThreadKey, t);
          r(
            t,
            (e) => A(e, i),
            i && a.terminalIds.length === 0 ? { terminalId: e, suppressed: !1 } : void 0,
          );
        },
        setTerminalHeight: (e, t) => r(e, (e) => j(e, t)),
        splitTerminal: (e, t) => r(e, (e) => M(e, t), { terminalId: t, suppressed: !1 }),
        splitTerminalVertical: (e, t) =>
          r(e, (e) => M(e, t, `vertical`), { terminalId: t, suppressed: !1 }),
        newTerminal: (e, t) => r(e, (e) => N(e, t), { terminalId: t, suppressed: !1 }),
        ensureTerminal: (e, t, n) =>
          r(
            e,
            (e) => {
              let r = e;
              return (
                e.terminalIds.includes(t) || (r = N(r, t)),
                n?.active === !1 &&
                  (r = {
                    ...r,
                    activeTerminalId: e.activeTerminalId,
                    activeTerminalGroupId: e.activeTerminalGroupId,
                  }),
                (n?.active ?? !0) && (r = P(r, t)),
                n?.open && (r = A(r, !0)),
                w(r)
              );
            },
            { terminalId: t, suppressed: !1 },
          ),
        setActiveTerminal: (e, t) => r(e, (e) => P(e, t)),
        closeTerminal: (e, t) => r(e, (e) => ee(e, t), { terminalId: t, suppressed: !0 }),
        reconcileTerminalIds: (e, t) =>
          r(e, (e, n) => {
            if (n.length === 0) return F(e, t);
            let r = new Set(n);
            return F(
              e,
              t.filter((e) => !r.has(e)),
            );
          }),
        clearTerminalUiState: (e) =>
          t((t) => {
            let n = D(e),
              r = L(t.terminalUiStateByThreadKey, e, () => S()),
              i = t.suppressedTerminalIdsByThreadKey[n] !== void 0;
            return r === t.terminalUiStateByThreadKey && !i
              ? t
              : {
                  terminalUiStateByThreadKey: r,
                  suppressedTerminalIdsByThreadKey: z(t.suppressedTerminalIdsByThreadKey, n),
                };
          }),
        removeTerminalUiState: (e) =>
          t((t) => {
            let n = D(e),
              r = t.terminalUiStateByThreadKey[n] !== void 0,
              i = t.suppressedTerminalIdsByThreadKey[n] !== void 0;
            return !r && !i
              ? t
              : {
                  terminalUiStateByThreadKey: z(t.terminalUiStateByThreadKey, n),
                  suppressedTerminalIdsByThreadKey: z(t.suppressedTerminalIdsByThreadKey, n),
                };
          }),
        removeOrphanedTerminalUiStates: (e) =>
          t((t) => {
            let n = new Set(
              [
                ...Object.keys(t.terminalUiStateByThreadKey),
                ...Object.keys(t.suppressedTerminalIdsByThreadKey),
              ].filter((t) => !e.has(t)),
            );
            if (n.size === 0) return t;
            let r = { ...t.terminalUiStateByThreadKey },
              i = { ...t.suppressedTerminalIdsByThreadKey };
            for (let e of n) (delete r[e], delete i[e]);
            return { terminalUiStateByThreadKey: r, suppressedTerminalIdsByThreadKey: i };
          }),
      };
    },
    {
      name: l,
      version: 4,
      storage: r(d),
      migrate: u,
      partialize: (e) => ({ terminalUiStateByThreadKey: e.terminalUiStateByThreadKey }),
    },
  ),
);
function V() {
  let e = document.activeElement;
  if (!(e instanceof HTMLElement) || !e.isConnected) return null;
  let t = e.closest(`[data-terminal-owner]`)?.dataset.terminalOwner;
  return t === `drawer` || t === `right-panel` ? t : null;
}
function H() {
  return V() !== null;
}
function U(e) {
  return (
    window.addEventListener(`focusin`, e, !0),
    window.addEventListener(`focusout`, e, !0),
    () => {
      (window.removeEventListener(`focusin`, e, !0), window.removeEventListener(`focusout`, e, !0));
    }
  );
}
var W = new Set(),
  G = new Map(),
  K = null,
  q = null,
  J = new WeakMap(),
  Y = null;
function X(e, t) {
  return K?.threadKey === e && K.terminalId === t;
}
function Z(e, t) {
  for (let n of W) if (n.terminalId === t && o(n.threadRef) === e && n.focus()) return !0;
  return !1;
}
function Q(e, t) {
  let n = o(e);
  K = Z(n, t) ? null : { threadKey: n, terminalId: t };
}
function te(e) {
  let { terminalOpen: t, activeTerminalId: n } = I(B.getState().terminalUiStateByThreadKey, e);
  t && n ? Q(e, n) : ae(e);
}
function $(e) {
  let { isOpen: t, activeSurfaceId: n, surfaces: r } = c(s.getState().byThreadKey, e),
    i = t ? r.find((e) => e.id === n) : null;
  i?.kind === `terminal` && Q(e, i.activeTerminalId);
}
function ne(e, t) {
  let { activeSurfaceId: n } = c(s.getState().byThreadKey, e);
  n !== t && $(e);
}
function re(e, t) {
  let n = o(e);
  ((Y = n === q ? null : n), Q(e, t));
}
function ie(e, t) {
  let n = o(e),
    r = Y === n || (J.get(t.root) === n && K?.threadKey === n);
  (r || (K = null), J.set(t.root, n), (Y = null), (q = n));
  let i = G.get(n),
    a = () => {
      let e = t.root.ownerDocument.activeElement;
      if (!e) return;
      let r = Array.from(W).find((t) => t.element?.contains(e));
      r
        ? o(r.threadRef) === n && G.set(n, { terminalId: r.terminalId })
        : t.root.contains(e) &&
          e.closest(`[data-workspace-area="composer"]`) &&
          G.set(n, `composer`);
    };
  if ((t.root.ownerDocument.addEventListener(`focusin`, a), !r)) {
    let n = I(B.getState().terminalUiStateByThreadKey, e),
      r = c(s.getState().byThreadKey, e),
      a = r.isOpen ? r.surfaces.find((e) => e.id === r.activeSurfaceId) : null;
    i === `composer`
      ? t.focusComposer()
      : i &&
          ((n.terminalOpen &&
            n.terminalGroups
              .find((e) => e.id === n.activeTerminalGroupId)
              ?.terminalIds.includes(i.terminalId)) ||
            (a?.kind === `terminal` && a.terminalIds.includes(i.terminalId)))
        ? Q(e, i.terminalId)
        : n.terminalOpen && n.activeTerminalId
          ? Q(e, n.activeTerminalId)
          : t.focusComposer();
  }
  return (
    r && a(),
    () => {
      (t.root.ownerDocument.removeEventListener(`focusin`, a), q === n && (q = null));
    }
  );
}
function ae(e) {
  K?.threadKey === o(e) && (K = null);
}
function oe(e, t) {
  let n = o(e);
  X(n, t) && Z(n, t) && (K = null);
}
function se(e) {
  return (
    W.add(e),
    X(o(e.threadRef), e.terminalId) && e.focus() && (K = null),
    () => {
      W.delete(e);
    }
  );
}
function ce(e) {
  return !e.canOperate || !e.visible
    ? !1
    : (e.mount.focus({ preventScroll: !0 }),
      e.surface?.focus(),
      e.mount.contains(document.activeElement));
}
export {
  Q as a,
  V as c,
  ie as d,
  U as f,
  ne as i,
  H as l,
  B as m,
  te as n,
  re as o,
  I as p,
  $ as r,
  ce as s,
  oe as t,
  se as u,
};
