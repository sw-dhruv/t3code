import { n as e } from "./jsx-runtime-BQExFN_X.js";
import {
  Bu as t,
  Hv as n,
  N as r,
  Nu as i,
  Sm as a,
  Su as o,
  Tm as s,
  ai as c,
  at as l,
  bd as u,
  bu as d,
  it as f,
  lv as p,
  nt as m,
  ot as h,
  q as g,
  uv as _,
  vd as v,
  wu as y,
  xd as b,
  xm as x,
  xu as ee,
} from "./utils-1Y4QGQo8.js";
import { It as S } from "./themePalette-9POlM2pJ.js";
import { l as te } from "./runtime-Ds8xo4oH.js";
import {
  E as ne,
  b as re,
  i as C,
  l as ie,
  o as ae,
  s as oe,
  w as se,
} from "./entities-rSoMGcP1.js";
import { i as w } from "./session-Ccn5ptHQ.js";
import { R as ce, a as le, k as ue, n as T, p as E, r as D } from "./useSettings-DgNTOQW4.js";
import { i as O, t as de } from "./preview-Bqh9oovn.js";
import { c as k, n as fe, r as pe } from "./projectGrouping-dodI5dl3.js";
import { n as me } from "./sidebarProjectGrouping-BTw19hIz.js";
var A = e(),
  he = (e) => {
    let t = w(e);
    if (!t) throw Error(`Environment ${e} is not connected.`);
    return new URL(t.httpBaseUrl);
  },
  ge = (e, t, n, r, i) => {
    if (!a(n.hostname))
      throw Error(
        `This environment port needs the planned authenticated preview gateway; its server address is not directly private-network reachable.`,
      );
    let o = t.protocol ?? `http`,
      s = t.path?.startsWith(`/`) ? t.path : `/${t.path ?? ``}`,
      c = n.hostname.replace(/^\[|\]$/g, ``),
      l = x(c) ? `localhost` : c.includes(`:`) ? `[${c}]` : c,
      u = i ? new URL(i) : new URL(s, `${o}://${l}:${t.port}`);
    return (
      i && ((u.hostname = l), (u.port = String(t.port))),
      {
        requestedUrl: r ?? `${o}://localhost:${t.port}${s}`,
        resolvedUrl: u.toString(),
        resolutionKind: x(c) ? `direct` : `direct-private-network`,
        environmentId: e,
      }
    );
  },
  _e = (e) => c && (e._tag === `PrimaryConnectionTarget` || te(e));
function ve(e, t) {
  try {
    let n = O(t),
      r = new URL(n);
    if (!de(r.hostname)) return n;
    let i = w(e)?.target;
    return i && _e(i)
      ? n
      : ge(
          e,
          {
            kind: `environment-port`,
            port: Number(r.port || (r.protocol === `https:` ? 443 : 80)),
            protocol: r.protocol === `https:` ? `https` : `http`,
            path: `${r.pathname}${r.search}${r.hash}`,
          },
          he(e),
          t,
          r,
        ).resolvedUrl;
  } catch {
    return t;
  }
}
var ye = 2048,
  j = 512,
  be = 864e13;
