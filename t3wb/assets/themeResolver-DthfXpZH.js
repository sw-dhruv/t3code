const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./loader-bi21_x0K.js",
      "./preload-helper-CRzLMJPS.js",
      "./themes-BV-tWzdr.js",
      "./unwrapDefault-ByDmBtHB.js",
      "./core-Dm3xMIwm.js",
      "./lib-fWYtgftI.js",
      "./rolldown-runtime-COiEfhsA.js",
    ]),
) => i.map((i) => d[i]);
import { t as e } from "./preload-helper-CRzLMJPS.js";
import { t } from "./unwrapDefault-ByDmBtHB.js";
var n,
  r = 0,
  i = class extends Error {
    constructor() {
      (super(`Highlighter is disposed`), (this.name = `HighlighterDisposedError`));
    }
  };
function a() {
  return n;
}
function o(e) {
  return e ?? n ?? `shiki-js`;
}
function s(e) {
  if (n != null && n !== e)
    throw Error(
      `Cannot load the "${e}" highlighter while "${n}" is in use. Only one highlighter type can be active at a time; dispose every "${n}" instance (disposeHighlighter() disposes the shared one) before switching.`,
    );
}
function c(e) {
  (s(e), (n = e), r++);
}
function l() {
  (r--, r === 0 && (n = void 0));
}
function u() {
  return typeof WorkerGlobalScope < `u` && typeof self < `u` && self instanceof WorkerGlobalScope;
}
function d(e) {
  let t;
  return () =>
    (t ??= e().then(
      (e) => ((t = e), e),
      (e) => {
        throw ((t = void 0), e);
      },
    ));
}
var f = class extends Error {
    constructor(e) {
      (super(`Theme "${e}" is already registered`), (this.name = `DuplicateThemeError`));
    }
  },
  p = class extends Error {
    constructor(e) {
      (super(`No loader registered for theme "${e}"`), (this.name = `UnregisteredThemeError`));
    }
  },
  m = class extends Error {
    constructor(e) {
      (super(`Theme "${e}" has not been resolved`), (this.name = `UnresolvedThemeError`));
    }
  };
function h(e = {}) {
  let n = new Map(),
    r = new Map(),
    i = new Map(),
    a = 0;
  function o(e, t) {
    if (n.has(e)) throw new f(e);
    n.set(e, t);
  }
  function s(e, t) {
    return !n.has(e) && (n.set(e, t), !0);
  }
  function c(e) {
    return n.has(e);
  }
  function l(o) {
    let s = r.get(o);
    if (s !== void 0) return Promise.resolve(s);
    let c = i.get(o);
    if (c !== void 0) return c;
    let l = n.get(o);
    if (l === void 0 && e.fallbackLoader === void 0) return Promise.reject(new p(o));
    let u = a,
      d = Promise.resolve()
        .then(() => (l === void 0 ? e.fallbackLoader?.(o) : l()))
        .then(async (n) => {
          if (n === void 0) throw new p(o);
          let s = t(n),
            c = e.normalizeTheme === void 0 ? s : await e.normalizeTheme(s, o);
          return (u === a && r.set(o, c), i.get(o) === d && i.delete(o), c);
        })
        .catch((e) => {
          throw (i.get(o) === d && i.delete(o), e);
        });
    return (i.set(o, d), d);
  }
  function u(e) {
    return Promise.all(e.map((e) => l(e)));
  }
  function d(e, t) {
    r.set(e, t);
  }
  function h(e) {
    for (let [t, n] of e) d(t, n);
  }
  function g(e) {
    return r.get(e);
  }
  function _(e) {
    let t = [];
    for (let n of e) {
      let e = r.get(n);
      if (e === void 0) throw new m(n);
      t.push(e);
    }
    return t;
  }
  function v(e) {
    return r.has(e);
  }
  function y(e) {
    for (let t of e) if (!r.has(t)) return !1;
    return !0;
  }
  function b(e) {
    let t = r.get(e);
    return t === void 0 ? l(e) : t;
  }
  function x() {
    (a++, r.clear(), i.clear());
  }
  return {
    clearResolvedThemes: x,
    getResolvedOrResolveTheme: b,
    getResolvedTheme: g,
    getResolvedThemes: _,
    hasRegisteredTheme: c,
    hasResolvedTheme: v,
    hasResolvedThemes: y,
    registerTheme: o,
    registerThemeIfAbsent: s,
    resolveTheme: l,
    resolveThemes: u,
    seedResolvedTheme: d,
    seedResolvedThemes: h,
  };
}
var g = new Map(),
  _ = new Map(),
  v = d(() => e(() => import(`./loader-bi21_x0K.js`), __vite__mapDeps([0, 1]), import.meta.url)),
  y = d(() => e(() => import(`./themes-BV-tWzdr.js`), __vite__mapDeps([2, 1, 3]), import.meta.url)),
  b = d(() => e(() => import(`./core-Dm3xMIwm.js`), __vite__mapDeps([4, 5, 6]), import.meta.url)),
  x = [
    [`editor.lineHighlightBackground`, `editor.active_line.background`],
    [`editor.selectionBackground`, `element.selected`],
    [`editor.findMatchBackground`, `search.match_background`],
    [`editor.findMatchHighlightBackground`, `search.match_background`],
    [`editorBracketMatch.background`, `editor.document_highlight.bracket_background`],
    [`editorError.foreground`, `error`],
    [`editorWarning.foreground`, `warning`],
    [`editorInfo.foreground`, `info`],
    [`editorHint.foreground`, `hint`],
    [`gitDecoration.addedResourceForeground`, `created`, `terminal.ansi.green`],
    [`gitDecoration.deletedResourceForeground`, `deleted`, `terminal.ansi.red`],
    [`gitDecoration.modifiedResourceForeground`, `modified`, `terminal.ansi.blue`],
  ];
