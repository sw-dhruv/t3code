import { n as e } from "./connection-CUp8b5Es.js";
import {
  $T as t,
  AC as n,
  AE as r,
  AT as i,
  Ab as a,
  Am as o,
  BD as s,
  BE as c,
  Bm as l,
  Bw as u,
  DT as d,
  Db as f,
  Dw as p,
  EE as m,
  Eb as h,
  Eh as g,
  Em as ee,
  FT as te,
  GC as _,
  GE as ne,
  GT as v,
  Gp as re,
  HD as ie,
  HE as ae,
  IC as oe,
  IE as se,
  IT as ce,
  Ip as le,
  JT as ue,
  Jp as de,
  Jw as y,
  KD as fe,
  KT as b,
  Kp as pe,
  Kw as me,
  LC as he,
  LE as ge,
  LT as _e,
  MD as ve,
  ME as ye,
  MT as be,
  Mb as xe,
  Mx as Se,
  ND as Ce,
  NE as x,
  NT as we,
  Nw as Te,
  OT as Ee,
  Ob as S,
  Ow as De,
  PD as Oe,
  PE as ke,
  PT as Ae,
  Ph as je,
  QE as Me,
  Qm as Ne,
  Qp as Pe,
  Qw as Fe,
  Qx as Ie,
  RE as Le,
  RT as Re,
  Rh as ze,
  Rw as Be,
  SO as Ve,
  Sb as He,
  Sw as Ue,
  TE as We,
  TT as Ge,
  Tb as Ke,
  Th as C,
  UT as w,
  Um as qe,
  Up as T,
  Uw as E,
  VC as D,
  VD as Je,
  VE as Ye,
  Vw as Xe,
  Vx as Ze,
  WC as Qe,
  WE as $e,
  Wm as et,
  XE as tt,
  Xp as nt,
  Xw as O,
  YE as rt,
  Yw as it,
  _C as k,
  _D as at,
  _h as ot,
  aD as st,
  aE as ct,
  ay as lt,
  bO as ut,
  bT as dt,
  bh as ft,
  bv as A,
  cD as pt,
  cO as j,
  cS as mt,
  cT as ht,
  cp as gt,
  dC as _t,
  dD as vt,
  dE as yt,
  dS as bt,
  dT as M,
  dh as xt,
  dw as St,
  fC as Ct,
  fD as wt,
  fE as Tt,
  fw as Et,
  gD as Dt,
  gO as Ot,
  gT as kt,
  gv as At,
  gw as jt,
  gx as Mt,
  hD as Nt,
  hO as Pt,
  hv as Ft,
  hw as It,
  hx as Lt,
  iD as Rt,
  iE as zt,
  iO as N,
  iy as Bt,
  jC as Vt,
  jD as Ht,
  jT as Ut,
  jb as Wt,
  kT as Gt,
  kb as Kt,
  kh as P,
  l as qt,
  lC as Jt,
  lD as Yt,
  lE as Xt,
  lO as F,
  lT as Zt,
  mD as Qt,
  mT as $t,
  mw as I,
  nD as en,
  nT as L,
  oC as tn,
  oD as nn,
  pD as rn,
  pE as an,
  pw as on,
  qE as sn,
  qT as cn,
  qm as ln,
  qp as un,
  rE as R,
  rO as dn,
  rT as z,
  ry as fn,
  sC as B,
  sD as pn,
  sT as mn,
  sh as hn,
  uC as V,
  uD as gn,
  uE as _n,
  uT as H,
  up as vn,
  uw as yn,
  vC as U,
  vD as bn,
  vT as xn,
  vw as W,
  ww as Sn,
  wx as Cn,
  xT as G,
  xw as wn,
  xx as Tn,
  yC as K,
  yD as En,
  yE as Dn,
  yh as On,
  yv as kn,
  zD as An,
  zE as q,
  zw as jn,
} from "./utils-1Y4QGQo8.js";
import { i as Mn, n as Nn } from "./publicConfig-XqEWokgX.js";
var Pn = `~effect/Cache`,
  Fn = (e, t) =>
    nn((n) => {
      let r = Object.create(In);
      return (
        (r.lookup = (t) => Nt(e(t), (e) => fe(n, e))),
        (r.map = _n()),
        (r.capacity = t.capacity),
        (r.timeToLive = t.timeToLive ? (e, n) => Ht(t.timeToLive(e, n)) : Ln),
        Qt(r)
      );
    }),
  In = {
    ...Pt,
    [Pn]: Pn,
    toJSON() {
      return { _id: `Cache`, capacity: this.capacity, map: this.map };
    },
  },
  Ln = (e, t) => ve,
  Rn = ut(2, (e, t) =>
    Ot((n) => {
      let r = Xt(e.map, t);
      if (N(r) && (yt(e.map, t), !Vn(r.value, n))) return (Tt(e.map, t, r.value), r.value.await(n));
      let i = new zn(n, e.lookup(t));
      i.onInterrupt = () => Bn(e, t, i);
      let a = !1;
      i.fiber.addObserver((r) => {
        if (((i.onInterrupt = void 0), pn(r))) {
          Bn(e, t, i);
          return;
        }
        let o = e.timeToLive(r, t);
        Oe(o)
          ? ((a = !0), Bn(e, t, i))
          : Ce(o) && (i.expiresAt = n.getRef(st).currentTimeMillisUnsafe() + An(o));
      });
      let o = i.fiber.pollUnsafe();
      return (
        a || (o !== void 0 && pn(o)) || Tt(e.map, t, i),
        Number.isFinite(e.capacity) && Hn(e),
        i.await(n)
      );
    }),
  ),
  zn = class {
    expiresAt;
    awaiters;
    fiber;
    onInterrupt;
    constructor(e, t) {
      ((this.fiber = vt(e, t, !0, !0)), (this.awaiters = 0), (this.expiresAt = void 0));
    }
    await(e) {
      return e === void 0
        ? Ot((e) => this.await(e))
        : this.fiber.pollUnsafe() ||
            (this.awaiters++,
            wt(
              e,
              () => (
                this.awaiters--,
                this.awaiters > 0 || this.fiber.pollUnsafe()
                  ? Dt
                  : (this.onInterrupt?.(), Yt(this.fiber))
              ),
            ),
            gn(this.fiber));
    }
  },
  Bn = (e, t, n) => {
    let r = Xt(e.map, t);
    N(r) && r.value === n && yt(e.map, t);
  },
  Vn = (e, t) => e.expiresAt !== void 0 && t.getRef(st).currentTimeMillisUnsafe() >= e.expiresAt,
  Hn = (e) => {
    let t = an(e.map) - e.capacity;
    if (!(t <= 0)) {
      for (let [n] of e.map) if ((yt(e.map, n), t--, t === 0)) return;
    }
  },
  Un = `~effect/ManagedRuntime`,
  Wn = Je(`effect/ManagedRuntime/DisposingRuntimes`, { defaultValue: () => new Set() }),
  Gn = (e, t) => {
    let n = t?.memoMap ?? se(),
      r = sn(`sequential`),
      a = ne(r, `sequential`),
      o = ne(r, `parallel`),
      s = new WeakSet(),
      c = new WeakSet(),
      l = {
        onFiberStart(e) {
          (s.add(e), !c.has(e) && bt(e, o));
        },
      },
      f = (e) =>
        e
          ? {
              ...e,
              onFiberStart: e.onFiberStart
                ? (t) => {
                    (l.onFiberStart(t), e.onFiberStart(t));
                  }
                : l.onFiberStart,
            }
          : l,
      p,
      m,
      h = zt(
        (t) => (
          (p ||= Gt(
            cn(ye(e, n, a), (e) =>
              b(() => {
                g.cachedContext = e;
              }),
            ),
            {
              scheduler: t.cache.scheduler,
              onFiberStart(e) {
                (s.add(e), bt(e, o));
              },
            },
          )),
          it(mt(p))
        ),
      ),
      g = {
        [Un]: Un,
        memoMap: n,
        scope: r,
        contextEffect: h,
        cachedContext: void 0,
        context() {
          return g.cachedContext === void 0
            ? Ut(g.contextEffect)
            : Promise.resolve(g.cachedContext);
        },
        dispose() {
          return Ut(g.disposeEffect);
        },
        [Symbol.asyncDispose]() {
          return g.dispose();
        },
        disposeEffect: zt((e) => {
          if (m !== void 0) {
            if (e.getRef(Wn).has(g)) return R;
            for (let t = e; t; t = t._parent) if (s.has(t)) return R;
            return rt(m);
          }
          pt(e);
          let t = (m = Me());
          for (let t = e; t; t = t._parent) (c.add(t), rn(o, t));
          return (
            (g.contextEffect = u(`ManagedRuntime disposed`)),
            (g.cachedContext = void 0),
            $e(g.scope, Rt).pipe(G(Wn, new Set(e.getRef(Wn)).add(g)), Xe(tt(t, Rt)))
          );
        }),
        runFork(e, t) {
          return g.cachedContext === void 0 ? Gt(J(g, e), f(t)) : i(g.cachedContext)(e, f(t));
        },
        runCallback(e, t) {
          return g.cachedContext === void 0 ? d(J(g, e), f(t)) : Ee(g.cachedContext)(e, f(t));
        },
        runSyncExit(e) {
          return g.cachedContext === void 0 ? ce(J(g, e)) : _e(g.cachedContext)(e);
        },
        runSync(e) {
          return g.cachedContext === void 0 ? te(J(g, e)) : Re(g.cachedContext)(e);
        },
        runPromiseExit(e, t) {
          return g.cachedContext === void 0 ? be(J(g, e), f(t)) : we(g.cachedContext)(e, f(t));
        },
        runPromise(e, t) {
          return g.cachedContext === void 0 ? Ut(J(g, e), f(t)) : Ae(g.cachedContext)(e, f(t));
        },
      };
    return g;
  };
