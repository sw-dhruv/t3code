import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import {
  AD as n,
  Nu as r,
  Rp as i,
  Tf as a,
  VT as o,
  Xw as s,
  Zw as c,
  cx as l,
  dC as u,
  dT as d,
  hv as f,
  ip as p,
  qp as m,
  rO as h,
  sC as g,
  sf as _,
  sp as v,
  uT as y,
  vp as b,
  wD as x,
  yC as S,
} from "./utils-1Y4QGQo8.js";
import { t as C } from "./runtime-Ds8xo4oH.js";
var w = e(t(), 1);
function T() {
  return (0, w.useSyncExternalStore)(b.subscribe, b.getSnapshot, b.getSnapshot);
}
var E = 8e3,
  D = `T3 Code link`,
  O = `App sign-in`,
  k = class extends S()(`PeerPairingCodeError`, {
    reason: u([`not_allowed`, `unavailable`]),
    cause: g(),
  }) {
    get message() {
      return this.reason === `not_allowed`
        ? `Your session there cannot create pairing codes. Paste a code from there instead.`
        : `Could not get a pairing code from there. Paste a code from there instead.`;
    }
  },
  A = s(`clientRuntime.state.mintPairingCredential`)(function* (e, t) {
    let n = yield* o(m),
      r = yield* o(i);
    return yield* p({
      prepared: e,
      signer: n,
      remoteAuthorization: r,
      group: `auth`,
      method: `POST`,
      url: (e) => e.pairingCredential(),
      timeoutMs: E,
      request: ({ client: e, headers: n }) => e.pairingCredential({ headers: n, payload: t }),
    }).pipe(
      d(
        (e) =>
          new k({
            reason:
              e._tag === `EnvironmentScopeRequiredError` ||
              e._tag === `EnvironmentOperationForbiddenError`
                ? `not_allowed`
                : `unavailable`,
            cause: e,
          }),
      ),
    );
  }),
  j = c(function* (e) {
    let t = yield* v,
      n = yield* f(t.prepared);
    return h(n)
      ? yield* new k({ reason: `unavailable`, cause: `The environment is not connected.` })
      : yield* A(n.value, e);
  });
function M(e) {
  return _(e, {
    label: `environment-data:peer-pairing-code:mint`,
    execute: (e) => j({ label: D, scopes: l(e) }).pipe(y((e) => e.credential)),
  });
}
function N(e) {
  return _(e, {
    label: `environment-data:mcp-approval-code:mint`,
    execute: (e) => j({ label: O, access: e }),
  });
}
var P = M(C),
  F = N(C);
async function I(e, t) {
  let i = await P.run(r, { environmentId: e, input: t });
  return i._tag === `Success` ? n(i.value) : x(a(i));
}
async function L(e, t) {
  let i = await F.run(r, { environmentId: e, input: t });
  return i._tag === `Success` ? n(i.value) : x(a(i));
}
export { I as n, T as r, L as t };
