import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n } from "./jsx-runtime-BQExFN_X.js";
import {
  Bu as r,
  KT as i,
  RD as a,
  Vb as o,
  Vg as s,
  _h as c,
  aw as l,
  bh as u,
  kh as d,
  lf as f,
  lm as p,
  nO as m,
  og as h,
  rm as g,
  tw as _,
  uf as v,
  xm as y,
} from "./utils-1Y4QGQo8.js";
import { t as b } from "./runtime-Ds8xo4oH.js";
import { O as x } from "./toast-C60W5nmw.js";
import { c as S } from "./session-Ccn5ptHQ.js";
import { n as C } from "./query-DMRAeGKJ.js";
import { t as w } from "./use-atom-command-BASHMMfv.js";
import { I as T, N as ee, V as E } from "./useSettings-DgNTOQW4.js";
var D = n(),
  O = (e) => e?.environment.capabilities.peerLinks === !0 && e.settings.linkedEnvironmentsEnabled;
function k(e) {
  let t = new Map(e.environments.map((e) => [e.environmentId, e.label]));
  return new Map(
    e.links.flatMap((e) =>
      e.status === `expired` ? [] : [[e.environmentId, t.get(e.environmentId) ?? e.label]],
    ),
  );
}
var A = (e) => e.requestedAccess ?? `approval-required`,
  j = (e) => {
    try {
      return new URL(e);
    } catch {
      return;
    }
  },
  M = (e) => {
    let t = j(e);
    return t?.protocol === `http:` || t?.protocol === `https:` ? t.origin : void 0;
  },
  N = (e) => M(e) ?? e.trim(),
  P = (e) => (e.url === void 0 ? `a machine` : N(e.url)),
  F = (e) => {
    let t = j(e)?.hostname;
    return t !== void 0 && y(t);
  };
function I(e) {
  let t = new Set(e.links.flatMap((e) => (e.status === `expired` ? [] : [e.environmentId]))),
    n = e.environments
      .filter((t) => t.environmentId !== e.threadEnvironmentId)
      .map((n) => {
        let r = (n.serverConfig?.directEndpoints ?? []).map((e) => e.httpBaseUrl),
          i = g(n.entry).flatMap((e) => {
            let t = e.target._tag === `RelayConnectionTarget` ? null : p(e);
            return t === null ? [] : [t];
          }),
          a = e.connect.get(n.environmentId)?.environment.endpoint;
        return {
          environmentId: n.environmentId,
          label: n.entry.target.label,
          machine: s(n.serverConfig),
          connected: n.connection.phase === `connected`,
          connectOnly: !1,
          linked: t.has(n.environmentId),
          urls: [...new Set([...r, ...i, ...(a === void 0 ? [] : [a.httpBaseUrl])])].filter(
            (e) => !F(e),
          ),
        };
      }),
    r = new Set(n.map((e) => e.environmentId)),
    i = [...e.connect.values()]
      .filter(
        ({ environment: t }) =>
          t.environmentId !== e.threadEnvironmentId && !r.has(t.environmentId),
      )
      .map(({ environment: e, status: n }) => {
        let r = m(n)?.descriptor;
        return {
          environmentId: e.environmentId,
          label: e.label,
          machine: s(r === void 0 ? null : { environment: r }),
          connected: !1,
          connectOnly: !0,
          linked: t.has(e.environmentId),
          urls: [e.endpoint.httpBaseUrl].filter((e) => !F(e)),
        };
      });
  return [...n, ...i];
}
var L = (e) =>
    ` ${e
      .toLowerCase()
      .split(/[^\p{L}\p{N}]+/u)
      .join(` `)
      .trim()} `,
  R = 4,
  z = (e, t) => {
    let n = e.trim().toLowerCase(),
      r = t
        .trim()
        .toLowerCase()
        .replace(/^(?:my|our|the)\s+/, ``);
    return n === r ? 0 : n.startsWith(r) ? 1 : n.includes(r) ? 2 : L(r).includes(L(n)) ? 3 : R;
  };