function J(e, t) {
  return y(e.contextEffect, (e) => dt(t, e));
}
var Kn = 128;
function qn(e) {
  let t = new Set(),
    n = [e],
    r = 0;
  for (; n.length > 0 && r < Kn;) {
    let e = n.pop();
    if (((r += 1), typeof e != `object` || !e || t.has(e))) continue;
    t.add(e);
    let i = e;
    if (typeof i.traceId == `string` && i.traceId.trim().length > 0) return i.traceId;
    if (Array.isArray(i.errors)) for (let e = i.errors.length - 1; e >= 0; --e) n.push(i.errors[e]);
    if (m(e))
      for (let t = e.reasons.length - 1; t >= 0; --t) {
        let r = e.reasons[t];
        switch (r?._tag) {
          case `Fail`:
            n.push(r.error);
            break;
          case `Die`:
            n.push(r.defect);
        }
      }
    `cause` in i && n.push(i.cause);
  }
  return null;
}
var Jn = class extends ie()(`@t3tools/client-runtime/relay/discovery/RelayEnvironmentDiscovery`) {},
  Yn = { environments: new Map(), listed: !1, refreshing: !1, offline: !1, error: j() };
function Xn(e, t) {
  return e.environments.has(t) ? `registered` : e.listed ? `unregistered` : `unknown`;
}
function Zn(e, t) {
  return t.environmentId === e.environmentId
    ? t.endpoint.httpBaseUrl !== e.endpoint.httpBaseUrl ||
      t.endpoint.wsBaseUrl !== e.endpoint.wsBaseUrl ||
      t.endpoint.providerKind !== e.endpoint.providerKind
      ? E(
          new o({
            reason: `configuration`,
            detail: `Relay returned status for a different environment endpoint.`,
          }),
        )
      : t.descriptor !== void 0 && t.descriptor.environmentId !== e.environmentId
        ? E(
            new o({
              reason: `configuration`,
              detail: `Relay returned a descriptor for a different environment.`,
            }),
          )
        : w(t)
    : E(
        new o({
          reason: `configuration`,
          detail: `Relay returned status for a different environment.`,
        }),
      );
}
var Qn = O(`clientRuntime.discovery.relayAccountId`)(function* (e) {
    let t = yield* Pe(e).pipe(kt),
      n = N(t) ? t.value.sub : void 0;
    return typeof n == `string` && n.length > 0 ? F(n) : j();
  }),
  $n = O(`RelayEnvironmentDiscovery.make`)(function* () {
    let e = yield* T,
      t = yield* ln,
      n = yield* le,
      r = yield* gt,
      i = yield* At(Yn),
      o = yield* Ie(1),
      s = yield* Ie(1),
      c = yield* S(!1),
      l = yield* S(!1),
      u = yield* S(0),
      d = yield* S(j()),
      m = yield* S(0),
      g = yield* S(new Map()),
      te = O(`RelayEnvironmentDiscovery.clearOfflineReport`)(function* (e) {
        yield* Wt(g, (t) => {
          if (!t.has(e)) return t;
          let n = new Map(t);
          return (n.delete(e), n);
        });
      }),
      _ = O(`RelayEnvironmentDiscovery.updateEnvironment`)(function* (e, t, n) {
        (yield* h(u)) === e &&
          (yield* A(i, (e) => {
            let r = e.environments.get(t);
            if (r === void 0) return e;
            let i = new Map(e.environments);
            return (i.set(t, n(r)), { ...e, environments: i });
          }));
      }),
      ne = O(`RelayEnvironmentDiscovery.refreshStatus`)(function* (t, n, r) {
        let i = yield* e
          .getEnvironmentStatus({ clerkToken: n, scopes: [Bt, fn], environmentId: r.environmentId })
          .pipe(
            M(ee),
            y((e) => Zn(r, e)),
            Ge,
          );
        if (i._tag === `Success`) {
          if (i.success.status === `offline`) {
            let e = `${i.success.endpoint.httpBaseUrl}\n${i.success.error ?? ``}`;
            (yield* Kt(g, (t) =>
              t.get(r.environmentId) === e ? [!1, t] : [!0, new Map(t).set(r.environmentId, e)],
            )) &&
              (yield* Zt(`Relay environment health check reported offline`, {
                environmentId: i.success.environmentId,
                endpoint: i.success.endpoint.httpBaseUrl,
                message: i.success.error,
                traceId: i.success.traceId,
              }));
          } else yield* te(r.environmentId);
          yield* _(t, r.environmentId, (e) => ({
            ...e,
            availability: i.success.status,
            status: F(i.success),
            error: j(),
          }));
        } else
          (yield* te(r.environmentId),
            yield* _(t, r.environmentId, (e) => ({
              ...e,
              availability: `error`,
              error: F(i.failure),
            })));
      }),
      v = o.withPermits(1)(
        z(function* () {
          if ((yield* a(l, !0), (yield* n.status) === `offline`)) {
            yield* A(i, (e) => ({ ...e, refreshing: !1, offline: !0 }));
            return;
          }
          let r = yield* h(u);
          (yield* a(m, r),
            yield* kn(i, {
              environments: new Map(),
              listed: !1,
              refreshing: !0,
              offline: !1,
              error: j(),
            }));
          let o = yield* Ge(t.clerkToken);
          if (o._tag === `Failure`) {
            let e = o.failure;
            if (e._tag === `ConnectionBlockedError` && e.reason === `authentication`) {
              if ((yield* h(u)) !== r) return;
              yield* A(i, (e) => ({ ...e, refreshing: !1 }));
              return;
            }
            return yield* e;
          }
          let s = o.success;
          if ((yield* h(u)) !== r) return;
          let c = yield* Qn(s),
            f = yield* h(d);
          (N(f) &&
            (!N(c) || f.value !== c.value) &&
            ((r = yield* xe(u, (e) => e + 1)), yield* a(m, r)),
            yield* a(d, c));
          let p = yield* e.listEnvironments({ clerkToken: s }).pipe(M(ee));
          if ((yield* h(u)) !== r) return;
          let g = new Map();
          for (let e of p)
            g.set(e.environmentId, {
              environment: e,
              availability: `checking`,
              status: j(),
              error: j(),
            });
          (yield* A(i, (e) => ({ ...e, environments: g, listed: !0 })),
            yield* Fe(p, (e) => ne(r, s, e), { concurrency: `unbounded`, discard: !0 }),
            (yield* h(u)) === r && (yield* A(i, (e) => ({ ...e, refreshing: !1 }))));
        }).pipe(
          Be((e) =>
            z(function* () {
              let t = yield* h(m);
              (yield* h(u)) === t && (yield* A(i, (t) => ({ ...t, refreshing: !1, error: F(e) })));
            }),
          ),
        ),
      ),
      re = O(`RelayEnvironmentDiscovery.checkRegistrations`)(
        function* () {
          if (!(yield* h(l)) || (yield* n.status) === `offline` || dn(yield* t.identity)) return;
          let r = yield* Ft(i);
          if (!r.listed || r.refreshing || N(r.error)) return yield* v;
          let a = yield* h(u),
            o = yield* t.clerkToken,
            s = yield* e.listEnvironments({ clerkToken: o });
          if ((yield* h(u)) !== a) return;
          let c = (yield* Ft(i)).environments;
          (s.length === c.size && s.every((e) => c.has(e.environmentId))) || (yield* v);
        },
        Be((e) => mn(`Relay foreground registration check failed`, { error: e })),
      ),
      ie = a(c, !0).pipe(
        p(
          s.withPermitsIfAvailable(1)(
            z(function* () {
              for (; yield* f(c, !1);) yield* re();
            }),
          ),
        ),
      );
    return (
      yield* n.changes.pipe(
        Tn,
        Ze((e) =>
          e === `offline`
            ? A(i, (e) => ({ ...e, refreshing: !1, offline: !0 }))
            : h(l).pipe(y((e) => (e ? v : R))),
        ),
        L,
      ),
      yield* r.changes.pipe(
        Ze((e) =>
          e === `credentials-changed`
            ? z(function* () {
                (yield* Wt(u, (e) => e + 1),
                  yield* a(d, j()),
                  yield* a(g, new Map()),
                  yield* kn(i, Yn),
                  yield* v.pipe(L));
              })
            : vn(e)
              ? ie.pipe(L)
              : R,
        ),
        L,
      ),
      Jn.of({ state: i, refresh: v })
    );
  }),
  er = x(Jn, $n());
