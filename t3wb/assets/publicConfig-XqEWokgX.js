import { WC as e, Zp as t, _C as n, dC as r, sC as i, uC as a, yC as o } from "./utils-1Y4QGQo8.js";
var s = r([`pk_test`, `pk_live`, `unknown`]),
  c = class extends o()(`ClerkPublishableKeyDecodeError`, { keyPrefix: s, cause: i() }) {
    get message() {
      return `Failed to decode Clerk publishable key (${this.keyPrefix}).`;
    }
  },
  l = class extends o()(`ClerkPublishableKeyFrontendApiError`, {
    keyPrefix: s,
    frontendApi: n,
    reason: r([`empty`, `contains-path`, `invalid-url`]),
    cause: e(i()),
  }) {
    get message() {
      return `Invalid Clerk frontend API decoded from publishable key (${this.keyPrefix}; ${this.reason}).`;
    }
  };
function u(e) {
  let t = e.startsWith(`pk_test_`) ? `pk_test` : e.startsWith(`pk_live_`) ? `pk_live` : `unknown`,
    n = e.split(`_`).slice(2).join(`_`),
    r;
  try {
    r = globalThis.atob(n).replace(/\$$/u, ``);
  } catch (e) {
    throw new c({ keyPrefix: t, cause: e });
  }
  if (r.length === 0) throw new l({ keyPrefix: t, frontendApi: r, reason: `empty` });
  if (r.includes(`/`)) throw new l({ keyPrefix: t, frontendApi: r, reason: `contains-path` });
  let i = `https://${r}`;
  try {
    return { hostname: new URL(i).hostname, url: i };
  } catch (e) {
    throw new l({ keyPrefix: t, frontendApi: r, reason: `invalid-url`, cause: e });
  }
}
function d(e) {
  return u(e).url;
}
function f(e) {
  return u(e).hostname;
}
function p(e) {
  return { template: e, skipCache: !0 };
}
var m = class extends o()(`CloudPublicConfigMissingError`, {
  key: a(`T3CODE_CLERK_JWT_TEMPLATE`),
}) {
  get message() {
    return `${this.key} is not configured.`;
  }
};
function h(e) {
  return e?.trim() || null;
}
function g(e) {
  try {
    let t = new URL(e);
    return t.protocol === `https:` ? t.toString() : null;
  } catch {
    return null;
  }
}
function _() {
  return {
    clerkPublishableKey: h(``),
    clerkJwtTemplate: h(``),
    relayUrl: t(``),
    relayTracing: { tracesUrl: g(``), tracesDataset: h(``), tracesToken: h(``) },
  };
}
function v() {
  if (typeof window < `u` && window.desktopBridge?.getRelayTelemetryEnabled() === !1) return null;
  let { relayTracing: e } = _();
  return e.tracesUrl && e.tracesDataset && e.tracesToken
    ? { tracesUrl: e.tracesUrl, tracesDataset: e.tracesDataset, tracesToken: e.tracesToken }
    : null;
}
function y() {
  let e = _();
  if (!e.clerkPublishableKey || !e.clerkJwtTemplate || !e.relayUrl) return !1;
  if (
    typeof window > `u` ||
    window.desktopBridge !== void 0 ||
    !e.clerkPublishableKey.startsWith(`pk_live_`)
  )
    return !0;
  try {
    let t = f(e.clerkPublishableKey).replace(/^clerk\./u, ``),
      { hostname: n, protocol: r, port: i } = window.location;
    return r === `https:` && i === `` && (n === t || n.endsWith(`.${t}`));
  } catch {
    return !1;
  }
}
function b() {
  let { clerkJwtTemplate: e } = _();
  if (!e) throw new m({ key: `T3CODE_CLERK_JWT_TEMPLATE` });
  return p(e);
}
export { h as a, v as i, _ as n, d as o, b as r, y as t };
