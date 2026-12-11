import { n as e, o as t } from "./documentRoot-C5TBBqEL.js";
import { n } from "./jsx-runtime-BQExFN_X.js";
import {
  $D as r,
  $_ as i,
  $x as a,
  AE as o,
  A_ as s,
  Aw as c,
  Bu as l,
  Dh as u,
  Dw as d,
  Ff as f,
  Ig as p,
  J_ as m,
  Jw as h,
  KT as g,
  K_ as ee,
  Kh as te,
  Kl as ne,
  MC as re,
  Mh as ie,
  Nu as _,
  Nw as ae,
  OD as oe,
  OE as se,
  Om as ce,
  Ow as le,
  P_ as ue,
  Pu as de,
  Pw as fe,
  Rh as v,
  Rw as pe,
  SO as me,
  TE as he,
  TT as ge,
  T_ as _e,
  Th as ve,
  UT as ye,
  U_ as y,
  Ud as be,
  Ul as xe,
  Vh as Se,
  Vw as Ce,
  WC as we,
  W_ as Te,
  Wh as Ee,
  Ww as De,
  XS as Oe,
  Xh as ke,
  Xw as Ae,
  Z_ as je,
  Zf as Me,
  _C as Ne,
  _O as b,
  _h as x,
  _r as Pe,
  aC as Fe,
  ai as Ie,
  bC as Le,
  bd as Re,
  bh as S,
  cE as ze,
  cO as Be,
  cf as Ve,
  dC as He,
  dE as Ue,
  dd as We,
  df as Ge,
  dg as Ke,
  eO as qe,
  fD as Je,
  fE as Ye,
  fp as Xe,
  gd as Ze,
  gf as Qe,
  gr as $e,
  hg as et,
  iE as tt,
  iO as nt,
  kh as C,
  kw as rt,
  lE as it,
  lT as at,
  lf as w,
  mC as ot,
  mT as st,
  nD as ct,
  nE as lt,
  np as ut,
  of as dt,
  og as T,
  pT as ft,
  pf as pt,
  rE as mt,
  rT as ht,
  sC as gt,
  sp as _t,
  tD as vt,
  uf as yt,
  vT as bt,
  v_ as xt,
  xh as St,
  yC as Ct,
  yh as wt,
  zh as Tt,
} from "./utils-1Y4QGQo8.js";
import {
  $t as Et,
  Ft as Dt,
  Lt as Ot,
  Pt as kt,
  Rt as At,
  Ut as jt,
  i as Mt,
  jt as Nt,
  o as Pt,
  s as Ft,
  t as It,
} from "./runtime-Ds8xo4oH.js";
import { t as Lt, u as Rt } from "./session-Ccn5ptHQ.js";
var zt = n(),
  Bt = `~effect/PartitionedSemaphore`,
  Vt = (e) => {
    let t = Math.max(0, e.permits);
    if (!Number.isFinite(t))
      return {
        [Bt]: Bt,
        capacity: t,
        available: ye(t),
        take: () => mt,
        release: () => ye(t),
        withPermits: () => (e) => e,
        withPermit: () => (e) => e,
        withPermitsIfAvailable: () => (e) => c(e),
      };
    let n = t,
      i = 0,
      a = ze(),
      o = a[Symbol.iterator](),
      s = !1,
      l = 0,
      u,
      d = (e) => {
        if ((e > 0 && (l += e), !s)) {
          s = !0;
          try {
            for (; l > 0 && i > 0;) {
              let e = u;
              if (e === void 0) {
                let t = o.next();
                if (t.done && ((o = a[Symbol.iterator]()), (t = o.next()), t.done)) break;
                if (((e = t.value[1].values().next().value), e === void 0)) continue;
              }
              let t = Math.min(e.permits, l);
              ((e.permits -= t), (i -= t), (l -= t), e.permits === 0 ? e.resume() : (u = e));
            }
          } finally {
            s = !1;
          }
        }
        return (i === 0 && ((n = Math.min(t, n + l)), (l = 0)), n);
      },
      f = (e, o) =>
        o <= 0
          ? mt
          : t < o
            ? ft
            : tt((t) =>
                n >= o
                  ? ((n -= o),
                    Je(t, (e) => {
                      vt(e) && d(o);
                    }),
                    mt)
                  : ae((t) => {
                      if (n >= o) {
                        t(f(e, o));
                        return;
                      }
                      let s = o - n;
                      (n > 0 && (n = 0), (i += s));
                      let c = r(it(a, e), () => {
                          let t = new Set();
                          return (Ye(a, e, t), t);
                        }),
                        l = {
                          permits: s,
                          resume: () => {
                            (p(), t(mt));
                          },
                        },
                        p = () => {
                          (u === l && (u = void 0), c.delete(l) && c.size === 0 && Ue(a, e));
                        };
                      return (
                        c.add(l),
                        g(() => {
                          (p(), (i -= l.permits), d(o - l.permits));
                        })
                      );
                    }),
              ),
      p = (e, t) => (n) => {
        if (t <= 0) return n;
        let r = f(e, t);
        return lt((e) =>
          h(e(r), () =>
            Ce(
              e(n),
              g(() => {
                d(t);
              }),
            ),
          ),
        );
      },
      m = (e) => (e <= 0 ? !0 : t < e || n < e ? !1 : ((n -= e), !0));
    return {
      [Bt]: Bt,
      capacity: t,
      available: g(() => n),
      take: f,
      release: (e) => g(() => d(e)),
      withPermits: p,
      withPermit: (e) => p(e, 1),
      withPermitsIfAvailable: (e) => (t) =>
        e <= 0
          ? c(t)
          : tt((n) =>
              m(e)
                ? (Je(n, () => {
                    d(e);
                  }),
                  c(t))
                : ye(Be()),
            ),
    };
  },
  E = Et(It);
function Ht(e) {
  return pt(e, {
    label: `environment-data:server:update-outdated-server`,
    scheduler: dt(),
    concurrency: { mode: `singleFlight`, key: ({ environmentId: e }) => e },
    execute: Ae(`ServerUpdate.updateOutdatedServer`)(function (e, t) {
      let n = At(e.environmentId),
        r = e.input.targetVersion,
        i = e.fromVersion ?? r,
        a = `downloading`,
        s = (e) =>
          g(() => {
            ((a = e), t.set(n, { status: `running`, stage: e, fromVersion: i, targetVersion: r }));
          });
      return s(a).pipe(
        d(kt(e.environmentId, e.input, s)),
        st((e) =>
          g(() => {
            ct(e) || he(e.cause)
              ? t.set(n, { status: `idle` })
              : t.set(n, {
                  status: `failed`,
                  stage: a,
                  fromVersion: i,
                  targetVersion: r,
                  message: Ot(o(e.cause)),
                });
          }),
        ),
      );
    }),
  });
}
var Ut = {},
  Wt = Object.fromEntries(s.map((e) => [e, `environment`]));
function D(e, t, n, r) {
  let i = qt(e, t, n);
  return r === void 0 ? i : Gt(i, r);
}
function Gt(e, t) {
  let n = null,
    r = null;
  for (let i of Object.keys(et)) {
    if (e.settings[i] !== null) continue;
    let { value: a, source: o } = Kt(i, null, t);
    ((n ??= { ...e.settings }), (r ??= { ...e.sources }), (n[i] = a), (r[i] = o));
  }
  return n === null || r === null ? e : { ...e, settings: n, sources: r };
}
function Kt(e, t, n) {
  if (t !== null) return { value: t, source: `environment` };
  let { field: r, builtIn: i } = et[e],
    a = n?.[r];
  return a === void 0 ? { value: i, source: `environment` } : { value: a, source: `t3.json` };
}
function qt(e, t, n) {
  let r = t === null ? void 0 : e.projectSettingsOverrides[t],
    a =
      n == null || e.projectSettingsFolded
        ? (r ?? Ut)
        : {
            ...(n.defaultModelSelection == null
              ? {}
              : { defaultModelSelection: n.defaultModelSelection }),
            ...(n.defaultThreadEnvMode == null
              ? {}
              : { defaultThreadEnvMode: n.defaultThreadEnvMode }),
            ...r,
          };
  if (Object.keys(a).length === 0) return { settings: e, sources: Wt, overrides: Ut };
  let o = { ...Wt },
    c = { ...e };
  for (let n of s) {
    if (!Object.hasOwn(a, n)) continue;
    let r = a[n];
    if (
      r !== void 0 &&
      ((n !== `textGenerationModelSelection` && n !== `defaultModelSelection`) ||
        r == null ||
        (n === `textGenerationModelSelection` ? i : je)(e, t, r.instanceId))
    ) {
      if (n === `defaultModelSelection` && r !== null) {
        let { instanceId: t, model: n } = r,
          i = e.providerInstances[t]?.config;
        if (
          e.providerModelPreferences?.[t]?.hiddenModels.includes(n) &&
          !We(i?.customModels).some((e) => e.slug === n)
        )
          continue;
      }
      ((c[n] = r), (o[n] = `project`));
    }
  }
  let l = c.textGenerationModelSelection;
  if (!i(e, t, l.instanceId)) {
    let n = Pe(e.providerInstances, (n) => je(e, t, n), {
      defaultModelSelection: c.defaultModelSelection,
    });
    n !== null && (c.textGenerationModelSelection = n);
  }
  return { settings: c, sources: o, overrides: a };
}
function Jt(e) {
  let t = e.projectSettings.settings.defaultThreadEnvMode;
  if (
    t === `local` ||
    e.projectHasThreads ||
    e.projectSettings.sources.defaultThreadEnvMode !== `environment` ||
    e.workspaceRoot === null ||
    e.newProjectsRoot == null
  )
    return t;
  let n = ne(e.newProjectsRoot),
    r = ne(e.workspaceRoot),
    i = n.includes(`\\`) ? `\\` : `/`,
    a = n.endsWith(i) ? n : `${n}${i}`;
  return r.startsWith(a) && r.length > a.length && !r.slice(a.length).includes(i) ? `local` : t;
}
function Yt(e) {
  return e.isGitRepo ? e.requestedEnvMode : `local`;
}
function Xt(e, t, n) {
  let r = e.projectSettingsOverrides[t];
  if (r === void 0) return null;
  let i = { ...r };
  for (let e of n) delete i[e];
  return Object.keys(i).length === 0 ? null : i;
}
function Zt(e, t) {
  let n = D(e, t).settings.worktreeCleanup;
  if (n?.mode === `custom`) return n.rules;
  if (n?.mode === `off`)
    return {
      worktreeKeepWhen: e.storageCleanup.worktreeKeepWhen,
      worktreeAfterDays: null,
      worktreeSettledAfterDays: null,
      worktreeOnMerge: !1,
      worktreeOnDelete: !1,
      worktreeUnchanged: !1,
    };
  let {
    worktreeKeepWhen: r,
    worktreeAfterDays: i,
    worktreeSettledAfterDays: a,
    worktreeOnMerge: o,
    worktreeOnDelete: s,
    worktreeUnchanged: c,
  } = e.storageCleanup;
  return {
    worktreeKeepWhen: r,
    worktreeAfterDays: i,
    worktreeSettledAfterDays: a,
    worktreeOnMerge: o,
    worktreeOnDelete: s,
    worktreeUnchanged: c,
  };
}
var Qt = new Set(Object.keys(ue.fields)),
  $t = new Set(Object.keys(xt.fields)),
  en = new Set(s);
