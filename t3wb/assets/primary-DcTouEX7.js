import {
  Jv as e,
  Jw as t,
  LC as n,
  Nn as r,
  WC as i,
  _C as a,
  dC as o,
  f_ as s,
  hC as c,
  kn as l,
  of as u,
  pf as d,
  sC as f,
  yC as p,
  yx as m,
} from "./utils-1Y4QGQo8.js";
import { g as h, n as g } from "./runtime-CNmq1bNp.js";
import { Wt as _, t as v } from "./runtime-Ds8xo4oH.js";
var y = u(),
  b = d(v, {
    label: `web:connection:connect-pairing`,
    scheduler: y,
    concurrency: { mode: `singleFlight`, key: (e) => JSON.stringify(e) },
    execute: (e) => _.pipe(t((t) => t.registerPairing(e))),
  }),
  x = d(v, {
    label: `web:connection:connect-ssh`,
    scheduler: y,
    concurrency: { mode: `serial`, key: (e) => JSON.stringify(e.target) },
    execute: (e) => _.pipe(t((t) => t.registerSsh(e))),
  }),
  S = o([
    `fetch-session-state`,
    `exchange-bootstrap-credential`,
    `fetch-environment-descriptor`,
    `create-pairing-credential`,
    `list-pairing-links`,
    `revoke-pairing-link`,
    `list-client-sessions`,
    `revoke-client-session`,
    `revoke-other-client-sessions`,
  ]),
  C = class e extends p()(`PrimaryEnvironmentRequestError`, {
    operation: S,
    status: c,
    pairingLinkId: i(a),
    sessionId: i(a),
    cause: f(),
  }) {
    static fromCause(t) {
      let n = z(t.cause) ?? 500;
      return new e({
        operation: t.operation,
        status: n,
        ...(t.pairingLinkId === void 0 ? {} : { pairingLinkId: t.pairingLinkId }),
        ...(t.sessionId === void 0 ? {} : { sessionId: t.sessionId }),
        cause: t.cause,
      });
    }
    get message() {
      return `Primary environment request failed during ${this.operation} (HTTP ${this.status}).`;
    }
  },
  w = n(C),
  T = class extends p()(`PrimaryEnvironmentPairingCredentialRejectedError`, {
    providedLength: c,
    cause: f(),
  }) {
    get message() {
      return `Invalid pairing token. Check the token and try again.`;
    }
  },
  E = class extends p()(`PrimaryEnvironmentAuthSessionTimeoutError`, {
    timeoutMs: c,
    elapsedMs: c,
  }) {
    get message() {
      return `Timed out waiting for authenticated session after bootstrap.`;
    }
  },
  D = class extends p()(`PrimaryEnvironmentPairingCredentialRequiredError`, { providedLength: c }) {
    get message() {
      return `Enter a pairing token to continue.`;
    }
  },
  O = n(e),
  k = null,
  A = null,
  j = !1,
  M = 2e3,
  N = 100;
function P() {
  return l(new URL(window.location.href));
}
function F() {
  let e = new URL(window.location.href),
    t = r(e);
  t.toString() !== e.toString() &&
    window.history.replaceState(window.history.state, document.title, t.toString());
}
function I() {
  let e = P();
  return e ? (F(), e) : null;
}
function L() {
  let e = (window.desktopBridge?.getLocalEnvironmentBootstraps() ?? []).find((e) => e.id === s);
  return typeof e?.bootstrapToken == `string` && e.bootstrapToken.length > 0
    ? e.bootstrapToken
    : null;
}
async function R() {
  return K(async () => {
    try {
      return await g(h.pipe(t((e) => e.auth.session({ headers: {} }))));
    } catch (e) {
      throw C.fromCause({ operation: `fetch-session-state`, cause: e });
    }
  });
}
function z(e) {
  return O(e) ? B(e) : m(e) && e.response !== void 0 ? e.response.status : null;
}
function B(e) {
  switch (e._tag) {
    case `EnvironmentRequestInvalidError`:
      return 400;
    case `EnvironmentAuthInvalidError`:
      return 401;
    case `EnvironmentScopeRequiredError`:
    case `EnvironmentOperationForbiddenError`:
    case `EnvironmentConnectApprovalPendingError`:
      return 403;
    case `EnvironmentResourceNotFoundError`:
      return 404;
    case `EnvironmentInternalError`:
      return 500;
  }
}
async function V(e) {
  return K(async () => {
    try {
      return await g(h.pipe(t((t) => t.auth.browserSession({ payload: { credential: e } }))));
    } catch (t) {
      throw O(t) && t._tag === `EnvironmentAuthInvalidError` && t.reason === `invalid_credential`
        ? new T({ providedLength: e.length, cause: t })
        : C.fromCause({ operation: `exchange-bootstrap-credential`, cause: t });
    }
  });
}
async function H() {
  let e = Date.now();
  for (;;) {
    let t = await R();
    if (t.authenticated) return t;
    let n = Date.now() - e;
    if (n >= M) throw new E({ timeoutMs: M, elapsedMs: n });
    await q(N);
  }
}
var U = new Set([502, 503, 504]),
  W = 15e3,
  G = 500;
async function K(e) {
  let t = Date.now();
  for (;;)
    try {
      return await e();
    } catch (e) {
      if (!J(e) || Date.now() - t >= W) throw e;
      await q(G);
    }
}
function q(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
function J(e) {
  return w(e)
    ? U.has(e.status) || Y(e.cause)
    : e instanceof TypeError || (e instanceof DOMException && e.name === `AbortError`);
}
function Y(e) {
  return m(e) && e.reason._tag === `TransportError`;
}
async function X(e) {
  let t = await R();
  if (t.authenticated && !e) return { status: `authenticated` };
  let n = e ?? L();
  if (!n) return { status: `requires-auth`, auth: t.auth };
  try {
    return (await V(n), await H(), { status: `authenticated` });
  } catch (e) {
    return {
      status: `requires-auth`,
      auth: t.auth,
      errorMessage: e instanceof Error ? e.message : `Authentication failed.`,
    };
  }
}
async function Z(e) {
  let t = e.trim();
  if (!t) throw new D({ providedLength: e.length });
  ((A = null), await V(t), await H(), (A = { status: `authenticated` }), (k = null), (j = !1), F());
}
async function Q() {
  if ((window.location.pathname.replace(/\/+$/, ``) === `/pair` ? P() && (j = !0) : (j = !1), j))
    return { status: `requires-auth`, auth: (await R()).auth };
  let e = I(),
    t = k;
  if (e) A = null;
  else {
    if (t) return t;
    if (A?.status === `authenticated`) return A;
  }
  let n = t ? t.catch(() => void 0).then(() => ((A = null), X(e))) : X(e);
  return (
    (k = n),
    n
      .then((e) => (k === n && e.status === `authenticated` && (A = e), e))
      .finally(() => {
        k === n && (k = null);
      })
  );
}
export { b as a, Z as i, Q as n, x as o, F as r, P as t };
