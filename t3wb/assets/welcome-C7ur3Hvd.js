import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { a as i, i as a } from "./search-CTfj9FjD.js";
import { n as o } from "./chevron-up-BAGflp-L.js";
import { t as s } from "./plus-J29_EOwO.js";
import { t as c } from "./smartphone-CKFDx9pK.js";
import { t as l } from "./terminal-CE8KAyjQ.js";
import {
  $b as u,
  $r as d,
  Bu as f,
  DC as p,
  Gg as m,
  Ju as h,
  Kl as g,
  LC as _,
  Rg as v,
  Rh as y,
  Tf as b,
  Ug as x,
  Ui as S,
  Vu as C,
  XS as w,
  Xb as T,
  Xr as E,
  YS as ee,
  Yr as D,
  Z_ as O,
  _C as k,
  _S as A,
  _f as j,
  aC as M,
  ai as te,
  ax as N,
  ex as P,
  iC as F,
  l as I,
  lf as L,
  mC as R,
  mg as z,
  mr as B,
  nO as V,
  o as ne,
  oC as re,
  og as ie,
  t as H,
  tx as ae,
  uf as U,
  vC as W,
  vd as G,
  yd as oe,
} from "./utils-1Y4QGQo8.js";
import { Mt as K } from "./themePalette-9POlM2pJ.js";
import { i as q } from "./projects-DaLiVUd5.js";
import { t as J, y as Y } from "./runtime-Ds8xo4oH.js";
import { a as X } from "./useParams-B8cb_ys_.js";
import { U as se, Y as ce, s as le, w as ue } from "./entities-rSoMGcP1.js";
import { t as de } from "./publicConfig-XqEWokgX.js";
import { i as fe } from "./toast-C60W5nmw.js";
import { c as pe, d as me, o as he, r as ge, u as _e } from "./session-Ccn5ptHQ.js";
import { t as ve } from "./query-DMRAeGKJ.js";
import { t as ye } from "./use-atom-command-BASHMMfv.js";
import { n as be } from "./useNavigate-2eWU8JWM.js";
import { t as xe } from "./link-CpPlHRz0.js";
import { I as Se, R as Ce, b as we } from "./useSettings-DgNTOQW4.js";
import { s as Te } from "./timestampFormat-DrL96KcE.js";
import { t as Ee } from "./scroll-area-CyLmt-YO.js";
import { l as De } from "./workspaceFocus-CYHn1rwo.js";
import { n as Oe, o as ke, r as Ae } from "./authRedirect-Cs2wr33-.js";
import { o as je } from "./sidebar-Bbo74rmI.js";
import { n as Me, r as Ne, t as Pe } from "./collapsible-DMhcHQTH.js";
import { t as Fe } from "./useT3ConnectAuthPrompt-Ok4DLNXG.js";
import { t as Ie } from "./Icons-CpTuGkO8.js";
import { r as Le } from "./appearanceFonts-Di1VL_M2.js";
import { t as Re } from "./checkbox-nm04E2OG.js";
import { t as ze } from "./ThreadTerminalDrawer-BkQxV-7Y.js";
import { s as Be } from "./useHandleNewThread-xf8OUu_K.js";
import { i as Ve, r as He } from "./managedPolicy-CWKNzbRf.js";
import { n as Ue } from "./cloudLinkState-WsKsDT82.js";
import { Da as We, J as Ge, bi as Ke, qi as qe, yi as Je } from "./workbench-B-DMPZT0.js";
import { t as Ye } from "./WorkspacePageHeader-Bij_hGxD.js";
import { t as Xe } from "./NoProjectsHero-C3vRluxq.js";
import { n as Ze, r as Qe } from "./CliCommandSettingsRow-BfXcaKnQ.js";
import { t as $e } from "./qr-code-BWQ3g0-g.js";
import {
  a as et,
  c as tt,
  i as nt,
  l as rt,
  o as it,
  s as at,
  t as ot,
} from "./AddProviderInstanceDialog-DneqElto.js";
var Z = e(t(), 1);
function st(e, t) {
  if (e === void 0) return { shouldBlockFn: () => !0, withResolver: !1 };
  if (`shouldBlockFn` in e) return e;
  if (typeof e == `function`) {
    let n = !!(t ?? !0);
    return {
      shouldBlockFn: async () => (n ? await e() : !1),
      enableBeforeUnload: n,
      withResolver: !1,
    };
  }
  let n = !!(e.condition ?? !0),
    r = e.blockerFn;
  return {
    shouldBlockFn: async () => (n && r !== void 0 ? await r() : n),
    enableBeforeUnload: n,
    withResolver: r === void 0,
  };
}
function ct(e, t) {
  let {
      shouldBlockFn: n,
      enableBeforeUnload: r = !0,
      disabled: i = !1,
      withResolver: a = !1,
    } = st(e, t),
    o = X(),
    { history: s } = o,
    [c, l] = Z.useState({
      status: `idle`,
      current: void 0,
      next: void 0,
      action: void 0,
      proceed: void 0,
      reset: void 0,
    });
  return (
    Z.useEffect(
      () =>
        i
          ? void 0
          : s.block({
              blockerFn: async (e) => {
                function t(e) {
                  let t = o.parseLocation(e),
                    n = o.getMatchedRoutes(t.pathname);
                  return n.foundRoute === void 0
                    ? {
                        routeId: `__notFound__`,
                        fullPath: t.pathname,
                        pathname: t.pathname,
                        params: n.routeParams,
                        search: o.options.parseSearch(e.search),
                      }
                    : {
                        routeId: n.foundRoute.id,
                        fullPath: n.foundRoute.fullPath,
                        pathname: t.pathname,
                        params: n.routeParams,
                        search: o.options.parseSearch(e.search),
                      };
                }
                let r = t(e.currentLocation),
                  i = t(e.nextLocation);
                if (r.routeId === `__notFound__` && i.routeId !== `__notFound__`) return !1;
                let s = await n({ action: e.action, current: r, next: i });
                if (!a) return s;
                if (!s) return !1;
                let c = await new Promise((t) => {
                  l({
                    status: `blocked`,
                    current: r,
                    next: i,
                    action: e.action,
                    proceed: () => t(!1),
                    reset: () => t(!0),
                  });
                });
                return (
                  l({
                    status: `idle`,
                    current: void 0,
                    next: void 0,
                    action: void 0,
                    proceed: void 0,
                    reset: void 0,
                  }),
                  c
                );
              },
              enableBeforeUnload: r,
            }),
      [n, r, i, a, s, o],
    ),
    c
  );
}
var Q = n(),
  lt = 2592e6,
  ut = 3;
function dt(e, t = Date.now()) {
  let n = t - lt;
  return {
    available: e,
    recent: e.filter((e) => {
      if (e.git === null || e.threadCount < ut || e.lastActiveAt === null) return !1;
      let r = Date.parse(e.lastActiveAt);
      return r >= n && r <= t;
    }),
  };
}
function ft(e, t) {
  return e === null ? t : t === null || e > t ? e : t;
}
function pt(e) {
  let t = new Map(),
    n = [];
  for (let r of e) {
    if (r.git === null) {
      n.push(r);
      continue;
    }
    let e = r.git ?? { remoteKey: null, repository: null },
      i = e.remoteKey === null ? `path:${r.path}` : `remote:${e.remoteKey}`,
      a = t.get(i);
    a === void 0
      ? t.set(i, {
          key: i,
          label: e.repository ?? r.title,
          repository: e.repository,
          candidates: [r],
          threadCount: r.threadCount,
          lastActiveAt: r.lastActiveAt,
        })
      : (a.candidates.push(r),
        t.set(i, {
          ...a,
          threadCount: a.threadCount + r.threadCount,
          lastActiveAt: ft(a.lastActiveAt, r.lastActiveAt),
        }));
  }
  return {
    repositories: [...t.values()].sort((e, t) =>
      e.lastActiveAt === t.lastActiveAt
        ? e.label.localeCompare(t.label)
        : e.lastActiveAt === null
          ? 1
          : t.lastActiveAt === null
            ? -1
            : t.lastActiveAt.localeCompare(e.lastActiveAt),
    ),
    other: n,
  };
}
function mt(e, t, n) {
  if (n.projectId !== void 0) return n.projectId;
  let r = e.filter((e) => e.environmentId === t),
    i = q(r, n.path);
  return i === void 0 ? null : i.id;
}
function ht(e) {
  let t = new Set(e.map((e) => `${e.environmentId}\u0000${g(e.workspaceRoot)}`));
  return (e, n) => {
    if (n.projectId !== void 0) return !1;
    let r = g(n.path);
    return r.length === 0 || !t.has(`${e}\u0000${r}`);
  };
}
function gt(e, t, n) {
  for (let n of e) {
    let e = t.get(n);
    if (e !== void 0) return e;
  }
  for (let t of e) {
    let e = n.get(t);
    if (e !== void 0) return e;
  }
}
function _t(e) {
  if (/^[A-Za-z]:[\\/]+$/.test(e) || /^[\\/]{2}[^\\/]+[\\/][^\\/]+[\\/]*$/.test(e))
    return { name: e, parent: `` };
  let t = e.replace(/[\\/]+$/, ``),
    n = Math.max(t.lastIndexOf(`/`), t.lastIndexOf(`\\`));
  return t.length === 0
    ? { name: e, parent: `` }
    : n < 0
      ? { name: t, parent: `` }
      : { name: t.slice(n + 1), parent: t.slice(0, n + 1) };
}
function vt(e, t) {
  return JSON.stringify([e, t]);
}
var yt = { ready: 0, signIn: 1, attention: 2 },
  bt = (e) => e in yt,
  xt = A.make(`acpRegistry`);
function St(e, t) {
  if (!v(e)) return `attention`;
  if (t && !O(t, null, e.instanceId)) return `disabled`;
  let n = at(e);
  return (n === `ready` && e.compatibilityAdvisory?.status === `broken`) ||
    (n === `checking` && e.driver === xt)
    ? `attention`
    : n;
}
function Ct(e, t, n, r) {
  let i = [],
    a = [],
    o = e == null,
    s = 0;
  for (let n of e ?? []) {
    if (!r(n)) continue;
    let e = St(n, t);
    (e === `ready` && (s += 1),
      e === `checking` && (o = !0),
      bt(e) ? i.push({ provider: n, state: e }) : a.push(n));
  }
  let c = (e, t) => n(e).localeCompare(n(t));
  return (
    i.sort((e, t) => yt[e.state] - yt[t.state] || c(e.provider, t.provider)),
    a.sort(c),
    { checking: o, readyCount: s, found: i.map((e) => e.provider), available: a }
  );
}
function wt(e) {
  let { config: t } = e,
    n = typeof t == `object` && !!t && `enabled` in t && t.enabled === !1;
  return { ...e, enabled: !0, ...(n ? { config: { ...t, enabled: !0 } } : {}) };
}
function Tt(e) {
  return e.installed && e.compatibilityAdvisory?.status === `broken`;
}
function Et(e, t) {
  if (e.setup?.canAuthenticate === !0) return `wait`;
  let n = St(e, t);
  return n === `checking`
    ? `wait`
    : Tt(e) || (e.installed && e.auth.status === `authenticated`)
      ? `done`
      : n === `install` || n === `signIn` || (n === `attention` && v(e))
        ? `open`
        : `done`;
}
function Dt(e, t) {
  if (e.driver !== `codex` || e.auth.status === `authenticated` || Tt(e)) return !1;
  let n = St(e, t);
  return n === `install` || n === `signIn` || (n === `attention` && v(e));
}
function Ot(e) {
  return (
    e.isPrimary &&
    e.cloud &&
    e.canShare &&
    m(e.policy, `remoteClients`) === void 0 &&
    m(e.policy, `connect`) === void 0
  );
}
function kt(e) {
  if (e.instanceId === null) return null;
  let t =
    e.providers?.find((t) => t.instanceId === e.instanceId) ??
    (e.last?.instanceId === e.instanceId ? e.last : void 0);
  return t === void 0 ? null : Dt(t, e.settings) || St(t, e.settings) === `checking` ? t : null;
}
var At = W({ knownKeys: M(k), keys: M(k), optedOut: re }),
  jt = R(At),
  Mt = (e) => `t3code:welcome-import-selection:${e}`,
  Nt = U(J, {
    label: `environment-data:agent-sessions:scan`,
    tag: ie.agentSessionsScan,
    staleTimeMs: 3e4,
    idleTtlMs: 3e5,
  }),
  Pt = L(J, { label: `environment-data:agent-sessions:import`, tag: ie.agentSessionsImport }),
  Ft = (e) => Nt({ environmentId: e, input: {} }),
  It = _e(`web-project-scans`, Ft);
