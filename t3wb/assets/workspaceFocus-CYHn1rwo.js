import { d as e } from "./rightPanelStore-BaKlQ8Wn.js";
import { t } from "./contextMenuFallback-DSBYdVKo.js";
var n = `[data-workspace-area]`,
  r = `[role="dialog"], [role="alertdialog"], [aria-modal="true"], dialog[open], [data-slot$="-popup"]:not([data-slot="tooltip-popup"]):not([role="tooltip"])`,
  i = `button:not(:disabled), a[href], input:not(:disabled), textarea:not(:disabled), select:not(:disabled), [contenteditable="true"], [tabindex]`;
function a(e, t, n) {
  return {
    "data-workspace-area": e,
    "data-workspace-order": t,
    ...(n ? { "aria-label": n, role: `region` } : {}),
    tabIndex: -1,
  };
}
function o(e) {
  let t = e.closest(n);
  if (t) return t;
  let r = e.getRootNode();
  return r instanceof ShadowRoot ? o(r.host) : null;
}
function s(e) {
  if (
    !e.isConnected ||
    e.closest(
      `[hidden], [inert], [data-closed], [aria-hidden="true"], [data-chat-column-maximized-away="true"], [data-slot="sidebar"][data-state="collapsed"], [data-workspace-unavailable="true"]`,
    )
  )
    return !1;
  let t = getComputedStyle(e);
  if (t.display === `none` || t.visibility === `hidden`) return !1;
  let n = e.getRootNode();
  return n instanceof ShadowRoot && n.host instanceof HTMLElement && !s(n.host)
    ? !1
    : Array.from(e.getClientRects()).some((e) => e.width > 0 && e.height > 0);
}
function c(e) {
  let t = [];
  for (let n = e.parentElement; n; n = n.parentElement) {
    let { overflowY: e } = getComputedStyle(n);
    (e === `auto` || e === `scroll`) && n.scrollHeight > n.clientHeight && t.push(n);
  }
  return t;
}
function l(e) {
  let t = e.getBoundingClientRect();
  return c(e).every((e) => {
    let n = e.getBoundingClientRect();
    return t.bottom > n.top && t.top < n.bottom;
  });
}
function u(e) {
  return o(e) !== null && s(e) && l(e);
}
function d(e) {
  for (let t of c(e)) {
    let n = t.getBoundingClientRect(),
      r = e.getBoundingClientRect();
    r.top < n.top
      ? (t.scrollTop -= n.top - r.top)
      : r.bottom > n.bottom && (t.scrollTop += r.bottom - n.bottom);
  }
}
function f(e) {
  let a = new Map(),
    c,
    u,
    f = null,
    p = () => {
      (u?.removeAttribute(`data-workspace-keyboard-focus`), (u = void 0));
    },
    m = (e, t) => e === t || (e.tabIndex < 0 && e.hasAttribute(`data-workspace-focus-default`)),
    h = (e) => {
      e.matches(`:focus-visible`) && ((u = e), e.setAttribute(`data-workspace-keyboard-focus`, ``));
    },
    g = (e) => {
      e.target !== u && p();
      let t = e.target !== f;
      if (((f = e.target), !(e.target instanceof HTMLElement))) return;
      let n = o(e.target);
      if (!n?.dataset.workspaceArea) return;
      (t && m(e.target, n) && h(e.target), (c = n.dataset.workspaceArea));
      let r = n.dataset.workspaceFocusKey ?? c;
      a.delete(r);
      let i = e.composedPath().find((e) => e instanceof HTMLElement);
      (a.set(r, i instanceof HTMLElement ? i : e.target),
        a.size > 64 && a.delete(a.keys().next().value));
    };
  e.addEventListener(`focusin`, g);
  let _ = (t, n = !0, r = !0) => {
      let c = t.dataset.workspaceFocusKey ?? t.dataset.workspaceArea,
        u = n ? a.get(c) : void 0,
        f = (e) => s(e) && !e.matches(`:disabled`),
        p = (e) => o(e) === t && f(e),
        g = Array.from(
          t.querySelectorAll(
            `[data-workspace-focus-default], [data-sidebar-row][aria-current="page"], [data-settings-section][aria-current="page"], .xterm-helper-textarea, [contenteditable="true"]`,
          ),
        ).find((e) => (r && !m(e, t) ? f(e) : p(e))),
        _ = Array.from(t.querySelectorAll(i)).find((e) => e.tabIndex >= 0 && p(e)),
        v =
          u && !u.isConnected
            ? Array.from(t.querySelectorAll(i)).find(
                (e) =>
                  p(e) &&
                  e.tagName === u.tagName &&
                  ((u.id && e.id === u.id) ||
                    (u.getAttribute(`aria-label`) &&
                      e.getAttribute(`aria-label`) === u.getAttribute(`aria-label`)) ||
                    (u.matches(`button`) &&
                      u.textContent?.trim() &&
                      e.textContent === u.textContent)),
              )
            : void 0,
        y = t.querySelector(`[data-right-panel-surface-content]`),
        b = y ? Array.from(y.querySelectorAll(i)).find((e) => p(e) && e.tabIndex >= 0) : void 0,
        x = t.dataset.workspaceArea === `conversation`,
        S = new Set([
          u && u !== t && p(u) && (!x || l(u)) ? u : void 0,
          x ? void 0 : v,
          g,
          b,
          x ? void 0 : _,
          t,
        ]);
      for (let n of S) {
        if (!n) continue;
        n.focus({ preventScroll: !0 });
        let r = n.getRootNode(),
          i = r instanceof ShadowRoot ? r.activeElement : e.activeElement;
        if (i === n || (i && n.contains(i))) return (n !== t && !x && d(n), m(n, t) && h(n), !0);
      }
      return !1;
    },
    v = (t, r = !0, i) => {
      let a = Array.from(e.querySelectorAll(n)).filter(s),
        o =
          t === `content`
            ? (a.find((e) => e.dataset.workspaceArea === `composer`) ??
              a.find((e) => e.dataset.workspaceArea === `pull-requests` || e.matches(`main`)) ??
              a.find((e) => e.dataset.workspaceArea === `conversation`) ??
              a.find((e) => e.dataset.workspaceArea === `panel`))
            : a.find((e) => e.dataset.workspaceArea === t);
      if (!o) return !1;
      let c = o.querySelector(`[data-right-panel-surface-content]`);
      if (c && !c.hasChildNodes()) return !1;
      if (!i && c?.contains(e.activeElement)) return !0;
      if (i) {
        let t = o.querySelector(i);
        return !t || !s(t) ? !1 : (t.focus({ preventScroll: !0 }), e.activeElement === t);
      }
      return _(o, r);
    },
    y = (i, a, o = !1) => {
      t(!1);
      let l = e.activeElement?.closest(`[role="menu"], [role="listbox"]`),
        u = Array.from(e.querySelectorAll(`[data-app-modal]`)).find(s),
        d = Array.from(e.querySelectorAll(r)).filter((e) => e !== u);
      if (
        (l && !l.closest(n) && d.push(l),
        d.some(
          (t) =>
            !(o && t.closest(`[data-command-palette]`)) &&
            (t.matches(`[aria-modal="true"]`) || t.contains(e.activeElement)) &&
            s(t),
        ))
      )
        return !1;
      let f = Array.from((u ?? e).querySelectorAll(n))
        .filter(s)
        .sort((e, t) => Number(e.dataset.workspaceOrder) - Number(t.dataset.workspaceOrder));
      if (f.length === 0) return !1;
      let p = e.activeElement?.closest(n),
        m = a ?? p?.dataset.workspaceArea ?? c,
        h = a || !p ? -1 : f.indexOf(p),
        g = h === -1 ? f.findIndex((e) => e.dataset.workspaceArea === m) : h,
        v = f[g === -1 ? (i === 1 ? 0 : f.length - 1) : (g + i + f.length) % f.length];
      return _(v, !0, !1);
    },
    b = (t) => {
      let n = t.target;
      if (!(n instanceof HTMLElement) || t.relatedTarget) return;
      let r = o(n)?.dataset.workspaceArea,
        a = r === `conversation` ? `composer` : r,
        c = n.getAttribute(`aria-label`);
      requestAnimationFrame(() => {
        if (e.activeElement !== e.body || !e.hasFocus() || (s(n) && !n.matches(`:disabled`)))
          return;
        let t = Array.from(e.querySelectorAll(i)).find(
          (e) =>
            e.tagName === n.tagName &&
            ((n.id && e.id === n.id) || (c && e.getAttribute(`aria-label`) === c)) &&
            s(e) &&
            !e.matches(`:disabled`),
        );
        t ? t.focus({ preventScroll: !0 }) : (a && v(a)) || v(`content`);
      });
    };
  e.addEventListener(`focusout`, b);
  let x,
    S = 0,
    C = 0,
    w = !1,
    T = new MutationObserver(() => D()),
    E = () => {
      ((x = void 0), (w = !1), T.disconnect(), cancelAnimationFrame(S), clearTimeout(C));
    },
    D = () => {
      (cancelAnimationFrame(S),
        (S = requestAnimationFrame(() => {
          x && v(x.area, x.restore, x.selector) && E();
        })));
    },
    O = (t) => {
      (E(),
        (x = t),
        queueMicrotask(() => {
          x === t && (w = !0);
        }),
        T.observe(e.body, {
          childList: !0,
          subtree: !0,
          attributes: !0,
          attributeFilter: [`inert`, `aria-hidden`, `data-workspace-unavailable`],
        }),
        (C = window.setTimeout(E, 2e3)),
        D());
    },
    k = () => {
      w && E();
    },
    A = () => {
      (p(), k());
    };
  return (
    e.addEventListener(`pointerdown`, A, !0),
    e.addEventListener(`keydown`, k, !0),
    {
      move: (e, t, n = !1) => (E(), y(e, t, n)),
      focus: v,
      request: O,
      dispose: () => {
        (E(),
          p(),
          e.removeEventListener(`focusin`, g),
          e.removeEventListener(`focusout`, b),
          e.removeEventListener(`pointerdown`, A, !0),
          e.removeEventListener(`keydown`, k, !0));
      },
    }
  );
}
var p,
  m = 0,
  h = () => m;