function B(e, t) {
  return t === void 0 || t.trim().length === 0
    ? e
    : e
        .map((e, n) => ({ machine: e, index: n, rank: z(e.label, t) }))
        .sort((e, t) => e.rank - t.rank || e.index - t.index)
        .map(({ machine: e }) => e);
}
function V(e, t) {
  if (e.environmentId !== void 0) return e.environmentId;
  if (e.hint === void 0) return null;
  let [n] = B(t, e.hint);
  return n !== void 0 && z(n.label, e.hint) < R ? n.environmentId : null;
}
var H = `another-address`;
function U(e, t, n) {
  let r = e.url === void 0 ? void 0 : M(e.url),
    [i, ...a] = r === void 0 ? [] : t.filter((e) => e.urls.some((e) => M(e) === r)),
    o =
      e.url === void 0
        ? (e.environmentId ?? n)
        : i !== void 0 && a.length === 0
          ? i.environmentId
          : H;
  if (o === null) return { kind: `none` };
  if (o === `another-address`) return { kind: `address` };
  let s = t.find((e) => e.environmentId === o);
  return {
    kind: `machine`,
    environmentId: s?.environmentId ?? o,
    label: s?.label ?? P(e),
    urls: s?.urls ?? [],
    linked: s?.linked ?? !1,
  };
}
function W(e, t, n) {
  switch (e.linkStatus) {
    case `pending`:
      return t === `local`
        ? { kind: `pending` }
        : { kind: `pending-elsewhere`, label: `Waiting for an answer in the original thread` };
    case `linked`:
      return {
        kind: `answered`,
        outcome: `linked`,
        label: `Linked ${e.linkedLabel ?? P(e)}${e.linkedAccess === void 0 ? `` : ` · ${n(e.linkedAccess)}`}`,
      };
    case `declined`:
      return { kind: `answered`, outcome: `declined`, label: `Declined` };
    case `failed`:
      return {
        kind: `answered`,
        outcome: `failed`,
        label: `Could not link: ${e.failure ?? `the other environment refused`}`,
      };
    case `cancelled`:
      return { kind: `answered`, outcome: `ended`, label: `Request ended` };
  }
}
function G(e, t) {
  let n = { threadId: e.threadId, turnItemId: e.id };
  if (t.type !== `link`) return { ...n, answer: t };
  let r = t.pairingCode.trim();
  if (r.length === 0) return null;
  let { target: i } = t;
  if (`url` in i) {
    let e = i.url.trim();
    return e.length === 0
      ? null
      : { ...n, answer: { type: `link`, urls: [e], access: t.access, pairingCode: r } };
  }
  let [a, ...o] = i.urls;
  return a === void 0
    ? null
    : {
        ...n,
        answer: {
          type: `link`,
          environmentId: i.environmentId,
          label: i.label,
          urls: [a, ...o],
          access: t.access,
          pairingCode: r,
        },
      };
}
var K = new Set([`PeerLinkRequestError`, `EnvironmentAuthorizationError`, `PeerPairingCodeError`]);
function q(e) {
  return typeof e == `object` &&
    e &&
    `_tag` in e &&
    typeof e._tag == `string` &&
    K.has(e._tag) &&
    `message` in e &&
    typeof e.message == `string` &&
    e.message.trim().length > 0
    ? e.message
    : `Could not answer the request. Try again.`;
}
function J(e) {
  let t = v(e, {
    label: `environment-data:peer-links:list`,
    tag: h.peerLinksList,
    staleTimeMs: 1e4,
  });
  return {
    list: t,
    link: f(e, {
      label: `environment-data:peer-links:link`,
      tag: h.peerLinksLink,
      onSuccess: ({ environmentId: e }, n) =>
        i(() => n.refresh(t({ environmentId: e, input: {} }))),
    }),
    unlink: f(e, {
      label: `environment-data:peer-links:unlink`,
      tag: h.peerLinksUnlink,
      onSuccess: ({ environmentId: e }, n) =>
        i(() => n.refresh(t({ environmentId: e, input: {} }))),
    }),
    answerRequest: f(e, {
      label: `environment-data:peer-links:answer-request`,
      tag: h.peerLinksAnswerRequest,
      concurrency: {
        mode: `singleFlight`,
        key: ({ environmentId: e, input: t }) => JSON.stringify([e, t.threadId, t.turnItemId]),
      },
      onSuccess: ({ environmentId: e }, n) =>
        i(() => n.refresh(t({ environmentId: e, input: {} }))),
    }),
  };
}
var Y = 5;
function X(e, t) {
  if (e.status === `expired` || l(e.expiresAt, t)) return { kind: `expired` };
  if (e.status === `unreachable`) return { kind: `unreachable`, detail: e.lastError };
  if (e.lastError !== null) return { kind: `failing`, detail: e.lastError };
  let n = Math.ceil(a(_(t, e.expiresAt)));
  return { kind: `reachable`, expiresInDays: n <= Y ? n : null };
}
var Z = e(t(), 1),
  Q = J(b),
  $ = c((e) => u((t) => O(t(x.serverConfigsAtom).get(e))).pipe(d(`peer-links:offered:${e}`))),
  te = u(!1).pipe(d(`peer-links:offered:none`));
