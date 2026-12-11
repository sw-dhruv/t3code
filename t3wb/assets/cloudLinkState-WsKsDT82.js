import { n as e } from "./jsx-runtime-BQExFN_X.js";
import {
  $T as t,
  AE as n,
  Bu as r,
  Eh as i,
  Ff as a,
  Jw as o,
  KT as s,
  Kv as c,
  LC as l,
  Nu as u,
  Qv as d,
  Rf as f,
  Rh as ee,
  SC as p,
  Th as te,
  UT as ne,
  Up as m,
  Uw as re,
  Vm as ie,
  Vw as ae,
  WC as h,
  Wh as g,
  Wv as _,
  Wx as oe,
  Xv as se,
  Xw as v,
  Yv as ce,
  Yx as le,
  Zf as y,
  Zv as ue,
  _C as b,
  _h as de,
  ap as fe,
  bh as pe,
  dC as me,
  dT as x,
  ex as he,
  hv as ge,
  kh as S,
  og as C,
  qv as w,
  rE as T,
  rO as E,
  sC as D,
  sO as O,
  sp as k,
  yC as A,
  yh as j,
} from "./utils-1Y4QGQo8.js";
import "./runtime-CNmq1bNp.js";
import { t as M } from "./runtime-Ds8xo4oH.js";
import { n as N, t as P } from "./publicConfig-XqEWokgX.js";
import { o as F, r as I } from "./session-Ccn5ptHQ.js";
import { R as L } from "./useSettings-DgNTOQW4.js";
var _e = e(),
  ve = class extends A()(`RelayClientInstallConfirmationConflictError`, {
    requestedVersion: b,
    activeVersion: b,
    activeDialogStatus: me([`confirming`, `installing`, `closing`]),
    activeInstallStage: h(_),
  }) {
    get message() {
      return `Cannot confirm relay client installation ${this.requestedVersion}; installation ${this.activeVersion} has dialog status ${this.activeDialogStatus}.`;
    }
  },
  R = { status: `idle` },
  z = R,
  B = null,
  V = new Set();
function H(e) {
  z = e;
  for (let e of V) e();
}
function ye() {
  return z;
}
function be(e) {
  return (
    V.add(e),
    () => {
      V.delete(e);
    }
  );
}
function xe(e) {
  if (z.status !== `idle`) {
    let t = z.status === `closing` ? z.view : z;
    return Promise.reject(
      new ve({
        requestedVersion: e,
        activeVersion: t.version,
        activeDialogStatus: z.status,
        ...(t.status === `installing` ? { activeInstallStage: t.stage } : {}),
      }),
    );
  }
  return (
    H({ status: `confirming`, version: e }),
    new Promise((e) => {
      B = e;
    })
  );
}
function Se(e) {
  if (z.status !== `confirming` || !B) return;
  let t = B;
  ((B = null),
    H(
      e
        ? { status: `installing`, version: z.version, stage: `checking` }
        : { status: `closing`, view: z },
    ),
    t(e));
}
function Ce(e) {
  z.status === `installing` && e.type === `progress` && H({ ...z, stage: e.stage });
}
function we() {
  (B?.(!1),
    (B = null),
    (z.status === `confirming` || z.status === `installing`) && H({ status: `closing`, view: z }));
}
function Te() {
  z.status === `closing` && H(R);
}
function U() {
  return N().relayUrl;
}
var W = class extends A()(`CloudEnvironmentLinkError`, {
    message: b,
    cause: h(D()),
    traceId: h(b),
  }) {},
  Ee = l(W),
  G = (e) => (t) => new W({ message: e, cause: t }),
  De = v(`linkEnvironment.ensureRelayClientAvailable`)(function* (e) {
    let n = yield* y,
      r = yield* n
        .run(e, a(C.cloudGetRelayClientStatus, {}))
        .pipe(x(G(`Could not check relay client availability.`)));
    if (r.status === `available`) return;
    if (r.status === `unsupported`)
      return yield* new W({
        message: `T3 Code cannot install the relay client automatically on ${r.platform}-${r.arch}.`,
      });
    if (
      !(yield* t({
        try: () => xe(r.version),
        catch: G(`Could not confirm relay client installation.`),
      }))
    )
      return yield* new W({ message: `Relay client installation was cancelled.` });
    let i = yield* n
      .runStream(e, f(C.cloudInstallRelayClient, {}).pipe(le((e) => s(() => Ce(e)))))
      .pipe(oe, x(G(`Could not install the relay client.`)), ae(s(we)));
    if (E(i) || i.value.type !== `complete`)
      return yield* new W({
        message: `The relay client install completed without a final status.`,
      });
    let o = i.value.status;
    if (o.status !== `available`)
      return yield* new W({
        message:
          o.status === `unsupported`
            ? `T3 Code cannot install the relay client automatically on ${o.platform}-${o.arch}.`
            : `The relay client is still unavailable after installation.`,
      });
  }),
  Oe = l(p([w, d, se, ce, ue, c]));