function tn(e) {
  return en.has(e);
}
function O(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
function nn(e) {
  return e.connection.phase === `connected` && e.serverConfig !== null;
}
var rn = S([]).pipe(wt, C(`web-settings:pending-scoped-writes`)),
  an = (e, t) => t !== void 0 && (e.settledOver === void 0 || e.settledOver === t);
function on(e, t, n, r) {
  return e.flatMap((e) => {
    let i = n(e.environmentId);
    return e.save !== t.save || e.environmentId !== t.environmentId
      ? an(e, i)
        ? [e]
        : []
      : r === void 0 || i === void 0 || b(i, r)
        ? []
        : [{ ...e, settledOver: i }];
  });
}
function sn(e, t) {
  return t.length === 0
    ? e
    : e.map((e) => {
        let n = e.serverConfig;
        if (n === null) return e;
        let r = t.reduce(
          (t, r) => (r.environmentId === e.environmentId && an(r, n.settings) ? $e(t, r.patch) : t),
          n.settings,
        );
        if (r === n.settings) return e;
        let { idleCompaction: i, ...a } = r,
          o = n.settings.idleCompaction === void 0 ? { ...a, ...Te(n.settings, y(r)) } : r;
        return { ...e, serverConfig: { ...n, settings: o } };
      });
}
function cn(e, t, n) {
  let r = new Set(e.environmentIds),
    i = t.filter((e) => r.has(e.environmentId)),
    a = i.filter(nn);
  return {
    environments: i,
    connectedEnvironments: a,
    environment: a.find((e) => e.environmentId === n) ?? a[0] ?? null,
  };
}
function ln(e, t, n) {
  let r = new Map(t.map((e) => [e.environmentId, e]));
  return e.kind === `project` || e.kind === `checkout`
    ? e.members.flatMap((e) => {
        let t = r.get(e.environmentId);
        if (!t?.serverConfig) return [];
        let i = n?.get(e.physicalProjectKey),
          a =
            i === void 0
              ? D(t.serverConfig.settings, e.id)
              : D(t.serverConfig.settings, e.id, null, i);
        return [
          {
            environmentId: e.environmentId,
            label: t.label,
            projectId: e.id,
            settings: a.settings,
            sources: a.sources,
          },
        ];
      })
    : t.flatMap((e) =>
        e.serverConfig
          ? [
              {
                environmentId: e.environmentId,
                label: e.label,
                projectId: null,
                settings: e.serverConfig.settings,
                sources: D(e.serverConfig.settings, null).sources,
              },
            ]
          : [],
      );
}
function un(e, t) {
  let n = e[0];
  return n !== void 0 && e.some((e) => t.some((t) => !b(n.settings[t], e.settings[t])));
}
function dn(e) {
  let t = e.map((e) => y(e.settings));
  return { mixed: t.some((e) => e !== t[0]), neverAvailable: e.every((e) => m(e.settings)) };
}
function fn(e, t) {
  let n = t.filter(tn);
  if (n.length === 0 || e.length === 0) return `environment`;
  let r = new Set(e.flatMap((e) => n.map((t) => e.sources[t])));
  return r.size > 1
    ? `mixed`
    : r.has(`project`)
      ? `project`
      : r.has(`t3.json`)
        ? `t3.json`
        : `environment`;
}
function pn(e, t, n) {
  let r = new Map(t.map((e) => [e.environmentId, e])),
    i = new Map();
  for (let t of e.members) {
    let e = r.get(t.environmentId);
    if (!e?.serverConfig || e.connection.phase !== `connected`) continue;
    let a = e.serverConfig.settings,
      o = n(a.projectSettingsOverrides[t.id] ?? {}, a, t.id),
      s = i.get(t.environmentId);
    i.set(t.environmentId, {
      environmentId: t.environmentId,
      label: e.label,
      previous: a,
      patch: { projectSettingsOverrides: { ...s?.patch.projectSettingsOverrides, [t.id]: o } },
    });
  }
  return [...i.values()];
}
function mn(e, t) {
  if (t.idleCompaction === void 0) return t;
  let { idleCompaction: n, compactIdleThreads: r, ...i } = t;
  return { ...i, ...Te(e, n) };
}
function hn(e, t, n, r) {
  let i = e.kind === `project` || e.kind === `checkout`,
    a = i && r?.deviceOnly !== !0,
    o = Object.keys(n).filter((e) => $t.has(e) && !Qt.has(e)),
    s = Object.fromEntries(Object.entries(n).filter(([e]) => Qt.has(e))),
    c = Object.keys(s),
    { connectedEnvironments: l } = cn(e, t, null),
    u = i ? [...(a ? o : []), ...c.filter((e) => !tn(e))] : [],
    d = Object.fromEntries(a ? [] : Object.entries(n).filter(([e]) => o.includes(e))),
    f =
      c.length === 0
        ? []
        : i
          ? u.length > 0
            ? []
            : pn(e, t, (e, t, n) => {
                let r = D(t, n).settings,
                  i = { ...e };
                for (let [e, a] of Object.entries(s)) {
                  if (e === `worktreeCleanup` && s.worktreeCleanup?.mode === `custom`) {
                    i[e] = { mode: `custom`, rules: { ...Zt(t, n), ...s.worktreeCleanup.rules } };
                    continue;
                  }
                  if (a === null && !ee(e)) {
                    delete i[e];
                    continue;
                  }
                  let o = r[e];
                  i[e] =
                    O(a) &&
                    O(o) &&
                    (e === `defaultModelSelection` ||
                      e === `sourceControlWriterModelSelection` ||
                      e === `reviewGuideModelSelection` ||
                      e === `textGenerationModelSelection`) &&
                    (a.instanceId !== void 0 || a.model !== void 0)
                      ? { instanceId: o.instanceId, model: o.model, ...a }
                      : O(a) && O(o)
                        ? { ...o, ...a }
                        : a;
                }
                return i;
              })
          : e.kind === `all` || e.kind === `environment`
            ? l.flatMap((e) => {
                let t = e.serverConfig?.settings;
                return t
                  ? [
                      {
                        environmentId: e.environmentId,
                        label: e.label,
                        previous: t,
                        patch: mn(
                          t,
                          t.worktreeCleanup != null &&
                            s.storageCleanup &&
                            Object.keys(s.storageCleanup).some((e) => e.startsWith(`worktree`))
                            ? {
                                ...s,
                                worktreeCleanup: {
                                  mode: `custom`,
                                  rules: {
                                    ...Zt(t, null),
                                    ...Object.fromEntries(
                                      Object.entries(s.storageCleanup).filter(([e]) =>
                                        e.startsWith(`worktree`),
                                      ),
                                    ),
                                  },
                                },
                              }
                            : s,
                        ),
                      },
                    ]
                  : [];
              })
            : [],
    p = Object.keys(d).length > 0;
  return {
    clientPatch: d,
    hasClientWrite: p,
    serverWrites: f,
    unavailableReason:
      p || f.length > 0 || Object.keys(n).length === 0
        ? null
        : e.kind === `unavailable`
          ? e.message
          : u.length > 0
            ? `This setting is environment-wide and cannot be overridden by a project.`
            : i
              ? `Connect the selected checkouts, or update their environments, to save a project override.`
              : `Connect ${e.kind === `environment` ? e.label : `an environment`} to save this setting.`,
  };
}
function gn(e, t, n) {
  let r = e.kind === `project` || e.kind === `checkout` ? pn(e, t, (e, t, r) => Xt(t, r, n)) : [];
  return {
    clientPatch: {},
    hasClientWrite: !1,
    serverWrites: r,
    unavailableReason:
      r.length > 0
        ? null
        : `Connect the selected checkouts, or update their environments, to reset this override.`,
  };
}
function _n(e, t) {
  let n = t.filter(tn);
  return n.length === 0
    ? []
    : e.flatMap((e) => {
        let t = e.serverConfig?.settings.projectSettingsOverrides;
        return t
          ? Object.entries(t).flatMap(([t, r]) =>
              n.some((e) => Object.hasOwn(r, e))
                ? [{ environmentId: e.environmentId, projectId: t }]
                : [],
            )
          : [];
      });
}
function vn(e, t, n) {
  let r = new Map(e.map((e) => [e.environmentId, e])),
    i = new Map();
  for (let { environmentId: e, projectId: a } of t) {
    let t = r.get(e);
    if (!t?.serverConfig || t.connection.phase !== `connected`) continue;
    let o = t.serverConfig.settings,
      s = i.get(e);
    i.set(e, {
      environmentId: e,
      label: t.label,
      previous: o,
      patch: {
        projectSettingsOverrides: { ...s?.patch.projectSettingsOverrides, [a]: Xt(o, a, n) },
      },
    });
  }
  let a = [...i.values()];
  return {
    clientPatch: {},
    hasClientWrite: !1,
    serverWrites: a,
    unavailableReason: a.length > 0 ? null : `Connect the environments to reset these overrides.`,
  };
}
function yn(e, t, n) {
  if (e === null) return t != null && b(n, t);
  if (O(e) && !Array.isArray(t) && !Array.isArray(n)) {
    let r = (e, t) => (O(e) ? e[t] : void 0);
    return Object.entries(e).some(([e, i]) => yn(i, r(t, e), r(n, e)));
  }
  return !(typeof e == `string` && typeof t == `string` ? e.trim() === t : b(e, t)) && b(n, t);
}
function bn(e, t) {
  return t === void 0
    ? []
    : Object.entries(e.patch).flatMap(([n, r]) => (yn(r, e.previous[n], t[n]) ? [n] : []));
}
function xn(e) {
  let t = new Map(),
    n = new Map();
  return (r, i, a, o) =>
    Cn(
      i(r),
      (o) => {
        let { environmentId: s } = o,
          c = (t.get(s) ?? Promise.resolve()).then(async () => {
            let t = e(s),
              c = n.get(s),
              l = (e) => c?.saved.some((t) => b(t, e)) === !0,
              u = t !== null && c !== void 0 && (c.copy === t || l(t)),
              d = u ? c.settings : t,
              f =
                (d === null ? null : i(Sn(r, s, d)))?.serverWrites.find(
                  (e) => e.environmentId === s,
                ) ?? o,
              p = await a({ environmentId: s, input: { patch: f.patch } }),
              m = e(s);
            return (
              p._tag === `Success` &&
                p.value !== void 0 &&
                m !== null &&
                (m === t || b(m, d) || b(m, p.value) || l(m)
                  ? n.set(s, {
                      settings: p.value,
                      copy: m,
                      saved: [...(u ? c.saved : []), p.value].slice(-8),
                    })
                  : n.delete(s)),
              { write: f, result: p }
            );
          });
        return (
          t.set(
            s,
            c.catch(() => void 0),
          ),
          c
        );
      },
      o,
    );
}
function Sn(e, t, n) {
  return e.map((e) =>
    e.environmentId === t && e.serverConfig
      ? { ...e, serverConfig: { ...e.serverConfig, settings: n } }
      : e,
  );
}
async function Cn(e, t, n) {
  e.hasClientWrite && n(e.clientPatch);
  let r = await Promise.allSettled(e.serverWrites.map(t)),
    i = r.map((t, n) => (t.status === `fulfilled` ? t.value.write : e.serverWrites[n])),
    a = (e) => {
      let t = r[e];
      return (
        t?.status === `fulfilled` &&
        t.value.result._tag === `Success` &&
        bn(i[e], t.value.result.value).length === 0
      );
    },
    s = i.flatMap((e, t) => {
      if (a(t)) return [];
      let n = r[t];
      if (n?.status === `fulfilled` && n.value.result._tag === `Success`)
        return [
          {
            ...e,
            message: `This environment does not support this setting. Update T3 Code on it.`,
          },
        ];
      let i =
        n?.status === `rejected`
          ? n.reason
          : n?.status === `fulfilled` && n.value.result.cause
            ? o(n.value.result.cause)
            : void 0;
      return [
        {
          ...e,
          message:
            i instanceof Error ? i.message : `The save failed. Try reconnecting and saving again.`,
        },
      ];
    }),
    c = i.filter((e, t) => a(t));
  return { failedEnvironments: s, savedEnvironments: c, savedEnvironmentCount: c.length };
}
var k = S((e) => {
    for (let [t, n] of e(E.catalogValueAtom).entries)
      if (n.target._tag === `PrimaryConnectionTarget`) return t;
    return null;
  }).pipe(C(`web-primary-environment-id`)),
  wn = S(null).pipe(wt, C(`web-host-environment-id`));
function Tn(e) {
  return S((t) => {
    let n = t(e.primaryEnvironmentIdAtom);
    if (n !== null) return n;
    let r = t(e.hostEnvironmentIdAtom);
    for (let n of t(e.catalogValueAtom).entries.keys()) if (n === r) return n;
    return null;
  }).pipe(C(`web-theme-environment-id`));
}
var En = Tn({
  primaryEnvironmentIdAtom: k,
  hostEnvironmentIdAtom: wn,
  catalogValueAtom: E.catalogValueAtom,
});
function Dn() {
  window.desktopBridge
    ?.getHostEnvironmentId?.()
    .then((e) => _.set(wn, e))
    .catch(() => {});
}
var On = new Set([`usageLimits`, `versionAdvisory`]);
function kn(e, t, n) {
  let r = e,
    i = t,
    a = Object.keys(i);
  return (
    a.length === Object.keys(r).length &&
    a.every((e) => {
      if (e === `checkedAt`) return e in r;
      let t = r[e],
        a = i[e];
      return Object.is(t, a)
        ? !0
        : !n &&
            On.has(e) &&
            typeof t == `object` &&
            typeof a == `object` &&
            t !== null &&
            a !== null &&
            kn(t, a, !0);
    })
  );
}
function An(e, t) {
  if (e === null) return t;
  let n = new Map(e.map((e) => [e.instanceId, e])),
    r = e.length === t.length,
    i = t.map((t, i) => {
      let a = n.get(t.instanceId),
        o = a !== void 0 && kn(a, t, !1) ? a : t;
      return (o !== e[i] && (r = !1), o);
    });
  return r ? e : i;
}
var A = Dt(It, {
    initialConfigValueAtom: Lt.initialConfigValueAtom,
    environmentThemes: !0,
    usageLimitSources: !0,
    usageLimitsCommand: !0,
  }),
  jn = Rt(`web-environment-update-states`, A.updateStateAtom),
  Mn = Ht(It),
  Nn = Nt({ catalogValueAtom: E.catalogValueAtom, serverConfigValueAtom: A.configValueAtom }),
  Pn = [],
  Fn = { config: null, latestEvent: null, welcome: null },
  In = S((e) => {
    let t = e(k);
    if (t === null) return Fn;
    let n = { environmentId: t, input: {} },
      r = v(e(A.configProjection(n)), () => null),
      i = v(e(A.welcome(n)), () => null);
    return { config: e(A.configValueAtom(t)), latestEvent: r?.latestEvent ?? null, welcome: i };
  }).pipe(C(`web-primary-server-state`)),
  Ln = S((e) => e(In).config).pipe(C(`web-primary-server-config`)),
  Rn = S((e) => e(In).latestEvent).pipe(C(`web-primary-server-config-event`)),
  zn = S((e) => e(In).welcome).pipe(C(`web-primary-server-welcome`)),
  Bn = S((e) => {
    let t = e(k);
    return t === null
      ? null
      : v(e(A.legacyThreadMigration({ environmentId: t, input: {} })), () => null);
  }).pipe(C(`web-primary-server-legacy-thread-migration`)),
  Vn = S((e) => e(Ln)?.settings ?? _e).pipe(C(`web-primary-server-settings`)),
  Hn = S((e) => e(Ln)?.providers ?? Pn).pipe(C(`web-primary-server-providers`));
function Un(e) {
  let t = S((t) =>
    t(e.primaryEnvironmentIdAtom) === null
      ? ([...t(e.environmentsAtom).values()].find(nn)?.serverConfig?.keybindings ?? null)
      : (t(e.primaryConfigAtom)?.keybindings ?? null),
  );
  return S((e) => ke(e(t) ?? []));
}
var Wn = Un({
    primaryEnvironmentIdAtom: k,
    primaryConfigAtom: Ln,
    environmentsAtom: S((e) => {
      let t = new Map();
      for (let [n, r] of e(E.catalogValueAtom).entries) {
        let i = v(e(E.stateAtom(n)), () => ce);
        t.set(n, {
          connection:
            r.unsupportedReason === void 0
              ? jt(i)
              : { phase: `unsupported`, error: r.unsupportedReason, traceId: null },
          serverConfig: e(A.configValueAtom(n)),
        });
      }
      return t;
    }),
  }).pipe(C(`web-primary-server-keybindings`)),
  Gn = [],
  Kn = S((e) => {
    let t = e(En);
    return t === null ? null : e(A.configValueAtom(t));
  }).pipe(C(`web-theme-server-config`)),
  qn = S((e) => {
    let t = e(Kn);
    return t === null
      ? null
      : t.environmentThemes === void 0
        ? t.environment.capabilities.environmentThemes === !0
          ? null
          : Gn
        : t.environmentThemes;
  }).pipe(C(`web-theme-server-environment-themes`)),
  Jn = S((e) => e(Kn)?.settings ?? _e).pipe(C(`web-theme-server-settings`)),
  Yn = x((e) =>
    S((t) => An(qe(t.self()), t(A.providersValueAtom(e)) ?? Pn)).pipe(
      C(`web-providers-ignoring-checked-at:${e}`),
    ),
  ),
  Xn = dt(),
  Zn = { mode: `serial`, key: ({ environmentId: e, input: t }) => JSON.stringify([e, t.cwd]) },
  Qn = x((e) =>
    S({ revision: 0, persistedCacheReadable: !0 }).pipe(
      wt,
      C(`environment-data:vcs:list-refs-state:${e}`),
    ),
  ),
  $n = Vt({ permits: 1 });
function er(e) {
  return Qn(e.environmentId);
}
function tr(e, t, n) {
  e.update(er(t), (e) => ({
    revision: e.revision + 1,
    persistedCacheReadable: n ?? e.persistedCacheReadable,
  }));
}
function nr(e, t) {
  return $n.withPermit(e)(t);
}
var rr = Ae(`VcsRefsState.invalidateCached`)(function* (e, t) {
    let n = yield* ut;
    yield* nr(
      t.environmentId,
      ht(function* () {
        tr(
          e,
          t,
          yield* n.clearVcsRefs(t.environmentId).pipe(
            rt(!0),
            pe((e) =>
              at(`Could not remove invalidated cached Git refs.`).pipe(
                le({ environmentId: t.environmentId, cwd: t.cwd, ...Xe(e) }),
                rt(!1),
              ),
            ),
          ),
        );
      }),
    );
  }),
  ir = [`t3-chat`, `grove`, `ocean`, `ember`, `iris`];
[...ir];
var j = new Set([
  `system`,
  `light`,
  `dark`,
  ...ir,
  `t3-chat-dark`,
  `t3-grove`,
  `t3-ocean`,
  `t3-ember`,
  `t3-iris`,
]);
[...j];
var ar =
    `canvas.chrome.toolbar.toolbarForeground.toolbarBorder.toolbarControl.toolbarControlForeground.toolbarControlHover.surface.surfaceRaised.surfaceOverlay.text.textMuted.border.input.focus.accent.accentForeground.secondary.secondaryForeground.muted.mutedForeground.placeholder.secondaryLabel.iconMuted.error.errorForeground.errorSurface.warning.warningForeground.warningSurface.update.updateForeground.updateSurface.accentSurface.accentSurfaceForeground.messageSurface.messageForeground.messageAction.messageActionForeground.messageActionHover.codeBackground.codeForeground.searchMatchBackground.searchMatchForeground.searchMatchActiveBackground.searchMatchActiveForeground.sidebar.sidebarForeground.sidebarMutedForeground.sidebarControlSurface.sidebarRowHover.sidebarRowActive.sidebarRowSelected.sidebarBorder.terminalBackground.terminalForeground.terminalCursor.terminalSelection.terminalScrollbar.terminalScrollbarHover`.split(
      `.`,
    ),
  or = {
    searchMatchBackground: `#ffde8b`,
    searchMatchForeground: `#21180a`,
    searchMatchActiveBackground: `#eea52b`,
    searchMatchActiveForeground: `#21180a`,
    canvas: `#fcfcfc`,
    chrome: `#fcfcfc`,
    toolbar: `#fcfcfc`,
    toolbarForeground: `#27272a`,
    toolbarBorder: `#e4e4e7`,
    toolbarControl: `#ffffff`,
    toolbarControlForeground: `#27272a`,
    toolbarControlHover: `#f4f4f5`,
    surface: `#ffffff`,
    surfaceRaised: `#fcfcfc`,
    surfaceOverlay: `#ffffff`,
    text: `#27272a`,
    textMuted: `#71717b`,
    border: `#e4e4e7`,
    input: `#d4d4d8`,
    focus: `#1b4ed8`,
    accent: `#1b4ed8`,
    accentForeground: `#ffffff`,
    secondary: `#fafafa`,
    secondaryForeground: `#27272a`,
    muted: `#fafafa`,
    mutedForeground: `#71717b`,
    placeholder: `#71717b`,
    secondaryLabel: `#71717b`,
    iconMuted: `#71717b`,
    error: `#fb2c36`,
    errorForeground: `#c10007`,
    errorSurface: `#fcebec`,
    warning: `#fe9a00`,
    warningForeground: `#bb4d00`,
    warningSurface: `#fcf4e8`,
    update: `#1b4ed8`,
    updateForeground: `#1b4ed8`,
    updateSurface: `#e0e6f7`,
    accentSurface: `#f4f4f5`,
    accentSurfaceForeground: `#18181b`,
    messageSurface: `#f4f4f5`,
    messageForeground: `#27272a`,
    messageAction: `#1b4ed8`,
    messageActionForeground: `#ffffff`,
    messageActionHover: `#3160db`,
    codeBackground: `#ffffff`,
    codeForeground: `#27272a`,
    sidebar: `#fafafa`,
    sidebarForeground: `#27272a`,
    sidebarMutedForeground: `#71717b`,
    sidebarControlSurface: `#f4f4f5`,
    sidebarRowHover: `#fcfcfc`,
    sidebarRowActive: `#ffffff`,
    sidebarRowSelected: `#ffffff`,
    sidebarBorder: `#e4e4e7`,
    terminalBackground: `#fcfcfc`,
    terminalForeground: `#27272a`,
    terminalCursor: `#26384e`,
    terminalSelection: `#d0d6dd`,
    terminalScrollbar: `#d6d6d6`,
    terminalScrollbarHover: `#bdbdbd`,
  },
  sr = {
    searchMatchBackground: `#8c6c1f`,
    searchMatchForeground: `#f5f5f5`,
    searchMatchActiveBackground: `#eea52b`,
    searchMatchActiveForeground: `#21180a`,
    canvas: `#0a0a0a`,
    chrome: `#0a0a0a`,
    toolbar: `#0a0a0a`,
    toolbarForeground: `#f5f5f5`,
    toolbarBorder: `#191919`,
    toolbarControl: `#111111`,
    toolbarControlForeground: `#f5f5f5`,
    toolbarControlHover: `#141414`,
    surface: `#111111`,
    surfaceRaised: `#111111`,
    surfaceOverlay: `#111111`,
    text: `#f5f5f5`,
    textMuted: `#818181`,
    border: `#191919`,
    input: `#1e1e1e`,
    focus: `#346bf1`,
    accent: `#346bf1`,
    accentForeground: `#ffffff`,
    secondary: `#111111`,
    secondaryForeground: `#f5f5f5`,
    muted: `#111111`,
    mutedForeground: `#818181`,
    placeholder: `#818181`,
    secondaryLabel: `#818181`,
    iconMuted: `#818181`,
    error: `#fb414a`,
    errorForeground: `#ff6467`,
    errorSurface: `#301214`,
    warning: `#fe9a00`,
    warningForeground: `#ffb900`,
    warningSurface: `#312108`,
    update: `#346bf1`,
    updateForeground: `#51a2ff`,
    updateSurface: `#121b34`,
    accentSurface: `#141414`,
    accentSurfaceForeground: `#f5f5f5`,
    messageSurface: `#141414`,
    messageForeground: `#f5f5f5`,
    messageAction: `#346bf1`,
    messageActionForeground: `#ffffff`,
    messageActionHover: `#3061d9`,
    codeBackground: `#111111`,
    codeForeground: `#f5f5f5`,
    sidebar: `#000000`,
    sidebarForeground: `#f1f3f7`,
    sidebarMutedForeground: `#a3a3a3`,
    sidebarControlSurface: `#0a0a0a`,
    sidebarRowHover: `#131313`,
    sidebarRowActive: `#1a1b1b`,
    sidebarRowSelected: `#111111`,
    sidebarBorder: `#141414`,
    terminalBackground: `#0a0a0a`,
    terminalForeground: `#f5f5f5`,
    terminalCursor: `#b4cbff`,
    terminalSelection: `#343a47`,
    terminalScrollbar: `#222222`,
    terminalScrollbarHover: `#363636`,
  },
  cr = {
    id: `t3-chat`,
    label: `T3 Chat`,
    appearance: `light`,
    colors: {
      canvas: `oklch(0.982446 0.010114 325.653)`,
      chrome: `oklch(0.982446 0.010114 325.653)`,
      toolbar: `oklch(0.982446 0.010114 325.653)`,
      toolbarForeground: `oklch(0.325698 0.116116 325.037)`,
      toolbarBorder: `oklch(0.856784 0.082879 328.911)`,
      toolbarControl: `oklch(0.939552 0.024286 321.664)`,
      toolbarControlForeground: `oklch(0.325698 0.116116 325.037)`,
      toolbarControlHover: `oklch(0.884525 0.041658 337.177)`,
      surface: `oklch(0.971835 0.012884 321.894)`,
      surfaceRaised: `oklch(0.988235 0.005049 325.615)`,
      surfaceOverlay: `oklch(1 0 0)`,
      text: `oklch(0.325698 0.116116 325.037)`,
      textMuted: `oklch(0.494754 0.190937 354.544)`,
      border: `oklch(0.923531 0.021247 328.096)`,
      input: `oklch(0.851713 0.055822 336.6)`,
      focus: `oklch(0.591646 0.217985 0.584)`,
      accent: `oklch(0.591646 0.217985 0.584)`,
      accentForeground: `oklch(1 0 0)`,
      secondary: `oklch(0.869588 0.06751 334.899)`,
      secondaryForeground: `oklch(0.444777 0.134061 324.799)`,
      muted: `oklch(0.802407 0.090963 345.892)`,
      mutedForeground: `oklch(0.428932 0.163929 354.332)`,
      placeholder: `oklch(0.549927 0.090215 323.149)`,
      secondaryLabel: `oklch(0.494754 0.190937 354.544)`,
      iconMuted: `oklch(0.494754 0.190937 354.544)`,
      error: `oklch(0.627117 0.248974 7.734)`,
      errorForeground: `oklch(0.458704 0.169677 3.815)`,
      errorSurface: `oklch(0.942787 0.032076 344.963)`,
      warning: `oklch(0.76859 0.164659 70.08)`,
      warningForeground: `oklch(0.54612 0.143036 48.949)`,
      warningSurface: `oklch(0.962901 0.015297 48.56)`,
      update: `oklch(0.591646 0.217985 0.584)`,
      updateForeground: `oklch(0.494754 0.190937 354.544)`,
      updateSurface: `oklch(0.930264 0.036194 341.45)`,
      accentSurface: `oklch(0.939552 0.024286 321.664)`,
      accentSurfaceForeground: `oklch(0.396296 0.025134 285.196)`,
      messageSurface: `oklch(0.926746 0.037898 332.6)`,
      messageForeground: `oklch(0.354591 0.093575 307.568)`,
      messageAction: `oklch(0.591646 0.217985 0.584)`,
      messageActionForeground: `oklch(1 0 0)`,
      messageActionHover: `oklch(0.539042 0.197866 0.305)`,
      codeBackground: `oklch(0.953855 0.019695 315.668)`,
      codeForeground: `oklch(0.445128 0.13005 307.026)`,
      searchMatchBackground: `oklch(0.915 0.11 85)`,
      searchMatchForeground: `oklch(0.216164 0.028283 77.423)`,
      searchMatchActiveBackground: `oklch(0.774202 0.151946 74.331)`,
      searchMatchActiveForeground: `oklch(0.216164 0.028283 77.423)`,
      sidebar: `oklch(0.928886 0.031178 322.592)`,
      sidebarForeground: `oklch(0.396296 0.025134 285.196)`,
      sidebarMutedForeground: `oklch(0.494754 0.190937 354.544)`,
      sidebarControlSurface: `oklch(0.978851 0.001321 106.424)`,
      sidebarRowHover: `oklch(0.978851 0.001321 106.424)`,
      sidebarRowActive: `oklch(0.978851 0.001321 106.424)`,
      sidebarRowSelected: `oklch(0.978851 0.001321 106.424)`,
      sidebarBorder: `oklch(0.938313 0.002552 48.717)`,
      terminalBackground: `oklch(0.982446 0.010114 325.653)`,
      terminalForeground: `oklch(0.325698 0.116116 325.037)`,
      terminalCursor: `oklch(0.591646 0.217985 0.584)`,
      terminalSelection: `oklch(0.869588 0.06751 334.899)`,
      terminalScrollbar: `oklch(0.851713 0.055822 336.6)`,
      terminalScrollbarHover: `oklch(0.802407 0.090963 345.892)`,
    },
    variants: {
      dark: {
        canvas: `oklch(0.22813 0.020366 307.469)`,
        chrome: `oklch(0.22813 0.020366 307.469)`,
        toolbar: `oklch(0.22813 0.020366 307.469)`,
        toolbarForeground: `oklch(0.980735 0.004092 301.426)`,
        toolbarBorder: `oklch(0.266943 0.015262 302.425)`,
        toolbarControl: `oklch(0.313674 0.030572 310.061)`,
        toolbarControlForeground: `oklch(0.848252 0.038248 307.961)`,
        toolbarControlHover: `oklch(0.364912 0.050794 308.491)`,
        surface: `oklch(0.267101 0.02016 311.799)`,
        surfaceRaised: `oklch(0.279864 0.021572 309.532)`,
        surfaceOverlay: `oklch(0.154761 0.01316 338.901)`,
        text: `oklch(0.980735 0.004092 301.426)`,
        textMuted: `oklch(0.880303 0.03077 342.696)`,
        border: `oklch(0.266943 0.015262 302.425)`,
        input: `oklch(0.266817 0.02897 344.461)`,
        focus: `oklch(0.591646 0.217985 0.584)`,
        accent: `oklch(0.460685 0.185347 4.099)`,
        accentForeground: `oklch(0.901233 0.057189 343.694)`,
        secondary: `oklch(0.313674 0.030572 310.061)`,
        secondaryForeground: `oklch(0.848252 0.038248 307.961)`,
        muted: `oklch(0.360924 0.021469 316.83)`,
        mutedForeground: `oklch(0.880303 0.03077 342.696)`,
        placeholder: `oklch(0.657087 0.028226 307.985)`,
        secondaryLabel: `oklch(0.880303 0.03077 342.696)`,
        iconMuted: `oklch(0.848252 0.038248 307.961)`,
        error: `oklch(0.458704 0.169677 3.815)`,
        errorForeground: `oklch(0.901233 0.057189 343.694)`,
        errorSurface: `oklch(0.259022 0.04799 340.062)`,
        warning: `oklch(0.76859 0.164659 70.08)`,
        warningForeground: `oklch(0.836861 0.164422 84.429)`,
        warningSurface: `oklch(0.321706 0.036256 60.806)`,
        update: `oklch(0.460685 0.185347 4.099)`,
        updateForeground: `oklch(0.901233 0.057189 343.694)`,
        updateSurface: `oklch(0.256077 0.063004 342.914)`,
        accentSurface: `oklch(0.364912 0.050794 308.491)`,
        accentSurfaceForeground: `oklch(0.964695 0.009139 341.803)`,
        messageSurface: `oklch(0.273791 0.025541 309.079)`,
        messageForeground: `oklch(0.949872 0.021269 306.838)`,
        messageAction: `oklch(0.460685 0.185347 4.099)`,
        messageActionForeground: `oklch(0.901233 0.057189 343.694)`,
        messageActionHover: `oklch(0.458754 0.184639 3.857)`,
        codeBackground: `oklch(0.22813 0.020366 307.469)`,
        codeForeground: `oklch(0.848703 0.064239 306.645)`,
        searchMatchBackground: `oklch(0.55 0.1 85)`,
        searchMatchForeground: `oklch(0.970151 0 0)`,
        searchMatchActiveBackground: `oklch(0.774202 0.151946 74.331)`,
        searchMatchActiveForeground: `oklch(0.216164 0.028283 77.423)`,
        sidebar: `oklch(0.185778 0.019368 322.159)`,
        sidebarForeground: `oklch(0.967434 0.001326 286.375)`,
        sidebarMutedForeground: `oklch(0.880303 0.03077 342.696)`,
        sidebarControlSurface: `oklch(0.23366 0.026081 338.196)`,
        sidebarRowHover: `oklch(0.23366 0.026081 338.196)`,
        sidebarRowActive: `oklch(0.23366 0.026081 338.196)`,
        sidebarRowSelected: `oklch(0.23366 0.026081 338.196)`,
        sidebarBorder: `oklch(0.269132 0.030766 351.067)`,
        terminalBackground: `oklch(0.22813 0.020366 307.469)`,
        terminalForeground: `oklch(0.980735 0.004092 301.426)`,
        terminalCursor: `oklch(0.591646 0.217985 0.584)`,
        terminalSelection: `oklch(0.313674 0.030572 310.061)`,
        terminalScrollbar: `oklch(0.266817 0.02897 344.461)`,
        terminalScrollbarHover: `oklch(0.360924 0.021469 316.83)`,
      },
    },
    sidebarArtwork: !0,
  },
  lr = {
    id: `grove`,
    label: `Grove`,
    appearance: `light`,
    colors: {
      canvas: `oklch(0.972369 0.005497 157.15)`,
      chrome: `oklch(0.972369 0.005497 157.15)`,
      toolbar: `oklch(0.972369 0.005497 157.15)`,
      toolbarForeground: `oklch(0.222003 0.03479 328.979)`,
      toolbarBorder: `oklch(0.909438 0.021521 164.612)`,
      toolbarControl: `oklch(0.936464 0.014601 163.554)`,
      toolbarControlForeground: `oklch(0.222003 0.03479 328.979)`,
      toolbarControlHover: `oklch(0.909438 0.021521 164.612)`,
      surface: `oklch(0.972369 0.005497 157.15)`,
      surfaceRaised: `oklch(0.949276 0.004496 159.002)`,
      surfaceOverlay: `oklch(0.932695 0.003778 160.944)`,
      text: `oklch(0.222003 0.03479 328.979)`,
      textMuted: `oklch(0.540472 0.014944 326.176)`,
      border: `oklch(0.864831 0.01312 167.255)`,
      input: `oklch(0.829746 0.016084 168.234)`,
      focus: `oklch(0.523295 0.112292 158.089)`,
      accent: `oklch(0.523295 0.112292 158.089)`,
      accentForeground: `oklch(0.990339 0.008411 325.64)`,
      secondary: `oklch(0.936464 0.014601 163.554)`,
      secondaryForeground: `oklch(0.222003 0.03479 328.979)`,
      muted: `oklch(0.945455 0.012308 162.879)`,
      mutedForeground: `oklch(0.527266 0.012309 320.683)`,
      placeholder: `oklch(0.529681 0.01551 326.299)`,
      secondaryLabel: `oklch(0.540472 0.014944 326.176)`,
      iconMuted: `oklch(0.540472 0.014944 326.176)`,
      error: `oklch(0.637823 0.237287 25.436)`,
      errorForeground: `oklch(0.509494 0.208583 28.513)`,
      errorSurface: `oklch(0.936968 0.014243 26.295)`,
      warning: `oklch(0.772406 0.172798 65.367)`,
      warningForeground: `oklch(0.545036 0.155019 45.359)`,
      warningSurface: `oklch(0.953175 0.02009 93.379)`,
      update: `oklch(0.523295 0.112292 158.089)`,
      updateForeground: `oklch(0.388012 0.080082 158.768)`,
      updateSurface: `oklch(0.900411 0.02384 164.795)`,
      accentSurface: `oklch(0.909438 0.021521 164.612)`,
      accentSurfaceForeground: `oklch(0.222003 0.03479 328.979)`,
      messageSurface: `oklch(0.891377 0.026164 164.929)`,
      messageForeground: `oklch(0.222003 0.03479 328.979)`,
      messageAction: `oklch(0.535028 0.106403 77.549)`,
      messageActionForeground: `oklch(0.990339 0.008411 325.64)`,
      messageActionHover: `oklch(0.488753 0.096536 77.829)`,
      codeBackground: `oklch(0.955888 0.004783 158.391)`,
      codeForeground: `oklch(0.222003 0.03479 328.979)`,
      searchMatchBackground: `oklch(0.915 0.11 85)`,
      searchMatchForeground: `oklch(0.216164 0.028283 77.423)`,
      searchMatchActiveBackground: `oklch(0.774202 0.151946 74.331)`,
      searchMatchActiveForeground: `oklch(0.216164 0.028283 77.423)`,
      sidebar: `oklch(0.936464 0.014601 163.554)`,
      sidebarForeground: `oklch(0.222003 0.03479 328.979)`,
      sidebarMutedForeground: `oklch(0.515606 0.011938 318.897)`,
      sidebarControlSurface: `oklch(0.88585 0.011734 166.331)`,
      sidebarRowHover: `oklch(0.886676 0.027374 164.983)`,
      sidebarRowActive: `oklch(0.85335 0.03597 165.158)`,
      sidebarRowSelected: `oklch(0.836654 0.040284 165.149)`,
      sidebarBorder: `oklch(0.860274 0.010287 168.339)`,
      terminalBackground: `oklch(0.972369 0.005497 157.15)`,
      terminalForeground: `oklch(0.222003 0.03479 328.979)`,
      terminalCursor: `oklch(0.523295 0.112292 158.089)`,
      terminalSelection: `oklch(0.891377 0.026164 164.929)`,
      terminalScrollbar: `oklch(0.824752 0.001392 294.641)`,
      terminalScrollbarHover: `oklch(0.755495 0.004415 318.776)`,
    },
    variants: {
      dark: {
        canvas: `oklch(0.260865 0.02152 162.75)`,
        chrome: `oklch(0.260865 0.02152 162.75)`,
        toolbar: `oklch(0.260865 0.02152 162.75)`,
        toolbarForeground: `oklch(0.990339 0.008411 325.64)`,
        toolbarBorder: `oklch(0.464636 0.066083 158.72)`,
        toolbarControl: `oklch(0.380487 0.048313 159.608)`,
        toolbarControlForeground: `oklch(0.990339 0.008411 325.64)`,
        toolbarControlHover: `oklch(0.437021 0.060312 158.962)`,
        surface: `oklch(0.260865 0.02152 162.75)`,
        surfaceRaised: `oklch(0.363192 0.016572 165.32)`,
        surfaceOverlay: `oklch(0.411828 0.014378 166.627)`,
        text: `oklch(0.990339 0.008411 325.64)`,
        textMuted: `oklch(0.666747 0.004239 187.292)`,
        border: `oklch(0.457475 0.044046 160.971)`,
        input: `oklch(0.519849 0.049896 160.863)`,
        focus: `oklch(0.796228 0.133058 157.319)`,
        accent: `oklch(0.796228 0.133058 157.319)`,
        accentForeground: `oklch(0.222003 0.03479 328.979)`,
        secondary: `oklch(0.380487 0.048313 159.608)`,
        secondaryForeground: `oklch(0.990339 0.008411 325.64)`,
        muted: `oklch(0.339728 0.039456 160.274)`,
        mutedForeground: `oklch(0.715427 0.010896 171.428)`,
        placeholder: `oklch(0.739243 0.002222 223.225)`,
        secondaryLabel: `oklch(0.666747 0.004239 187.292)`,
        iconMuted: `oklch(0.666747 0.004239 187.292)`,
        error: `oklch(0.655108 0.221148 23.473)`,
        errorForeground: `oklch(0.704237 0.187511 22.228)`,
        errorSurface: `oklch(0.312773 0.02923 32.121)`,
        warning: `oklch(0.772406 0.172798 65.367)`,
        warningForeground: `oklch(0.829017 0.171221 81.038)`,
        warningSurface: `oklch(0.345524 0.046882 99.736)`,
        update: `oklch(0.796228 0.133058 157.319)`,
        updateForeground: `oklch(0.86276 0.089288 159.704)`,
        updateSurface: `oklch(0.448116 0.062637 158.86)`,
        accentSurface: `oklch(0.437021 0.060312 158.962)`,
        accentSurfaceForeground: `oklch(0.990339 0.008411 325.64)`,
        messageSurface: `oklch(0.470111 0.067221 158.676)`,
        messageForeground: `oklch(0.990339 0.008411 325.64)`,
        messageAction: `oklch(0.791603 0.129713 83.299)`,
        messageActionForeground: `oklch(0.222003 0.03479 328.979)`,
        messageActionHover: `oklch(0.815227 0.117902 84.21)`,
        codeBackground: `oklch(0.312979 0.018942 164.082)`,
        codeForeground: `oklch(0.990339 0.008411 325.64)`,
        searchMatchBackground: `oklch(0.55 0.1 85)`,
        searchMatchForeground: `oklch(0.970151 0 0)`,
        searchMatchActiveBackground: `oklch(0.774202 0.151946 74.331)`,
        searchMatchActiveForeground: `oklch(0.216164 0.028283 77.423)`,
        sidebar: `oklch(0.309925 0.032827 160.944)`,
        sidebarForeground: `oklch(0.990339 0.008411 325.64)`,
        sidebarMutedForeground: `oklch(0.711387 0.007643 175.89)`,
        sidebarControlSurface: `oklch(0.432727 0.024549 163.654)`,
        sidebarRowHover: `oklch(0.374959 0.047124 159.686)`,
        sidebarRowActive: `oklch(0.41688 0.056069 159.165)`,
        sidebarRowSelected: `oklch(0.437466 0.060406 158.958)`,
        sidebarBorder: `oklch(0.569253 0.015933 167.062)`,
        terminalBackground: `oklch(0.260865 0.02152 162.75)`,
        terminalForeground: `oklch(0.990339 0.008411 325.64)`,
        terminalCursor: `oklch(0.796228 0.133058 157.319)`,
        terminalSelection: `oklch(0.464636 0.066083 158.72)`,
        terminalScrollbar: `oklch(0.594692 0.006862 176.022)`,
        terminalScrollbarHover: `oklch(0.687968 0.00354 193.55)`,
      },
    },
    sidebarArtwork: !0,
  },
  ur = {
    id: `ocean`,
    label: `Ocean`,
    appearance: `light`,
    colors: {
      canvas: `oklch(0.974199 0.002856 241.597)`,
      chrome: `oklch(0.974199 0.002856 241.597)`,
      toolbar: `oklch(0.974199 0.002856 241.597)`,
      toolbarForeground: `oklch(0.222003 0.03479 328.979)`,
      toolbarBorder: `oklch(0.91295 0.018827 241.836)`,
      toolbarControl: `oklch(0.939254 0.01193 241.729)`,
      toolbarControlForeground: `oklch(0.222003 0.03479 328.979)`,
      toolbarControlHover: `oklch(0.91295 0.018827 241.836)`,
      surface: `oklch(0.974199 0.002856 241.597)`,
      surfaceRaised: `oklch(0.951058 0.002962 258.339)`,
      surfaceOverlay: `oklch(0.934442 0.003181 269.1)`,
      text: `oklch(0.222003 0.03479 328.979)`,
      textMuted: `oklch(0.541555 0.017468 323.531)`,
      border: `oklch(0.867646 0.013482 252.362)`,
      input: `oklch(0.832939 0.017389 252.598)`,
      focus: `oklch(0.536684 0.120219 247.01)`,
      accent: `oklch(0.536684 0.120219 247.01)`,
      accentForeground: `oklch(0.990339 0.008411 325.64)`,
      secondary: `oklch(0.939254 0.01193 241.729)`,
      secondaryForeground: `oklch(0.222003 0.03479 328.979)`,
      muted: `oklch(0.948004 0.009649 241.695)`,
      mutedForeground: `oklch(0.528741 0.01828 313.823)`,
      placeholder: `oklch(0.530733 0.01795 323.79)`,
      secondaryLabel: `oklch(0.541555 0.017468 323.531)`,
      iconMuted: `oklch(0.541555 0.017468 323.531)`,
      error: `oklch(0.637823 0.237287 25.436)`,
      errorForeground: `oklch(0.509494 0.208583 28.513)`,
      errorSurface: `oklch(0.938747 0.016377 7.186)`,
      warning: `oklch(0.772406 0.172798 65.367)`,
      warningForeground: `oklch(0.546927 0.155556 45.359)`,
      warningSurface: `oklch(0.954846 0.016009 81.731)`,
      update: `oklch(0.536684 0.120219 247.01)`,
      updateForeground: `oklch(0.397497 0.084999 246.523)`,
      updateSurface: `oklch(0.904165 0.021144 241.874)`,
      accentSurface: `oklch(0.91295 0.018827 241.836)`,
      accentSurfaceForeground: `oklch(0.222003 0.03479 328.979)`,
      messageSurface: `oklch(0.895373 0.023469 241.913)`,
      messageForeground: `oklch(0.222003 0.03479 328.979)`,
      messageAction: `oklch(0.493961 0.08175 201.584)`,
      messageActionForeground: `oklch(0.990339 0.008411 325.64)`,
      messageActionHover: `oklch(0.45151 0.074407 201.516)`,
      codeBackground: `oklch(0.957684 0.002906 253.68)`,
      codeForeground: `oklch(0.222003 0.03479 328.979)`,
      searchMatchBackground: `oklch(0.915 0.11 85)`,
      searchMatchForeground: `oklch(0.216164 0.028283 77.423)`,
      searchMatchActiveBackground: `oklch(0.774202 0.151946 74.331)`,
      searchMatchActiveForeground: `oklch(0.216164 0.028283 77.423)`,
      sidebar: `oklch(0.939254 0.01193 241.729)`,
      sidebarForeground: `oklch(0.222003 0.03479 328.979)`,
      sidebarMutedForeground: `oklch(0.517366 0.018944 311.433)`,
      sidebarControlSurface: `oklch(0.888479 0.011475 251.638)`,
      sidebarRowHover: `oklch(0.890798 0.024681 241.933)`,
      sidebarRowActive: `oklch(0.858363 0.033325 242.089)`,
      sidebarRowSelected: `oklch(0.842113 0.037689 242.174)`,
      sidebarBorder: `oklch(0.862823 0.011384 256.926)`,
      terminalBackground: `oklch(0.974199 0.002856 241.597)`,
      terminalForeground: `oklch(0.222003 0.03479 328.979)`,
      terminalCursor: `oklch(0.536684 0.120219 247.01)`,
      terminalSelection: `oklch(0.895373 0.023469 241.913)`,
      terminalScrollbar: `oklch(0.826271 0.006191 305.456)`,
      terminalScrollbarHover: `oklch(0.756866 0.008685 313.721)`,
    },
    variants: {
      dark: {
        canvas: `oklch(0.242641 0.024125 250.573)`,
        chrome: `oklch(0.242641 0.024125 250.573)`,
        toolbar: `oklch(0.242641 0.024125 250.573)`,
        toolbarForeground: `oklch(0.990339 0.008411 325.64)`,
        toolbarBorder: `oklch(0.439946 0.0561 243.479)`,
        toolbarControl: `oklch(0.358725 0.043145 244.911)`,
        toolbarControlForeground: `oklch(0.990339 0.008411 325.64)`,
        toolbarControlHover: `oklch(0.413315 0.051874 243.855)`,
        surface: `oklch(0.242641 0.024125 250.573)`,
        surfaceRaised: `oklch(0.348439 0.019942 253.696)`,
        surfaceOverlay: `oklch(0.398517 0.018232 255.72)`,
        text: `oklch(0.990339 0.008411 325.64)`,
        textMuted: `oklch(0.652227 0.01149 273.31)`,
        border: `oklch(0.438653 0.039496 245.44)`,
        input: `oklch(0.500905 0.043574 244.781)`,
        focus: `oklch(0.758933 0.105833 241.548)`,
        accent: `oklch(0.758933 0.105833 241.548)`,
        accentForeground: `oklch(0.222003 0.03479 328.979)`,
        secondary: `oklch(0.358725 0.043145 244.911)`,
        secondaryForeground: `oklch(0.990339 0.008411 325.64)`,
        muted: `oklch(0.319287 0.036766 246.065)`,
        mutedForeground: `oklch(0.691936 0.016294 261.588)`,
        placeholder: `oklch(0.721641 0.010192 281.271)`,
        secondaryLabel: `oklch(0.652227 0.01149 273.31)`,
        iconMuted: `oklch(0.652227 0.01149 273.31)`,
        error: `oklch(0.655108 0.221148 23.473)`,
        errorForeground: `oklch(0.702184 0.189226 22.228)`,
        errorSurface: `oklch(0.298933 0.036443 350.094)`,
        warning: `oklch(0.772406 0.172798 65.367)`,
        warningForeground: `oklch(0.829017 0.171221 81.038)`,
        warningSurface: `oklch(0.329449 0.028712 84.495)`,
        update: `oklch(0.758933 0.105833 241.548)`,
        updateForeground: `oklch(0.840844 0.069217 240.151)`,
        updateSurface: `oklch(0.424017 0.053575 243.695)`,
        accentSurface: `oklch(0.413315 0.051874 243.855)`,
        accentSurfaceForeground: `oklch(0.990339 0.008411 325.64)`,
        messageSurface: `oklch(0.445224 0.056936 243.413)`,
        messageForeground: `oklch(0.990339 0.008411 325.64)`,
        messageAction: `oklch(0.793363 0.105022 199.893)`,
        messageActionForeground: `oklch(0.222003 0.03479 328.979)`,
        messageActionHover: `oklch(0.815308 0.096174 199.862)`,
        codeBackground: `oklch(0.29661 0.021883 251.968)`,
        codeForeground: `oklch(0.990339 0.008411 325.64)`,
        searchMatchBackground: `oklch(0.55 0.1 85)`,
        searchMatchForeground: `oklch(0.970151 0 0)`,
        searchMatchActiveBackground: `oklch(0.774202 0.151946 74.331)`,
        searchMatchActiveForeground: `oklch(0.216164 0.028283 77.423)`,
        sidebar: `oklch(0.290387 0.032043 247.274)`,
        sidebarForeground: `oklch(0.990339 0.008411 325.64)`,
        sidebarMutedForeground: `oklch(0.69099 0.01395 266.424)`,
        sidebarControlSurface: `oklch(0.417822 0.02535 250.162)`,
        sidebarRowHover: `oklch(0.353381 0.042285 245.043)`,
        sidebarRowActive: `oklch(0.393878 0.048778 244.179)`,
        sidebarRowSelected: `oklch(0.413744 0.051943 243.848)`,
        sidebarBorder: `oklch(0.55859 0.019001 256.223)`,
        terminalBackground: `oklch(0.242641 0.024125 250.573)`,
        terminalForeground: `oklch(0.990339 0.008411 325.64)`,
        terminalCursor: `oklch(0.758933 0.105833 241.548)`,
        terminalSelection: `oklch(0.439946 0.0561 243.479)`,
        terminalScrollbar: `oklch(0.58613 0.012959 267.22)`,
        terminalScrollbarHover: `oklch(0.681569 0.010909 276.465)`,
      },
    },
    sidebarArtwork: !0,
  },
  dr = {
    id: `ember`,
    label: `Ember`,
    appearance: `light`,
    colors: {
      canvas: `oklch(0.976527 0.002685 60.725)`,
      chrome: `oklch(0.976527 0.002685 60.725)`,
      toolbar: `oklch(0.976527 0.002685 60.725)`,
      toolbarForeground: `oklch(0.222003 0.03479 328.979)`,
      toolbarBorder: `oklch(0.916502 0.01832 49.597)`,
      toolbarControl: `oklch(0.942267 0.01151 50.785)`,
      toolbarControlForeground: `oklch(0.222003 0.03479 328.979)`,
      toolbarControlHover: `oklch(0.916502 0.01832 49.597)`,
      surface: `oklch(0.976527 0.002685 60.725)`,
      surfaceRaised: `oklch(0.953321 0.002701 42.266)`,
      surfaceOverlay: `oklch(0.936659 0.002879 29.96)`,
      text: `oklch(0.222003 0.03479 328.979)`,
      textMuted: `oklch(0.543023 0.017316 331.964)`,
      border: `oklch(0.870631 0.013204 39.431)`,
      input: `oklch(0.836213 0.017153 38.661)`,
      focus: `oklch(0.552831 0.129438 44.656)`,
      accent: `oklch(0.552831 0.129438 44.656)`,
      accentForeground: `oklch(0.990339 0.008411 325.64)`,
      secondary: `oklch(0.942267 0.01151 50.785)`,
      secondaryForeground: `oklch(0.222003 0.03479 328.979)`,
      muted: `oklch(0.950842 0.009273 51.528)`,
      mutedForeground: `oklch(0.530413 0.018453 341.181)`,
      placeholder: `oklch(0.532339 0.017796 331.748)`,
      secondaryLabel: `oklch(0.543023 0.017316 331.964)`,
      iconMuted: `oklch(0.543023 0.017316 331.964)`,
      error: `oklch(0.637823 0.237287 25.436)`,
      errorForeground: `oklch(0.509494 0.208583 28.513)`,
      errorSurface: `oklch(0.941094 0.019938 19.375)`,
      warning: `oklch(0.772406 0.172798 65.367)`,
      warningForeground: `oklch(0.549154 0.156188 45.359)`,
      warningSurface: `oklch(0.957148 0.020843 76.702)`,
      update: `oklch(0.552831 0.129438 44.656)`,
      updateForeground: `oklch(0.408647 0.091207 45.037)`,
      updateSurface: `oklch(0.907902 0.020621 49.36)`,
      accentSurface: `oklch(0.916502 0.01832 49.597)`,
      accentSurfaceForeground: `oklch(0.222003 0.03479 328.979)`,
      messageSurface: `oklch(0.899296 0.022939 49.163)`,
      messageForeground: `oklch(0.222003 0.03479 328.979)`,
      messageAction: `oklch(0.516323 0.161628 24.82)`,
      messageActionForeground: `oklch(0.990339 0.008411 325.64)`,
      messageActionHover: `oklch(0.471223 0.145843 24.688)`,
      codeBackground: `oklch(0.959965 0.002668 47.512)`,
      codeForeground: `oklch(0.222003 0.03479 328.979)`,
      searchMatchBackground: `oklch(0.915 0.11 85)`,
      searchMatchForeground: `oklch(0.216164 0.028283 77.423)`,
      searchMatchActiveBackground: `oklch(0.774202 0.151946 74.331)`,
      searchMatchActiveForeground: `oklch(0.216164 0.028283 77.423)`,
      sidebar: `oklch(0.942267 0.01151 50.785)`,
      sidebarForeground: `oklch(0.222003 0.03479 328.979)`,
      sidebarMutedForeground: `oklch(0.519146 0.019214 343.427)`,
      sidebarControlSurface: `oklch(0.891332 0.011179 40.596)`,
      sidebarRowHover: `oklch(0.894819 0.024151 49.073)`,
      sidebarRowActive: `oklch(0.863104 0.032855 48.586)`,
      sidebarRowSelected: `oklch(0.84723 0.037292 48.403)`,
      sidebarBorder: `oklch(0.865593 0.011154 35.246)`,
      terminalBackground: `oklch(0.976527 0.002685 60.725)`,
      terminalForeground: `oklch(0.222003 0.03479 328.979)`,
      terminalCursor: `oklch(0.552831 0.129438 44.656)`,
      terminalSelection: `oklch(0.899296 0.022939 49.163)`,
      terminalScrollbar: `oklch(0.828185 0.005884 349.533)`,
      terminalScrollbarHover: `oklch(0.758584 0.008423 341.16)`,
    },
    variants: {
      dark: {
        canvas: `oklch(0.245899 0.019144 42.044)`,
        chrome: `oklch(0.245899 0.019144 42.044)`,
        toolbar: `oklch(0.245899 0.019144 42.044)`,
        toolbarForeground: `oklch(0.990339 0.008411 325.64)`,
        toolbarBorder: `oklch(0.442681 0.0608 50.795)`,
        toolbarControl: `oklch(0.361499 0.044052 49.515)`,
        toolbarControlForeground: `oklch(0.990339 0.008411 325.64)`,
        toolbarControlHover: `oklch(0.416048 0.055354 50.484)`,
        surface: `oklch(0.245899 0.019144 42.044)`,
        surfaceRaised: `oklch(0.351262 0.01565 37.592)`,
        surfaceOverlay: `oklch(0.401111 0.014308 34.896)`,
        text: `oklch(0.990339 0.008411 325.64)`,
        textMuted: `oklch(0.654017 0.009505 13.287)`,
        border: `oklch(0.44099 0.040202 48.807)`,
        input: `oklch(0.503003 0.045721 49.44)`,
        focus: `oklch(0.762174 0.124117 52.082)`,
        accent: `oklch(0.762174 0.124117 52.082)`,
        accentForeground: `oklch(0.222003 0.03479 328.979)`,
        secondary: `oklch(0.361499 0.044052 49.515)`,
        secondaryForeground: `oklch(0.990339 0.008411 325.64)`,
        muted: `oklch(0.322144 0.03574 48.309)`,
        mutedForeground: `oklch(0.692479 0.015227 30.963)`,
        placeholder: `oklch(0.723533 0.008741 4.515)`,
        secondaryLabel: `oklch(0.654017 0.009505 13.287)`,
        iconMuted: `oklch(0.654017 0.009505 13.287)`,
        error: `oklch(0.655108 0.221148 23.473)`,
        errorForeground: `oklch(0.702184 0.189226 22.228)`,
        errorSurface: `oklch(0.310955 0.059624 24.334)`,
        warning: `oklch(0.772406 0.172798 65.367)`,
        warningForeground: `oklch(0.829017 0.171221 81.038)`,
        warningSurface: `oklch(0.339137 0.055638 66.911)`,
        update: `oklch(0.762174 0.124117 52.082)`,
        updateForeground: `oklch(0.841456 0.079585 53.521)`,
        updateSurface: `oklch(0.426749 0.057547 50.618)`,
        accentSurface: `oklch(0.416048 0.055354 50.484)`,
        accentSurfaceForeground: `oklch(0.990339 0.008411 325.64)`,
        messageSurface: `oklch(0.447961 0.061874 50.849)`,
        messageForeground: `oklch(0.990339 0.008411 325.64)`,
        messageAction: `oklch(0.747955 0.135578 29.432)`,
        messageActionForeground: `oklch(0.222003 0.03479 328.979)`,
        messageActionHover: `oklch(0.775116 0.117953 29.014)`,
        codeBackground: `oklch(0.299662 0.017229 39.973)`,
        codeForeground: `oklch(0.990339 0.008411 325.64)`,
        searchMatchBackground: `oklch(0.55 0.1 85)`,
        searchMatchForeground: `oklch(0.970151 0 0)`,
        searchMatchActiveBackground: `oklch(0.774202 0.151946 74.331)`,
        searchMatchActiveForeground: `oklch(0.216164 0.028283 77.423)`,
        sidebar: `oklch(0.293349 0.029554 46.882)`,
        sidebarForeground: `oklch(0.990339 0.008411 325.64)`,
        sidebarMutedForeground: `oklch(0.691874 0.012538 24.638)`,
        sidebarControlSurface: `oklch(0.420227 0.022893 43.226)`,
        sidebarRowHover: `oklch(0.356163 0.042933 49.385)`,
        sidebarRowActive: `oklch(0.396617 0.051353 50.201)`,
        sidebarRowSelected: `oklch(0.416477 0.055442 50.489)`,
        sidebarBorder: `oklch(0.560372 0.016998 36.179)`,
        terminalBackground: `oklch(0.245899 0.019144 42.044)`,
        terminalForeground: `oklch(0.990339 0.008411 325.64)`,
        terminalCursor: `oklch(0.762174 0.124117 52.082)`,
        terminalSelection: `oklch(0.442681 0.0608 50.795)`,
        terminalScrollbar: `oklch(0.587861 0.010463 20.444)`,
        terminalScrollbarHover: `oklch(0.682876 0.009156 9.796)`,
      },
    },
    sidebarArtwork: !0,
  },
  fr = {
    id: `iris`,
    label: `Iris`,
    appearance: `light`,
    colors: {
      canvas: `oklch(0.976531 0.003855 303.226)`,
      chrome: `oklch(0.976531 0.003855 303.226)`,
      toolbar: `oklch(0.976531 0.003855 303.226)`,
      toolbarForeground: `oklch(0.222003 0.03479 328.979)`,
      toolbarBorder: `oklch(0.914882 0.022965 299.986)`,
      toolbarControl: `oklch(0.941387 0.014687 300.474)`,
      toolbarControlForeground: `oklch(0.222003 0.03479 328.979)`,
      toolbarControlHover: `oklch(0.914882 0.022965 299.986)`,
      surface: `oklch(0.976531 0.003855 303.226)`,
      surfaceRaised: `oklch(0.953326 0.004536 307.676)`,
      surfaceOverlay: `oklch(0.936665 0.005041 310.132)`,
      text: `oklch(0.222003 0.03479 328.979)`,
      textMuted: `oklch(0.543042 0.018894 325.652)`,
      border: `oklch(0.869608 0.018226 303.859)`,
      input: `oklch(0.834773 0.023405 303.676)`,
      focus: `oklch(0.525348 0.15373 294.176)`,
      accent: `oklch(0.525348 0.15373 294.176)`,
      accentForeground: `oklch(0.990339 0.008411 325.64)`,
      secondary: `oklch(0.941387 0.014687 300.474)`,
      secondaryForeground: `oklch(0.222003 0.03479 328.979)`,
      muted: `oklch(0.950194 0.011956 300.733)`,
      mutedForeground: `oklch(0.529955 0.022319 321.556)`,
      placeholder: `oklch(0.532177 0.019333 325.784)`,
      secondaryLabel: `oklch(0.543042 0.018894 325.652)`,
      iconMuted: `oklch(0.543042 0.018894 325.652)`,
      error: `oklch(0.637823 0.237287 25.436)`,
      errorForeground: `oklch(0.509494 0.208583 28.513)`,
      errorSurface: `oklch(0.941043 0.019582 4.235)`,
      warning: `oklch(0.772406 0.172798 65.367)`,
      warningForeground: `oklch(0.549154 0.156188 45.359)`,
      warningSurface: `oklch(0.957054 0.016197 69.932)`,
      update: `oklch(0.525348 0.15373 294.176)`,
      updateForeground: `oklch(0.389926 0.10825 294.547)`,
      updateSurface: `oklch(0.90602 0.025754 299.867)`,
      accentSurface: `oklch(0.914882 0.022965 299.986)`,
      accentSurfaceForeground: `oklch(0.222003 0.03479 328.979)`,
      messageSurface: `oklch(0.897143 0.028558 299.758)`,
      messageForeground: `oklch(0.222003 0.03479 328.979)`,
      messageAction: `oklch(0.516084 0.185229 340.776)`,
      messageActionForeground: `oklch(0.990339 0.008411 325.64)`,
      messageActionHover: `oklch(0.471003 0.16748 340.687)`,
      codeBackground: `oklch(0.95997 0.004338 306.542)`,
      codeForeground: `oklch(0.222003 0.03479 328.979)`,
      searchMatchBackground: `oklch(0.915 0.11 85)`,
      searchMatchForeground: `oklch(0.216164 0.028283 77.423)`,
      searchMatchActiveBackground: `oklch(0.774202 0.151946 74.331)`,
      searchMatchActiveForeground: `oklch(0.216164 0.028283 77.423)`,
      sidebar: `oklch(0.941387 0.014687 300.474)`,
      sidebarForeground: `oklch(0.222003 0.03479 328.979)`,
      sidebarMutedForeground: `oklch(0.518417 0.023683 320.681)`,
      sidebarControlSurface: `oklch(0.890512 0.0155 303.803)`,
      sidebarRowHover: `oklch(0.892522 0.030022 299.704)`,
      sidebarRowActive: `oklch(0.85971 0.040501 299.36)`,
      sidebarRowSelected: `oklch(0.843236 0.045818 299.198)`,
      sidebarBorder: `oklch(0.864805 0.015938 305.371)`,
      terminalBackground: `oklch(0.976531 0.003855 303.226)`,
      terminalForeground: `oklch(0.222003 0.03479 328.979)`,
      terminalCursor: `oklch(0.525348 0.15373 294.176)`,
      terminalSelection: `oklch(0.897143 0.028558 299.758)`,
      terminalScrollbar: `oklch(0.828195 0.008526 318.858)`,
      terminalScrollbarHover: `oklch(0.758596 0.010892 321.538)`,
    },
    variants: {
      dark: {
        canvas: `oklch(0.225975 0.031062 293.741)`,
        chrome: `oklch(0.225975 0.031062 293.741)`,
        toolbar: `oklch(0.225975 0.031062 293.741)`,
        toolbarForeground: `oklch(0.990339 0.008411 325.64)`,
        toolbarBorder: `oklch(0.395417 0.085554 294.182)`,
        toolbarControl: `oklch(0.325405 0.063614 294.23)`,
        toolbarControlForeground: `oklch(0.990339 0.008411 325.64)`,
        toolbarControlHover: `oklch(0.372436 0.07841 294.204)`,
        surface: `oklch(0.225975 0.031062 293.741)`,
        surfaceRaised: `oklch(0.335291 0.026008 296.394)`,
        surfaceOverlay: `oklch(0.386739 0.024023 297.509)`,
        text: `oklch(0.990339 0.008411 325.64)`,
        textMuted: `oklch(0.640465 0.016197 304.171)`,
        border: `oklch(0.40874 0.058536 295.893)`,
        input: `oklch(0.46756 0.065775 296.265)`,
        focus: `oklch(0.671712 0.169136 293.929)`,
        accent: `oklch(0.671712 0.169136 293.929)`,
        accentForeground: `oklch(0.222003 0.03479 328.979)`,
        secondary: `oklch(0.325405 0.063614 294.23)`,
        secondaryForeground: `oklch(0.990339 0.008411 325.64)`,
        muted: `oklch(0.291515 0.05276 294.209)`,
        mutedForeground: `oklch(0.663321 0.025932 301.862)`,
        placeholder: `oklch(0.706249 0.014508 306.607)`,
        secondaryLabel: `oklch(0.640465 0.016197 304.171)`,
        iconMuted: `oklch(0.640465 0.016197 304.171)`,
        error: `oklch(0.655108 0.221148 23.473)`,
        errorForeground: `oklch(0.702184 0.189226 22.228)`,
        errorSurface: `oklch(0.291658 0.054707 352.238)`,
        warning: `oklch(0.772406 0.172798 65.367)`,
        warningForeground: `oklch(0.829017 0.171221 81.038)`,
        warningSurface: `oklch(0.318952 0.033845 51.646)`,
        update: `oklch(0.671712 0.169136 293.929)`,
        updateForeground: `oklch(0.785032 0.108439 296.344)`,
        updateSurface: `oklch(0.381668 0.081286 294.195)`,
        accentSurface: `oklch(0.372436 0.07841 294.204)`,
        accentSurfaceForeground: `oklch(0.990339 0.008411 325.64)`,
        messageSurface: `oklch(0.399975 0.086965 294.177)`,
        messageForeground: `oklch(0.990339 0.008411 325.64)`,
        messageAction: `oklch(0.789904 0.130063 337.621)`,
        messageActionForeground: `oklch(0.222003 0.03479 328.979)`,
        messageActionHover: `oklch(0.813537 0.114101 337.23)`,
        codeBackground: `oklch(0.281873 0.028308 295.193)`,
        codeForeground: `oklch(0.990339 0.008411 325.64)`,
        searchMatchBackground: `oklch(0.55 0.1 85)`,
        searchMatchForeground: `oklch(0.970151 0 0)`,
        searchMatchActiveBackground: `oklch(0.774202 0.151946 74.331)`,
        searchMatchActiveForeground: `oklch(0.216164 0.028283 77.423)`,
        sidebar: `oklch(0.266743 0.044689 294.138)`,
        sidebarForeground: `oklch(0.990339 0.008411 325.64)`,
        sidebarMutedForeground: `oklch(0.668773 0.021522 302.949)`,
        sidebarControlSurface: `oklch(0.399977 0.035678 297.031)`,
        sidebarRowHover: `oklch(0.320808 0.062152 294.23)`,
        sidebarRowActive: `oklch(0.355677 0.073167 294.217)`,
        sidebarRowSelected: `oklch(0.372806 0.078525 294.203)`,
        sidebarBorder: `oklch(0.545895 0.027522 299.871)`,
        terminalBackground: `oklch(0.225975 0.031062 293.741)`,
        terminalForeground: `oklch(0.990339 0.008411 325.64)`,
        terminalCursor: `oklch(0.671712 0.169136 293.929)`,
        terminalSelection: `oklch(0.395417 0.085554 294.182)`,
        terminalScrollbar: `oklch(0.578663 0.017888 302.229)`,
        terminalScrollbarHover: `oklch(0.676012 0.015271 305.433)`,
      },
    },
    sidebarArtwork: !0,
  },
  pr = [cr, lr, ur, dr, fr],
  mr = (e, t) => {
    if (typeof e == `number`) {
      if (t === 3)
        return {
          mode: `rgb`,
          r: (((e >> 8) & 15) | ((e >> 4) & 240)) / 255,
          g: (((e >> 4) & 15) | (e & 240)) / 255,
          b: ((e & 15) | ((e << 4) & 240)) / 255,
        };
      if (t === 4)
        return {
          mode: `rgb`,
          r: (((e >> 12) & 15) | ((e >> 8) & 240)) / 255,
          g: (((e >> 8) & 15) | ((e >> 4) & 240)) / 255,
          b: (((e >> 4) & 15) | (e & 240)) / 255,
          alpha: ((e & 15) | ((e << 4) & 240)) / 255,
        };
      if (t === 6)
        return {
          mode: `rgb`,
          r: ((e >> 16) & 255) / 255,
          g: ((e >> 8) & 255) / 255,
          b: (e & 255) / 255,
        };
      if (t === 8)
        return {
          mode: `rgb`,
          r: ((e >> 24) & 255) / 255,
          g: ((e >> 16) & 255) / 255,
          b: ((e >> 8) & 255) / 255,
          alpha: (e & 255) / 255,
        };
    }
  },
  hr = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074,
  },
  gr = (e) => mr(hr[e.toLowerCase()], 6),
  _r = /^#?([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})$/i,
  vr = (e) => {
    let t;
    return (t = e.match(_r)) ? mr(parseInt(t[1], 16), t[1].length) : void 0;
  },
  M = `([+-]?\\d*\\.?\\d+(?:[eE][+-]?\\d+)?)`,
  yr = `${M}%`,
  br = `(?:${M}%|${M})`,
  xr = `(?:${M}%|${M}|none)`,
  Sr = `(?:${M}(deg|grad|rad|turn)|${M})`,
  N = `\\s*,\\s*`;