function tr() {
  return typeof window < `u` && window.desktopBridge?.getLocalEnvironmentEnabled() === !1;
}
var nr = _t([`configured`, `window-origin`, `desktop-managed`]),
  rr = _t([`http-base-url`, `websocket-base-url`, `development-server-url`, `window-location-url`]),
  ir = class extends K()(`PrimaryEnvironmentUrlInvalidError`, {
    source: nr,
    urlKind: rr,
    cause: B(),
  }) {
    get message() {
      return `Could not parse ${this.urlKind} for the ${this.source} primary environment target.`;
    }
  },
  ar = class extends K()(`PrimaryEnvironmentProtocolUnsupportedError`, {
    source: nr,
    protocol: k,
  }) {
    get message() {
      return `The ${this.source} primary environment target uses unsupported protocol ${this.protocol}.`;
    }
  },
  or = class extends K()(`DesktopEnvironmentBootstrapIncompleteError`, {
    hasHttpBaseUrl: tn,
    hasWsBaseUrl: tn,
  }) {
    get message() {
      return `Desktop bootstrap is missing ${[...(this.hasHttpBaseUrl ? [] : [`httpBaseUrl`]), ...(this.hasWsBaseUrl ? [] : [`wsBaseUrl`])].join(` and `)} for the local environment.`;
    }
  },
  sr = class extends K()(`PrimaryEnvironmentDisabledError`, {}) {
    get message() {
      return `The local environment is disabled.`;
    }
  },
  cr = new Set([`127.0.0.1`, `::1`, `localhost`]);
