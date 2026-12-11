import { i as e, t } from "./rolldown-runtime-COiEfhsA.js";
import { t as n } from "./react-BP46yLMB.js";
import { n as r } from "./jsx-runtime-BQExFN_X.js";
import {
  Bu as i,
  C_ as a,
  Gh as o,
  Hh as s,
  Jw as c,
  Nu as l,
  P_ as u,
  QC as d,
  Rh as f,
  T_ as p,
  Tf as m,
  Vu as ee,
  Y_ as te,
  ZC as ne,
  Zx as re,
  _O as ie,
  _f as ae,
  bf as oe,
  bh as h,
  br as g,
  fp as _,
  iO as se,
  im as ce,
  kh as le,
  mv as ue,
  nx as de,
  pf as fe,
  sO as pe,
  uT as me,
  ux as he,
  vr as ge,
  yr as _e,
} from "./utils-1Y4QGQo8.js";
import { S as v, x as ve } from "./runtime-CNmq1bNp.js";
import {
  H as ye,
  I as be,
  It as xe,
  Mt as y,
  S as Se,
  V as Ce,
  in as b,
  kt as we,
  v as Te,
} from "./themePalette-9POlM2pJ.js";
import { t as Ee, zt as De } from "./runtime-Ds8xo4oH.js";
import { p as Oe } from "./useTheme-DPAij3VL.js";
import { a as ke } from "./hostedPairing-U-7v29Ak.js";
import { A as Ae, O as x, b as je, i as S, k as C, v as w } from "./toast-C60W5nmw.js";
import { d as Me, l as Ne, n as Pe, o as Fe, r as Ie, t as Le } from "./session-Ccn5ptHQ.js";
import { t as T } from "./use-atom-command-BASHMMfv.js";
var Re = t((e) => {
    var t = n();
    function r(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var i = typeof Object.is == `function` ? Object.is : r,
      a = t.useSyncExternalStore,
      o = t.useRef,
      s = t.useEffect,
      c = t.useMemo,
      l = t.useDebugValue;
    e.useSyncExternalStoreWithSelector = function (e, t, n, r, u) {
      var d = o(null);
      if (d.current === null) {
        var f = { hasValue: !1, value: null };
        d.current = f;
      } else f = d.current;
      d = c(
        function () {
          function e(e) {
            if (!a) {
              if (((a = !0), (o = e), (e = r(e)), u !== void 0 && f.hasValue)) {
                var t = f.value;
                if (u(t, e)) return (s = t);
              }
              return (s = e);
            }
            if (((t = s), i(o, e))) return t;
            var n = r(e);
            return u !== void 0 && u(t, n) ? ((o = e), t) : ((o = e), (s = n));
          }
          var a = !1,
            o,
            s,
            c = n === void 0 ? null : n;
          return [
            function () {
              return e(t());
            },
            c === null
              ? void 0
              : function () {
                  return e(c());
                },
          ];
        },
        [t, n, r, u],
      );
      var p = a(e, d[0], d[1]);
      return (
        s(
          function () {
            ((f.hasValue = !0), (f.value = p));
          },
          [p],
        ),
        l(p),
        p
      );
    };
  }),
  ze = t((e, t) => {
    t.exports = Re();
  }),
  E = e(n(), 1),
  D = r(),
  Be = ze(),
  Ve = new Set([
    `continueThreadsAfterServerUpdate`,
    `sidebarAutoSettleAfterDays`,
    `sidebarAutoSettleOnMerge`,
    `autoResumeLimitedThreads`,
    `snoozeLimitedThreads`,
    `snoozePresets`,
    `newWorktreesStartFromOrigin`,
    `sourceControlWritingStyle`,
    `textGenerationModelSelection`,
  ]);
function He(e) {
  let t = {},
    n = {};
  for (let [r, i] of Object.entries(e)) Ve.has(r) ? (t[r] = i) : (n[r] = i);
  return { sharedPatch: t, localPatch: n };
}
function Ue(e, t, n = t, r = !1) {
  let i = e.textGenerationModelSelection?.instanceId ?? n?.textGenerationModelSelection.instanceId;
  return (
    !r &&
      e.textGenerationModelSelection &&
      (!t ||
        (i !== void 0 &&
          (n?.providerInstances[i]?.driver ?? i) !== (t.providerInstances[i]?.driver ?? i)) ||
        !ge(t, { ...t.textGenerationModelSelection, ...e.textGenerationModelSelection })) &&
      (e = d(e, [`textGenerationModelSelection`])),
    t ? e : d(e, [`continueThreadsAfterServerUpdate`])
  );
}
function We(e) {
  return e.connection.phase === `connected` && e.serverConfig !== null;
}
function Ge(e) {
  let t = e.atom(re(v.pipe(me((e) => ue(e.state)))), { initialValue: ve });
  return {
    stateAtom: t,
    stateValueAtom: h((e) => f(e(t), () => ve)).pipe(le(`relay-environment-discovery-value`)),
    refresh: fe(e, {
      label: `relay-environment-discovery:refresh`,
      concurrency: { mode: `singleFlight`, key: () => `refresh` },
      execute: (e) => v.pipe(c((e) => e.refresh)),
    }),
    refreshAfterMutation: fe(e, {
      label: `relay-environment-discovery:refresh-after-mutation`,
      concurrency: { mode: `serial`, key: () => `refresh-after-mutation` },
      execute: (e) => v.pipe(c((e) => e.refresh)),
    }),
  };
}
var Ke = Ge(Ee);
function O(e, t) {
  return {
    ...t,
    environmentId: e,
    label: t.entry.target.label,
    displayUrl: De(t.entry),
    relayManaged: ce(t.entry),
  };
}
function k() {
  let e = (0, D.c)(7),
    t = i(b.catalogValueAtom),
    n = i(b.networkStatusValueAtom),
    r = i(x.presentationsAtom),
    a;
  e[0] === r ? (a = e[1]) : ((a = [...r.entries()].map(qe)), (e[0] = r), (e[1] = a));
  let o = a,
    s;
  return (
    e[2] !== t.isReady || e[3] !== o || e[4] !== n || e[5] !== r
      ? ((s = { isReady: t.isReady, networkStatus: n, environments: o, presentationById: r }),
        (e[2] = t.isReady),
        (e[3] = o),
        (e[4] = n),
        (e[5] = r),
        (e[6] = s))
      : (s = e[6]),
    s
  );
}
function qe(e) {
  let [t, n] = e;
  return O(t, n);
}
function Je() {
  return i(x.providersByEnvironmentAtom);
}
function Ye(e) {
  return l.get(x.providersByEnvironmentAtom).get(e);
}
function A() {
  return i(xe);
}
function Xe() {
  return l.get(xe);
}
function Ze(e) {
  let t = l.get(x.presentationsAtom).get(e);
  return t ? O(e, t) : null;
}
function Qe(e) {
  let t = (0, D.c)(3),
    { presentation: n } = Ae(e),
    r;
  return (
    t[0] !== e || t[1] !== n
      ? ((r = e === null || n === null ? null : O(e, n)), (t[0] = e), (t[1] = n), (t[2] = r))
      : (r = t[2]),
    r
  );
}
function j() {
  return Qe(A());
}
function $e(e) {
  let t = (0, D.c)(2),
    n = Ne(e),
    r;
  return (
    t[0] === n ? (r = t[1]) : ((r = se(n) ? n.value.httpBaseUrl : null), (t[0] = n), (t[1] = r)), r
  );
}
function et() {
  return i(Ke.stateValueAtom);
}
function tt() {
  return i(C.identitiesAtom);
}
function nt() {
  return i(C.pullRequestsSupportedAtom);
}
function rt() {
  return i(C.machineByIdAtom);
}
function it() {
  return i(C.connectedEnvironmentIdsAtom);
}
var M = `[CLIENT_SETTINGS]`,
  N = new Set(),
  P = new Set(),
  F = a,
  I = `pending`,
  L = null,
  R = 0,
  at = Promise.resolve(),
  z = 0,
  ot = null;
function st() {
  for (let e of N) e();
}
function ct() {
  for (let e of P) e();
}
function B() {
  return F;
}
function V(e) {
  ((F = e), st());
}
function H(e) {
  I !== e && ((I = e), ct());
}
function U(e) {
  return (
    N.add(e),
    K().catch(() => void 0),
    () => {
      N.delete(e);
    }
  );
}
function W() {
  return I === `ready`;
}
function lt() {
  return I;
}
function G(e) {
  return (
    P.add(e),
    K().catch(() => void 0),
    () => {
      P.delete(e);
    }
  );
}
async function K() {
  if (I === `ready`) return;
  if (L) return L;
  let e = R;
  H(I === `failed` || I === `retrying` ? `retrying` : `pending`);
  let t = (async () => {
    try {
      let t = await w().persistence.getClientSettings();
      if (e !== R) return;
      (t && V({ ...a, ...t }), (ot ??= je(ut)), H(`ready`));
    } catch (t) {
      throw (
        e === R && H(`failed`),
        console.error(`${M} hydrate failed`, { operation: `hydrate`, ..._(t) }),
        t
      );
    }
  })().finally(() => {
    L === t && (L = null);
  });
  return ((L = t), L);
}
function ut() {
  q(async () => {
    let e = await w().persistence.getClientSettings();
    e && V({ ...a, ...e });
  }).catch((e) => {
    console.error(`${M} refresh failed`, { operation: `refresh`, ..._(e) });
  });
}
var dt = (e) => w().persistence.setClientSettings(e);
function q(e) {
  let t = at.then(e);
  return (
    (at = t.then(
      () => void 0,
      () => void 0,
    )),
    t
  );
}
function J(e, t = dt) {
  let n = I !== `ready` || z > 0;
  return (
    n ? (z += 1) : V({ ...B(), ...e }),
    q(async () => {
      if (n)
        try {
          I !== `ready` && (await K());
        } finally {
          --z;
        }
      let r = B();
      (Object.entries(e).every(([e, t]) => r[e] === t) || V({ ...r, ...e }), await t(B()));
    }).catch((e) => {
      console.error(`${M} persist failed`, { operation: `persist`, ..._(e) });
    })
  );
}
async function ft(e, t = dt) {
  return q(async () => {
    for (I !== `ready` && (await K()); ;) {
      let n = B(),
        r = e(n);
      if ((await t(r), B() === n)) return (V(r), r);
    }
  });
}
var pt = new Set(ne(u.fields));
function mt(e) {
  let t = {},
    n = {};
  for (let [r, i] of Object.entries(e)) pt.has(r) ? (t[r] = i) : (n[r] = i);
  return { serverPatch: t, clientPatch: n };
}
function Y() {
  return B();
}
function ht() {
  return W();
}
function X() {
  return K();
}
function gt() {
  return (0, E.useSyncExternalStore)(G, W, _t);
}
function _t() {
  return !1;
}
function vt() {
  return (0, E.useSyncExternalStore)(G, lt, yt);
}
function yt() {
  return `pending`;
}
var bt = () => a,
  xt = (e) => e;
function Z(e) {
  return (0, Be.useSyncExternalStoreWithSelector)(U, B, bt, e ?? xt, ie);
}
function St(e, t) {
  return { ...t, ...e, ...g(e, t) };
}
var Ct = (e) => ({ favorites: e.favorites, providerModelPreferences: e.providerModelPreferences }),
  wt = new Map(),
  Tt = h((e) =>
    [...e(b.catalogValueAtom).entries.keys()].flatMap((t) => {
      let n = pe(o(e(b.stateAtom(t))), {
          onNone: () => null,
          onSome: (e) => (e.phase === `connected` ? e.generation : null),
        }),
        r = e(y.settingsValueAtom(t));
      return n === null || r === null ? [] : [{ environmentId: t, generation: n, settings: r }];
    }),
  ).pipe(le(`web-model-preferences-migration-targets`));
function Q() {
  if (I === `ready`)
    for (let { environmentId: e, generation: t, settings: n } of l.get(Tt)) {
      if (wt.get(e) === t) continue;
      let r = _e(n, F);
      r &&
        (wt.set(e, t),
        oe(l, y.updateSettings, { environmentId: e, input: { patch: r } }, { reportFailure: !1 }));
    }
}
function Et() {
  let e = [l.subscribe(Tt, Q), U(Q), G(Q)];
  return (
    Q(),
    () => {
      for (let t of e) t();
    }
  );
}
function $(e, t) {
  let n = (0, D.c)(3),
    r;
  return (
    n[0] !== t || n[1] !== e
      ? ((r = (n) => {
          let r = St(e, n);
          return t ? t(r) : r;
        }),
        (n[0] = t),
        (n[1] = e),
        (n[2] = r))
      : (r = n[2]),
    Z(r)
  );
}
function Dt(e) {
  if (!e.settingsHydrated) return `none`;
  let t = e.mode !== `pill` && e.mode !== `none`;
  return e.paletteThemeActive && !e.paletteThemeAllowsArtwork && t ? `pill` : e.mode;
}
function Ot() {
  let e = (0, D.c)(7),
    t = gt(),
    n = Z(At),
    { resolvedTheme: r, theme: i, themeHalves: a } = Oe(),
    o = (0, E.useSyncExternalStore)(Ce, Se, kt),
    s;
  if (e[0] !== n || e[1] !== o || e[2] !== r || e[3] !== t || e[4] !== i || e[5] !== a) {
    let c = be(i, a, r),
      l = Te(c);
    ((s = Dt({
      mode: n,
      settingsHydrated: t,
      paletteThemeActive: o !== null || l !== null,
      paletteThemeAllowsArtwork: o ?? ye(c),
    })),
      (e[0] = n),
      (e[1] = o),
      (e[2] = r),
      (e[3] = t),
      (e[4] = i),
      (e[5] = a),
      (e[6] = s));
  } else s = e[6];
  return s;
}
function kt() {
  return null;
}
function At(e) {
  return e.environmentIdentificationMode;
}
async function jt(e, t) {
  return (
    (e.favorites === null || e.providerModelPreferences === null) && (await X()),
    { ..._e(e, Y()), ...t }
  );
}
function Mt(e) {
  let t = (0, D.c)(6),
    n;
  t[0] === e ? (n = t[1]) : ((n = e ? y.settingsValueAtom(e) : Pt), (t[0] = e), (t[1] = n));
  let r = i(n),
    a = T(y.updateSettings, `model preferences update`),
    o;
  return (
    t[2] !== e || t[3] !== a || t[4] !== r
      ? ((o = async (t) => {
          if (!e || !r) return;
          let n;
          try {
            n = await jt(r, t);
          } catch {
            S.add({
              type: `error`,
              title: `Model preferences not saved`,
              description: `Could not load saved model preferences. Try again.`,
            });
            return;
          }
          return a({ environmentId: e, input: { patch: n } });
        }),
        (t[2] = e),
        (t[3] = a),
        (t[4] = r),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
function Nt(e) {
  let t = (0, D.c)(5),
    n = (0, E.use)(ee),
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`) ? ((r = new Map()), (t[0] = r)) : (r = t[0]);
  let i = (0, E.useRef)(r),
    a = Mt(e),
    o;
  return (
    t[1] !== e || t[2] !== n || t[3] !== a
      ? ((o = async (t, r) => {
          if (!e) return;
          let o = y.settingsValueAtom(e),
            c = n.get(o);
          if (!c) return;
          if (c.favorites === null)
            try {
              await X();
            } catch {
              S.add({
                type: `error`,
                title: `Favorites not saved`,
                description: `Could not load saved model preferences. Try again.`,
              });
              return;
            }
          let l = n.get(o) ?? c,
            u = g(l, Y()).favorites,
            d = JSON.stringify([e, t, r]),
            f = i.current.get(d),
            p = {
              favorite: !(f && (f.pending || f.settings.favorites === l.favorites)
                ? f.favorite
                : u.some((e) => e.provider === t && e.model === r)),
              settings: l,
              pending: !0,
            };
          i.current.set(d, p);
          let m = await a({ setModelFavorites: [{ provider: t, model: r, favorite: p.favorite }] });
          (m && s(m) && n.get(o)?.favorites === l.favorites && (p.pending = !1),
            p.pending &&
              i.current.get(d) === p &&
              (f && !f.pending && n.get(o)?.favorites === f.settings.favorites
                ? i.current.set(d, f)
                : i.current.delete(d)));
        }),
        (t[1] = e),
        (t[2] = n),
        (t[3] = a),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
var Pt = h(null);
function Ft(e) {
  let t = (0, D.c)(5),
    n;
  t[0] === e ? (n = t[1]) : ((n = e ? y.settingsValueAtom(e) : Pt), (t[0] = e), (t[1] = n));
  let r = i(n),
    a = Z(Ct),
    o = r ?? p,
    s;
  return (
    t[2] !== a || t[3] !== o ? ((s = g(o, a)), (t[2] = a), (t[3] = o), (t[4] = s)) : (s = t[4]), s
  );
}
function It(e, t) {
  let n = (0, D.c)(2),
    r;
  return (
    n[0] === e ? (r = n[1]) : ((r = y.settingsValueAtom(e)), (n[0] = e), (n[1] = r)),
    $(i(r) ?? p, t)
  );
}
function Lt(e) {
  let t = (0, D.c)(4),
    n;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = { reportFailure: !1 }), (t[0] = n))
    : (n = t[0]);
  let r = T(y.mutateProviderInstance, n),
    i;
  return (
    t[1] !== e || t[2] !== r
      ? ((i = (t, n) =>
          r({
            environmentId: e,
            input: { patch: n === void 0 ? {} : n, providerInstanceMutation: t },
          })),
        (t[1] = e),
        (t[2] = r),
        (t[3] = i))
      : (i = t[3]),
    i
  );
}
function Rt(e) {
  return $(i(we), e);
}
var zt = `This setting is saved on a server, and the hosted app is not anchored to one. Change it from the desktop app or from the server's own address.`;
function Bt() {
  let e = (0, D.c)(2),
    t = j(),
    n;
  return (e[0] === t ? (n = e[1]) : ((n = t !== null || !ke()), (e[0] = t), (e[1] = n)), n);
}
function Vt(e) {
  let t = (0, D.c)(3),
    n = e !== void 0 && e,
    { environments: r } = k(),
    a = r.filter(We).map(Ut),
    o = i(Pe(Me(a))),
    s;
  return (
    t[0] !== n || t[1] !== o
      ? ((s = (e, t) => {
          let r = o[t];
          if (n && r._tag === `Initial`) return [e];
          let i = r._tag === `Failure` ? null : f(r, Ht);
          return i !== null && he(i, `settings:write`) ? [e] : [];
        }),
        (t[0] = n),
        (t[1] = o),
        (t[2] = s))
      : (s = t[2]),
    a.flatMap(s)
  );
}
function Ht() {
  return null;
}
function Ut(e) {
  let { environmentId: t } = e;
  return t;
}
function Wt(e) {
  let t = (0, D.c)(10);
  Fe(e, de);
  let n;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = { label: `server settings update`, reportFailure: !1 }), (t[0] = n))
    : (n = t[0]);
  let r = T(y.updateSettings, n),
    { environments: i } = k(),
    a;
  t[1] !== i || t[2] !== r
    ? ((a = async (e, t) => {
        let n = await r(e);
        if ((n._tag === `Failure` && t?.(), n._tag === `Failure` && !ae(n))) {
          let t = i.find((t) => t.environmentId === e.environmentId)?.label ?? e.environmentId,
            r = m(n);
          S.add({
            type: `error`,
            title: `Setting not saved`,
            description: `Could not save on ${t}: ${r instanceof Error ? r.message : `The save failed. Try reconnecting and saving again.`}`,
          });
        }
        return n;
      }),
      (t[1] = i),
      (t[2] = r),
      (t[3] = a))
    : (a = t[3]);
  let o = a,
    s = Vt(!0),
    c;
  return (
    t[4] !== e || t[5] !== i || t[6] !== r || t[7] !== o || t[8] !== s
      ? ((c = (t, n) => {
          let { serverPatch: a, clientPatch: c } = mt(t),
            u = e === null || te(a).every((t) => Ie(e, t));
          if (
            (Object.keys(a).length > 0 &&
              !u &&
              (n?.onFailed?.(),
              S.add({
                type: `warning`,
                title: `Setting not saved`,
                description: `This connection lacks permission to change settings on ${i.find((t) => t.environmentId === e)?.label ?? `the selected environment`}.`,
              })),
            Object.keys(a).length > 0 && u)
          ) {
            let { sharedPatch: t, localPatch: c } = He(a),
              u = (e) => {
                let t = e === void 0 ? zt : e;
                return (
                  n?.onFailed?.(),
                  S.add({ type: `warning`, title: `Setting not saved`, description: t })
                );
              };
            if (
              (Object.keys(c).length > 0 &&
                (e
                  ? o({ environmentId: e, input: { patch: c } }, n?.onFailed).then((e) => {
                      e._tag === `Success` && n?.onSaved?.();
                    })
                  : u()),
              Object.keys(t).length > 0)
            ) {
              let a = i.find((t) => t.environmentId === e)?.serverConfig?.settings,
                o = new Set(s);
              e && o.add(e);
              let c = [],
                d = [];
              for (let n of o) {
                let r = i.find((e) => e.environmentId === n),
                  o = Ue(t, r?.serverConfig?.settings, a, n === e);
                Object.keys(o).length !== 0 &&
                  (l.get(Le.sessionStateAtom(n))._tag !== `Initial` && !te(t).every((e) => Ie(n, e))
                    ? d.push(r?.label ?? n)
                    : c.push({ environmentId: n, input: { patch: o } }));
              }
              c.length === 0
                ? u(
                    d.length > 0
                      ? `This connection lacks permission to change settings on ${d.join(`, `)}.`
                      : o.size > 0
                        ? `Update older servers to save this setting.`
                        : void 0,
                  )
                : Promise.all(
                    c.map(async (e) => ({
                      label:
                        i.find((t) => t.environmentId === e.environmentId)?.label ??
                        e.environmentId,
                      result: await r(e),
                    })),
                  ).then((e) => {
                    (d.length > 0 || e.some(Yt)) && n?.onFailed?.();
                    let t = e.flatMap(Jt);
                    if ((d.length === 0 && e.every(qt) && n?.onSaved?.(), t.length === 0)) return;
                    let r = e.filter(Kt).map(Gt);
                    S.add({
                      type: `error`,
                      title:
                        r.length > 0 ? `Setting saved on some environments` : `Setting not saved`,
                      description: [...t, ...(r.length > 0 ? [`Saved on ${r.join(`, `)}.`] : [])]
                        .join(`
`),
                    });
                  });
            }
          }
          Object.keys(c).length > 0 && J(c);
        }),
        (t[4] = e),
        (t[5] = i),
        (t[6] = r),
        (t[7] = o),
        (t[8] = s),
        (t[9] = c))
      : (c = t[9]),
    c
  );
}
function Gt(e) {
  let { label: t } = e;
  return t;
}
function Kt(e) {
  let { result: t } = e;
  return t._tag === `Success`;
}
function qt(e) {
  let { result: t } = e;
  return t._tag === `Success`;
}
function Jt(e) {
  let { label: t, result: n } = e;
  if (n._tag !== `Failure` || ae(n)) return [];
  let r = m(n);
  return [
    `Could not save on ${t}: ${r instanceof Error ? r.message : `The save failed. Try reconnecting and saving again.`}`,
  ];
}
function Yt(e) {
  let { result: t } = e;
  return t._tag === `Failure`;
}
function Xt(e) {
  return Wt(e);
}
function Zt() {
  return Wt(j()?.environmentId ?? null);
}
function Qt(e) {
  return J(e);
}
export {
  it as A,
  et as B,
  Nt as C,
  Ze as D,
  Zt as E,
  Je as F,
  k as I,
  j as L,
  $e as M,
  tt as N,
  Ye as O,
  rt as P,
  A as R,
  Bt as S,
  Xt as T,
  Ke as V,
  Ft as _,
  ht as a,
  Lt as b,
  ft as c,
  G as d,
  Qt as f,
  Ot as g,
  vt as h,
  W as i,
  Qe as j,
  Xe as k,
  Et as l,
  gt as m,
  X as n,
  St as o,
  Z as p,
  Y as r,
  J as s,
  zt as t,
  U as u,
  It as v,
  Mt as w,
  Rt as x,
  $ as y,
  nt as z,
};
