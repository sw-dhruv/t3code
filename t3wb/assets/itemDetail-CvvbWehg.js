import {
  $h as e,
  IC as t,
  VS as n,
  WS as r,
  _C as i,
  iw as a,
  jC as o,
  nw as s,
  oC as c,
  ou as l,
  ow as u,
  rO as ee,
  vC as d,
  yO as f,
} from "./utils-1Y4QGQo8.js";
import "./themePalette-9POlM2pJ.js";
var te = u(`2026-10-08T00:00:00Z`),
  ne = o(t(d({ stdout: i, stderr: i, interrupted: c })));
function re(e) {
  return e.nativeItemRef?.driver === `claudeAgent` && a(e.startedAt ?? e.updatedAt, te);
}
function p(e) {
  let t = e.output;
  if (t === void 0 || !re(e) || !t.trimStart().startsWith(`{"stdout"`)) return t;
  let n = ne(t);
  if (ee(n)) return t;
  let r = n.value.stdout.trim().length > 0 ? n.value.stdout : ``,
    i = n.value.stderr.trim().length > 0 ? n.value.stderr : ``;
  return r.length > 0 &&
    i.length > 0 &&
    !r.endsWith(`
`)
    ? `${r}\n${i}`
    : r + i;
}
var m = `2026-01-26`,
  h = `t3McpApp`,
  g = `t3-color-scheme`,
  ie = 80,
  _ = 2e3,
  ae = 32,
  oe = 256,
  se = 256,
  ce = 4096,
  le = /^(?:https?|wss?):\/\/(?:\*\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)*(?::\d{1,5})?$/i;
function ue(e) {
  if (!Array.isArray(e)) return;
  let t = e.filter((e) => typeof e == `string` && e.length <= oe && le.test(e)).slice(0, ae);
  return t.length === 0 ? void 0 : t;
}
function de(e) {
  if (!f(e)) return;
  let t = {};
  for (let n of [`connectDomains`, `resourceDomains`, `frameDomains`, `baseUriDomains`]) {
    let r = ue(e[n]);
    r !== void 0 && (t[n] = r);
  }
  return Object.keys(t).length === 0 ? void 0 : t;
}
var fe = [`camera`, `microphone`, `geolocation`, `clipboardWrite`];
function pe(e) {
  if (!f(e)) return;
  let t = {};
  for (let n of fe) f(e[n]) && (t[n] = {});
  return Object.keys(t).length === 0 ? void 0 : t;
}
var v = (e) => (typeof e == `string` && e.trim() !== `` && e.length <= se ? e : void 0);
function me(e) {
  if (!f(e)) return;
  let t = v(e.attachmentId),
    n = v(e.server),
    r = v(e.tool),
    i = typeof e.resourceUri == `string` && e.resourceUri.length <= ce ? e.resourceUri : void 0;
  if (t === void 0 || n === void 0 || r === void 0 || i === void 0 || !i.startsWith(`ui://`))
    return;
  let a = de(e.csp),
    o = pe(e.permissions);
  return {
    attachmentId: t,
    server: n,
    tool: r,
    resourceUri: i,
    ...(a === void 0 ? {} : { csp: a }),
    ...(o === void 0 ? {} : { permissions: o }),
    ...(typeof e.prefersBorder == `boolean` ? { prefersBorder: e.prefersBorder } : {}),
  };
}
function he(e, t) {
  return (
    e.attachmentId === t.attachmentId &&
    e.server === t.server &&
    e.tool === t.tool &&
    e.resourceUri === t.resourceUri
  );
}
var y = (e) => e.replace(/[^a-zA-Z0-9_-]/g, `_`);
function ge(e) {
  let t = y(e);
  return `mcp__${e.startsWith(`claude.ai `) ? t.replace(/_+/g, `_`).replace(/^_|_$/g, ``) : t}__`;
}
function _e(e, t) {
  return `${ge(e)}${y(t)}`;
}
function ve(e) {
  let t = [];
  return (
    e?.camera && t.push(`camera`),
    e?.microphone && t.push(`microphone`),
    e?.geolocation && t.push(`geolocation`),
    e?.clipboardWrite && t.push(`clipboard-write`),
    t.join(`; `)
  );
}
function ye(e) {
  return Number.isFinite(e) ? Math.round(Math.min(_, Math.max(ie, e))) : 320;
}
function be(e) {
  return `${e.tool.replace(/[^\w.-]+/g, `-`).slice(0, 80) || `app`}.html`;
}
var b = 2e3,
  xe = 2e4,
  Se = 24;