function lr() {
  return (
    (window.desktopBridge?.getLocalEnvironmentBootstraps() ?? []).find((e) => e.id === `primary`) ??
    null
  );
}
function ur(e) {
  try {
    return e.baseUrl === void 0 ? new URL(e.rawValue) : new URL(e.rawValue, e.baseUrl);
  } catch (t) {
    throw new ir({ source: e.source, urlKind: e.urlKind, cause: t });
  }
}
function dr(e, t, n) {
  return ur({ rawValue: e, baseUrl: window.location.origin, source: t, urlKind: n }).toString();
}
function fr(e) {
  return e
    .trim()
    .toLowerCase()
    .replace(/^\[(.*)\]$/, `$1`);
}
function pr(e) {
  return cr.has(fr(e));
}
function mr(e) {
  return e.target.httpBaseUrl;
}
function hr() {
  return null;
}
function gr() {
  let e = ur({
      rawValue: window.location.origin,
      source: `window-origin`,
      urlKind: `http-base-url`,
    }),
    t = e.toString();
  if (e.protocol === `http:`) e.protocol = `ws:`;
  else if (e.protocol === `https:`) e.protocol = `wss:`;
  else throw new ar({ source: `window-origin`, protocol: e.protocol });
  return { source: `window-origin`, target: { httpBaseUrl: t, wsBaseUrl: e.toString() } };
}
function _r() {
  let e = lr();
  if (!e || (!e.httpBaseUrl && !e.wsBaseUrl)) return null;
  if (!e.httpBaseUrl || !e.wsBaseUrl)
    throw new or({ hasHttpBaseUrl: !!e.httpBaseUrl, hasWsBaseUrl: !!e.wsBaseUrl });
  return {
    source: `desktop-managed`,
    target: {
      httpBaseUrl: dr(e.httpBaseUrl, `desktop-managed`, `http-base-url`),
      wsBaseUrl: dr(e.wsBaseUrl, `desktop-managed`, `websocket-base-url`),
    },
  };
}
function vr(e, t) {
  let n = yr();
  if (!n) throw new sr();
  let r = ur({ rawValue: mr(n), source: n.source, urlKind: `http-base-url` });
  return ((r.pathname = e), t && (r.search = new URLSearchParams(t).toString()), r.toString());
}
function yr() {
  if (tr()) return null;
  let t = e();
  return t
    ? { source: `configured`, target: { httpBaseUrl: t.httpBaseUrl, wsBaseUrl: t.wsBaseUrl } }
    : (_r() ?? hr() ?? gr());
}
var br = ie(`@t3tools/web/environments/primary/httpClient/PrimaryEnvironmentHttpClient`),
  xr = v(() => et(vr(`/`))),
  Sr = x(br, xr),
  Y = null;