function ne(e) {
  let t = (0, D.c)(11),
    n;
  t[0] === e ? (n = t[1]) : ((n = e === null ? te : $(e)), (t[0] = e), (t[1] = n));
  let i = r(n),
    a = ee(),
    o;
  t[2] !== e || t[3] !== i
    ? ((o = i && e !== null ? Q.list({ environmentId: e, input: {} }) : null),
      (t[2] = e),
      (t[3] = i),
      (t[4] = o))
    : (o = t[4]);
  let s = C(o),
    c;
  t[5] !== s || t[6] !== i
    ? ((c = i ? (s.data?.links ?? []) : []), (t[5] = s), (t[6] = i), (t[7] = c))
    : (c = t[7]);
  let l;
  return (
    t[8] !== a || t[9] !== c
      ? ((l = k({ links: c, environments: a })), (t[8] = a), (t[9] = c), (t[10] = l))
      : (l = t[10]),
    l
  );
}
function re() {
  let e = (0, D.c)(7),
    { environments: t } = T(),
    n;
  e[0] === t ? (n = e[1]) : ((n = t.filter(ie)), (e[0] = t), (e[1] = n));
  let r = n,
    i = S(r, o),
    a;
  if (e[2] !== i || e[3] !== r) {
    let t;
    (e[5] === i ? (t = e[6]) : ((t = (e) => i.has(e.environmentId)), (e[5] = i), (e[6] = t)),
      (a = r.filter(t)),
      (e[2] = i),
      (e[3] = r),
      (e[4] = a));
  } else a = e[4];
  return a;
}
function ie(e) {
  return e.connection.phase === `connected` && O(e.serverConfig);
}
function ae(e, t) {
  let n = (0, D.c)(20),
    { environments: i } = T(),
    a = r(E.stateValueAtom),
    o;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = { reportFailure: !1 }), (n[0] = o))
    : (o = n[0]);
  let s = w(E.refresh, o),
    c;
  n[1] !== a.environments.size || n[2] !== a.refreshing || n[3] !== s
    ? ((c = () => {
        a.environments.size === 0 && !a.refreshing && s();
      }),
      (n[1] = a.environments.size),
      (n[2] = a.refreshing),
      (n[3] = s),
      (n[4] = c))
    : (c = n[4]);
  let l = (0, Z.useEffectEvent)(c),
    u;
  n[5] !== l || n[6] !== t
    ? ((u = () => {
        t && l();
      }),
      (n[5] = l),
      (n[6] = t),
      (n[7] = u))
    : (u = n[7]);
  let d;
  (n[8] === t ? (d = n[9]) : ((d = [t]), (n[8] = t), (n[9] = d)), (0, Z.useEffect)(u, d));
  let f;
  n[10] !== t || n[11] !== e
    ? ((f = t ? Q.list({ environmentId: e, input: {} }) : null),
      (n[10] = t),
      (n[11] = e),
      (n[12] = f))
    : (f = n[12]);
  let p = C(f),
    m;
  n[13] === p.data?.links
    ? (m = n[14])
    : ((m = p.data?.links ?? []), (n[13] = p.data?.links), (n[14] = m));
  let h;
  return (
    n[15] !== a.environments || n[16] !== e || n[17] !== i || n[18] !== m
      ? ((h = I({ environments: i, threadEnvironmentId: e, links: m, connect: a.environments })),
        (n[15] = a.environments),
        (n[16] = e),
        (n[17] = i),
        (n[18] = m),
        (n[19] = h))
      : (h = n[19]),
    h
  );
}
export {
  B as _,
  re as a,
  N as c,
  W as d,
  q as f,
  O as g,
  P as h,
  ne as i,
  G as l,
  U as m,
  Q as n,
  X as o,
  V as p,
  ae as r,
  H as s,
  $ as t,
  A as u,
};