function g(t) {
  let n = f(document);
  p = n;
  let r = e.subscribe((e, t) => {
      if (e.userActionRevisionByThreadKey !== t.userActionRevisionByThreadKey)
        for (let [n, r] of Object.entries(e.userActionRevisionByThreadKey)) {
          if (t.userActionRevisionByThreadKey[n] === r) continue;
          let i = e.byThreadKey[n],
            a = t.byThreadKey[n];
          i?.isOpen &&
            (!a?.isOpen || i.activeSurfaceId !== a.activeSurfaceId) &&
            v({ area: `panel` });
        }
    }),
    i = t.subscribe(`onResolved`, ({ fromLocation: e, toLocation: t }) => {
      t.pathname === `/pull-requests` &&
        e?.pathname !== `/pull-requests` &&
        v({ area: `pull-requests` });
    });
  return () => {
    (r(), i(), n.dispose(), p === n && (p = void 0));
  };
}
function _(e, t) {
  return p?.move(e, t) ?? !1;
}
function v(e) {
  (m++, p?.request(e));
}
function y() {
  v({ area: `content` });
}
var b;
function x(e) {
  b = e;
}
function S() {
  if (b === void 0) return !1;
  let e = b;
  return ((b = void 0), window.requestAnimationFrame(() => p?.move(e, void 0, !0)), !0);
}
export { y as a, g as c, x as i, a as l, h as n, v as o, _ as r, S as s, u as t };