function Ce(e) {
  if (!Array.isArray(e) || e.length === 0 || e.length > Se) return;
  let t = e.flatMap((e) =>
    Array.isArray(e) &&
    e.length === 2 &&
    Number.isInteger(e[0]) &&
    e[0] >= 1 &&
    e[0] <= 1e4 &&
    typeof e[1] == `number` &&
    Number.isFinite(e[1])
      ? [[e[0], T(e[1])]]
      : [],
  );
  return t.length === e.length ? [...t].sort((e, t) => e[0] - t[0]) : void 0;
}
function we(e) {
  if (typeof e != `object` || !e) return;
  let { attachmentId: t, title: n, height: r, heights: i } = e;
  if (
    typeof t != `string` ||
    t.length === 0 ||
    t.length > 256 ||
    typeof n != `string` ||
    typeof r != `number` ||
    !Number.isFinite(r)
  )
    return;
  let a = Ce(i);
  return {
    attachmentId: t,
    title: n.trim().slice(0, 200) || `HTML`,
    height: T(r),
    ...(a === void 0 ? {} : { heights: a }),
  };
}
function x(e, t) {
  return (
    e.attachmentId === t.attachmentId &&
    e.title === t.title &&
    e.height === t.height &&
    (e.heights ?? []).length === (t.heights ?? []).length &&
    (e.heights ?? []).every(([e, n], r) => t.heights?.[r]?.[0] === e && t.heights[r][1] === n)
  );
}
function S(e, t) {
  let n = e.findIndex(([e]) => e >= t),
    r = n === -1 ? e.length - 1 : n,
    i = e[r][0] === t ? r : Math.max(0, r - 1);
  return Math.max(e[i][1], e[r][1]);
}
function C(e, t, n) {
  if (n !== void 0) return Math.min(xe, Math.max(80, Math.ceil(n)));
  let r = e.heights;
  if (r === void 0 || r.length === 0) return T(e.height);
  let i = S(r, 728) > e.height ? e.height : b;
  return T(Math.min(i, S(r, t)));
}
function w(e) {
  return `${
    e
      .replace(/[\\/:*?"<>|\p{Cc}]+/gu, ` `)
      .replace(/\s+/g, ` `)
      .trim()
      .slice(0, 120)
      .trim() || `Page`
  }.html`;
}
function T(e) {
  return Math.min(b, Math.max(80, Math.round(e)));
}
var E = {
    sans: `-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif`,
    mono: `"SF Mono", "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace`,
  },
  D = {
    light: {
      success: `#10b981`,
      successForeground: `#047857`,
      info: `#3b82f6`,
      infoForeground: `#1d4ed8`,
      chart: [`#0d9488`, `#d97706`, `#9333ea`, `#e11d48`, `#65a30d`],
    },
    dark: {
      success: `#10b981`,
      successForeground: `#34d399`,
      info: `#3b82f6`,
      infoForeground: `#60a5fa`,
      chart: [`#2dd4bf`, `#fbbf24`, `#c084fc`, `#fb7185`, `#a3e635`],
    },
  };