function Lt(e) {
  let t = (0, Q.c)(9),
    n = (0, Z.useContext)(C),
    r;
  t[0] === e ? (r = t[1]) : ((r = It(me(e))), (t[0] = e), (t[1] = r));
  let i = f(r),
    a;
  if (t[2] !== e || t[3] !== n || t[4] !== i) {
    let r;
    (t[6] !== n || t[7] !== i
      ? ((r = (e, t) => {
          let r = i[t];
          return {
            environmentId: e,
            data: y(r, Rt),
            error: r._tag === `Failure` ? ve(r.cause) : null,
            isPending: r.waiting || r._tag === `Initial`,
            refresh: () => n.refresh(Ft(e)),
          };
        }),
        (t[6] = n),
        (t[7] = i),
        (t[8] = r))
      : (r = t[8]),
      (a = e.map(r)),
      (t[2] = e),
      (t[3] = n),
      (t[4] = i),
      (t[5] = a));
  } else a = t[5];
  return a;
}
function Rt() {
  return null;
}
var $ = e(r(), 1),
  zt = F.make(`onboarding-agent-setup`),
  Bt = `Scan limit reached. Some projects or conversations may be missing.`;
function Vt(e) {
  let t = (0, Q.c)(75),
    { environmentId: n, onDone: r } = e,
    { environments: i } = Se(),
    a;
  t[0] !== n || t[1] !== i
    ? ((a = i.find((e) => e.environmentId === n)?.label ?? `this computer`),
      (t[0] = n),
      (t[1] = i),
      (t[2] = a))
    : (a = t[2]);
  let o = a,
    s = Yt(n).readyCount > 0,
    c = Ce() === n,
    l = he(n, P),
    u = he(n, ae),
    d = Ot({ isPrimary: c, cloud: de(), canShare: l && u, policy: Ve(n) }),
    f;
  t[3] === n ? (f = t[4]) : ((f = [n]), (t[3] = n), (t[4] = f));
  let p = Lt(f),
    m;
  t[5] === n ? (m = t[6]) : ((m = Mt(n)), (t[5] = n), (t[6] = m));
  let [g, _] = h(m, null, jt),
    [v, y] = (0, Z.useState)(g),
    b;
  t[7] === _
    ? (b = t[8])
    : ((b = (e) => {
        (y(e), _(e));
      }),
      (t[7] = _),
      (t[8] = b));
  let x = b,
    [C, w] = (0, Z.useState)(!1),
    T = (0, Z.useRef)(!1),
    E;
  (t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = {
        shouldBlockFn: () =>
          T.current
            ? (fe.add({
                id: `welcome-finishing`,
                type: `info`,
                title: `Finishing setup`,
                description: `One moment.`,
              }),
              !0)
            : !1,
        enableBeforeUnload: !1,
      }),
      (t[9] = E))
    : (E = t[9]),
    ct(E));
  let ee = (0, Z.useRef)(null),
    D = (0, Z.useRef)(!1),
    O = (0, Z.useRef)(null),
    k;
  t[10] !== r || t[11] !== x
    ? ((k = (e, t, n) => {
        let i = n === void 0 ? 0 : n;
        if (ee.current !== null) return ee.current;
        (O.current !== null && (fe.close(O.current), (O.current = null)), (T.current = !0));
        let a = Ge()
          .then(
            async () => (
              O.current !== null && (fe.close(O.current), (O.current = null)),
              (T.current = !1),
              await r(e),
              D.current || x(null),
              t
                ? fe.add({
                    type: `warning`,
                    title: `Some history was not imported`,
                    description: t,
                    timeout: 0,
                  })
                : i > 0 &&
                  fe.add({
                    type: `success`,
                    title: `Imported ${i} ${i === 1 ? `thread` : `threads`}`,
                  }),
              !0
            ),
          )
          .catch(() => {
            T.current = !1;
            let e = {
              type: `error`,
              title: `Could not finish setup`,
              description: `Your settings could not be saved. Try again.`,
            };
            return (O.current === null ? (O.current = fe.add(e)) : fe.update(O.current, e), !1);
          })
          .finally(() => {
            ee.current === a && (ee.current = null);
          });
        return ((ee.current = a), a);
      }),
      (t[10] = r),
      (t[11] = x),
      (t[12] = k))
    : (k = t[12]);
  let A = k,
    j;
  t[13] !== A || t[14] !== v || t[15] !== C || t[16] !== p || t[17] !== x
    ? ((j = {
        scans: p,
        importSelection: v,
        onImportSelectionChange: x,
        isImporting: C,
        setIsImporting: w,
        holdPageRef: T,
        onDone: A,
      }),
      (t[13] = A),
      (t[14] = v),
      (t[15] = C),
      (t[16] = p),
      (t[17] = x),
      (t[18] = j))
    : (j = t[18]);
  let M = yn(j),
    N;
  t[19] !== M.canWrite || t[20] !== M.selected
    ? ((N = M.canWrite ? M.selected : []), (t[19] = M.canWrite), (t[20] = M.selected), (t[21] = N))
    : (N = t[21]);
  let F = N,
    I;
  t[22] !== M.isNew || t[23] !== F
    ? ((I = F.filter(M.isNew)), (t[22] = M.isNew), (t[23] = F), (t[24] = I))
    : (I = t[24]);
  let L = I.length,
    R;
  t[25] !== M || t[26] !== p || t[27] !== F
    ? ((R = () => {
        ((D.current = p.some(Ut)),
          F.length === 0
            ? M.finishAfterImport()
            : (M.setSelectedKeys(new Set(F.map(Ht))), M.runImport(F)));
      }),
      (t[25] = M),
      (t[26] = p),
      (t[27] = F),
      (t[28] = R))
    : (R = t[28]);
  let z = R,
    B;
  t[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = De(`home`, 1, `Welcome`)), (t[29] = B))
    : (B = t[29]);
  let V;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = te ? (0, $.jsx)(Ye, { electron: !0 }) : null), (t[30] = V))
    : (V = t[30]);
  let ne;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ne = (0, $.jsx)(`h1`, {
        className: `text-2xl font-semibold tracking-tight text-foreground`,
        children: `Welcome to T3 Code`,
      })),
      (t[31] = ne))
    : (ne = t[31]);
  let re;
  t[32] === o
    ? (re = t[33])
    : ((re = (0, $.jsxs)(`p`, {
        className: `mt-1.5 text-sm text-muted-foreground`,
        children: [
          `Setting up `,
          (0, $.jsx)(`span`, { className: `text-foreground`, children: o }),
          `.`,
        ],
      })),
      (t[32] = o),
      (t[33] = re));
  let ie;
  t[34] === p[0] ? (ie = t[35]) : ((ie = () => p[0]?.refresh()), (t[34] = p[0]), (t[35] = ie));
  let H;
  t[36] !== n || t[37] !== c || t[38] !== o || t[39] !== ie
    ? ((H = (0, $.jsx)($t, {
        environmentId: n,
        label: o,
        isPrimary: c,
        onImportSourceEnabled: ie,
      })),
      (t[36] = n),
      (t[37] = c),
      (t[38] = o),
      (t[39] = ie),
      (t[40] = H))
    : (H = t[40]);
  let U;
  t[41] !== C || t[42] !== M || t[43] !== p[0]
    ? ((U = (0, $.jsx)(an, { scan: p[0], projectImport: M, isImporting: C })),
      (t[41] = C),
      (t[42] = M),
      (t[43] = p[0]),
      (t[44] = U))
    : (U = t[44]);
  let W;
  t[45] !== n || t[46] !== d
    ? ((W = d ? (0, $.jsx)(ln, { environmentId: n }) : null), (t[45] = n), (t[46] = d), (t[47] = W))
    : (W = t[47]);
  let G;
  t[48] !== H || t[49] !== U || t[50] !== W
    ? ((G = (0, $.jsxs)(`div`, {
        className: `mt-10 border-t border-border/60`,
        children: [H, U, W],
      })),
      (t[48] = H),
      (t[49] = U),
      (t[50] = W),
      (t[51] = G))
    : (G = t[51]);
  let oe;
  t[52] !== s || t[53] !== C || t[54] !== z
    ? ((oe = s
        ? (0, $.jsx)(`span`, {})
        : (0, $.jsx)(S, {
            variant: `ghost-muted`,
            disabled: C,
            onClick: z,
            children: `Start without an agent`,
          })),
      (t[52] = s),
      (t[53] = C),
      (t[54] = z),
      (t[55] = oe))
    : (oe = t[55]);
  let K;
  t[56] === s
    ? (K = t[57])
    : ((K = s
        ? null
        : (0, $.jsx)(`span`, {
            className: `text-xs text-muted-foreground`,
            children: `Set up one agent to start.`,
          })),
      (t[56] = s),
      (t[57] = K));
  let q = !s || C,
    J = C
      ? F.length > 0
        ? `Importing…`
        : `Starting…`
      : L > 0
        ? `Import ${L} ${L === 1 ? `project` : `projects`} and start`
        : F.length > 0
          ? `Import threads and start`
          : `Start`,
    Y;
  t[58] !== z || t[59] !== q || t[60] !== J
    ? ((Y = (0, $.jsx)(S, { disabled: q, onClick: z, children: J })),
      (t[58] = z),
      (t[59] = q),
      (t[60] = J),
      (t[61] = Y))
    : (Y = t[61]);
  let X;
  t[62] !== K || t[63] !== Y
    ? ((X = (0, $.jsxs)(`div`, { className: `flex items-center gap-3`, children: [K, Y] })),
      (t[62] = K),
      (t[63] = Y),
      (t[64] = X))
    : (X = t[64]);
  let se;
  t[65] !== oe || t[66] !== X
    ? ((se = (0, $.jsxs)(`div`, {
        className: `mt-6 flex flex-wrap items-center justify-between gap-3`,
        children: [oe, X],
      })),
      (t[65] = oe),
      (t[66] = X),
      (t[67] = se))
    : (se = t[67]);
  let ce;
  t[68] === n
    ? (ce = t[69])
    : ((ce = (0, $.jsx)(Wt, { environmentId: n })), (t[68] = n), (t[69] = ce));
  let le;
  return (
    t[70] !== re || t[71] !== G || t[72] !== se || t[73] !== ce
      ? ((le = (0, $.jsx)(je, {
          ...B,
          role: `main`,
          className: `h-dvh min-h-0 overflow-hidden overscroll-y-none`,
          children: (0, $.jsxs)(`div`, {
            className: `flex min-h-0 min-w-0 flex-1 flex-col bg-background`,
            children: [
              V,
              (0, $.jsx)(`div`, {
                className: `min-h-0 flex-1 overflow-y-auto scrollbar-gutter-both`,
                children: (0, $.jsxs)(`div`, {
                  className: `mx-auto flex min-h-full w-full max-w-3xl flex-col px-6 pt-12 pb-8 sm:pt-20`,
                  children: [ne, re, G, se, ce],
                }),
              }),
            ],
          }),
        })),
        (t[70] = re),
        (t[71] = G),
        (t[72] = se),
        (t[73] = ce),
        (t[74] = le))
      : (le = t[74]),
    le
  );
}
function Ht(e) {
  return e.key;
}
function Ut(e) {
  return e.data === null;
}
function Wt(e) {
  let t = (0, Q.c)(6),
    { environmentId: n } = e,
    r = Ve(n),
    i;
  t[0] === r ? (i = t[1]) : ((i = He(r)), (t[0] = r), (t[1] = i));
  let a = i,
    o = a ?? `T3 Code collects anonymous usage data to improve the app.`,
    s = a === void 0 ? `To opt out, see the` : `See the`,
    c;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, $.jsx)(`a`, {
        className: `underline decoration-current/40 underline-offset-2 hover:text-muted-foreground`,
        href: Qe,
        target: `_blank`,
        rel: `noreferrer noopener`,
        children: `privacy policy`,
      })),
      (t[2] = c))
    : (c = t[2]);
  let l;
  return (
    t[3] !== o || t[4] !== s
      ? ((l = (0, $.jsxs)(`p`, {
          className: `mt-auto pt-12 text-2xs leading-relaxed text-muted-foreground/70`,
          children: [o, ` `, s, ` `, c, `.`],
        })),
        (t[3] = o),
        (t[4] = s),
        (t[5] = l))
      : (l = t[5]),
    l
  );
}
function Gt(e) {
  let t = (0, Q.c)(7),
    { title: n, children: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, $.jsx)(`h2`, {
        className: `text-sm leading-10 text-muted-foreground`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = i));
  let a;
  t[2] === r
    ? (a = t[3])
    : ((a = (0, $.jsx)(`div`, { className: `min-w-0`, children: r })), (t[2] = r), (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, $.jsxs)(`section`, {
          className: `grid gap-x-10 border-b border-border/60 py-4 sm:grid-cols-[6rem_minmax(0,1fr)]`,
          children: [i, a],
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function Kt(e) {
  let t = (0, Q.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, $.jsx)(`span`, {
          className: `flex size-5 shrink-0 items-center justify-center text-muted-foreground`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var qt = [`codex`, `claudeAgent`],
  Jt = (e) => qt.includes(e);
function Yt(e) {
  let t = (0, Q.c)(14),
    n;
  t[0] === e ? (n = t[1]) : ((n = K.providersValueAtom(e)), (t[0] = e), (t[1] = n));
  let r = f(n),
    i;
  t[2] === e ? (i = t[3]) : ((i = K.configValueAtom(e)), (t[2] = e), (t[3] = i));
  let a = f(i),
    o = a?.managedPolicy,
    s = a?.settings,
    c;
  t[4] === o ? (c = t[5]) : ((c = (e) => x(o, e.driver)), (t[4] = o), (t[5] = c));
  let l;
  t[6] !== r || t[7] !== s || t[8] !== c
    ? ((l = Ct(r, s, B, c)), (t[6] = r), (t[7] = s), (t[8] = c), (t[9] = l))
    : (l = t[9]);
  let u;
  return (
    t[10] !== r || t[11] !== a || t[12] !== l
      ? ((u = { providers: r, serverConfig: a, ...l }),
        (t[10] = r),
        (t[11] = a),
        (t[12] = l),
        (t[13] = u))
      : (u = t[13]),
    u
  );
}
var Xt = _(z),
  Zt = (e) => e?.scrollIntoView({ block: `nearest` }),
  Qt = A.make(`acpRegistry`);
function $t(e) {
  let t = (0, Q.c)(110),
    { environmentId: n, label: r, isPrimary: i, onImportSourceEnabled: a } = e,
    { providers: c, serverConfig: l, checking: d, found: f, available: p } = Yt(n),
    m;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = { reportFailure: !1 }), (t[0] = m))
    : (m = t[0]);
  let h = ye(K.refreshProviders, m),
    g = we(n),
    _ = he(n, N),
    v = he(n, u),
    [y, C] = (0, Z.useState)(null),
    [w, T] = (0, Z.useState)(null),
    [E, ee] = (0, Z.useState)(!1),
    [D, O] = (0, Z.useState)(null),
    [k, A] = (0, Z.useState)(null),
    M,
    te;
  (t[1] !== n || t[2] !== h
    ? ((M = () => {
        h({ environmentId: n, input: {} });
      }),
      (te = [n, h]),
      (t[1] = n),
      (t[2] = h),
      (t[3] = M),
      (t[4] = te))
    : ((M = t[3]), (te = t[4])),
    (0, Z.useEffect)(M, te),
    w === null && !d && f.length === 0 && T(!0));
  let P = w ?? !1,
    F = l?.managedPolicy,
    I;
  t[5] === F ? (I = t[6]) : ((I = x(F, Qt)), (t[5] = F), (t[6] = I));
  let L = I,
    R;
  t[7] === l?.settings
    ? (R = t[8])
    : ((R = (e) => St(e, l?.settings)), (t[7] = l?.settings), (t[8] = R));
  let z = R,
    V;
  t[9] === z
    ? (V = t[10])
    : ((V = (e) => {
        let t = z(e);
        return Jt(e.driver) && !Tt(e) && (t === `install` || t === `signIn`);
      }),
      (t[9] = z),
      (t[10] = V));
  let ne = V,
    [re, ie] = (0, Z.useState)(null),
    ae = D === null ? void 0 : c?.find((e) => e.instanceId === D);
  ae !== void 0 && ae !== re && ie(ae);
  let U = l?.settings,
    W;
  t[11] !== D || t[12] !== re || t[13] !== c || t[14] !== U
    ? ((W = kt({ providers: c, instanceId: D, last: re, settings: U })),
      (t[11] = D),
      (t[12] = re),
      (t[13] = c),
      (t[14] = U),
      (t[15] = W))
    : (W = t[15]);
  let G = W;
  ae !== void 0 && G === null && O(null);
  let oe;
  t[16] !== n || t[17] !== l
    ? ((oe = (e) => {
        Jt(e.driver) &&
          l !== null &&
          ge(n, `terminal:operate`) &&
          C({
            environmentId: n,
            driver: e.driver,
            providerInstanceId: e.instanceId,
            cwd: l.cwd,
            command: e.installed
              ? rt(e, l.settings, l.environment.platform.os)
              : tt(e.driver, l.environment.platform.os),
            keybindings: l.keybindings,
          });
      }),
      (t[16] = n),
      (t[17] = l),
      (t[18] = oe))
    : (oe = t[18]);
  let q = oe,
    J = k === null ? void 0 : c?.find((e) => e.instanceId === k),
    Y = J === void 0 ? `done` : Et(J, l?.settings);
  J !== void 0 && Y !== `wait` && (A(null), Y === `open` && q(J));
  let X;
  t[19] !== n || t[20] !== a || t[21] !== g || t[22] !== h || t[23] !== l
    ? ((X = async (e) => {
        if (l === null) return;
        let t = l.settings.providerInstances[e.instanceId] ?? { driver: e.driver },
          r = await g({ operation: `upsert`, instanceId: e.instanceId, instance: wt(t) });
        if (r._tag === `Failure`) {
          if (!j(r)) {
            let t = b(r);
            fe.add({
              type: `error`,
              title: `Could not turn on ${B(e)}`,
              ...(t instanceof Error ? { description: t.message } : {}),
            });
          }
        } else (h({ environmentId: n, input: { instanceId: e.instanceId } }), Xt(e.driver) && a());
      }),
      (t[19] = n),
      (t[20] = a),
      (t[21] = g),
      (t[22] = h),
      (t[23] = l),
      (t[24] = X))
    : (X = t[24]);
  let se = X,
    ce;
  t[25] !== v ||
  t[26] !== _ ||
  t[27] !== D ||
  t[28] !== n ||
  t[29] !== ne ||
  t[30] !== q ||
  t[31] !== l ||
  t[32] !== z ||
  t[33] !== y?.providerInstanceId ||
  t[34] !== se
    ? ((ce = (e) => {
        let t = z(e),
          r = B(e),
          i = (t) =>
            (0, $.jsx)(S, {
              size: `xs`,
              variant: `outline`,
              "aria-label": `${t}: ${r}`,
              render: (0, $.jsx)(xe, {
                to: `/settings/providers`,
                search: { environmentId: n, instanceId: e.instanceId },
              }),
              children: t,
            });
        if (t === `disabled`)
          return (0, $.jsx)(S, {
            size: `xs`,
            variant: `outline`,
            "aria-label": `Turn on: ${r}`,
            disabled: !v || l === null,
            onClick: () => void se(e),
            children: `Turn on`,
          });
        if (Tt(e)) return i(`Update`);
        if (l !== null && Dt(e, l.settings)) {
          let t = D === e.instanceId;
          return (0, $.jsx)(S, {
            size: `xs`,
            variant: `outline`,
            "aria-label": `Set up: ${r}`,
            "aria-expanded": t,
            onClick: () => O(t ? null : e.instanceId),
            children: `Set up`,
          });
        }
        return ne(e)
          ? (0, $.jsx)(mn, {
              name: r,
              signIn: t === `signIn`,
              disabled: y?.providerInstanceId === e.instanceId || l === null || !_,
              onClick: () => q(e),
            })
          : i(t === `signIn` ? `Sign in` : t === `attention` ? `Details` : `Set up`);
      }),
      (t[25] = v),
      (t[26] = _),
      (t[27] = D),
      (t[28] = n),
      (t[29] = ne),
      (t[30] = q),
      (t[31] = l),
      (t[32] = z),
      (t[33] = y?.providerInstanceId),
      (t[34] = se),
      (t[35] = ce))
    : (ce = t[35]);
  let le = ce,
    ue =
      !_ && [...f, ...p].some((e) => ne(e) || Dt(e, l?.settings))
        ? `This connection cannot control terminals.`
        : null,
    de =
      !v && (L || [...f, ...p].some((e) => z(e) === `disabled` || Dt(e, l?.settings)))
        ? `This connection cannot manage agents.`
        : null,
    pe;
  t[36] !== ue || t[37] !== de
    ? ((pe = [ue, de].filter(tn)), (t[36] = ue), (t[37] = de), (t[38] = pe))
    : (pe = t[38]);
  let me = pe,
    _e;
  if (t[39] !== le || t[40] !== f || t[41] !== z) {
    let e;
    (t[43] !== le || t[44] !== z
      ? ((e = (e) => (0, $.jsx)(hn, { provider: e, state: z(e), action: le(e) }, e.instanceId)),
        (t[43] = le),
        (t[44] = z),
        (t[45] = e))
      : (e = t[45]),
      (_e = f.map(e)),
      (t[39] = le),
      (t[40] = f),
      (t[41] = z),
      (t[42] = _e));
  } else _e = t[42];
  let ve;
  t[46] !== d || t[47] !== f.length || t[48] !== r
    ? ((ve =
        d && f.length === 0
          ? (0, $.jsxs)(`p`, {
              className: `text-sm leading-10 text-muted-foreground`,
              children: [`Checking `, r, `…`],
            })
          : null),
      (t[46] = d),
      (t[47] = f.length),
      (t[48] = r),
      (t[49] = ve))
    : (ve = t[49]);
  let be;
  t[50] === me ? (be = t[51]) : ((be = me.map(en)), (t[50] = me), (t[51] = be));
  let Se;
  t[52] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Se = (0, $.jsx)(Kt, { children: (0, $.jsx)(s, { className: `size-4` }) })), (t[52] = Se))
    : (Se = t[52]);
  let Ce = f.length > 0 ? `text-muted-foreground` : `text-foreground`,
    Te;
  t[53] === Ce
    ? (Te = t[54])
    : ((Te = H(`text-sm group-hover:text-foreground`, Ce)), (t[53] = Ce), (t[54] = Te));
  let Ee = f.length > 0 ? `Add more agents` : `Set up an agent`,
    De;
  t[55] !== Te || t[56] !== Ee
    ? ((De = (0, $.jsx)(`span`, { className: Te, children: Ee })),
      (t[55] = Te),
      (t[56] = Ee),
      (t[57] = De))
    : (De = t[57]);
  let Oe;
  t[58] !== L || t[59] !== p || t[60] !== P
    ? ((Oe = P ? null : (0, $.jsx)(nn, { providers: p, acp: L })),
      (t[58] = L),
      (t[59] = p),
      (t[60] = P),
      (t[61] = Oe))
    : (Oe = t[61]);
  let ke;
  t[62] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ke = (0, $.jsx)(o, {
        className: `ml-auto size-4 text-muted-foreground group-data-panel-open:rotate-180`,
      })),
      (t[62] = ke))
    : (ke = t[62]);
  let Ae;
  t[63] !== De || t[64] !== Oe
    ? ((Ae = (0, $.jsxs)(Ne, {
        className: `group flex min-h-10 w-full items-center gap-3 rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset`,
        children: [Se, De, Oe, ke],
      })),
      (t[63] = De),
      (t[64] = Oe),
      (t[65] = Ae))
    : (Ae = t[65]);
  let je;
  if (t[66] !== le || t[67] !== p || t[68] !== z) {
    let e;
    (t[70] !== le || t[71] !== z
      ? ((e = (e) =>
          (0, $.jsx)(hn, { provider: e, state: z(e), compact: !0, action: le(e) }, e.instanceId)),
        (t[70] = le),
        (t[71] = z),
        (t[72] = e))
      : (e = t[72]),
      (je = p.map(e)),
      (t[66] = le),
      (t[67] = p),
      (t[68] = z),
      (t[69] = je));
  } else je = t[69];
  let Fe;
  t[73] === je
    ? (Fe = t[74])
    : ((Fe = (0, $.jsx)(`div`, {
        className: `grid grid-cols-1 gap-x-8 sm:grid-cols-2`,
        children: je,
      })),
      (t[73] = je),
      (t[74] = Fe));
  let Le;
  t[75] !== L || t[76] !== v
    ? ((Le = L
        ? (0, $.jsxs)(`div`, {
            className: `flex min-h-9 items-center gap-3`,
            children: [
              (0, $.jsx)(Kt, { children: (0, $.jsx)(Ie, { className: `size-4` }) }),
              (0, $.jsx)(`span`, {
                className: `min-w-0 flex-1 text-sm text-muted-foreground`,
                children: `More agents in the ACP Registry`,
              }),
              (0, $.jsx)(S, {
                size: `xs`,
                variant: `outline`,
                disabled: !v,
                onClick: () => ee(!0),
                children: `Browse`,
              }),
            ],
          })
        : null),
      (t[75] = L),
      (t[76] = v),
      (t[77] = Le))
    : (Le = t[77]);
  let Re;
  t[78] !== Fe || t[79] !== Le
    ? ((Re = (0, $.jsxs)(Me, { children: [Fe, Le] })), (t[78] = Fe), (t[79] = Le), (t[80] = Re))
    : (Re = t[80]);
  let ze;
  t[81] !== P || t[82] !== Ae || t[83] !== Re
    ? ((ze = (0, $.jsxs)(Pe, { open: P, onOpenChange: T, children: [Ae, Re] })),
      (t[81] = P),
      (t[82] = Ae),
      (t[83] = Re),
      (t[84] = ze))
    : (ze = t[84]);
  let Be;
  t[85] !== G || t[86] !== n || t[87] !== l
    ? ((Be =
        G !== null && l !== null
          ? (0, $.jsx)(
              `div`,
              {
                ref: Zt,
                className: `mt-2`,
                children: (0, $.jsx)(pn, {
                  environmentId: n,
                  provider: G,
                  serverConfig: l,
                  onUseCliChange: (e) => A(e ? G.instanceId : null),
                }),
              },
              G.instanceId,
            )
          : null),
      (t[85] = G),
      (t[86] = n),
      (t[87] = l),
      (t[88] = Be))
    : (Be = t[88]);
  let Ve;
  t[89] === i ? (Ve = t[90]) : ((Ve = i ? (0, $.jsx)(Ln, {}) : null), (t[89] = i), (t[90] = Ve));
  let He;
  t[91] !== n || t[92] !== h || t[93] !== y
    ? ((He =
        y === null
          ? null
          : (0, $.jsx)(
              gn,
              {
                session: y,
                onCommandFinished: () =>
                  void h({ environmentId: n, input: { instanceId: y.providerInstanceId } }),
                onClose: () => {
                  (C(null), h({ environmentId: n, input: {} }));
                },
              },
              `${y.environmentId}:${y.providerInstanceId}:${y.driver}`,
            )),
      (t[91] = n),
      (t[92] = h),
      (t[93] = y),
      (t[94] = He))
    : (He = t[94]);
  let Ue;
  t[95] !== E || t[96] !== n || t[97] !== r || t[98] !== a || t[99] !== h
    ? ((Ue = E
        ? (0, $.jsx)(ot, {
            open: !0,
            environmentId: n,
            environmentLabel: r,
            showMoreProviders: !0,
            onOpenChange: ee,
            onCreated: (e, t) => {
              (h({ environmentId: n, input: {} }), Xt(t) && a());
            },
          })
        : null),
      (t[95] = E),
      (t[96] = n),
      (t[97] = r),
      (t[98] = a),
      (t[99] = h),
      (t[100] = Ue))
    : (Ue = t[100]);
  let We;
  return (
    t[101] !== _e ||
    t[102] !== ve ||
    t[103] !== be ||
    t[104] !== ze ||
    t[105] !== Be ||
    t[106] !== Ve ||
    t[107] !== He ||
    t[108] !== Ue
      ? ((We = (0, $.jsxs)(Gt, { title: `Agents`, children: [_e, ve, be, ze, Be, Ve, He, Ue] })),
        (t[101] = _e),
        (t[102] = ve),
        (t[103] = be),
        (t[104] = ze),
        (t[105] = Be),
        (t[106] = Ve),
        (t[107] = He),
        (t[108] = Ue),
        (t[109] = We))
      : (We = t[109]),
    We
  );
}
function en(e) {
  return (0, $.jsx)(`p`, { className: `pl-8 text-xs text-muted-foreground`, children: e }, e);
}
function tn(e) {
  return e !== null;
}
function nn(e) {
  let t = (0, Q.c)(7),
    { providers: n, acp: r } = e;
  if (n.length === 0 && !r) return null;
  let i;
  t[0] === n ? (i = t[1]) : ((i = n.slice(0, 6).map(rn)), (t[0] = n), (t[1] = i));
  let a;
  t[2] === r
    ? (a = t[3])
    : ((a = r ? (0, $.jsx)(Ie, { className: `size-3.5` }) : null), (t[2] = r), (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, $.jsxs)(`span`, {
          className: `flex items-center gap-2 opacity-60 grayscale`,
          "aria-hidden": !0,
          children: [i, a],
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function rn(e) {
  return (0, $.jsx)(
    qe,
    { driverKind: e.driver, displayName: B(e), iconClassName: `size-3.5` },
    e.instanceId,
  );
}
function an(e) {
  let t = (0, Q.c)(66),
    { scan: n, projectImport: r, isImporting: i } = e,
    [a, s] = (0, Z.useState)(!1),
    {
      canWrite: c,
      candidates: l,
      isNew: u,
      recent: d,
      selected: f,
      selectedKeys: p,
      setSelectedKeys: m,
      visibleImportError: h,
    } = r;
  if (n === void 0) return null;
  if (n.isPending && l.length === 0) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(Gt, {
            title: `Projects`,
            children: (0, $.jsxs)(`p`, {
              className: `text-sm leading-10 text-muted-foreground`,
              children: [`Looking for projects in your `, Fn, ` history…`],
            }),
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let g;
  t[1] === n.refresh
    ? (g = t[2])
    : ((g = (0, $.jsx)(S, { variant: `ghost`, size: `sm`, onClick: n.refresh, children: `Retry` })),
      (t[1] = n.refresh),
      (t[2] = g));
  let _ = g;
  if (n.error !== null && l.length === 0) {
    let e;
    t[3] === n.error
      ? (e = t[4])
      : ((e = (0, $.jsxs)(`span`, { children: [`Could not check projects. `, n.error] })),
        (t[3] = n.error),
        (t[4] = e));
    let r;
    return (
      t[5] !== _ || t[6] !== e
        ? ((r = (0, $.jsx)(Gt, {
            title: `Projects`,
            children: (0, $.jsxs)(`div`, {
              role: `alert`,
              className: `flex min-h-10 items-center justify-between gap-3 text-sm text-muted-foreground`,
              children: [e, _],
            }),
          })),
          (t[5] = _),
          (t[6] = e),
          (t[7] = r))
        : (r = t[7]),
      r
    );
  }
  if (l.length === 0) {
    let e;
    return (
      t[8] === n.data?.truncated
        ? (e = t[9])
        : ((e = n.data?.truncated
            ? (0, $.jsx)(Gt, {
                title: `Projects`,
                children: (0, $.jsx)(`p`, {
                  className: `text-xs leading-10 text-muted-foreground`,
                  role: `status`,
                  children: Bt,
                }),
              })
            : null),
          (t[8] = n.data?.truncated),
          (t[9] = e)),
      e
    );
  }
  let v;
  t[10] === l ? (v = t[11]) : ((v = l.map(cn)), (t[10] = l), (t[11] = v));
  let y = v,
    b;
  t[12] !== l || t[13] !== u
    ? ((b = l.filter(u)), (t[12] = l), (t[13] = u), (t[14] = b))
    : (b = t[14]);
  let x = b,
    C = d.length > 0 ? d : x.length > 0 ? x : l,
    w,
    T;
  t[15] !== l.length || t[16] !== f.length || t[17] !== p || t[18] !== C
    ? ((w = C.map(sn)),
      (T =
        f.length > 0 &&
        f.length < l.length &&
        !(f.length === w.length && w.every((e) => p.has(e)))),
      (t[15] = l.length),
      (t[16] = f.length),
      (t[17] = p),
      (t[18] = C),
      (t[19] = w),
      (t[20] = T))
    : ((w = t[19]), (T = t[20]));
  let E = T,
    ee = c && f.length > 0,
    D = c && E,
    O = i || !c,
    k;
  t[21] !== w || t[22] !== m
    ? ((k = (e) => m(new Set(e ? w : []), { optedOut: !e })), (t[21] = w), (t[22] = m), (t[23] = k))
    : (k = t[23]);
  let A;
  t[24] !== ee || t[25] !== D || t[26] !== O || t[27] !== k
    ? ((A = (0, $.jsx)(Kt, {
        children: (0, $.jsx)(Re, {
          checked: ee,
          indeterminate: D,
          disabled: O,
          onCheckedChange: k,
        }),
      })),
      (t[24] = ee),
      (t[25] = D),
      (t[26] = O),
      (t[27] = k),
      (t[28] = A))
    : (A = t[28]);
  let j =
      c && f.length > 0
        ? `Import ${f.length} ${f.length === 1 ? `project` : `projects`} and their threads`
        : `Import projects and their threads`,
    M;
  t[29] === j
    ? (M = t[30])
    : ((M = (0, $.jsx)(`span`, {
        className: `block text-sm font-medium text-foreground`,
        children: j,
      })),
      (t[29] = j),
      (t[30] = M));
  let te;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = (0, $.jsxs)(`span`, {
        className: `block text-xs text-muted-foreground`,
        children: [`From your `, Fn, ` history`],
      })),
      (t[31] = te))
    : (te = t[31]);
  let N;
  t[32] === M
    ? (N = t[33])
    : ((N = (0, $.jsxs)(`span`, { className: `min-w-0 flex-1`, children: [M, te] })),
      (t[32] = M),
      (t[33] = N));
  let P;
  t[34] !== A || t[35] !== N
    ? ((P = (0, $.jsxs)(`label`, {
        className: `flex min-w-0 flex-1 items-center gap-3`,
        children: [A, N],
      })),
      (t[34] = A),
      (t[35] = N),
      (t[36] = P))
    : (P = t[36]);
  let F;
  t[37] !== c || t[38] !== l.length || t[39] !== a
    ? ((F = c
        ? (0, $.jsxs)(S, {
            variant: `ghost-muted`,
            size: `xs`,
            "aria-expanded": a,
            onClick: () => s(on),
            children: [
              a ? `Hide` : `Review all ${l.length}`,
              (0, $.jsx)(o, { className: H(`size-3.5`, a && `rotate-180`) }),
            ],
          })
        : null),
      (t[37] = c),
      (t[38] = l.length),
      (t[39] = a),
      (t[40] = F))
    : (F = t[40]);
  let I;
  t[41] !== P || t[42] !== F
    ? ((I = (0, $.jsxs)(`div`, {
        className: `flex min-h-10 items-center gap-3 py-1`,
        children: [P, F],
      })),
      (t[41] = P),
      (t[42] = F),
      (t[43] = I))
    : (I = t[43]);
  let L;
  t[44] !== y ||
  t[45] !== c ||
  t[46] !== l ||
  t[47] !== i ||
  t[48] !== a ||
  t[49] !== f.length ||
  t[50] !== p ||
  t[51] !== m
    ? ((L =
        a && c
          ? (0, $.jsxs)(`fieldset`, {
              className: `-mx-1.5 mt-1 min-w-0`,
              disabled: i,
              children: [
                (0, $.jsxs)(`div`, {
                  className: `flex items-center justify-between gap-3 px-2 text-xs text-muted-foreground`,
                  children: [
                    (0, $.jsxs)(`span`, {
                      role: `status`,
                      children: [f.length, ` of `, l.length, ` selected`],
                    }),
                    (0, $.jsxs)(`div`, {
                      className: `flex items-center gap-1`,
                      children: [
                        (0, $.jsx)(S, {
                          variant: `ghost`,
                          size: `xs`,
                          disabled: f.length === l.length,
                          onClick: () => m(new Set(y)),
                          children: `Select all`,
                        }),
                        (0, $.jsx)(S, {
                          variant: `ghost`,
                          size: `xs`,
                          disabled: f.length === 0,
                          onClick: () => m(new Set()),
                          children: `Select none`,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, $.jsx)(Ee, {
                  scrollFade: !0,
                  className: `mt-1 h-auto max-h-80`,
                  children: (0, $.jsx)(`div`, {
                    className: `space-y-0.5 pr-3`,
                    children: (0, $.jsx)(Dn, {
                      candidates: l,
                      selectedKeys: p,
                      onSelectionChange: m,
                    }),
                  }),
                }),
              ],
            })
          : null),
      (t[44] = y),
      (t[45] = c),
      (t[46] = l),
      (t[47] = i),
      (t[48] = a),
      (t[49] = f.length),
      (t[50] = p),
      (t[51] = m),
      (t[52] = L))
    : (L = t[52]);
  let R;
  t[53] === n.data?.truncated
    ? (R = t[54])
    : ((R = n.data?.truncated
        ? (0, $.jsx)(`p`, {
            className: `pl-8 text-xs text-muted-foreground`,
            role: `status`,
            children: Bt,
          })
        : null),
      (t[53] = n.data?.truncated),
      (t[54] = R));
  let z;
  t[55] !== _ || t[56] !== n.error
    ? ((z =
        n.error === null
          ? null
          : (0, $.jsxs)(`div`, {
              role: `alert`,
              className: `flex items-center justify-between gap-3 pl-8 text-sm text-muted-foreground`,
              children: [
                (0, $.jsxs)(`span`, { children: [`Could not check projects again. `, n.error] }),
                _,
              ],
            })),
      (t[55] = _),
      (t[56] = n.error),
      (t[57] = z))
    : (z = t[57]);
  let B;
  t[58] === h
    ? (B = t[59])
    : ((B = h
        ? (0, $.jsx)(`p`, { className: `pt-1 pl-8 text-sm text-destructive`, children: h })
        : null),
      (t[58] = h),
      (t[59] = B));
  let V;
  return (
    t[60] !== I || t[61] !== L || t[62] !== R || t[63] !== z || t[64] !== B
      ? ((V = (0, $.jsxs)(Gt, { title: `Projects`, children: [I, L, R, z, B] })),
        (t[60] = I),
        (t[61] = L),
        (t[62] = R),
        (t[63] = z),
        (t[64] = B),
        (t[65] = V))
      : (V = t[65]),
    V
  );
}
function on(e) {
  return !e;
}
function sn(e) {
  return e.key;
}
function cn(e) {
  return e.key;
}
function ln(e) {
  let t = (0, Q.c)(20),
    { environmentId: n } = e,
    [r, i] = (0, Z.useState)(!1),
    a,
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, $.jsx)(Kt, { children: (0, $.jsx)(c, { className: `size-4` }) })),
      (s = (0, $.jsx)(`span`, {
        className: `min-w-0 flex-1 text-sm font-medium text-foreground`,
        children: `Use T3 Code on your phone`,
      })),
      (t[0] = a),
      (t[1] = s))
    : ((a = t[0]), (s = t[1]));
  let l;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, $.jsx)(S, { variant: `ghost-muted`, size: `xs` })), (t[2] = l))
    : (l = t[2]);
  let u = r ? `Hide` : `Set up`,
    d = r && `rotate-180`,
    f;
  t[3] === d ? (f = t[4]) : ((f = H(`size-3.5`, d)), (t[3] = d), (t[4] = f));
  let p;
  t[5] === f ? (p = t[6]) : ((p = (0, $.jsx)(o, { className: f })), (t[5] = f), (t[6] = p));
  let m;
  t[7] !== u || t[8] !== p
    ? ((m = (0, $.jsxs)(`div`, {
        className: `flex min-h-10 items-center gap-3 py-1`,
        children: [a, s, (0, $.jsxs)(Ne, { render: l, children: [u, p] })],
      })),
      (t[7] = u),
      (t[8] = p),
      (t[9] = m))
    : (m = t[9]);
  let h;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, $.jsx)(un, {
        step: 1,
        children: (0, $.jsx)(`p`, {
          className: `text-sm text-foreground`,
          children: `Scan with your phone to get the app.`,
        }),
      })),
      (t[10] = h))
    : (h = t[10]);
  let g;
  t[11] === n
    ? (g = t[12])
    : ((g = (0, $.jsxs)(`ol`, {
        className: `min-w-0 flex-1 space-y-5`,
        children: [h, (0, $.jsx)(un, { step: 2, children: (0, $.jsx)(dn, { environmentId: n }) })],
      })),
      (t[11] = n),
      (t[12] = g));
  let _;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, $.jsx)(`div`, {
        className: `shrink-0 rounded-lg bg-white p-1.5`,
        children: (0, $.jsx)($e, {
          value: Y,
          size: 124,
          level: `M`,
          marginSize: 2,
          title: `T3 Code app for iPhone and Android`,
        }),
      })),
      (t[13] = _))
    : (_ = t[13]);
  let v;
  t[14] === g
    ? (v = t[15])
    : ((v = (0, $.jsx)(Me, {
        children: (0, $.jsxs)(`div`, {
          className: `flex items-center gap-8 pt-2 pb-3 pl-8`,
          children: [g, _],
        }),
      })),
      (t[14] = g),
      (t[15] = v));
  let y;
  return (
    t[16] !== r || t[17] !== v || t[18] !== m
      ? ((y = (0, $.jsx)(Gt, {
          title: `Phone`,
          children: (0, $.jsxs)(Pe, { open: r, onOpenChange: i, children: [m, v] }),
        })),
        (t[16] = r),
        (t[17] = v),
        (t[18] = m),
        (t[19] = y))
      : (y = t[19]),
    y
  );
}
function un(e) {
  let t = (0, Q.c)(7),
    { step: n, children: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, $.jsx)(`span`, {
        className: `w-3 shrink-0 text-sm text-muted-foreground tabular-nums`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = i));
  let a;
  t[2] === r
    ? (a = t[3])
    : ((a = (0, $.jsx)(`div`, {
        className: `flex min-w-0 flex-col items-start gap-2`,
        children: r,
      })),
      (t[2] = r),
      (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, $.jsxs)(`li`, { className: `flex gap-3`, children: [i, a] })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function dn(e) {
  let t = (0, Q.c)(20),
    { environmentId: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = { treatPendingAsSignedOut: !1 }), (t[0] = r))
    : (r = t[0]);
  let { isLoaded: a, isSignedIn: o, userId: s } = ke(r),
    c = Ae(),
    { openAuthPrompt: l } = Fe(),
    u = Ue(n),
    d = (0, Z.useEffectEvent)(u.refresh),
    f;
  t[1] === d
    ? (f = t[2])
    : ((f = () => {
        let e = window.setInterval(() => d(), 3e4);
        return () => window.clearInterval(e);
      }),
      (t[1] = d),
      (t[2] = f));
  let p;
  (t[3] === Symbol.for(`react.memo_cache_sentinel`) ? ((p = []), (t[3] = p)) : (p = t[3]),
    (0, Z.useEffect)(f, p));
  let m = u.data,
    h =
      m !== null &&
      m.linked &&
      m.linkRevoked !== !0 &&
      m.cloudUserId === s &&
      m.managedTunnelActive !== !1,
    g = h ? m.reachability?.status : void 0,
    _ = fn;
  if (o && m === null && u.isPending) {
    let e;
    return (
      t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(`p`, {
            className: `text-sm text-muted-foreground`,
            children: `Checking T3 Connect…`,
          })),
          (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  if (o && u.error !== null) {
    let e;
    return (
      t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsxs)($.Fragment, {
            children: [
              (0, $.jsx)(`p`, {
                className: `text-sm text-foreground`,
                children: `Could not check T3 Connect.`,
              }),
              _(`Check T3 Connect`),
            ],
          })),
          (t[5] = e))
        : (e = t[5]),
      e
    );
  }
  if (o && g === `reachable`) {
    let e;
    return (
      t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsxs)(`p`, {
            className: `flex gap-1.5 text-sm text-foreground`,
            children: [
              (0, $.jsx)(i, { className: `mt-0.5 size-4 shrink-0 text-success-foreground` }),
              `Your phone can reach this computer. Sign in to the app with the same account.`,
            ],
          })),
          (t[6] = e))
        : (e = t[6]),
      e
    );
  }
  if (o && h && g === void 0) {
    let e;
    return (
      t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(`p`, {
            className: `text-sm text-foreground`,
            children: `T3 Connect is on for this computer. Sign in to the app with the same account.`,
          })),
          (t[7] = e))
        : (e = t[7]),
      e
    );
  }
  if (o) {
    let e = h
        ? `T3 Connect is on, but the app cannot reach this computer.`
        : `Signed in. Share this computer so the app can reach it.`,
      n;
    t[8] === e
      ? (n = t[9])
      : ((n = (0, $.jsx)(`p`, { className: `text-sm text-foreground`, children: e })),
        (t[8] = e),
        (t[9] = n));
    let r = h ? `Check T3 Connect` : `Set up T3 Connect`,
      i;
    t[10] === r ? (i = t[11]) : ((i = _(r)), (t[10] = r), (t[11] = i));
    let a;
    return (
      t[12] !== n || t[13] !== i
        ? ((a = (0, $.jsxs)($.Fragment, { children: [n, i] })),
          (t[12] = n),
          (t[13] = i),
          (t[14] = a))
        : (a = t[14]),
      a
    );
  }
  let v;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, $.jsx)(`p`, {
        className: `text-sm text-foreground`,
        children: `Sign in to T3 Connect here, then in the app with the same account.`,
      })),
      (t[15] = v))
    : (v = t[15]);
  let y;
  return (
    t[16] !== a || t[17] !== c || t[18] !== l
      ? ((y = (0, $.jsxs)($.Fragment, {
          children: [
            v,
            c
              ? (0, $.jsx)(S, {
                  variant: `outline`,
                  size: `xs`,
                  onClick: Oe,
                  children: `Retry sign-in`,
                })
              : (0, $.jsx)(S, {
                  variant: `outline`,
                  size: `xs`,
                  disabled: !a,
                  onClick: l,
                  children: `Sign in to T3 Connect`,
                }),
          ],
        })),
        (t[16] = a),
        (t[17] = c),
        (t[18] = l),
        (t[19] = y))
      : (y = t[19]),
    y
  );
}
function fn(e) {
  return (0, $.jsx)(S, {
    variant: `outline`,
    size: `xs`,
    render: (0, $.jsx)(xe, { to: `/settings/access` }),
    children: e,
  });
}
function pn(e) {
  let t = (0, Q.c)(28),
    { environmentId: n, provider: r, serverConfig: i, onUseCliChange: a } = e,
    o = he(n, u),
    s = he(n, N),
    c = we(n),
    l = r.instanceId,
    d;
  t[0] !== l || t[1] !== r.driver || t[2] !== i.settings.providerInstances
    ? ((d = i.settings.providerInstances[l] ?? { driver: r.driver, config: {} }),
      (t[0] = l),
      (t[1] = r.driver),
      (t[2] = i.settings.providerInstances),
      (t[3] = d))
    : (d = t[3]);
  let f = d,
    p;
  t[4] === f.config
    ? (p = t[5])
    : ((p = f.config !== null && typeof f.config == `object` ? f.config : {}),
      (t[4] = f.config),
      (t[5] = p));
  let m = p,
    h;
  t[6] === m ? (h = t[7]) : ((h = et(m)), (t[6] = m), (t[7] = h));
  let g = h,
    _;
  t[8] !== m ||
  t[9] !== n ||
  t[10] !== f ||
  t[11] !== l ||
  t[12] !== g ||
  t[13] !== a ||
  t[14] !== c ||
  t[15] !== r.enabled
    ? ((_ = (e) => {
        (a(e === `existing`),
          !((g === e && r.enabled) || !ge(n, `providers:manage`)) &&
            c({
              operation: `upsert`,
              instanceId: l,
              instance: { ...f, enabled: !0, config: { ...m, enabled: !0, setupMode: e } },
            }).then((e) => {
              if (e._tag === `Failure` && (a(!1), !j(e))) {
                let t = b(e);
                fe.add({
                  type: `error`,
                  title: `Could not save Codex setup`,
                  ...(t instanceof Error ? { description: t.message } : {}),
                });
              }
            }));
      }),
      (t[8] = m),
      (t[9] = n),
      (t[10] = f),
      (t[11] = l),
      (t[12] = g),
      (t[13] = a),
      (t[14] = c),
      (t[15] = r.enabled),
      (t[16] = _))
    : (_ = t[16]);
  let v = _,
    y = r.enabled,
    x = !o,
    S = !s,
    C;
  t[17] === r ? (C = t[18]) : ((C = B(r)), (t[17] = r), (t[18] = C));
  let w;
  return (
    t[19] !== v ||
    t[20] !== n ||
    t[21] !== l ||
    t[22] !== g ||
    t[23] !== r ||
    t[24] !== x ||
    t[25] !== S ||
    t[26] !== C
      ? ((w = (0, $.jsx)(nt, {
          presentation: `onboarding`,
          environmentId: n,
          instanceId: l,
          provider: r,
          mode: g,
          enabled: y,
          readOnly: x,
          existingCliDisabled: S,
          displayName: C,
          onModeChange: v,
        })),
        (t[19] = v),
        (t[20] = n),
        (t[21] = l),
        (t[22] = g),
        (t[23] = r),
        (t[24] = x),
        (t[25] = S),
        (t[26] = C),
        (t[27] = w))
      : (w = t[27]),
    w
  );
}
function mn(e) {
  let t = (0, Q.c)(6),
    { name: n, signIn: r, disabled: i, onClick: a } = e,
    o = r ? `Sign in` : `Install`,
    s = `${o}: ${n}`,
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, $.jsx)(l, { className: `size-3.5` })), (t[0] = c))
    : (c = t[0]);
  let u;
  return (
    t[1] !== i || t[2] !== o || t[3] !== a || t[4] !== s
      ? ((u = (0, $.jsxs)(S, {
          size: `xs`,
          variant: `outline`,
          "aria-label": s,
          disabled: i,
          onClick: a,
          children: [c, o],
        })),
        (t[1] = i),
        (t[2] = o),
        (t[3] = a),
        (t[4] = s),
        (t[5] = u))
      : (u = t[5]),
    u
  );
}
function hn(e) {
  let t = (0, Q.c)(33),
    { provider: n, state: r, action: a, compact: o } = e,
    s = o !== void 0 && o,
    c;
  t[0] === n ? (c = t[1]) : ((c = B(n)), (t[0] = n), (t[1] = c));
  let l = c,
    u = Tt(n) ? (n.compatibilityAdvisory?.message ?? null) : null,
    d;
  t[2] !== u || t[3] !== s || t[4] !== n || t[5] !== r
    ? ((d =
        r === `install`
          ? Jt(n.driver)
            ? null
            : `Not installed`
          : s || r === `ready` || r === `checking`
            ? null
            : r === `attention`
              ? (n.unavailableReason ?? u ?? n.message ?? it(n).headline)
              : (u ?? it(n).headline)),
      (t[2] = u),
      (t[3] = s),
      (t[4] = n),
      (t[5] = r),
      (t[6] = d))
    : (d = t[6]);
  let f = d,
    p = s ? `min-h-9` : `min-h-10 py-1`,
    m;
  t[7] === p ? (m = t[8]) : ((m = H(`flex items-center gap-3`, p)), (t[7] = p), (t[8] = m));
  let h = s ? `size-4` : `size-[18px]`,
    g;
  t[9] !== l || t[10] !== n.driver || t[11] !== h
    ? ((g = (0, $.jsx)(Kt, {
        children: (0, $.jsx)(qe, { driverKind: n.driver, displayName: l, iconClassName: h }),
      })),
      (t[9] = l),
      (t[10] = n.driver),
      (t[11] = h),
      (t[12] = g))
    : (g = t[12]);
  let _ = !s && `font-medium`,
    v;
  t[13] === _
    ? (v = t[14])
    : ((v = H(`block truncate text-sm text-foreground`, _)), (t[13] = _), (t[14] = v));
  let y;
  t[15] !== l || t[16] !== v
    ? ((y = (0, $.jsx)(`span`, { className: v, children: l })),
      (t[15] = l),
      (t[16] = v),
      (t[17] = y))
    : (y = t[17]);
  let b;
  t[18] === f
    ? (b = t[19])
    : ((b = f
        ? (0, $.jsx)(`p`, {
            className: `line-clamp-2 text-xs leading-relaxed break-words text-muted-foreground`,
            children: f,
          })
        : null),
      (t[18] = f),
      (t[19] = b));
  let x;
  t[20] !== y || t[21] !== b
    ? ((x = (0, $.jsxs)(`div`, { className: `min-w-0 flex-1`, children: [y, b] })),
      (t[20] = y),
      (t[21] = b),
      (t[22] = x))
    : (x = t[22]);
  let S;
  t[23] !== a || t[24] !== r
    ? ((S =
        r === `ready`
          ? (0, $.jsxs)(`span`, {
              className: `inline-flex items-center gap-1.5 text-xs font-medium text-success-foreground`,
              children: [(0, $.jsx)(i, { className: `size-3.5` }), `Ready`],
            })
          : r === `checking`
            ? (0, $.jsx)(`span`, {
                className: `text-xs text-muted-foreground`,
                children: `Checking…`,
              })
            : a),
      (t[23] = a),
      (t[24] = r),
      (t[25] = S))
    : (S = t[25]);
  let C;
  t[26] === S
    ? (C = t[27])
    : ((C = (0, $.jsx)(`div`, { className: `shrink-0`, children: S })), (t[26] = S), (t[27] = C));
  let w;
  return (
    t[28] !== x || t[29] !== C || t[30] !== m || t[31] !== g
      ? ((w = (0, $.jsxs)(`div`, { className: m, children: [g, x, C] })),
        (t[28] = x),
        (t[29] = C),
        (t[30] = m),
        (t[31] = g),
        (t[32] = w))
      : (w = t[32]),
    w
  );
}
function gn(e) {
  let t = (0, Q.c)(70),
    { session: n, onCommandFinished: r, onClose: i } = e,
    { command: a, cwd: o, driver: s, environmentId: c, keybindings: l, providerInstanceId: u } = n,
    d = he(c, N),
    [f] = h(Le, !1, re),
    p;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = { reportFailure: !1 }), (t[0] = p))
    : (p = t[0]);
  let m = ye(Ke.open, p),
    g;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = { reportFailure: !1 }), (t[1] = g))
    : (g = t[1]);
  let _ = ye(Ke.write, g),
    v;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = { reportFailure: !1 }), (t[2] = v))
    : (v = t[2]);
  let y = ye(Ke.close, v),
    b;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = Promise.resolve()), (t[3] = b))
    : (b = t[3]);
  let x = (0, Z.useRef)(b),
    C = (0, Z.useRef)(0),
    w = (0, Z.useRef)(null),
    T;
  t[4] === s ? (T = t[5]) : ((T = () => `onboarding-${s}-${I()}`), (t[4] = s), (t[5] = T));
  let [E] = (0, Z.useState)(T),
    ee;
  t[6] === c ? (ee = t[7]) : ((ee = oe(c, zt)), (t[6] = c), (t[7] = ee));
  let D = ee,
    [O, k] = (0, Z.useState)(0),
    [A, j] = (0, Z.useState)(`preparing`),
    M = A === `ready` || A === `writeFailed`,
    te;
  t[8] === c ? (te = t[9]) : ((te = { environmentId: c, threadId: zt }), (t[8] = c), (t[9] = te));
  let P = Je(te),
    F;
  t[10] !== P || t[11] !== E
    ? ((F = P.includes(E)), (t[10] = P), (t[11] = E), (t[12] = F))
    : (F = t[12]);
  let L = F,
    R = (0, Z.useRef)(!1),
    z = (0, Z.useEffectEvent)(r),
    B;
  t[13] !== L || t[14] !== z
    ? ((B = () => {
        L ? (R.current = !0) : R.current && ((R.current = !1), z());
      }),
      (t[13] = L),
      (t[14] = z),
      (t[15] = B))
    : (B = t[15]);
  let V;
  (t[16] === L ? (V = t[17]) : ((V = [L]), (t[16] = L), (t[17] = V)), (0, Z.useEffect)(B, V));
  let ne;
  t[18] !== y ||
  t[19] !== a ||
  t[20] !== o ||
  t[21] !== c ||
  t[22] !== m ||
  t[23] !== u ||
  t[24] !== E ||
  t[25] !== _
    ? ((ne = () => {
        let e = C.current + 1;
        return (
          (C.current = e),
          (w.current = e),
          j(`preparing`),
          (x.current = x.current.then(async () => {
            if (w.current !== e) return;
            if (!ge(c, `terminal:operate`)) {
              j(`openFailed`);
              return;
            }
            if (
              (
                await m({
                  environmentId: c,
                  input: { threadId: zt, terminalId: E, cwd: o, providerInstanceId: u },
                })
              )._tag !== `Success`
            ) {
              w.current === e && j(`openFailed`);
              return;
            }
            if (w.current !== e) return;
            if (!ge(c, `terminal:operate`)) {
              j(`writeFailed`);
              return;
            }
            let t = await _({ environmentId: c, input: { threadId: zt, terminalId: E, data: a } });
            w.current === e && j(t._tag === `Success` ? `ready` : `writeFailed`);
          })),
          () => {
            (w.current === e && (w.current = null),
              (x.current = x.current.then(async () => {
                ge(c, `terminal:operate`) &&
                  (await y({
                    environmentId: c,
                    input: { threadId: zt, terminalId: E, deleteHistory: !0 },
                  }));
              })));
          }
        );
      }),
      (t[18] = y),
      (t[19] = a),
      (t[20] = o),
      (t[21] = c),
      (t[22] = m),
      (t[23] = u),
      (t[24] = E),
      (t[25] = _),
      (t[26] = ne))
    : (ne = t[26]);
  let ie;
  (t[27] !== y ||
  t[28] !== a ||
  t[29] !== o ||
  t[30] !== c ||
  t[31] !== m ||
  t[32] !== u ||
  t[33] !== O ||
  t[34] !== E ||
  t[35] !== _
    ? ((ie = [y, a, o, c, m, u, O, E, _]),
      (t[27] = y),
      (t[28] = a),
      (t[29] = o),
      (t[30] = c),
      (t[31] = m),
      (t[32] = u),
      (t[33] = O),
      (t[34] = E),
      (t[35] = _),
      (t[36] = ie))
    : (ie = t[36]),
    (0, Z.useEffect)(ne, ie));
  let H;
  t[37] !== d || t[38] !== a || t[39] !== A
    ? ((H = d
        ? A === `writeFailed`
          ? (0, $.jsxs)($.Fragment, {
              children: [
                `Run `,
                (0, $.jsx)(`code`, { className: `rounded bg-muted px-1 font-mono`, children: a }),
                ` in this terminal.`,
              ],
            })
          : A === `ready`
            ? `Review the command, then press Enter to run it.`
            : A === `openFailed`
              ? `Could not open the setup terminal.`
              : `Preparing command...`
        : `This connection cannot control terminals.`),
      (t[37] = d),
      (t[38] = a),
      (t[39] = A),
      (t[40] = H))
    : (H = t[40]);
  let ae;
  t[41] === H
    ? (ae = t[42])
    : ((ae = (0, $.jsx)(`span`, {
        className: `text-2xs font-medium text-muted-foreground`,
        children: H,
      })),
      (t[41] = H),
      (t[42] = ae));
  let U;
  t[43] !== d || t[44] !== c || t[45] !== A
    ? ((U =
        A === `openFailed`
          ? (0, $.jsx)(S, {
              size: `xs`,
              variant: `ghost`,
              disabled: !d,
              onClick: () => {
                ge(c, `terminal:operate`) && k(_n);
              },
              children: `Retry`,
            })
          : null),
      (t[43] = d),
      (t[44] = c),
      (t[45] = A),
      (t[46] = U))
    : (U = t[46]);
  let W;
  t[47] === i
    ? (W = t[48])
    : ((W = (0, $.jsx)(S, { size: `xs`, variant: `ghost-muted`, onClick: i, children: `Close` })),
      (t[47] = i),
      (t[48] = W));
  let G;
  t[49] !== U || t[50] !== W
    ? ((G = (0, $.jsxs)(`div`, { className: `flex items-center gap-1`, children: [U, W] })),
      (t[49] = U),
      (t[50] = W),
      (t[51] = G))
    : (G = t[51]);
  let K;
  t[52] !== ae || t[53] !== G
    ? ((K = (0, $.jsxs)(`div`, {
        className: `flex items-center justify-between border-b border-border/60 bg-background/60 px-3 py-1.5`,
        children: [ae, G],
      })),
      (t[52] = ae),
      (t[53] = G),
      (t[54] = K))
    : (K = t[54]);
  let q;
  t[55] !== f ||
  t[56] !== o ||
  t[57] !== s ||
  t[58] !== l ||
  t[59] !== i ||
  t[60] !== u ||
  t[61] !== E ||
  t[62] !== M ||
  t[63] !== D
    ? ((q = M
        ? (0, $.jsx)(ze, {
            threadRef: D,
            threadId: zt,
            terminalId: E,
            terminalLabel: `Install ${s}`,
            cwd: o,
            providerInstanceId: u,
            advancedTypography: f,
            onSessionExited: i,
            autoFocus: !0,
            visible: !0,
            keybindings: l,
          })
        : null),
      (t[55] = f),
      (t[56] = o),
      (t[57] = s),
      (t[58] = l),
      (t[59] = i),
      (t[60] = u),
      (t[61] = E),
      (t[62] = M),
      (t[63] = D),
      (t[64] = q))
    : (q = t[64]);
  let J;
  t[65] === q
    ? (J = t[66])
    : ((J = (0, $.jsx)(`div`, { className: `h-64`, children: q })), (t[65] = q), (t[66] = J));
  let Y;
  return (
    t[67] !== K || t[68] !== J
      ? ((Y = (0, $.jsxs)(`div`, {
          "data-thread-terminal-drawer": !0,
          className: `mt-4 overflow-hidden rounded-lg border border-border/70 bg-background text-foreground`,
          children: [K, J],
        })),
        (t[67] = K),
        (t[68] = J),
        (t[69] = Y))
      : (Y = t[69]),
    Y
  );
}
function _n(e) {
  return e + 1;
}
var vn = `This connection cannot import projects or thread history.`;
function yn(e) {
  let t = (0, Q.c)(33),
    {
      scans: n,
      importSelection: r,
      onImportSelectionChange: i,
      isImporting: a,
      setIsImporting: o,
      holdPageRef: s,
      onDone: c,
    } = e,
    l = pe(n, T),
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = { reportFailure: !1 }), (t[0] = u))
    : (u = t[0]);
  let d = ye(ce.create, u),
    f;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = { reportFailure: !1 }), (t[1] = f))
    : (f = t[1]);
  let p = ye(Pt, f),
    m = (0, Z.useRef)(``),
    h;
  t[2] === Symbol.for(`react.memo_cache_sentinel`) ? ((h = new Map()), (t[2] = h)) : (h = t[2]);
  let g = (0, Z.useRef)(h),
    _;
  t[3] === Symbol.for(`react.memo_cache_sentinel`) ? ((_ = new Map()), (t[3] = _)) : (_ = t[3]);
  let v = (0, Z.useRef)(_),
    y;
  t[4] === Symbol.for(`react.memo_cache_sentinel`) ? ((y = new Map()), (t[4] = y)) : (y = t[4]);
  let b = (0, Z.useRef)(y),
    x;
  t[5] === Symbol.for(`react.memo_cache_sentinel`) ? ((x = []), (t[5] = x)) : (x = t[5]);
  let S = (0, Z.useRef)(x),
    C;
  t[6] === Symbol.for(`react.memo_cache_sentinel`) ? ((C = new Map()), (t[6] = C)) : (C = t[6]);
  let w = (0, Z.useRef)(C),
    E = (0, Z.useRef)(0),
    D,
    O;
  (t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = () => (
        (E.current += 1),
        () => {
          E.current += 1;
        }
      )),
      (O = []),
      (t[7] = D),
      (t[8] = O))
    : ((D = t[7]), (O = t[8])),
    (0, Z.useEffect)(D, O));
  let { available: k, recent: A } = dt(n.flatMap(En)),
    M = ht(ue()),
    te = (e) => M(e.environmentId, e),
    N = A.filter(te),
    P = new Set(N.map(Tn)),
    F = r?.knownKeys,
    I;
  t[9] === F ? (I = t[10]) : ((I = new Set(F)), (t[9] = F), (t[10] = I));
  let L = I,
    R = r?.keys,
    z;
  t[11] === R ? (z = t[12]) : ((z = new Set(R)), (t[11] = R), (t[12] = z));
  let B = z,
    V = r?.optedOut ? [] : k.filter((e) => (L.has(e.key) ? B.has(e.key) : P.has(e.key))),
    re = new Set(V.map(wn)),
    ie = (e, t) => {
      let { optedOut: n } = t === void 0 ? {} : t,
        r = n !== void 0 && n;
      return i({ knownKeys: k.map(Cn), keys: [...e], optedOut: r });
    },
    H;
  if (t[13] !== n || t[14] !== l) {
    let e;
    (t[16] === l ? (e = t[17]) : ((e = (e) => l.has(e.environmentId)), (t[16] = l), (t[17] = e)),
      (H = n.every(e)),
      (t[13] = n),
      (t[14] = l),
      (t[15] = H));
  } else H = t[15];
  let ae = H,
    U;
  t[18] === l ? (U = t[19]) : ((U = (e) => l.has(e.environmentId)), (t[18] = l), (t[19] = U));
  let W = V.every(U),
    oe = ae && W ? `` : vn,
    K;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = () => S.current.reduce((e, t) => e + (g.current.get(t) ?? 0), 0)), (t[20] = K))
    : (K = t[20]);
  let q = K,
    J;
  t[21] !== s || t[22] !== c || t[23] !== o
    ? ((J = () => {
        let e = gt(S.current, b.current, v.current);
        if ((o(!0), e === void 0)) {
          c(void 0, m.current, q()).then((e) => {
            e || o(!1);
          });
          return;
        }
        s.current = !0;
        let t = E.current;
        se(e)
          .then(() => e, Sn)
          .then(async (e) => {
            t === E.current ? (await c(e, m.current, q())) || o(!1) : (s.current = !1);
          });
      }),
      (t[21] = s),
      (t[22] = c),
      (t[23] = o),
      (t[24] = J))
    : (J = t[24]);
  let Y = J,
    X;
  return (
    t[25] !== d ||
    t[26] !== Y ||
    t[27] !== s ||
    t[28] !== p ||
    t[29] !== a ||
    t[30] !== n ||
    t[31] !== o
      ? ((X = async (e) => {
          if (a) return;
          let t = () => e.every(xn),
            r = () => o(!1);
          if (!t()) {
            r();
            return;
          }
          (o(!0), (m.current = ``), (S.current = e.map(bn)));
          let i = E.current,
            c = g.current,
            l = v.current,
            u = w.current,
            f = l.size > 0 ? e.filter((e) => l.has(e.key)).length : 0,
            h = 0,
            _ = new Set();
          if (
            ((s.current = !0),
            !(await (async () => {
              for (let n of e) {
                let { environmentId: e } = n;
                if (i !== E.current) return !1;
                if (!t()) return (r(), !1);
                if (l.has(n.key)) continue;
                let a = mt(le(), e, n);
                if (a === null) {
                  let t = u.get(n.key);
                  if (t === void 0) {
                    let e = ne();
                    ((t = { projectId: e, commandId: ee.make(`onboarding:project:create:${e}`) }),
                      u.set(n.key, t));
                  }
                  a = t.projectId;
                  let r = await d({
                    environmentId: e,
                    input: {
                      projectId: a,
                      commandId: t.commandId,
                      title: n.title,
                      workspaceRoot: n.path,
                      createWorkspaceRootIfMissing: !1,
                      defaultModelSelection: null,
                    },
                  });
                  if (i !== E.current) return !1;
                  if (r._tag !== `Success`) {
                    j(r) || (u.delete(n.key), _.add(e));
                    continue;
                  }
                }
                if (!t()) return (r(), !1);
                let o = await p({
                  environmentId: e,
                  input: { projectId: a, expectedWorkspaceRoot: n.path },
                });
                if (i !== E.current) return !1;
                o._tag === `Success`
                  ? (c.set(n.key, (c.get(n.key) ?? 0) + o.value.importedCount),
                    (h += o.value.skippedCount),
                    o.value.importedCount > 0 && b.current.set(n.key, G(e, a)),
                    o.value.skippedCount === 0 && ((f += 1), l.set(n.key, G(e, a))))
                  : j(o) || (u.delete(n.key), _.add(e));
              }
              return !0;
            })().finally(() => {
              s.current = !1;
            })))
          )
            return;
          for (let e of n) _.has(e.environmentId) && e.refresh();
          o(!1);
          let y = q();
          (f < e.length &&
            (y > 0 && h > 0
              ? (m.current = `Imported ${y} ${y === 1 ? `thread` : `threads`}. ${h} ${h === 1 ? `thread` : `threads`} could not be imported.`)
              : h > 0
                ? (m.current = `${h} ${h === 1 ? `thread could` : `threads could`} not be imported.`)
                : y > 0
                  ? (m.current = `Imported ${y} ${y === 1 ? `thread` : `threads`}. Some thread history could not be imported.`)
                  : (m.current = `Could not import thread history.`)),
            Y());
        }),
        (t[25] = d),
        (t[26] = Y),
        (t[27] = s),
        (t[28] = p),
        (t[29] = a),
        (t[30] = n),
        (t[31] = o),
        (t[32] = X))
      : (X = t[32]),
    {
      canWrite: ae,
      candidates: k,
      isNew: te,
      recent: N,
      selected: V,
      selectedKeys: re,
      setSelectedKeys: ie,
      visibleImportError: oe,
      runImport: X,
      finishAfterImport: Y,
    }
  );
}
function bn(e) {
  return e.key;
}
function xn(e) {
  return ge(e.environmentId, T);
}
function Sn() {}
function Cn(e) {
  return e.key;
}
function wn(e) {
  return e.key;
}
function Tn(e) {
  return e.key;
}
function En(e) {
  return (e.data?.candidates ?? []).map((t) => ({
    ...t,
    environmentId: e.environmentId,
    key: vt(e.environmentId, t.path),
  }));
}
function Dn(e) {
  let t = (0, Q.c)(23),
    { candidates: n, selectedKeys: r, onSelectionChange: i } = e,
    o,
    s,
    c,
    l;
  if (t[0] !== n || t[1] !== i || t[2] !== r) {
    let { repositories: e, other: a } = pt(n);
    o = a;
    let u;
    (t[7] !== i || t[8] !== r
      ? ((u = (e, t) => {
          let n = new Set(r);
          for (let r of e) t ? n.add(r) : n.delete(r);
          i(n);
        }),
        (t[7] = i),
        (t[8] = r),
        (t[9] = u))
      : (u = t[9]),
      (c = u));
    let d;
    (t[10] === r ? (d = t[11]) : ((d = (e) => r.has(e.key)), (t[10] = r), (t[11] = d)),
      (s = o.filter(d).length));
    let f;
    (t[12] !== r || t[13] !== c
      ? ((f = (e) => (0, $.jsx)(kn, { group: e, selectedKeys: r, onToggle: c }, e.key)),
        (t[12] = r),
        (t[13] = c),
        (t[14] = f))
      : (f = t[14]),
      (l = e.map(f)),
      (t[0] = n),
      (t[1] = i),
      (t[2] = r),
      (t[3] = o),
      (t[4] = s),
      (t[5] = c),
      (t[6] = l));
  } else ((o = t[3]), (s = t[4]), (c = t[5]), (l = t[6]));
  let u;
  t[15] !== o || t[16] !== s || t[17] !== r || t[18] !== c
    ? ((u =
        o.length > 0
          ? (0, $.jsxs)(Pe, {
              children: [
                (0, $.jsxs)(`div`, {
                  className: `flex items-center gap-2.5 rounded-md px-2 py-1.5 hover:bg-muted/40`,
                  children: [
                    (0, $.jsx)(Re, {
                      checked: s === o.length,
                      indeterminate: s > 0 && s < o.length,
                      onCheckedChange: (e) => c(o.map(On), e === !0),
                    }),
                    (0, $.jsxs)(Ne, {
                      className: `group flex min-w-0 flex-1 items-center gap-1.5 text-left`,
                      children: [
                        (0, $.jsx)(a, {
                          className: `size-3.5 shrink-0 text-muted-foreground transition-transform group-data-panel-open:rotate-90`,
                        }),
                        (0, $.jsx)(`span`, {
                          className: `truncate text-sm text-muted-foreground`,
                          children: `Other folders`,
                        }),
                        (0, $.jsxs)(`span`, {
                          className: `ml-auto shrink-0 text-xs text-muted-foreground tabular-nums`,
                          children: [o.length, ` `, o.length === 1 ? `folder` : `folders`],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, $.jsx)(Me, {
                  children: o.map((e) =>
                    (0, $.jsx)(
                      Nn,
                      {
                        candidate: e,
                        path: e.path,
                        nested: !0,
                        checked: r.has(e.key),
                        onCheckedChange: (t) => c([e.key], t),
                      },
                      e.key,
                    ),
                  ),
                }),
              ],
            })
          : null),
      (t[15] = o),
      (t[16] = s),
      (t[17] = r),
      (t[18] = c),
      (t[19] = u))
    : (u = t[19]);
  let d;
  return (
    t[20] !== l || t[21] !== u
      ? ((d = (0, $.jsxs)($.Fragment, { children: [l, u] })), (t[20] = l), (t[21] = u), (t[22] = d))
      : (d = t[22]),
    d
  );
}
function On(e) {
  return e.key;
}
function kn(e) {
  let t = (0, Q.c)(53),
    { group: n, selectedKeys: r, onToggle: i } = e,
    o,
    s;
  if (t[0] !== n.candidates || t[1] !== r) {
    o = n.candidates.map(jn);
    let e;
    (t[4] === r ? (e = t[5]) : ((e = (e) => r.has(e)), (t[4] = r), (t[5] = e)),
      (s = o.filter(e)),
      (t[0] = n.candidates),
      (t[1] = r),
      (t[2] = o),
      (t[3] = s));
  } else ((o = t[2]), (s = t[3]));
  let c = s.length,
    l = n.candidates.length === 1,
    u = n.candidates[0];
  if (l && u !== void 0) {
    let e = n.label,
      a = u.path,
      o;
    t[6] !== u.key || t[7] !== r
      ? ((o = r.has(u.key)), (t[6] = u.key), (t[7] = r), (t[8] = o))
      : (o = t[8]);
    let s;
    t[9] !== i || t[10] !== u.key
      ? ((s = (e) => i([u.key], e)), (t[9] = i), (t[10] = u.key), (t[11] = s))
      : (s = t[11]);
    let c;
    return (
      t[12] !== n.label || t[13] !== u || t[14] !== o || t[15] !== s
        ? ((c = (0, $.jsx)(Nn, {
            candidate: u,
            label: e,
            path: a,
            checked: o,
            onCheckedChange: s,
          })),
          (t[12] = n.label),
          (t[13] = u),
          (t[14] = o),
          (t[15] = s),
          (t[16] = c))
        : (c = t[16]),
      c
    );
  }
  let d = c === o.length,
    f = c > 0 && c < o.length,
    p;
  t[17] !== o || t[18] !== i
    ? ((p = (e) => i(o, e === !0)), (t[17] = o), (t[18] = i), (t[19] = p))
    : (p = t[19]);
  let m;
  t[20] !== d || t[21] !== f || t[22] !== p
    ? ((m = (0, $.jsx)(Re, { checked: d, indeterminate: f, onCheckedChange: p })),
      (t[20] = d),
      (t[21] = f),
      (t[22] = p),
      (t[23] = m))
    : (m = t[23]);
  let h;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, $.jsx)(a, {
        className: `size-3.5 shrink-0 text-muted-foreground transition-transform group-data-panel-open:rotate-90`,
      })),
      (t[24] = h))
    : (h = t[24]);
  let g;
  t[25] === n.label
    ? (g = t[26])
    : ((g = (0, $.jsx)(`span`, { className: `truncate text-sm font-medium`, children: n.label })),
      (t[25] = n.label),
      (t[26] = g));
  let _;
  t[27] === n.candidates
    ? (_ = t[28])
    : ((_ = new Set(n.candidates.flatMap(An))), (t[27] = n.candidates), (t[28] = _));
  let v;
  t[29] === _ ? (v = t[30]) : ((v = [..._]), (t[29] = _), (t[30] = v));
  let y;
  t[31] !== n.lastActiveAt || t[32] !== n.threadCount || t[33] !== v
    ? ((y = (0, $.jsx)(In, {
        sources: v,
        threadCount: n.threadCount,
        lastActiveAt: n.lastActiveAt,
      })),
      (t[31] = n.lastActiveAt),
      (t[32] = n.threadCount),
      (t[33] = v),
      (t[34] = y))
    : (y = t[34]);
  let b;
  t[35] !== y || t[36] !== g
    ? ((b = (0, $.jsxs)(Ne, {
        className: `group flex min-w-0 flex-1 items-center gap-1.5 text-left`,
        children: [h, g, y],
      })),
      (t[35] = y),
      (t[36] = g),
      (t[37] = b))
    : (b = t[37]);
  let x;
  t[38] !== b || t[39] !== m
    ? ((x = (0, $.jsxs)(`div`, {
        className: `flex items-center gap-2.5 rounded-md px-2 py-1.5 hover:bg-muted/40`,
        children: [m, b],
      })),
      (t[38] = b),
      (t[39] = m),
      (t[40] = x))
    : (x = t[40]);
  let S;
  if (t[41] !== n.candidates || t[42] !== i || t[43] !== r) {
    let e;
    (t[45] !== i || t[46] !== r
      ? ((e = (e) =>
          (0, $.jsx)(
            Nn,
            {
              candidate: e,
              path: e.path,
              nested: !0,
              checked: r.has(e.key),
              onCheckedChange: (t) => i([e.key], t),
            },
            e.key,
          )),
        (t[45] = i),
        (t[46] = r),
        (t[47] = e))
      : (e = t[47]),
      (S = n.candidates.map(e)),
      (t[41] = n.candidates),
      (t[42] = i),
      (t[43] = r),
      (t[44] = S));
  } else S = t[44];
  let C;
  t[48] === S ? (C = t[49]) : ((C = (0, $.jsx)(Me, { children: S })), (t[48] = S), (t[49] = C));
  let w;
  return (
    t[50] !== x || t[51] !== C
      ? ((w = (0, $.jsxs)(Pe, { defaultOpen: !0, children: [x, C] })),
        (t[50] = x),
        (t[51] = C),
        (t[52] = w))
      : (w = t[52]),
    w
  );
}
function An(e) {
  return e.sources;
}
function jn(e) {
  return e.key;
}
function Mn(e) {
  let t = (0, Q.c)(12),
    { path: n, className: r } = e,
    i;
  t[0] === n ? (i = t[1]) : ((i = _t(n)), (t[0] = n), (t[1] = i));
  let { name: a, parent: o } = i,
    s;
  t[2] === r
    ? (s = t[3])
    : ((s = H(`flex min-w-0 items-baseline font-mono`, r)), (t[2] = r), (t[3] = s));
  let c;
  t[4] === o
    ? (c = t[5])
    : ((c = o.length > 0 ? (0, $.jsx)(`span`, { className: `truncate`, children: o }) : null),
      (t[4] = o),
      (t[5] = c));
  let l;
  t[6] === a
    ? (l = t[7])
    : ((l = (0, $.jsx)(`span`, { className: `max-w-full shrink-0 truncate`, children: a })),
      (t[6] = a),
      (t[7] = l));
  let u;
  return (
    t[8] !== s || t[9] !== c || t[10] !== l
      ? ((u = (0, $.jsxs)(`span`, { className: s, children: [c, l] })),
        (t[8] = s),
        (t[9] = c),
        (t[10] = l),
        (t[11] = u))
      : (u = t[11]),
    u
  );
}
function Nn(e) {
  let t = (0, Q.c)(30),
    { candidate: n, label: r, path: i, nested: a, checked: o, onCheckedChange: s } = e,
    c = a !== void 0 && a,
    l = c && `pl-8`,
    u;
  t[0] === l
    ? (u = t[1])
    : ((u = H(
        `flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 hover:bg-muted/40 has-disabled:cursor-default`,
        l,
      )),
      (t[0] = l),
      (t[1] = u));
  let f;
  t[2] === s ? (f = t[3]) : ((f = (e) => s(e === !0)), (t[2] = s), (t[3] = f));
  let p;
  t[4] !== o || t[5] !== f
    ? ((p = (0, $.jsx)(Re, { checked: o, onCheckedChange: f })), (t[4] = o), (t[5] = f), (t[6] = p))
    : (p = t[6]);
  let m;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, $.jsx)(`span`, { className: `flex min-w-0 flex-1 items-baseline gap-2 truncate` })),
      (t[7] = m))
    : (m = t[7]);
  let h;
  t[8] === r
    ? (h = t[9])
    : ((h =
        r === void 0
          ? null
          : (0, $.jsx)(`span`, { className: `truncate text-sm font-medium`, children: r })),
      (t[8] = r),
      (t[9] = h));
  let g;
  t[10] !== r || t[11] !== i
    ? ((g =
        i === void 0
          ? null
          : (0, $.jsx)(Mn, {
              path: i,
              className: r === void 0 ? `text-xs` : `text-2xs text-muted-foreground`,
            })),
      (t[10] = r),
      (t[11] = i),
      (t[12] = g))
    : (g = t[12]);
  let _;
  t[13] !== h || t[14] !== g
    ? ((_ = (0, $.jsxs)(d, { render: m, children: [h, g] })), (t[13] = h), (t[14] = g), (t[15] = _))
    : (_ = t[15]);
  let v;
  t[16] === n.path
    ? (v = t[17])
    : ((v = (0, $.jsx)(E, { variant: `code`, children: n.path })), (t[16] = n.path), (t[17] = v));
  let y;
  t[18] !== v || t[19] !== _
    ? ((y = (0, $.jsxs)(D, { children: [_, v] })), (t[18] = v), (t[19] = _), (t[20] = y))
    : (y = t[20]);
  let b = c ? null : n.sources,
    x;
  t[21] !== n.lastActiveAt || t[22] !== n.threadCount || t[23] !== b
    ? ((x = (0, $.jsx)(In, {
        sources: b,
        threadCount: n.threadCount,
        lastActiveAt: n.lastActiveAt,
      })),
      (t[21] = n.lastActiveAt),
      (t[22] = n.threadCount),
      (t[23] = b),
      (t[24] = x))
    : (x = t[24]);
  let S;
  return (
    t[25] !== y || t[26] !== x || t[27] !== u || t[28] !== p
      ? ((S = (0, $.jsxs)(`label`, { className: u, children: [p, y, x] })),
        (t[25] = y),
        (t[26] = x),
        (t[27] = u),
        (t[28] = p),
        (t[29] = S))
      : (S = t[29]),
    S
  );
}
var Pn = { claudeAgent: `Claude Code`, codex: `Codex`, pi: `Pi` },
  Fn = new Intl.ListFormat(`en`, { type: `conjunction` }).format(z.literals.map((e) => Pn[e]));
function In(e) {
  let t = (0, Q.c)(12),
    { sources: n, threadCount: r, lastActiveAt: i } = e,
    a;
  t[0] === i ? (a = t[1]) : ((a = i === null ? null : Te(i)), (t[0] = i), (t[1] = a));
  let o = a,
    s = o === null ? `` : o.suffix === null ? `now` : o.value,
    c;
  t[2] === n
    ? (c = t[3])
    : ((c = z.literals.map((e) =>
        (0, $.jsx)(
          `span`,
          {
            className: `flex size-4 items-center justify-center`,
            children: n?.includes(e)
              ? (0, $.jsx)(`span`, {
                  role: `img`,
                  "aria-label": Pn[e],
                  children: (0, $.jsx)(qe, {
                    driverKind: A.make(e),
                    displayName: Pn[e],
                    iconClassName: `size-3`,
                  }),
                })
              : null,
          },
          e,
        ),
      )),
      (t[2] = n),
      (t[3] = c));
  let l;
  t[4] === r
    ? (l = t[5])
    : ((l = (0, $.jsx)(`span`, { className: `text-right`, children: r })), (t[4] = r), (t[5] = l));
  let u;
  t[6] === s
    ? (u = t[7])
    : ((u = (0, $.jsx)(`span`, { className: `text-right whitespace-nowrap`, children: s })),
      (t[6] = s),
      (t[7] = u));
  let d;
  return (
    t[8] !== c || t[9] !== l || t[10] !== u
      ? ((d = (0, $.jsxs)(`span`, {
          className: `ml-auto grid shrink-0 grid-cols-[1rem_1rem_1rem_2.5rem_2.25rem] items-center gap-x-1 text-xs text-muted-foreground tabular-nums`,
          children: [c, l, u],
        })),
        (t[8] = c),
        (t[9] = l),
        (t[10] = u),
        (t[11] = d))
      : (d = t[11]),
    d
  );
}
function Ln() {
  let e = (0, Q.c)(11),
    { state: t, busy: n, run: r } = Ze(),
    i = t?.pathSetup;
  if (!i) return null;
  let a;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, $.jsx)(Kt, { children: (0, $.jsx)(l, { className: `size-4` }) })), (e[0] = a))
    : (a = e[0]);
  let o;
  e[1] !== i.added || e[2] !== i.file
    ? ((o = (0, $.jsx)(`p`, {
        className: `min-w-0 flex-1 text-sm text-muted-foreground`,
        children: i.added
          ? (0, $.jsxs)($.Fragment, {
              children: [
                `Added to `,
                i.file,
                `. Open a new terminal to use `,
                (0, $.jsx)(`code`, { className: `font-mono`, children: `t3` }),
                `.`,
              ],
            })
          : (0, $.jsxs)($.Fragment, {
              children: [
                `Use `,
                (0, $.jsx)(`code`, { className: `font-mono`, children: `t3` }),
                ` from any terminal. Adds one line to`,
                ` `,
                i.file,
                `.`,
              ],
            }),
      })),
      (e[1] = i.added),
      (e[2] = i.file),
      (e[3] = o))
    : (o = e[3]);
  let s;
  e[4] !== n || e[5] !== r || e[6] !== i.added
    ? ((s = i.added
        ? null
        : (0, $.jsx)(S, {
            size: `xs`,
            variant: `outline`,
            disabled: n,
            onClick: () => r(`addToPath`),
            children: `Add to PATH`,
          })),
      (e[4] = n),
      (e[5] = r),
      (e[6] = i.added),
      (e[7] = s))
    : (s = e[7]);
  let c;
  return (
    e[8] !== o || e[9] !== s
      ? ((c = (0, $.jsxs)(`div`, {
          className: `flex min-h-10 items-center gap-3`,
          children: [a, o, s],
        })),
        (e[8] = o),
        (e[9] = s),
        (e[10] = c))
      : (c = e[10]),
    c
  );
}
var Rn = p(w);
function zn() {
  let e = (0, Q.c)(11),
    t = be(),
    n;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = { select: Vn }), (e[0] = n))
    : (n = e[0]);
  let r = We(n),
    i;
  e[1] === r
    ? (i = e[2])
    : ((i = r.startsWith(`agents:`) ? V(Rn(r.slice(7))) : void 0), (e[1] = r), (e[2] = i));
  let a = i,
    o = Ce(),
    { environments: s, isReady: c } = Se(),
    l = !c && (a !== void 0 || o === null),
    u = (a !== void 0 && s.some((e) => e.environmentId === a) ? a : void 0) ?? o,
    d;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = { select: Bn }), (e[3] = d))
    : (d = e[3]);
  let f = We(d),
    [p, m] = (0, Z.useState)(!1),
    h = Be();
  if (l) return null;
  if (u === null || !f || p) {
    let t;
    return (
      e[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, $.jsx)(Xe, {})), (e[4] = t))
        : (t = e[4]),
      t
    );
  }
  let g;
  e[5] !== t || e[6] !== h
    ? ((g = async (e) => {
        (m(!0),
          e === void 0
            ? await t({ to: `/`, replace: !0 })
            : await h(e, { replace: !0 }).catch(() => t({ to: `/`, replace: !0 })));
      }),
      (e[5] = t),
      (e[6] = h),
      (e[7] = g))
    : (g = e[7]);
  let _;
  return (
    e[8] !== u || e[9] !== g
      ? ((_ = (0, $.jsx)(Vt, { environmentId: u, onDone: g }, u)),
        (e[8] = u),
        (e[9] = g),
        (e[10] = _))
      : (_ = e[10]),
    _
  );
}
function Bn(e) {
  return e.pathname === `/welcome`;
}
function Vn(e) {
  return e.hash;
}
export { zn as component };
