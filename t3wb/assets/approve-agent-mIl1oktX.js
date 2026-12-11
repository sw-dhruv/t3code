import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import {
  AD as i,
  Bu as a,
  DD as o,
  Di as ee,
  LC as s,
  Lw as c,
  Nu as l,
  Pm as u,
  Rp as d,
  Tf as f,
  UT as p,
  Ui as m,
  VT as h,
  XS as g,
  Xw as _,
  Zw as v,
  ai as y,
  dT as b,
  ip as x,
  lO as S,
  pf as C,
  qp as w,
  sC as T,
  uT as E,
  wD as D,
  yC as O,
} from "./utils-1Y4QGQo8.js";
import { d as k } from "./runtime-CNmq1bNp.js";
import { t as A } from "./runtime-Ds8xo4oH.js";
import { n as j, o as M, r as N, s as P, t as te } from "./authRedirect-Cs2wr33-.js";
import { n as F, t as I } from "./standalone-page-BuMEeLbv.js";
import { ft as L, ut as R } from "./workbench-B-DMPZT0.js";
var z = n(),
  B = 1e4,
  V = class extends O()(`ConnectMcpApprovalUnavailableError`, { cause: T() }) {
    get message() {
      return `Could not reach that environment through T3 Connect with this account.`;
    }
  },
  H = (e) =>
    `redirectTo` in e ? { kind: `redirect`, url: e.redirectTo } : { kind: `details`, details: e },
  U = (e) => p({ kind: `refused`, message: e.message }),
  W = _(`clientRuntime.state.connectMcpApproval`)(
    function* (e) {
      let t = yield* d,
        n = yield* t.authorizeDpopHttp({ expectedEnvironmentId: e.environmentId }),
        r = {
          prepared: {
            environmentId: e.environmentId,
            httpBaseUrl: n.httpBaseUrl,
            httpAuthorization: n.httpAuthorization,
            target: new u({ environmentId: e.environmentId, label: n.label }),
          },
          signer: yield* h(w),
          remoteAuthorization: S(
            d.of({
              ...t,
              authorizeDpopHttp: v(function* (e) {
                return e.rejectedAccessToken === void 0 ? n : yield* t.authorizeDpopHttp(e);
              }),
            }),
          ),
          group: `mcpOAuth`,
          method: `POST`,
          timeoutMs: B,
        },
        { call: i } = e;
      return {
        answer:
          i.kind === `approval`
            ? yield* x({
                ...r,
                url: (e) => e.approval(),
                request: ({ client: e, headers: t }) =>
                  e
                    .approval({ headers: t, payload: i.payload })
                    .pipe(E(H), c({ AuthMcpApprovalError: U })),
                isUnauthorizedResponse: (e) =>
                  e.kind === `details` && e.details.csrfToken === void 0,
              })
            : yield* x({
                ...r,
                url: (e) => e.decision(),
                request: ({ client: e, headers: t }) =>
                  e
                    .decision({ headers: t, payload: i.payload })
                    .pipe(E(H), c({ AuthMcpApprovalError: U })),
              }),
        environmentUrl: n.httpBaseUrl,
        environmentLabel: n.label,
      };
    },
    b((e) => new V({ cause: e })),
  );
function G(e) {
  return C(e, { label: `environment-data:connect-mcp-approval`, execute: W });
}
var K = e(t(), 1),
  q = G(A);
async function J(e, t) {
  let n = await q.run(l, { environmentId: e, call: t });
  return n._tag === `Success` ? i(n.value) : D(f(n));
}
var Y = e(r(), 1),
  X = s(V);