function M(e) {
  return typeof e == `number` && Number.isFinite(e) && Math.abs(e) <= be;
}
function N(e) {
  let t;
  try {
    t = new URL(O(e));
  } catch {
    return null;
  }
  return ((t.username = t.password = ``), t.href.length > ye ? null : t.href);
}
function P(e, t) {
  let n = new URL(F(e, t));
  return (
    n.pathname !== `/` && n.pathname.endsWith(`/`) && (n.pathname = n.pathname.slice(0, -1)), n.href
  );
}
function F(e, t) {
  let n = new URL(e),
    r = s(n.hostname),
    i = t && s(t);
  return ((x(r) || r === `0.0.0.0` || r === i) && (n.hostname = `local`), n.href);
}
function I(e) {
  let t = s(new URL(e).hostname);
  return x(t) || t === `0.0.0.0`;
}
function xe(e, t, n, r) {
  let i = F(t, r?.environmentHostname),
    a = e.find((e) => F(e.url, r?.environmentHostname) === i),
    o = e.filter((e) => F(e.url, r?.environmentHostname) !== i),
    s = r?.insertOrdered && a && a.lastVisitedAt > n ? a.lastVisitedAt : n,
    c = a && (I(a.url) || !I(t)) ? a.url : t,
    l = a ? { ...a, url: c, lastVisitedAt: s } : { url: t, lastVisitedAt: s };
  if (!r?.insertOrdered) return [l, ...o].slice(0, 50);
  let u = o.findIndex((e) => e.lastVisitedAt < l.lastVisitedAt);
  return (u === -1 ? [...o, l] : o.toSpliced(u, 0, l)).slice(0, 50);
}
function L(e) {
  let t = Object.keys(e);
  if (t.length <= 20) return e;
  let n = t
    .toSorted((t, n) => (e[n]?.[0]?.lastVisitedAt ?? 0) - (e[t]?.[0]?.lastVisitedAt ?? 0))
    .slice(0, 20);
  return Object.fromEntries(n.map((t) => [t, e[t] ?? []]));
}
function R(e) {
  if (!e || typeof e != `object`) return { byProjectKey: {} };
  let t = e.byProjectKey;
  if (!t || typeof t != `object` || Array.isArray(t)) return { byProjectKey: {} };
  let n = {};
  for (let [e, r] of Object.entries(t)) {
    if (!Array.isArray(r)) continue;
    let t = new Set(),
      i = r
        .flatMap((e) => {
          if (!e || typeof e != `object`) return [];
          let { url: t, lastVisitedAt: n, title: r } = e;
          if (typeof t != `string`) return [];
          let i = N(t);
          return !i || !M(n)
            ? []
            : [
                {
                  url: i,
                  lastVisitedAt: n,
                  ...(typeof r == `string` && r.length > 0 ? { title: r.slice(0, j) } : {}),
                },
              ];
        })
        .toSorted((e, t) => t.lastVisitedAt - e.lastVisitedAt)
        .filter((e) => {
          let n = F(e.url);
          return !t.has(n) && (t.add(n), !0);
        })
        .slice(0, 50);
    i.length > 0 && (n[e] = i);
  }
  return { byProjectKey: L(n) };
}
var Se = `t3code:browser-history:v1`,
  Ce = 20;