function Cr() {
  let t = e();
  if (t) return Promise.resolve(t.credential);
  if (typeof window > `u`) return Promise.resolve(null);
  let n = window.desktopBridge;
  return n
    ? ((Y ??= n.getLocalEnvironmentBearerToken().catch((e) => {
        throw ((Y = null), e);
      })),
      Y)
    : Promise.resolve(null);
}
function wr() {
  return typeof window > `u` ||
    window.desktopBridge !== void 0 ||
    !window.location.origin.startsWith(`http`)
    ? !1
    : new URL(vr(`/`)).origin === window.location.origin;
}
function Tr(e) {
  return e.pipe(Ke((e) => xn(Cr).pipe(H((t) => (t ? Mt(e, t) : e)))));
}
function Er() {
  return ae(
    b(() => {
      let e = qe(globalThis.fetch);
      if (wr()) return ge(e, Ye(xt, { credentials: `include` }));
      let t = x(He, H(He, Tr)).pipe(q(e));
      return ge(t, Ye(xt, { credentials: `omit` }));
    }),
  );
}
var Dr = Er(),
  Or = U({ kty: V(`EC`), crv: V(`P-256`), x: k.check(D()), y: k.check(D()) });
function kr(e) {
  try {
    let t = new URL(e);
    return ((t.hash = ``), (t.search = ``), t.toString());
  } catch {
    return null;
  }
}
var Ar = class extends K()(`DpopProofError`, { message: k, cause: Qe(B()) }) {},
  X = (e) => new TextEncoder().encode(e),
  jr = (e) => W(X(JSON.stringify(e))),
  Mr = (e) => y(I, (t) => t.digest(jt, e)).pipe(H(W)),
  Nr = (e) => Mr(X(JSON.stringify({ crv: e.crv, kty: e.kty, x: e.x, y: e.y }))),
  Pr = O(`DpopProof.createProof`)(function* (e) {
    let t = kr(e.url);
    if (t === null) return yield* new Ar({ message: `DPoP URL is invalid.` });
    let n = yield* wn,
      r = jr({ typ: `dpop+jwt`, alg: `ES256`, jwk: e.key.publicJwk }),
      i = jr({
        htm: e.method.toUpperCase(),
        htu: t,
        jti: yield* n.uuidV4(),
        iat: Math.floor((yield* Dn) / 1e3),
        ...(e.accessToken ? { ath: yield* Mr(X(e.accessToken)) } : {}),
      }),
      a = yield* e.key.sign(X(`${r}.${i}`));
    return `${r}.${i}.${W(a)}`;
  }),
  Fr = (e) =>
    x(
      un,
      z(function* () {
        let t = yield* wn,
          n = yield* I,
          r = yield* jn(),
          i = Rn(
            yield* Fn(
              () =>
                e.loadOrCreateKey.pipe(
                  y((e) => Nr(e.publicJwk).pipe(H((t) => ({ key: e, thumbprint: t })))),
                  G(I, n),
                  dt(r),
                ),
              { capacity: 1, timeToLive: (e) => (en(e) ? ve : s) },
            ),
            void 0,
          );
        return un.of({
          thumbprint: i.pipe(
            H((e) => e.thumbprint),
            M((t) => new re({ keyStore: e.keyStore, cause: t })),
            ct(`managedRelayDpopSigner.loadThumbprint`),
          ),
          createProof: O(`managedRelayDpopSigner.createProof`)(function* (e) {
            let r = (t) => new pe({ method: e.method, url: e.url, cause: t }),
              a = yield* i.pipe(M(r));
            return yield* Pr({ ...e, key: a.key }).pipe(G(wn, t), G(I, n), M(r));
          }),
        });
      }),
    ),
  Ir = 15e3,
  Lr = 3e5,
  Rr = he(de),
  zr = class extends K()(`ManagedRelaySessionError`, { message: k, cause: Qe(B()) }) {},
  Z = ft(null).pipe(On, P(`managed-relay:session`));