function S(e, t) {
  let n = `themes` in t ? t.themes[0] : t;
  if (n == null) throw Error(`Theme "${e}" is an empty Zed theme family.`);
  let r = { ...n, name: e },
    i = {};
  for (let [e, t] of Object.entries(r.style)) typeof t == `string` && (i[e] = t);
  let a = r.style.players?.[0];
  (a?.cursor != null && (i[`editorCursor.foreground`] ??= a.cursor),
    a?.selection != null && (i[`editor.selectionBackground`] ??= a.selection));
  for (let [e, ...t] of x) {
    if (i[e] != null) continue;
    let n = t.find((e) => i[e] != null);
    n != null && (i[e] = i[n]);
  }
  if (r.cssVariables === !0)
    ((i[`editor.foreground`] = `var(--hls-foreground)`),
      (i[`editor.background`] = `var(--hls-background)`));
  else if (typeof r.cssVariables == `object`) {
    ((i[`editor.foreground`] ??= i.text ?? i.foreground ?? `foreground`),
      (i[`editor.background`] ??= i.background ?? `background`));
    let { prefix: e = `--hls-`, defaults: t } = r.cssVariables;
    for (let [n, r] of Object.entries(i)) {
      let a = t?.[r];
      i[n] = `var(${e}${r}${a ? `, ${a}` : ``})`;
    }
  }
  let o = r.appearance === `light` ? `light` : `dark`;
  return {
    name: e,
    type: o,
    colors: i,
    zed: r,
    fg: i[`editor.foreground`] ?? i.text ?? i.foreground ?? (o === `light` ? `#333333` : `#bbbbbb`),
    bg: i[`editor.background`] ?? i.background ?? (o === `light` ? `#ffffff` : `#1e1e1e`),
  };
}
function C(e) {
  let t = _.get(e);
  return (
    t ??
      ((t = h({
        fallbackLoader: async (t) => {
          if (typeof __DIFFS_WORKER__ < `u` ? __DIFFS_WORKER__ : u())
            throw Error(
              `Theme "${t}" cannot be resolved from a worker context. Themes must be pre-resolved on the main thread and passed to the worker via the resolvedThemes parameter.`,
            );
          let n = g.get(t);
          if (e === `highlights`) {
            let e = n?.zed ?? n?.diffs;
            if (e != null) {
              let n = await e(),
                r = `default` in n ? n.default : n;
              if (`zed` in r && r.zed != null) return r;
              if (`style` in r || `themes` in r) return S(t, r);
              throw Error(
                `Theme "${t}" is a TextMate theme; register a Zed theme with registerCustomTheme(name, loader, 'zed') for Highlights.`,
              );
            }
            let r = v(),
              { themes: i } = r instanceof Promise ? await r : r,
              a = i[t];
            if (a != null) return S(t, (await a()).default);
            if (n?.textmate != null)
              throw Error(
                `Theme "${t}" is only registered for TextMate; use registerCustomTheme(name, loader, 'zed') for Highlights.`,
              );
          } else {
            let e = n?.textmate ?? n?.diffs,
              r;
            if (e != null) {
              let t = await e();
              r = `default` in t ? t.default : t;
            } else {
              let e = y(),
                { themes: i } = e instanceof Promise ? await e : e,
                a = i.getTheme(t);
              if (a == null && n?.zed != null)
                throw Error(
                  `Theme "${t}" is only registered for Zed; use registerCustomTheme(name, loader, 'textmate') for Shiki.`,
                );
              if (a == null) throw Error(`No valid theme loader registered for "${t}"`);
              let o = await a.load();
              r = `default` in o ? o.default : o;
            }
            if (`style` in r || `themes` in r)
              throw Error(
                `Theme "${t}" is a Zed theme; use preferredHighlighter: 'highlights' or register a TextMate theme for Shiki.`,
              );
            let i = b(),
              { normalizeTheme: a, createCssVariablesTheme: o } =
                i instanceof Promise ? await i : i;
            if (`cssVariables` in r && r.cssVariables != null)
              return { ...r, textmate: a(o(r.cssVariables)) };
            if (`textmate` in r && r.textmate != null) return { ...r, textmate: a(r.textmate) };
            let s = a(r);
            return {
              name: s.name,
              type: s.type,
              fg: s.fg,
              bg: s.bg,
              colors: s.colors,
              textmate: s,
            };
          }
          throw Error(`No valid theme loader registered for "${t}"`);
        },
        normalizeTheme: (e, t) => {
          if (e.name !== t)
            throw Error(`resolvedTheme: themeName: ${t} does not match theme.name: ${e.name}`);
          return e;
        },
      })),
      _.set(e, t)),
    t
  );
}
export { c as a, o as c, i, g as n, a as o, u as r, l as s, C as t };