function O(e, t, n = E) {
  let r = D[t];
  return {
    appearance: t,
    variables: {
      "--background": e.canvas,
      "--foreground": e.text,
      "--muted": e.muted,
      "--muted-foreground": e.mutedForeground,
      "--card": e.surface,
      "--card-foreground": e.text,
      "--popover": e.surfaceOverlay,
      "--popover-foreground": e.text,
      "--secondary": e.secondary,
      "--secondary-foreground": e.secondaryForeground,
      "--border": e.border,
      "--input": e.input,
      "--ring": e.focus,
      "--primary": e.messageAction,
      "--primary-foreground": e.messageActionForeground,
      "--accent": e.accent,
      "--accent-foreground": e.accentForeground,
      "--accent-surface": e.accentSurface,
      "--accent-surface-foreground": e.accentSurfaceForeground,
      "--destructive": e.error,
      "--destructive-foreground": e.errorForeground,
      "--destructive-surface": e.errorSurface,
      "--warning": e.warning,
      "--warning-foreground": e.warningForeground,
      "--warning-surface": e.warningSurface,
      "--success": r.success,
      "--success-foreground": r.successForeground,
      "--info": r.info,
      "--info-foreground": r.infoForeground,
      "--code-background": e.codeBackground,
      "--code-foreground": e.codeForeground,
      "--chart-1": e.accent,
      ...Object.fromEntries(r.chart.map((e, t) => [`--chart-${t + 2}`, e])),
      "--radius": `0.625rem`,
      "--font-sans": n.sans,
      "--font-mono": n.mono,
    },
  };
}
var k = `ui/notifications/host-context-changed`,
  A = `ui/open-link`,
  j = `ui/notifications/size-changed`,
  M = `t3/notifications/shortcuts`,
  N = `t3/notifications/keydown`,
  P = `t3/notifications/open-image`;
function Te(e) {
  if (typeof e != `object` || !e) return;
  let { jsonrpc: t, method: n, params: r } = e;
  if (t !== `2.0` || n !== j) return;
  let i = typeof r == `object` && r ? r.height : void 0;
  return typeof i == `number` && Number.isFinite(i) && i > 0 ? i : void 0;
}
function Ee(e) {
  if (typeof e != `object` || !e) return;
  let { jsonrpc: t, id: n, method: r, params: i } = e;
  if (
    t !== `2.0` ||
    r !== A ||
    (typeof n != `string` && typeof n != `number`) ||
    typeof i != `object` ||
    !i
  )
    return;
  let { url: a, metaKey: o, ctrlKey: s } = i;
  return typeof a == `string` && /^https?:\/\//i.test(a)
    ? { id: n, url: a, metaKey: o === !0, ctrlKey: s === !0 }
    : void 0;
}
function F(e, t) {
  if (typeof e != `string` || !/^(?:https?:\/\/|data:image\/)/i.test(e)) return;
  let n = typeof t == `string` ? t.trim() : ``,
    r = n.charCodeAt(199),
    i = 200 - (r >= 55296 && r <= 56319);
  return { src: e, name: n.slice(0, i) || `Image` };
}
function De(e) {
  if (typeof e != `object` || !e) return;
  let { jsonrpc: t, method: n, params: r } = e;
  if (t !== `2.0` || n !== P || typeof r != `object` || !r) return;
  let { src: i, name: a, images: o, index: s } = r,
    c = F(i, a);
  if (c === void 0) return;
  let l = [],
    u = -1;
  return (
    Array.isArray(o) &&
      o.forEach((e, t) => {
        if (typeof e != `object` || !e) return;
        let n = F(e.src, e.name);
        n !== void 0 && (t === s && (u = l.length), l.push(n));
      }),
    u >= 0 && l[u]?.src === c.src ? { images: l, index: u } : { images: [c], index: 0 }
  );
}
function Oe(e) {
  if (typeof e != `object` || !e) return;
  let { jsonrpc: t, method: n, params: r } = e;
  if (t !== `2.0` || n !== N || typeof r != `object` || !r) return;
  let { key: i, code: a, metaKey: o, ctrlKey: s, shiftKey: c, altKey: l, repeat: u } = r;
  if (typeof i == `string` && typeof a == `string`)
    return {
      key: i,
      code: a,
      metaKey: o === !0,
      ctrlKey: s === !0,
      shiftKey: c === !0,
      altKey: l === !0,
      repeat: u === !0,
    };
}
function ke(e, t) {
  return { jsonrpc: `2.0`, method: M, params: { shortcuts: e, blocked: t } };
}
function Ae(e) {
  return { jsonrpc: `2.0`, id: e, result: {} };
}
var I = `t3-theme`;
function je(e) {
  return `#${I}=${encodeURIComponent(JSON.stringify(e))}`;
}
function Me(e) {
  return {
    jsonrpc: `2.0`,
    method: k,
    params: { theme: e.appearance, styles: { variables: e.variables } },
  };
}
`${JSON.stringify(`html{box-sizing:border-box;padding:8px;background:var(--background);color:var(--foreground);font-family:var(--font-sans);font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%;scrollbar-width:none}html::-webkit-scrollbar{display:none}body{margin:0}code,kbd,pre,samp{font-family:var(--font-mono)}:where(:focus-visible){outline:2px solid var(--ring)}:focus-visible{outline-width:2px!important;outline-offset:-2px!important}:where(img:not(a[href] img,button img)){cursor:zoom-in}`)}${I}${JSON.stringify(k)}${JSON.stringify(A)}${JSON.stringify(j)}${JSON.stringify(P)}${JSON.stringify(e)}${JSON.stringify(M)}${JSON.stringify(N)}`;
var Ne = 16384,
  Pe = 8192,
  Fe = 256,
  Ie = 100,
  Le = 32,
  Re = 4,
  ze = 128,
  L = new TextEncoder();