function we(e, t, n) {
  let r = e[t] ?? [],
    i = { ...e };
  i[t] = [...r, n].slice(-10);
  let a = Object.keys(i);
  if (a.length > Ce) {
    let e = a[0];
    e !== void 0 && e !== t && delete i[e];
  }
  return i;
}
var z = h()(
  l(
    (e, t) => ({
      byProjectKey: {},
      projectKeyByThreadKey: {},
      pendingVisitsByThreadKey: {},
      recordVisit: (t, n, r, i) => {
        let a = N(n);
        a &&
          e((e) => ({
            byProjectKey: L({ ...e.byProjectKey, [t]: xe(e.byProjectKey[t] ?? [], a, r, i) }),
          }));
      },
      setTitleForUrl: (n, r, i, a) => {
        let o = N(r),
          s = t(),
          c = s.byProjectKey[n],
          l = i.trim().slice(0, j);
        if (!o || !c || l.length === 0) return;
        let u = P(o, a),
          d = c.findIndex((e) => P(e.url, a) === u);
        d !== -1 &&
          c[d]?.title !== l &&
          e({
            byProjectKey: {
              ...s.byProjectKey,
              [n]: c.map((e, t) => (t === d ? { ...e, title: l } : e)),
            },
          });
      },
      removeUrl: (n, r) => {
        let i = N(r),
          a = t(),
          o = a.byProjectKey[n];
        if (!i || !o) return;
        let s = o.filter((e) => e.url !== i);
        if (s.length !== o.length) {
          if (s.length === 0) {
            let { [n]: t, ...r } = a.byProjectKey;
            e({ byProjectKey: r });
          } else e({ byProjectKey: { ...a.byProjectKey, [n]: s } });
        }
      },
      registerThreadProject: (n, r) => {
        let i = b(n),
          a = t(),
          o = a.pendingVisitsByThreadKey[i];
        if (a.projectKeyByThreadKey[i] === r && !o) return;
        let s = { ...a.pendingVisitsByThreadKey };
        (delete s[i],
          e({
            projectKeyByThreadKey: { ...a.projectKeyByThreadKey, [i]: r },
            pendingVisitsByThreadKey: s,
          }));
        for (let e of o ?? [])
          t().recordVisit(r, e.url, e.at, {
            insertOrdered: !0,
            environmentHostname: e.environmentHostname,
          });
        o && H(n, y(n), { urls: o.map((e) => e.url) });
      },
    }),
    {
      name: Se,
      version: 1,
      storage: f(() => g(typeof window < `u` ? window.localStorage : void 0)),
      partialize: (e) => ({
        byProjectKey: e.byProjectKey,
        projectKeyByThreadKey: e.projectKeyByThreadKey,
      }),
      migrate: R,
      merge: Te,
    },
  ),
);
function Te(e, t) {
  let n = R(e);
  return { ...t, ...n, projectKeyByThreadKey: Ee(e, n.byProjectKey), pendingVisitsByThreadKey: {} };
}
function Ee(e, t) {
  if (!e || typeof e != `object`) return {};
  let n = e.projectKeyByThreadKey;
  return !n || typeof n != `object` || Array.isArray(n)
    ? {}
    : Object.fromEntries(
        Object.entries(n)
          .filter((e) => typeof e[1] == `string` && e[1] in t)
          .slice(-100),
      );
}
function B(e, t, n, r) {
  return me({ projects: t, settings: n, primaryEnvironmentId: r }).get(pe(e)) ?? fe(e, n);
}
function De(e) {
  let t = ie(e)?.projectId;
  if (t) return v(e.environmentId, t);
  let n = r.getState().getDraftSessionByRef(e);
  return n ? v(n.environmentId, n.projectId) : null;
}
function V(e) {
  let t = z.getState(),
    n = t.projectKeyByThreadKey[b(e)];
  if (!le())
    return (
      T().then(
        () => V(e),
        () => void 0,
      ),
      n
    );
  let r = De(e),
    i = r ? ae(r) : null;
  if (!i) return n;
  let a = B(i, oe(), k(D()), ue());
  return (t.registerThreadProject(e, a), a);
}
function Oe(e, t, n) {
  let r = b(e),
    i = V(e),
    a = z.getState(),
    o = n ?? Date.now(),
    s = w(e.environmentId),
    c = s ? new URL(s.httpBaseUrl).hostname : null;
  i
    ? (a.recordVisit(i, t, o, { environmentHostname: c }), H(e, y(e), { urls: [t] }))
    : z.setState({
        pendingVisitsByThreadKey: we(a.pendingVisitsByThreadKey, r, {
          url: t,
          at: o,
          environmentHostname: c,
        }),
      });
}
function H(e, t, n) {
  let r = z.getState(),
    i = r.projectKeyByThreadKey[b(e)];
  if (!i || !r.byProjectKey[i]?.length) return;
  let a = w(e.environmentId),
    o = a ? new URL(a.httpBaseUrl).hostname : null,
    s = (e) => {
      let t = N(e);
      return t ? P(t, o) : null;
    },
    c = new Set(
      `urls` in n ? r.byProjectKey[i]?.flatMap((e) => (e.title ? [P(e.url, o)] : [])) : [],
    ),
    l = `urls` in n ? new Set(n.urls.map(s).filter((e) => e !== null && !c.has(e))) : null,
    u = (e, t) =>
      t?.navStatus._tag === `Success` &&
      e.navStatus._tag === `Success` &&
      t.navStatus.url === e.navStatus.url &&
      t.navStatus.title === e.navStatus.title,
    d = (e, t) => (`changedSince` in n ? !u(e, n.changedSince[e.tabId]) : (l?.has(s(t)) ?? !1)),
    f = Object.values(t.sessions).toSorted((e, t) => e.updatedAt.localeCompare(t.updatedAt));
  for (let e of f) {
    let t = e.navStatus;
    e.profileId !== `incognito` &&
      t._tag === `Success` &&
      t.title &&
      d(e, t.url) &&
      r.setTitleForUrl(i, t.url, t.title, o);
  }
}
function ke() {
  let e = new Map(),
    t = i.subscribe(
      o,
      (t) => {
        for (let [n, r] of t) {
          if (e.has(n)) continue;
          let t = ee(n),
            a = i.get(t).sessions;
          e.set(
            n,
            i.subscribe(t, (e) => {
              if (e.sessions === a) return;
              let t = a;
              ((a = e.sessions), H(r, e, { changedSince: t }));
            }),
          );
        }
      },
      { immediate: !0 },
    );
  return () => {
    t();
    for (let t of e.values()) t();
  };
}
function Ae(e, t) {
  let n = V(e);
  n && z.getState().removeUrl(n, t);
}
var je = [];
function Me(e) {
  let t = (0, A.c)(18),
    n;
  t[0] === e ? (n = t[1]) : ((n = b(e)), (t[0] = e), (t[1] = n));
  let i = n,
    a = ne(e)?.projectId ?? null,
    o;
  t[2] === e
    ? (o = t[3])
    : ((o = (t) => {
        let n = t.getDraftSessionByRef(e);
        return n ? u(v(n.environmentId, n.projectId)) : null;
      }),
      (t[2] = e),
      (t[3] = o));
  let s = r(o),
    c;
  t[4] !== s || t[5] !== e || t[6] !== a
    ? ((c = a ? u(v(e.environmentId, a)) : s), (t[4] = s), (t[5] = e), (t[6] = a), (t[7] = c))
    : (c = t[7]);
  let l = c,
    d = se(),
    f = E(k),
    p = ce(),
    m;
  t[8] === i
    ? (m = t[9])
    : ((m = (e) => e.projectKeyByThreadKey[i] ?? null), (t[8] = i), (t[9] = m));
  let h = z(m),
    g;
  if (t[10] !== p || t[11] !== l || t[12] !== d || t[13] !== h || t[14] !== f) {
    let e;
    t[16] === l
      ? (e = t[17])
      : ((e = (e) => u(v(e.environmentId, e.id)) === l), (t[16] = l), (t[17] = e));
    let n = d.find(e);
    ((g = n ? B(n, d, f, p) : h),
      (t[10] = p),
      (t[11] = l),
      (t[12] = d),
      (t[13] = h),
      (t[14] = f),
      (t[15] = g));
  } else g = t[15];
  return g;
}
function U(e, t) {
  let n = (0, A.c)(3),
    r = Me(e),
    i;
  return (
    n[0] !== t || n[1] !== r
      ? ((i = (e) => {
          let n = r ? e.byProjectKey[r] : void 0;
          return n && n.length > 0 ? n.slice(0, t) : je;
        }),
        (n[0] = t),
        (n[1] = r),
        (n[2] = i))
      : (i = n[2]),
    z(m(i))
  );
}
function Ne(e) {
  if (C(e) && !(d() && e !== i.get(S))) return `server`;
}
function Pe(e, t, n, r) {
  return !r || !n || !d() || e === t ? null : r.runtime === `server` ? `desktop` : `server`;
}
function Fe(e) {
  return d() || C(e);
}
function Ie(e) {
  let t = (0, A.c)(2),
    n = re(e),
    r;
  return (t[0] === n ? (r = t[1]) : ((r = d() || n), (t[0] = n), (t[1] = r)), r);
}
function W(e, t, n) {
  return c && n?.runtime === `server` && !n.headless && t !== null && e === t;
}
function Le(e, n) {
  let r = (0, A.c)(4),
    i = t(S),
    a;
  return (
    r[0] !== e || r[1] !== n || r[2] !== i
      ? ((a = W(e, i, n)), (r[0] = e), (r[1] = n), (r[2] = i), (r[3] = a))
      : (a = r[3]),
    a
  );
}
var Re = (e) =>
    e._tag === `fill`
      ? `fill`
      : `${e._tag}:${e.width}:${e.height}:${e._tag === `preset` ? e.presetId : ``}`,
  G = (e) => (Number.isFinite(e) && e > 0 ? e : 1),
  ze = (e, t) => G(e) / G(t);