function Br(e) {
  return je(e, Z).pipe(
    Se((e) => e?.accountId ?? null),
    Tn,
    Cn(1),
  );
}
function Vr(e) {
  return e.readClerkToken().pipe(
    me(
      (e) => !!e,
      () => new zr({ message: `The T3 Connect session token is unavailable.` }),
    ),
  );
}
function Hr(e, t, n) {
  let r = e.get(Z);
  return !r || r.accountId !== t
    ? E(new zr({ message: `Sign in to T3 Connect before ${n}.` }))
    : Vr(r);
}
var Ur = O(`clientRuntime.managedRelaySession.deregisterEnvironment`)(function* (e, t) {
    let n = yield* Hr(e, t.accountId, `deregistering an environment`);
    yield* (yield* T).unlinkEnvironment({ clerkToken: n, environmentId: t.environmentId });
  }),
  Wr = O(`clientRuntime.managedRelaySession.createT3ChatLinkRequest`)(function* (e, t) {
    let n = yield* Hr(e, t.accountId, `linking T3 Chat`);
    return (yield* (yield* T).createT3ChatLinkRequest({ clerkToken: n })).url;
  }),
  Gr = O(`clientRuntime.managedRelaySession.unlinkT3Chat`)(function* (e, t) {
    let n = yield* Hr(e, t.accountId, `unlinking T3 Chat`);
    yield* (yield* T).unlinkT3Chat({ clerkToken: n });
  });
function Kr(e, t) {
  let n = e(Z);
  return !n || n.accountId !== t
    ? E(new zr({ message: `Sign in to T3 Connect before loading relay data.` }))
    : Vr(n);
}
function qr(e) {
  let t = r(e);
  return {
    message:
      Rr(t) && t.relayError
        ? l(t.relayError)
        : t instanceof Error
          ? t.message
          : `Could not load T3 Connect data.`,
    traceId: qn(t),
  };
}
function Jr(e) {
  let t = e._tag === `Failure` ? qr(e.cause) : null;
  return {
    data: ze(e, () => null),
    error: t?.message ?? null,
    errorTraceId: t?.traceId ?? null,
    isPending: e.waiting,
  };
}
var Yr = (e) => (t) =>
  t.pipe(
    ue((t) => {
      if (We(t)) return R;
      let { message: n, traceId: r } = qr(t);
      return ht(`[t3-cloud] Relay ${e} listing failed`).pipe(De({ message: n, traceId: r }));
    }),
  );