function R(e, t, n = 0) {
  if (n > Re || t.remainingNodes-- <= 0) return ((t.exceeded = !0), { failed: !1 });
  if (typeof e == `string`) {
    if (e.length > t.remainingBytes) return ((t.exceeded = !0), { failed: !1 });
    let r = L.encode(e).byteLength;
    if (r > t.remainingBytes) return ((t.exceeded = !0), { failed: !1 });
    t.remainingBytes -= r;
    try {
      return R(JSON.parse(e), t, n + 1);
    } catch {
      return { failed: !1 };
    }
  }
  if (Array.isArray(e)) {
    if (e.length > Le) return ((t.exceeded = !0), { failed: !1 });
    let r,
      i = !1;
    for (let a of e) {
      let e = f(a) ? a.text : void 0,
        o = R(f(e) ? (e.text ?? e) : e, t, n + 1);
      if (((r ??= o.data), (i ||= o.failed), t.exceeded)) break;
    }
    return { ...(r === void 0 ? {} : { data: r }), failed: i };
  }
  if (!f(e)) return { failed: !1 };
  let r =
      e.isError === !0 ||
      e.is_error === !0 ||
      e._tag === `OrchestratorMcpFailure` ||
      e.error != null,
    i = e.structuredContent ?? e.content;
  if (i !== void 0) {
    let e = R(i, t, n + 1);
    return { ...e, failed: r || e.failed };
  }
  return { data: e, failed: r };
}
function z(e) {
  if (!(typeof e != `string` || e.length > Fe || e.trim() === ``)) return Array.from(e).join(``);
}
function B(e) {
  let t = { remainingBytes: Ne, remainingNodes: ze, exceeded: !1 },
    n = R(e, t),
    r = n.failed ? { isError: !0 } : {},
    i = t.exceeded ? void 0 : n.data;
  if (i !== void 0) {
    for (let e of [`threadId`, `messageId`, `taskId`, `scheduledTaskId`]) {
      let t = z(i[e]);
      t !== void 0 && (r[e] = t);
    }
    i.status === `rolled_back` && (r.status = `rolled_back`);
    for (let e of [`linkedCount`, `unlinkedCount`]) {
      let t = i[e];
      typeof t == `number` && Number.isSafeInteger(t) && (r[e] = t);
    }
    typeof i.sentMessage == `string` &&
      i.sentMessage.trim() !== `` &&
      i.sentMessage.length <= 4e3 &&
      (r.sentMessage = i.sentMessage);
    let e = we(i.htmlRender);
    e !== void 0 && (r.htmlRender = e);
    let t = me(i[h]);
    t !== void 0 && (r[h] = t);
    let n = f(i.thread) ? z(i.thread.threadId) : void 0;
    if ((n !== void 0 && (r.thread = { threadId: n }), Array.isArray(i.threads))) {
      let e = i.threads.length <= Ie,
        t = [];
      if (e)
        for (let n of i.threads) {
          if (!f(n)) {
            e = !1;
            break;
          }
          let r = z(n.threadId),
            i = n.status === `rolled_back`;
          if (r === void 0 && !i) {
            e = !1;
            break;
          }
          t.push({
            ...(r === void 0 ? {} : { threadId: r }),
            ...(i ? { status: `rolled_back` } : {}),
          });
        }
      e ? (r.threads = t) : (delete r.threadId, delete r.status);
    }
  }
  let a = () => L.encode(JSON.stringify(r)).byteLength > Pe;
  a() && (delete r.threads, delete r.threadId, delete r.status);
  let o = r[h];
  if (o?.csp !== void 0 && a()) {
    let { csp: e, ...t } = o;
    r[h] = t;
  }
  return (a() && delete r[h], Object.keys(r).length === 0 ? void 0 : r);
}
var V = `execute`;
function Be(e) {
  if (e.toolName !== V && l(e.toolName) !== `html_render`) return;
  let t = B(e.output);
  return t?.isError ? void 0 : t?.htmlRender;
}
function Ve(e) {
  if (e.toolName !== V && l(e.toolName) !== `send_to_user`) return;
  let t = B(e.output);
  return t?.isError ? void 0 : t?.sentMessage;
}
function He(e) {
  let t = B(e.output)?.[h];
  return t !== void 0 &&
    (e.toolName === `${t.server}.${t.tool}` || e.toolName === _e(t.server, t.tool))
    ? t
    : void 0;
}
var Ue =
  /enoent|no such|no files found|not found|commandnotfound|not recognized|cannot (?:find path|be found)|exit/i;