function Be(e, t, n = 1) {
  if (e._tag !== `fill`) return e;
  let r = G(n);
  return t
    ? {
        _tag: `freeform`,
        width: Math.max(1, Math.round(t.width / t.scale / r)),
        height: Math.max(1, Math.round(t.height / t.scale / r)),
      }
    : { _tag: `freeform`, width: 1280, height: 800 };
}
function K(e) {
  return { width: Math.max(1, e.width - 20), height: Math.max(1, e.height - 38 - 10) };
}
function q(e, t, n = 1) {
  let r = Math.max(1, Math.round(e.width)),
    i = Math.max(1, Math.round(e.height));
  if (t._tag === `fill`)
    return {
      canvasWidth: r,
      canvasHeight: i,
      viewportX: 0,
      viewportY: 0,
      viewportWidth: r,
      viewportHeight: i,
      viewportScale: 1,
      fillsPanel: !0,
    };
  let a = G(n),
    o = t.width * a,
    s = t.height * a,
    c = Math.min(1, r / o, i / s),
    l = o * c,
    u = s * c;
  return {
    canvasWidth: r,
    canvasHeight: i,
    viewportX: Math.max(0, Math.round((r - l) / 2)),
    viewportY: Math.max(0, Math.round((i - u) / 2)),
    viewportWidth: l,
    viewportHeight: u,
    viewportScale: c,
    fillsPanel: !1,
  };
}
function Ve(e, t) {
  if (e >= 1) return;
  if (!t) return `scale(${e})`;
  let n = Math.sqrt(1 - e * e);
  return `matrix3d(${e}, 0, ${n}, 0, 0, ${e}, ${n}, 0, 0, 0, 1, 0, 0, 0, 0, 1)`;
}
function He(e, t, n = 1) {
  let r = q(K(e), t, n);
  return {
    ...r,
    canvasWidth: Math.max(1, Math.round(e.width)),
    canvasHeight: Math.max(1, Math.round(e.height)),
    viewportX: r.viewportX + 10,
    viewportY: r.viewportY + 38,
  };
}
var J = (e) => Math.min(_, Math.max(240, e)),
  Ue = (e) => e !== void 0 && Number.isFinite(e) && e > 0;
