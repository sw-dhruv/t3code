import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { a as i } from "./search-CTfj9FjD.js";
import { t as a } from "./ellipsis-vertical-BPWSBeQI.js";
import { t as o } from "./plus-J29_EOwO.js";
import { t as s } from "./server-CZltK8Be.js";
import { t as c } from "./trash-2-CZPBkVZ1.js";
import {
  $r as l,
  AD as u,
  Bu as d,
  D_ as f,
  Di as p,
  Ei as m,
  Fh as h,
  Gn as g,
  Hh as _,
  Iv as v,
  LD as y,
  L_ as b,
  Or as x,
  Q_ as S,
  TD as C,
  Tf as w,
  Tr as T,
  Ui as E,
  Vg as D,
  Xr as O,
  Yr as k,
  Z_ as A,
  Zb as j,
  _S as M,
  _f as N,
  bD as P,
  dl as F,
  fp as I,
  gS as L,
  gi as R,
  iO as ee,
  jC as z,
  jv as B,
  ki as te,
  li as V,
  nO as H,
  nx as ne,
  p_ as U,
  pi as W,
  qn as G,
  t as K,
  ud as q,
  wf as re,
  yS as ie,
} from "./utils-1Y4QGQo8.js";
import { Mt as J, jt as ae, xt as Y } from "./themePalette-9POlM2pJ.js";
import { Vt as X, l as Z } from "./runtime-Ds8xo4oH.js";
import { t as oe } from "./refresh-icon-tnaLTp9Y.js";
import "./useTheme-DPAij3VL.js";
import { w as se } from "./entities-rSoMGcP1.js";
import { i as ce, v as le } from "./toast-C60W5nmw.js";
import { o as ue, r as de, s as fe } from "./session-Ccn5ptHQ.js";
import { n as pe } from "./query-DMRAeGKJ.js";
import { t as me } from "./use-atom-command-BASHMMfv.js";
import { t as he } from "./useStableCallback-B86gD7bj.js";
import { t as ge } from "./toastHelpers-CSQRKo4F.js";
import {
  C as _e,
  I as ve,
  R as ye,
  T as be,
  b as xe,
  v as Se,
  w as Ce,
} from "./useSettings-DgNTOQW4.js";
import {
  c as we,
  d as Te,
  l as Ee,
  n as De,
  o as Oe,
  s as ke,
  u as Ae,
} from "./dialog-UTxTeI0_.js";
import { t as je } from "./scroll-area-CyLmt-YO.js";
import { a as Me, i as Ne, n as Pe, r as Fe, t as Ie } from "./wizard-BmHHpnWy.js";
import { a as Le, i as Re, n as ze, o as Be, r as Ve, t as He } from "./empty-BCUCp1Xb.js";
import { t as Ue } from "./useRelativeTimeState-D2m2IvPT.js";
import { f as We } from "./settingsSearch-CmbQxk8c.js";
import { d as Ge, f as Ke, l as qe, r as Je, u as Ye } from "./SettingsPanels-DenetK6r.js";
import { n as Xe } from "./EnvironmentMachineIcon-DRzFR4ls.js";
import { i as Ze } from "./managedPolicy-CWKNzbRf.js";
import {
  a as Qe,
  i as $e,
  n as et,
  o as tt,
  r as nt,
  t as rt,
} from "./ProviderSettingsPanel.logic-DcH5lVx7.js";
import { n as it, r as at, t as ot } from "./ConnectionStatusDot-B6gBTyAI.js";
import {
  Mn as st,
  On as ct,
  _n as lt,
  fn as ut,
  ga as dt,
  gn as ft,
  ha as pt,
  hn as mt,
  jn as ht,
  ma as gt,
  mn as _t,
  n as vt,
  pn as yt,
  qi as bt,
  vn as xt,
  wr as St,
} from "./workbench-B-DMPZT0.js";
import {
  C as Ct,
  a as wt,
  d as Tt,
  i as Et,
  n as Dt,
  r as Ot,
  s as kt,
  t as At,
  x as jt,
} from "./settingsLayout-B-B14cLJ.js";
import { n as Mt } from "./ProviderModelPicker-DDiqey4B.js";
import {
  a as Nt,
  c as Pt,
  i as Ft,
  l as It,
  n as Lt,
  o as Rt,
  r as zt,
  s as Bt,
  t as Vt,
  u as Ht,
} from "./textGenerators-DXXzQeQR.js";
import { r as Ut, t as Wt } from "./SecretSourceInput-CwuWKy6g.js";
import { t as Gt } from "./ExpandableText-D1AezYud.js";
import {
  a as Kt,
  i as qt,
  n as Jt,
  r as Yt,
  t as Xt,
  u as Zt,
} from "./AddProviderInstanceDialog-DneqElto.js";
var Qt = n(),
  Q = e(t(), 1),
  $ = e(r(), 1),
  $t = z(b);