function Z() {
  let e = new URL(window.location.href).searchParams.get(`environment`);
  return e ? g.make(e) : null;
}
function Q(e, t) {
  let n = async (n) => {
    let r = await J(e, n);
    if (o(r))
      return {
        kind: `error`,
        message: X(r.failure) ? r.failure.message : `Could not reach this environment. Try again.`,
      };
    t({ url: r.success.environmentUrl, label: r.success.environmentLabel });
    let { answer: i } = r.success;
    switch (i.kind) {
      case `details`:
        return { kind: `ok`, value: i.details };
      case `redirect`:
        return { kind: `redirect`, url: i.url };
      case `refused`:
        return { kind: `error`, message: i.message };
    }
  };
  return {
    load: (e) => n({ kind: `approval`, payload: e }),
    decide: (e, t) => n({ kind: `decision`, payload: { authorization: e, decision: t } }),
  };
}
function ne() {
  let e = (0, z.c)(33),
    [t] = (0, K.useState)(Z),
    [n] = (0, K.useState)(L),
    [r] = (0, K.useState)(re),
    [i, o] = (0, K.useState)(null),
    s;
  e[0] === t ? (s = e[1]) : ((s = () => (t === null ? null : Q(t, o))), (e[0] = t), (e[1] = s));
  let [c] = (0, K.useState)(s),
    l = P(),
    { isLoaded: u, isSignedIn: d } = M(),
    f = N(),
    p = a(k),
    h = (0, K.useRef)(!1),
    g;
  e[2] === l
    ? (g = e[3])
    : ((g = () => l.openSignIn(te(window.location.href, y))), (e[2] = l), (e[3] = g));
  let _ = g,
    v = (0, K.useEffectEvent)(_),
    b;
  e[4] !== r || e[5] !== u || e[6] !== d || e[7] !== v
    ? ((b = () => {
        !u || d || h.current || r || ((h.current = !0), v());
      }),
      (e[4] = r),
      (e[5] = u),
      (e[6] = d),
      (e[7] = v),
      (e[8] = b))
    : (b = e[8]);
  let x;
  if (
    (e[9] !== r || e[10] !== u || e[11] !== d
      ? ((x = [r, u, d]), (e[9] = r), (e[10] = u), (e[11] = d), (e[12] = x))
      : (x = e[12]),
    (0, K.useEffect)(b, x),
    t === null || c === null)
  ) {
    let t;
    return (
      e[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Y.jsx)($, {
            title: `This sign-in link is incomplete`,
            description: `Close this page and start the sign-in again from your agent.`,
          })),
          (e[13] = t))
        : (t = e[13]),
      t
    );
  }
  if (r) {
    let t;
    return (
      e[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Y.jsx)($, {
            title: `Open this page in its own window`,
            description: `For your safety, agent sign-ins cannot be approved inside another site.`,
          })),
          (e[14] = t))
        : (t = e[14]),
      t
    );
  }
  if (f) {
    let t;
    return (
      e[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Y.jsx)($, {
            title: `Could not load sign-in`,
            description: `T3 Connect sign-in did not load. Check your connection, then try again.`,
            children: (0, Y.jsx)(`div`, {
              className: `mt-6`,
              children: (0, Y.jsx)(m, { type: `button`, onClick: j, children: `Retry sign-in` }),
            }),
          })),
          (e[15] = t))
        : (t = e[15]),
      t
    );
  }
  if (!u || (d && p === null)) {
    let t;
    return (
      e[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Y.jsxs)(I, {
            children: [
              (0, Y.jsx)(F, {
                context: `Agent sign-in`,
                title: `Connecting to T3 Connect`,
                description: `One moment while your account loads.`,
              }),
              (0, Y.jsx)(ee, { className: `mt-6`, size: `lg`, tone: `muted` }),
            ],
          })),
          (e[16] = t))
        : (t = e[16]),
      t
    );
  }
  if (!d) {
    let t;
    return (
      e[17] === _
        ? (t = e[18])
        : ((t = (0, Y.jsx)($, {
            title: `Sign in to approve`,
            description: `Sign in to T3 Connect with the account this environment is linked to.`,
            children: (0, Y.jsx)(`div`, {
              className: `mt-6`,
              children: (0, Y.jsx)(m, { type: `button`, onClick: _, children: `Sign in` }),
            }),
          })),
          (e[17] = _),
          (e[18] = t)),
      t
    );
  }
  let S;
  e[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = new URLSearchParams(window.location.search)), S.delete(`environment`), (e[19] = S))
    : (S = e[19]);
  let C = i?.label,
    w;
  e[20] !== i || e[21] !== S
    ? ((w = i
        ? (0, Y.jsx)(m, {
            size: `sm`,
            variant: `link`,
            render: (0, Y.jsx)(`a`, {
              href: `${new URL(`/connect-agent`, i.url).toString()}?${S}`,
            }),
            children: `Use a sign-in code instead`,
          })
        : null),
      (e[20] = i),
      (e[21] = S),
      (e[22] = w))
    : (w = e[22]);
  let T;
  e[23] === l
    ? (T = e[24])
    : ((T = (0, Y.jsx)(m, {
        size: `sm`,
        variant: `link`,
        onClick: () => void l.signOut({ redirectUrl: window.location.href }),
        type: `button`,
        children: `Use another account`,
      })),
      (e[23] = l),
      (e[24] = T));
  let E;
  e[25] !== w || e[26] !== T
    ? ((E = (0, Y.jsxs)(`div`, { className: `mt-6 flex flex-wrap gap-2`, children: [w, T] })),
      (e[25] = w),
      (e[26] = T),
      (e[27] = E))
    : (E = e[27]);
  let D;
  return (
    e[28] !== n || e[29] !== C || e[30] !== E || e[31] !== c
      ? ((D = (0, Y.jsx)(R, {
          authorization: n,
          transport: c,
          requireLevelChoice: !0,
          environmentLabel: C,
          footer: E,
        })),
        (e[28] = n),
        (e[29] = C),
        (e[30] = E),
        (e[31] = c),
        (e[32] = D))
      : (D = e[32]),
    D
  );
}
function re() {
  return window.top !== window.self;
}
function $(e) {
  let t = (0, z.c)(6),
    { title: n, description: r, children: i } = e,
    a;
  t[0] !== r || t[1] !== n
    ? ((a = (0, Y.jsx)(F, { context: `Agent sign-in`, title: n, description: r })),
      (t[0] = r),
      (t[1] = n),
      (t[2] = a))
    : (a = t[2]);
  let o;
  return (
    t[3] !== i || t[4] !== a
      ? ((o = (0, Y.jsxs)(I, { children: [a, i] })), (t[3] = i), (t[4] = a), (t[5] = o))
      : (o = t[5]),
    o
  );
}
var ie = ne;
export { ie as component };