function We(e, t, n) {
  if (n === `width`) {
    let n = Math.ceil(Math.max(240, 240 * t)),
      r = Math.floor(Math.min(_, _ * t, Math.sqrt(p * t))),
      i = Math.min(r, Math.max(n, Math.round(e))),
      a = Math.round(i / t);
    for (; i * a > 8294400 && i > n;) (--i, (a = Math.round(i / t)));
    return { width: i, height: a };
  }
  let r = Math.ceil(Math.max(240, 240 / t)),
    i = Math.floor(Math.min(_, _ / t, Math.sqrt(p / t))),
    a = Math.min(i, Math.max(r, Math.round(e))),
    o = Math.round(a * t);
  for (; o * a > 8294400 && a > r;) (--a, (o = Math.round(a * t)));
  return { width: o, height: a };
}
function Y(e, t, n = 1, r = `southeast`, i) {
  let a = G(n),
    o = r.includes(`east`) ? t.x : r.includes(`west`) ? -t.x : 0,
    s = r.includes(`south`) ? t.y : r.includes(`north`) ? -t.y : 0,
    c = e.width + o / a,
    l = e.height + s / a;
  if (Ue(i)) {
    let t = o !== 0 || r === `east` || r === `west`,
      n = s !== 0 || r === `north` || r === `south`,
      a =
        t && !n
          ? `width`
          : n && !t
            ? `height`
            : Math.abs(c - e.width) / e.width >= Math.abs(l - e.height) / e.height
              ? `width`
              : `height`;
    return We(a === `width` ? c : l, i, a);
  }
  let u = J(Math.round(c)),
    d = J(Math.round(l));
  return (
    u * d <= 8294400 ||
      (Math.abs(o) >= Math.abs(s)
        ? (u = Math.max(240, Math.floor(p / d)))
        : (d = Math.max(240, Math.floor(p / u)))),
    { width: u, height: d }
  );
}
var X = (e, t, n) => {
    let r = (e < n ? (n + e) / 2 : e) + t;
    return r <= n ? r * 2 - n : r;
  },
  Z = (e, t, n) => {
    if (e > n) {
      let r = e - n;
      return t <= r ? e - t : n - (t - r) * 2;
    }
    let r = (n - e) / 2 + t;
    return r >= 0 ? n - r * 2 : n - r;
  };
