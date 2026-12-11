import {
  $T as e,
  Eh as t,
  Mn as n,
  Nu as r,
  Xw as i,
  ax as a,
  bh as o,
  kh as s,
  kn as c,
  nw as l,
  ox as u,
  sC as d,
  yC as f,
  yh as p,
} from "./utils-1Y4QGQo8.js";
import { n as m, o as h } from "./hostedPairing-U-7v29Ak.js";
import { f as g, o as _ } from "./desktopUpdate.logic-DUnHLlTN.js";
var v = 3e4,
  y = class extends f()(`DesktopWslStateUnavailableError`, {}) {
    get message() {
      return `Desktop WSL state is unavailable.`;
    }
  },
  b = class extends f()(`DesktopWslStateLoadError`, { cause: d() }) {
    get message() {
      return `Failed to load WSL state.`;
    }
  };
function x() {
  return typeof window > `u` ? void 0 : window.desktopBridge;
}
function S(n) {
  let r = i(`loadDesktopWslState`)(function* () {
    let t = n();
    return t
      ? yield* e({ try: () => t.getWslState(), catch: (e) => new b({ cause: e }) })
      : yield* new y();
  });
  return o(r()).pipe(t({ staleTime: v, revalidateOnMount: !0 }), p, s(`desktop:wsl-state:load`));
}
var C = S(x);
function w() {
  r.refresh(C);
}
function T(e, t) {
  let r = new URL(e);
  return ((r.pathname = `/pair`), n(r, t).toString());
}
function E(e, t) {
  return new URL(e).protocol === `https:` ? m({ host: e, token: t }) : null;
}
function D(e, t, n) {
  let r = (e) => e.filter((e) => e !== t);
  if (!n) return t === `terminal:read` ? r(e).filter((e) => e !== a) : r(e);
  let i = [...r(e), t];
  return t === `terminal:operate` && !i.includes(`terminal:read`) ? [...i, u] : i;
}
function O(e) {
  return e === null || e.some((e) => !e.current);
}
function k(e) {
  return e.status !== `unavailable` && e.reachability !== `loopback`;
}
function A(e) {
  return e && e.mode !== `network-accessible` && !e.tailscaleServeEnabled
    ? `Turn on Network access to detect Tailscale.`
    : `Start Tailscale to set up HTTPS access through MagicDNS.`;
}
function j(e, t, n) {
  if (!e) return null;
  if (!n) return e.httpBaseUrl;
  try {
    let n = new URL(e.httpBaseUrl);
    return ((n.port = String(t)), n.toString().replace(/\/$/u, ``));
  } catch {
    return e.httpBaseUrl;
  }
}
function M(e) {
  let { state: t, error: n } = e;
  return t ? t.available || t.enabled || t.wslOnly : n !== null;
}
function N(e) {
  if (!e) return `Up to date`;
  if (e.status === `downloading`)
    return e.availableVersion ? `Downloading update ${e.availableVersion}` : `Downloading update`;
  let t = g(e);
  if (
    t === `install` ||
    e.status === `downloaded` ||
    (e.status === `checking` && e.downloadedVersion !== null)
  ) {
    let t = _(e);
    return t ? `Update ${t} downloaded` : `Update downloaded`;
  }
  return t === `download`
    ? e.availableVersion
      ? `Update ${e.availableVersion} available`
      : `Update available`
    : `Up to date`;
}
function P(e, t, n) {
  return (
    (t === null ? void 0 : e.find((e) => e.id === t)) ??
    (n === null ? void 0 : e.find((e) => e.preferenceKey === n)) ??
    e.find((e) => e.qrShareable) ??
    e[0] ??
    null
  );
}
async function F(e) {
  let { bridge: t, mode: n, nextDistro: r, persistedDistro: i } = e;
  return (
    await t.setWslOnly(n === `wsl-only`),
    i !== r && (await t.setWslDistro(r)),
    await t.setWslBackendEnabled(!0)
  );
}
var I = new Intl.DateTimeFormat(void 0, { dateStyle: `medium`, timeStyle: `short` });
function L(e) {
  let t = new Date(e);
  return Number.isNaN(t.getTime()) ? e : I.format(t);
}
function ee(e) {
  let t = e.host.trim();
  if (t.length === 0) throw Error(`SSH host or alias is required.`);
  let n = t,
    r = e.username.trim() || null,
    i = null,
    a = n.lastIndexOf(`@`);
  if (a > 0) {
    let e = n.slice(0, a).trim();
    ((n = n.slice(a + 1).trim()), !r && e.length > 0 && (r = e));
  }
  let o = /^\[([^\]]+)\](?::(\d+))?$/u.exec(n);
  if (o) ((n = o[1].trim()), o[2] && (i = Number.parseInt(o[2], 10)));
  else {
    let e = n.split(`:`);
    e.length === 2 &&
      /^\d+$/u.test(e[1] ?? ``) &&
      ((n = e[0].trim()), (i = Number.parseInt(e[1], 10)));
  }
  let s = e.port.trim();
  if ((s.length > 0 && (i = /^\d+$/u.test(s) ? Number.parseInt(s, 10) : NaN), n.length === 0))
    throw Error(`SSH host or alias is required.`);
  if (i !== null && (!Number.isInteger(i) || i <= 0 || i > 65535))
    throw Error(`SSH port must be between 1 and 65535.`);
  return { alias: n, hostname: n, username: r, port: i };
}
function R(e) {
  let t = e.trim();
  if (!t) return null;
  try {
    let e = /^[a-zA-Z][a-zA-Z\d+.-]*:\/\//u.test(t) || t.startsWith(`//`) ? t : `https://${t}`,
      n = new URL(e, window.location.origin),
      r = h(n);
    if (r) return { host: r.host, pairingCode: r.token };
    let i = c(n);
    return i ? { host: n.origin, pairingCode: i } : null;
  } catch {
    return null;
  }
}
function z(e) {
  let t = R(e.host);
  if (t) return t;
  let n = e.host.trim(),
    r = e.pairingCode.trim();
  if (!n) throw Error(`Enter a backend host.`);
  if (!r) throw Error(`Enter a pairing code.`);
  return { host: n, pairingCode: r };
}
function B(e) {
  let t = `Failed to connect SSH host.`;
  return (
    (e instanceof Error ? e.message : t)
      .replace(/^Error invoking remote method 'desktop:ensure-ssh-environment':\s*/u, ``)
      .replace(/^Ssh[A-Za-z]+Error:\s*/u, ``)
      .trim() || t
  );
}
function V(e) {
  return [...e].toSorted(
    (e, t) => new Date(t.createdAt).getTime() - new Date(e.createdAt).getTime(),
  );
}
function H(e, t) {
  return [
    `${e.length} ${e.length === 1 ? `client` : `clients`}`,
    t.length > 0 ? `${t.length} ${t.length === 1 ? `pairing link` : `pairing links`}` : null,
  ]
    .filter((e) => e !== null)
    .join(` · `);
}
function U(e) {
  return [...e].toSorted((e, t) =>
    e.current === t.current
      ? e.connected === t.connected
        ? new Date(t.issuedAt).getTime() - new Date(e.issuedAt).getTime()
        : e.connected
          ? -1
          : 1
      : e.current
        ? -1
        : 1,
  );
}
function W(e) {
  return {
    ...e,
    scopes: e.permissions ?? e.scopes,
    createdAt: l(e.createdAt),
    expiresAt: l(e.expiresAt),
  };
}
function G(e) {
  return {
    ...e,
    scopes: e.permissions ?? e.scopes,
    issuedAt: l(e.issuedAt),
    expiresAt: l(e.expiresAt),
    lastConnectedAt: e.lastConnectedAt === null ? null : l(e.lastConnectedAt),
  };
}
function K(e, t) {
  let n = e.filter((e) => e.status !== `unavailable`);
  if (t) {
    let e = n.find((e) => Y(e) === t);
    if (e) return e;
  }
  return (
    n.find((e) => e.isDefault) ??
    n.find((e) => e.reachability !== `loopback`) ??
    n.find((e) => e.compatibility.hostedHttpsApp === `compatible`) ??
    null
  );
}
function q(e) {
  return (
    e.authPolicy === `remote-reachable` ||
    (e.authPolicy === `loopback-browser` && (e.directEndpoints?.length ?? 0) > 0)
  );
}
function J(e) {
  return e.id.startsWith(`tailscale-magicdns:`);
}
function Y(e) {
  if (e.id.startsWith(`desktop-loopback:`)) return `desktop-core:loopback:http`;
  if (e.id.startsWith(`desktop-lan:`)) return `desktop-core:lan:http`;
  if (e.id.startsWith(`tailscale-ip:`)) return `tailscale:ip:http`;
  if (J(e)) return `tailscale:magicdns:https`;
  let t = `unknown`;
  try {
    t = new URL(e.httpBaseUrl).protocol.replace(/:$/u, ``);
  } catch {}
  return `${e.provider.id}:${e.reachability}:${t}:${e.label}`;
}
function X(e, t) {
  return e.compatibility.hostedHttpsApp === `compatible`
    ? (E(e.httpBaseUrl, t) ?? T(e.httpBaseUrl, t))
    : T(e.httpBaseUrl, t);
}
function Z(e) {
  let t = new URL(`/pair`, window.location.href);
  return n(t, e).toString();
}
function Q(e) {
  try {
    let t = new URL(e);
    return t.pathname === `/pair` && t.searchParams.has(`host`);
  } catch {
    return !1;
  }
}
function $(e, t) {
  if (Q(t)) return `Opens the hosted app, no install needed`;
  switch (e.reachability) {
    case `lan`:
      return `Devices on the same network`;
    case `private-network`:
      return `Devices on your private network`;
    case `public`:
      return `Reachable from anywhere`;
    case `loopback`:
      return `Clients on this machine`;
  }
}
function te(e) {
  let t = (t) => e.environments.some((e) => e.environmentId === t);
  return t(e.selected)
    ? e.selected
    : t(e.primaryEnvironmentId)
      ? e.primaryEnvironmentId
      : ((e.environments.find((e) => e.connected) ?? e.environments[0])?.environmentId ?? null);
}
function ne({ client: e }) {
  return e?.label ?? e?.os ?? e?.browser ?? `this device`;
}
function re({ client: e }) {
  let t = [e?.label, e?.os, e?.browser, e?.ipAddress].filter(
    (e) => typeof e == `string` && e.length > 0,
  );
  return t.length > 0 ? [...new Set(t)].join(` · `) : `Unknown device`;
}
export {
  D as A,
  K as C,
  H as D,
  V as E,
  E as M,
  C as N,
  G as O,
  w as P,
  j as S,
  U as T,
  z as _,
  Y as a,
  Z as b,
  B as c,
  q as d,
  J as f,
  R as g,
  ee as h,
  re as i,
  T as j,
  W as k,
  Q as l,
  A as m,
  O as n,
  $ as o,
  M as p,
  ne as r,
  L as s,
  F as t,
  k as u,
  te as v,
  P as w,
  N as x,
  X as y,
};