function en(e) {
  let t = (0, Qt.c)(53),
    { environmentId: n, environmentLabel: r, providers: i, readOnly: s } = e,
    c = Se(n),
    l = be(n),
    [u, d] = (0, Q.useState)(null),
    [f, p] = (0, Q.useState)(null),
    [h, g] = (0, Q.useState)(null),
    _,
    v,
    y,
    b,
    x,
    S;
  if (t[0] !== s || t[1] !== f || t[2] !== c.textGenerators || t[3] !== l) {
    let e = Object.entries(c.textGenerators);
    ((v = f === null ? void 0 : c.textGenerators[f]),
      (_ = kt),
      t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((y = We(`text-generators`)), (t[10] = y))
        : (y = t[10]),
      t[11] === s
        ? (b = t[12])
        : ((b = s
            ? null
            : (0, $.jsxs)(E, {
                size: `xs`,
                variant: `outline`,
                onClick: () => d(`new`),
                children: [
                  (0, $.jsx)(o, { className: `size-3`, "aria-hidden": !0 }),
                  `Add generator`,
                ],
              })),
          (t[11] = s),
          (t[12] = b)),
      (x =
        e.length === 0
          ? (0, $.jsx)(wt, {
              title: `No text generators yet`,
              description: `Add a model API to write thread titles, commit messages, and other short text without starting a coding agent.`,
            })
          : null),
      (S = e.map((e) => {
        let [t, n] = e,
          r = Pt(n);
        return (0, $.jsx)(
          wt,
          {
            title: (0, $.jsxs)(`span`, {
              className: `inline-flex items-center gap-2.5`,
              children: [
                (0, $.jsx)(bt, { driverKind: Bt(n), displayName: r, badgeContent: `none` }),
                r,
              ],
            }),
            description: (0, $.jsxs)(`span`, {
              className: `block truncate ps-7.5`,
              children: [n.enabled ? `` : `Off · `, n.baseUrl.replace(/^https?:\/\//, ``)],
            }),
            control: s
              ? null
              : (0, $.jsxs)(`div`, {
                  className: `flex items-center gap-2`,
                  children: [
                    (0, $.jsxs)(V, {
                      children: [
                        (0, $.jsx)(m, {
                          render: (0, $.jsx)(E, {
                            size: `icon-sm`,
                            variant: `ghost-muted`,
                            "aria-label": `More actions for ${r}`,
                          }),
                          children: (0, $.jsx)(a, {}),
                        }),
                        (0, $.jsxs)(R, {
                          align: `end`,
                          children: [
                            (0, $.jsx)(W, {
                              onClick: () => d({ id: t, config: n }),
                              children: `Edit`,
                            }),
                            (0, $.jsx)(W, {
                              disabled: !n.enabled,
                              onClick: () => g({ id: t, config: n }),
                              children: `Show models`,
                            }),
                            (0, $.jsx)(W, {
                              variant: `destructive`,
                              onClick: () => p(t),
                              children: `Remove`,
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, $.jsx)(gt, {
                      checked: n.enabled,
                      onCheckedChange: (e) => l({ textGenerators: { [t]: { ...n, enabled: e } } }),
                      "aria-label": `Enable ${r}`,
                    }),
                  ],
                }),
          },
          t,
        );
      })),
      (t[0] = s),
      (t[1] = f),
      (t[2] = c.textGenerators),
      (t[3] = l),
      (t[4] = _),
      (t[5] = v),
      (t[6] = y),
      (t[7] = b),
      (t[8] = x),
      (t[9] = S));
  } else ((_ = t[4]), (v = t[5]), (y = t[6]), (b = t[7]), (x = t[8]), (S = t[9]));
  let C;
  t[13] !== _ || t[14] !== y || t[15] !== b || t[16] !== x || t[17] !== S
    ? ((C = (0, $.jsxs)(_, { ...y, headerAction: b, children: [x, S] })),
      (t[13] = _),
      (t[14] = y),
      (t[15] = b),
      (t[16] = x),
      (t[17] = S),
      (t[18] = C))
    : (C = t[18]);
  let w;
  t[19] !== u || t[20] !== n || t[21] !== i || t[22] !== c || t[23] !== l
    ? ((w =
        u === null
          ? null
          : (0, $.jsx)(rn, {
              environmentId: n,
              editing: u,
              providers: i,
              onClose: () => d(null),
              onSave: (e, t) => l({ textGenerators: { [e]: t } }, { onSaved: () => Nt(n, e) }),
              newId: (e) => zt(e.id, c, i),
            })),
      (t[19] = u),
      (t[20] = n),
      (t[21] = i),
      (t[22] = c),
      (t[23] = l),
      (t[24] = w))
    : (w = t[24]);
  let T;
  t[25] !== n || t[26] !== h
    ? ((T =
        h === null ? null : (0, $.jsx)(cn, { environmentId: n, saved: h, onClose: () => g(null) })),
      (t[25] = n),
      (t[26] = h),
      (t[27] = T))
    : (T = t[27]);
  let D = v !== void 0,
    O;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (e) => {
        e || p(null);
      }),
      (t[28] = O))
    : (O = t[28]);
  let k;
  t[29] === v ? (k = t[30]) : ((k = v ? Pt(v) : ``), (t[29] = v), (t[30] = k));
  let A;
  t[31] === k
    ? (A = t[32])
    : ((A = (0, $.jsxs)(xt, { children: [`Remove `, k, `?`] })), (t[31] = k), (t[32] = A));
  let j;
  t[33] === r
    ? (j = t[34])
    : ((j = (0, $.jsxs)(_t, {
        children: [
          `This deletes the API key stored on `,
          r,
          `. Anything set to use this generator falls back to the text generation model.`,
        ],
      })),
      (t[33] = r),
      (t[34] = j));
  let M;
  t[35] !== A || t[36] !== j
    ? ((M = (0, $.jsxs)(ft, { children: [A, j] })), (t[35] = A), (t[36] = j), (t[37] = M))
    : (M = t[37]);
  let N;
  t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, $.jsx)(yt, { render: (0, $.jsx)(E, { variant: `outline` }), children: `Cancel` })),
      (t[38] = N))
    : (N = t[38]);
  let P;
  t[39] !== f || t[40] !== l
    ? ((P = (0, $.jsxs)(mt, {
        children: [
          N,
          (0, $.jsx)(E, {
            variant: `destructive`,
            onClick: () => {
              (f !== null && l({ textGenerators: { [f]: null } }), p(null));
            },
            children: `Remove`,
          }),
        ],
      })),
      (t[39] = f),
      (t[40] = l),
      (t[41] = P))
    : (P = t[41]);
  let F;
  t[42] !== M || t[43] !== P
    ? ((F = (0, $.jsxs)(lt, { children: [M, P] })), (t[42] = M), (t[43] = P), (t[44] = F))
    : (F = t[44]);
  let I;
  t[45] !== F || t[46] !== D
    ? ((I = (0, $.jsx)(ut, { open: D, onOpenChange: O, children: F })),
      (t[45] = F),
      (t[46] = D),
      (t[47] = I))
    : (I = t[47]);
  let L;
  return (
    t[48] !== I || t[49] !== C || t[50] !== w || t[51] !== T
      ? ((L = (0, $.jsxs)($.Fragment, { children: [C, w, T, I] })),
        (t[48] = I),
        (t[49] = C),
        (t[50] = w),
        (t[51] = T),
        (t[52] = L))
      : (L = t[52]),
    L
  );
}
var tn = [`Connect`, `Use it`],
  nn = [
    { key: `textGenerationModelSelection`, label: `Thread titles and other generated text` },
    {
      key: `sourceControlWriterModelSelection`,
      label: `Commit messages, pull requests, and branch names`,
    },
    { key: `speechPostProcessingModelSelection`, label: `Voice transcript cleanup` },
  ];
function rn(e) {
  let t = (0, Qt.c)(76),
    { environmentId: n, editing: r, providers: i, onClose: a, onSave: o, newId: c } = e,
    l = r === `new` ? null : r.config,
    [u, d] = (0, Q.useState)(0),
    [f, m] = (0, Q.useState)(Vt[0]),
    [h, g] = (0, Q.useState)(l?.baseUrl ?? f.baseUrl),
    [_, y] = (0, Q.useState)(l?.label ?? ``),
    b = Ut(n),
    [x, S] = (0, Q.useState)(v(l?.apiKey) ? l.apiKey : ``),
    [C, w] = (0, Q.useState)(!0),
    [T, D] = (0, Q.useState)(!1),
    [O, k] = (0, Q.useState)(null),
    [A, j] = (0, Q.useState)(0),
    [M, N] = (0, Q.useState)(r === `new` ? null : r.id),
    P = typeof l?.apiKey == `string` ? l.apiKey : ``,
    F;
  t[0] !== x || t[1] !== P
    ? ((F = typeof x == `string` ? x.trim() || P : x), (t[0] = x), (t[1] = P), (t[2] = F))
    : (F = t[2]);
  let I = F,
    L = l?.kind ?? f.kind,
    R,
    z,
    B,
    V,
    H;
  if (
    t[3] !== I ||
    t[4] !== h ||
    t[5] !== l ||
    t[6] !== C ||
    t[7] !== L ||
    t[8] !== _ ||
    t[9] !== f
  ) {
    ((z = $t({
      kind: L,
      ...(_.trim() ? { label: _.trim() } : {}),
      baseUrl: h.trim(),
      apiKey: I,
      enabled: l?.enabled ?? !0,
    })),
      (B = l === null && f.id !== `custom`));
    let e;
    (t[15] !== l || t[16] !== f
      ? ((e =
          l === null ? f.id === `custom` : ![`openai`, `anthropic`, `openrouter`].includes(Bt(l))),
        (t[15] = l),
        (t[16] = f),
        (t[17] = e))
      : (e = t[17]),
      (V = e),
      (R = C && ee(z) && (!B || I !== ``)),
      (H = ee(z) ? Pt(z.value) : f.label),
      (t[3] = I),
      (t[4] = h),
      (t[5] = l),
      (t[6] = C),
      (t[7] = L),
      (t[8] = _),
      (t[9] = f),
      (t[10] = R),
      (t[11] = z),
      (t[12] = B),
      (t[13] = V),
      (t[14] = H));
  } else ((R = t[10]), (z = t[11]), (B = t[12]), (V = t[13]), (H = t[14]));
  let ne = H,
    U;
  t[18] !== R ||
  t[19] !== T ||
  t[20] !== z ||
  t[21] !== n ||
  t[22] !== c ||
  t[23] !== o ||
  t[24] !== f ||
  t[25] !== M
    ? ((U = async () => {
        if (!R || T) return;
        let e = M ?? c(f);
        (D(!0), k(null));
        let t = await Lt(n, e, z.value);
        (D(!1), `error` in t ? k(t.error) : (o(e, z.value), N(e), j(t.models.length), d(1)));
      }),
      (t[18] = R),
      (t[19] = T),
      (t[20] = z),
      (t[21] = n),
      (t[22] = c),
      (t[23] = o),
      (t[24] = f),
      (t[25] = M),
      (t[26] = U))
    : (U = t[26]);
  let W = U,
    G;
  t[27] === a
    ? (G = t[28])
    : ((G = (e) => {
        e || a();
      }),
      (t[27] = a),
      (t[28] = G));
  let K;
  t[29] === l
    ? (K = t[30])
    : ((K = l ? `Edit ${Pt(l)}` : `Add a text generator`), (t[29] = l), (t[30] = K));
  let q;
  t[31] === u ? (q = t[32]) : ((q = (e) => e > u), (t[31] = u), (t[32] = q));
  let re;
  t[33] !== u || t[34] !== q
    ? ((re = (0, $.jsx)(Me, { steps: tn, currentStep: u, isStepDisabled: q, onStepChange: d })),
      (t[33] = u),
      (t[34] = q),
      (t[35] = re))
    : (re = t[35]);
  let ie;
  t[36] !== K || t[37] !== re
    ? ((ie = (0, $.jsx)(Pe, {
        title: K,
        description: `Writes thread titles, commit messages, and other short text without starting a coding agent. Your API key is stored on this environment.`,
        children: re,
      })),
      (t[36] = K),
      (t[37] = re),
      (t[38] = ie))
    : (ie = t[38]);
  let J;
  t[39] !== h ||
  t[40] !== O ||
  t[41] !== T ||
  t[42] !== W ||
  t[43] !== n ||
  t[44] !== l ||
  t[45] !== x ||
  t[46] !== B ||
  t[47] !== _ ||
  t[48] !== A ||
  t[49] !== ne ||
  t[50] !== f ||
  t[51] !== i ||
  t[52] !== b ||
  t[53] !== V ||
  t[54] !== u ||
  t[55] !== P
    ? ((J = (0, $.jsx)(Fe, {
        children:
          u === 0
            ? (0, $.jsx)(`form`, {
                className: `grid gap-4`,
                onSubmit: (e) => {
                  (e.preventDefault(), W());
                },
                children: (0, $.jsxs)(`fieldset`, {
                  disabled: T,
                  className: `contents`,
                  children: [
                    l === null
                      ? (0, $.jsxs)(`div`, {
                          className: `grid gap-1.5`,
                          children: [
                            (0, $.jsx)(`span`, {
                              className: `text-sm font-medium`,
                              children: `Service`,
                            }),
                            (0, $.jsx)(`div`, {
                              role: `radiogroup`,
                              "aria-label": `Service`,
                              className: `grid grid-cols-2 gap-2 sm:grid-cols-4`,
                              children: Vt.map((e) => {
                                let t = e.id === f.id;
                                return (0, $.jsxs)(
                                  `button`,
                                  {
                                    type: `button`,
                                    role: `radio`,
                                    "aria-checked": t,
                                    className: t
                                      ? `flex flex-col items-center gap-2 rounded-lg border border-primary bg-primary/5 px-2 py-3 text-sm font-medium text-foreground ring-1 ring-primary ring-inset outline-none focus-visible:ring-2 focus-visible:ring-inset`
                                      : `flex flex-col items-center gap-2 rounded-lg border bg-background px-2 py-3 text-sm text-muted-foreground outline-none hover:bg-accent/50 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset`,
                                    onClick: () => {
                                      (m(e), g(e.baseUrl), k(null));
                                    },
                                    children: [
                                      e.id === `custom`
                                        ? (0, $.jsx)(s, { className: `size-5`, "aria-hidden": !0 })
                                        : (0, $.jsx)(bt, {
                                            driverKind: Bt(e),
                                            displayName: e.label,
                                            badgeContent: `none`,
                                          }),
                                      e.id === `custom` ? `Custom` : e.label,
                                    ],
                                  },
                                  e.id,
                                );
                              }),
                            }),
                          ],
                        })
                      : null,
                    V
                      ? (0, $.jsxs)(`div`, {
                          className: `grid gap-1.5`,
                          children: [
                            (0, $.jsx)(St, { htmlFor: `text-generator-url`, children: `Base URL` }),
                            (0, $.jsx)(te, {
                              id: `text-generator-url`,
                              placeholder: `http://localhost:11434/v1`,
                              value: h,
                              onChange: (e) => {
                                (g(e.target.value), k(null));
                              },
                              spellCheck: !1,
                              autoFocus: l === null && f.id === `custom`,
                            }),
                          ],
                        })
                      : null,
                    (0, $.jsxs)(`div`, {
                      className: `grid gap-1.5`,
                      children: [
                        (0, $.jsx)(St, {
                          htmlFor: `text-generator-key`,
                          children: B ? `API key` : `API key (optional)`,
                        }),
                        (0, $.jsx)(Wt, {
                          id: `text-generator-key`,
                          "aria-label": `API key`,
                          value: x,
                          configured: P !== ``,
                          sources: b,
                          onChange: (e) => {
                            (S(e.target.value), k(null));
                          },
                          onSecretChange: (e) => S(e ?? ``),
                          autoFocus: l === null && f.id !== `custom`,
                          onValidityChange: w,
                        }),
                      ],
                    }),
                    (0, $.jsxs)(`div`, {
                      className: `grid gap-1.5`,
                      children: [
                        (0, $.jsx)(St, {
                          htmlFor: `text-generator-label`,
                          children: `Name (optional)`,
                        }),
                        (0, $.jsx)(te, {
                          id: `text-generator-label`,
                          placeholder:
                            l === null
                              ? f.id === `custom`
                                ? `e.g. My local model`
                                : f.label
                              : Pt(l),
                          value: _,
                          onChange: (e) => y(e.target.value),
                        }),
                      ],
                    }),
                    O
                      ? (0, $.jsx)(`p`, {
                          role: `alert`,
                          className: `text-sm text-destructive`,
                          children: O,
                        })
                      : null,
                  ],
                }),
              })
            : (0, $.jsxs)(`div`, {
                className: `grid gap-4`,
                children: [
                  (0, $.jsxs)(`p`, {
                    className: `text-sm text-muted-foreground`,
                    children: [
                      ne,
                      ` is connected and lists `,
                      A,
                      ` `,
                      A === 1 ? `model` : `models`,
                      `. Switch any of these to it, or keep what they use now.`,
                    ],
                  }),
                  (0, $.jsx)(`div`, {
                    className: `grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-2 gap-y-4`,
                    children: nn.map((e) =>
                      (0, $.jsx)(
                        an,
                        { environmentId: n, providers: i, settingKey: e.key, label: e.label },
                        e.key,
                      ),
                    ),
                  }),
                ],
              }),
      })),
      (t[39] = h),
      (t[40] = O),
      (t[41] = T),
      (t[42] = W),
      (t[43] = n),
      (t[44] = l),
      (t[45] = x),
      (t[46] = B),
      (t[47] = _),
      (t[48] = A),
      (t[49] = ne),
      (t[50] = f),
      (t[51] = i),
      (t[52] = b),
      (t[53] = V),
      (t[54] = u),
      (t[55] = P),
      (t[56] = J))
    : (J = t[56]);
  let ae;
  t[57] === u
    ? (ae = t[58])
    : ((ae =
        u > 0 ? (0, $.jsx)(E, { variant: `ghost`, onClick: () => d(0), children: `Back` }) : null),
      (t[57] = u),
      (t[58] = ae));
  let Y;
  t[59] !== R || t[60] !== T || t[61] !== W || t[62] !== l || t[63] !== a || t[64] !== u
    ? ((Y =
        u === 0
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(E, { variant: `outline`, onClick: a, children: `Cancel` }),
                (0, $.jsxs)(E, {
                  onClick: () => void W(),
                  disabled: !R || T,
                  children: [
                    T ? (0, $.jsx)(p, {}) : null,
                    T ? `Connecting` : l ? `Save and continue` : `Connect`,
                  ],
                }),
              ],
            })
          : (0, $.jsx)(E, { autoFocus: !0, onClick: a, children: `Done` })),
      (t[59] = R),
      (t[60] = T),
      (t[61] = W),
      (t[62] = l),
      (t[63] = a),
      (t[64] = u),
      (t[65] = Y))
    : (Y = t[65]);
  let X;
  t[66] !== ae || t[67] !== Y
    ? ((X = (0, $.jsx)(Ie, { leading: ae, children: Y })), (t[66] = ae), (t[67] = Y), (t[68] = X))
    : (X = t[68]);
  let Z;
  t[69] !== X || t[70] !== ie || t[71] !== J
    ? ((Z = (0, $.jsxs)(Ne, { children: [ie, J, X] })),
      (t[69] = X),
      (t[70] = ie),
      (t[71] = J),
      (t[72] = Z))
    : (Z = t[72]);
  let oe;
  return (
    t[73] !== Z || t[74] !== G
      ? ((oe = (0, $.jsx)(De, { open: !0, onOpenChange: G, children: Z })),
        (t[73] = Z),
        (t[74] = G),
        (t[75] = oe))
      : (oe = t[75]),
    oe
  );
}
function an(e) {
  let t = (0, Qt.c)(52),
    { environmentId: n, providers: r, settingKey: i, label: a } = e,
    o = Se(n),
    s = be(n),
    c = o[i],
    l = c ?? o.textGenerationModelSelection,
    u;
  t[0] === r ? (u = t[1]) : ((u = r.filter(on)), (t[0] = r), (t[1] = u));
  let d;
  t[2] === l ? (d = t[3]) : ((d = [l]), (t[2] = l), (t[3] = d));
  let f;
  t[4] !== n || t[5] !== o || t[6] !== u || t[7] !== d
    ? ((f = { environmentId: n, settings: o, providers: u, projectId: null, selections: d }),
      (t[4] = n),
      (t[5] = o),
      (t[6] = u),
      (t[7] = d),
      (t[8] = f))
    : (f = t[8]);
  let m = It(f),
    h;
  t[9] !== l.instanceId || t[10] !== o.textGenerators
    ? ((h = Object.hasOwn(o.textGenerators, l.instanceId)),
      (t[9] = l.instanceId),
      (t[10] = o.textGenerators),
      (t[11] = h))
    : (h = t[11]);
  let _ = h,
    v = `${l.instanceId}:${l.model}`,
    [y, b] = (0, Q.useState)(!1),
    [x, S] = (0, Q.useState)(null),
    C = x?.key === v ? x : null,
    w;
  t[12] !== n || t[13] !== l.instanceId || t[14] !== l.model || t[15] !== v
    ? ((w = async () => {
        b(!0);
        let e = await Rt(n, l.instanceId, l.model);
        (b(!1), S({ key: v, error: e }));
      }),
      (t[12] = n),
      (t[13] = l.instanceId),
      (t[14] = l.model),
      (t[15] = v),
      (t[16] = w))
    : (w = t[16]);
  let T = w,
    D;
  t[17] === a
    ? (D = t[18])
    : ((D = (0, $.jsx)(`span`, { className: `text-sm`, children: a })), (t[17] = a), (t[18] = D));
  let O;
  t[19] !== c || t[20] !== l.model || t[21] !== C
    ? ((O = C?.error
        ? (0, $.jsx)(`span`, {
            role: `alert`,
            className: `text-xs text-destructive`,
            children: C.error,
          })
        : C
          ? (0, $.jsxs)(`span`, {
              role: `status`,
              className: `text-xs text-muted-foreground`,
              children: [l.model, ` answered. It works.`],
            })
          : c === null
            ? (0, $.jsx)(`span`, {
                className: `text-xs text-muted-foreground`,
                children: `Follows the text generation model`,
              })
            : null),
      (t[19] = c),
      (t[20] = l.model),
      (t[21] = C),
      (t[22] = O))
    : (O = t[22]);
  let k;
  t[23] !== D || t[24] !== O
    ? ((k = (0, $.jsxs)(`div`, { className: `grid min-w-0 gap-0.5 pe-2`, children: [D, O] })),
      (t[23] = D),
      (t[24] = O),
      (t[25] = k))
    : (k = t[25]);
  let A = l.instanceId,
    j = l.model,
    M = m.entries,
    N;
  t[26] !== l.instanceId || t[27] !== l.model || t[28] !== o || t[29] !== m.providers
    ? ((N = g(o, m.providers, l.instanceId, l.model)),
      (t[26] = l.instanceId),
      (t[27] = l.model),
      (t[28] = o),
      (t[29] = m.providers),
      (t[30] = N))
    : (N = t[30]);
  let P;
  t[31] !== l || t[32] !== i || t[33] !== s
    ? ((P = (e, t) => s({ [i]: q(l, e, t) })), (t[31] = l), (t[32] = i), (t[33] = s), (t[34] = P))
    : (P = t[34]);
  let F;
  t[35] !== n ||
  t[36] !== l.instanceId ||
  t[37] !== l.model ||
  t[38] !== N ||
  t[39] !== P ||
  t[40] !== m.entries
    ? ((F = (0, $.jsx)(`div`, {
        className: `justify-self-end`,
        children: (0, $.jsx)(Mt, {
          environmentId: n,
          activeInstanceId: A,
          model: j,
          lockedProvider: null,
          instanceEntries: M,
          modelOptionsByInstance: N,
          triggerClassName: Dt,
          onInstanceModelChange: P,
        }),
      })),
      (t[35] = n),
      (t[36] = l.instanceId),
      (t[37] = l.model),
      (t[38] = N),
      (t[39] = P),
      (t[40] = m.entries),
      (t[41] = F))
    : (F = t[41]);
  let I;
  t[42] !== T || t[43] !== _ || t[44] !== y
    ? ((I = _
        ? (0, $.jsx)(E, {
            size: `xs`,
            variant: `outline`,
            "aria-busy": y,
            disabled: y,
            onClick: () => void T(),
            children: (0, $.jsxs)(`span`, {
              className: `relative`,
              children: [
                (0, $.jsx)(`span`, { className: y ? `invisible` : void 0, children: `Test` }),
                y
                  ? (0, $.jsx)(`span`, {
                      className: `absolute inset-0 flex items-center justify-center`,
                      children: (0, $.jsx)(p, {}),
                    })
                  : null,
              ],
            }),
          })
        : null),
      (t[42] = T),
      (t[43] = _),
      (t[44] = y),
      (t[45] = I))
    : (I = t[45]);
  let L;
  t[46] === I
    ? (L = t[47])
    : ((L = (0, $.jsx)(`div`, { className: `justify-self-end`, children: I })),
      (t[46] = I),
      (t[47] = L));
  let R;
  return (
    t[48] !== F || t[49] !== L || t[50] !== k
      ? ((R = (0, $.jsxs)($.Fragment, { children: [k, F, L] })),
        (t[48] = F),
        (t[49] = L),
        (t[50] = k),
        (t[51] = R))
      : (R = t[51]),
    R
  );
}
function on(e) {
  return e.supportsTextGeneration !== !1;
}
function sn(e) {
  let t = (0, Qt.c)(13),
    { models: n, selected: r, onSelect: a } = e,
    [o, s] = (0, Q.useState)(``),
    c;
  if (t[0] !== n || t[1] !== o) {
    let e = o.trim().toLowerCase();
    ((c = e
      ? n.filter((t) => t.id.toLowerCase().includes(e) || t.name.toLowerCase().includes(e))
      : n),
      (t[0] = n),
      (t[1] = o),
      (t[2] = c));
  } else c = t[2];
  let l = c,
    u;
  t[3] !== n.length || t[4] !== o
    ? ((u =
        n.length > 8
          ? (0, $.jsx)(te, {
              type: `search`,
              placeholder: `Search models`,
              "aria-label": `Search models`,
              autoFocus: !0,
              value: o,
              onChange: (e) => s(e.target.value),
            })
          : null),
      (t[3] = n.length),
      (t[4] = o),
      (t[5] = u))
    : (u = t[5]);
  let d;
  t[6] !== a || t[7] !== r || t[8] !== l
    ? ((d = (0, $.jsx)(`div`, {
        className: `max-h-80 overflow-y-auto rounded-lg border divide-y divide-border/60`,
        children:
          l.length === 0
            ? (0, $.jsx)(`p`, {
                className: `px-3 py-2 text-sm text-muted-foreground`,
                children: `No models match.`,
              })
            : (0, $.jsx)(`ul`, {
                role: a ? `listbox` : `list`,
                "aria-label": `Models`,
                children: l.map((e) => {
                  let t = e.id === r,
                    n = (0, $.jsxs)($.Fragment, {
                      children: [
                        (0, $.jsxs)(`span`, {
                          className: `grid min-w-0 flex-1`,
                          children: [
                            (0, $.jsx)(`span`, { className: `truncate`, children: e.name }),
                            e.name === e.id
                              ? null
                              : (0, $.jsx)(`span`, {
                                  className: `truncate font-mono text-xs text-muted-foreground`,
                                  children: e.id,
                                }),
                          ],
                        }),
                        t ? (0, $.jsx)(i, { className: `size-4 shrink-0 text-primary` }) : null,
                      ],
                    });
                  return (0, $.jsx)(
                    `li`,
                    {
                      role: a ? `option` : void 0,
                      "aria-selected": a ? t : void 0,
                      children: a
                        ? (0, $.jsx)(`button`, {
                            type: `button`,
                            className: `flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-accent focus-visible:bg-accent focus-visible:outline-none`,
                            onClick: () => a(e.id),
                            children: n,
                          })
                        : (0, $.jsx)(`div`, {
                            className: `flex items-center gap-2 px-3 py-2 text-sm`,
                            children: n,
                          }),
                    },
                    e.id,
                  );
                }),
              }),
      })),
      (t[6] = a),
      (t[7] = r),
      (t[8] = l),
      (t[9] = d))
    : (d = t[9]);
  let f;
  return (
    t[10] !== u || t[11] !== d
      ? ((f = (0, $.jsxs)(`div`, { className: `grid gap-2`, children: [u, d] })),
        (t[10] = u),
        (t[11] = d),
        (t[12] = f))
      : (f = t[12]),
    f
  );
}
function cn(e) {
  let t = (0, Qt.c)(42),
    { environmentId: n, saved: r, onClose: i } = e,
    a;
  t[0] === r.config ? (a = t[1]) : ((a = Pt(r.config)), (t[0] = r.config), (t[1] = a));
  let o = a,
    s = Ht(n, r.id, r.config),
    [c, l] = (0, Q.useState)(!1),
    u;
  t[2] !== n || t[3] !== o || t[4] !== r.id
    ? ((u = async () => {
        l(!0);
        let e = await Ft(n, r.id);
        (l(!1),
          `error` in e &&
            ce.add({ type: `error`, title: `Couldn't load ${o} models`, description: e.error }));
      }),
      (t[2] = n),
      (t[3] = o),
      (t[4] = r.id),
      (t[5] = u))
    : (u = t[5]);
  let d = u,
    f;
  t[6] === s ? (f = t[7]) : ((f = _(s) ? s.value : null), (t[6] = s), (t[7] = f));
  let m = f,
    g;
  t[8] === s ? (g = t[9]) : ((g = H(h(s))), (t[8] = s), (t[9] = g));
  let v = g,
    y;
  t[10] === i
    ? (y = t[11])
    : ((y = (e) => {
        e || i();
      }),
      (t[10] = i),
      (t[11] = y));
  let b;
  t[12] === o
    ? (b = t[13])
    : ((b = (0, $.jsxs)(Te, { children: [o, ` models`] })), (t[12] = o), (t[13] = b));
  let x =
      m === null
        ? v
          ? `The model list couldn't load.`
          : `Loading the model list.`
        : `${m.length} ${m.length === 1 ? `model` : `models`} available. Pick one in a text generation model picker.`,
    S;
  t[14] === x ? (S = t[15]) : ((S = (0, $.jsx)(Oe, { children: x })), (t[14] = x), (t[15] = S));
  let C;
  t[16] !== b || t[17] !== S
    ? ((C = (0, $.jsxs)(we, { children: [b, S] })), (t[16] = b), (t[17] = S), (t[18] = C))
    : (C = t[18]);
  let w;
  t[19] !== v || t[20] !== m
    ? ((w = (0, $.jsx)(Ee, {
        children: v
          ? (0, $.jsx)(`p`, { role: `alert`, className: `text-sm text-destructive`, children: v })
          : m === null
            ? (0, $.jsx)(p, { tone: `muted` })
            : (0, $.jsx)(sn, { models: m }),
      })),
      (t[19] = v),
      (t[20] = m),
      (t[21] = w))
    : (w = t[21]);
  let T;
  t[22] === d ? (T = t[23]) : ((T = () => void d()), (t[22] = d), (t[23] = T));
  let D;
  t[24] === c ? (D = t[25]) : ((D = (0, $.jsx)(oe, { refreshing: c })), (t[24] = c), (t[25] = D));
  let O;
  t[26] !== c || t[27] !== T || t[28] !== D
    ? ((O = (0, $.jsxs)(E, {
        variant: `outline`,
        "aria-busy": c,
        disabled: c,
        onClick: T,
        children: [D, `Refresh`],
      })),
      (t[26] = c),
      (t[27] = T),
      (t[28] = D),
      (t[29] = O))
    : (O = t[29]);
  let k;
  t[30] === i
    ? (k = t[31])
    : ((k = (0, $.jsx)(E, { onClick: i, children: `Done` })), (t[30] = i), (t[31] = k));
  let A;
  t[32] !== O || t[33] !== k
    ? ((A = (0, $.jsxs)(ke, { variant: `bare`, children: [O, k] })),
      (t[32] = O),
      (t[33] = k),
      (t[34] = A))
    : (A = t[34]);
  let j;
  t[35] !== w || t[36] !== A || t[37] !== C
    ? ((j = (0, $.jsxs)(Ae, { className: `max-w-md`, children: [C, w, A] })),
      (t[35] = w),
      (t[36] = A),
      (t[37] = C),
      (t[38] = j))
    : (j = t[38]);
  let M;
  return (
    t[39] !== j || t[40] !== y
      ? ((M = (0, $.jsx)(De, { open: !0, onOpenChange: y, children: j })),
        (t[39] = j),
        (t[40] = y),
        (t[41] = M))
      : (M = t[41]),
    M
  );
}
function ln(e, t) {
  let n = Object.entries(t).find(([, t]) => t.url === e);
  if (n) return B.make(n[0]);
  let r = e;
  try {
    r = new URL(e).host;
  } catch {}
  let i = `cliproxy-${
      r
        .toLowerCase()
        .replace(/[^a-z0-9.-]+/g, `-`)
        .replace(/^-+|-+$/g, ``) || `hub`
    }`,
    a = i;
  for (let e = 2; a in t; e += 1) a = `${i}-${e}`;
  return B.make(a);
}
function un(e) {
  let t = (0, Qt.c)(57),
    { open: n, onOpenChange: r, environmentId: i, environmentLabel: a, sources: o } = e,
    s = (0, Q.useId)(),
    c = be(i),
    [l, u] = (0, Q.useState)(``),
    [d, f] = (0, Q.useState)(``),
    p = Ut(i),
    [m, h] = (0, Q.useState)(``),
    [g, _] = (0, Q.useState)(!0),
    v;
  t[0] === m ? (v = t[1]) : ((v = typeof m == `string` ? m.trim() : m), (t[0] = m), (t[1] = v));
  let y = v,
    b;
  t[2] === d ? (b = t[3]) : ((b = d.trim()), (t[2] = d), (t[3] = b));
  let x = b,
    S = g && x.length > 0 && y !== ``,
    C;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = () => {
        (u(``), f(``), h(``), _(!0));
      }),
      (t[4] = C))
    : (C = t[4]);
  let w = C,
    T;
  t[5] !== S || t[6] !== l || t[7] !== y || t[8] !== r || t[9] !== o || t[10] !== x || t[11] !== c
    ? ((T = () => {
        if (!S) return;
        let e = ln(x, o);
        (c({
          usageLimitSources: {
            [e]: {
              kind: `cliproxy`,
              ...(l.trim() ? { label: l.trim() } : {}),
              url: x,
              managementKey: y,
              enabled: !0,
            },
          },
        }),
          w(),
          r(!1));
      }),
      (t[5] = S),
      (t[6] = l),
      (t[7] = y),
      (t[8] = r),
      (t[9] = o),
      (t[10] = x),
      (t[11] = c),
      (t[12] = T))
    : (T = t[12]);
  let D = T,
    O;
  t[13] === r
    ? (O = t[14])
    : ((O = (e) => {
        (e || w(), r(e));
      }),
      (t[13] = r),
      (t[14] = O));
  let k;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, $.jsx)(Te, { children: `Add a CLIProxyAPI hub` })), (t[15] = k))
    : (k = t[15]);
  let A;
  t[16] === a
    ? (A = t[17])
    : ((A = (0, $.jsxs)(we, {
        children: [
          k,
          (0, $.jsxs)(Oe, {
            children: [
              `Show the quota of every account the hub pools, next to the providers on`,
              ` `,
              a,
              `. The key stays on that server.`,
            ],
          }),
        ],
      })),
      (t[16] = a),
      (t[17] = A));
  let j;
  t[18] === D
    ? (j = t[19])
    : ((j = (e) => {
        (e.preventDefault(), D());
      }),
      (t[18] = D),
      (t[19] = j));
  let M;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, $.jsx)(St, { htmlFor: `usage-source-url`, children: `Hub URL` })), (t[20] = M))
    : (M = t[20]);
  let N;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (e) => f(e.target.value)), (t[21] = N))
    : (N = t[21]);
  let P;
  t[22] === d
    ? (P = t[23])
    : ((P = (0, $.jsxs)(`div`, {
        className: `grid gap-1.5`,
        children: [
          M,
          (0, $.jsx)(te, {
            id: `usage-source-url`,
            placeholder: `https://hub.example.ts.net:8318`,
            value: d,
            onChange: N,
            autoFocus: !0,
          }),
        ],
      })),
      (t[22] = d),
      (t[23] = P));
  let F;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, $.jsx)(St, { htmlFor: `usage-source-key`, children: `Management key` })),
      (t[24] = F))
    : (F = t[24]);
  let I, L;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (e) => h(e.target.value)), (L = (e) => h(e ?? ``)), (t[25] = I), (t[26] = L))
    : ((I = t[25]), (L = t[26]));
  let R;
  t[27] !== i || t[28] !== m || t[29] !== p
    ? ((R = (0, $.jsxs)(`div`, {
        className: `grid gap-1.5`,
        children: [
          F,
          (0, $.jsx)(Wt, {
            id: `usage-source-key`,
            "aria-label": `Management key`,
            value: m,
            sources: p,
            environmentId: i,
            onChange: I,
            onSecretChange: L,
            onValidityChange: _,
          }),
        ],
      })),
      (t[27] = i),
      (t[28] = m),
      (t[29] = p),
      (t[30] = R))
    : (R = t[30]);
  let ee;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ee = (0, $.jsx)(St, { htmlFor: `usage-source-label`, children: `Label (optional)` })),
      (t[31] = ee))
    : (ee = t[31]);
  let z;
  t[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (e) => u(e.target.value)), (t[32] = z))
    : (z = t[32]);
  let B;
  t[33] === l
    ? (B = t[34])
    : ((B = (0, $.jsxs)(`div`, {
        className: `grid gap-1.5`,
        children: [
          ee,
          (0, $.jsx)(te, {
            id: `usage-source-label`,
            placeholder: `Defaults to the hub's host name`,
            value: l,
            onChange: z,
          }),
        ],
      })),
      (t[33] = l),
      (t[34] = B));
  let V;
  t[35] !== s || t[36] !== P || t[37] !== R || t[38] !== B || t[39] !== j
    ? ((V = (0, $.jsx)(Ee, {
        children: (0, $.jsxs)(`form`, {
          id: s,
          className: `grid gap-4`,
          onSubmit: j,
          children: [P, R, B],
        }),
      })),
      (t[35] = s),
      (t[36] = P),
      (t[37] = R),
      (t[38] = B),
      (t[39] = j),
      (t[40] = V))
    : (V = t[40]);
  let H;
  t[41] === r
    ? (H = t[42])
    : ((H = (0, $.jsx)(E, {
        variant: `outline`,
        onClick: () => {
          (w(), r(!1));
        },
        children: `Cancel`,
      })),
      (t[41] = r),
      (t[42] = H));
  let ne = !S,
    U;
  t[43] !== s || t[44] !== ne
    ? ((U = (0, $.jsx)(E, { type: `submit`, form: s, disabled: ne, children: `Add hub` })),
      (t[43] = s),
      (t[44] = ne),
      (t[45] = U))
    : (U = t[45]);
  let W;
  t[46] !== H || t[47] !== U
    ? ((W = (0, $.jsxs)(ke, { variant: `bare`, children: [H, U] })),
      (t[46] = H),
      (t[47] = U),
      (t[48] = W))
    : (W = t[48]);
  let G;
  t[49] !== V || t[50] !== W || t[51] !== A
    ? ((G = (0, $.jsxs)(Ae, { className: `max-w-md`, children: [A, V, W] })),
      (t[49] = V),
      (t[50] = W),
      (t[51] = A),
      (t[52] = G))
    : (G = t[52]);
  let K;
  return (
    t[53] !== n || t[54] !== G || t[55] !== O
      ? ((K = (0, $.jsx)(De, { open: n, onOpenChange: O, children: G })),
        (t[53] = n),
        (t[54] = G),
        (t[55] = O),
        (t[56] = K))
      : (K = t[56]),
    K
  );
}
function dn(e) {
  let t = (0, Qt.c)(24),
    { environmentId: n, environmentLabel: r, sources: i, readOnly: a } = e,
    s = be(n),
    [c, l] = (0, Q.useState)(!1),
    u,
    d,
    f,
    p;
  if (t[0] !== a || t[1] !== i || t[2] !== s) {
    let e = Object.entries(i);
    ((u = kt),
      t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((d = We(`usage-providers`)), (t[7] = d))
        : (d = t[7]),
      t[8] === a
        ? (f = t[9])
        : ((f = a
            ? null
            : (0, $.jsxs)(E, {
                size: `xs`,
                variant: `outline`,
                onClick: () => l(!0),
                children: [(0, $.jsx)(o, { className: `size-3`, "aria-hidden": !0 }), `Add hub`],
              })),
          (t[8] = a),
          (t[9] = f)),
      (p =
        e.length === 0
          ? (0, $.jsx)(wt, { title: `No hubs configured.` })
          : e.map((e) => {
              let [t, n] = e,
                r = n.label?.trim() || n.url;
              return (0, $.jsx)(
                wt,
                {
                  title: r,
                  description: (0, $.jsxs)(`span`, {
                    className: `break-all`,
                    children: [
                      `CLI Proxy`,
                      n.enabled ? `` : ` · Disabled`,
                      r === n.url ? `` : ` · ${n.url}`,
                    ],
                  }),
                  control: a
                    ? null
                    : (0, $.jsx)(fn, {
                        label: r,
                        onConfirm: () => s({ usageLimitSources: { [t]: null } }),
                      }),
                },
                t,
              );
            })),
      (t[0] = a),
      (t[1] = i),
      (t[2] = s),
      (t[3] = u),
      (t[4] = d),
      (t[5] = f),
      (t[6] = p));
  } else ((u = t[3]), (d = t[4]), (f = t[5]), (p = t[6]));
  let m;
  t[10] !== u || t[11] !== d || t[12] !== f || t[13] !== p
    ? ((m = (0, $.jsx)(u, { ...d, headerAction: f, children: p })),
      (t[10] = u),
      (t[11] = d),
      (t[12] = f),
      (t[13] = p),
      (t[14] = m))
    : (m = t[14]);
  let h;
  t[15] !== c || t[16] !== n || t[17] !== r || t[18] !== a || t[19] !== i
    ? ((h =
        c && !a
          ? (0, $.jsx)(un, {
              open: !0,
              onOpenChange: l,
              environmentId: n,
              environmentLabel: r,
              sources: i,
            })
          : null),
      (t[15] = c),
      (t[16] = n),
      (t[17] = r),
      (t[18] = a),
      (t[19] = i),
      (t[20] = h))
    : (h = t[20]);
  let g;
  return (
    t[21] !== m || t[22] !== h
      ? ((g = (0, $.jsxs)($.Fragment, { children: [m, h] })), (t[21] = m), (t[22] = h), (t[23] = g))
      : (g = t[23]),
    g
  );
}
function fn(e) {
  let t = (0, Qt.c)(15),
    { label: n, onConfirm: r } = e,
    [i, a] = (0, Q.useState)(!1),
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, $.jsx)(E, {
        size: `xs`,
        variant: `ghost`,
        onClick: () => a(!0),
        children: `Remove`,
      })),
      (t[0] = o))
    : (o = t[0]);
  let s;
  t[1] === n
    ? (s = t[2])
    : ((s = (0, $.jsxs)(xt, { children: [`Remove `, n, `?`] })), (t[1] = n), (t[2] = s));
  let c;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, $.jsx)(_t, {
        children: `The hub's management key is deleted from this server. Its accounts leave the Limits view; the hub itself is untouched. Add it again with the URL and key to bring them back.`,
      })),
      (t[3] = c))
    : (c = t[3]);
  let l;
  t[4] === s ? (l = t[5]) : ((l = (0, $.jsxs)(ft, { children: [s, c] })), (t[4] = s), (t[5] = l));
  let u;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, $.jsx)(yt, { render: (0, $.jsx)(E, { variant: `outline` }), children: `Cancel` })),
      (t[6] = u))
    : (u = t[6]);
  let d;
  t[7] === r
    ? (d = t[8])
    : ((d = (0, $.jsxs)(mt, {
        children: [
          u,
          (0, $.jsx)(E, {
            variant: `destructive`,
            onClick: () => {
              (a(!1), r());
            },
            children: `Remove hub`,
          }),
        ],
      })),
      (t[7] = r),
      (t[8] = d));
  let f;
  t[9] !== l || t[10] !== d
    ? ((f = (0, $.jsxs)(lt, { children: [l, d] })), (t[9] = l), (t[10] = d), (t[11] = f))
    : (f = t[11]);
  let p;
  return (
    t[12] !== i || t[13] !== f
      ? ((p = (0, $.jsxs)($.Fragment, {
          children: [o, (0, $.jsx)(ut, { open: i, onOpenChange: a, children: f })],
        })),
        (t[12] = i),
        (t[13] = f),
        (t[14] = p))
      : (p = t[14]),
    p
  );
}
function pn(e) {
  let t = typeof e == `object` && e && `authMethod` in e ? e.authMethod : void 0;
  return U.find((e) => e.value === t)?.value ?? `oauth-personal`;
}
function mn(e) {
  let t = (0, Qt.c)(21),
    n;
  t[0] === e.environmentLabel
    ? (n = t[1])
    : ((n = (0, $.jsx)(`span`, {
        className: `text-muted-foreground [overflow-wrap:anywhere]`,
        children: e.environmentLabel,
      })),
      (t[0] = e.environmentLabel),
      (t[1] = n));
  let r;
  t[2] !== e.enabled || t[3] !== e.onEnable || t[4] !== e.readOnly
    ? ((r =
        !e.enabled && !e.readOnly
          ? (0, $.jsx)(E, {
              size: `sm`,
              variant: `outline`,
              onClick: e.onEnable,
              children: `Enable Antigravity`,
            })
          : null),
      (t[2] = e.enabled),
      (t[3] = e.onEnable),
      (t[4] = e.readOnly),
      (t[5] = r))
    : (r = t[5]);
  let i;
  t[6] !== n || t[7] !== r
    ? ((i = (0, $.jsx)(wt, {
        className: `@max-lg/setup:[&>div:first-child]:flex @max-lg/setup:[&>div:first-child]:items-stretch @max-lg/setup:[&>div:first-child]:gap-3`,
        title: `Environment`,
        description: `Device that runs this provider.`,
        control: (0, $.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-2 sm:items-end`,
          children: [n, r],
        }),
      })),
      (t[6] = n),
      (t[7] = r),
      (t[8] = i))
    : (i = t[8]);
  let a;
  t[9] !== e.authMethod ||
  t[10] !== e.binaryPath ||
  t[11] !== e.enabled ||
  t[12] !== e.environmentId ||
  t[13] !== e.environmentLabel ||
  t[14] !== e.instanceId ||
  t[15] !== e.provider ||
  t[16] !== e.readOnly
    ? ((a = e.readOnly
        ? (0, $.jsx)(wt, {
            title: `Setup unavailable`,
            description: `Provider setup is read-only.`,
          })
        : e.provider?.setup === void 0
          ? (0, $.jsx)(wt, {
              title: `Update required`,
              description: `Update this environment to manage Antigravity.`,
            })
          : (0, $.jsx)(
              hn,
              {
                environmentId: e.environmentId,
                environmentLabel: e.environmentLabel,
                instanceId: e.instanceId,
                provider: e.provider,
                binaryPath: e.binaryPath,
                authMethod: e.authMethod ?? `oauth-personal`,
                enabled: e.enabled,
              },
              `${e.environmentId}:${e.instanceId}`,
            )),
      (t[9] = e.authMethod),
      (t[10] = e.binaryPath),
      (t[11] = e.enabled),
      (t[12] = e.environmentId),
      (t[13] = e.environmentLabel),
      (t[14] = e.instanceId),
      (t[15] = e.provider),
      (t[16] = e.readOnly),
      (t[17] = a))
    : (a = t[17]);
  let o;
  return (
    t[18] !== i || t[19] !== a
      ? ((o = (0, $.jsxs)(`section`, {
          "aria-label": `Antigravity setup`,
          className: `@container/setup divide-y divide-border/50 text-xs [&_[data-slot=settings-row]]:rounded-none`,
          children: [i, a],
        })),
        (t[18] = i),
        (t[19] = a),
        (t[20] = o))
      : (o = t[20]),
    o
  );
}
function hn(e) {
  let t = (0, Qt.c)(63),
    {
      environmentId: n,
      environmentLabel: r,
      instanceId: i,
      provider: a,
      enabled: o,
      binaryPath: s,
    } = e,
    u = { environmentId: n, input: { instanceId: i } },
    d = pe(J.providerAuthState(u)),
    f = pe(J.providerInstallState(u)),
    p = d.data,
    m = f.data,
    h;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = { reportFailure: !1, reportDefect: !1 }), (t[0] = h))
    : (h = t[0]);
  let g = h,
    _ = me(J.startProviderInstall, g),
    v = me(J.cancelProviderInstall, g),
    y = me(J.removeProviderInstallation, g),
    [b, x] = (0, Q.useState)(null),
    S = (0, Q.useRef)(!1),
    [C, T] = (0, Q.useState)(null),
    D = p?.phase === `starting` || p?.phase === `waiting` || p?.phase === `verifying`,
    A = m?.phase === `downloading` || m?.phase === `extracting` || m?.phase === `verifying`,
    j;
  t[1] === s ? (j = t[2]) : ((j = s?.trim()), (t[1] = s), (t[2] = j));
  let M = !!j,
    P = a.installed || (!M && m?.installedVersion != null),
    F = d.error ?? f.error,
    I = b !== null || F !== null,
    L;
  t[3] !== o || t[4] !== m || t[5] !== P || t[6] !== M
    ? ((L =
        m === null
          ? `Checking the Antigravity runtime.`
          : m?.phase === `downloading`
            ? `Downloading ${(m.downloadedBytes / 1e6).toFixed(1)} MB${m.totalBytes === null ? `` : ` of ${(m.totalBytes / 1e6).toFixed(1)} MB`}.`
            : m?.phase === `extracting`
              ? `Extracting Antigravity.`
              : m?.phase === `verifying`
                ? `Checking the downloaded runtime.`
                : P
                  ? `Installed.`
                  : M
                    ? o
                      ? `The configured Antigravity runtime is unavailable.`
                      : `The configured Antigravity runtime has not been checked.`
                    : m?.totalBytes
                      ? `${Math.ceil(m.totalBytes / 1e6)} MB download.`
                      : `Not installed.`),
      (t[3] = o),
      (t[4] = m),
      (t[5] = P),
      (t[6] = M),
      (t[7] = L))
    : (L = t[7]);
  let R = L,
    ee;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ee = async function (e, t) {
        if (S.current) return !1;
        ((S.current = !0), x(e), T(null));
        let n = await re(t);
        if (((S.current = !1), x(null), n._tag === `Failure`))
          return (T(`Provider setup failed. Try again.`), !1);
        let r = n.value;
        if (r._tag === `Failure`) {
          if (!N(r)) {
            let e = w(r);
            T(e instanceof Error ? e.message : `Provider setup failed.`);
          }
          return !1;
        }
        return !0;
      }),
      (t[8] = ee))
    : (ee = t[8]);
  let z = ee,
    B = async function () {
      (await le().dialogs.confirm(
        `Remove the downloaded Antigravity runtime from ${r}? Google sign-in and thread history are kept.`,
      )) && (await z(`Removing runtime`, () => y(u)));
    },
    te = b ? `${b}.` : null,
    V;
  t[9] === te
    ? (V = t[10])
    : ((V = (0, $.jsx)(`p`, { className: `sr-only`, role: `status`, children: te })),
      (t[9] = te),
      (t[10] = V));
  let H;
  t[11] === M
    ? (H = t[12])
    : ((H = M
        ? (0, $.jsx)(`p`, {
            className: `text-muted-foreground`,
            children: `Uses the custom binary path below. Installation keeps that path.`,
          })
        : null),
      (t[11] = M),
      (t[12] = H));
  let ne;
  t[13] !== P || t[14] !== a.setup?.canInstall
    ? ((ne =
        !P && !a.setup?.canInstall
          ? (0, $.jsx)(`p`, {
              className: `text-muted-foreground`,
              children: `Automatic installation unavailable. Set a binary path or use another environment.`,
            })
          : null),
      (t[13] = P),
      (t[14] = a.setup?.canInstall),
      (t[15] = ne))
    : (ne = t[15]);
  let U;
  t[16] !== H || t[17] !== ne
    ? ((U = (0, $.jsxs)(`div`, { className: `space-y-2`, children: [H, ne] })),
      (t[16] = H),
      (t[17] = ne),
      (t[18] = U))
    : (U = t[18]);
  let W;
  t[19] === R
    ? (W = t[20])
    : ((W = (0, $.jsx)(`p`, {
        role: `status`,
        className: `min-h-4 text-muted-foreground tabular-nums`,
        children: R,
      })),
      (t[19] = R),
      (t[20] = W));
  let G;
  t[21] === m
    ? (G = t[22])
    : ((G =
        m?.phase === `downloading` && m.totalBytes !== null && m.totalBytes > 0
          ? (0, $.jsx)(`progress`, {
              "aria-label": `Antigravity download`,
              className: `block h-1 w-full appearance-none overflow-hidden rounded-full bg-muted forced-colors:border [&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:bg-primary forced-colors:[&::-moz-progress-bar]:bg-[Highlight] [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-bar]:bg-muted [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-primary forced-colors:[&::-webkit-progress-value]:bg-[Highlight]`,
              value: m.downloadedBytes,
              max: m.totalBytes,
            })
          : null),
      (t[21] = m),
      (t[22] = G));
  let K;
  t[23] === G
    ? (K = t[24])
    : ((K = (0, $.jsx)(`div`, { className: `h-1`, children: G })), (t[23] = G), (t[24] = K));
  let q;
  t[25] !== A || t[26] !== m || t[27] !== R
    ? ((q =
        !A && m?.message && m.message !== R
          ? (0, $.jsx)(`p`, {
              className: `text-muted-foreground [overflow-wrap:anywhere]`,
              children: m.message,
            })
          : null),
      (t[25] = A),
      (t[26] = m),
      (t[27] = R),
      (t[28] = q))
    : (q = t[28]);
  let ie =
      A && m.operationId
        ? (0, $.jsx)(E, {
            size: `sm`,
            variant: `outline`,
            disabled: I,
            onClick: () => {
              let e = m.operationId;
              e &&
                z(`Cancelling installation`, () =>
                  v({ environmentId: n, input: { instanceId: i, operationId: e } }),
                );
            },
            children: `Cancel installation`,
          })
        : !A && a.setup?.canInstall
          ? (0, $.jsx)(E, {
              size: `sm`,
              variant: `outline`,
              disabled: I || D,
              onClick: () => void z(`Starting installation`, () => _(u)),
              children: m?.installedVersion
                ? m.version && m.version !== m.installedVersion
                  ? `Update Antigravity`
                  : `Reinstall Antigravity`
                : m?.phase === `failed` || m?.phase === `cancelled`
                  ? `Retry installation`
                  : P
                    ? `Install managed runtime`
                    : `Install Antigravity`,
            })
          : null,
    ae;
  t[29] === ie
    ? (ae = t[30])
    : ((ae = (0, $.jsx)(`div`, { className: `col-start-2 row-start-1 grid`, children: ie })),
      (t[29] = ie),
      (t[30] = ae));
  let Y;
  t[31] !== I || t[32] !== D || t[33] !== A || t[34] !== m?.canRemove || t[35] !== B
    ? ((Y =
        m?.canRemove && !A
          ? (0, $.jsxs)(k, {
              children: [
                (0, $.jsx)(l, {
                  render: (0, $.jsx)(E, {
                    size: `icon-sm`,
                    variant: `ghost`,
                    className: `col-start-1 row-start-1`,
                    "aria-label": `Remove downloaded runtime`,
                    disabled: I || D,
                    onClick: () => void B(),
                  }),
                  children: (0, $.jsx)(c, { className: `size-3.5` }),
                }),
                (0, $.jsx)(O, { children: `Remove downloaded runtime` }),
              ],
            })
          : null),
      (t[31] = I),
      (t[32] = D),
      (t[33] = A),
      (t[34] = m?.canRemove),
      (t[35] = B),
      (t[36] = Y))
    : (Y = t[36]);
  let X;
  t[37] !== ae || t[38] !== Y
    ? ((X = (0, $.jsxs)(`div`, {
        className: `grid min-h-7 grid-cols-[1.75rem_minmax(0,1fr)] gap-2`,
        children: [ae, Y],
      })),
      (t[37] = ae),
      (t[38] = Y),
      (t[39] = X))
    : (X = t[39]);
  let Z;
  t[40] !== W || t[41] !== K || t[42] !== q || t[43] !== X
    ? ((Z = (0, $.jsxs)(`div`, {
        className: `flex w-full min-w-0 flex-col gap-2 @min-[32rem]/settings-row:w-56 @min-[32rem]/settings-row:text-right`,
        children: [W, K, q, X],
      })),
      (t[40] = W),
      (t[41] = K),
      (t[42] = q),
      (t[43] = X),
      (t[44] = Z))
    : (Z = t[44]);
  let oe;
  t[45] !== Z || t[46] !== U
    ? ((oe = (0, $.jsx)(wt, {
        title: `Runtime`,
        className: `@max-lg/setup:[&>div:first-child]:flex @max-lg/setup:[&>div:first-child]:items-stretch @max-lg/setup:[&>div:first-child]:gap-3`,
        description: `Install and manage Antigravity.`,
        status: U,
        control: Z,
      })),
      (t[45] = Z),
      (t[46] = U),
      (t[47] = oe))
    : (oe = t[47]);
  let se;
  t[48] !== n || t[49] !== r || t[50] !== i || t[51] !== a
    ? ((se = (0, $.jsx)(Zt, {
        environmentId: n,
        environmentLabel: r,
        instanceId: i,
        provider: a,
        readOnly: !1,
      })),
      (t[48] = n),
      (t[49] = r),
      (t[50] = i),
      (t[51] = a),
      (t[52] = se))
    : (se = t[52]);
  let ce;
  t[53] !== d || t[54] !== C || t[55] !== f || t[56] !== F
    ? ((ce =
        C || F
          ? (0, $.jsxs)(`div`, {
              className: `grid gap-2 px-3 py-3 sm:px-4`,
              children: [
                (0, $.jsx)(`p`, {
                  role: `alert`,
                  className: `text-destructive [overflow-wrap:anywhere]`,
                  children: C ?? F,
                }),
                F
                  ? (0, $.jsx)(E, {
                      size: `sm`,
                      variant: `outline`,
                      className: `w-fit`,
                      onClick: () => {
                        (d.refresh(), f.refresh());
                      },
                      children: `Retry setup status`,
                    })
                  : null,
              ],
            })
          : null),
      (t[53] = d),
      (t[54] = C),
      (t[55] = f),
      (t[56] = F),
      (t[57] = ce))
    : (ce = t[57]);
  let ue;
  return (
    t[58] !== oe || t[59] !== se || t[60] !== ce || t[61] !== V
      ? ((ue = (0, $.jsxs)(`div`, {
          className: `divide-y divide-border/50`,
          children: [V, oe, se, ce],
        })),
        (t[58] = oe),
        (t[59] = se),
        (t[60] = ce),
        (t[61] = V),
        (t[62] = ue))
      : (ue = t[62]),
    ue
  );
}
function gn(e) {
  return e.displayName?.trim() || F.get(e.driver)?.label || String(e.driver);
}
async function _n(e, t = ``) {
  let n = `${e}\nIts saved settings, including any custom binary path, will be removed.${t}`,
    r = await re(() => le().dialogs.confirm(n, { variant: `destructive` }));
  return r._tag === `Success` && r.value;
}
function vn(e, t) {
  let n = new Set(e),
    r = new Set(t.map((e) => e.trim()).filter(Boolean));
  return [...new Set([...n, ...r])]
    .filter((e) => n.has(e) !== r.has(e))
    .map((e) => ({ model: e, selected: r.has(e) }));
}
function yn(e, t) {
  if (typeof e != `object` || !e) return null;
  let n = e[t];
  return typeof n == `string` && n.trim().length > 0 ? n.trim() : null;
}
var bn = F.definitions.map((e) => ({
  provider: e.driverKind,
  hasDefaultInstance: e.hasDefaultInstance !== !1,
}));
function xn(e) {
  return typeof e != `object` || !e || !(`binaryPath` in e)
    ? ``
    : typeof e.binaryPath == `string`
      ? e.binaryPath.trim()
      : ``;
}
function Sn(e) {
  let t = (0, Qt.c)(6),
    { environmentId: n } = e,
    r = d(J.providersValueAtom(n)) ?? Y,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = r.length > 0 ? r.reduce(Cn, r[0].checkedAt) : null), (t[0] = r), (t[1] = i));
  let a = Ue(i);
  if (a.status === `missing`) return null;
  if (a.status === `invalid`) {
    let e;
    return (
      t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(`span`, { children: `Checked unavailable` })), (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  let o;
  return (
    t[3] !== a.suffix || t[4] !== a.value
      ? ((o = (0, $.jsx)(`span`, {
          children: a.suffix
            ? (0, $.jsxs)($.Fragment, {
                children: [
                  `Checked `,
                  (0, $.jsx)(`span`, { className: `font-mono tabular-nums`, children: a.value }),
                  ` `,
                  a.suffix,
                ],
              })
            : (0, $.jsxs)($.Fragment, { children: [`Checked `, a.value] }),
        })),
        (t[3] = a.suffix),
        (t[4] = a.value),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
function Cn(e, t) {
  return t.checkedAt > e ? t.checkedAt : e;
}
function wn(e) {
  return e.entry.target._tag === `PrimaryConnectionTarget`
    ? `Primary device`
    : e.relayManaged
      ? `T3 Connect`
      : e.entry.target._tag === `SshConnectionTarget`
        ? `SSH`
        : Z(e.entry.target)
          ? `Local device`
          : (e.displayUrl ?? `Remote device`);
}
var Tn = `@min-[48rem]/providers:h-[min(44rem,calc(100dvh-11rem))] @min-[48rem]/providers:min-h-[32rem]`;
function En(e) {
  let t = (0, Qt.c)(22),
    { deviceTabs: n, icon: r, title: i, description: a, children: o } = e,
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = We(`providers`)), (t[0] = s))
    : (s = t[0]);
  let c;
  t[1] === n
    ? (c = t[2])
    : ((c = n
        ? (0, $.jsx)(`div`, {
            className: `flex min-h-11 min-w-0 items-center px-3 sm:px-4`,
            children: n,
          })
        : null),
      (t[1] = n),
      (t[2] = c));
  let l;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = K(Tn, `scrollbar-gutter-both flex overflow-x-hidden overflow-y-auto`)), (t[3] = l))
    : (l = t[3]);
  let u;
  t[4] === r
    ? (u = t[5])
    : ((u = (0, $.jsx)(Le, { variant: `icon`, children: r })), (t[4] = r), (t[5] = u));
  let d;
  t[6] === i ? (d = t[7]) : ((d = (0, $.jsx)(Be, { children: i })), (t[6] = i), (t[7] = d));
  let f;
  t[8] === a ? (f = t[9]) : ((f = (0, $.jsx)(Ve, { children: a })), (t[8] = a), (t[9] = f));
  let p;
  t[10] !== d || t[11] !== f
    ? ((p = (0, $.jsxs)(Re, { children: [d, f] })), (t[10] = d), (t[11] = f), (t[12] = p))
    : (p = t[12]);
  let m;
  t[13] === o
    ? (m = t[14])
    : ((m = o ? (0, $.jsx)(ze, { className: `max-w-xl`, children: o }) : null),
      (t[13] = o),
      (t[14] = m));
  let h;
  t[15] !== u || t[16] !== p || t[17] !== m
    ? ((h = (0, $.jsx)(Ct, {
        divided: !1,
        className: l,
        children: (0, $.jsxs)(He, { children: [u, p, m] }),
      })),
      (t[15] = u),
      (t[16] = p),
      (t[17] = m),
      (t[18] = h))
    : (h = t[18]);
  let g;
  return (
    t[19] !== c || t[20] !== h
      ? ((g = (0, $.jsxs)(kt, { ...s, variant: `plain`, children: [c, h] })),
        (t[19] = c),
        (t[20] = h),
        (t[21] = g))
      : (g = t[21]),
    g
  );
}
function Dn(e) {
  let t = (0, Qt.c)(18),
    { environment: n, access: r, deviceTabs: i } = e,
    a = r.kind === `loading`,
    o = a
      ? `Loading provider settings`
      : r.kind === `error`
        ? `Could not connect to this device`
        : `Provider settings are unavailable`,
    s;
  t[0] !== r.reason || t[1] !== n.connection || t[2] !== n.label || t[3] !== a
    ? ((s = a
        ? r.reason === `permissions`
          ? `Checking what this session is allowed to change.`
          : `Waiting for ${n.label}'s configuration.`
        : X(n.connection)),
      (t[0] = r.reason),
      (t[1] = n.connection),
      (t[2] = n.label),
      (t[3] = a),
      (t[4] = s))
    : (s = t[4]);
  let c = s,
    l = a ? null : n.connection.error,
    u;
  t[5] === n.serverConfig
    ? (u = t[6])
    : ((u = D(n.serverConfig)), (t[5] = n.serverConfig), (t[6] = u));
  let d;
  t[7] === u ? (d = t[8]) : ((d = (0, $.jsx)(Xe, { kind: u })), (t[7] = u), (t[8] = d));
  let f;
  t[9] !== n.environmentId || t[10] !== l
    ? ((f = l
        ? (0, $.jsx)(
            Gt,
            {
              text: l,
              className: `w-full text-left font-mono text-xs leading-relaxed text-muted-foreground`,
            },
            n.environmentId,
          )
        : null),
      (t[9] = n.environmentId),
      (t[10] = l),
      (t[11] = f))
    : (f = t[11]);
  let p;
  return (
    t[12] !== c || t[13] !== i || t[14] !== d || t[15] !== f || t[16] !== o
      ? ((p = (0, $.jsx)(En, { deviceTabs: i, icon: d, title: o, description: c, children: f })),
        (t[12] = c),
        (t[13] = i),
        (t[14] = d),
        (t[15] = f),
        (t[16] = o),
        (t[17] = p))
      : (p = t[17]),
    p
  );
}
function On(e) {
  let t = (0, Qt.c)(3),
    n = `${e.environmentId ?? ``}:${e.instanceId ?? ``}`,
    r;
  return (
    t[0] !== n || t[1] !== e
      ? ((r = (0, $.jsx)(Et, {
          className: `@container/providers gap-8`,
          children: (0, $.jsx)(kn, { ...e }, n),
        })),
        (t[0] = n),
        (t[1] = e),
        (t[2] = r))
      : (r = t[2]),
    r
  );
}
function kn(e) {
  let t = (0, Qt.c)(17),
    { environments: n, isReady: r } = ve(),
    i = ye(),
    a = Tt(),
    o = rt(n, i, e.environmentIds),
    [s, c] = (0, Q.useState)(e.environmentId ?? i),
    l =
      e.environmentId !== void 0 &&
      s === e.environmentId &&
      !o.some((t) => t.environmentId === e.environmentId),
    u = e.scoped || l ? e.environmentId : tt(o, s, i),
    d = o.find((e) => e.environmentId === u) ?? null,
    f =
      d !== null &&
      $e({ connectionPhase: d.connection.phase, hasServerConfig: d.serverConfig !== null }),
    p = o.find(jn)?.environmentId,
    m;
  (e.scoped ||
    (a !== We(`provider-health-check-interval`).id && a !== We(`usage-providers`).id) ||
    f ||
    p === void 0 ||
    (m = p),
    m !== void 0 && m !== s && c(m));
  let h = o.length === 1 && o[0]?.entry.target._tag === `PrimaryConnectionTarget`,
    g =
      !e.scoped && !h && o.length > 0
        ? (0, $.jsx)(je, {
            radius: `none`,
            hideScrollbars: !0,
            scrollFade: !0,
            className: `h-11 min-w-0 flex-1`,
            children: (0, $.jsx)(dt, {
              "aria-label": `Devices`,
              variant: `segmented`,
              className: `my-2`,
              value: u ? [u] : [],
              onValueChange: (e) => {
                let t = o.find((t) => t.environmentId === e[0]);
                t && c(t.environmentId);
              },
              children: o.map(An),
            }),
          })
        : null,
    _;
  t[0] !== g || t[1] !== l
    ? ((_ = l
        ? (0, $.jsx)(En, {
            deviceTabs: g,
            icon: (0, $.jsx)(Xe, { kind: D(null) }),
            title: `Device unavailable`,
            description: `Reconnect this device to set up its provider, or select another device.`,
          })
        : null),
      (t[0] = g),
      (t[1] = l),
      (t[2] = _))
    : (_ = t[2]);
  let v;
  t[3] !== r || t[4] !== o.length || t[5] !== l
    ? ((v =
        o.length === 0 && !l
          ? (0, $.jsx)(En, {
              icon: (0, $.jsx)(Xe, { kind: D(null) }),
              title: r ? `No connected devices` : `Loading devices`,
              description: r
                ? `Connect an execution environment before configuring providers.`
                : `Reading connected execution environments.`,
            })
          : null),
      (t[3] = r),
      (t[4] = o.length),
      (t[5] = l),
      (t[6] = v))
    : (v = t[6]);
  let y;
  t[7] !== g ||
  t[8] !== d ||
  t[9] !== e.environmentId ||
  t[10] !== e.instanceId ||
  t[11] !== e.projectIds
    ? ((y = d
        ? (0, $.jsx)(
            Mn,
            {
              environment: d,
              deviceTabs: g,
              targetInstanceId:
                e.environmentId === void 0 || d.environmentId === e.environmentId
                  ? e.instanceId
                  : void 0,
              projectIds: e.projectIds ?? [],
            },
            d.environmentId,
          )
        : null),
      (t[7] = g),
      (t[8] = d),
      (t[9] = e.environmentId),
      (t[10] = e.instanceId),
      (t[11] = e.projectIds),
      (t[12] = y))
    : (y = t[12]);
  let b;
  return (
    t[13] !== _ || t[14] !== v || t[15] !== y
      ? ((b = (0, $.jsxs)($.Fragment, { children: [_, v, y] })),
        (t[13] = _),
        (t[14] = v),
        (t[15] = y),
        (t[16] = b))
      : (b = t[16]),
    b
  );
}
function An(e) {
  let t = D(e.serverConfig),
    n = wn(e),
    r = X(e.connection);
  return (0, $.jsxs)(
    k,
    {
      children: [
        (0, $.jsx)(l, {
          render: (0, $.jsxs)(pt, {
            value: e.environmentId,
            children: [
              (0, $.jsx)(Xe, { kind: t, className: `size-3.5 shrink-0`, "aria-hidden": !0 }),
              (0, $.jsx)(`span`, { className: `max-w-40 truncate`, children: e.label }),
              e.connection.phase === `connected`
                ? null
                : (0, $.jsx)(ot, {
                    dotClassName: it(e.connection.phase),
                    pingClassName: at(e.connection.phase),
                  }),
              (0, $.jsxs)(`span`, { className: `sr-only`, children: [n, `, `, r] }),
            ],
          }),
        }),
        (0, $.jsxs)(O, { side: `top`, children: [n, ` · `, r] }),
      ],
    },
    e.environmentId,
  );
}
function jn(e) {
  return $e({ connectionPhase: e.connection.phase, hasServerConfig: e.serverConfig !== null });
}
function Mn(e) {
  let t = (0, Qt.c)(10),
    { environment: n, deviceTabs: r, targetInstanceId: i, projectIds: a } = e,
    o = fe(n.environmentId),
    s;
  t[0] !== o.data || t[1] !== o.hasError || t[2] !== o.isPending
    ? ((s = Qe({ session: o.data, isPending: o.isPending, hasError: o.hasError })),
      (t[0] = o.data),
      (t[1] = o.hasError),
      (t[2] = o.isPending),
      (t[3] = s))
    : (s = t[3]);
  let c = s,
    l;
  return (
    t[4] !== r || t[5] !== n || t[6] !== c || t[7] !== a || t[8] !== i
      ? ((l = (0, $.jsx)(Nn, {
          environment: n,
          operateAccess: c,
          deviceTabs: r,
          targetInstanceId: i,
          projectIds: a,
        })),
        (t[4] = r),
        (t[5] = n),
        (t[6] = c),
        (t[7] = a),
        (t[8] = i),
        (t[9] = l))
      : (l = t[9]),
    l
  );
}
function Nn(e) {
  let t = (0, Qt.c)(15),
    { environment: n, operateAccess: r, deviceTabs: i, targetInstanceId: a, projectIds: o } = e,
    s = n.serverConfig !== null,
    c;
  t[0] !== n.connection.phase || t[1] !== r || t[2] !== s
    ? ((c = nt({ connectionPhase: n.connection.phase, hasServerConfig: s, operateAccess: r })),
      (t[0] = n.connection.phase),
      (t[1] = r),
      (t[2] = s),
      (t[3] = c))
    : (c = t[3]);
  let l = c;
  if (l.kind !== `editable` && l.kind !== `read-only`) {
    let e;
    return (
      t[4] !== l || t[5] !== i || t[6] !== n
        ? ((e = (0, $.jsx)(Dn, { environment: n, access: l, deviceTabs: i })),
          (t[4] = l),
          (t[5] = i),
          (t[6] = n),
          (t[7] = e))
        : (e = t[7]),
      e
    );
  }
  let u = l.kind === `read-only`,
    d;
  return (
    t[8] !== i ||
    t[9] !== n.environmentId ||
    t[10] !== n.label ||
    t[11] !== o ||
    t[12] !== u ||
    t[13] !== a
      ? ((d = (0, $.jsx)(In, {
          environmentId: n.environmentId,
          environmentLabel: n.label,
          readOnly: u,
          deviceTabs: i,
          targetInstanceId: a,
          projectIds: o,
        })),
        (t[8] = i),
        (t[9] = n.environmentId),
        (t[10] = n.label),
        (t[11] = o),
        (t[12] = u),
        (t[13] = a),
        (t[14] = d))
      : (d = t[14]),
    d
  );
}
var Pn = [],
  Fn = [];
function In(e) {
  let t = (0, Qt.c)(137),
    {
      environmentId: n,
      environmentLabel: r,
      readOnly: i,
      deviceTabs: a,
      targetInstanceId: s,
      projectIds: c,
    } = e,
    u = i !== void 0 && i,
    p = c === void 0 ? Pn : c,
    m = Se(n),
    h = Ze(n),
    g = !u && h?.limits?.providers?.allowedDrivers?.length !== 0,
    _ = ue(n, ne),
    v = ue(n, j),
    b = be(n),
    C = Ce(n),
    D = _e(n),
    P = xe(n),
    F;
  t[0] === n ? (F = t[1]) : ((F = ae(n)), (t[0] = n), (t[1] = F));
  let R = d(F),
    ee;
  t[2] === n ? (ee = t[3]) : ((ee = J.configValueAtom(n)), (t[2] = n), (t[3] = ee));
  let z = d(ee, Hn),
    B;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = { reportFailure: !1 }), (t[4] = B))
    : (B = t[4]);
  let te = me(J.refreshProviders, B),
    V;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = { reportFailure: !1 }), (t[5] = V))
    : (V = t[5]);
  let H = me(J.updateProvider, V),
    U;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = { reportFailure: !1 }), (t[6] = U))
    : (U = t[6]);
  let W = me(J.uninstallAcpRegistryManagedBinary, U),
    q;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = { reportFailure: !1 }), (t[7] = q))
    : (q = t[7]);
  let re = me(J.acceptAcpRegistryUrlAuth, q),
    [Y, X] = (0, Q.useState)(!1),
    [Z, se] = (0, Q.useState)(!1),
    [le, fe] = (0, Q.useState)(s ?? null),
    [pe, ve] = (0, Q.useState)(Vn),
    ye = (0, Q.useRef)(!1),
    we;
  t[8] === Symbol.for(`react.memo_cache_sentinel`) ? ((we = new Set()), (t[8] = we)) : (we = t[8]);
  let Te = (0, Q.useRef)(we),
    Ee;
  t[9] !== re || t[10] !== n
    ? ((Ee = (e, t) => {
        re({ environmentId: n, input: { instanceId: e, elicitationId: t.elicitationId } }).then(Bn);
      }),
      (t[9] = re),
      (t[10] = n),
      (t[11] = Ee))
    : (Ee = t[11]);
  let De = he(Ee),
    Oe;
  t[12] === R
    ? (Oe = t[13])
    : ((Oe = (e) => e.provider !== `cursor` || R.some(zn)), (t[12] = R), (t[13] = Oe));
  let ke = bn.filter(Oe),
    Ae,
    Me,
    Ne;
  if (t[14] !== m) {
    Me = x(m);
    let e = T(Me.profile).providerHealthRefreshInterval;
    ((Ae = Ke(Me.providerHealthRefreshInterval)),
      (Ne = Ke(e)),
      (t[14] = m),
      (t[15] = Ae),
      (t[16] = Me),
      (t[17] = Ne));
  } else ((Ae = t[15]), (Me = t[16]), (Ne = t[17]));
  let Pe = Ne,
    Fe;
  t[18] !== n || t[19] !== te
    ? ((Fe = () => {
        !ye.current &&
          de(n, `orchestration:read`) &&
          ((ye.current = !0),
          X(!0),
          (async () => {
            let e = await te({ environmentId: n, input: { refreshModels: !0, reloadSecrets: !0 } });
            ((ye.current = !1),
              X(!1),
              e._tag === `Failure` &&
                !N(e) &&
                console.warn(`Failed to refresh providers`, {
                  operation: `refresh-providers`,
                  environmentId: n,
                  ...I(w(e)),
                }));
          })());
      }),
      (t[18] = n),
      (t[19] = te),
      (t[20] = Fe))
    : (Fe = t[20]);
  let Ie = Fe,
    Le;
  t[21] !== n || t[22] !== H
    ? ((Le = async (e, t) => {
        if (!de(n, `providers:manage`) || Te.current.has(e.instanceId)) return;
        (Te.current.add(e.instanceId), ve((t) => new Set(t).add(e.instanceId)));
        let r = await H({
          environmentId: n,
          input: {
            provider: e.driver,
            instanceId: e.instanceId,
            ...(t ? { targetVersion: t } : {}),
          },
        });
        if (r._tag === `Failure` && !N(r)) {
          let t = w(r);
          ce.add(
            ge({
              type: `error`,
              title: `Could not update ${L[e.driver] ?? e.driver}`,
              description:
                t instanceof Error
                  ? t.message
                  : `The provider update command could not be started.`,
            }),
          );
        }
        (Te.current.delete(e.instanceId),
          ve((t) => {
            if (!t.has(e.instanceId)) return t;
            let n = new Set(t);
            return (n.delete(e.instanceId), n);
          }));
      }),
      (t[21] = n),
      (t[22] = H),
      (t[23] = Le))
    : (Le = t[23]);
  let Re = he(Le),
    ze = new Map(),
    Be;
  t[24] === m.providerInstances
    ? (Be = t[25])
    : ((Be = m.providerInstances ?? {}), (t[24] = m.providerInstances), (t[25] = Be));
  for (let [e, t] of Object.entries(Be)) {
    let n = t.driver,
      r = ze.get(n) ?? [];
    (r.push([e, t]), ze.set(n, r));
  }
  let Ve = new Set(ke.map(Rn)),
    He = [],
    Ue = new Set(ke.map(Ln));
  for (let e of ke) {
    let t = e.provider,
      n = ie(t),
      r = m.providerInstances?.[n],
      i = r !== void 0;
    (e.hasDefaultInstance || r !== void 0) &&
      (t === `codex` || t === `claudeAgent` || i || S(r ?? { driver: t }) || n === s) &&
      He.push({ instanceId: n, explicitInstance: r, driver: t, isDefault: !0, isDirty: i });
    for (let [t, r] of ze.get(e.provider) ?? [])
      t !== n && He.push({ instanceId: t, explicitInstance: r, driver: r.driver, isDefault: !1 });
  }
  for (let [e, t] of ze)
    if (!Ue.has(e))
      for (let [e, n] of t)
        He.push({
          instanceId: e,
          explicitInstance: n,
          driver: n.driver,
          isDefault: Ve.has(String(e)),
        });
  let Xe = s !== void 0 && le === s && !He.some((e) => e.instanceId === s),
    Qe = He.find((e) => e.instanceId === le) ?? (Xe ? null : (He[0] ?? null)),
    $e;
  t[26] !== P || t[27] !== m
    ? (($e = async (e, t, n) => {
        let { providerInstances: r, ...i } = Ge({
            settings: m,
            instanceId: e,
            instance: t,
            textGenerationModelSelection: n,
          }),
          a = await P({ operation: `upsert`, instanceId: e, instance: t }, i);
        if (a._tag === `Failure` && !N(a)) {
          let e = w(a);
          ce.add({
            type: `error`,
            title: `Could not update provider instance`,
            description: e instanceof Error ? e.message : `The settings update failed.`,
          });
        }
        return a._tag !== `Failure`;
      }),
      (t[26] = P),
      (t[27] = m),
      (t[28] = $e))
    : ($e = t[28]);
  let tt = $e,
    nt;
  t[29] !== n || t[30] !== tt || t[31] !== R || t[32] !== m
    ? ((nt = (e, t, r) => {
        let i = r.enabled === !1 && S(t) && G(m, R).instanceId === e && de(n, `settings:write`);
        return tt(e, r, i ? f.textGenerationModelSelection : void 0);
      }),
      (t[29] = n),
      (t[30] = tt),
      (t[31] = R),
      (t[32] = m),
      (t[33] = nt))
    : (nt = t[33]);
  let rt = he(nt),
    it;
  t[34] === tt ? (it = t[35]) : ((it = (e, t) => tt(e, t)), (t[34] = tt), (t[35] = it));
  let at = he(it),
    ot;
  t[36] !== n || t[37] !== P || t[38] !== W
    ? ((ot = async (e, t) => {
        if (!(await _n(`Remove the ${gn(t)} provider instance?`))) return;
        let r = await P({ operation: `remove`, instanceId: e });
        if (r._tag === `Failure`) {
          let e = w(r);
          ce.add({
            type: `error`,
            title: `Could not delete provider instance`,
            description: e instanceof Error ? e.message : `The settings update failed.`,
          });
          return;
        }
        if (t.driver !== M.make(`acpRegistry`) || yn(t.config, `source`) === `local`) return;
        let i = yn(t.config, `agentId`);
        if (i === null) return;
        let a = await W({ environmentId: n, input: { agentId: i } });
        if (a._tag === `Failure` && !N(a)) {
          let e = w(a);
          ce.add({
            type: `warning`,
            title: `Provider deleted, but managed files remain`,
            description: e instanceof Error ? e.message : `Managed binary cleanup failed.`,
          });
        }
      }),
      (t[36] = n),
      (t[37] = P),
      (t[38] = W),
      (t[39] = ot))
    : (ot = t[39]);
  let st = he(ot),
    lt;
  t[40] !== P || t[41] !== m.providerInstances
    ? ((lt = async (e) => {
        let t = ie(e),
          n = m.providerInstances?.[t] ?? { driver: e },
          r = S(n) && !S({ driver: e });
        if (
          !(await _n(
            `Reset the ${gn(n)} provider to its defaults?`,
            r ? ` It will also be turned off.` : ``,
          ))
        )
          return;
        let i = await P({ operation: `remove`, instanceId: t });
        if (i._tag === `Failure` && !N(i)) {
          let e = w(i);
          ce.add({
            type: `error`,
            title: `Could not reset provider instance`,
            description: e instanceof Error ? e.message : `The settings update failed.`,
          });
        }
      }),
      (t[40] = P),
      (t[41] = m.providerInstances),
      (t[42] = lt))
    : (lt = t[42]);
  let ut = he(lt),
    dt;
  t[43] !== p || t[44] !== m || t[45] !== b
    ? ((dt = (e, t) => {
        b({ projectSettingsOverrides: et(m, p, e, t) });
      }),
      (t[43] = p),
      (t[44] = m),
      (t[45] = b),
      (t[46] = dt))
    : (dt = t[46]);
  let ft = he(dt),
    pt = he(C),
    mt = he(D),
    ht;
  t[47] !== De ||
  t[48] !== st ||
  t[49] !== at ||
  t[50] !== ut ||
  t[51] !== Re ||
  t[52] !== mt ||
  t[53] !== pt ||
  t[54] !== rt ||
  t[55] !== ft
    ? ((ht = {
        acceptUrlAuthentication: De,
        runProviderUpdate: Re,
        updateInstance: rt,
        enableInstance: at,
        deleteInstance: st,
        resetDefaultInstance: ut,
        writeProjectOverride: ft,
        updateModelPreferences: pt,
        toggleModelFavorite: mt,
        selectInstance: fe,
      }),
      (t[47] = De),
      (t[48] = st),
      (t[49] = at),
      (t[50] = ut),
      (t[51] = Re),
      (t[52] = mt),
      (t[53] = pt),
      (t[54] = rt),
      (t[55] = ft),
      (t[56] = ht))
    : (ht = t[56]);
  let gt = ht,
    _t = m.favorites.length > 0 ? m.favorites : Fn,
    vt = p[0],
    yt = (e, t) => {
      let i = vt !== void 0 && z;
      return (0, $.jsx)(
        Wn,
        {
          environmentId: n,
          environmentLabel: r,
          instanceId: e.instanceId,
          driver: e.driver,
          explicitInstance: e.explicitInstance,
          isDefault: e.isDefault,
          isDirty: e.isDirty === !0,
          mode: t,
          selected: t === `list` && Qe?.instanceId === e.instanceId,
          readOnly: u,
          canWriteSettings: _,
          liveProvider: R.find((t) => t.instanceId === e.instanceId),
          isUpdateDispatching: pe.has(e.instanceId),
          showProjectOverride: i,
          projectOverrideValue: i
            ? m.projectSettingsOverrides[vt]?.providerInstances?.[e.instanceId]?.enabled
            : void 0,
          projectOverrideEffectiveEnabled: i ? A(m, vt, e.instanceId) : !1,
          modelPreferences: m.providerModelPreferences?.[e.instanceId],
          favorites: _t,
          actions: gt,
        },
        e.instanceId,
      );
    },
    bt;
  t[57] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((bt = We(`providers`)), (t[57] = bt))
    : (bt = t[57]);
  let xt;
  t[58] === g
    ? (xt = t[59])
    : ((xt = g
        ? (0, $.jsxs)(k, {
            children: [
              (0, $.jsx)(l, {
                render: (0, $.jsx)(E, {
                  size: `icon-xs`,
                  variant: `ghost-muted`,
                  onClick: () => se(!0),
                  "aria-label": `Add provider`,
                  children: (0, $.jsx)(o, {}),
                }),
              }),
              (0, $.jsx)(O, { side: `top`, children: `Add provider` }),
            ],
          })
        : null),
      (t[58] = g),
      (t[59] = xt));
  let St;
  t[60] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((St = (0, $.jsx)(ct, {})), (t[60] = St))
    : (St = t[60]);
  let Tt = Y || !v,
    Et;
  t[61] === Ie ? (Et = t[62]) : ((Et = () => void Ie()), (t[61] = Ie), (t[62] = Et));
  let Dt;
  t[63] === Y
    ? (Dt = t[64])
    : ((Dt = (0, $.jsx)(oe, { refreshing: Y })), (t[63] = Y), (t[64] = Dt));
  let jt;
  t[65] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((jt = (0, $.jsx)(`span`, { className: `sr-only`, children: `Refresh provider status` })),
      (t[65] = jt))
    : (jt = t[65]);
  let Mt;
  t[66] !== n || t[67] !== Y
    ? ((Mt = Y ? `Refreshing providers` : (0, $.jsx)(Sn, { environmentId: n })),
      (t[66] = n),
      (t[67] = Y),
      (t[68] = Mt))
    : (Mt = t[68]);
  let Nt;
  t[69] === Mt
    ? (Nt = t[70])
    : ((Nt = (0, $.jsx)(`span`, { className: `hidden min-w-0 truncate sm:inline`, children: Mt })),
      (t[69] = Mt),
      (t[70] = Nt));
  let Pt;
  t[71] !== Y || t[72] !== Tt || t[73] !== Et || t[74] !== Dt || t[75] !== Nt
    ? ((Pt = (0, $.jsx)(l, {
        render: (0, $.jsxs)(E, {
          size: `xs`,
          variant: `ghost-muted`,
          disabled: Tt,
          "aria-busy": Y,
          onClick: Et,
          children: [Dt, jt, Nt],
        }),
      })),
      (t[71] = Y),
      (t[72] = Tt),
      (t[73] = Et),
      (t[74] = Dt),
      (t[75] = Nt),
      (t[76] = Pt))
    : (Pt = t[76]);
  let Ft;
  t[77] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ft = (0, $.jsx)(O, { side: `top`, children: `Refresh provider status` })), (t[77] = Ft))
    : (Ft = t[77]);
  let It;
  t[78] === Pt
    ? (It = t[79])
    : ((It = (0, $.jsxs)(`div`, {
        className: `-me-2 flex min-w-0 items-center gap-2`,
        children: [St, (0, $.jsxs)(k, { children: [Pt, Ft] })],
      })),
      (t[78] = Pt),
      (t[79] = It));
  let Lt;
  t[80] === a
    ? (Lt = t[81])
    : ((Lt = a
        ? (0, $.jsx)(`div`, {
            className: `flex min-h-11 min-w-0 items-center gap-2 px-3 sm:px-4`,
            children: a,
          })
        : null),
      (t[80] = a),
      (t[81] = Lt));
  let Rt;
  t[82] !== r || t[83] !== u
    ? ((Rt = u
        ? (0, $.jsx)(Ct, {
            divided: !1,
            className: `overflow-hidden`,
            children: (0, $.jsx)(wt, {
              title: `Limited permissions`,
              description: `This session can view ${r}'s providers but can't change their settings.`,
            }),
          })
        : null),
      (t[82] = r),
      (t[83] = u),
      (t[84] = Rt))
    : (Rt = t[84]);
  let zt;
  t[85] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((zt = K(
        Tn,
        `overflow-hidden @min-[48rem]/providers:grid @min-[48rem]/providers:grid-cols-[17rem_minmax(0,1fr)]`,
      )),
      (t[85] = zt))
    : (zt = t[85]);
  let Bt;
  t[86] === g
    ? (Bt = t[87])
    : ((Bt = g
        ? (0, $.jsxs)(`button`, {
            type: `button`,
            className: `flex w-full cursor-pointer items-center gap-3 px-3 py-3 text-left text-sm text-muted-foreground transition-colors outline-none hover:bg-muted/25 hover:text-foreground focus-visible:bg-muted/25 focus-visible:text-foreground sm:px-4`,
            onClick: () => se(!0),
            children: [(0, $.jsx)(o, { className: `size-4 shrink-0` }), `Add provider`],
          })
        : null),
      (t[86] = g),
      (t[87] = Bt));
  let Vt = Qe
      ? (0, $.jsx)(je, {
          scrollFade: !0,
          chainVerticalScroll: !0,
          className: `@min-[48rem]/providers:h-full`,
          children: (0, $.jsx)(`div`, { className: `space-y-6 py-4`, children: yt(Qe, `editor`) }),
        })
      : (0, $.jsx)(`div`, {
          className: `p-6 text-sm text-muted-foreground`,
          children: Xe
            ? `This provider instance is no longer available on this device.`
            : `No providers configured.`,
        }),
    Ht;
  t[88] === Vt
    ? (Ht = t[89])
    : ((Ht = (0, $.jsx)(`div`, {
        "data-provider-detail": !0,
        className: `min-w-0 @min-[48rem]/providers:min-h-0`,
        children: Vt,
      })),
      (t[88] = Vt),
      (t[89] = Ht));
  let Ut;
  t[90] !== n || t[91] !== r || t[92] !== u || t[93] !== m.usageLimitSources
    ? ((Ut = (0, $.jsx)(
        dn,
        { environmentId: n, environmentLabel: r, sources: m.usageLimitSources, readOnly: u },
        n,
      )),
      (t[90] = n),
      (t[91] = r),
      (t[92] = u),
      (t[93] = m.usageLimitSources),
      (t[94] = Ut))
    : (Ut = t[94]);
  let Wt;
  t[95] !== n ||
  t[96] !== r ||
  t[97] !== h?.limits?.providers?.allowedDrivers ||
  t[98] !== u ||
  t[99] !== R
    ? ((Wt =
        h?.limits?.providers?.allowedDrivers === void 0
          ? (0, $.jsx)(
              en,
              { environmentId: n, environmentLabel: r, providers: R, readOnly: u },
              `text-generators:${n}`,
            )
          : null),
      (t[95] = n),
      (t[96] = r),
      (t[97] = h?.limits?.providers?.allowedDrivers),
      (t[98] = u),
      (t[99] = R),
      (t[100] = Wt))
    : (Wt = t[100]);
  let Gt;
  t[101] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Gt = We(`provider-health-check-interval`)), (t[101] = Gt))
    : (Gt = t[101]);
  let Kt = Gt.id,
    qt;
  t[102] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((qt = We(`provider-health-check-interval`)), (t[102] = qt))
    : (qt = t[102]);
  let Jt;
  t[103] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Jt = (0, $.jsxs)(`span`, {
        className: `inline-flex items-center gap-1.5`,
        children: [
          qt.title,
          (0, $.jsx)(At, {
            children: `This interval is configured here, then the shared Background activity policy decides whether provider probes may run when the timer fires. Custom intervals appear as Advanced in Maintenance settings.`,
          }),
        ],
      })),
      (t[103] = Jt))
    : (Jt = t[103]);
  let Yt;
  t[104] !== _ ||
  t[105] !== Pe ||
  t[106] !== Ae ||
  t[107] !== Me ||
  t[108] !== m.backgroundActivity ||
  t[109] !== b
    ? ((Yt =
        Ae === Pe
          ? null
          : (0, $.jsx)(`span`, {
              inert: !_,
              className: _ ? void 0 : `opacity-50`,
              children: (0, $.jsx)(Ot, {
                label: `provider health check interval`,
                onClick: () =>
                  b(Ye(m.backgroundActivity, Me, { providerHealthRefreshInterval: void 0 })),
              }),
            })),
      (t[104] = _),
      (t[105] = Pe),
      (t[106] = Ae),
      (t[107] = Me),
      (t[108] = m.backgroundActivity),
      (t[109] = b),
      (t[110] = Yt))
    : (Yt = t[110]);
  let Zt = !_,
    $t = !_ || void 0,
    tn = !_ && `opacity-50 select-none`,
    nn;
  t[111] === tn
    ? (nn = t[112])
    : ((nn = K(`flex shrink-0 items-center gap-2`, tn)), (t[111] = tn), (t[112] = nn));
  let rn;
  t[113] !== Me || t[114] !== m.backgroundActivity || t[115] !== b
    ? ((rn = (e, t) => b(Ye(m.backgroundActivity, Me, { providerHealthRefreshInterval: y(e) }), t)),
      (t[113] = Me),
      (t[114] = m.backgroundActivity),
      (t[115] = b),
      (t[116] = rn))
    : (rn = t[116]);
  let an;
  t[117] !== Ae || t[118] !== rn
    ? ((an = (0, $.jsx)(qe, {
        label: `provider health check interval`,
        value: Ae,
        min: 0,
        step: 30,
        onCommit: rn,
      })),
      (t[117] = Ae),
      (t[118] = rn),
      (t[119] = an))
    : (an = t[119]);
  let on;
  t[120] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((on = (0, $.jsx)(`span`, {
        className: `text-xs text-muted-foreground`,
        children: `seconds`,
      })),
      (t[120] = on))
    : (on = t[120]);
  let sn;
  t[121] !== Zt || t[122] !== $t || t[123] !== nn || t[124] !== an
    ? ((sn = (0, $.jsxs)(`div`, {
        inert: Zt,
        "aria-disabled": $t,
        className: nn,
        children: [an, on],
      })),
      (t[121] = Zt),
      (t[122] = $t),
      (t[123] = nn),
      (t[124] = an),
      (t[125] = sn))
    : (sn = t[125]);
  let cn;
  t[126] !== Yt || t[127] !== sn
    ? ((cn = (0, $.jsx)(wt, {
        id: Kt,
        title: Jt,
        description: `Refresh provider status, versions, and models in the background. Set to 0 to disable.`,
        resetAction: Yt,
        control: sn,
      })),
      (t[126] = Yt),
      (t[127] = sn),
      (t[128] = cn))
    : (cn = t[128]);
  let ln;
  t[129] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ln = (0, $.jsx)(Je, {})), (t[129] = ln))
    : (ln = t[129]);
  let un;
  t[130] === cn
    ? (un = t[131])
    : ((un = (0, $.jsxs)(kt, { title: `Advanced`, children: [cn, ln] })),
      (t[130] = cn),
      (t[131] = un));
  let fn;
  return (
    t[132] !== n || t[133] !== r || t[134] !== Z || t[135] !== u
      ? ((fn =
          Z && !u
            ? (0, $.jsx)(Xt, {
                open: !0,
                environmentId: n,
                environmentLabel: r,
                onOpenChange: se,
                onCreated: fe,
              })
            : null),
        (t[132] = n),
        (t[133] = r),
        (t[134] = Z),
        (t[135] = u),
        (t[136] = fn))
      : (fn = t[136]),
    (0, $.jsxs)($.Fragment, {
      children: [
        (0, $.jsxs)(kt, {
          ...bt,
          variant: `plain`,
          titleAction: xt,
          headerAction: It,
          children: [
            Lt,
            Rt,
            (0, $.jsxs)(Ct, {
              divided: !1,
              className: zt,
              children: [
                (0, $.jsx)(`div`, {
                  className: `border-b border-border/60 bg-muted/10 @min-[48rem]/providers:flex @min-[48rem]/providers:min-h-0 @min-[48rem]/providers:flex-col @min-[48rem]/providers:border-r @min-[48rem]/providers:border-b-0`,
                  children: (0, $.jsx)(je, {
                    scrollFade: !0,
                    chainVerticalScroll: !0,
                    className: `@min-[48rem]/providers:min-h-0 @min-[48rem]/providers:flex-1`,
                    children: (0, $.jsxs)(`div`, {
                      className: `divide-y divide-border/50`,
                      children: [He.map((e) => yt(e, `list`)), Bt],
                    }),
                  }),
                }),
                Ht,
              ],
            }),
          ],
        }),
        Ut,
        Wt,
        un,
        fn,
      ],
    })
  );
}
function Ln(e) {
  return e.provider;
}
function Rn(e) {
  return String(ie(e.provider));
}
function zn(e) {
  return e.instanceId === ie(M.make(`cursor`));
}
function Bn(e) {
  if (e._tag === `Success` && !e.value.accepted)
    ce.add({
      type: `warning`,
      title: `Authentication request expired`,
      description: `Refresh the provider and start the authentication flow again.`,
    });
  else if (e._tag === `Failure` && !N(e)) {
    let t = w(e);
    ce.add({
      type: `error`,
      title: `Could not continue authentication`,
      description: t instanceof Error ? t.message : `The authentication request expired.`,
    });
  }
}
function Vn() {
  return new Set();
}
function Hn(e) {
  return e?.environment.capabilities.projectProviderInstanceOverrides === !0;
}
var Un = [];
function Wn(e) {
  let t = (0, Qt.c)(122),
    {
      environmentId: n,
      environmentLabel: r,
      instanceId: i,
      driver: a,
      explicitInstance: o,
      isDefault: s,
      isDirty: c,
      mode: l,
      selected: d,
      readOnly: f,
      canWriteSettings: p,
      liveProvider: m,
      isUpdateDispatching: h,
      showProjectOverride: g,
      projectOverrideValue: _,
      projectOverrideEffectiveEnabled: v,
      modelPreferences: y,
      favorites: b,
      actions: x,
    } = e,
    w = se(),
    T = Ut(n),
    E;
  t[0] !== w || t[1] !== n || t[2] !== m?.driver || t[3] !== l
    ? ((E =
        l === `editor` && m?.driver === `acpRegistry`
          ? w.filter((e) => e.environmentId === n)
          : void 0),
      (t[0] = w),
      (t[1] = n),
      (t[2] = m?.driver),
      (t[3] = l),
      (t[4] = E))
    : (E = t[4]);
  let D = E,
    O;
  t[5] !== a || t[6] !== o
    ? ((O = o ?? { driver: a }), (t[5] = a), (t[6] = o), (t[7] = O))
    : (O = t[7]);
  let k = O,
    A;
  t[8] === a ? (A = t[9]) : ((A = F.get(a)), (t[8] = a), (t[9] = A));
  let j = A,
    M;
  t[10] === m ? (M = t[11]) : ((M = m !== void 0 && ht(m) ? m : void 0), (t[10] = m), (t[11] = M));
  let N = M,
    I;
  t[12] !== h || t[13] !== m
    ? ((I = h || (m !== void 0 && st(m))), (t[12] = h), (t[13] = m), (t[14] = I))
    : (I = t[14]);
  let L = I,
    R = y?.hiddenModels ?? Un,
    ee = y?.modelOrder ?? Un,
    z;
  if (t[15] !== b || t[16] !== i) {
    let e;
    (t[18] === i
      ? (e = t[19])
      : ((e = (e) => (e.provider === i ? u(e.model) : C)), (t[18] = i), (t[19] = e)),
      (z = P(b, e)),
      (t[15] = b),
      (t[16] = i),
      (t[17] = z));
  } else z = t[17];
  let B = z,
    te = j?.label ?? String(a),
    V;
  t[20] !== x || t[21] !== i || t[22] !== v || t[23] !== _ || t[24] !== g
    ? ((V = g
        ? {
            value: _,
            effectiveEnabled: v,
            onChange: (e) => x.writeProjectOverride(i, e),
            onReset: () => x.writeProjectOverride(i, void 0),
          }
        : void 0),
      (t[20] = x),
      (t[21] = i),
      (t[22] = v),
      (t[23] = _),
      (t[24] = g),
      (t[25] = V))
    : (V = t[25]);
  let H = V,
    ne;
  t[26] !== a || t[27] !== k
    ? ((ne = a === `codex` ? Kt(k.config) : null), (t[26] = a), (t[27] = k), (t[28] = ne))
    : (ne = t[28]);
  let U = ne,
    W = m?.compatibilityAdvisory?.recommendedVersion,
    G =
      !f &&
      m !== void 0 &&
      !!m.compatibilityAdvisory?.message &&
      !!W &&
      m.versionAdvisory?.canInstallVersion === !0,
    K;
  t[29] !== x || t[30] !== i || t[31] !== f
    ? ((K = f ? void 0 : (e) => x.acceptUrlAuthentication(i, e)),
      (t[29] = x),
      (t[30] = i),
      (t[31] = f),
      (t[32] = K))
    : (K = t[32]);
  let q;
  t[33] !== x || t[34] !== i || t[35] !== l
    ? ((q = l === `list` ? () => x.selectInstance(i) : void 0),
      (t[33] = x),
      (t[34] = i),
      (t[35] = l),
      (t[36] = q))
    : (q = t[36]);
  let re;
  t[37] !== U || t[38] !== n || t[39] !== i || t[40] !== m || t[41] !== l
    ? ((re =
        l === `editor` && U === `managed`
          ? (0, $.jsx)(Yt, { environmentId: n, instanceId: i, provider: m })
          : void 0),
      (t[37] = U),
      (t[38] = n),
      (t[39] = i),
      (t[40] = m),
      (t[41] = l),
      (t[42] = re))
    : (re = t[42]);
  let ie;
  t[43] !== x ||
  t[44] !== U ||
  t[45] !== a ||
  t[46] !== n ||
  t[47] !== r ||
  t[48] !== k ||
  t[49] !== i ||
  t[50] !== m ||
  t[51] !== l ||
  t[52] !== f
    ? ((ie =
        l === `editor` && a === `antigravity`
          ? (0, $.jsx)(mn, {
              environmentId: n,
              environmentLabel: r,
              instanceId: i,
              provider: m,
              binaryPath: xn(k.config),
              authMethod: pn(k.config),
              enabled: S(k),
              readOnly: f,
              onEnable: () => x.enableInstance(i, { ...k, enabled: !0 }),
            })
          : l === `editor` && U === `managed`
            ? (0, $.jsx)(qt, {
                environmentId: n,
                instanceId: i,
                provider: m,
                mode: U,
                enabled: S(k),
                readOnly: f,
                onModeChange: (e) =>
                  x.enableInstance(i, {
                    ...k,
                    enabled: !0,
                    config: {
                      ...(k.config !== null && typeof k.config == `object` ? k.config : {}),
                      enabled: !0,
                      setupMode: e,
                    },
                  }),
              })
            : l === `editor` &&
                !f &&
                m &&
                (m.setup?.canAuthenticate || (m.driver === `acpRegistry` && m.installed))
              ? (0, $.jsx)(
                  Zt,
                  {
                    environmentId: n,
                    environmentLabel: r,
                    instanceId: i,
                    provider: m,
                    readOnly: f,
                  },
                  `${n}:${i}`,
                )
              : l === `editor` && !f && a === `cursor` && m?.setup?.canAuthenticate === !1
                ? (0, $.jsx)(wt, {
                    title: `Cursor account`,
                    description: `Using CURSOR_API_KEY. Remove it from this provider's environment to use browser sign-in.`,
                  })
                : null),
      (t[43] = x),
      (t[44] = U),
      (t[45] = a),
      (t[46] = n),
      (t[47] = r),
      (t[48] = k),
      (t[49] = i),
      (t[50] = m),
      (t[51] = l),
      (t[52] = f),
      (t[53] = ie))
    : (ie = t[53]);
  let J;
  t[54] !== x || t[55] !== k || t[56] !== i
    ? ((J = (e) => x.updateInstance(i, k, e)), (t[54] = x), (t[55] = k), (t[56] = i), (t[57] = J))
    : (J = t[57]);
  let ae;
  t[58] !== x || t[59] !== k || t[60] !== i || t[61] !== s || t[62] !== l
    ? ((ae = l === `editor` && !s ? () => x.deleteInstance(i, k) : void 0),
      (t[58] = x),
      (t[59] = k),
      (t[60] = i),
      (t[61] = s),
      (t[62] = l),
      (t[63] = ae))
    : (ae = t[63]);
  let Y;
  t[64] !== x || t[65] !== a || t[66] !== s || t[67] !== c || t[68] !== l || t[69] !== te
    ? ((Y =
        l === `editor` && s && c
          ? (0, $.jsx)(Ot, {
              label: `${te} provider settings`,
              onClick: () => x.resetDefaultInstance(a),
            })
          : null),
      (t[64] = x),
      (t[65] = a),
      (t[66] = s),
      (t[67] = c),
      (t[68] = l),
      (t[69] = te),
      (t[70] = Y))
    : (Y = t[70]);
  let X, Z;
  t[71] !== x || t[72] !== i
    ? ((X = (e, t) => {
        let n = new Set(e);
        x.updateModelPreferences({
          setModelsHidden: t.map((e) => ({ provider: i, model: e, hidden: n.has(e) })),
        });
      }),
      (Z = (e) => {
        x.toggleModelFavorite(i, e);
      }),
      (t[71] = x),
      (t[72] = i),
      (t[73] = X),
      (t[74] = Z))
    : ((X = t[73]), (Z = t[74]));
  let oe;
  t[75] !== x || t[76] !== B || t[77] !== i
    ? ((oe = (e) => {
        x.updateModelPreferences({
          setModelFavorites: vn(B, e).map((e) => {
            let { model: t, selected: n } = e;
            return { provider: i, model: t, favorite: n };
          }),
        });
      }),
      (t[75] = x),
      (t[76] = B),
      (t[77] = i),
      (t[78] = oe))
    : (oe = t[78]);
  let ce;
  t[79] !== x || t[80] !== i
    ? ((ce = (e) => {
        x.updateModelPreferences({ setProviderModelOrder: { provider: i, modelOrder: e } });
      }),
      (t[79] = x),
      (t[80] = i),
      (t[81] = ce))
    : (ce = t[81]);
  let le;
  t[82] !== x || t[83] !== G || t[84] !== m || t[85] !== W
    ? ((le = G
        ? () => {
            x.runProviderUpdate(m, W ?? void 0);
          }
        : void 0),
      (t[82] = x),
      (t[83] = G),
      (t[84] = m),
      (t[85] = W),
      (t[86] = le))
    : (le = t[86]);
  let ue;
  t[87] !== x || t[88] !== L || t[89] !== f || t[90] !== N
    ? ((ue =
        !f && N
          ? () => {
              L || x.runProviderUpdate(N);
            }
          : void 0),
      (t[87] = x),
      (t[88] = L),
      (t[89] = f),
      (t[90] = N),
      (t[91] = ue))
    : (ue = t[91]);
  let de;
  return (
    t[92] !== D ||
    t[93] !== p ||
    t[94] !== j ||
    t[95] !== n ||
    t[96] !== B ||
    t[97] !== R ||
    t[98] !== k ||
    t[99] !== i ||
    t[100] !== L ||
    t[101] !== m ||
    t[102] !== l ||
    t[103] !== ee ||
    t[104] !== H ||
    t[105] !== f ||
    t[106] !== T ||
    t[107] !== d ||
    t[108] !== q ||
    t[109] !== re ||
    t[110] !== ie ||
    t[111] !== J ||
    t[112] !== ae ||
    t[113] !== Y ||
    t[114] !== X ||
    t[115] !== Z ||
    t[116] !== oe ||
    t[117] !== ce ||
    t[118] !== le ||
    t[119] !== ue ||
    t[120] !== K
      ? ((de = (0, $.jsx)(Jt, {
          environmentId: n,
          secretSources: T,
          acpProjects: D,
          projectOverride: H,
          onAcceptUrlAuth: K,
          instanceId: i,
          instance: k,
          driverOption: j,
          liveProvider: m,
          mode: l,
          selected: d,
          onSelect: q,
          readOnly: f,
          runtime: re,
          canWriteSettings: p,
          setup: ie,
          onUpdate: J,
          onDelete: ae,
          headerAction: Y,
          hiddenModels: R,
          favoriteModels: B,
          modelOrder: ee,
          onHiddenModelsChange: X,
          onToggleFavorite: Z,
          onFavoriteModelsChange: oe,
          onModelOrderChange: ce,
          onInstallRecommended: le,
          onRunUpdate: ue,
          isUpdating: L,
        })),
        (t[92] = D),
        (t[93] = p),
        (t[94] = j),
        (t[95] = n),
        (t[96] = B),
        (t[97] = R),
        (t[98] = k),
        (t[99] = i),
        (t[100] = L),
        (t[101] = m),
        (t[102] = l),
        (t[103] = ee),
        (t[104] = H),
        (t[105] = f),
        (t[106] = T),
        (t[107] = d),
        (t[108] = q),
        (t[109] = re),
        (t[110] = ie),
        (t[111] = J),
        (t[112] = ae),
        (t[113] = Y),
        (t[114] = X),
        (t[115] = Z),
        (t[116] = oe),
        (t[117] = ce),
        (t[118] = le),
        (t[119] = ue),
        (t[120] = K),
        (t[121] = de))
      : (de = t[121]),
    de
  );
}
function Gn() {
  let e = (0, Qt.c)(12),
    t = vt.useSearch(),
    { environment: n, scope: r } = jt();
  if (!n) {
    let t =
        r.kind === `environment`
          ? `Reconnect ${r.label} to set up its providers.`
          : `Connect an environment to set up its providers.`,
      n;
    return (
      e[0] === t
        ? (n = e[1])
        : ((n = (0, $.jsx)(`p`, { className: `p-8 text-sm text-muted-foreground`, children: t })),
          (e[0] = t),
          (e[1] = n)),
      n
    );
  }
  let i;
  e[2] === t.instanceId
    ? (i = e[3])
    : ((i = t.instanceId ? { instanceId: t.instanceId } : {}), (e[2] = t.instanceId), (e[3] = i));
  let a;
  e[4] !== n.environmentId || e[5] !== r.kind || e[6] !== r.members
    ? ((a =
        r.kind === `project` || r.kind === `checkout`
          ? r.members.filter((e) => e.environmentId === n.environmentId).map(Kn)
          : []),
      (e[4] = n.environmentId),
      (e[5] = r.kind),
      (e[6] = r.members),
      (e[7] = a))
    : (a = e[7]);
  let o;
  return (
    e[8] !== n.environmentId || e[9] !== i || e[10] !== a
      ? ((o = (0, $.jsx)(On, { environmentId: n.environmentId, ...i, projectIds: a, scoped: !0 })),
        (e[8] = n.environmentId),
        (e[9] = i),
        (e[10] = a),
        (e[11] = o))
      : (o = e[11]),
    o
  );
}
function Kn(e) {
  return e.id;
}
export { Gn as component };