RegExp(`^` + xr + `$`);
var Cr = RegExp(`^rgba?\\(\\s*${M}${N}${M}${N}${M}\\s*(?:,\\s*${br}\\s*)?\\)$`),
  wr = RegExp(`^rgba?\\(\\s*${yr}${N}${yr}${N}${yr}\\s*(?:,\\s*${br}\\s*)?\\)$`),
  Tr = (e) => {
    let t = { mode: `rgb` },
      n;
    if ((n = e.match(Cr)))
      (n[1] !== void 0 && (t.r = n[1] / 255),
        n[2] !== void 0 && (t.g = n[2] / 255),
        n[3] !== void 0 && (t.b = n[3] / 255));
    else if ((n = e.match(wr)))
      (n[1] !== void 0 && (t.r = n[1] / 100),
        n[2] !== void 0 && (t.g = n[2] / 100),
        n[3] !== void 0 && (t.b = n[3] / 100));
    else return;
    return (
      n[4] === void 0
        ? n[5] !== void 0 && (t.alpha = Math.max(0, Math.min(1, +n[5])))
        : (t.alpha = Math.max(0, Math.min(1, n[4] / 100))),
      t
    );
  },
  Er = (e, t) =>
    e === void 0
      ? void 0
      : typeof e == `object`
        ? e.mode === void 0
          ? t
            ? { ...e, mode: t }
            : void 0
          : e
        : qr(e),
  Dr =
    (e = `rgb`) =>
    (t) =>
      (t = Er(t, e)) === void 0
        ? void 0
        : t.mode === e
          ? t
          : P[t.mode][e]
            ? P[t.mode][e](t)
            : e === `rgb`
              ? P[t.mode].rgb(t)
              : P.rgb[e](P[t.mode].rgb(t)),
  P = {},
  Or = {},
  kr = [],
  Ar = {},
  jr = (e) => e,
  F = (e) => (
    (P[e.mode] = { ...P[e.mode], ...e.toMode }),
    Object.keys(e.fromMode || {}).forEach((t) => {
      (P[t] || (P[t] = {}), (P[t][e.mode] = e.fromMode[t]));
    }),
    (e.ranges ||= {}),
    (e.difference ||= {}),
    e.channels.forEach((t) => {
      if ((e.ranges[t] === void 0 && (e.ranges[t] = [0, 1]), !e.interpolate[t]))
        throw Error(`Missing interpolator for: ${t}`);
      (typeof e.interpolate[t] == `function` && (e.interpolate[t] = { use: e.interpolate[t] }),
        e.interpolate[t].fixup || (e.interpolate[t].fixup = jr));
    }),
    (Or[e.mode] = e),
    (e.parse || []).forEach((t) => {
      Nr(t, e.mode);
    }),
    Dr(e.mode)
  ),
  Mr = (e) => Or[e],
  Nr = (e, t) => {
    if (typeof e == `string`) {
      if (!t) throw Error(`'mode' required when 'parser' is a string`);
      Ar[e] = t;
    } else typeof e == `function` && kr.indexOf(e) < 0 && kr.push(e);
  },
  Pr = /[^\x00-\x7F]|[a-zA-Z_]/,
  Fr = /[^\x00-\x7F]|[-\w]/,
  I = {
    Function: `function`,
    Ident: `ident`,
    Number: `number`,
    Percentage: `percentage`,
    ParenClose: `)`,
    None: `none`,
    Hue: `hue`,
    Alpha: `alpha`,
  },
  L = 0;