function Ge(e, t, n, r = 1, i = `southeast`, a) {
  let o = G(r),
    s = e.width * o,
    c = e.height * o,
    l = i.includes(`east`) ? X(s, t.x, n.width) : i.includes(`west`) ? Z(s, t.x, n.width) : s,
    u = i.includes(`south`) ? X(c, t.y, n.height) : i.includes(`north`) ? Z(c, t.y, n.height) : c,
    d = l - s,
    f = u - c;
  return Y(e, { x: i.includes(`west`) ? -d : d, y: i.includes(`north`) ? -f : f }, o, i, a);
}
function Ke(e, t = 1) {
  let n = K(e),
    r = G(t);
  return Y({ width: n.width / r, height: n.height / r }, { x: 0, y: 0 });
}
var Q = (e) => {
  let t = n(e.browserProfiles);
  return {
    viewport: e.browserDefaultViewport,
    zoomFactor: e.browserDefaultZoomFactor,
    appearance: e.browserDefaultAppearance,
    autoShowFloatingPreview: e.browserAutoShowFloatingPreview,
    profiles: t,
    profileId:
      t.find((t) => t.id === e.browserDefaultProfileId && t.kind !== `incognito`)?.id ?? `default`,
  };
};
function $() {
  return Q(D());
}
async function qe() {
  return (await T(), $());
}
function Je() {
  return E(Q);
}
function Ye(e) {
  return { zoomFactor: e.zoomFactor, colorScheme: e.appearance };
}
var Xe = { width: 1024, height: 768 };
function Ze(e) {
  let t = e.defaults ?? $();
  return t.viewport._tag === `fill`
    ? { _tag: `freeform`, ...(e.panelRect ? Ke(e.panelRect, e.zoomFactor) : Xe) }
    : t.viewport;
}
export {
  ke as C,
  Ae as S,
  ve as T,
  W as _,
  Re as a,
  M as b,
  K as c,
  q as d,
  Ve as f,
  Ne as g,
  Fe as h,
  Je as i,
  He as l,
  Pe as m,
  Ze as n,
  Ge as o,
  Be as p,
  qe as r,
  Y as s,
  Ye as t,
  ze as u,
  Ie as v,
  U as w,
  Oe as x,
  Le as y,
};