function K(e) {
  return (t) => {
    let n = t._tag === `ManagedRelayRequestFailedError` ? t : void 0,
      r = `traceId` in t ? t.traceId : void 0,
      i = (n && ie(n)) ?? t.message;
    return new W({ message: i ? `${e}: ${i}` : e, cause: t, ...(r ? { traceId: r } : {}) });
  };
}
function q(e) {
  return Oe(e) ? e : typeof e != `object` || !e ? null : `cause` in e ? q(e.cause) : null;
}
var J = (e) => (t) => {
  let n = q(t);
  return new W({ message: n ? `${e.replace(/[.:]$/, ``)}: ${n.message}` : e, cause: t });
};
function ke(e) {
  let t = new URL(e);
  return {
    localHttpHost: `127.0.0.1`,
    localHttpPort: Number(t.port || (t.protocol === `https:` ? 443 : 80)),
  };
}
var Ae = `cloudflare_tunnel`;
function je(e) {
  return e.link.environmentId === e.expectedEnvironmentId
    ? e.link.endpoint.providerKind === e.expectedProviderKind
      ? T
      : new W({ message: `Relay returned credentials for a different endpoint provider.` })
    : new W({ message: `Relay returned credentials for a different environment.` });
}
var Me = 6e4,
  Y = (e, t, n) =>
    o(y, (n) => n.run(e.environmentId, fe({ ...t, group: `connect`, timeoutMs: Me }))).pipe(
      x(J(n)),
    ),
  Ne = (e) =>
    o(y, (t) =>
      t.run(
        e.environmentId,
        o(k, (e) => ge(e.prepared)),
      ),
    ).pipe(
      x(J(`Could not reach the environment.`)),
      o(
        O({
          onNone: () => re(new W({ message: `The environment is not connected.` })),
          onSome: ({ httpBaseUrl: e, target: t }) =>
            ne({
              httpBaseUrl: e,
              wsBaseUrl:
                t._tag === `PrimaryConnectionTarget` ? t.wsBaseUrl : e.replace(/^http/, `ws`),
            }),
        }),
      ),
    ),
  X = v(`linkEnvironment.readCloudLinkState`)(function* (e) {
    return yield* Y(
      e.target,
      {
        method: `GET`,
        url: (e) => e.linkState(),
        request: ({ client: e, headers: t }) => e.linkState({ headers: t }),
      },
      `Could not read environment cloud link state.`,
    );
  }),
  Pe = v(`linkEnvironment.checkCloudReachability`)(function* (e) {
    return yield* Y(
      e.target,
      {
        method: `POST`,
        url: (e) => e.checkReachability(),
        request: ({ client: e, headers: t }) => e.checkReachability({ headers: t }),
      },
      `Could not check T3 Connect.`,
    );
  }),
  Fe = v(`linkEnvironment.updateCloudPreferences`)(function* (e) {
    let { target: t, ...n } = e;
    return yield* Y(
      t,
      {
        method: `POST`,
        url: (e) => e.preferences(),
        request: ({ client: e, headers: t }) => e.preferences({ headers: t, payload: n }),
      },
      `Could not update environment cloud preferences.`,
    );
  }),
  Ie = v(`linkEnvironment.unlinkEnvironmentFromCloud`)(function* (e) {
    (yield* Y(
      e.target,
      {
        method: `POST`,
        url: (e) => e.unlink(),
        request: ({ client: e, headers: t }) => e.unlink({ headers: t }),
      },
      `Could not unlink the environment from cloud.`,
    ),
      U() &&
        e.clerkToken &&
        (yield* (yield* m)
          .unlinkEnvironment({ clerkToken: e.clerkToken, environmentId: e.target.environmentId })
          .pipe(
            x(
              K(`Disconnected locally, but T3 Connect did not confirm it removed this environment`),
            ),
          )));
  }),
  Le = `manual`,
  Re = v(`linkEnvironment.linkEnvironmentToCloud`)(function* (e) {
    let t = U();
    if (!t) return yield* new W({ message: `T3CODE_RELAY_URL is not configured.` });
    let n = (e.mode ?? `managed`) === `managed`,
      r = n ? Ae : Le,
      i = yield* m,
      a = yield* Ne(e.target);
    n && (yield* De(e.target.environmentId));
    let o = yield* i
        .createEnvironmentLinkChallenge({
          clerkToken: e.clerkToken,
          payload: {
            notificationsEnabled: !0,
            liveActivitiesEnabled: !0,
            managedTunnelsEnabled: n,
          },
        })
        .pipe(x(K(`${t}/v1/client/environment-link-challenges failed`))),
      s = yield* Y(
        e.target,
        {
          method: `POST`,
          url: (e) => e.linkProof(),
          request: ({ client: e, headers: n }) =>
            e.linkProof({
              headers: n,
              payload: {
                challenge: o.challenge,
                relayIssuer: t,
                endpoint: { ...a, providerKind: r },
                origin: ke(a.httpBaseUrl),
              },
            }),
        },
        `Could not obtain environment link proof.`,
      ),
      c = yield* i
        .linkEnvironment({
          clerkToken: e.clerkToken,
          payload: {
            proof: s,
            notificationsEnabled: !0,
            liveActivitiesEnabled: !0,
            managedTunnelsEnabled: n,
          },
        })
        .pipe(x(K(`${t}/v1/client/environment-links failed`)));
    (yield* je({ expectedEnvironmentId: e.target.environmentId, expectedProviderKind: r, link: c }),
      yield* Y(
        e.target,
        {
          method: `POST`,
          url: (e) => e.relayConfig(),
          request: ({ client: e, headers: n }) =>
            e.relayConfig({
              headers: n,
              payload: {
                relayUrl: t,
                relayIssuer: c.relayIssuer,
                cloudUserId: c.cloudUserId,
                environmentCredential: c.environmentCredential,
                cloudMintPublicKey: c.cloudMintPublicKey,
                endpointRuntime: c.endpointRuntime,
              },
            }),
        },
        `Could not configure environment relay access.`,
      ));
  }),
  Z = de((e) =>
    M.atom(X({ target: { environmentId: e } })).pipe(
      i({ staleTime: 5e3, revalidateOnMount: !0 }),
      te(3e5),
      S(`cloud-link:${e}`),
    ),
  ),
  Q = pe(g(null)).pipe(j, S(`cloud-link:null`));