function Ir(e) {
  let t = e[L],
    n = e[L + 1];
  return t === `-` || t === `+`
    ? /\d/.test(n) || (n === `.` && /\d/.test(e[L + 2]))
    : t === `.`
      ? /\d/.test(n)
      : /\d/.test(t);
}
function Lr(e) {
  if (L >= e.length) return !1;
  let t = e[L];
  if (Pr.test(t)) return !0;
  if (t === `-`) {
    if (e.length - L < 2) return !1;
    let t = e[L + 1];
    return !!(t === `-` || Pr.test(t));
  }
  return !1;
}
var Rr = { deg: 1, rad: 180 / Math.PI, grad: 9 / 10, turn: 360 };
function zr(e) {
  let t = ``;
  if (
    ((e[L] === `-` || e[L] === `+`) && (t += e[L++]),
    (t += Br(e)),
    e[L] === `.` && /\d/.test(e[L + 1]) && (t += e[L++] + Br(e)),
    (e[L] === `e` || e[L] === `E`) &&
      ((e[L + 1] === `-` || e[L + 1] === `+`) && /\d/.test(e[L + 2])
        ? (t += e[L++] + e[L++] + Br(e))
        : /\d/.test(e[L + 1]) && (t += e[L++] + Br(e))),
    Lr(e))
  ) {
    let n = Vr(e);
    return n === `deg` || n === `rad` || n === `turn` || n === `grad`
      ? { type: I.Hue, value: t * Rr[n] }
      : void 0;
  }
  return e[L] === `%` ? (L++, { type: I.Percentage, value: +t }) : { type: I.Number, value: +t };
}
function Br(e) {
  let t = ``;
  for (; /\d/.test(e[L]);) t += e[L++];
  return t;
}
function Vr(e) {
  let t = ``;
  for (; L < e.length && Fr.test(e[L]);) t += e[L++];
  return t;
}
function Hr(e) {
  let t = Vr(e);
  return e[L] === `(`
    ? (L++, { type: I.Function, value: t })
    : t === `none`
      ? { type: I.None, value: void 0 }
      : { type: I.Ident, value: t };
}
function Ur(e = ``) {
  let t = e.trim(),
    n = [],
    r;
  for (L = 0; L < t.length;)
    if (
      ((r = t[L++]),
      r ===
        `
` ||
        r === `	` ||
        r === ` `)
    )
      for (
        ;
        L < t.length &&
        (t[L] ===
          `
` ||
          t[L] === `	` ||
          t[L] === ` `);
      )
        L++;
    else {
      if (r === `,`) return;
      if (r === `)`) n.push({ type: I.ParenClose });
      else {
        if (r === `+`) {
          if ((L--, Ir(t))) {
            n.push(zr(t));
            continue;
          }
          return;
        }
        if (r === `-`) {
          if ((L--, Ir(t))) {
            n.push(zr(t));
            continue;
          }
          if (Lr(t)) {
            n.push({ type: I.Ident, value: Vr(t) });
            continue;
          }
          return;
        }
        if (r === `.`) {
          if ((L--, Ir(t))) {
            n.push(zr(t));
            continue;
          }
          return;
        }
        if (r === `/`) {
          for (
            ;
            L < t.length &&
            (t[L] ===
              `
` ||
              t[L] === `	` ||
              t[L] === ` `);
          )
            L++;
          let e;
          if (Ir(t) && ((e = zr(t)), e.type !== I.Hue)) {
            n.push({ type: I.Alpha, value: e });
            continue;
          }
          if (Lr(t) && Vr(t) === `none`) {
            n.push({ type: I.Alpha, value: { type: I.None, value: void 0 } });
            continue;
          }
          return;
        }
        if (/\d/.test(r)) (L--, n.push(zr(t)));
        else if (Pr.test(r)) (L--, n.push(Hr(t)));
        else return;
      }
    }
  return n;
}
function Wr(e) {
  e._i = 0;
  let t = e[e._i++];
  if (!t || t.type !== I.Function || t.value !== `color` || ((t = e[e._i++]), t.type !== I.Ident))
    return;
  let n = Ar[t.value];
  if (!n) return;
  let r = { mode: n },
    i = Gr(e, !1);
  if (!i) return;
  let a = Mr(n).channels;
  for (let e = 0, t, n; e < a.length; e++)
    ((t = i[e]),
      (n = a[e]),
      t.type !== I.None &&
        ((r[n] = t.type === I.Number ? t.value : t.value / 100),
        n === `alpha` && (r[n] = Math.max(0, Math.min(1, r[n])))));
  return r;
}
function Gr(e, t) {
  let n = [],
    r;
  for (; e._i < e.length;)
    if (
      ((r = e[e._i++]),
      r.type === I.None ||
        r.type === I.Number ||
        r.type === I.Alpha ||
        r.type === I.Percentage ||
        (t && r.type === I.Hue))
    )
      n.push(r);
    else if (r.type === I.ParenClose) {
      if (e._i < e.length) return;
    } else return;
  if (!(n.length < 3 || n.length > 4)) {
    if (n.length === 4) {
      if (n[3].type !== I.Alpha) return;
      n[3] = n[3].value;
    }
    return (
      n.length === 3 && n.push({ type: I.None, value: void 0 }),
      n.every((e) => e.type !== I.Alpha) ? n : void 0
    );
  }
}
function Kr(e, t) {
  e._i = 0;
  let n = e[e._i++];
  if (!n || n.type !== I.Function) return;
  let r = Gr(e, t);
  if (r) return (r.unshift(n.value), r);
}
var qr = (e) => {
  if (typeof e != `string`) return;
  let t = Ur(e),
    n = t ? Kr(t, !0) : void 0,
    r,
    i = 0,
    a = kr.length;
  for (; i < a;) if ((r = kr[i++](e, n)) !== void 0) return r;
  return t ? Wr(t) : void 0;
};
function Jr(e, t) {
  if (!t || (t[0] !== `rgb` && t[0] !== `rgba`)) return;
  let n = { mode: `rgb` },
    [, r, i, a, o] = t;
  if (r.type !== I.Hue && i.type !== I.Hue && a.type !== I.Hue)
    return (
      r.type !== I.None && (n.r = r.type === I.Number ? r.value / 255 : r.value / 100),
      i.type !== I.None && (n.g = i.type === I.Number ? i.value / 255 : i.value / 100),
      a.type !== I.None && (n.b = a.type === I.Number ? a.value / 255 : a.value / 100),
      o.type !== I.None &&
        (n.alpha = Math.min(1, Math.max(0, o.type === I.Number ? o.value : o.value / 100))),
      n
    );
}
var Yr = (e) => (e === `transparent` ? { mode: `rgb`, r: 0, g: 0, b: 0, alpha: 0 } : void 0),
  Xr = (e, t, n) => e + n * (t - e),
  Zr = (e) => {
    let t = [];
    for (let n = 0; n < e.length - 1; n++) {
      let r = e[n],
        i = e[n + 1];
      r === void 0 && i === void 0
        ? t.push(void 0)
        : r !== void 0 && i !== void 0
          ? t.push([r, i])
          : t.push(r === void 0 ? [i, i] : [r, r]);
    }
    return t;
  },
  R = ((e) => (t) => {
    let n = Zr(t);
    return (t) => {
      let r = t * n.length,
        i = t >= 1 ? n.length - 1 : Math.max(Math.floor(r), 0),
        a = n[i];
      return a === void 0 ? void 0 : e(a[0], a[1], r - i);
    };
  })(Xr),
  z = (e) => {
    let t = !1,
      n = e.map((e) => (e === void 0 ? 1 : ((t = !0), e)));
    return t ? n : e;
  },
  Qr = {
    mode: `rgb`,
    channels: [`r`, `g`, `b`, `alpha`],
    parse: [Jr, vr, Tr, gr, Yr, `srgb`],
    serialize: `srgb`,
    interpolate: { r: R, g: R, b: R, alpha: { use: R, fixup: z } },
    gamut: !0,
    white: { r: 1, g: 1, b: 1 },
    black: { r: 0, g: 0, b: 0 },
  },
  $r = (e = 0) => Math.abs(e) ** (563 / 256) * Math.sign(e),
  ei = (e) => {
    let t = $r(e.r),
      n = $r(e.g),
      r = $r(e.b),
      i = {
        mode: `xyz65`,
        x: 0.5766690429101305 * t + 0.1855582379065463 * n + 0.1882286462349947 * r,
        y: 0.297344975250536 * t + 0.6273635662554661 * n + 0.0752914584939979 * r,
        z: 0.0270313613864123 * t + 0.0706888525358272 * n + 0.9913375368376386 * r,
      };
    return (e.alpha !== void 0 && (i.alpha = e.alpha), i);
  },
  ti = (e) => Math.abs(e) ** (256 / 563) * Math.sign(e),
  ni = ({ x: e, y: t, z: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = {
      mode: `a98`,
      r: ti(e * 2.0415879038107465 - t * 0.5650069742788597 - 0.3447313507783297 * n),
      g: ti(e * -0.9692436362808798 + t * 1.8759675015077206 + 0.0415550574071756 * n),
      b: ti(e * 0.0134442806320312 - t * 0.1183623922310184 + 1.0151749943912058 * n),
    };
    return (r !== void 0 && (i.alpha = r), i);
  },
  ri = (e = 0) => {
    let t = Math.abs(e);
    return t <= 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
  },
  ii = ({ r: e, g: t, b: n, alpha: r }) => {
    let i = { mode: `lrgb`, r: ri(e), g: ri(t), b: ri(n) };
    return (r !== void 0 && (i.alpha = r), i);
  },
  ai = (e) => {
    let { r: t, g: n, b: r, alpha: i } = ii(e),
      a = {
        mode: `xyz65`,
        x: 0.4123907992659593 * t + 0.357584339383878 * n + 0.1804807884018343 * r,
        y: 0.2126390058715102 * t + 0.715168678767756 * n + 0.0721923153607337 * r,
        z: 0.0193308187155918 * t + 0.119194779794626 * n + 0.9505321522496607 * r,
      };
    return (i !== void 0 && (a.alpha = i), a);
  },
  oi = (e = 0) => {
    let t = Math.abs(e);
    return t > 0.0031308 ? (Math.sign(e) || 1) * (1.055 * t ** (1 / 2.4) - 0.055) : e * 12.92;
  },
  si = ({ r: e, g: t, b: n, alpha: r }, i = `rgb`) => {
    let a = { mode: i, r: oi(e), g: oi(t), b: oi(n) };
    return (r !== void 0 && (a.alpha = r), a);
  },
  ci = ({ x: e, y: t, z: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = si({
      r: e * 3.2409699419045226 - t * 1.537383177570094 - 0.4986107602930034 * n,
      g: e * -0.9692436362808796 + t * 1.8759675015077204 + 0.0415550574071756 * n,
      b: e * 0.0556300796969936 - t * 0.2039769588889765 + 1.0569715142428784 * n,
    });
    return (r !== void 0 && (i.alpha = r), i);
  },
  li = {
    ...Qr,
    mode: `a98`,
    parse: [`a98-rgb`],
    serialize: `a98-rgb`,
    fromMode: { rgb: (e) => ni(ai(e)), xyz65: ni },
    toMode: { rgb: (e) => ci(ei(e)), xyz65: ei },
  },
  B = (e) => ((e %= 360) < 0 ? e + 360 : e);
function ui({ h: e, s: t, l: n, alpha: r }) {
  ((e = B(e === void 0 ? 0 : e)), t === void 0 && (t = 0), n === void 0 && (n = 0));
  let i = n + t * (n < 0.5 ? n : 1 - n),
    a = i - (i - n) * 2 * Math.abs(((e / 60) % 2) - 1),
    o;
  switch (Math.floor(e / 60)) {
    case 0:
      o = { r: i, g: a, b: 2 * n - i };
      break;
    case 1:
      o = { r: a, g: i, b: 2 * n - i };
      break;
    case 2:
      o = { r: 2 * n - i, g: i, b: a };
      break;
    case 3:
      o = { r: 2 * n - i, g: a, b: i };
      break;
    case 4:
      o = { r: a, g: 2 * n - i, b: i };
      break;
    case 5:
      o = { r: i, g: 2 * n - i, b: a };
      break;
    default:
      o = { r: 2 * n - i, g: 2 * n - i, b: 2 * n - i };
  }
  return ((o.mode = `rgb`), r !== void 0 && (o.alpha = r), o);
}
function di({ r: e, g: t, b: n, alpha: r }) {
  (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
  let i = Math.max(e, t, n),
    a = Math.min(e, t, n),
    o = { mode: `hsl`, s: i === a ? 0 : (i - a) / (1 - Math.abs(i + a - 1)), l: 0.5 * (i + a) };
  return (
    i - a !== 0 &&
      (o.h =
        (i === e
          ? (t - n) / (i - a) + (t < n) * 6
          : i === t
            ? (n - e) / (i - a) + 2
            : (e - t) / (i - a) + 4) * 60),
    r !== void 0 && (o.alpha = r),
    o
  );
}
var fi = (e, t) => {
    switch (t) {
      case `deg`:
        return +e;
      case `rad`:
        return (e / Math.PI) * 180;
      case `grad`:
        return (e / 10) * 9;
      case `turn`:
        return e * 360;
    }
  },
  pi = RegExp(`^hsla?\\(\\s*${Sr}${N}${yr}${N}${yr}\\s*(?:,\\s*${br}\\s*)?\\)$`),
  mi = (e) => {
    let t = e.match(pi);
    if (!t) return;
    let n = { mode: `hsl` };
    return (
      t[3] === void 0
        ? t[1] !== void 0 && t[2] !== void 0 && (n.h = fi(t[1], t[2]))
        : (n.h = +t[3]),
      t[4] !== void 0 && (n.s = Math.min(Math.max(0, t[4] / 100), 1)),
      t[5] !== void 0 && (n.l = Math.min(Math.max(0, t[5] / 100), 1)),
      t[6] === void 0
        ? t[7] !== void 0 && (n.alpha = Math.max(0, Math.min(1, +t[7])))
        : (n.alpha = Math.max(0, Math.min(1, t[6] / 100))),
      n
    );
  };
function hi(e, t) {
  if (!t || (t[0] !== `hsl` && t[0] !== `hsla`)) return;
  let n = { mode: `hsl` },
    [, r, i, a, o] = t;
  if (r.type !== I.None) {
    if (r.type === I.Percentage) return;
    n.h = r.value;
  }
  if (i.type !== I.None) {
    if (i.type === I.Hue) return;
    n.s = i.value / 100;
  }
  if (a.type !== I.None) {
    if (a.type === I.Hue) return;
    n.l = a.value / 100;
  }
  return (
    o.type !== I.None &&
      (n.alpha = Math.min(1, Math.max(0, o.type === I.Number ? o.value : o.value / 100))),
    n
  );
}
var gi = (e, t) =>
    e
      .map((n, r, i) => {
        if (n === void 0) return n;
        let a = B(n);
        return r === 0 || e[r - 1] === void 0 ? a : t(a - B(i[r - 1]));
      })
      .reduce(
        (e, t) =>
          !e.length || t === void 0 || e[e.length - 1] === void 0
            ? (e.push(t), e)
            : (e.push(t + e[e.length - 1]), e),
        [],
      ),
  _i = (e) => gi(e, (e) => (Math.abs(e) <= 180 ? e : e - 360 * Math.sign(e))),
  vi = (e, t) => {
    if (e.h === void 0 || t.h === void 0 || !e.s || !t.s) return 0;
    let n = B(e.h),
      r = B(t.h),
      i = Math.sin((((r - n + 360) / 2) * Math.PI) / 180);
    return 2 * Math.sqrt(e.s * t.s) * i;
  },
  yi = (e, t) => {
    if (e.h === void 0 || t.h === void 0) return 0;
    let n = B(e.h),
      r = B(t.h);
    return Math.abs(r - n) > 180 ? n - (r - 360 * Math.sign(r - n)) : r - n;
  },
  bi = (e, t) => {
    if (e.h === void 0 || t.h === void 0 || !e.c || !t.c) return 0;
    let n = B(e.h),
      r = B(t.h),
      i = Math.sin((((r - n + 360) / 2) * Math.PI) / 180);
    return 2 * Math.sqrt(e.c * t.c) * i;
  },
  xi = (e) => {
    let t = e.reduce(
        (e, t) => {
          if (t !== void 0) {
            let n = (t * Math.PI) / 180;
            ((e.sin += Math.sin(n)), (e.cos += Math.cos(n)));
          }
          return e;
        },
        { sin: 0, cos: 0 },
      ),
      n = (Math.atan2(t.sin, t.cos) * 180) / Math.PI;
    return n < 0 ? 360 + n : n;
  },
  Si = {
    mode: `hsl`,
    toMode: { rgb: ui },
    fromMode: { rgb: di },
    channels: [`h`, `s`, `l`, `alpha`],
    ranges: { h: [0, 360] },
    gamut: `rgb`,
    parse: [hi, mi],
    serialize: (e) =>
      `hsl(${e.h === void 0 ? `none` : e.h} ${e.s === void 0 ? `none` : e.s * 100 + `%`} ${e.l === void 0 ? `none` : e.l * 100 + `%`}${e.alpha < 1 ? ` / ${e.alpha}` : ``})`,
    interpolate: { h: { use: R, fixup: _i }, s: R, l: R, alpha: { use: R, fixup: z } },
    difference: { h: vi },
    average: { h: xi },
  };
function Ci({ h: e, s: t, v: n, alpha: r }) {
  ((e = B(e === void 0 ? 0 : e)), t === void 0 && (t = 0), n === void 0 && (n = 0));
  let i = Math.abs(((e / 60) % 2) - 1),
    a;
  switch (Math.floor(e / 60)) {
    case 0:
      a = { r: n, g: n * (1 - t * i), b: n * (1 - t) };
      break;
    case 1:
      a = { r: n * (1 - t * i), g: n, b: n * (1 - t) };
      break;
    case 2:
      a = { r: n * (1 - t), g: n, b: n * (1 - t * i) };
      break;
    case 3:
      a = { r: n * (1 - t), g: n * (1 - t * i), b: n };
      break;
    case 4:
      a = { r: n * (1 - t * i), g: n * (1 - t), b: n };
      break;
    case 5:
      a = { r: n, g: n * (1 - t), b: n * (1 - t * i) };
      break;
    default:
      a = { r: n * (1 - t), g: n * (1 - t), b: n * (1 - t) };
  }
  return ((a.mode = `rgb`), r !== void 0 && (a.alpha = r), a);
}
function wi({ r: e, g: t, b: n, alpha: r }) {
  (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
  let i = Math.max(e, t, n),
    a = Math.min(e, t, n),
    o = { mode: `hsv`, s: i === 0 ? 0 : 1 - a / i, v: i };
  return (
    i - a !== 0 &&
      (o.h =
        (i === e
          ? (t - n) / (i - a) + (t < n) * 6
          : i === t
            ? (n - e) / (i - a) + 2
            : (e - t) / (i - a) + 4) * 60),
    r !== void 0 && (o.alpha = r),
    o
  );
}
var Ti = {
  mode: `hsv`,
  toMode: { rgb: Ci },
  parse: [`--hsv`],
  serialize: `--hsv`,
  fromMode: { rgb: wi },
  channels: [`h`, `s`, `v`, `alpha`],
  ranges: { h: [0, 360] },
  gamut: `rgb`,
  interpolate: { h: { use: R, fixup: _i }, s: R, v: R, alpha: { use: R, fixup: z } },
  difference: { h: vi },
  average: { h: xi },
};
function Ei({ h: e, w: t, b: n, alpha: r }) {
  if ((t === void 0 && (t = 0), n === void 0 && (n = 0), t + n > 1)) {
    let e = t + n;
    ((t /= e), (n /= e));
  }
  return Ci({ h: e, s: n === 1 ? 1 : 1 - t / (1 - n), v: 1 - n, alpha: r });
}
function Di(e) {
  let t = wi(e);
  if (t === void 0) return;
  let n = t.s === void 0 ? 0 : t.s,
    r = t.v === void 0 ? 0 : t.v,
    i = { mode: `hwb`, w: (1 - n) * r, b: 1 - r };
  return (t.h !== void 0 && (i.h = t.h), t.alpha !== void 0 && (i.alpha = t.alpha), i);
}
function Oi(e, t) {
  if (!t || t[0] !== `hwb`) return;
  let n = { mode: `hwb` },
    [, r, i, a, o] = t;
  if (r.type !== I.None) {
    if (r.type === I.Percentage) return;
    n.h = r.value;
  }
  if (i.type !== I.None) {
    if (i.type === I.Hue) return;
    n.w = i.value / 100;
  }
  if (a.type !== I.None) {
    if (a.type === I.Hue) return;
    n.b = a.value / 100;
  }
  return (
    o.type !== I.None &&
      (n.alpha = Math.min(1, Math.max(0, o.type === I.Number ? o.value : o.value / 100))),
    n
  );
}
var ki = {
    mode: `hwb`,
    toMode: { rgb: Ei },
    fromMode: { rgb: Di },
    channels: [`h`, `w`, `b`, `alpha`],
    ranges: { h: [0, 360] },
    gamut: `rgb`,
    parse: [Oi],
    serialize: (e) =>
      `hwb(${e.h === void 0 ? `none` : e.h} ${e.w === void 0 ? `none` : e.w * 100 + `%`} ${e.b === void 0 ? `none` : e.b * 100 + `%`}${e.alpha < 1 ? ` / ${e.alpha}` : ``})`,
    interpolate: { h: { use: R, fixup: _i }, w: R, b: R, alpha: { use: R, fixup: z } },
    difference: { h: yi },
    average: { h: xi },
  },
  Ai = 29 ** 3 / 27,
  ji = 216 / 29 ** 3,
  V = { X: 0.3457 / 0.3585, Y: 1, Z: 0.2958 / 0.3585 },
  Mi = { X: 0.3127 / 0.329, Y: 1, Z: 0.3583 / 0.329 },
  Ni = (e) => (e ** 3 > ji ? e ** 3 : (116 * e - 16) / Ai),
  Pi = ({ l: e, a: t, b: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = (e + 16) / 116,
      a = t / 500 + i,
      o = i - n / 200,
      s = { mode: `xyz50`, x: Ni(a) * V.X, y: Ni(i) * V.Y, z: Ni(o) * V.Z };
    return (r !== void 0 && (s.alpha = r), s);
  },
  Fi = ({ x: e, y: t, z: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = si({
      r: e * 3.1341359569958707 - t * 1.6173863321612538 - 0.4906619460083532 * n,
      g: e * -0.978795502912089 + t * 1.916254567259524 + 0.03344273116131949 * n,
      b: e * 0.07195537988411677 - t * 0.2289768264158322 + 1.405386058324125 * n,
    });
    return (r !== void 0 && (i.alpha = r), i);
  },
  Ii = (e) => Fi(Pi(e)),
  Li = (e) => {
    let { r: t, g: n, b: r, alpha: i } = ii(e),
      a = {
        mode: `xyz50`,
        x: 0.436065742824811 * t + 0.3851514688337912 * n + 0.14307845442264197 * r,
        y: 0.22249319175623702 * t + 0.7168870538238823 * n + 0.06061979053616537 * r,
        z: 0.013923904500943465 * t + 0.09708128566574634 * n + 0.7140993584005155 * r,
      };
    return (i !== void 0 && (a.alpha = i), a);
  },
  Ri = (e) => (e > ji ? Math.cbrt(e) : (Ai * e + 16) / 116),
  zi = ({ x: e, y: t, z: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = Ri(e / V.X),
      a = Ri(t / V.Y),
      o = Ri(n / V.Z),
      s = { mode: `lab`, l: 116 * a - 16, a: 500 * (i - a), b: 200 * (a - o) };
    return (r !== void 0 && (s.alpha = r), s);
  },
  Bi = (e) => {
    let t = zi(Li(e));
    return (e.r === e.b && e.b === e.g && (t.a = t.b = 0), t);
  };
function Vi(e, t) {
  if (!t || t[0] !== `lab`) return;
  let n = { mode: `lab` },
    [, r, i, a, o] = t;
  if (r.type !== I.Hue && i.type !== I.Hue && a.type !== I.Hue)
    return (
      r.type !== I.None && (n.l = Math.min(Math.max(0, r.value), 100)),
      i.type !== I.None && (n.a = i.type === I.Number ? i.value : (i.value * 125) / 100),
      a.type !== I.None && (n.b = a.type === I.Number ? a.value : (a.value * 125) / 100),
      o.type !== I.None &&
        (n.alpha = Math.min(1, Math.max(0, o.type === I.Number ? o.value : o.value / 100))),
      n
    );
}
var Hi = {
    mode: `lab`,
    toMode: { xyz50: Pi, rgb: Ii },
    fromMode: { xyz50: zi, rgb: Bi },
    channels: [`l`, `a`, `b`, `alpha`],
    ranges: { l: [0, 100], a: [-125, 125], b: [-125, 125] },
    parse: [Vi],
    serialize: (e) =>
      `lab(${e.l === void 0 ? `none` : e.l} ${e.a === void 0 ? `none` : e.a} ${e.b === void 0 ? `none` : e.b}${e.alpha < 1 ? ` / ${e.alpha}` : ``})`,
    interpolate: { l: R, a: R, b: R, alpha: { use: R, fixup: z } },
  },
  Ui = 29 ** 3 / 27,
  Wi = 216 / 29 ** 3,
  Gi = (e) => (e ** 3 > Wi ? e ** 3 : (116 * e - 16) / Ui),
  Ki = ({ l: e, a: t, b: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = (e + 16) / 116,
      a = t / 500 + i,
      o = i - n / 200,
      s = { mode: `xyz65`, x: Gi(a) * Mi.X, y: Gi(i) * Mi.Y, z: Gi(o) * Mi.Z };
    return (r !== void 0 && (s.alpha = r), s);
  },
  qi = (e) => ci(Ki(e)),
  Ji = (e) => (e > Wi ? Math.cbrt(e) : (Ui * e + 16) / 116),
  Yi = ({ x: e, y: t, z: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = Ji(e / Mi.X),
      a = Ji(t / Mi.Y),
      o = Ji(n / Mi.Z),
      s = { mode: `lab65`, l: 116 * a - 16, a: 500 * (i - a), b: 200 * (a - o) };
    return (r !== void 0 && (s.alpha = r), s);
  },
  Xi = (e) => {
    let t = Yi(ai(e));
    return (e.r === e.b && e.b === e.g && (t.a = t.b = 0), t);
  },
  Zi = {
    ...Hi,
    mode: `lab65`,
    parse: [`--lab-d65`],
    serialize: `--lab-d65`,
    toMode: { xyz65: Ki, rgb: qi },
    fromMode: { xyz65: Yi, rgb: Xi },
    ranges: { l: [0, 100], a: [-125, 125], b: [-125, 125] },
  },
  Qi = ({ l: e, a: t, b: n, alpha: r }, i = `lch`) => {
    (t === void 0 && (t = 0), n === void 0 && (n = 0));
    let a = Math.sqrt(t * t + n * n),
      o = { mode: i, l: e, c: a };
    return (a && (o.h = B((Math.atan2(n, t) * 180) / Math.PI)), r !== void 0 && (o.alpha = r), o);
  },
  $i = ({ l: e, c: t, h: n, alpha: r }, i = `lab`) => {
    n === void 0 && (n = 0);
    let a = {
      mode: i,
      l: e,
      a: t ? t * Math.cos((n / 180) * Math.PI) : 0,
      b: t ? t * Math.sin((n / 180) * Math.PI) : 0,
    };
    return (r !== void 0 && (a.alpha = r), a);
  };
function ea(e, t) {
  if (!t || t[0] !== `lch`) return;
  let n = { mode: `lch` },
    [, r, i, a, o] = t;
  if (r.type !== I.None) {
    if (r.type === I.Hue) return;
    n.l = Math.min(Math.max(0, r.value), 100);
  }
  if (
    (i.type !== I.None &&
      (n.c = Math.max(0, i.type === I.Number ? i.value : (i.value * 150) / 100)),
    a.type !== I.None)
  ) {
    if (a.type === I.Percentage) return;
    n.h = a.value;
  }
  return (
    o.type !== I.None &&
      (n.alpha = Math.min(1, Math.max(0, o.type === I.Number ? o.value : o.value / 100))),
    n
  );
}
var ta = {
    mode: `lch`,
    toMode: { lab: $i, rgb: (e) => Ii($i(e)) },
    fromMode: { rgb: (e) => Qi(Bi(e)), lab: Qi },
    channels: [`l`, `c`, `h`, `alpha`],
    ranges: { l: [0, 100], c: [0, 150], h: [0, 360] },
    parse: [ea],
    serialize: (e) =>
      `lch(${e.l === void 0 ? `none` : e.l} ${e.c === void 0 ? `none` : e.c} ${e.h === void 0 ? `none` : e.h}${e.alpha < 1 ? ` / ${e.alpha}` : ``})`,
    interpolate: { h: { use: R, fixup: _i }, c: R, l: R, alpha: { use: R, fixup: z } },
    difference: { h: bi },
    average: { h: xi },
  },
  na = {
    ...ta,
    mode: `lch65`,
    parse: [`--lch-d65`],
    serialize: `--lch-d65`,
    toMode: { lab65: (e) => $i(e, `lab65`), rgb: (e) => qi($i(e, `lab65`)) },
    fromMode: { rgb: (e) => Qi(Xi(e), `lch65`), lab65: (e) => Qi(e, `lch65`) },
    ranges: { l: [0, 100], c: [0, 150], h: [0, 360] },
  },
  ra = {
    ...Qr,
    mode: `lrgb`,
    toMode: { rgb: si },
    fromMode: { rgb: ii },
    parse: [`srgb-linear`],
    serialize: `srgb-linear`,
  },
  ia = ({ l: e, a: t, b: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = (e + 0.3963377773761749 * t + 0.2158037573099136 * n) ** 3,
      a = (e - 0.1055613458156586 * t - 0.0638541728258133 * n) ** 3,
      o = (e - 0.0894841775298119 * t - 1.2914855480194092 * n) ** 3,
      s = {
        mode: `lrgb`,
        r: 4.076741636075957 * i - 3.3077115392580616 * a + 0.2309699031821044 * o,
        g: -1.2684379732850317 * i + 2.6097573492876887 * a - 0.3413193760026573 * o,
        b: -0.0041960761386756 * i - 0.7034186179359362 * a + 1.7076146940746117 * o,
      };
    return (r !== void 0 && (s.alpha = r), s);
  },
  aa = ({ r: e, g: t, b: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = Math.cbrt(0.412221469470763 * e + 0.5363325372617348 * t + 0.0514459932675022 * n),
      a = Math.cbrt(0.2119034958178252 * e + 0.6806995506452344 * t + 0.1073969535369406 * n),
      o = Math.cbrt(0.0883024591900564 * e + 0.2817188391361215 * t + 0.6299787016738222 * n),
      s = {
        mode: `oklab`,
        l: 0.210454268309314 * i + 0.7936177747023054 * a - 0.0040720430116193 * o,
        a: 1.9779985324311684 * i - 2.42859224204858 * a + 0.450593709617411 * o,
        b: 0.0259040424655478 * i + 0.7827717124575296 * a - 0.8086757549230774 * o,
      };
    return (r !== void 0 && (s.alpha = r), s);
  },
  oa = (e) => {
    let t = aa(ii(e));
    return (e.r === e.b && e.b === e.g && (t.a = t.b = 0), t);
  },
  sa = (e) => si(ia(e));
function ca(e, t) {
  if (!t || t[0] !== `oklab`) return;
  let n = { mode: `oklab` },
    [, r, i, a, o] = t;
  if (r.type !== I.Hue && i.type !== I.Hue && a.type !== I.Hue)
    return (
      r.type !== I.None &&
        (n.l = Math.min(Math.max(0, r.type === I.Number ? r.value : r.value / 100), 1)),
      i.type !== I.None && (n.a = i.type === I.Number ? i.value : (i.value * 0.4) / 100),
      a.type !== I.None && (n.b = a.type === I.Number ? a.value : (a.value * 0.4) / 100),
      o.type !== I.None &&
        (n.alpha = Math.min(1, Math.max(0, o.type === I.Number ? o.value : o.value / 100))),
      n
    );
}
var la = {
  ...Hi,
  mode: `oklab`,
  toMode: { lrgb: ia, rgb: sa },
  fromMode: { lrgb: aa, rgb: oa },
  ranges: { l: [0, 1], a: [-0.4, 0.4], b: [-0.4, 0.4] },
  parse: [ca],
  serialize: (e) =>
    `oklab(${e.l === void 0 ? `none` : e.l} ${e.a === void 0 ? `none` : e.a} ${e.b === void 0 ? `none` : e.b}${e.alpha < 1 ? ` / ${e.alpha}` : ``})`,
};
function ua(e, t) {
  if (!t || t[0] !== `oklch`) return;
  let n = { mode: `oklch` },
    [, r, i, a, o] = t;
  if (r.type !== I.None) {
    if (r.type === I.Hue) return;
    n.l = Math.min(Math.max(0, r.type === I.Number ? r.value : r.value / 100), 1);
  }
  if (
    (i.type !== I.None &&
      (n.c = Math.max(0, i.type === I.Number ? i.value : (i.value * 0.4) / 100)),
    a.type !== I.None)
  ) {
    if (a.type === I.Percentage) return;
    n.h = a.value;
  }
  return (
    o.type !== I.None &&
      (n.alpha = Math.min(1, Math.max(0, o.type === I.Number ? o.value : o.value / 100))),
    n
  );
}
var da = {
    ...ta,
    mode: `oklch`,
    toMode: { oklab: (e) => $i(e, `oklab`), rgb: (e) => sa($i(e, `oklab`)) },
    fromMode: { rgb: (e) => Qi(oa(e), `oklch`), oklab: (e) => Qi(e, `oklch`) },
    parse: [ua],
    serialize: (e) =>
      `oklch(${e.l === void 0 ? `none` : e.l} ${e.c === void 0 ? `none` : e.c} ${e.h === void 0 ? `none` : e.h}${e.alpha < 1 ? ` / ${e.alpha}` : ``})`,
    ranges: { l: [0, 1], c: [0, 0.4], h: [0, 360] },
  },
  fa = (e) => {
    let { r: t, g: n, b: r, alpha: i } = ii(e),
      a = {
        mode: `xyz65`,
        x: 0.486570948648216 * t + 0.265667693169093 * n + 0.1982172852343625 * r,
        y: 0.2289745640697487 * t + 0.6917385218365062 * n + 0.079286914093745 * r,
        z: 0 * t + 0.0451133818589026 * n + 1.043944368900976 * r,
      };
    return (i !== void 0 && (a.alpha = i), a);
  },
  pa = ({ x: e, y: t, z: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = si(
      {
        r: e * 2.4934969119414263 - t * 0.9313836179191242 - 0.402710784450717 * n,
        g: e * -0.8294889695615749 + t * 1.7626640603183465 + 0.0236246858419436 * n,
        b: e * 0.0358458302437845 - t * 0.0761723892680418 + 0.9568845240076871 * n,
      },
      `p3`,
    );
    return (r !== void 0 && (i.alpha = r), i);
  },
  ma = {
    ...Qr,
    mode: `p3`,
    parse: [`display-p3`],
    serialize: `display-p3`,
    fromMode: { rgb: (e) => pa(ai(e)), xyz65: pa },
    toMode: { rgb: (e) => ci(fa(e)), xyz65: fa },
  },
  ha = (e) => {
    let t = Math.abs(e);
    return t >= 1 / 512 ? Math.sign(e) * t ** (1 / 1.8) : 16 * e;
  },
  ga = ({ x: e, y: t, z: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = {
      mode: `prophoto`,
      r: ha(e * 1.3457868816471585 - t * 0.2555720873797946 - 0.0511018649755453 * n),
      g: ha(e * -0.5446307051249019 + t * 1.5082477428451466 + 0.0205274474364214 * n),
      b: ha(e * 0 + t * 0 + 1.2119675456389452 * n),
    };
    return (r !== void 0 && (i.alpha = r), i);
  },
  _a = (e = 0) => {
    let t = Math.abs(e);
    return t >= 16 / 512 ? Math.sign(e) * t ** 1.8 : e / 16;
  },
  va = (e) => {
    let t = _a(e.r),
      n = _a(e.g),
      r = _a(e.b),
      i = {
        mode: `xyz50`,
        x: 0.7977666449006423 * t + 0.1351812974005331 * n + 0.0313477341283922 * r,
        y: 0.2880748288194013 * t + 0.7118352342418731 * n + 899369387256e-16 * r,
        z: 0 * t + 0 * n + 0.8251046025104602 * r,
      };
    return (e.alpha !== void 0 && (i.alpha = e.alpha), i);
  },
  ya = {
    ...Qr,
    mode: `prophoto`,
    parse: [`prophoto-rgb`],
    serialize: `prophoto-rgb`,
    fromMode: { xyz50: ga, rgb: (e) => ga(Li(e)) },
    toMode: { xyz50: va, rgb: (e) => Fi(va(e)) },
  },
  ba = 1.09929682680944,
  xa = 0.018053968510807,
  Sa = (e) => {
    let t = Math.abs(e);
    return t > xa ? (Math.sign(e) || 1) * (ba * t ** 0.45 - 0.09929682680944008) : 4.5 * e;
  },
  Ca = ({ x: e, y: t, z: n, alpha: r }) => {
    (e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = 0));
    let i = {
      mode: `rec2020`,
      r: Sa(e * 1.7166511879712683 - t * 0.3556707837763925 - 0.2533662813736599 * n),
      g: Sa(e * -0.6666843518324893 + t * 1.6164812366349395 + 0.0157685458139111 * n),
      b: Sa(e * 0.0176398574453108 - t * 0.0427706132578085 + 0.9421031212354739 * n),
    };
    return (r !== void 0 && (i.alpha = r), i);
  },
  wa = 1.09929682680944,
  Ta = 0.018053968510807,
  Ea = (e = 0) => {
    let t = Math.abs(e);
    return t < Ta * 4.5 ? e / 4.5 : (Math.sign(e) || 1) * ((t + wa - 1) / wa) ** (1 / 0.45);
  },
  Da = (e) => {
    let t = Ea(e.r),
      n = Ea(e.g),
      r = Ea(e.b),
      i = {
        mode: `xyz65`,
        x: 0.6369580483012911 * t + 0.1446169035862083 * n + 0.1688809751641721 * r,
        y: 0.262700212011267 * t + 0.6779980715188708 * n + 0.059301716469862 * r,
        z: 0 * t + 0.0280726930490874 * n + 1.0609850577107909 * r,
      };
    return (e.alpha !== void 0 && (i.alpha = e.alpha), i);
  },
  Oa = {
    ...Qr,
    mode: `rec2020`,
    fromMode: { xyz65: Ca, rgb: (e) => Ca(ai(e)) },
    toMode: { xyz65: Da, rgb: (e) => ci(Da(e)) },
    parse: [`rec2020`],
    serialize: `rec2020`,
  },
  ka = {
    mode: `xyz50`,
    parse: [`xyz-d50`],
    serialize: `xyz-d50`,
    toMode: { rgb: Fi, lab: zi },
    fromMode: { rgb: Li, lab: Pi },
    channels: [`x`, `y`, `z`, `alpha`],
    ranges: { x: [0, 0.964], y: [0, 0.999], z: [0, 0.825] },
    interpolate: { x: R, y: R, z: R, alpha: { use: R, fixup: z } },
  },
  Aa = {
    mode: `xyz65`,
    toMode: {
      rgb: ci,
      xyz50: (e) => {
        let { x: t, y: n, z: r, alpha: i } = e;
        (t === void 0 && (t = 0), n === void 0 && (n = 0), r === void 0 && (r = 0));
        let a = {
          mode: `xyz50`,
          x: 1.0479298208405488 * t + 0.0229467933410191 * n - 0.0501922295431356 * r,
          y: 0.0296278156881593 * t + 0.990434484573249 * n - 0.0170738250293851 * r,
          z: -0.0092430581525912 * t + 0.0150551448965779 * n + 0.7518742899580008 * r,
        };
        return (i !== void 0 && (a.alpha = i), a);
      },
    },
    fromMode: {
      rgb: ai,
      xyz50: (e) => {
        let { x: t, y: n, z: r, alpha: i } = e;
        (t === void 0 && (t = 0), n === void 0 && (n = 0), r === void 0 && (r = 0));
        let a = {
          mode: `xyz65`,
          x: 0.9554734527042182 * t - 0.0230985368742614 * n + 0.0632593086610217 * r,
          y: -0.0283697069632081 * t + 1.0099954580058226 * n + 0.021041398966943 * r,
          z: 0.0123140016883199 * t - 0.0205076964334779 * n + 1.3303659366080753 * r,
        };
        return (i !== void 0 && (a.alpha = i), a);
      },
    },
    ranges: { x: [0, 0.95], y: [0, 1], z: [0, 1.088] },
    channels: [`x`, `y`, `z`, `alpha`],
    parse: [`xyz`, `xyz-d65`],
    serialize: `xyz-d65`,
    interpolate: { x: R, y: R, z: R, alpha: { use: R, fixup: z } },
  };
(F(li),
  F(Si),
  F(Ti),
  F(ki),
  F(Hi),
  F(Zi),
  F(ta),
  F(na),
  F(ra),
  F(la),
  F(da),
  F(ma),
  F(ya),
  F(Oa),
  F(Qr),
  F(ka),
  F(Aa));
var ja = {
  image: `oklch(0.62 0.136 237)`,
  video: `oklch(0.62 0.16 48)`,
  file: `oklch(0.62 0.136 237)`,
  mention: `oklch(0.62 0.11 215)`,
  terminal: `oklch(0.62 0.134 163)`,
  element: `oklch(0.62 0.134 70)`,
  "preview-annotation": `oklch(0.62 0.134 70)`,
  "review-comment": `oklch(0.62 0.16 292)`,
  "pull-request": `oklch(0.62 0.16 277)`,
  "pr-open": `oklch(0.62 0.134 163)`,
  "pr-draft": `oklch(0.62 0.02 259)`,
  "pr-merged": `oklch(0.62 0.16 292)`,
  "pr-closed": `oklch(0.62 0.16 16)`,
  skill: `oklch(0.62 0.16 322)`,
  model: `oklch(0.62 0.13 105)`,
  thread: `oklch(0.62 0.12 190)`,
  environment: `oklch(0.62 0.11 145)`,
  citation: `oklch(0.62 0.16 259)`,
  "doc-pdf": `oklch(0.62 0.16 24)`,
  "doc-word": `oklch(0.62 0.136 248)`,
  "doc-spreadsheet": `oklch(0.62 0.134 148)`,
  "doc-slides": `oklch(0.62 0.134 56)`,
  "doc-epub": `oklch(0.62 0.16 291)`,
};
function Ma(e) {
  return `--context-chip-${e}`;
}
var Na = 18e5,
  Pa = 36e5,
  Fa = class extends Ct()(`InvalidAssetCollectionKeyError`, { key: Ne, cause: gt() }) {
    get message() {
      return `Invalid asset collection atom key: ${JSON.stringify(this.key)}.`;
    }
  },
  Ia = re(Le([Oe, Fe(Ke)]));
function La(e) {
  try {
    return Ia(JSON.parse(e));
  } catch (t) {
    throw new Fa({ key: e, cause: t });
  }
}
function Ra(e, t) {
  try {
    return new URL(t, e).toString();
  } catch {
    return null;
  }
}
var za = S(Tt(!1)).pipe(C(`asset-url:empty`)),
  Ba = `This connection cannot read host files. Pair again with a new link to view it.`;
function Va(e, t) {
  return e === null ||
    t.canReadFiles ||
    (e._tag !== `workspace-file` &&
      e._tag !== `media-file` &&
      e._tag !== `draft-workspace-file` &&
      (e._tag !== `native-app-icon` || e.app._tag !== `app-path`))
    ? null
    : t.isPending
      ? { _tag: `Loading` }
      : t.error === null
        ? { _tag: `Failure`, reason: `missing-file-access` }
        : { _tag: `Failure` };
}
function Ha(e, t) {
  if (e._tag === `Failure`) return { _tag: `Failure` };
  if (t === null || e._tag !== `Success`) return { _tag: `Loading` };
  let n = Ra(t, e.value.relativeUrl);
  return n === null
    ? { _tag: `Failure` }
    : {
        _tag: `Success`,
        url: n,
        expiresAt: e.value.expiresAt,
        ...(e.value.sourcePath === void 0 ? {} : { sourcePath: e.value.sourcePath }),
        ...(e.value.imageDimensions === void 0 ? {} : { imageDimensions: e.value.imageDimensions }),
        ...(e.value.fileRevision === void 0 ? {} : { fileRevision: e.value.fileRevision }),
      };
}
var Ua = re(Le([Oe, Ke, ot(Ne)])),
  Wa = (e) => !Se(e) && !e.waiting,
  Ga = 3e5;
function Ka(e, t, n) {
  if (
    e._tag !== `Success` ||
    t._tag !== `Success` ||
    t.value.fileRevision === void 0 ||
    t.value.fileRevision !== e.value.fileRevision ||
    e.value.expiresAt - n <= Ga
  )
    return t;
  let r = Ee(e.value);
  return t.waiting ? te(r) : r;
}
function qa(e, t = Date.now) {
  let n = new WeakMap(),
    r = new WeakMap(),
    i = x((i) => {
      let [a, o, s] = Ua(JSON.parse(i)),
        c = JSON.stringify([a, o]),
        l = e({ environmentId: a, input: { resource: o } });
      return u(
        l,
        (e) => {
          let i = n.get(e.registry);
          i === void 0 && ((i = new Map()), n.set(e.registry, i));
          let a = !i.has(c),
            o = i.get(c) !== s,
            u = e.once(l);
          o && (a || Wa(u)) && ((o = !1), i.set(c, s), Wa(u) && e.refresh(l));
          let d = r.get(e.registry);
          d === void 0 && ((d = new Map()), r.set(e.registry, d));
          let f = (e) => {
            let n = d.get(c),
              r = n === void 0 ? e : Ka(n, e, t());
            return (d.set(c, r), r);
          };
          return (
            e.subscribe(l, (t) => {
              (e.setSelf(f(t)), o && Wa(t) && ((o = !1), i.set(c, s), e.refresh(l)));
            }),
            f(e.once(l))
          );
        },
        { initialValueTarget: l },
      ).pipe(ve(0));
    });
  return (e) => i(JSON.stringify([e.environmentId, e.input.resource, e.revision]));
}
function Ja(e, t) {
  let n = new Map(),
    r = (e, t) => {
      let r = n.get(e);
      return (
        r === void 0 && ((r = a(6)), n.set(e, r)), f(T.assetsCreateUrl, t).pipe(r.withPermit)
      );
    },
    i = Ae(`assets.createUrl`)(function* (e) {
      let n = yield* _t,
        i = yield* r(n.target.environmentId, e).pipe(ge);
      if (oe(i)) return i.success;
      let a = i.failure,
        o = e.resource,
        s = t ? (yield* ie).get(t) : null;
      if (
        !s ||
        s.environmentId === n.target.environmentId ||
        (a._tag !== `AssetWorkspaceAssetNotFoundError` &&
          a._tag !== `AssetWorkspaceAssetInspectionError` &&
          a._tag !== `AssetWorkspaceContextNotFoundError`) ||
        o._tag !== `media-file` ||
        o.hostOnly ||
        !(o.path.startsWith(`/`) || xe(o.path)) ||
        be(o.path.slice(o.path.lastIndexOf(`.`))) === null
      )
        return yield* a;
      let c = yield* (yield* Me)
        .run(s.environmentId, r(s.environmentId, e))
        .pipe(fe((e) => De(se(e, () => a))));
      return { ...c, relativeUrl: new URL(c.relativeUrl, s.httpBaseUrl).href };
    }),
    o = Ve(e, {
      label: `environment-data:assets:create-url`,
      execute: i,
      staleTimeMs: Na,
      idleTtlMs: Pa,
      refreshIntervalMs: Na,
      refreshTrigger: ({ input: e }) => (e.resource._tag === `media-file` ? t : void 0),
    }),
    s = x((e) => {
      let [t, n] = La(e);
      return S((e) => n.map((n) => e(o({ environmentId: t, input: { resource: n } })))).pipe(
        ve(Pa),
        C(`environment-data:assets:create-urls:${e}`),
      );
    });
  return { createUrl: o, createUrls: (e) => s(JSON.stringify([e.environmentId, e.resources])) };
}
function Ya(e, t) {
  return { _tag: `project-favicon`, cwd: e, ...(t ? { path: t } : {}) };
}
function Xa(e) {
  let t = re(Le([Oe, Ne, ot(Ne)])),
    n = e.projectClones,
    r = x((r) => {
      let [i, a, o] = t(JSON.parse(r)),
        s = e.createUrl({ environmentId: i, input: { resource: Ya(a, o) } }),
        c = n
          ? s.pipe(St(S((e) => e(n(i)).find((e) => e.destinationPath === a)?.phase ?? null)))
          : s,
        l = S((t) => {
          let n = t(c),
            r = t(e.preparedConnection(i)),
            a = Ha(n, nt(r) ? r.value.httpBaseUrl : null);
          return a._tag === `Success` ? a.url : qe(t.self());
        }).pipe(ve(Pa)),
        u = e.imageCache;
      if (!u) return l;
      let d = { environmentId: i, cwd: a, faviconPath: o },
        f = S((e) => {
          e(c);
          let t = e(l);
          return bt((e) => u.resolve(d, t, e));
        }).pipe(ve(Pa));
      return S((e) => {
        let t = e(f);
        return Ft(e(l)) ? null : v(t, () => u.peek(d));
      }).pipe(ve(Pa));
    });
  return (e) => r(Pt(e.environmentId, e.cwd, e.faviconPath));
}
function Za(e) {
  let t = dt();
  return {
    discovery: yt(e, {
      label: `environment-data:server:source-control-discovery`,
      tag: T.serverDiscoverSourceControl,
    }),
    appAccess: yt(e, {
      label: `environment-data:source-control:app-access`,
      tag: T.sourceControlAppAccess,
    }),
    checkAppAccess: w(e, {
      label: `environment-data:source-control:check-app-access`,
      tag: T.sourceControlAppAccess,
    }),
    checkStarred: w(e, {
      label: `environment-data:source-control:check-starred`,
      tag: T.sourceControlStarred,
    }),
    star: w(e, { label: `environment-data:source-control:star`, tag: T.sourceControlStar }),
    repository: yt(e, {
      label: `environment-data:source-control:repository`,
      tag: T.sourceControlLookupRepository,
    }),
    startProjectClone: w(e, {
      label: `environment-data:source-control:project-clone-start`,
      tag: T.projectCloneStart,
      scheduler: t,
      concurrency: { mode: `serial`, key: ({ environmentId: e }) => e },
    }),
    cancelProjectClone: w(e, {
      label: `environment-data:source-control:project-clone-cancel`,
      tag: T.projectCloneCancel,
      scheduler: t,
      concurrency: { mode: `serial`, key: ({ environmentId: e }) => e },
    }),
    retryProjectClone: w(e, {
      label: `environment-data:source-control:project-clone-retry`,
      tag: T.projectCloneRetry,
      scheduler: t,
      concurrency: { mode: `serial`, key: ({ environmentId: e }) => e },
    }),
    startSignIn: w(e, {
      label: `environment-data:source-control:sign-in-start`,
      tag: T.sourceControlSignInStart,
    }),
    waitForSignIn: w(e, {
      label: `environment-data:source-control:sign-in-wait`,
      tag: T.sourceControlSignInWait,
    }),
    cancelSignIn: w(e, {
      label: `environment-data:source-control:sign-in-cancel`,
      tag: T.sourceControlSignInCancel,
    }),
    projectClones: Ge(e, {
      label: `environment-data:source-control:project-clones`,
      tag: T.subscribeProjectClones,
    }),
    publishRepository: w(e, {
      label: `environment-data:source-control:publish-repository`,
      tag: T.sourceControlPublishRepository,
      scheduler: Xn,
      concurrency: Zn,
      onSettled: (e, t) => rr(t, { environmentId: e.environmentId, cwd: e.input.cwd }),
    }),
  };
}
var Qa = Za(It),
  $a = [],
  eo = S(null).pipe(C(`web-project-clone:empty`)),
  to = x((e) =>
    S((t) => {
      if (!t(Nn).has(e)) return $a;
      let n = t(Qa.projectClones({ environmentId: e, input: {} }));
      return v(n, () => $a);
    }).pipe(C(`web-project-clones:${e}`)),
  ),
  no = x((e) => {
    let t = Ze(e);
    return S((e) =>
      t === null ? null : (e(to(t.environmentId)).find((e) => e.projectId === t.projectId) ?? null),
    ).pipe(C(`web-project-clone:${e}`));
  });
function ro(e) {
  let t = (0, zt.c)(2),
    n;
  return (
    t[0] === e ? (n = t[1]) : ((n = e === null ? eo : no(Re(e))), (t[0] = e), (t[1] = n)), l(n)
  );
}
function io(e) {
  let t = (0, zt.c)(2),
    n;
  return (t[0] === e ? (n = t[1]) : ((n = to(e)), (t[0] = e), (t[1] = n)), l(n));
}
var ao = new Set();
function oo(e) {
  ao.add(Re(e));
}
function so(e) {
  return ao.has(Re(e));
}
var co = S((e) => {
    if (!Ie) return null;
    let t = e(k);
    if (t === null) return null;
    let n = e(Lt.preparedConnectionValueAtom(t)),
      r = e(Lt.initialConfigValueAtom(t));
    return n._tag === `None` || r === null
      ? null
      : { environmentId: t, httpBaseUrl: n.value.httpBaseUrl };
  }),
  lo = Ja(It, co),
  uo = Xa({
    imageCache: Mt,
    createUrl: lo.createUrl,
    preparedConnection: Lt.preparedConnectionValueAtom,
    projectClones: to,
  });
function fo(e) {
  _.refresh(
    lo.createUrl({ environmentId: e.environmentId, input: { resource: Ya(e.cwd, e.faviconPath) } }),
  );
}
var po = `--theme-background-image`,
  mo = null,
  ho = null,
  go = null;
function _o(t) {
  let n = e();
  (t === null ? n.style.removeProperty(po) : n.style.setProperty(po, `url("${t}")`),
    go !== null && URL.revokeObjectURL(go),
    (go = t));
}
async function vo(e, t, n) {
  let r = await Qe(
      _,
      lo.createUrl({
        environmentId: e,
        input: { resource: { _tag: `environment-theme-background`, themeId: t } },
      }),
      { label: `theme background`, reportFailure: !1, refresh: !0, signal: n },
    ),
    i = _.get(Lt.preparedConnectionValueAtom(e));
  if (r._tag !== `Success` || i._tag === `None`) return null;
  let a = Ra(i.value.httpBaseUrl, r.value.relativeUrl);
  if (a === null) return null;
  let o = await fetch(a, { signal: n });
  if (!o.ok) return null;
  let s = await o.blob();
  return s.type.startsWith(`image/`) ? URL.createObjectURL(s) : null;
}
function yo(e) {
  if (typeof document > `u`) return;
  let t = _.get(En),
    n = e === void 0 ? void 0 : _.get(qn)?.find((t) => t.id === e)?.background,
    r = t === null || e === void 0 || n === void 0 ? null : JSON.stringify([t, e, n]);
  if (
    r === mo ||
    ((mo = r), ho?.abort(), (ho = null), _o(null), t === null || e === void 0 || r === null)
  )
    return;
  let i = new AbortController();
  ho = i;
  let a = () => {
    i.signal.aborted || (mo = null);
  };
  vo(t, e, i.signal).then((e) => {
    i.signal.aborted
      ? e !== null && URL.revokeObjectURL(e)
      : ((ho = null), e === null ? a() : _o(e));
  }, a);
}
function bo() {
  return de(qn, () => yo(e().dataset.themeId));
}
var xo = /image-set\(|\bsrc\(/i,
  So = /url\((?![ \t\n\f\r]*["']?(?:data:|#))/i,
  Co =
    /url\((?![ \t\n\f\r]*["'])[^)]*|url\([ \t\n\f\r]*("[^"\n\r\f]*"|'[^'\n\r\f]*')|"[^"\n\r\f]*"|'[^'\n\r\f]*'/gi;
function wo(e) {
  let t = e.replace(Co, (e, t) =>
    t === void 0
      ? e.startsWith(`"`) || e.startsWith(`'`)
        ? ``
        : e
      : /^["'](?:data:|#)/i.test(t)
        ? ``
        : `url(`,
  );
  return xo.test(t) || So.test(t);
}
function To(e) {
  return e.includes(`\\`) || wo(e);
}
[
  `Themes restyle T3 Code on web and desktop. Mobile does not use them.`,
  ``,
  "Colors: `canvas` and `accent` (hex) derive a full palette. `colors` overrides single roles, and `variants.light` or `variants.dark` does that for the other appearance. Prefer colors over CSS.",
  `Roles: ${ar.join(`, `)}.`,
  ``,
  "CSS: `css` applies after the app's styles. Use `.dark` or `:root:not(.dark)` for one appearance.",
  `It cannot load files: no @import, no image-set(), and url() only with data: or #id.`,
  'For a background image, copy a JPEG, PNG, or WebP file of up to 16 MB to `<themesDir>/<themeId>.jpg` (or .png, .webp), beside the theme file. CSS shows it with `var(--theme-background-image)`, such as `[data-workspace-area="conversation"] { background: var(--theme-background-image) center / cover no-repeat; }`. Delete the file to remove it. Do not embed images in `css`: it holds 50,000 characters.',
  `The app's own rules can be more specific. If a rule has no effect, add !important.`,
  `It cannot reach the terminal text, the file tree, or diff internals. Use color roles for those.`,
  "Native scrollbars take `::-webkit-scrollbar` and `::-webkit-scrollbar-thumb`.",
  "Icons are `svg.lucide`. stroke-width, stroke-linecap, and stroke-linejoin restyle them.",
  ``,
  `Stable selectors (other class names change between releases, so do not use them):`,
  ...[
    { selector: `[data-slot="sidebar"]`, styles: `app sidebar` },
    { selector: `[data-slot="sidebar-inner"]`, styles: `sidebar surface` },
    { selector: `[data-thread-item]`, styles: `sidebar thread row` },
    {
      selector: `[data-slot="project-monogram"]`,
      styles: `project icon with letters; its svg holds the tile`,
    },
    { selector: `[data-chat-header]`, styles: `chat header` },
    { selector: `[data-workspace-area="conversation"]`, styles: `chat area, behind the messages` },
    { selector: `.messages-timeline-scroll`, styles: `chat scroller` },
    { selector: `[data-timeline-row-kind]`, styles: `chat row, such as ="message" or ="work"` },
    { selector: `[data-message-role="user"]`, styles: `user message row` },
    { selector: `[data-user-message-bubble]`, styles: `user message bubble` },
    { selector: `[data-message-role="assistant"]`, styles: `assistant message row` },
    { selector: `.chat-markdown`, styles: `assistant text` },
    { selector: `.chat-markdown-codeblock`, styles: `code block` },
    { selector: `[data-chat-composer-form]`, styles: `composer` },
    { selector: `[data-slot="composer-host"]`, styles: `composer card` },
    { selector: `.composer-tiptap`, styles: `composer text` },
    { selector: `[data-thread-details-card]`, styles: `thread details card` },
    { selector: `[data-thread-terminal-drawer]`, styles: `terminal drawer` },
    { selector: `[data-settings-page-scroll]`, styles: `settings page` },
    { selector: `[data-slot="button"]`, styles: `button` },
    { selector: `[data-slot="input"]`, styles: `text input` },
    { selector: `[data-slot="switch"]`, styles: `switch` },
    { selector: `[data-slot="select-trigger"]`, styles: `select` },
    { selector: `[data-slot="dialog-popup"]`, styles: `dialog` },
    { selector: `[data-slot="popover-popup"]`, styles: `popover` },
    { selector: `[data-slot="menu-popup"]`, styles: `menu` },
    { selector: `[data-slot="tooltip-popup"]`, styles: `tooltip` },
    { selector: `[data-slot="scroll-area-scrollbar"]`, styles: `overlay scrollbar` },
    { selector: `[data-slot="scroll-area-thumb"]`, styles: `overlay scrollbar thumb` },
  ].map((e) => `- ${e.selector}: ${e.styles}`),
  ``,
  `You cannot see the result. Make small changes, then ask the user how it looks.`,
  `To undo, set a built-in theme: t3-chat, grove, ocean, ember, or iris.`,
].join(`
`);
var Eo = null,
  Do = ``,
  Oo = (e) => `cssRules` in e && `deleteRule` in e && !(e instanceof CSSKeyframesRule);
function ko(e) {
  if (!(`style` in e) || !(e.style instanceof CSSStyleDeclaration)) return !1;
  for (let t = e.style.length - 1; t >= 0; t--) {
    let n = e.style.item(t);
    To(e.style.getPropertyValue(n)) && e.style.removeProperty(n);
  }
  return !0;
}
function Ao(e) {
  for (let t = e.cssRules.length - 1; t >= 0; t--) {
    let n = e.cssRules[t];
    if (!n) continue;
    let r = ko(n);
    if (n instanceof CSSKeyframesRule) for (let e of n.cssRules) ko(e);
    else
      Oo(n)
        ? Ao(n)
        : n instanceof CSSPropertyRule
          ? To(n.initialValue ?? ``) && e.deleteRule(t)
          : r ||
            n instanceof CSSLayerStatementRule ||
            n instanceof CSSNamespaceRule ||
            e.deleteRule(t);
  }
}
function jo(e) {
  if (typeof document > `u` || typeof CSSStyleSheet > `u`) return;
  let t = e ?? ``;
  t !== Do &&
    ((Do = t),
    Eo ||
      ((Eo = new CSSStyleSheet()),
      (document.adoptedStyleSheets = [...document.adoptedStyleSheets, Eo])),
    Eo.replaceSync(t),
    Ao(Eo));
}
var Mo = `t3-chat`,
  No = `grove`,
  Po = `ocean`,
  Fo = `ember`,
  Io = `iris`,
  Lo = `t3code:themes:v1`,
  Ro = `t3code:theme-follow-system`,
  zo = `t3code:theme-appearance-mode`,
  Bo = `t3code:theme-halves:v1`,
  Vo = `t3code:environment-themes:v1`,
  Ho = `t3-chat-dark`,
  Uo = Ne,
  Wo = new Set(ar),
  Go = new Set(),
  Ko = null,
  qo = new Set(),
  Jo = null;
function Yo() {
  return Jo;
}
function Xo() {
  return Jo === null && null;
}
function Zo(e) {
  return (qo.add(e), () => qo.delete(e));
}
function Qo(e) {
  if (Jo !== e) {
    Jo = e;
    for (let e of qo) e();
  }
}
function H(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
function $o(e) {
  return e === `light` || e === `dark`;
}
function es(e) {
  return typeof e == `string` && Ws(e) !== null;
}
function ts(e) {
  return typeof e == `string` && /^[a-z0-9](?:[a-z0-9-]{0,47})$/.test(e);
}
function ns(e) {
  return typeof e == `string` && e.trim().length > 0 && e.trim().length <= 48;
}
function rs(e) {
  return typeof e == `string` && e.length <= 5e4;
}
function is(e) {
  return H(e) &&
    typeof e.id == `string` &&
    /^[a-z0-9][a-z0-9.:-]{0,127}$/i.test(e.id) &&
    ns(e.label)
    ? { id: e.id, label: e.label.trim() }
    : void 0;
}
function as(e) {
  let t = {};
  for (let [n, r] of Object.entries(e)) {
    let e = Ws(r);
    Wo.has(n) && e && (t[n] = e);
  }
  return t;
}
function os(e, t) {
  return H(e) ? { ...hc(t), ...as(e) } : null;
}
function ss(e, t) {
  if (e === void 0) return;
  if (!H(e)) return null;
  let n = {};
  for (let [r, i] of Object.entries(e)) {
    if (!$o(r)) return null;
    if (r === t) continue;
    let e = os(i, r);
    if (!e) return null;
    n[r] = e;
  }
  return Object.keys(n).length > 0 ? n : void 0;
}
function cs(e) {
  if (!H(e) || !ts(e.id) || j.has(e.id) || !ns(e.label) || !$o(e.appearance)) return null;
  let t = os(e.colors, e.appearance);
  if (!t) return null;
  let n = ss(e.variants, e.appearance);
  if (e.variants !== void 0 && n === null) return null;
  let r = is(e.collection);
  return {
    id: e.id,
    label: e.label.trim(),
    appearance: e.appearance,
    colors: t,
    ...(n ? { variants: n } : {}),
    ...(r ? { collection: r } : {}),
    ...(e.managed === !0 ? { managed: !0 } : {}),
    ...(rs(e.css) && e.css.length > 0 ? { css: e.css } : {}),
  };
}
function ls(e) {
  let t = [];
  for (let n of e) {
    let e = cs(n);
    e && !t.some((t) => t.id === e.id) && t.push(e);
  }
  return t;
}
function us() {
  if (typeof window > `u`) return { status: `ready`, storedThemes: [], themes: [] };
  let e;
  try {
    e = window.localStorage.getItem(Lo);
  } catch (e) {
    return { status: `unavailable`, reason: `storage-unavailable`, cause: e };
  }
  if (!e) return { status: `ready`, storedThemes: [], themes: [] };
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return { status: `unavailable`, reason: `malformed` };
  }
  return Array.isArray(t)
    ? { status: `ready`, storedThemes: t, themes: ls(t) }
    : { status: `unavailable`, reason: `malformed` };
}
function ds() {
  return (Ko === null && (Ko = us()), Ko);
}
function fs() {
  for (let e of Go) e();
}
function ps() {
  ((Ko = null), fs());
}
var ms = [];
function hs() {
  let e = ds();
  return e.status === `ready` ? e.themes : ms;
}
function gs(e, t, n) {
  return {
    ...(t === e.appearance && e.canvas !== void 0 && e.accent !== void 0
      ? uc(t, e.canvas, e.accent)
      : hc(t)),
    ...as(n ?? {}),
  };
}
function _s(e) {
  let t = {};
  for (let [n, r] of Object.entries(e.variants ?? {})) n !== e.appearance && (t[n] = gs(e, n, r));
  return {
    id: e.id,
    label: e.name,
    appearance: e.appearance,
    colors: gs(e, e.appearance, e.colors),
    ...(Object.keys(t).length > 0 ? { variants: t } : {}),
    ...(e.canvas !== void 0 && e.accent !== void 0 && e.colors === void 0 && e.variants === void 0
      ? { managed: !0 }
      : {}),
    ...(e.css ? { css: e.css } : {}),
  };
}
function vs(e) {
  return e
    .filter((e) => {
      if (ws(e.id)) return !1;
      if (e.canvas !== void 0 && e.accent !== void 0) return !0;
      let t = e.appearance === `dark` ? `light` : `dark`;
      return [e.colors, e.variants?.[t]].some((e) => e !== void 0 && Object.keys(as(e)).length > 0);
    })
    .map(_s);
}
var ys = S((e) => {
  let t = e(qn),
    n = qe(e.self());
  return n !== null && b(n, t) ? n : t;
}).pipe(C(`web-published-environment-themes`));
function bs() {
  try {
    let e = JSON.parse(window.localStorage.getItem(`t3code:environment-themes:v1`) ?? `null`);
    return Array.isArray(e) ? ls(e) : [];
  } catch {
    return [];
  }
}
var xs = S((e) => {
  let t = e(ys),
    n = t === null ? bs() : vs(t),
    r = qe(e.self());
  return r !== null && b(r, n) ? r : n;
}).pipe(wt, C(`web-environment-theme-definitions`));
function Ss(e) {
  if (_.get(ys) !== null)
    try {
      window.localStorage.setItem(Vo, JSON.stringify(e));
    } catch {}
}
function Cs() {
  return _.get(xs);
}
function ws(e) {
  return j.has(e);
}
function Ts(e) {
  return Dc().themes.filter((t) => t.collection?.id === e);
}
function Es(e) {
  Go.add(e);
  let t = de(xs, () => e());
  if (typeof window > `u`)
    return () => {
      (Go.delete(e), t());
    };
  let n = (e) => {
    (e.key === `t3code:themes:v1` || e.key === null) && ps();
  };
  return (
    window.addEventListener(`storage`, n),
    () => {
      (Go.delete(e), t(), window.removeEventListener(`storage`, n));
    }
  );
}
var Ds = { [Ho]: Mo, "t3-grove": No, "t3-ocean": Po, "t3-ember": Fo, "t3-iris": Io };
function Os(e) {
  return Object.hasOwn(Ds, e) ? (Ds[e] ?? e) : e;
}
function ks(e) {
  return e === Ho ? e : Os(e);
}
function As(e) {
  return Os(e);
}
function js(e) {
  return e === Ho ? `dark` : null;
}
function Ms(e) {
  return e === `dark` ? (Is ??= qs({ ...sr, canvas: `#000000` })) : (Fs ??= qs(or));
}
var Ns = {
  light: { messageSurface: `#ebebed` },
  dark: { canvas: `#000000`, messageSurface: `#1e1e1e` },
};
function Ps(e) {
  return { ...Ms(e), ...Ns[e] };
}
var Fs,
  Is,
  Ls = { r: 255, g: 250, b: 255 },
  Rs = { r: 36, g: 21, b: 35 },
  zs = { r: 255, g: 255, b: 255 },
  Bs = { r: 0, g: 0, b: 0 },
  Vs = Dr(`oklch`);
function U(e) {
  if (typeof e != `string`) return null;
  let t = e.trim(),
    n = qr(t);
  if (!n) return null;
  let r = Vs(n),
    i = r.l ?? 0,
    a = r.c ?? 0,
    o = r.h ?? 0,
    s = /\/\s*none\s*\)$/i.test(t) ? 0 : (r.alpha ?? 1);
  return [i, a, o, s].every(Number.isFinite)
    ? {
        color: { L: Math.min(1, Math.max(0, i)), C: Math.max(0, a), h: o },
        alpha: Math.min(1, Math.max(0, s)),
      }
    : null;
}
function Hs(e, t) {
  return (Math.abs(e) < 10 ** -t / 2 ? 0 : e)
    .toFixed(t)
    .replace(/(?:\.0+|(?:(\.[0-9]*?)0+))$/, `$1`);
}
function Us(e, t = 1) {
  let n = e.C < 5e-7 ? 0 : ((e.h % 360) + 360) % 360,
    r = `${Hs(e.L, 6)} ${Hs(e.C, 6)} ${Hs(n, 3)}`;
  return t < 1 ? `oklch(${r} / ${Hs(t, 4)})` : `oklch(${r})`;
}
function Ws(e) {
  let t = U(e);
  return t ? Us(t.color, t.alpha) : null;
}
function Gs(e) {
  let t = U(e),
    n = t ? { rgb: J(t.color), alpha: t.alpha } : null;
  if (!n) return null;
  let r = Ks(n.rgb);
  return n.alpha >= 1
    ? r
    : `${r}${Math.round(n.alpha * 255)
        .toString(16)
        .padStart(2, `0`)}`;
}
function W(e, t) {
  let n = U(e);
  return n ? J(n.color) : t;
}
function Ks(e) {
  return `#${[e.r, e.g, e.b]
    .map((e) =>
      Math.round(Math.min(255, Math.max(0, e)))
        .toString(16)
        .padStart(2, `0`),
    )
    .join(``)}`;
}
function G(e) {
  return Us(Zs(e));
}
function qs(e) {
  return Object.fromEntries(
    ar.map((t) => {
      let n = Ws(e[t]);
      if (!n)
        throw Error(
          `The color for "${t}" must be a literal CSS color such as oklch(0.62 0.2 280).`,
        );
      return [t, n];
    }),
  );
}
function Js(e) {
  return {
    ...e,
    colors: qs(e.colors),
    ...(e.variants
      ? { variants: Object.fromEntries(Object.entries(e.variants).map(([e, t]) => [e, qs(t)])) }
      : {}),
  };
}
function K(e, t, n) {
  return { r: e.r + (t.r - e.r) * n, g: e.g + (t.g - e.g) * n, b: e.b + (t.b - e.b) * n };
}
function q(e) {
  let t = (e) => {
    let t = e / 255;
    return t <= 0.03928 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * t(e.r) + 0.7152 * t(e.g) + 0.0722 * t(e.b);
}
function Ys(e) {
  let t = e / 255;
  return t <= 0.04045 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4;
}
function Xs(e, t = !0) {
  let n = e <= 0.0031308 ? e * 12.92 : 1.055 * e ** (1 / 2.4) - 0.055,
    r = Math.min(1, Math.max(0, n)) * 255;
  return t ? Math.round(r) : r;
}
function Zs(e) {
  let t = Ys(e.r),
    n = Ys(e.g),
    r = Ys(e.b),
    i = Math.cbrt(0.4122214708 * t + 0.5363325363 * n + 0.0514459929 * r),
    a = Math.cbrt(0.2119034982 * t + 0.6806995451 * n + 0.1073969566 * r),
    o = Math.cbrt(0.0883024619 * t + 0.2817188376 * n + 0.6299787005 * r),
    s = 0.2104542553 * i + 0.793617785 * a - 0.0040720468 * o,
    c = 1.9779984951 * i - 2.428592205 * a + 0.4505937099 * o,
    l = 0.0259040371 * i + 0.7827717662 * a - 0.808675766 * o;
  return { L: s, C: Math.hypot(c, l), h: (Math.atan2(l, c) * 180) / Math.PI };
}
function Qs({ L: e, C: t, h: n }) {
  let r = (n * Math.PI) / 180,
    i = t * Math.cos(r),
    a = t * Math.sin(r),
    o = (e + 0.3963377774 * i + 0.2158037573 * a) ** 3,
    s = (e - 0.1055613458 * i - 0.0638541728 * a) ** 3,
    c = (e - 0.0894841775 * i - 1.291485548 * a) ** 3;
  return {
    r: 4.0767416621 * o - 3.3077115913 * s + 0.2309699292 * c,
    g: -1.2684380046 * o + 2.6097574011 * s - 0.3413193965 * c,
    b: -0.0041960863 * o - 0.7034186147 * s + 1.707614701 * c,
  };
}
function $s(e) {
  let t = (t) => {
    let n = Qs({ ...e, C: t });
    return [n.r, n.g, n.b].every((e) => e >= -1e-4 && e <= 1.0001);
  };
  if (t(e.C)) return e;
  let n = 0,
    r = e.C,
    i = 1e-6,
    a = Math.max(1, Math.ceil(Math.log2(Math.max(e.C, i)) - Math.log2(i)));
  for (let e = 0; e < a; e += 1) {
    let e = (n + r) / 2;
    t(e) ? (n = e) : (r = e);
  }
  return { ...e, C: n };
}
function J(e, t = !0) {
  let n = Qs($s(e));
  return { r: Xs(n.r, t), g: Xs(n.g, t), b: Xs(n.b, t) };
}
function ec(e) {
  return Us($s(e));
}
function Y(e, t, n, r) {
  let i = (e) => Math.min(...t.map((t) => X(J(e), t))),
    a = r === `lighter` ? e.L : 0,
    o = r === `lighter` ? 1 : e.L,
    s = { ...e };
  if (i(s) >= n) return s;
  for (let t = 0; t < 18; t += 1) {
    let t = (a + o) / 2;
    ((s = { ...e, L: t }),
      i(s) >= n ? (r === `lighter` ? (o = t) : (a = t)) : r === `lighter` ? (a = t) : (o = t));
  }
  return { ...e, L: r === `lighter` ? o : a };
}
function tc(e, t, n) {
  let r = U(e),
    i = U(t);
  if (!r || !i) return e;
  let a = J(i.color);
  if (X(J(r.color), a) >= n) return e;
  let o = q(a) < 0.179 ? `lighter` : `darker`;
  return Ks(J(Y(r.color, [a], n, o)));
}
function nc(e, t) {
  let n = U(t);
  if (!n) return null;
  let { C: r, h: i } = n.color;
  return `oklch(from var(${Ma(e)}) l ${Hs(r, 4)} ${Hs(i, 2)})`;
}
var rc = 5,
  ic = `--context-chip-message`,
  ac = `--context-chip-invalid`;
function oc(e) {
  let t = U(e.canvas),
    n = t ? J(t.color, !1) : zs,
    r = (e) => {
      let t = U(e);
      return t ? K(n, J(t.color, !1), t.alpha) : n;
    },
    i = (e) => q(e) < 0.179,
    a = i(r(e.messageSurface)) === i(n),
    o = [n, r(e.surface), r(e.surfaceRaised)];
  a && o.push(r(e.messageSurface));
  let s = (e) => Math.min(...o.map((t) => X(e, t))),
    c = s(Bs),
    l = s(zs),
    u = c >= l ? `darker` : `lighter`,
    d = Math.min(rc, Math.max(c, l)),
    f = [...Object.entries(ja).map(([e, t]) => [Ma(e), t]), [ac, e.errorForeground]],
    p = Object.fromEntries(
      f.flatMap(([e, t]) => {
        let n = U(t);
        return n ? [[e, Ks(J(Y(n.color, o, d, u)))]] : [];
      }),
    );
  return (a || (p[ic] = e.messageForeground), p);
}
function sc(e, t) {
  let n = oc(t);
  (e.style.removeProperty(ic), e.style.removeProperty(ac));
  for (let [t, r] of Object.entries(n)) e.style.setProperty(t, r);
}
var cc = {
  light: {
    error: `#fb2c36`,
    errorForeground: `#c10007`,
    warning: `#fe9a00`,
    warningForeground: `#bb4d00`,
  },
  dark: {
    error: `#fb414a`,
    errorForeground: `#ff6467`,
    warning: `#fe9a00`,
    warningForeground: `#ffb900`,
  },
};
function lc(e) {
  let t = q(e) < 0.179 ? `dark` : `light`,
    n = cc[t],
    r = t === `dark` ? 0.16 : 0.08,
    i = (t) => K(e, W(t, e), r),
    a = (n, r) => me(W(n, e), Zs, (e) => Y(e, [r], 4.6, t === `dark` ? `lighter` : `darker`), ec),
    o = i(n.error),
    s = i(n.warning);
  return {
    error: Ws(n.error),
    errorForeground: a(n.errorForeground, o),
    errorSurface: G(o),
    warning: Ws(n.warning),
    warningForeground: a(n.warningForeground, s),
    warningSurface: G(s),
  };
}
function uc(e, t, n) {
  let r = hc(e),
    i = W(t, e === `dark` ? { r: 24, g: 15, b: 27 } : { r: 250, g: 245, b: 250 }),
    a = W(n, { r: 168, g: 67, b: 112 }),
    o = Zs(i),
    s = Zs(a),
    c = q(i) < 0.179,
    l = s.C < 0.02 ? o.h : s.h,
    u = Math.min(0.045, Math.max(0.008, s.C * 0.22)),
    d = c ? 1 : -1,
    f = (e, t = u) => ({ L: Math.min(0.98, Math.max(0.05, o.L + d * e)), C: t, h: l }),
    p = (e) => ec(e),
    m = { L: c ? 0.95 : 0.2, C: Math.min(0.035, s.C * 0.25), h: l },
    h = J(Y(m, [i], 7, c ? `lighter` : `darker`)),
    g = mc(i, h),
    ee = {
      L: Math.min(0.85, Math.max(0.35, s.L + (c ? 0.06 : -0.02))),
      C: Math.max(s.C * 0.9, 0.06),
      h: (l + 50) % 360,
    },
    te = J(ee),
    ne = Z(te),
    re = Z(a),
    ie = f(0.045, u * 1.4),
    _ = J(ie),
    ae = f(0.015),
    oe = f(0.05),
    se = J(oe),
    ce = f(0.075),
    le = f(c ? 0.16 : 0.12, Math.min(0.07, s.C * 0.35)),
    ue = f(c ? 0.21 : 0.16, Math.min(0.08, s.C * 0.4)),
    de = f(c ? 0.1 : 0.06, Math.min(0.09, s.C * 0.5)),
    fe = J(de),
    v = f(c ? 0.06 : 0.04, Math.min(0.06, s.C * 0.35)),
    pe = J(v),
    me = f(c ? 0.13 : 0.08, Math.min(0.11, s.C * 0.55)),
    he = J(me),
    ge = f(c ? 0.16 : 0.1, Math.min(0.13, s.C * 0.6)),
    _e = J(ge),
    ve = f(0.035, u * 0.8),
    ye = f(c ? 0.14 : 0.09, Math.min(0.12, s.C * 0.55)),
    y = (e) => ec(Y(m, [e], 4.6, c ? `lighter` : `darker`)),
    be = G(dc(pe, h, 1, 4.6)),
    xe = G(dc(se, h, 1, 4.6)),
    Se = J(f(0.22, Math.min(0.12, s.C))),
    Ce = J(f(0.4, Math.min(0.18, s.C))),
    we = { ...ee, L: ee.L + (c ? 0.06 : -0.06) };
  return {
    ...r,
    ...lc(i),
    canvas: G(i),
    chrome: G(i),
    toolbar: G(i),
    toolbarForeground: G(h),
    toolbarBorder: p(f(c ? 0.14 : 0.1, Math.min(0.08, s.C * 0.4))),
    toolbarControl: p(f(c ? 0.09 : 0.05, u * 1.3)),
    toolbarControlForeground: G(h),
    toolbarControlHover: p(f(c ? 0.14 : 0.09, u * 1.6)),
    surface: p(ae),
    surfaceRaised: p(oe),
    surfaceOverlay: p(ce),
    text: G(h),
    textMuted: G(g),
    border: p(le),
    input: p(ue),
    focus: G(a),
    accent: G(a),
    accentForeground: G(re),
    secondary: p(de),
    secondaryForeground: y(fe),
    muted: p(v),
    mutedForeground: be,
    placeholder: xe,
    secondaryLabel: G(g),
    iconMuted: G(g),
    update: G(a),
    updateForeground: y(J(ye)),
    updateSurface: p(ye),
    accentSurface: p(me),
    accentSurfaceForeground: y(he),
    messageSurface: p(ge),
    messageForeground: y(_e),
    messageAction: G(te),
    messageActionForeground: G(ne),
    messageActionHover: p(we),
    codeBackground: p(ve),
    codeForeground: G(h),
    searchMatchBackground: G(Se),
    searchMatchForeground: G(Z(Se)),
    searchMatchActiveBackground: G(Ce),
    searchMatchActiveForeground: G(Z(Ce)),
    sidebar: p(ie),
    sidebarForeground: y(_),
    sidebarMutedForeground: G(mc(_, h)),
    sidebarControlSurface: p(f(c ? 0.1 : 0.07, u * 1.5)),
    sidebarRowHover: p(f(c ? 0.08 : 0.06, Math.min(0.08, s.C * 0.45))),
    sidebarRowActive: p(f(c ? 0.12 : 0.09, Math.min(0.1, s.C * 0.55))),
    sidebarRowSelected: p(f(c ? 0.14 : 0.1, Math.min(0.11, s.C * 0.6))),
    sidebarBorder: p(f(c ? 0.17 : 0.12, Math.min(0.08, s.C * 0.4))),
    terminalBackground: G(i),
    terminalForeground: G(h),
    terminalCursor: G(a),
    terminalSelection: p(f(c ? 0.18 : 0.12, Math.min(0.12, s.C * 0.55))),
    terminalScrollbar: p(f(c ? 0.22 : 0.16, u)),
    terminalScrollbarHover: p(f(c ? 0.3 : 0.22, u)),
  };
}
function X(e, t) {
  let n = q(e),
    r = q(t),
    i = Math.max(n, r),
    a = Math.min(n, r);
  return (i + 0.05) / (a + 0.05);
}
function Z(e) {
  let t = X(e, Ls),
    n = X(e, Rs);
  return Math.max(t, n) >= 4.5 ? (t >= n ? Ls : Rs) : X(e, zs) >= X(e, Bs) ? zs : Bs;
}
function dc(e, t, n, r) {
  let i = K(t, e, n);
  if (X(i, e) >= r) return i;
  let a = t,
    o = 0,
    s = n;
  for (let n = 0; n < 12; n += 1) {
    let n = (o + s) / 2,
      i = K(t, e, n);
    X(i, e) >= r ? ((a = i), (o = n)) : (s = n);
  }
  return a;
}
var fc = 4.705,
  pc = 5.082;
function mc(e, t) {
  return dc(e, t, 1, q(e) < 0.179 ? pc : fc);
}
function hc(e) {
  return e === `dark` ? cr.variants.dark : cr.colors;
}
function gc(e, t, n, r) {
  let i = U(r);
  if (!i) return { ...t, [n]: r };
  let a = Us(i.color, i.alpha),
    o = W(t.canvas, e === `dark` ? { r: 24, g: 15, b: 27 } : { r: 250, g: 245, b: 250 }),
    s = J(i.color),
    c = (e) => K(e, s, i.alpha),
    l = c(o),
    u = W(t.accent, { r: 168, g: 67, b: 112 }),
    d = q(o) < 0.179,
    f = q(l) < 0.179,
    p = (e) => G(e),
    m = (e) => p(Z(e)),
    h = (e) => ec(Y(i.color, [e], 4.6, q(e) < 0.179 ? `lighter` : `darker`)),
    g = () => {
      let e = K(o, l, d ? 0.16 : 0.08);
      return { foreground: h(e), surface: p(e) };
    };
  switch (n) {
    case `canvas`:
      return { ...t, canvas: a, chrome: a, toolbar: a };
    case `surface`:
    case `surfaceRaised`:
    case `surfaceOverlay`:
    case `input`:
    case `sidebarControlSurface`:
      return { ...t, [n]: a };
    case `text`:
      return { ...t, text: a, toolbarForeground: a, toolbarControlForeground: a };
    case `mutedForeground`:
      return {
        ...t,
        textMuted: a,
        mutedForeground: a,
        placeholder: a,
        secondaryLabel: a,
        iconMuted: a,
        sidebarMutedForeground: a,
      };
    case `border`:
      return { ...t, border: a, toolbarBorder: a, sidebarBorder: a };
    case `secondary`:
      return { ...t, secondary: a, secondaryForeground: m(l), muted: a, toolbarControl: a };
    case `accentSurface`:
      return { ...t, accentSurface: a, accentSurfaceForeground: m(l), toolbarControlHover: a };
    case `accent`: {
      let e = K(o, l, d ? 0.32 : 0.16);
      return {
        ...t,
        accent: a,
        accentForeground: m(l),
        focus: a,
        update: a,
        updateForeground: h(e),
        updateSurface: p(e),
        terminalCursor: a,
      };
    }
    case `messageAction`: {
      let e = Z(l),
        n = K(s, e === Ls || e === zs ? Bs : zs, 0.12);
      return {
        ...t,
        messageAction: a,
        messageActionForeground: p(e),
        messageActionHover: Us(Zs(n), i.alpha),
      };
    }
    case `messageSurface`:
      return { ...t, messageSurface: a, messageForeground: m(l) };
    case `searchMatchBackground`:
      return { ...t, searchMatchBackground: p(l), searchMatchForeground: m(l) };
    case `searchMatchActiveBackground`:
      return { ...t, searchMatchActiveBackground: p(l), searchMatchActiveForeground: m(l) };
    case `codeBackground`:
      return { ...t, codeBackground: a, codeForeground: m(l) };
    case `sidebar`:
      return { ...t, sidebar: a, sidebarForeground: m(l) };
    case `sidebarRowSelected`: {
      let e = W(t.sidebar, o),
        n = c(e);
      return {
        ...t,
        sidebarRowHover: p(K(e, n, 0.5)),
        sidebarRowActive: p(K(e, n, 0.8)),
        sidebarRowSelected: a,
      };
    }
    case `terminalBackground`: {
      let e = Z(l);
      return {
        ...t,
        terminalBackground: a,
        terminalForeground: p(e),
        terminalSelection: p(K(l, u, f ? 0.35 : 0.18)),
        terminalScrollbar: p(K(l, e, f ? 0.42 : 0.22)),
        terminalScrollbarHover: p(K(l, e, f ? 0.55 : 0.32)),
      };
    }
    case `error`: {
      let e = g();
      return { ...t, error: a, errorForeground: e.foreground, errorSurface: e.surface };
    }
    case `warning`: {
      let e = g();
      return { ...t, warning: a, warningForeground: e.foreground, warningSurface: e.surface };
    }
    default:
      return { ...t, [n]: a };
  }
}
var _c = pr;
function Q(e) {
  let t = As(e);
  return (
    _c.find((e) => e.id === t) ??
    hs().find((e) => e.id === t) ??
    Cs().find((e) => e.id === t) ??
    null
  );
}
function vc(e) {
  let t = As(e);
  return _c.find((e) => e.id === t)?.sidebarArtwork === !0;
}
function yc(e) {
  let t = bc(e);
  return t.length === 1 ? t[0] : null;
}
function $(e, t) {
  return t === e.appearance ? e.colors : (e.variants?.[t] ?? null);
}
function bc(e) {
  return [`light`, `dark`].filter((t) => $(e, t) !== null);
}
function xc(e) {
  return e === `system`
    ? null
    : e === `light` || e === `dark`
      ? e
      : js(e) || (Q(e)?.appearance ?? null);
}
function Sc(e) {
  let t = e.trim().toLowerCase(),
    n = t
      .replace(/[^a-z0-9]+/g, `-`)
      .replace(/^-+|-+$/g, ``)
      .slice(0, 48);
  if (n || !t) return n || `custom-theme`;
  let r = 2166136261;
  for (let e = 0; e < t.length; e += 1) ((r ^= t.charCodeAt(e)), (r = Math.imul(r, 16777619)));
  return `theme-${(r >>> 0).toString(36)}`;
}
var Cc = class extends Ct()(`ThemeLibraryStorageError`, {
  storageKey: Ne,
  operation: He([`read`, `write`]),
  reason: He([`malformed`, `storage-unavailable`]),
  cause: we(gt()),
}) {
  get message() {
    let e = this.operation === `read` ? `from` : `to`;
    return `Failed to ${this.operation} the theme library ${e} ${this.storageKey}.`;
  }
};
function wc(e, t) {
  if (typeof window < `u`) {
    try {
      (window.localStorage.setItem(Lo, JSON.stringify(e)),
        (Ko = { status: `ready`, storedThemes: e, themes: t }));
    } catch (e) {
      throw new Cc({ storageKey: Lo, operation: `write`, reason: `storage-unavailable`, cause: e });
    }
    fs();
  }
}
function Tc(e) {
  if (e.status === `unavailable`)
    throw new Cc({
      storageKey: Lo,
      operation: `read`,
      reason: e.reason,
      ...(`cause` in e ? { cause: e.cause } : {}),
    });
  return e;
}
function Ec() {
  return Tc(ds());
}
function Dc() {
  return Tc(us());
}
function Oc(e, t) {
  return H(e) && e.id === t;
}
function kc(e, t) {
  return H(e) && H(e.collection) && e.collection.id === t;
}
function Ac(e) {
  if (j.has(e.id)) throw Error(`The theme id "${e.id}" is reserved.`);
  let t = Ec();
  if (_c.some((t) => t.id === e.id) || t.storedThemes.some((t) => Oc(t, e.id)))
    throw Error(`A theme named "${e.label}" is already installed.`);
  let n = Js(e),
    r = [...t.themes, n];
  return (wc([...t.storedThemes, n], r), n);
}
function jc(e) {
  if (j.has(e.id)) throw Error(`The theme id "${e.id}" is reserved.`);
  let t = Ec(),
    n = t.themes,
    r = n.findIndex((t) => t.id === e.id);
  if (r === -1) throw Error(`The theme "${e.label}" is not installed.`);
  let i = Js(e),
    a = [...n];
  a[r] = i;
  let o = [],
    s = !1;
  for (let n of t.storedThemes) Oc(n, e.id) ? (s ||= (o.push(i), !0)) : o.push(n);
  return (wc(o, a), i);
}
function Mc(e, t, n) {
  if (t.length === 0) throw Error(`A theme collection cannot be empty.`);
  let r = t.map((e) => cs(e));
  if (
    r.some((t) => t === null || t.collection?.id !== e) ||
    new Set(r.map((e) => e?.id)).size !== r.length
  )
    throw Error(`That theme collection is invalid.`);
  let i = r,
    a = Dc(),
    o = a.themes.filter((t) => t.collection?.id === e);
  if (n?.expectedCollection && JSON.stringify(o) !== JSON.stringify(n.expectedCollection))
    throw Error(`Your installed themes changed while this package was downloading. Try again.`);
  let s = new Set(_c.map((e) => e.id));
  for (let t of a.storedThemes) !kc(t, e) && H(t) && typeof t.id == `string` && s.add(t.id);
  let c = i.find((e) => j.has(e.id) || s.has(e.id));
  if (c) throw Error(`A theme named "${c.label}" is already installed.`);
  let l = [],
    u = !1;
  for (let t of a.storedThemes) kc(t, e) ? (u ||= (l.push(...i), !0)) : l.push(t);
  return (u || l.push(...i), wc(l, ls(l)), i);
}
function Nc(e) {
  Pc([e]);
}
function Pc(e) {
  let t = new Set(e);
  if (t.size === 0) return;
  let n = Ec(),
    r = n.themes.filter((e) => !t.has(e.id));
  r.length !== n.themes.length &&
    wc(
      n.storedThemes.filter((e) => !H(e) || typeof e.id != `string` || !t.has(e.id)),
      r,
    );
}
function Fc(e) {
  if (!H(e)) throw Error(`Theme colors must be objects.`);
  let t = {};
  for (let [n, r] of Object.entries(e)) {
    if (!Wo.has(n)) throw Error(`"${n}" is not a supported theme color role.`);
    let e = Ws(r);
    if (!e)
      throw Error(`The color for "${n}" must be a literal CSS color such as oklch(0.62 0.2 280).`);
    t[n] = e;
  }
  if (Object.keys(t).length === 0) throw Error(`Add at least one color role to the theme file.`);
  return t;
}
function Ic(e) {
  if (!H(e)) throw Error(`Theme files must contain a JSON object.`);
  if (e.version !== 1) throw Error(`This theme file uses an unsupported version. Expected 1.`);
  let t = e.name,
    n = e.appearance,
    r = e.colors;
  if (!ns(t)) throw Error(`Theme files need a name (48 characters or fewer).`);
  if (!$o(n)) throw Error(`Theme files need an appearance of "light" or "dark".`);
  if (!H(r)) throw Error(`Theme files need a colors object.`);
  let i = e.id === void 0 ? Sc(t) : e.id;
  if (!ts(i)) throw Error(`Theme ids may only contain lowercase letters, numbers, and hyphens.`);
  if (j.has(i)) throw Error(`The theme id "${i}" is reserved.`);
  let a = Fc(r),
    o = is(e.collection);
  if (e.collection !== void 0 && !o) throw Error(`Theme collections need a valid id and label.`);
  if (e.css !== void 0 && !rs(e.css))
    throw Error(`Theme CSS must be text of ${p} characters or fewer.`);
  let s = hc(n),
    c = {};
  if (e.variants !== void 0) {
    if (!H(e.variants)) throw Error(`Theme variants must be an object.`);
    for (let [t, r] of Object.entries(e.variants)) {
      if (!$o(t)) throw Error(`Theme variants may only be named "light" or "dark".`);
      if (t === n) throw Error(`Theme variants must not repeat the base appearance "${n}".`);
      c[t] = { ...hc(t), ...Fc(r) };
    }
  }
  return {
    id: i,
    label: t.trim(),
    appearance: n,
    colors: { ...s, ...a },
    ...(Object.keys(c).length > 0 ? { variants: c } : {}),
    ...(o ? { collection: o } : {}),
    ...(e.managed === !0 ? { managed: !0 } : {}),
    ...(e.css ? { css: e.css } : {}),
  };
}
function Lc(e) {
  let t = Js(e),
    n = {
      version: 1,
      id: t.id,
      name: t.label,
      appearance: t.appearance,
      colors: t.colors,
      ...(t.variants ? { variants: t.variants } : {}),
      ...(t.collection ? { collection: t.collection } : {}),
      ...(t.managed ? { managed: !0 } : {}),
      ...(t.css ? { css: t.css } : {}),
    };
  return `${JSON.stringify(n, null, 2)}\n`;
}
var Rc = {
  canvas: `--app-theme-canvas`,
  chrome: `--app-theme-chrome`,
  toolbar: `--app-theme-toolbar`,
  toolbarForeground: `--app-theme-toolbar-foreground`,
  toolbarBorder: `--app-theme-toolbar-border`,
  toolbarControl: `--app-theme-toolbar-control`,
  toolbarControlForeground: `--app-theme-toolbar-control-foreground`,
  toolbarControlHover: `--app-theme-toolbar-control-hover`,
  surface: `--app-theme-surface`,
  surfaceRaised: `--app-theme-surface-raised`,
  surfaceOverlay: `--app-theme-surface-overlay`,
  text: `--app-theme-text`,
  textMuted: `--app-theme-text-muted`,
  border: `--app-theme-border`,
  input: `--app-theme-input`,
  focus: `--app-theme-focus`,
  accent: `--app-theme-accent`,
  accentForeground: `--app-theme-accent-foreground`,
  secondary: `--app-theme-secondary`,
  secondaryForeground: `--app-theme-secondary-foreground`,
  muted: `--app-theme-muted`,
  mutedForeground: `--app-theme-muted-foreground`,
  placeholder: `--app-theme-placeholder`,
  secondaryLabel: `--app-theme-secondary-label`,
  iconMuted: `--app-theme-icon-muted`,
  error: `--app-theme-error`,
  errorForeground: `--app-theme-error-foreground`,
  errorSurface: `--app-theme-error-surface`,
  warning: `--app-theme-warning`,
  warningForeground: `--app-theme-warning-foreground`,
  warningSurface: `--app-theme-warning-surface`,
  update: `--app-theme-update`,
  updateForeground: `--app-theme-update-foreground`,
  updateSurface: `--app-theme-update-surface`,
  accentSurface: `--app-theme-accent-surface`,
  accentSurfaceForeground: `--app-theme-accent-surface-foreground`,
  messageSurface: `--app-theme-message-surface`,
  messageForeground: `--app-theme-message-foreground`,
  messageAction: `--app-theme-message-action`,
  messageActionForeground: `--app-theme-message-action-foreground`,
  messageActionHover: `--app-theme-message-action-hover`,
  codeBackground: `--app-theme-code-background`,
  codeForeground: `--app-theme-code-foreground`,
  searchMatchBackground: `--app-theme-search-match-background`,
  searchMatchForeground: `--app-theme-search-match-foreground`,
  searchMatchActiveBackground: `--app-theme-search-match-active-background`,
  searchMatchActiveForeground: `--app-theme-search-match-active-foreground`,
  sidebar: `--app-theme-sidebar`,
  sidebarForeground: `--app-theme-sidebar-foreground`,
  sidebarMutedForeground: `--app-theme-sidebar-muted-foreground`,
  sidebarControlSurface: `--app-theme-sidebar-control-surface`,
  sidebarRowHover: `--app-theme-sidebar-row-hover`,
  sidebarRowActive: `--app-theme-sidebar-row-active`,
  sidebarRowSelected: `--app-theme-sidebar-row-selected`,
  sidebarBorder: `--app-theme-sidebar-border`,
  terminalBackground: `--app-theme-terminal-background`,
  terminalForeground: `--app-theme-terminal-foreground`,
  terminalCursor: `--app-theme-terminal-cursor`,
  terminalSelection: `--app-theme-terminal-selection-background`,
  terminalScrollbar: `--app-theme-terminal-scrollbar`,
  terminalScrollbarHover: `--app-theme-terminal-scrollbar-hover`,
};
function zc(e) {
  return Rc[e];
}
var Bc = `__preview`;
function Vc(n, r, i) {
  if (typeof document > `u`) return;
  let a = e();
  if (a?.style) {
    ((a.dataset.themeId = Bc), a.classList.toggle(t(`dark`), r === `dark`));
    for (let [e, t] of Object.entries(n)) es(t) && a.style.setProperty(Rc[e], t);
    (sc(a, n), jo(i), Qo(r));
  }
}
function Hc(t, n) {
  if (typeof document > `u`) return;
  let r = e();
  if (!r?.style) return;
  Qo(null);
  let i = Q(t);
  if ((jo(i?.css), yo(i?.id), i)) {
    r.dataset.themeId = i.id;
    let e = $(i, n ?? js(t) ?? i.appearance) ?? i.colors;
    for (let [t, n] of Object.entries(e)) r.style.setProperty(Rc[t], n);
    sc(r, e);
  } else {
    delete r.dataset.themeId;
    for (let e of Object.values(Rc)) r.style.removeProperty(e);
    sc(r, Ps(n ?? `light`));
  }
}
function Uc(e, t, n, r, i) {
  let a = t ? `dark` : `light`,
    o = r ?? ((n ?? e === `system`) ? `system` : null);
  if (o === `system`) {
    if (i?.[a]) return a;
    let t = Q(e);
    return t && $(t, a) === null ? t.appearance : a;
  }
  if (o === `light` || o === `dark`) {
    if (i?.[o]) return o;
    let t = Q(e);
    return t && $(t, o) === null ? t.appearance : o;
  }
  return xc(e) ?? `light`;
}
function Wc(e, t, n, r) {
  let i = n ?? ((t ?? e === `system`) ? `system` : null);
  if (i === `system`) {
    let t = Q(e),
      n = r?.light !== void 0 || (t !== null && $(t, `light`) !== null),
      i = r?.dark !== void 0 || (t !== null && $(t, `dark`) !== null);
    return t && (!n || !i) ? t.appearance : `system`;
  }
  if (i === `light` || i === `dark`) {
    if (r?.[i]) return i;
    let t = Q(e);
    return t && $(t, i) === null ? t.appearance : i;
  }
  return xc(e) ?? `system`;
}
function Gc(e) {
  return e === `light` || e === `dark` || e === `system` || Q(e) !== null;
}
function Kc(e) {
  if (!e) return null;
  try {
    let t = JSON.parse(e);
    if (!H(t)) return null;
    let n = {};
    for (let e of [`light`, `dark`]) {
      let r = t[e];
      if (typeof r != `string`) continue;
      let i = Q(r);
      i && $(i, e) !== null && (n[e] = i.id);
    }
    return n.light !== void 0 || n.dark !== void 0 ? n : null;
  } catch {
    return null;
  }
}
function qc(e, t, n) {
  return t?.[n] ?? e;
}
export {
  oo as $,
  Xt as $t,
  tc as A,
  zn as At,
  Es as B,
  xn as Bt,
  Ac as C,
  jn as Ct,
  es as D,
  Bn as Dt,
  ws as E,
  Wn as Et,
  Uc as F,
  wn as Ft,
  jc as G,
  gn as Gt,
  vc as H,
  _n as Ht,
  qc as I,
  k as It,
  lo as J,
  dn as Jt,
  gc as K,
  hn as Kt,
  Lc as L,
  Dn as Lt,
  Pc as M,
  A as Mt,
  Mc as N,
  Jn as Nt,
  Ic as O,
  Hn as Ot,
  Wc as P,
  Mn as Pt,
  so as Q,
  on as Qt,
  yc as R,
  En as Rt,
  Xo as S,
  Nn as St,
  Gc as T,
  Rn as Tt,
  Gs as U,
  rn as Ut,
  Zo as V,
  tn as Vt,
  Sc as W,
  vn as Wt,
  fo as X,
  fn as Xt,
  uo as Y,
  un as Yt,
  to as Z,
  cn as Zt,
  $ as _,
  er as _t,
  Bc as a,
  Ha as at,
  xc as b,
  Xn as bt,
  Hc as c,
  Ra as ct,
  uc as d,
  lr as dt,
  Jt as en,
  io as et,
  xs as f,
  fr as ft,
  zc as g,
  rr as gt,
  Ts as h,
  ar as ht,
  Bo as i,
  E as in,
  Ba as it,
  Nc as j,
  Yn as jt,
  Kc as k,
  Vn as kt,
  ks as l,
  pr as lt,
  Ms as m,
  cr as mt,
  zo as n,
  Yt as nn,
  Qa as nt,
  Uo as o,
  Va as ot,
  hs as p,
  ur as pt,
  bo as q,
  ln as qt,
  Ro as r,
  Zt as rn,
  za as rt,
  Vc as s,
  qa as st,
  Lo as t,
  D as tn,
  ro as tt,
  nc as u,
  dr as ut,
  Q as v,
  nr as vt,
  ps as w,
  Ln as wt,
  Yo as x,
  Pn as xt,
  bc as y,
  Zn as yt,
  Ss as z,
  sn as zt,
};