function Xr(e, t) {
  let n = t?.staleTimeMs ?? Ir,
    i = t?.idleTtlMs ?? Lr,
    a = O(`managedRelayState.observe`)(function* (e, n) {
      return (
        t?.onQueryEvent?.({ ...e, phase: `start` }),
        yield* n.pipe(
          $t((n) =>
            b(() => {
              if (n._tag === `Success`) {
                t?.onQueryEvent?.({ ...e, phase: `success` });
                return;
              }
              let i = r(n.cause);
              t?.onQueryEvent?.({
                ...e,
                phase: `failure`,
                message: i instanceof Error ? i.message : String(i),
                traceId: qn(i),
              });
            }),
          ),
        )
      );
    }),
    o = ot((t) =>
      e
        .atom((e) =>
          z(function* () {
            let n = { operation: `environments`, accountId: t },
              r = yield* a({ ...n, stage: `clerk-token` }, Kr(e, t)),
              i = yield* T;
            return yield* a(
              { ...n, stage: `relay-request` },
              i.listEnvironments({ clerkToken: r }),
            );
          }).pipe(Yr(`environment`)),
        )
        .pipe(
          g({ staleTime: n, revalidateOnMount: !0 }),
          C(i),
          P(`managed-relay:environments:${t}`),
        ),
    ),
    s = ot((t) =>
      e
        .atom((e) =>
          z(function* () {
            let n = { operation: `devices`, accountId: t },
              r = yield* a({ ...n, stage: `clerk-token` }, Kr(e, t)),
              i = yield* T;
            return yield* a({ ...n, stage: `relay-request` }, i.listDevices({ clerkToken: r }));
          }).pipe(Yr(`device`)),
        )
        .pipe(g({ staleTime: n, revalidateOnMount: !0 }), C(i), P(`managed-relay:devices:${t}`)),
    ),
    c = ot((t) =>
      e
        .atom((e) =>
          z(function* () {
            let n = { operation: `t3chat-link`, accountId: t },
              r = yield* a({ ...n, stage: `clerk-token` }, Kr(e, t)),
              i = yield* T;
            return yield* a({ ...n, stage: `relay-request` }, i.getT3ChatLink({ clerkToken: r }));
          }),
        )
        .pipe(
          g({ staleTime: n, revalidateOnMount: !0 }),
          C(i),
          P(`managed-relay:t3chat-link:${t}`),
        ),
    );
  return {
    environmentsAtom: o,
    devicesAtom: s,
    t3ChatLinkAtom: c,
    refreshEnvironments(e, t) {
      e.refresh(o(t));
    },
    refreshDevices(e, t) {
      e.refresh(s(t));
    },
    refreshT3ChatLink(e, t) {
      e.refresh(c(t));
    },
  };
}
function Zr(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
function Qr(e) {
  return Array.isArray(e)
    ? `[${e.map(Qr).join(`,`)}]`
    : Zr(e)
      ? `{${Object.entries(e)
          .filter(([, e]) => e !== void 0)
          .sort(([e], [t]) => (e < t ? -1 : +(e > t)))
          .map(([e, t]) => `${JSON.stringify(e)}:${Qr(t)}`)
          .join(`,`)}}`
      : (JSON.stringify(e) ?? `null`);
}
var $r = `dpop+jwt`,
  ei = `ES256`,
  ti = Or;
_t([
  `missing_proof`,
  `malformed_proof`,
  `key_mismatch`,
  `method_mismatch`,
  `url_mismatch`,
  `access_token_hash_mismatch`,
  `time_window`,
  `invalid_signature`,
  `invalid_proof`,
]);
var ni = U({ ...Or.fields, d: _(Ct) }),
  ri = oe(U({ typ: V($r), alg: V(ei), jwk: ni }));
Vt(ri);
var ii = oe(U({ htm: k.check(D()), htu: k.check(D()), jti: k.check(D()), iat: Jt, ath: _(k) }));
Vt(ii);
function ai(e) {
  return Qr({ crv: e.crv, kty: e.kty, x: e.x, y: e.y });
}
function oi(e) {
  return Ve(ai(e), (e) => new TextEncoder().encode(e), Ne, W);
}
var si = class extends K()(`BrowserDpopError`, { message: k, cause: Qe(B()) }) {},
  ci = he(si),
  li = `t3code:cloud-auth`,
  ui = 1,
  Q = `keys`,
  di = `relay-dpop-proof-key`,
  fi = n(ti),
  pi = Le(It, Et).pipe(c(Ue));
function $(e, t) {
  return new si({ message: e, ...(t === void 0 ? {} : { cause: t }) });
}
function mi() {
  return Te((e) => {
    let t = indexedDB.open(li, ui);
    (t.addEventListener(`error`, () =>
      e(E($(`Could not open DPoP key storage.`, t.error ?? void 0))),
    ),
      t.addEventListener(`upgradeneeded`, () => {
        t.result.objectStoreNames.contains(Q) || t.result.createObjectStore(Q);
      }),
      t.addEventListener(`success`, () => e(w(t.result))));
  });
}
function hi() {
  return typeof indexedDB > `u`
    ? w(null)
    : Sn(
        mi(),
        (e) =>
          Te((t) => {
            let n = e.transaction(Q, `readonly`).objectStore(Q).get(di);
            (n.addEventListener(`error`, () =>
              t(E($(`Could not read DPoP key.`, n.error ?? void 0))),
            ),
              n.addEventListener(`success`, () => t(w(n.result ?? null))));
          }),
        (e) => b(() => e.close()),
      );
}
function gi(e) {
  return typeof indexedDB > `u`
    ? R
    : Sn(
        mi(),
        (t) =>
          Te((n) => {
            let r = t.transaction(Q, `readwrite`);
            (r.addEventListener(`error`, () =>
              n(E($(`Could not write DPoP key.`, r.error ?? void 0))),
            ),
              r.addEventListener(`complete`, () => n(R)),
              r.objectStore(Q).put(e, di));
          }),
        (e) => b(() => e.close()),
      );
}
var _i = z(function* () {
    let e = yield* t({
        try: () =>
          crypto.subtle.generateKey({ name: `ECDSA`, namedCurve: `P-256` }, !0, [`sign`, `verify`]),
        catch: (e) => $(`Could not generate DPoP proof key.`, e),
      }),
      n = yield* t({
        try: () => crypto.subtle.exportKey(`jwk`, e.privateKey),
        catch: (e) => $(`Could not export DPoP private key.`, e),
      }),
      r = yield* t({
        try: () => crypto.subtle.exportKey(`jwk`, e.publicKey),
        catch: (e) => $(`Could not export DPoP public key.`, e),
      }).pipe(
        y((e) => fi(e)),
        M((e) => (ci(e) ? e : $(`Generated DPoP public key is invalid.`, e))),
      );
    return {
      privateKey: yield* t({
        try: () =>
          crypto.subtle.importKey(`jwk`, n, { name: `ECDSA`, namedCurve: `P-256` }, !1, [`sign`]),
        catch: (e) => $(`Could not import DPoP private key.`, e),
      }),
      publicJwk: r,
      thumbprint: oi(r),
    };
  }),
  vi = Fr({
    keyStore: `indexed-db`,
    loadOrCreateKey: O(`dpop.loadOrCreateProofKey`)(function* () {
      let e = yield* yn,
        t = yield* hi(),
        n = t ?? (yield* _i);
      t === null && (yield* gi(n));
      let r = yield* on(St, n.privateKey).pipe(M((e) => $(`Could not load DPoP proof key.`, e)));
      return {
        publicJwk: n.publicJwk,
        sign: (t) =>
          e.sign(r, t).pipe(M((e) => new Ar({ message: `Could not sign DPoP proof.`, cause: e }))),
      };
    })(),
  }),
  yi = (e) => nt({ relayUrl: e, clientId: lt }).pipe(c(vi)),
  bi = qt(),
  xi = null;
function Si(e) {
  xi = e;
}
function Ci() {
  return xi !== null;
}
var wi = Ye(
  bn,
  En({
    span(e) {
      return xi?.span(e) ?? new at(e);
    },
  }),
);
function Ti() {
  return Nn().relayUrl ?? `http://relay.invalid`;
}
var Ei = qe((e, t) => globalThis.fetch(e, t)),
  Di = hn(Mn(), {
    serviceName: `t3code-web`,
    serviceVersion: `0.1.9`,
    runtime: `browser`,
    serviceInstanceId: bi,
    client: typeof window < `u` && window.desktopBridge ? `desktop` : `web`,
  }).pipe(q(Ei)),
  Oi = Gn(Sr.pipe(q(Dr))),
  ki = (e) => Oi.runPromise(e),
  Ai = (e) => ki(e),
  ji = Gn(Le(Ei, pi, Lt, wi, Di, yi(Ti()).pipe(q(Le(Ei, pi))))),
  Mi = ke(ji.contextEffect);
export {
  er as C,
  Gn as E,
  Jn as S,
  qn as T,
  pr as _,
  bi as a,
  tr as b,
  Wr as c,
  Z as d,
  Jr as f,
  br as g,
  Cr as h,
  Ci as i,
  Ur as l,
  Dr as m,
  Ai as n,
  Si as o,
  Gr as p,
  ji as r,
  Xr as s,
  Mi as t,
  Br as u,
  yr as v,
  Xn as w,
  Yn as x,
  vr as y,
};
