import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { n as t, t as n } from "./jsx-runtime-BQExFN_X.js";
import {
  Hn as r,
  Jg as i,
  Jn as a,
  Pr as o,
  T_ as s,
  Wn as c,
  cr as l,
  lr as u,
  rd as ee,
  sr as d,
  ud as f,
} from "./utils-1Y4QGQo8.js";
import { tn as te, xt as p } from "./themePalette-9POlM2pJ.js";
import { a as m, c as ne, o as re, s as ie, t as ae } from "./select-DGxPfvFj.js";
import { i as h } from "./toast-C60W5nmw.js";
import { n as g } from "./useNavigate-2eWU8JWM.js";
import { F as _, I as v, p as y } from "./useSettings-DgNTOQW4.js";
import { t as b } from "./pullRequestDetail.logic-BDV4aaOb.js";
import { f as x } from "./settingsSearch-CmbQxk8c.js";
import { t as oe } from "./managedPolicy-CWKNzbRf.js";
import { A as se, _ as S } from "./settingsScope-BNIcqqSl.js";
import { gt as ce, ht as le, ma as ue } from "./workbench-B-DMPZT0.js";
import {
  _ as de,
  a as C,
  h as w,
  m as fe,
  n as pe,
  p as me,
  r as T,
  s as he,
  x as ge,
} from "./settingsLayout-B-B14cLJ.js";
import { n as _e } from "./ProviderModelPicker-DDiqey4B.js";
import { t as ve } from "./useScopedModelAvailability-DOntL4zz.js";
var ye = t();
function be(e) {
  let t = e.settings.defaultModelSelection;
  if (t === null) {
    let t = u(e.providers, e.settings, e.projectId);
    return { selection: t ? a(e.settings, e.providers, t) : null, providerNote: null };
  }
  let n = e.entries.find((e) => e.instanceId === t.instanceId),
    r = l(e.providers, t);
  return !n?.enabled || !n.isAvailable || r?.instanceId !== t.instanceId
    ? { selection: t, providerNote: E(n) }
    : { selection: a(e.settings, e.providers, r), providerNote: null };
}
function E(e) {
  return e
    ? e.enabled
      ? `${e.displayName} is unavailable.`
      : `${e.displayName} is turned off.`
    : `This provider is not available on this environment.`;
}
var D = e(n(), 1),
  O = [`recursive`, `top-level`, `none`];