function ze(e) {
  e && I(e.environmentId, `relay:read`) && u.refresh(Z(e.environmentId));
}
function Be(e) {
  if (!I(e.environmentId, `relay:read`)) return null;
  let t = u.get(Z(e.environmentId));
  return t._tag === `Success` ? t.value : null;
}
function $(e) {
  let t = (0, _e.c)(17),
    i = F(e, he),
    a;
  t[0] === e
    ? (a = t[1])
    : ((a = e === null ? null : { environmentId: e }), (t[0] = e), (t[1] = a));
  let o = a,
    s;
  t[2] !== i || t[3] !== e
    ? ((s = e !== null && P() && i ? Z(e) : Q), (t[2] = i), (t[3] = e), (t[4] = s))
    : (s = t[4]);
  let c = r(s),
    l;
  t[5] === o
    ? (l = t[6])
    : ((l = () => {
        ze(o);
      }),
      (t[5] = o),
      (t[6] = l));
  let u = l,
    d = null;
  if (c._tag === `Failure`) {
    let e;
    t[7] === c.cause ? (e = t[8]) : ((e = n(c.cause)), (t[7] = c.cause), (t[8] = e));
    let r = e;
    d = r instanceof Error ? r.message : `Could not read T3 Connect link state.`;
  }
  let f;
  t[9] === c
    ? (f = t[10])
    : ((f = c._tag === `Failure` ? null : ee(c, Ve)), (t[9] = c), (t[10] = f));
  let p;
  return (
    t[11] !== d || t[12] !== u || t[13] !== c.waiting || t[14] !== f || t[15] !== o
      ? ((p = { data: f, error: d, isPending: c.waiting, refresh: u, target: o }),
        (t[11] = d),
        (t[12] = u),
        (t[13] = c.waiting),
        (t[14] = f),
        (t[15] = o),
        (t[16] = p))
      : (p = t[16]),
    p
  );
}
function Ve() {
  return null;
}
function He() {
  return $(L());
}
export {
  Ee as a,
  Ie as c,
  ye as d,
  Se as f,
  Pe as i,
  Fe as l,
  $ as n,
  Re as o,
  be as p,
  He as r,
  X as s,
  Be as t,
  Te as u,
};