function We(e) {
  return (
    Ue.test(e) &&
    (/file not found|no files found|enoent|no such file|commandnotfoundexception|command not found|is not recognized as the name of a cmdlet|a parameter cannot be found that matches parameter name/i.test(
      e,
    ) ||
      (/cannot find path/i.test(e) && /because it does not exist/i.test(e)) ||
      (/is not recognized/i.test(e) && /the term '/i.test(e)) ||
      /exit(?:ed)? with exit code\s+[1-9]\d*/i.test(e) ||
      /exit code\s*[:\s]\s*[1-9]\d*\b/i.test(e))
  );
}
function H(e) {
  if (!f(e) || e.type !== `image`) return null;
  let t = f(e.source) ? e.source : void 0;
  if (t !== void 0 && t.type !== `base64`) return null;
  let n = t === void 0 ? e.mimeType : t.media_type,
    i = t === void 0 ? e.data : t.data;
  if (typeof n != `string` || !r(n)) return null;
  let a = { mimeType: n.toLowerCase() };
  return typeof i == `string` ? { ...a, data: i } : a;
}
function Ge(e) {
  return Array.isArray(e) ? e : f(e) && Array.isArray(e.content) ? e.content : [e];
}
Math.ceil(n / 3) * 4;
function U(e) {
  let t = [];
  for (let n of Ge(e)) if (H(n) !== null && (t.push(n), t.length === 8)) break;
  return t;
}
function W(e) {
  return U(e).flatMap((e) => H(e) ?? []);
}
function Ke(e) {
  let t =
    (Array.isArray(e.structuredContent) || f(e.structuredContent)) &&
    Object.keys(e.structuredContent).length === 0
      ? void 0
      : e.structuredContent;
  return t != null && W(e.content).length > 0
    ? { content: e.content, structuredContent: t }
    : (t ?? e.content);
}
var qe = 4;
function G(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
function K(e) {
  return G(e) && e.truncated === !0 && typeof e.summary == `string`;
}
function q(e, t, n) {
  if (t > qe) return null;
  if (typeof e == `string`) return e;
  if (Array.isArray(e)) {
    let r = e.map((e) => q(e, t + 1, n));
    return r.every((e) => e !== null)
      ? r.filter((e) => e !== ``).join(`
`)
      : null;
  }
  if (!G(e)) return null;
  if (e.type === `text` && typeof e.text == `string`) return e.text;
  if (e.type === `image`) return n.includes(e) ? `` : `[image]`;
  if (e.type === `resource_link` && typeof e.uri == `string`) return e.uri;
  if (e.type === `resource` && G(e.resource)) {
    let t = e.resource;
    if (typeof t.text == `string`) return t.text;
    if (typeof t.uri == `string`) return t.uri;
  }
  let r = Object.keys(e).filter((e) => e !== `isError` && e !== `is_error`);
  if (r.length === 1 && r[0] === `content`) return q(e.content, t + 1, n);
  if (r.length === 2 && r.includes(`content`) && r.includes(`structuredContent`)) {
    let r = q(e.content, t + 1, n),
      i = Array.isArray(e.content) ? e.content.filter((e) => G(e) && e.type === `image`) : [],
      a = X(e.structuredContent);
    return a !== null && (i.length > 0 || !r?.trim())
      ? [a, q(i, t + 1, n)].filter(Boolean).join(`
`)
      : r?.trim()
        ? r
        : null;
  }
  return null;
}
function J(e) {
  try {
    return JSON.parse(e);
  } catch {
    return;
  }
}
function Je(e) {
  if (J(e) !== void 0) return !0;
  let t = e.trim().split(/\n\s*\n/);
  return t.length > 1 && t.every((e) => J(e) !== void 0);
}
var Ye = /"(?:[^"\\]|\\.)*"|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;
function Y(e) {
  for (let [t] of e.matchAll(Ye)) {
    if (t.startsWith(`"`)) continue;
    let e = Number(t);
    if (!Number.isFinite(e) || (Number.isInteger(e) && !Number.isSafeInteger(e))) return !0;
  }
  return !1;
}
function Xe(e) {
  let t = e.trim();
  if (!/^[[{]/.test(t)) return e;
  let n = J(t);
  if (n !== void 0) return Y(t) ? e : JSON.stringify(n, null, 2);
  let r = t
    .split(`
`)
    .filter((e) => e.trim())
    .map((e) => J(e.trim()));
  return r.some((e) => e === void 0) || Y(t)
    ? e
    : r.map((e) => JSON.stringify(e, null, 2)).join(`

`);
}
function X(e) {
  if (e == null || (typeof e == `string` && !e.trim())) return null;
  let t;
  try {
    t = JSON.stringify(e, null, 2);
  } catch {
    return String(e);
  }
  return t === void 0 || t === `{}` || t === `[]` ? null : t;
}
function Z(e, t = !1, n = U(e)) {
  if (e == null || (t && G(e) && e.type === `image`)) return null;
  let r = q(e, 0, n);
  return r === null ? X(e) : r.trim() ? Xe(r) : null;
}
function Q(e) {
  if (e.command !== void 0)
    return { command: e.command.trim() || null, args: null, argsText: null };
  let t = e.args;
  if (G(t) && !K(t)) {
    let e = Object.entries(t).flatMap(([e, t]) =>
      t === void 0
        ? []
        : [[e, typeof t == `string` && t !== `` ? t : (JSON.stringify(t) ?? String(t))]],
    );
    return { command: null, args: e.length > 0 ? e : null, argsText: null };
  }
  return { command: null, args: null, argsText: Z(t) };
}
function Ze(e) {
  return e.command !== null || e.args !== null || e.argsText !== null;
}
var $ = new Set([`idle`, `pending`, `running`, `waiting`]);
function Qe(e) {
  return $.has(e.status) ? `live` : s(e.updatedAt);
}
function $e(e) {
  switch (e.type) {
    case `command_execution`:
      return e.outputOmitted === !0;
    case `dynamic_tool`:
      return e.outputOmitted === !0 || K(e.input);
    default:
      return !1;
  }
}
function et(e) {
  let t = e.output;
  if (!G(t) || !(`t3McpApp` in t) || !(`result` in t)) return Z(t, e.viewedImagePath !== void 0);
  let n = t.result;
  return Z(G(n) ? Ke(n) : n, !1, []);
}
function tt(e) {
  switch (e.type) {
    case `command_execution`: {
      let t = p(e);
      return t?.trim() ? t : null;
    }
    case `dynamic_tool`:
      return e.outputOmitted === !0 ? null : et(e);
    case `file_search`:
      return e.results?.length
        ? e.results.map((e) =>
            [`${e.fileName}${e.line === void 0 ? `` : `:${e.line}`}`, e.preview?.trim()].filter(
              Boolean,
            ).join(`
`),
          ).join(`
`)
        : null;
    case `web_search`:
      return e.results?.length
        ? e.results.map((e) =>
            [e.title?.trim() || e.url, e.title ? e.url : void 0, e.snippet?.trim()].filter(Boolean)
              .join(`
`),
          ).join(`

`)
        : null;
    default:
      return null;
  }
}
function nt(e) {
  return e.type !== `dynamic_tool` || e.outputOmitted === !0
    ? []
    : W(e.output).map((t, n) => ({
        _tag: `tool-output-image`,
        threadId: e.threadId,
        itemId: e.id,
        index: n,
      }));
}
function rt(e) {
  switch (e.type) {
    case `reasoning`:
      return e.text.trim().length > 0;
    case `command_execution`:
      return (
        Q({ command: e.input }).command !== null ||
        e.outputOmitted === !0 ||
        !!e.output?.trim() ||
        (e.exitCode !== void 0 && e.exitCode !== 0)
      );
    case `file_change`:
    case `checkpoint`:
    case `fork`:
    case `handoff`:
      return !0;
    case `file_search`:
      return (e.results?.length ?? 0) > 0 || !!e.pattern?.trim();
    case `web_search`:
      return (e.results?.length ?? 0) > 0 || (e.patterns?.length ?? 0) > 0;
    case `dynamic_tool`:
      return e.outputOmitted === !0 || Ze(Q({ args: e.input }));
    case `approval_request`:
      return !!e.prompt?.trim();
    case `user_input_request`:
      return e.questions.length > 0;
    case `notification`:
      return !!e.detail?.trim();
    case `system_notice`:
      return e.message.trim().length > 0;
    case `error`:
      return e.failure.message.trim().length > 0;
    case `proposed_plan`:
      return e.markdown.trim().length > 0;
    case `todo_list`:
      return e.steps.length > 0;
    case `subagent`:
      return e.childThreadId !== null;
    default:
      return !1;
  }
}
export {
  ve as A,
  De as C,
  _ as D,
  g as E,
  he as M,
  m as O,
  Te as S,
  Ee as T,
  Ae as _,
  $e as a,
  je as b,
  B as c,
  Ve as d,
  We as f,
  x as g,
  C as h,
  rt as i,
  be as j,
  ye as k,
  Be as l,
  w as m,
  Q as n,
  nt as o,
  E as p,
  Qe as r,
  tt as s,
  Je as t,
  He as u,
  ke as v,
  Oe as w,
  Me as x,
  O as y,
};