function k(e) {
  return e !== null && O.includes(e);
}
function xe(e) {
  let t = (0, ye.c)(96),
    { category: n } = e,
    { scope: a, target: l, targets: u, connectedEnvironments: S } = ge(),
    E = fe(),
    O = y(),
    k = de(),
    xe = g(),
    { environments: Te } = v(),
    A = _(),
    j = l ? Te.find((e) => e.environmentId === l.environmentId) : void 0,
    Ee = (j?.serverConfig ? A.get(j.environmentId) : void 0) ?? p,
    M = d(Ee, E, l?.projectId ?? null),
    N = be({ entries: M, providers: Ee, settings: E, projectId: l?.projectId ?? null }),
    P = N.selection,
    De = c(E, Ee, P?.instanceId, P?.model),
    F = M.find((e) => e.instanceId === P?.instanceId),
    Oe;
  if (t[0] !== O || t[1] !== A || t[2] !== u) {
    let e;
    (t[4] === A
      ? (e = t[5])
      : ((e = (e) => ({
          projectId: e.projectId,
          settings: e.settings,
          providers: A.get(e.environmentId) ?? p,
        })),
        (t[4] = A),
        (t[5] = e)),
      (Oe = r(O, u.map(e))),
      (t[0] = O),
      (t[1] = A),
      (t[2] = u),
      (t[3] = Oe));
  } else Oe = t[3];
  let I = Oe,
    ke;
  t[6] === u ? (ke = t[7]) : ((ke = u.length > 0 && u.every(we)), (t[6] = u), (t[7] = ke));
  let L = ke,
    Ae;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ae = [`fallbackModelSelection`]), (t[8] = Ae))
    : (Ae = t[8]);
  let R = w(Ae),
    z = E.fallbackModelSelection ?? P,
    B = M.find((e) => e.instanceId === z?.instanceId),
    je = c(E, Ee, z?.instanceId, z?.model),
    Me;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Me = [`defaultRuntimeMode`]), (t[9] = Me))
    : (Me = t[9]);
  let V = w(Me),
    Ne = le[E.defaultRuntimeMode].icon,
    Pe;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Pe = [`defaultThreadEnvMode`]), (t[10] = Pe))
    : (Pe = t[10]);
  let Fe = w(Pe),
    Ie;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ie = [`defaultAutoPull`]), (t[11] = Ie))
    : (Ie = t[11]);
  let H = w(Ie),
    Le;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Le = [`removeAgentCreditsOnMerge`]), (t[12] = Le))
    : (Le = t[12]);
  let U = w(Le),
    Re;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Re = [`pullRequestMergeMethod`]), (t[13] = Re))
    : (Re = t[13]);
  let ze = w(Re),
    Be;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Be = [`defaultModelSelection`]), (t[14] = Be))
    : (Be = t[14]);
  let Ve = me(Be),
    W = a.kind === `project` || a.kind === `checkout`,
    He = S.length === 0,
    Ue;
  t[15] === l
    ? (Ue = t[16])
    : ((Ue = l ? te(l.settings, null, null, null).settings : null), (t[15] = l), (t[16] = Ue));
  let We = Ue,
    G = ve(E, M),
    Ge = P ? G(P.instanceId, P.model) : null,
    Ke;
  t[17] !== G || t[18] !== k
    ? ((Ke = (e) => {
        let t = e ? G(e.instanceId, e.model) : null;
        t
          ? h.add({ type: `error`, title: `Default model not saved`, description: t })
          : k({ defaultModelSelection: e });
      }),
      (t[17] = G),
      (t[18] = k),
      (t[19] = Ke))
    : (Ke = t[19]);
  let K = Ke,
    qe;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((qe = [`defaultModelSelection`]), (t[20] = qe))
    : (qe = t[20]);
  let Je = W
      ? `Model for new threads in this project.`
      : !He && Ve !== `project` && L
        ? `Default model for new threads, selected automatically. Projects can override it.`
        : `Default model for new threads. Projects can override it.`,
    Ye = I
      ? `${L ? `Automatic defaults differ.` : `Defaults differ.`} Select one environment or choose a shared model to edit effort.`
      : (N.providerNote ?? Ge),
    q;
  t[21] !== K || t[22] !== E.defaultModelSelection
    ? ((q =
        E.defaultModelSelection === null
          ? null
          : (0, D.jsx)(T, { label: `default model`, onClick: () => K(null) })),
      (t[21] = K),
      (t[22] = E.defaultModelSelection),
      (t[23] = q))
    : (q = t[23]);
  let J;
  t[24] !== F ||
  t[25] !== L ||
  t[26] !== Ge ||
  t[27] !== M ||
  t[28] !== I ||
  t[29] !== G ||
  t[30] !== De ||
  t[31] !== xe ||
  t[32] !== N ||
  t[33] !== j ||
  t[34] !== P ||
  t[35] !== K
    ? ((J = P
        ? (0, D.jsxs)(`div`, {
            className: `flex min-w-0 flex-wrap items-center justify-end gap-1.5`,
            children: [
              (0, D.jsx)(_e, {
                environmentId: j?.environmentId ?? null,
                activeInstanceId: P.instanceId,
                model: P.model,
                lockedProvider: null,
                instanceEntries: M,
                modelOptionsByInstance: De,
                triggerClassName: pe,
                ...(I ? { triggerLabel: L ? `Automatic (mixed)` : `Mixed` } : {}),
                getModelDisabledReason: G,
                onOpenProviderSetup: (e) => {
                  j &&
                    xe({
                      to: `/settings/providers`,
                      search: { environmentId: j.environmentId, instanceId: e },
                    });
                },
                onInstanceModelChange: (e, t) => K(f(I ? null : P, e, t)),
              }),
              !I && !N.providerNote && !Ge && F
                ? (0, D.jsx)(o, {
                    provider: F.driverKind,
                    models: F.models,
                    model: P.model,
                    modelOptions: P.options ?? [],
                    allowPromptInjectedEffort: !1,
                    triggerClassName: pe,
                    onModelOptionsChange: (e) => K(ee(P.instanceId, P.model, e)),
                  })
                : null,
            ],
          })
        : (0, D.jsx)(`span`, {
            className: `text-sm text-muted-foreground`,
            children: I ? `Mixed` : `No providers available`,
          })),
      (t[24] = F),
      (t[25] = L),
      (t[26] = Ge),
      (t[27] = M),
      (t[28] = I),
      (t[29] = G),
      (t[30] = De),
      (t[31] = xe),
      (t[32] = N),
      (t[33] = j),
      (t[34] = P),
      (t[35] = K),
      (t[36] = J))
    : (J = t[36]);
  let Xe;
  t[37] !== I || t[38] !== Je || t[39] !== Ye || t[40] !== q || t[41] !== J
    ? ((Xe = (0, D.jsx)(C, {
        serverScoped: !0,
        settingKeys: qe,
        mixed: I,
        id: `default-model`,
        title: `Model`,
        description: Je,
        status: Ye,
        resetAction: q,
        control: J,
      })),
      (t[37] = I),
      (t[38] = Je),
      (t[39] = Ye),
      (t[40] = q),
      (t[41] = J),
      (t[42] = Xe))
    : (Xe = t[42]);
  let Ze = Xe,
    Qe;
  t[43] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Qe = [`defaultThreadEnvMode`]), (t[43] = Qe))
    : (Qe = t[43]);
  let $e;
  t[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? (($e = x(`new-threads`)), (t[44] = $e))
    : ($e = t[44]);
  let et = W
      ? `Where new threads in this project start.`
      : `Where new threads start. Projects and their t3.json can override it.`,
    Y;
  t[45] !== W || t[46] !== E.defaultThreadEnvMode || t[47] !== k
    ? ((Y =
        !W && E.defaultThreadEnvMode !== null
          ? (0, D.jsx)(T, {
              label: `default workspace`,
              onClick: () => k({ defaultThreadEnvMode: null }),
            })
          : null),
      (t[45] = W),
      (t[46] = E.defaultThreadEnvMode),
      (t[47] = k),
      (t[48] = Y))
    : (Y = t[48]);
  let tt = Fe ? null : (We?.defaultThreadEnvMode ?? null),
    X;
  t[49] === k
    ? (X = t[50])
    : ((X = (e) => {
        (e === `local` || e === `worktree`) && k({ defaultThreadEnvMode: e });
      }),
      (t[49] = k),
      (t[50] = X));
  let Z;
  t[51] === He
    ? (Z = t[52])
    : ((Z = (0, D.jsx)(ie, {
        size: `sm`,
        "aria-label": `Default workspace`,
        children: (0, D.jsx)(ne, {
          children: (e) =>
            e === `local` || e === `worktree` ? se(e) : He ? `Unavailable` : `Mixed`,
        }),
      })),
      (t[51] = He),
      (t[52] = Z));
  let nt;
  t[53] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((nt = (0, D.jsx)(m, { value: `local`, children: se(`local`) })), (t[53] = nt))
    : (nt = t[53]);
  let rt;
  t[54] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((rt = (0, D.jsxs)(re, {
        align: `end`,
        alignItemWithTrigger: !1,
        children: [nt, (0, D.jsx)(m, { value: `worktree`, children: se(`worktree`) })],
      })),
      (t[54] = rt))
    : (rt = t[54]);
  let Q;
  t[55] !== tt || t[56] !== X || t[57] !== Z
    ? ((Q = (0, D.jsxs)(ae, { value: tt, onValueChange: X, children: [Z, rt] })),
      (t[55] = tt),
      (t[56] = X),
      (t[57] = Z),
      (t[58] = Q))
    : (Q = t[58]);
  let it;
  t[59] !== Fe || t[60] !== et || t[61] !== Y || t[62] !== Q
    ? ((it = (0, D.jsx)(C, {
        serverScoped: !0,
        settingKeys: Qe,
        mixed: Fe,
        id: $e.id,
        title: `Workspace`,
        description: et,
        resetAction: Y,
        control: Q,
      })),
      (t[59] = Fe),
      (t[60] = et),
      (t[61] = Y),
      (t[62] = Q),
      (t[63] = it))
    : (it = t[63]);
  let at = it,
    ot;
  t[64] !== M ||
  t[65] !== B ||
  t[66] !== je ||
  t[67] !== z ||
  t[68] !== W ||
  t[69] !== R ||
  t[70] !== G ||
  t[71] !== j?.environmentId ||
  t[72] !== E.fallbackModelSelection ||
  t[73] !== k
    ? ((ot = W
        ? null
        : (0, D.jsx)(C, {
            serverScoped: !0,
            settingKeys: [`fallbackModelSelection`],
            mixed: R,
            ...x(`fallback-model`),
            description: `Used for new threads when the default model's provider is out of usage.`,
            resetAction:
              R || E.fallbackModelSelection !== null
                ? (0, D.jsx)(T, {
                    label: `fallback model`,
                    onClick: () => k({ fallbackModelSelection: null }),
                  })
                : null,
            control: z
              ? (0, D.jsxs)(`div`, {
                  className: `flex min-w-0 flex-wrap items-center justify-end gap-1.5`,
                  children: [
                    (0, D.jsx)(_e, {
                      environmentId: j?.environmentId ?? null,
                      activeInstanceId: z.instanceId,
                      model: z.model,
                      lockedProvider: null,
                      instanceEntries: M,
                      modelOptionsByInstance: je,
                      triggerClassName: pe,
                      triggerAriaLabel: `Fallback model`,
                      ...(R
                        ? { triggerLabel: `Mixed` }
                        : E.fallbackModelSelection === null
                          ? { triggerLabel: `None` }
                          : {}),
                      getModelDisabledReason: G,
                      onInstanceModelChange: (e, t) => {
                        let n = G(e, t);
                        n
                          ? h.add({
                              type: `error`,
                              title: `Fallback model not saved`,
                              description: n,
                            })
                          : k({
                              fallbackModelSelection: f(R ? null : E.fallbackModelSelection, e, t),
                            });
                      },
                    }),
                    E.fallbackModelSelection !== null && B && !R
                      ? (0, D.jsx)(o, {
                          provider: B.driverKind,
                          models: B.models,
                          model: z.model,
                          modelOptions: z.options ?? [],
                          allowPromptInjectedEffort: !1,
                          triggerClassName: pe,
                          onModelOptionsChange: (e) =>
                            k({ fallbackModelSelection: ee(z.instanceId, z.model, e) }),
                        })
                      : null,
                  ],
                })
              : (0, D.jsx)(`span`, {
                  className: `text-sm text-muted-foreground`,
                  children: `No providers available`,
                }),
          })),
      (t[64] = M),
      (t[65] = B),
      (t[66] = je),
      (t[67] = z),
      (t[68] = W),
      (t[69] = R),
      (t[70] = G),
      (t[71] = j?.environmentId),
      (t[72] = E.fallbackModelSelection),
      (t[73] = k),
      (t[74] = ot))
    : (ot = t[74]);
  let st = ot,
    ct = n === `source-control` ? `source-control-defaults` : `project-defaults`,
    lt = n === `source-control` ? `Repositories` : `New threads`,
    $;
  t[75] !== Ne ||
  t[76] !== n ||
  t[77] !== S ||
  t[78] !== st ||
  t[79] !== W ||
  t[80] !== U ||
  t[81] !== H ||
  t[82] !== ze ||
  t[83] !== V ||
  t[84] !== Ze ||
  t[85] !== E.defaultAutoPull ||
  t[86] !== E.defaultRuntimeMode ||
  t[87] !== E.pullRequestMergeMethod ||
  t[88] !== E.removeAgentCreditsOnMerge ||
  t[89] !== k ||
  t[90] !== at
    ? (($ =
        n === `project`
          ? (0, D.jsxs)(D.Fragment, { children: [Ze, st, at] })
          : n === `general`
            ? (0, D.jsxs)(D.Fragment, {
                children: [
                  Ze,
                  st,
                  (0, D.jsx)(C, {
                    serverScoped: !0,
                    settingKeys: [`defaultRuntimeMode`],
                    mixed: V,
                    ...x(`default-permissions`),
                    description: W
                      ? `Permissions for new threads in this project.`
                      : `Default permissions for new threads. Projects can override them.`,
                    resetAction:
                      E.defaultRuntimeMode === s.defaultRuntimeMode
                        ? null
                        : (0, D.jsx)(T, {
                            label: `default permissions`,
                            onClick: () => k({ defaultRuntimeMode: s.defaultRuntimeMode }),
                          }),
                    control: (0, D.jsxs)(ae, {
                      value: V ? null : E.defaultRuntimeMode,
                      onValueChange: (e) => {
                        e && k({ defaultRuntimeMode: e });
                      },
                      children: [
                        (0, D.jsxs)(ie, {
                          size: `sm`,
                          "aria-label": `Default permissions`,
                          children: [
                            !V &&
                              (0, D.jsx)(Ne, {
                                className: `size-3.5 shrink-0 text-muted-foreground`,
                              }),
                            (0, D.jsx)(ne, {
                              children: V ? `Mixed` : le[E.defaultRuntimeMode].label,
                            }),
                          ],
                        }),
                        (0, D.jsx)(re, {
                          align: `end`,
                          alignItemWithTrigger: !1,
                          children: ce.map((e) => {
                            let t = le[e],
                              n = t.icon,
                              r = oe(S.map(Ce), (t) => i(t, e));
                            return (0, D.jsx)(
                              m,
                              {
                                value: e,
                                disabled: r !== void 0,
                                className: `min-w-64`,
                                children: (0, D.jsxs)(`div`, {
                                  className: `grid gap-0.5`,
                                  children: [
                                    (0, D.jsxs)(`span`, {
                                      className: `inline-flex items-center gap-1.5 font-medium`,
                                      children: [
                                        (0, D.jsx)(n, {
                                          className: `size-3.5 shrink-0 text-muted-foreground`,
                                        }),
                                        t.label,
                                      ],
                                    }),
                                    (0, D.jsx)(`span`, {
                                      className: `text-xs leading-4 text-muted-foreground`,
                                      children: r ?? t.description,
                                    }),
                                  ],
                                }),
                              },
                              e,
                            );
                          }),
                        }),
                      ],
                    }),
                  }),
                  at,
                ],
              })
            : (0, D.jsxs)(D.Fragment, {
                children: [
                  (0, D.jsx)(C, {
                    serverScoped: !0,
                    settingKeys: [`defaultAutoPull`],
                    mixed: H,
                    id: `automatic-pull`,
                    title: `Automatically pull`,
                    description: W
                      ? `Keeps this project's default branch current when the checkout has no local changes or commits.`
                      : `Keeps the default branch current when the checkout has no local changes or commits. Projects can override it.`,
                    resetAction: E.defaultAutoPull
                      ? (0, D.jsx)(T, {
                          label: `default automatic pull`,
                          tooltip: `Reset automatic pull to off`,
                          onClick: () => k({ defaultAutoPull: !1 }),
                        })
                      : null,
                    control: (0, D.jsx)(ue, {
                      "aria-label": `Default automatic pull`,
                      mixed: H,
                      checked: !H && E.defaultAutoPull,
                      onCheckedChange: (e) => k({ defaultAutoPull: e }),
                    }),
                  }),
                  (0, D.jsx)(C, {
                    serverScoped: !0,
                    settingKeys: [`removeAgentCreditsOnMerge`],
                    mixed: U,
                    ...x(`remove-agent-credits-on-merge`),
                    description: `Remove recognized agent credit lines from merge and squash messages on hosts that support it, keeping human co-authors. Includes auto-merge. Excludes merge queues, stack merges, and existing commits.`,
                    resetAction: E.removeAgentCreditsOnMerge
                      ? (0, D.jsx)(T, {
                          label: `agent credit removal`,
                          tooltip: `Keep agent credits`,
                          onClick: () => k({ removeAgentCreditsOnMerge: !1 }),
                        })
                      : null,
                    control: (0, D.jsx)(ue, {
                      "aria-label": `Remove agent credits when merging`,
                      mixed: U,
                      checked: !U && E.removeAgentCreditsOnMerge,
                      onCheckedChange: (e) => k({ removeAgentCreditsOnMerge: e }),
                    }),
                  }),
                  (0, D.jsx)(C, {
                    serverScoped: !0,
                    settingKeys: [`pullRequestMergeMethod`],
                    mixed: ze,
                    ...x(`pull-request-merge-method`),
                    description: W
                      ? `Pull requests in this project start with this method.`
                      : `Pull requests start with this method. Last selected reuses whatever you chose most recently on this device.`,
                    resetAction:
                      E.pullRequestMergeMethod === null
                        ? null
                        : (0, D.jsx)(T, {
                            label: `default merge method`,
                            tooltip: `Reset to last selected`,
                            onClick: () => k({ pullRequestMergeMethod: null }),
                          }),
                    control: (0, D.jsxs)(ae, {
                      value: ze ? null : (E.pullRequestMergeMethod ?? `last`),
                      onValueChange: (e) => {
                        e === `last`
                          ? k({ pullRequestMergeMethod: null })
                          : (e === `merge` || e === `squash` || e === `rebase`) &&
                            k({ pullRequestMergeMethod: e });
                      },
                      children: [
                        (0, D.jsx)(ie, {
                          size: `sm`,
                          "aria-label": `Default pull request merge method`,
                          children: (0, D.jsx)(ne, { children: Se }),
                        }),
                        (0, D.jsxs)(re, {
                          align: `end`,
                          alignItemWithTrigger: !1,
                          children: [
                            (0, D.jsx)(m, { value: `last`, children: `Last selected` }),
                            (0, D.jsx)(m, { value: `merge`, children: b.merge }),
                            (0, D.jsx)(m, { value: `squash`, children: b.squash }),
                            (0, D.jsx)(m, { value: `rebase`, children: b.rebase }),
                          ],
                        }),
                      ],
                    }),
                  }),
                ],
              })),
      (t[75] = Ne),
      (t[76] = n),
      (t[77] = S),
      (t[78] = st),
      (t[79] = W),
      (t[80] = U),
      (t[81] = H),
      (t[82] = ze),
      (t[83] = V),
      (t[84] = Ze),
      (t[85] = E.defaultAutoPull),
      (t[86] = E.defaultRuntimeMode),
      (t[87] = E.pullRequestMergeMethod),
      (t[88] = E.removeAgentCreditsOnMerge),
      (t[89] = k),
      (t[90] = at),
      (t[91] = $))
    : ($ = t[91]);
  let ut;
  return (
    t[92] !== ct || t[93] !== lt || t[94] !== $
      ? ((ut = (0, D.jsx)(he, { id: ct, title: lt, children: $ })),
        (t[92] = ct),
        (t[93] = lt),
        (t[94] = $),
        (t[95] = ut))
      : (ut = t[95]),
    ut
  );
}
function Se(e) {
  return e === `merge` || e === `squash` || e === `rebase`
    ? b[e]
    : e === `last`
      ? `Last selected`
      : `Mixed`;
}
function Ce(e) {
  return e.serverConfig?.managedPolicy;
}
function we(e) {
  return e.settings.defaultModelSelection === null;
}
function Te() {
  let e = (0, ye.c)(23),
    { scope: t, target: n, connectedEnvironments: r } = ge(),
    i = fe(),
    a = de(),
    o;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = [`worktreeSubmodules`]), (e[0] = o))
    : (o = e[0]);
  let s = w(o),
    c = t.kind === `project` || t.kind === `checkout`,
    l = r.length === 0,
    u;
  e[1] === n
    ? (u = e[2])
    : ((u = n ? te(n.settings, null, null, null).settings : null), (e[1] = n), (e[2] = u));
  let ee = u,
    d;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = [`worktreeSubmodules`]), (e[3] = d))
    : (d = e[3]);
  let f;
  e[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = x(`worktree-submodules`)), (e[4] = f))
    : (f = e[4]);
  let p = c
      ? `How new worktrees in this project populate git submodules.`
      : `How new worktrees populate git submodules. Projects and their t3.json can override it.`,
    m;
  e[5] !== c || e[6] !== i || e[7] !== a
    ? ((m =
        !c && i.worktreeSubmodules !== null
          ? (0, D.jsx)(T, {
              label: `worktree submodules`,
              onClick: () => a({ worktreeSubmodules: null }),
            })
          : null),
      (e[5] = c),
      (e[6] = i),
      (e[7] = a),
      (e[8] = m))
    : (m = e[8]);
  let h = s ? null : (ee?.worktreeSubmodules ?? null),
    g;
  e[9] === a
    ? (g = e[10])
    : ((g = (e) => {
        k(e) && a({ worktreeSubmodules: e });
      }),
      (e[9] = a),
      (e[10] = g));
  let _;
  e[11] === l
    ? (_ = e[12])
    : ((_ = (0, D.jsx)(ie, {
        size: `sm`,
        "aria-label": `Worktree submodules`,
        children: (0, D.jsx)(ne, { children: (e) => (k(e) ? S[e] : l ? `Unavailable` : `Mixed`) }),
      })),
      (e[11] = l),
      (e[12] = _));
  let v;
  e[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, D.jsx)(re, { align: `end`, alignItemWithTrigger: !1, children: O.map(A) })),
      (e[13] = v))
    : (v = e[13]);
  let y;
  e[14] !== h || e[15] !== g || e[16] !== _
    ? ((y = (0, D.jsxs)(ae, { value: h, onValueChange: g, children: [_, v] })),
      (e[14] = h),
      (e[15] = g),
      (e[16] = _),
      (e[17] = y))
    : (y = e[17]);
  let b;
  return (
    e[18] !== s || e[19] !== y || e[20] !== p || e[21] !== m
      ? ((b = (0, D.jsx)(C, {
          serverScoped: !0,
          settingKeys: d,
          mixed: s,
          ...f,
          description: p,
          resetAction: m,
          control: y,
        })),
        (e[18] = s),
        (e[19] = y),
        (e[20] = p),
        (e[21] = m),
        (e[22] = b))
      : (b = e[22]),
    b
  );
}
function A(e) {
  return (0, D.jsx)(m, { value: e, children: S[e] }, e);
}
export { Te as n, xe as t };
