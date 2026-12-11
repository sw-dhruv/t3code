import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { a as i } from "./search-CTfj9FjD.js";
import { n as a } from "./chevron-up-BAGflp-L.js";
import { r as o } from "./triangle-alert-DdVHj3Ls.js";
import { t as s } from "./external-link-Cx0clkEV.js";
import { t as c } from "./eye-off-DP3TnKkz.js";
import { t as l } from "./eye-BCsasFEn.js";
import {
  $r as u,
  AE as d,
  Bu as f,
  D_ as p,
  Di as m,
  Gn as h,
  Iv as g,
  Pr as _,
  Sr as v,
  Tl as y,
  Ui as ee,
  Wi as b,
  Xr as x,
  Yn as S,
  Yr as C,
  _O as w,
  ci as T,
  eO as E,
  ki as D,
  qn as O,
  rd as k,
  rv as A,
  sr as j,
  t as M,
  ud as N,
  wl as P,
  xr as F,
} from "./utils-1Y4QGQo8.js";
import { Mt as I, nt as L, xt as R } from "./themePalette-9POlM2pJ.js";
import { a as z, c as B, o as te, s as ne, t as re } from "./select-DGxPfvFj.js";
import { t as V } from "./refresh-icon-tnaLTp9Y.js";
import { g as ie, i as ae } from "./toast-C60W5nmw.js";
import { n as H } from "./query-DMRAeGKJ.js";
import { t as oe } from "./use-atom-command-BASHMMfv.js";
import { n as se } from "./useNavigate-2eWU8JWM.js";
import { n as ce } from "./useLiveRefresh-CVelJCYk.js";
import { F as le, v as ue } from "./useSettings-DgNTOQW4.js";
import { t as U } from "./skeleton-Dt1RgX53.js";
import { n as W } from "./pullRequestIcons-DW3-VUFl.js";
import { t as de } from "./textarea-CKNJBEVU.js";
import { y as G } from "./projects-Bz4z3J7-.js";
import { a as K, i as q, n as J, o as fe, r as Y, t as pe } from "./empty-BCUCp1Xb.js";
import { n as X, t as me } from "./collapsible-DMhcHQTH.js";
import { d as he, u as Z } from "./Icons-CpTuGkO8.js";
import { f as Q, m as ge } from "./settingsSearch-CmbQxk8c.js";
import { Wi as _e, ma as ve, wr as ye } from "./workbench-B-DMPZT0.js";
import { t as be } from "./T3AppIcon-CYpKjkV3.js";
import {
  _ as xe,
  a as Se,
  d as Ce,
  h as we,
  i as Te,
  m as Ee,
  n as De,
  o as Oe,
  r as ke,
  s as Ae,
  x as je,
} from "./settingsLayout-B-B14cLJ.js";
import { n as Me } from "./ProviderModelPicker-DDiqey4B.js";
import { t as Ne } from "./useScopedModelAvailability-DOntL4zz.js";
import { t as Pe } from "./ProjectDefaultsSettings-HG-FW4_o.js";
import { l as Fe } from "./textGenerators-DXXzQeQR.js";
import { r as Ie, t as Le } from "./SecretSourceInput-CwuWKy6g.js";
import { t as Re } from "./AdvancedSettings-BguQZ7XT.js";
import { t as ze } from "./ProviderSettingsForm-D4_lVGjO.js";
import { n as Be, t as Ve } from "./RedactedSensitiveText-D4OeYLkO.js";
var He = n(),
  Ue = e(t(), 1),
  $ = e(r(), 1);
function We(e) {
  let t = (0, He.c)(30),
    { environmentId: n, definition: r, onSaved: i } = e,
    a;
  t[0] === r.kind
    ? (a = t[1])
    : ((a = (e) => e.sourceControlHosts[r.kind]), (t[0] = r.kind), (t[1] = a));
  let o = ue(n, a),
    s = `save ${r.label} settings`,
    c;
  t[2] === s ? (c = t[3]) : ((c = { label: s }), (t[2] = s), (t[3] = c));
  let l = oe(I.updateSettings, c),
    [u, d] = (0, Ue.useState)(!1),
    f;
  t[4] === r.settings
    ? (f = t[5])
    : ((f = { settingsSchema: r.settings }), (t[4] = r.settings), (t[5] = f));
  let p = f,
    m = Object.values(o ?? {}).some(qe),
    h;
  t[6] !== r.kind || t[7] !== n || t[8] !== i || t[9] !== l
    ? ((h = async (e) => {
        d(!0);
        let t = await l({
          environmentId: n,
          input: { patch: { sourceControlHosts: { [r.kind]: e } } },
        });
        (d(!1), t._tag === `Success` && i());
      }),
      (t[6] = r.kind),
      (t[7] = n),
      (t[8] = i),
      (t[9] = l),
      (t[10] = h))
    : (h = t[10]);
  let g = h,
    _;
  t[11] === o ? (_ = t[12]) : ((_ = o ?? {}), (t[11] = o), (t[12] = _));
  let v = `source-control-${r.kind}-${n}`,
    y;
  t[13] !== g || t[14] !== o
    ? ((y = (e) => {
        let t = e ?? {},
          n = Object.fromEntries(
            Object.entries(t).filter((e) => {
              let [t, n] = e;
              return !w(o?.[t], n);
            }),
          ),
          r = Object.keys(o ?? {}).filter((e) => !(e in t));
        g({ ...n, ...Object.fromEntries(r.map(Ke)) });
      }),
      (t[13] = g),
      (t[14] = o),
      (t[15] = y))
    : (y = t[15]);
  let b;
  t[16] !== n || t[17] !== p || t[18] !== _ || t[19] !== v || t[20] !== y
    ? ((b = (0, $.jsx)(ze, {
        definition: p,
        value: _,
        idPrefix: v,
        variant: `settings`,
        environmentId: n,
        onChange: y,
      })),
      (t[16] = n),
      (t[17] = p),
      (t[18] = _),
      (t[19] = v),
      (t[20] = y),
      (t[21] = b))
    : (b = t[21]);
  let x;
  t[22] !== m || t[23] !== g || t[24] !== o
    ? ((x = m
        ? (0, $.jsx)(`div`, {
            className: `flex justify-end pt-2`,
            children: (0, $.jsx)(ee, {
              size: `xs`,
              variant: `outline`,
              onClick: () => void g(Object.fromEntries(Object.keys(o ?? {}).map(Ge))),
              children: `Remove`,
            }),
          })
        : null),
      (t[22] = m),
      (t[23] = g),
      (t[24] = o),
      (t[25] = x))
    : (x = t[25]);
  let S;
  return (
    t[26] !== u || t[27] !== x || t[28] !== b
      ? ((S = (0, $.jsxs)(`fieldset`, { disabled: u, className: `contents`, children: [b, x] })),
        (t[26] = u),
        (t[27] = x),
        (t[28] = b),
        (t[29] = S))
      : (S = t[29]),
    S
  );
}
function Ge(e) {
  return [e, ``];
}
function Ke(e) {
  return [e, ``];
}
function qe(e) {
  return e !== ``;
}
function Je(e) {
  return [...new Set(e.map((e) => e.host))].map((t) => {
    let n = e.filter((e) => e.host === t),
      r = n.filter((e) => e.environmentVariable === void 0),
      i = r.filter((e) => e.authenticated);
    return {
      host: t,
      activeAccount: (i.find((e) => e.active) ?? i[0])?.account ?? null,
      selectable: i.map((e) => e.account),
      broken: r.filter((e) => !e.authenticated),
      environmentVariable: n.find((e) => e.environmentVariable)?.environmentVariable ?? null,
    };
  });
}
function Ye(e, t, n) {
  let r = e[t],
    i = n.enabled ?? r?.enabled ?? !0,
    a = n.account === void 0 ? r?.account : (n.account ?? void 0),
    { [t]: o, ...s } = e;
  return i && a === void 0
    ? s
    : { ...s, [t]: { enabled: i, ...(a === void 0 ? {} : { account: a }) } };
}
var Xe = `active cli account`;
function Ze(e) {
  let t = (0, He.c)(4),
    n;
  return (
    t[0] !== e.account || t[1] !== e.label || t[2] !== e.revealed
      ? ((n = e.revealed
          ? (0, $.jsx)(`span`, {
              className: `min-w-0 truncate font-mono text-2xs`,
              children: e.account,
            })
          : (0, $.jsxs)(`span`, {
              className: `min-w-0 truncate font-mono text-2xs`,
              children: [
                (0, $.jsx)(`span`, {
                  className: `select-none blur-xs`,
                  "aria-hidden": !0,
                  children: Be(e.account),
                }),
                (0, $.jsx)(`span`, { className: `sr-only`, children: e.label ?? `Hidden account` }),
              ],
            })),
        (t[0] = e.account),
        (t[1] = e.label),
        (t[2] = e.revealed),
        (t[3] = n))
      : (n = t[3]),
    n
  );
}
function Qe(e) {
  let t = (0, He.c)(49),
    { environmentId: n, definition: r, credentials: i, auth: a, onSaved: o } = e,
    s;
  t[0] === r.kind ? (s = t[1]) : ((s = (e) => P(e, r.kind)), (t[0] = r.kind), (t[1] = s));
  let { hosts: u } = ue(n, s),
    { label: d } = r,
    { cliName: f } = i,
    p = `save ${d} account settings`,
    m;
  t[2] === p ? (m = t[3]) : ((m = { label: p }), (t[2] = p), (t[3] = m));
  let h = oe(I.updateSettings, m),
    [g, _] = (0, Ue.useState)(!1),
    [v, y] = (0, Ue.useState)(!1),
    b,
    x;
  if (
    t[4] !== a.accounts ||
    t[5] !== f ||
    t[6] !== i.loginCommand ||
    t[7] !== r.kind ||
    t[8] !== n ||
    t[9] !== u ||
    t[10] !== d ||
    t[11] !== o ||
    t[12] !== v ||
    t[13] !== g ||
    t[14] !== h
  ) {
    x = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e;
      t[17] === a.accounts
        ? (e = t[18])
        : ((e = a.accounts ?? []), (t[17] = a.accounts), (t[18] = e));
      let s = Je(e),
        p;
      t[19] !== r.kind || t[20] !== n || t[21] !== u || t[22] !== o || t[23] !== h
        ? ((p = async (e, t) => {
            _(!0);
            let i = await h({
              environmentId: n,
              input: { patch: { sourceControlHosts: { [r.kind]: { hosts: Ye(u, e, t) } } } },
            });
            (_(!1), i._tag === `Success` && o());
          }),
          (t[19] = r.kind),
          (t[20] = n),
          (t[21] = u),
          (t[22] = o),
          (t[23] = h),
          (t[24] = p))
        : (p = t[24]);
      let m = p;
      if (s.length === 0) {
        let e;
        (t[25] === i.loginCommand
          ? (e = t[26])
          : ((e = (0, $.jsxs)(`p`, {
              className: `text-xs text-muted-foreground`,
              children: [
                `Sign in with`,
                ` `,
                (0, $.jsx)(`code`, {
                  className: `rounded bg-muted px-1 py-px text-2xs`,
                  children: i.loginCommand,
                }),
                ` on the server host, then rescan to choose accounts here.`,
              ],
            })),
            (t[25] = i.loginCommand),
            (t[26] = e)),
          (x = e));
        break bb0;
      }
      let S;
      t[27] === f
        ? (S = t[28])
        : ((S = (0, $.jsx)(`code`, {
            className: `rounded bg-muted px-1 py-px text-2xs`,
            children: f,
          })),
          (t[27] = f),
          (t[28] = S));
      let C;
      t[29] !== d || t[30] !== S
        ? ((C = (0, $.jsxs)(`p`, {
            className: `max-w-2xl text-xs leading-relaxed text-muted-foreground`,
            children: [`Choose which `, S, ` login each `, d, ` host uses, or turn a host off.`],
          })),
          (t[29] = d),
          (t[30] = S),
          (t[31] = C))
        : (C = t[31]);
      let w;
      t[32] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = () => y($e)), (t[32] = w))
        : (w = t[32]);
      let T = v ? `Hide ${d} accounts` : `Reveal ${d} accounts`,
        E;
      t[33] === v
        ? (E = t[34])
        : ((E = v ? (0, $.jsx)(c, {}) : (0, $.jsx)(l, {})), (t[33] = v), (t[34] = E));
      let D;
      t[35] !== v || t[36] !== T || t[37] !== E
        ? ((D = (0, $.jsx)(ee, {
            size: `icon-xs`,
            variant: `ghost-muted`,
            onClick: w,
            "aria-label": T,
            "aria-pressed": v,
            children: E,
          })),
          (t[35] = v),
          (t[36] = T),
          (t[37] = E),
          (t[38] = D))
        : (D = t[38]);
      let O;
      t[39] !== D || t[40] !== C
        ? ((O = (0, $.jsxs)(`div`, {
            className: `flex items-center justify-between gap-3`,
            children: [C, D],
          })),
          (t[39] = D),
          (t[40] = C),
          (t[41] = O))
        : (O = t[41]);
      let k;
      (t[42] !== f || t[43] !== u || t[44] !== d || t[45] !== v || t[46] !== m || t[47] !== g
        ? ((k = (e) => {
            let t = u[e.host],
              n = t?.enabled ?? !0,
              r = t?.account !== void 0 && !e.selectable.includes(t.account),
              i = t?.account !== void 0 && !r ? t.account : Xe;
            return (0, $.jsxs)(
              `div`,
              {
                className: `grid gap-2`,
                children: [
                  (0, $.jsxs)(`div`, {
                    className: `flex items-center justify-between gap-3`,
                    children: [
                      (0, $.jsxs)(`div`, {
                        className: `min-w-0 space-y-0.5`,
                        children: [
                          (0, $.jsx)(`span`, {
                            className: `text-xs font-medium text-foreground`,
                            children: e.host,
                          }),
                          e.selectable.length === 1 && e.selectable[0] !== void 0
                            ? (0, $.jsxs)(`p`, {
                                className: `flex min-w-0 items-center gap-1 text-xs text-muted-foreground`,
                                children: [
                                  (0, $.jsx)(`span`, { children: `Signed in as` }),
                                  (0, $.jsx)(Ze, { revealed: v, account: e.selectable[0] }),
                                ],
                              })
                            : null,
                        ],
                      }),
                      (0, $.jsx)(ve, {
                        checked: n,
                        disabled: g,
                        "aria-label": `Use ${d} on ${e.host}`,
                        onCheckedChange: (t) => void m(e.host, { enabled: t }),
                      }),
                    ],
                  }),
                  e.selectable.length > 1
                    ? (0, $.jsxs)(`div`, {
                        className: `flex items-center justify-between gap-3`,
                        children: [
                          (0, $.jsx)(`span`, {
                            className: `text-xs text-muted-foreground`,
                            children: `Account`,
                          }),
                          (0, $.jsx)(`div`, {
                            className: `w-64 max-w-full`,
                            children: (0, $.jsxs)(re, {
                              value: i,
                              disabled: g || !n,
                              onValueChange: (t) => {
                                typeof t == `string` && m(e.host, { account: t === Xe ? null : t });
                              },
                              children: [
                                (0, $.jsx)(ne, {
                                  size: `sm`,
                                  "aria-label": `${d} account for ${e.host}`,
                                  children: (0, $.jsx)(B, {
                                    children: (t) =>
                                      t === Xe
                                        ? (0, $.jsxs)(`span`, {
                                            className: `flex min-w-0 items-center gap-1`,
                                            children: [
                                              `Active `,
                                              f,
                                              ` account`,
                                              e.activeAccount
                                                ? (0, $.jsxs)($.Fragment, {
                                                    children: [
                                                      `(`,
                                                      (0, $.jsx)(Ze, {
                                                        revealed: v,
                                                        account: e.activeAccount,
                                                      }),
                                                      `)`,
                                                    ],
                                                  })
                                                : null,
                                            ],
                                          })
                                        : (0, $.jsx)(Ze, { revealed: v, account: t }),
                                  }),
                                }),
                                (0, $.jsxs)(te, {
                                  align: `end`,
                                  alignItemWithTrigger: !1,
                                  children: [
                                    (0, $.jsx)(z, {
                                      value: Xe,
                                      children: (0, $.jsxs)(`span`, {
                                        className: `flex min-w-0 items-center gap-1`,
                                        children: [
                                          `Active `,
                                          f,
                                          ` account`,
                                          e.activeAccount
                                            ? (0, $.jsxs)($.Fragment, {
                                                children: [
                                                  `(`,
                                                  (0, $.jsx)(Ze, {
                                                    revealed: v,
                                                    account: e.activeAccount,
                                                  }),
                                                  `)`,
                                                ],
                                              })
                                            : null,
                                        ],
                                      }),
                                    }),
                                    e.selectable.map((e, t) =>
                                      (0, $.jsx)(
                                        z,
                                        {
                                          value: e,
                                          children: (0, $.jsx)(Ze, {
                                            revealed: v,
                                            account: e,
                                            label: `Account ${t + 1}`,
                                          }),
                                        },
                                        e,
                                      ),
                                    ),
                                  ],
                                }),
                              ],
                            }),
                          }),
                        ],
                      })
                    : null,
                  r
                    ? (0, $.jsxs)(`div`, {
                        className: `flex items-center justify-between gap-3`,
                        children: [
                          (0, $.jsxs)(`p`, {
                            className: `text-xs text-warning`,
                            children: [
                              `The chosen login is no longer signed in, so the active `,
                              f,
                              ` login is used.`,
                            ],
                          }),
                          (0, $.jsx)(ee, {
                            size: `xs`,
                            variant: `outline`,
                            disabled: g,
                            onClick: () => void m(e.host, { account: null }),
                            children: `Use active login`,
                          }),
                        ],
                      })
                    : null,
                  e.broken.map((e) =>
                    (0, $.jsxs)(
                      `p`,
                      {
                        className: `flex min-w-0 flex-wrap items-center gap-1 text-xs text-muted-foreground/70`,
                        children: [
                          (0, $.jsx)(Ze, { revealed: v, account: e.account }),
                          (0, $.jsxs)(`span`, {
                            children: [
                              `can't be used: `,
                              e.error ?? `${f} reports this login as invalid.`,
                            ],
                          }),
                        ],
                      },
                      e.account,
                    ),
                  ),
                  e.environmentVariable
                    ? (0, $.jsxs)(`p`, {
                        className: `text-xs text-warning`,
                        children: [
                          e.environmentVariable,
                          ` is set on the server, so it overrides the account chosen here until it is unset.`,
                        ],
                      })
                    : null,
                ],
              },
              e.host,
            );
          }),
          (t[42] = f),
          (t[43] = u),
          (t[44] = d),
          (t[45] = v),
          (t[46] = m),
          (t[47] = g),
          (t[48] = k))
        : (k = t[48]),
        (b = (0, $.jsxs)(`div`, { className: `grid gap-4`, children: [O, s.map(k)] })));
    }
    ((t[4] = a.accounts),
      (t[5] = f),
      (t[6] = i.loginCommand),
      (t[7] = r.kind),
      (t[8] = n),
      (t[9] = u),
      (t[10] = d),
      (t[11] = o),
      (t[12] = v),
      (t[13] = g),
      (t[14] = h),
      (t[15] = b),
      (t[16] = x));
  } else ((b = t[15]), (x = t[16]));
  return x === Symbol.for(`react.early_return_sentinel`) ? b : x;
}
function $e(e) {
  return !e;
}
var et = (e) => {
    let t = d(e);
    return t instanceof Error ? t.message : String(t);
  },
  tt = (e) => new Date(e).toLocaleTimeString(void 0, { hour: `numeric`, minute: `2-digit` });
function nt(e) {
  let t = (0, He.c)(6),
    n;
  t[0] === e.href
    ? (n = t[1])
    : ((n = (0, $.jsx)(`a`, { href: e.href, target: `_blank`, rel: `noreferrer noopener` })),
      (t[0] = e.href),
      (t[1] = n));
  let r;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, $.jsx)(s, { "aria-hidden": !0, className: `size-3` })), (t[2] = r))
    : (r = t[2]);
  let i;
  return (
    t[3] !== e.children || t[4] !== n
      ? ((i = (0, $.jsxs)(b, { render: n, children: [e.children, r] })),
        (t[3] = e.children),
        (t[4] = n),
        (t[5] = i))
      : (i = t[5]),
    i
  );
}
function rt(e) {
  let t = (0, He.c)(5),
    n;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = (0, $.jsx)(be, { className: `size-full` })), (t[0] = n))
    : (n = t[0]);
  let r;
  t[1] === e.signedIn
    ? (r = t[2])
    : ((r = e.signedIn
        ? (0, $.jsx)(`span`, {
            className: `absolute -right-1 -bottom-1 grid size-4 place-items-center rounded-full bg-success text-white ring-2 ring-card`,
            children: (0, $.jsx)(i, { "aria-hidden": !0, className: `size-2.5`, strokeWidth: 3 }),
          })
        : null),
      (t[1] = e.signedIn),
      (t[2] = r));
  let a;
  return (
    t[3] === r
      ? (a = t[4])
      : ((a = (0, $.jsxs)(`div`, { className: `relative size-10 shrink-0`, children: [n, r] })),
        (t[3] = r),
        (t[4] = a)),
    a
  );
}
function it(e) {
  let t = (0, He.c)(2),
    n;
  return (
    t[0] === e.code
      ? (n = t[1])
      : ((n = (0, $.jsxs)(`div`, {
          className: `flex items-center gap-1 font-mono text-lg font-medium`,
          children: [
            (0, $.jsx)(`span`, { className: `sr-only`, children: e.code }),
            Array.from(e.code, at),
          ],
        })),
        (t[0] = e.code),
        (t[1] = n)),
    n
  );
}
function at(e, t) {
  return e === `-`
    ? (0, $.jsx)(
        `span`,
        { "aria-hidden": !0, className: `px-0.5 text-muted-foreground`, children: `–` },
        t,
      )
    : (0, $.jsx)(
        `span`,
        {
          "aria-hidden": !0,
          className: `grid h-10 w-8 place-items-center rounded-md border border-border bg-background shadow-xs`,
          children: e,
        },
        t,
      );
}
function ot(e) {
  let t = (0, He.c)(82),
    { environmentId: n, definition: r, appSignIn: a, account: c, onChanged: l } = e,
    u = a.hosts[0] ?? ``,
    d;
  t[0] === r.kind ? (d = t[1]) : ((d = (e) => P(e, r.kind)), (t[0] = r.kind), (t[1] = d));
  let { signIns: p, tokens: h } = ue(n, d),
    g = (p[u] ?? ``).length > 0,
    _ = h[u],
    v = typeof _ == `string` ? _.length > 0 : _ !== void 0,
    y;
  t[2] === n ? (y = t[3]) : ((y = L.startSignIn.permissionAtom(n)), (t[2] = n), (t[3] = y));
  let b = f(y),
    x;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = { reportFailure: !1 }), (t[4] = x))
    : (x = t[4]);
  let S = oe(L.startSignIn, x),
    C;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = { reportFailure: !1 }), (t[5] = C))
    : (C = t[5]);
  let w = oe(L.waitForSignIn, C),
    T;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = { reportFailure: !1 }), (t[6] = T))
    : (T = t[6]);
  let E = oe(L.cancelSignIn, T),
    D = `sign out of ${a.appName}`,
    O;
  t[7] === D ? (O = t[8]) : ((O = { label: D }), (t[7] = D), (t[8] = O));
  let k = oe(I.updateSettings, O),
    A;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = { timeout: 1500, target: `sign-in code` }), (t[9] = A))
    : (A = t[9]);
  let { copyToClipboard: j, isCopied: N } = ie(A),
    F;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = { status: `idle` }), (t[10] = F))
    : (F = t[10]);
  let [R, z] = (0, Ue.useState)(F),
    B;
  t[11] !== r.kind || t[12] !== n || t[13] !== u || t[14] !== l || t[15] !== S || t[16] !== w
    ? ((B = async () => {
        z({ status: `starting` });
        let e = { provider: r.kind, host: u },
          t = await S({ environmentId: n, input: e });
        if (t._tag !== `Success`) {
          z({ status: `failed`, message: et(t.cause) });
          return;
        }
        let i = t.value;
        z({ status: `waiting`, prompt: i });
        let a = await w({ environmentId: n, input: e });
        (z((e) =>
          e.status !== `waiting` || e.prompt !== i
            ? e
            : a._tag === `Success`
              ? { status: `idle` }
              : { status: `failed`, message: et(a.cause) },
        ),
          a._tag === `Success` && l());
      }),
      (t[11] = r.kind),
      (t[12] = n),
      (t[13] = u),
      (t[14] = l),
      (t[15] = S),
      (t[16] = w),
      (t[17] = B))
    : (B = t[17]);
  let te = B,
    ne;
  t[18] !== r.kind || t[19] !== n || t[20] !== u || t[21] !== l || t[22] !== p || t[23] !== k
    ? ((ne = async () => {
        (z({ status: `idle` }),
          (
            await k({
              environmentId: n,
              input: {
                patch: { sourceControlHosts: { [r.kind]: { signIns: { ...p, [u]: `` } } } },
              },
            })
          )._tag === `Success` && l());
      }),
      (t[18] = r.kind),
      (t[19] = n),
      (t[20] = u),
      (t[21] = l),
      (t[22] = p),
      (t[23] = k),
      (t[24] = ne))
    : (ne = t[24]);
  let re = ne,
    V = !g && R.status === `waiting` ? R.prompt : null,
    ae,
    H;
  if (g) {
    let e;
    (t[25] !== c || t[26] !== v
      ? ((e =
          c !== null && !v
            ? (0, $.jsxs)(`span`, {
                className: `flex min-w-0 items-center gap-1`,
                children: [
                  `Signed in as`,
                  (0, $.jsx)(Ve, {
                    value: c,
                    ariaLabel: `Signed-in GitHub account`,
                    revealTooltip: `Show account`,
                    hideTooltip: `Hide account`,
                  }),
                ],
              })
            : v
              ? `Signed in, but the token saved below is used while it can be read.`
              : `Signed in`),
        (t[25] = c),
        (t[26] = v),
        (t[27] = e))
      : (e = t[27]),
      (ae = e));
    let n = !b,
      r;
    t[28] === re ? (r = t[29]) : ((r = () => void re()), (t[28] = re), (t[29] = r));
    let i;
    (t[30] !== n || t[31] !== r
      ? ((i = (0, $.jsx)(ee, {
          size: `xs`,
          variant: `outline`,
          disabled: n,
          onClick: r,
          children: `Sign out`,
        })),
        (t[30] = n),
        (t[31] = r),
        (t[32] = i))
      : (i = t[32]),
      (H = i));
  } else if (V !== null) {
    ae = `Approve the app on GitHub to finish signing in.`;
    let e;
    (t[33] !== E || t[34] !== r.kind || t[35] !== n || t[36] !== u
      ? ((e = (0, $.jsx)(ee, {
          size: `xs`,
          variant: `ghost`,
          onClick: () => {
            (z({ status: `idle` }), E({ environmentId: n, input: { provider: r.kind, host: u } }));
          },
          children: `Cancel`,
        })),
        (t[33] = E),
        (t[34] = r.kind),
        (t[35] = n),
        (t[36] = u),
        (t[37] = e))
      : (e = t[37]),
      (H = e));
  } else {
    ae = `A far higher GitHub API rate limit than a personal token or gh login.`;
    let e = !b || R.status === `starting`,
      n;
    t[38] === te ? (n = t[39]) : ((n = () => void te()), (t[38] = te), (t[39] = n));
    let r;
    t[40] === R.status
      ? (r = t[41])
      : ((r = R.status === `starting` ? (0, $.jsx)(m, {}) : null), (t[40] = R.status), (t[41] = r));
    let i = R.status === `failed` ? `Try again` : `Sign in with GitHub`,
      a;
    (t[42] !== e || t[43] !== n || t[44] !== r || t[45] !== i
      ? ((a = (0, $.jsxs)(ee, { size: `xs`, disabled: e, onClick: n, children: [r, i] })),
        (t[42] = e),
        (t[43] = n),
        (t[44] = r),
        (t[45] = i),
        (t[46] = a))
      : (a = t[46]),
      (H = a));
  }
  let se = R.status === `failed` && !g ? `border-destructive/40` : `border-border`,
    ce;
  t[47] === se
    ? (ce = t[48])
    : ((ce = M(`overflow-hidden rounded-xl border bg-card`, se)), (t[47] = se), (t[48] = ce));
  let le;
  t[49] === g ? (le = t[50]) : ((le = (0, $.jsx)(rt, { signedIn: g })), (t[49] = g), (t[50] = le));
  let U;
  t[51] === a.appName
    ? (U = t[52])
    : ((U = (0, $.jsx)(`p`, {
        className: `text-sm font-medium text-foreground`,
        children: a.appName,
      })),
      (t[51] = a.appName),
      (t[52] = U));
  let W;
  t[53] === ae
    ? (W = t[54])
    : ((W = (0, $.jsx)(`div`, { className: `text-xs text-muted-foreground`, children: ae })),
      (t[53] = ae),
      (t[54] = W));
  let de;
  t[55] !== U || t[56] !== W
    ? ((de = (0, $.jsxs)(`div`, { className: `min-w-0 flex-1 space-y-0.5`, children: [U, W] })),
      (t[55] = U),
      (t[56] = W),
      (t[57] = de))
    : (de = t[57]);
  let G;
  t[58] === H
    ? (G = t[59])
    : ((G = (0, $.jsx)(`div`, { className: `shrink-0`, children: H })), (t[58] = H), (t[59] = G));
  let K;
  t[60] !== le || t[61] !== de || t[62] !== G
    ? ((K = (0, $.jsxs)(`div`, {
        className: `flex items-center gap-3 p-3`,
        children: [le, de, G],
      })),
      (t[60] = le),
      (t[61] = de),
      (t[62] = G),
      (t[63] = K))
    : (K = t[63]);
  let q;
  t[64] !== j || t[65] !== N || t[66] !== V
    ? ((q =
        V === null
          ? null
          : (0, $.jsxs)(`div`, {
              className: `grid gap-4 border-t border-border bg-muted/40 px-3 py-4 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-6`,
              children: [
                (0, $.jsxs)(`div`, {
                  className: `flex items-center gap-2`,
                  children: [
                    (0, $.jsx)(it, { code: V.userCode }),
                    (0, $.jsx)(ee, {
                      size: `icon-xs`,
                      variant: `ghost`,
                      "aria-label": `Copy code`,
                      onClick: () => j(V.userCode, void 0),
                      children: N
                        ? (0, $.jsx)(i, { className: `size-3.5` })
                        : (0, $.jsx)(o, { className: `size-3.5` }),
                    }),
                  ],
                }),
                (0, $.jsxs)(`div`, {
                  className: `grid gap-2 sm:justify-items-end`,
                  children: [
                    (0, $.jsxs)(ee, {
                      size: `sm`,
                      render: (0, $.jsx)(`a`, {
                        href: V.verificationUri,
                        target: `_blank`,
                        rel: `noreferrer noopener`,
                      }),
                      onClick: () => j(V.userCode, void 0),
                      children: [
                        `Copy code & open GitHub`,
                        (0, $.jsx)(s, { "aria-hidden": !0, className: `size-3.5` }),
                      ],
                    }),
                    (0, $.jsxs)(`p`, {
                      className: `flex items-center gap-1.5 text-xs text-muted-foreground`,
                      children: [
                        (0, $.jsx)(`span`, {
                          "aria-hidden": !0,
                          className: `size-1.5 rounded-full bg-warning`,
                        }),
                        `Waiting for approval · code expires at `,
                        tt(V.expiresAt),
                      ],
                    }),
                  ],
                }),
              ],
            })),
      (t[64] = j),
      (t[65] = N),
      (t[66] = V),
      (t[67] = q))
    : (q = t[67]);
  let J;
  t[68] !== a.installUrl || t[69] !== a.revokeUrl || t[70] !== g
    ? ((J = g
        ? (0, $.jsxs)(`div`, {
            className: `flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border bg-muted/40 px-3 py-2 text-xs text-muted-foreground`,
            children: [
              (0, $.jsx)(`span`, {
                className: `min-w-0 flex-1`,
                children: `Reaches repositories in accounts and organizations that installed the app.`,
              }),
              (0, $.jsx)(nt, { href: a.installUrl, children: `Install on an organization` }),
              (0, $.jsx)(nt, { href: a.revokeUrl, children: `Manage on GitHub` }),
            ],
          })
        : null),
      (t[68] = a.installUrl),
      (t[69] = a.revokeUrl),
      (t[70] = g),
      (t[71] = J))
    : (J = t[71]);
  let fe;
  t[72] !== g || t[73] !== R.message || t[74] !== R.status
    ? ((fe =
        R.status === `failed` && !g
          ? (0, $.jsx)(`p`, {
              role: `alert`,
              className: `border-t border-destructive/20 bg-destructive/5 px-3 py-2 text-xs text-destructive`,
              children: R.message,
            })
          : null),
      (t[72] = g),
      (t[73] = R.message),
      (t[74] = R.status),
      (t[75] = fe))
    : (fe = t[75]);
  let Y;
  return (
    t[76] !== ce || t[77] !== K || t[78] !== q || t[79] !== J || t[80] !== fe
      ? ((Y = (0, $.jsxs)(`div`, { className: ce, children: [K, q, J, fe] })),
        (t[76] = ce),
        (t[77] = K),
        (t[78] = q),
        (t[79] = J),
        (t[80] = fe),
        (t[81] = Y))
      : (Y = t[81]),
    Y
  );
}
var st = (e) => (typeof e == `string` ? e.length > 0 : e !== void 0);
function ct(e) {
  let t = (0, He.c)(102),
    { environmentId: n, definition: r, credentials: i, onSaved: a } = e,
    o;
  t[0] === r.kind ? (o = t[1]) : ((o = (e) => P(e, r.kind)), (t[0] = r.kind), (t[1] = o));
  let { tokens: c } = ue(n, o),
    l = `save ${r.label} token`,
    u;
  t[2] === l ? (u = t[3]) : ((u = { label: l }), (t[2] = l), (t[3] = u));
  let d = oe(I.updateSettings, u),
    f = r.publicHost ?? ``,
    [p, m] = (0, Ue.useState)(f),
    h = Ie(n),
    [_, v] = (0, Ue.useState)(null),
    [y, x] = (0, Ue.useState)(!1),
    S,
    C,
    w,
    T,
    E;
  if (t[4] !== p || t[5] !== c) {
    ((C = p.trim().toLowerCase()), (T = c[C]));
    let e;
    (t[11] === T ? (e = t[12]) : ((e = st(T)), (t[11] = T), (t[12] = e)), (S = e));
    let n;
    (t[13] === c
      ? (n = t[14])
      : ((n = Object.entries(c).filter(ut).map(lt)), (t[13] = c), (t[14] = n)),
      (w = n),
      (E = JSON.stringify([C, T ?? ``])),
      (t[4] = p),
      (t[5] = c),
      (t[6] = S),
      (t[7] = C),
      (t[8] = w),
      (t[9] = T),
      (t[10] = E));
  } else ((S = t[6]), (C = t[7]), (w = t[8]), (T = t[9]), (E = t[10]));
  let O = E,
    k;
  t[15] !== _ || t[16] !== T || t[17] !== O
    ? ((k = _?.key === O ? _.draft : g(T) ? T : ``),
      (t[15] = _),
      (t[16] = T),
      (t[17] = O),
      (t[18] = k))
    : (k = t[18]);
  let A = k,
    j;
  t[19] === A ? (j = t[20]) : ((j = typeof A == `string` ? A.trim() : A), (t[19] = A), (t[20] = j));
  let M = j,
    N;
  t[21] !== r.kind || t[22] !== n || t[23] !== a || t[24] !== c || t[25] !== d
    ? ((N = async (e, t) => {
        x(!0);
        let i = await d({
          environmentId: n,
          input: { patch: { sourceControlHosts: { [r.kind]: { tokens: { ...c, [e]: t } } } } },
        });
        (x(!1), i._tag === `Success` && (v(null), a()));
      }),
      (t[21] = r.kind),
      (t[22] = n),
      (t[23] = a),
      (t[24] = c),
      (t[25] = d),
      (t[26] = N))
    : (N = t[26]);
  let F = N,
    L;
  t[27] !== C || t[28] !== F || t[29] !== M
    ? ((L = (e) => {
        (e.preventDefault(), C && M !== `` && F(C, M));
      }),
      (t[27] = C),
      (t[28] = F),
      (t[29] = M),
      (t[30] = L))
    : (L = t[30]);
  let R;
  t[31] === i.tokenEnvVar
    ? (R = t[32])
    : ((R = (0, $.jsx)(`code`, {
        className: `rounded bg-muted px-1 py-px text-2xs`,
        children: i.tokenEnvVar,
      })),
      (t[31] = i.tokenEnvVar),
      (t[32] = R));
  let z;
  t[33] === i.cliName
    ? (z = t[34])
    : ((z = (0, $.jsx)(`code`, {
        className: `rounded bg-muted px-1 py-px text-2xs`,
        children: i.cliName,
      })),
      (t[33] = i.cliName),
      (t[34] = z));
  let B;
  t[35] !== i || t[36] !== f || t[37] !== C
    ? ((B =
        C || f
          ? (0, $.jsxs)(b, {
              render: (0, $.jsx)(`a`, {
                href: i.newTokenUrl(C || f),
                target: `_blank`,
                rel: `noreferrer noopener`,
              }),
              children: [
                `Create a token`,
                (0, $.jsx)(s, { "aria-hidden": !0, className: `size-3` }),
              ],
            })
          : null),
      (t[35] = i),
      (t[36] = f),
      (t[37] = C),
      (t[38] = B))
    : (B = t[38]);
  let te;
  t[39] !== i.cliLabel ||
  t[40] !== i.tokenAccess ||
  t[41] !== r.label ||
  t[42] !== z ||
  t[43] !== B ||
  t[44] !== R
    ? ((te = (0, $.jsxs)(`p`, {
        className: `max-w-2xl text-xs leading-relaxed text-muted-foreground`,
        children: [
          `A token saved here is used before`,
          ` `,
          R,
          ` `,
          `and the`,
          ` `,
          z,
          ` login, so `,
          r.label,
          ` works without the `,
          i.cliLabel,
          `. Give it`,
          ` `,
          i.tokenAccess,
          `.`,
          ` `,
          B,
        ],
      })),
      (t[39] = i.cliLabel),
      (t[40] = i.tokenAccess),
      (t[41] = r.label),
      (t[42] = z),
      (t[43] = B),
      (t[44] = R),
      (t[45] = te))
    : (te = t[45]);
  let ne = `${r.kind}-token-host-${n}`,
    re;
  t[46] === ne
    ? (re = t[47])
    : ((re = (0, $.jsx)(ye, { htmlFor: ne, children: `Host` })), (t[46] = ne), (t[47] = re));
  let V = `${r.kind}-token-host-${n}`,
    ie;
  t[48] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ie = (e) => m(e.target.value)), (t[48] = ie))
    : (ie = t[48]);
  let ae;
  t[49] !== f || t[50] !== p || t[51] !== V
    ? ((ae = (0, $.jsx)(D, {
        id: V,
        autoComplete: `off`,
        size: `sm`,
        placeholder: f,
        value: p,
        onChange: ie,
      })),
      (t[49] = f),
      (t[50] = p),
      (t[51] = V),
      (t[52] = ae))
    : (ae = t[52]);
  let H;
  t[53] !== re || t[54] !== ae
    ? ((H = (0, $.jsxs)(`div`, { className: `grid gap-1.5`, children: [re, ae] })),
      (t[53] = re),
      (t[54] = ae),
      (t[55] = H))
    : (H = t[55]);
  let se = `${r.kind}-token-${n}`,
    ce;
  t[56] === se
    ? (ce = t[57])
    : ((ce = (0, $.jsx)(ye, { htmlFor: se, children: `Token` })), (t[56] = se), (t[57] = ce));
  let le = `${r.kind}-token-${n}`,
    U = `${r.label} token`,
    W;
  t[58] !== S || t[59] !== T
    ? ((W = S && !g(T)), (t[58] = S), (t[59] = T), (t[60] = W))
    : (W = t[60]);
  let de, G;
  t[61] === O
    ? ((de = t[62]), (G = t[63]))
    : ((de = (e) => v({ key: O, draft: e.target.value })),
      (G = (e) => v({ key: O, draft: e ?? `` })),
      (t[61] = O),
      (t[62] = de),
      (t[63] = G));
  let K;
  t[64] !== A ||
  t[65] !== n ||
  t[66] !== h ||
  t[67] !== le ||
  t[68] !== U ||
  t[69] !== W ||
  t[70] !== de ||
  t[71] !== G
    ? ((K = (0, $.jsx)(Le, {
        id: le,
        size: `sm`,
        "aria-label": U,
        environmentId: n,
        configured: W,
        value: A,
        sources: h,
        onChange: de,
        onSecretChange: G,
      })),
      (t[64] = A),
      (t[65] = n),
      (t[66] = h),
      (t[67] = le),
      (t[68] = U),
      (t[69] = W),
      (t[70] = de),
      (t[71] = G),
      (t[72] = K))
    : (K = t[72]);
  let q;
  t[73] !== ce || t[74] !== K
    ? ((q = (0, $.jsxs)(`div`, { className: `grid gap-1.5`, children: [ce, K] })),
      (t[73] = ce),
      (t[74] = K),
      (t[75] = q))
    : (q = t[75]);
  let J;
  t[76] !== H || t[77] !== q
    ? ((J = (0, $.jsxs)(`div`, {
        className: `grid gap-3 sm:grid-cols-[12rem_1fr]`,
        children: [H, q],
      })),
      (t[76] = H),
      (t[77] = q),
      (t[78] = J))
    : (J = t[78]);
  let fe =
      w.length === 0
        ? `No token saved; the server uses ${i.tokenEnvVar} or the ${i.cliName} login.`
        : `Saved for ${w.join(`, `)}.`,
    Y;
  t[79] === fe
    ? (Y = t[80])
    : ((Y = (0, $.jsx)(`p`, { className: `text-xs text-muted-foreground`, children: fe })),
      (t[79] = fe),
      (t[80] = Y));
  let pe;
  t[81] !== S || t[82] !== C || t[83] !== F || t[84] !== y
    ? ((pe = S
        ? (0, $.jsx)(ee, {
            size: `xs`,
            variant: `outline`,
            disabled: y,
            onClick: () => void F(C, ``),
            children: `Remove`,
          })
        : null),
      (t[81] = S),
      (t[82] = C),
      (t[83] = F),
      (t[84] = y),
      (t[85] = pe))
    : (pe = t[85]);
  let X = !C || M === `` || y,
    me;
  t[86] === X
    ? (me = t[87])
    : ((me = (0, $.jsx)(ee, { type: `submit`, size: `xs`, disabled: X, children: `Save` })),
      (t[86] = X),
      (t[87] = me));
  let he;
  t[88] !== pe || t[89] !== me
    ? ((he = (0, $.jsxs)(`div`, { className: `flex shrink-0 gap-2`, children: [pe, me] })),
      (t[88] = pe),
      (t[89] = me),
      (t[90] = he))
    : (he = t[90]);
  let Z;
  t[91] !== Y || t[92] !== he
    ? ((Z = (0, $.jsxs)(`div`, {
        className: `flex items-center justify-between gap-3`,
        children: [Y, he],
      })),
      (t[91] = Y),
      (t[92] = he),
      (t[93] = Z))
    : (Z = t[93]);
  let Q;
  t[94] !== y || t[95] !== te || t[96] !== J || t[97] !== Z
    ? ((Q = (0, $.jsxs)(`fieldset`, { disabled: y, className: `contents`, children: [te, J, Z] })),
      (t[94] = y),
      (t[95] = te),
      (t[96] = J),
      (t[97] = Z),
      (t[98] = Q))
    : (Q = t[98]);
  let ge;
  return (
    t[99] !== Q || t[100] !== L
      ? ((ge = (0, $.jsx)(`form`, { className: `grid gap-3`, onSubmit: L, children: Q })),
        (t[99] = Q),
        (t[100] = L),
        (t[101] = ge))
      : (ge = t[101]),
    ge
  );
}
function lt(e) {
  let [t] = e;
  return t;
}
function ut(e) {
  let [, t] = e;
  return st(t);
}
var dt = {
  repo_conventions: {
    label: `Repository conventions`,
    description: `Commit messages and pull request titles and descriptions match each project's history.`,
  },
  conventional_commits: {
    label: `Conventional Commits`,
    description: `Conventional Commit prefixes, with short pull request titles and descriptions.`,
  },
  custom: {
    label: `Custom instructions`,
    description: `Your instructions shape commit messages and pull request titles and descriptions.`,
  },
};
function ft() {
  let e = (0, He.c)(133),
    t = Ee(),
    n = xe(),
    r;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = [`reviewGuidesEnabled`]), (e[0] = r))
    : (r = e[0]);
  let i = we(r),
    a = se(),
    { environment: o, connectedEnvironments: s, targets: c, target: l } = je(),
    u = o?.environmentId ?? null,
    d = s.length > 0,
    f = le(),
    m = (o?.serverConfig ? f.get(o.environmentId) : void 0) ?? R,
    g;
  e[1] === c
    ? (g = e[2])
    : ((g = (e) => {
        let t = c[0];
        return (
          t !== void 0 &&
          c.some(
            (n) =>
              n.settings.sourceControlWritingStyle[e] !== t.settings.sourceControlWritingStyle[e],
          )
        );
      }),
      (e[1] = c),
      (e[2] = g));
  let y = g,
    b;
  e[3] === y ? (b = e[4]) : ((b = y(`mode`)), (e[3] = y), (e[4] = b));
  let x = b,
    C;
  e[5] === y ? (C = e[6]) : ((C = y(`customInstructions`)), (e[5] = y), (e[6] = C));
  let w = C,
    T;
  e[7] === y ? (T = e[8]) : ((T = y(`followChangeRequestTemplates`)), (e[7] = y), (e[8] = T));
  let E = T,
    D = x || w,
    M;
  e[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = [`sourceControlWriterModelSelection`]), (e[9] = M))
    : (M = e[9]);
  let P = we(M),
    I;
  e[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = [`reviewGuideModelSelection`]), (e[10] = I))
    : (I = e[10]);
  let L = we(I),
    z;
  e[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = [`reviewGuideInstructions`]), (e[11] = z))
    : (z = e[11]);
  let V = we(z),
    ie = (0, Ue.useRef)(!1),
    H;
  e[12] === c ? (H = e[13]) : ((H = c.map(vt).join(`,`)), (e[12] = c), (e[13] = H));
  let oe = H,
    ce = (0, Ue.useRef)(null),
    [ue, U] = (0, Ue.useState)(!1),
    [W, G] = (0, Ue.useState)(null),
    K = t.sourceControlWritingStyle,
    q = p.sourceControlWritingStyle,
    J = D || K.mode !== q.mode || K.customInstructions !== q.customInstructions,
    fe = m.filter(_t),
    Y = j(fe, t, l?.projectId ?? null),
    pe = Fe({
      environmentId: u,
      settings: t,
      providers: fe,
      projectId: l?.projectId ?? null,
      selections: [t.sourceControlWriterModelSelection, t.textGenerationModelSelection],
    }),
    X = pe.entries,
    me;
  e[14] === X ? (me = e[15]) : ((me = new Set(X.filter(gt).map(ht))), (e[14] = X), (e[15] = me));
  let he = me,
    Z,
    ge,
    _e,
    ye,
    be;
  if (
    e[16] !== he ||
    e[17] !== t ||
    e[18] !== l?.projectId ||
    e[19] !== X ||
    e[20] !== pe.providers
  ) {
    let n;
    e[26] === he ? (n = e[27]) : ((n = (e) => he.has(e.instanceId)), (e[26] = he), (e[27] = n));
    let r = pe.providers.filter(n);
    ((_e = O(t, r)),
      (be = t.sourceControlWriterModelSelection !== null),
      (Z = O({ ...t, textGenerationModelSelection: v(t, r, l?.projectId ?? null) }, r)),
      (ge = X.some((e) => e.instanceId === _e.instanceId && e.enabled && e.isAvailable)),
      (ye = h(t, r, Z.instanceId, Z.model)),
      (e[16] = he),
      (e[17] = t),
      (e[18] = l?.projectId),
      (e[19] = X),
      (e[20] = pe.providers),
      (e[21] = Z),
      (e[22] = ge),
      (e[23] = _e),
      (e[24] = ye),
      (e[25] = be));
  } else ((Z = e[21]), (ge = e[22]), (_e = e[23]), (ye = e[24]), (be = e[25]));
  let Ce = ye,
    Te = Ne(t, X, !0),
    Oe;
  if (e[28] !== Z || e[29] !== X) {
    let t;
    (e[31] === Z
      ? (t = e[32])
      : ((t = (e) => e.instanceId === Z.instanceId), (e[31] = Z), (e[32] = t)),
      (Oe = X.find(t)),
      (e[28] = Z),
      (e[29] = X),
      (e[30] = Oe));
  } else Oe = e[30];
  let Pe = Oe,
    Ie = t.reviewGuideModelSelection !== null,
    Le = fe.filter((e) =>
      Y.some((t) => t.instanceId === e.instanceId && t.enabled && t.isAvailable),
    ),
    ze = O({ ...t, textGenerationModelSelection: F(t, Le, l?.projectId ?? null) }, Le),
    Be = h(t, Le, ze.instanceId, ze.model),
    Ve = Y.some((e) => e.instanceId === ze.instanceId && e.enabled && e.isAvailable),
    We = Y.find((e) => e.instanceId === ze.instanceId),
    Ge;
  e[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ge = [`sourceControlWritingStyle`]), (e[33] = Ge))
    : (Ge = e[33]);
  let Ke;
  e[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ke = Q(`source-control-writing-style`)), (e[34] = Ke))
    : (Ke = e[34]);
  let qe = dt[K.mode],
    Je;
  e[35] !== q || e[36] !== J || e[37] !== n
    ? ((Je = J
        ? (0, $.jsx)(ke, {
            label: `commit and pull request writing`,
            onClick: () =>
              n({
                sourceControlWritingStyle: {
                  mode: q.mode,
                  customInstructions: q.customInstructions,
                },
              }),
          })
        : null),
      (e[35] = q),
      (e[36] = J),
      (e[37] = n),
      (e[38] = Je))
    : (Je = e[38]);
  let Ye = x ? null : K.mode,
    Xe;
  e[39] === n
    ? (Xe = e[40])
    : ((Xe = (e) => {
        let t = ce.current?.value.trim();
        n({
          sourceControlWritingStyle: {
            mode: e,
            ...(t === void 0 ? {} : { customInstructions: t }),
          },
        });
      }),
      (e[39] = n),
      (e[40] = Xe));
  let Ze;
  e[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ze = (0, $.jsx)(ne, {
        size: `sm`,
        className: `w-full sm:w-56`,
        "aria-label": `Commit and pull request writing`,
        children: (0, $.jsx)(B, { children: mt }),
      })),
      (e[41] = Ze))
    : (Ze = e[41]);
  let Qe;
  e[42] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Qe = Object.keys(dt)), (e[42] = Qe))
    : (Qe = e[42]);
  let $e;
  e[43] === Symbol.for(`react.memo_cache_sentinel`)
    ? (($e = (0, $.jsx)(te, { align: `end`, alignItemWithTrigger: !1, children: Qe.map(pt) })),
      (e[43] = $e))
    : ($e = e[43]);
  let et;
  e[44] !== Ye || e[45] !== Xe
    ? ((et = (0, $.jsxs)(re, { value: Ye, onValueChange: Xe, children: [Ze, $e] })),
      (e[44] = Ye),
      (e[45] = Xe),
      (e[46] = et))
    : (et = e[46]);
  let tt;
  e[47] !== W ||
  e[48] !== ue ||
  e[49] !== G ||
  e[50] !== U ||
  e[51] !== K.customInstructions ||
  e[52] !== K.mode ||
  e[53] !== n ||
  e[54] !== D
    ? ((tt = D
        ? (0, $.jsx)(`div`, {
            className: `mt-3 max-w-2xl space-y-2 pb-3.5`,
            children: ue
              ? (0, $.jsxs)($.Fragment, {
                  children: [
                    (0, $.jsx)(de, {
                      value: W ?? ``,
                      onChange: (e) => G(e.target.value),
                      rows: 4,
                      "aria-label": `Custom commit and pull request instructions for all selected environments`,
                      placeholder: `Write the instructions each selected environment should use.`,
                    }),
                    (0, $.jsx)(ee, {
                      size: `sm`,
                      variant: `outline`,
                      disabled: W === null,
                      onClick: () => {
                        W !== null &&
                          (n({
                            sourceControlWritingStyle: {
                              mode: `custom`,
                              customInstructions: W.trim(),
                            },
                          }),
                          U(!1));
                      },
                      children: `Apply instructions to all`,
                    }),
                  ],
                })
              : (0, $.jsx)(ee, {
                  size: `sm`,
                  variant: `outline`,
                  onClick: () => {
                    (G(null), U(!0));
                  },
                  children: `Write custom instructions for all`,
                }),
          })
        : K.mode === `custom`
          ? (0, $.jsx)(`div`, {
              className: `mt-3 max-w-2xl pb-3.5`,
              children: (0, $.jsx)(
                de,
                {
                  ref: ce,
                  defaultValue: K.customInstructions,
                  onBlur: (e) => {
                    let t = e.target.value.trim();
                    t !== K.customInstructions &&
                      n({ sourceControlWritingStyle: { customInstructions: t } });
                  },
                  rows: 4,
                  placeholder: `Keep commit subjects under 60 characters. Keep pull request descriptions short and plain.`,
                  "aria-label": `Custom commit and pull request instructions`,
                },
                K.customInstructions,
              ),
            })
          : null),
      (e[47] = W),
      (e[48] = ue),
      (e[49] = G),
      (e[50] = U),
      (e[51] = K.customInstructions),
      (e[52] = K.mode),
      (e[53] = n),
      (e[54] = D),
      (e[55] = tt))
    : (tt = e[55]);
  let nt;
  e[56] !== qe.description || e[57] !== Je || e[58] !== et || e[59] !== tt || e[60] !== D
    ? ((nt = (0, $.jsx)(Se, {
        serverScoped: !0,
        settingKeys: Ge,
        mixed: D,
        ...Ke,
        description: qe.description,
        resetAction: Je,
        control: et,
        children: tt,
      })),
      (e[56] = qe.description),
      (e[57] = Je),
      (e[58] = et),
      (e[59] = tt),
      (e[60] = D),
      (e[61] = nt))
    : (nt = e[61]);
  let rt;
  e[62] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((rt = [`reviewGuidesEnabled`]), (e[62] = rt))
    : (rt = e[62]);
  let it;
  e[63] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((it = Q(`review-guides`)), (e[63] = it))
    : (it = e[63]);
  let at = !i && t.reviewGuidesEnabled,
    ot;
  e[64] === n
    ? (ot = e[65])
    : ((ot = (e) => n({ reviewGuidesEnabled: !!e })), (e[64] = n), (e[65] = ot));
  let st;
  e[66] !== i || e[67] !== at || e[68] !== ot
    ? ((st = (0, $.jsx)(ve, {
        mixed: i,
        checked: at,
        onCheckedChange: ot,
        "aria-label": `Review guides`,
      })),
      (e[66] = i),
      (e[67] = at),
      (e[68] = ot),
      (e[69] = st))
    : (st = e[69]);
  let ct;
  e[70] !== i || e[71] !== st
    ? ((ct = (0, $.jsx)(Se, {
        serverScoped: !0,
        settingKeys: rt,
        mixed: i,
        ...it,
        description: `Add a Guide tab to pull requests. An agent explains the changes and points out decisions that need review.`,
        control: st,
      })),
      (e[70] = i),
      (e[71] = st),
      (e[72] = ct))
    : (ct = e[72]);
  let lt;
  e[73] !== Z ||
  e[74] !== Ve ||
  e[75] !== u ||
  e[76] !== d ||
  e[77] !== Y ||
  e[78] !== V ||
  e[79] !== L ||
  e[80] !== i ||
  e[81] !== We ||
  e[82] !== Be ||
  e[83] !== ze ||
  e[84] !== oe ||
  e[85] !== t ||
  e[86] !== n ||
  e[87] !== Ie ||
  e[88] !== Te
    ? ((lt =
        t.reviewGuidesEnabled || i
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(Se, {
                  serverScoped: !0,
                  settingKeys: [`reviewGuideModelSelection`],
                  ...Q(`review-guide-model`),
                  description: `Must be a coding agent: it reads the pull request over many steps. Off uses the writer model, or Codex or Claude if that model is a text generator.`,
                  control: d
                    ? (0, $.jsxs)(`div`, {
                        className: `flex flex-wrap items-center justify-end gap-2`,
                        children: [
                          (Ie || L) && Ve
                            ? (0, $.jsx)(Me, {
                                environmentId: u,
                                activeInstanceId: ze.instanceId,
                                model: ze.model,
                                lockedProvider: null,
                                instanceEntries: Y,
                                modelOptionsByInstance: Be,
                                triggerClassName: De,
                                triggerAriaLabel: `Review guide model`,
                                ...(L ? { triggerLabel: `Mixed` } : {}),
                                getModelDisabledReason: Te,
                                onInstanceModelChange: (e, t) => {
                                  let r = Te(e, t);
                                  r
                                    ? ae.add({
                                        type: `error`,
                                        title: `Review guide model not saved`,
                                        description: r,
                                      })
                                    : n({ reviewGuideModelSelection: N(L ? null : ze, e, t) });
                                },
                              })
                            : null,
                          Ie && Ve && !L && We
                            ? (0, $.jsx)(_, {
                                provider: We.driverKind,
                                models: We.models,
                                model: ze.model,
                                modelOptions: ze.options ?? [],
                                allowPromptInjectedEffort: !1,
                                includePlanAgent: S(ze.options),
                                triggerClassName: De,
                                onModelOptionsChange: (e) =>
                                  n({ reviewGuideModelSelection: k(ze.instanceId, ze.model, e) }),
                              })
                            : null,
                          (0, $.jsx)(ve, {
                            mixed: L,
                            checked: !L && Ie,
                            disabled: !Ie && !Ve,
                            onCheckedChange: (e) => {
                              if (!e) {
                                n({ reviewGuideModelSelection: null });
                                return;
                              }
                              let r = A(t, Z.instanceId) ? ze : Z,
                                i = Te(r.instanceId, r.model);
                              i
                                ? ae.add({
                                    type: `error`,
                                    title: `Review guide model not saved`,
                                    description: i,
                                  })
                                : n({
                                    reviewGuideModelSelection: k(r.instanceId, r.model, r.options),
                                  });
                            },
                            "aria-label": `Use a separate review guide model`,
                          }),
                        ],
                      })
                    : (0, $.jsx)(`span`, {
                        className: `text-sm text-muted-foreground`,
                        children: `Connect an environment to choose its review guide model.`,
                      }),
                }),
                (0, $.jsx)(Se, {
                  serverScoped: !0,
                  settingKeys: [`reviewGuideInstructions`],
                  ...Q(`review-guide-instructions`),
                  description: `Your preferences for review guides: what to show first, dwell on, or skip. The guide's format and coverage stay the same.`,
                  resetAction:
                    V || t.reviewGuideInstructions !== ``
                      ? (0, $.jsx)(ke, {
                          label: `review guide instructions`,
                          onClick: () => n({ reviewGuideInstructions: `` }),
                        })
                      : null,
                  children: (0, $.jsx)(`div`, {
                    className: `mt-3 max-w-2xl pb-3.5`,
                    children: (0, $.jsx)(
                      de,
                      {
                        "aria-label": `Review guide instructions`,
                        onChange: () => {
                          ie.current = !0;
                        },
                        rows: 4,
                        defaultValue: V ? `` : t.reviewGuideInstructions,
                        placeholder: V
                          ? `Mixed. Enter instructions to apply to all selected targets.`
                          : `Show service interfaces before implementations. Skip test files unless they change behavior. Keep summaries to two sentences.`,
                        onBlur: (e) => {
                          let r = e.target.value.trim();
                          (ie.current &&
                            (V || r !== t.reviewGuideInstructions) &&
                            n({ reviewGuideInstructions: r }),
                            (ie.current = !1));
                        },
                      },
                      `${oe}:${V}:${t.reviewGuideInstructions}`,
                    ),
                  }),
                }),
              ],
            })
          : null),
      (e[73] = Z),
      (e[74] = Ve),
      (e[75] = u),
      (e[76] = d),
      (e[77] = Y),
      (e[78] = V),
      (e[79] = L),
      (e[80] = i),
      (e[81] = We),
      (e[82] = Be),
      (e[83] = ze),
      (e[84] = oe),
      (e[85] = t),
      (e[86] = n),
      (e[87] = Ie),
      (e[88] = Te),
      (e[89] = lt))
    : (lt = e[89]);
  let ut;
  e[90] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ut = Q(`follow-change-request-templates`)), (e[90] = ut))
    : (ut = e[90]);
  let ft;
  e[91] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ft = [ut.id, Q(`source-control-writer-model`).id]), (e[91] = ft))
    : (ft = e[91]);
  let yt;
  e[92] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((yt = [`sourceControlWritingStyle`]), (e[92] = yt))
    : (yt = e[92]);
  let bt;
  e[93] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((bt = Q(`follow-change-request-templates`)), (e[93] = bt))
    : (bt = e[93]);
  let xt;
  e[94] !== q || e[95] !== K.followChangeRequestTemplates || e[96] !== E || e[97] !== n
    ? ((xt =
        E || K.followChangeRequestTemplates !== q.followChangeRequestTemplates
          ? (0, $.jsx)(ke, {
              label: `pull request templates`,
              onClick: () =>
                n({
                  sourceControlWritingStyle: {
                    followChangeRequestTemplates: q.followChangeRequestTemplates,
                  },
                }),
            })
          : null),
      (e[94] = q),
      (e[95] = K.followChangeRequestTemplates),
      (e[96] = E),
      (e[97] = n),
      (e[98] = xt))
    : (xt = e[98]);
  let St = !E && K.followChangeRequestTemplates,
    Ct;
  e[99] === n
    ? (Ct = e[100])
    : ((Ct = (e) => n({ sourceControlWritingStyle: { followChangeRequestTemplates: !!e } })),
      (e[99] = n),
      (e[100] = Ct));
  let wt;
  e[101] !== St || e[102] !== Ct || e[103] !== E
    ? ((wt = (0, $.jsx)(ve, {
        mixed: E,
        checked: St,
        onCheckedChange: Ct,
        "aria-label": `Follow pull request templates`,
      })),
      (e[101] = St),
      (e[102] = Ct),
      (e[103] = E),
      (e[104] = wt))
    : (wt = e[104]);
  let Tt;
  e[105] !== xt || e[106] !== wt || e[107] !== E
    ? ((Tt = (0, $.jsx)(Se, {
        serverScoped: !0,
        settingKeys: yt,
        mixed: E,
        ...bt,
        description: `Use the repository's pull request template when it has one.`,
        resetAction: xt,
        control: wt,
      })),
      (e[105] = xt),
      (e[106] = wt),
      (e[107] = E),
      (e[108] = Tt))
    : (Tt = e[108]);
  let Et, Dt;
  e[109] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Et = [`sourceControlWriterModelSelection`]),
      (Dt = Q(`source-control-writer-model`)),
      (e[109] = Et),
      (e[110] = Dt))
    : ((Et = e[109]), (Dt = e[110]));
  let Ot;
  e[111] !== Z ||
  e[112] !== ge ||
  e[113] !== _e ||
  e[114] !== u ||
  e[115] !== d ||
  e[116] !== P ||
  e[117] !== Ce ||
  e[118] !== a ||
  e[119] !== n ||
  e[120] !== be ||
  e[121] !== X ||
  e[122] !== Pe ||
  e[123] !== Te
    ? ((Ot = (0, $.jsx)(Se, {
        serverScoped: !0,
        settingKeys: Et,
        ...Dt,
        description: `Model for commit messages, pull request text, and branch or bookmark names. When disabled, use the text generation model configured for this environment.`,
        control: d
          ? (0, $.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-end gap-2`,
              children: [
                be && !ge
                  ? (0, $.jsx)(`span`, {
                      className: `text-sm text-muted-foreground`,
                      children: `No text generation providers available.`,
                    })
                  : null,
                be && ge
                  ? (0, $.jsx)(Me, {
                      environmentId: u,
                      activeInstanceId: Z.instanceId,
                      model: Z.model,
                      lockedProvider: null,
                      instanceEntries: X,
                      modelOptionsByInstance: Ce,
                      triggerClassName: De,
                      triggerAriaLabel: `Source control writer model`,
                      ...(P ? { triggerLabel: `Mixed` } : {}),
                      ...(u
                        ? {
                            onOpenProviderSetup: (e) => {
                              a({
                                to: `/settings/providers`,
                                search: { environmentId: u, instanceId: e },
                              });
                            },
                          }
                        : {}),
                      getModelDisabledReason: Te,
                      onInstanceModelChange: (e, t) => {
                        let r = Te(e, t);
                        r
                          ? ae.add({
                              type: `error`,
                              title: `Source control writer model not saved`,
                              description: r,
                            })
                          : n({ sourceControlWriterModelSelection: N(P ? null : Z, e, t) });
                      },
                    })
                  : null,
                be && ge && !P && Pe
                  ? (0, $.jsx)(_, {
                      provider: Pe.driverKind,
                      models: Pe.models,
                      model: Z.model,
                      modelOptions: Z.options ?? [],
                      allowPromptInjectedEffort: !1,
                      includePlanAgent: S(Z.options),
                      triggerClassName: De,
                      onModelOptionsChange: (e) =>
                        n({ sourceControlWriterModelSelection: k(Z.instanceId, Z.model, e) }),
                    })
                  : null,
                (0, $.jsx)(ve, {
                  checked: be,
                  disabled: !be && !ge,
                  onCheckedChange: (e) => {
                    if (e) {
                      let e = Te(_e.instanceId, _e.model);
                      if (e) {
                        ae.add({ type: `error`, title: `Writer model not saved`, description: e });
                        return;
                      }
                    }
                    n({
                      sourceControlWriterModelSelection: e
                        ? k(_e.instanceId, _e.model, _e.options)
                        : null,
                    });
                  },
                  "aria-label": `Use a separate source control writer model`,
                }),
              ],
            })
          : (0, $.jsx)(`span`, {
              className: `text-sm text-muted-foreground`,
              children: `Connect an environment to choose its source control writer model.`,
            }),
      })),
      (e[111] = Z),
      (e[112] = ge),
      (e[113] = _e),
      (e[114] = u),
      (e[115] = d),
      (e[116] = P),
      (e[117] = Ce),
      (e[118] = a),
      (e[119] = n),
      (e[120] = be),
      (e[121] = X),
      (e[122] = Pe),
      (e[123] = Te),
      (e[124] = Ot))
    : (Ot = e[124]);
  let kt;
  e[125] !== Tt || e[126] !== Ot
    ? ((kt = (0, $.jsxs)(Re, { targetIds: ft, children: [Tt, Ot] })),
      (e[125] = Tt),
      (e[126] = Ot),
      (e[127] = kt))
    : (kt = e[127]);
  let At;
  return (
    e[128] !== nt || e[129] !== ct || e[130] !== lt || e[131] !== kt
      ? ((At = (0, $.jsxs)(Ae, {
          id: `source-control-text-generation`,
          title: `Commits & pull requests`,
          children: [nt, ct, lt, kt],
        })),
        (e[128] = nt),
        (e[129] = ct),
        (e[130] = lt),
        (e[131] = kt),
        (e[132] = At))
      : (At = e[132]),
    At
  );
}
function pt(e) {
  return (0, $.jsx)(z, { hideIndicator: !0, value: e, children: dt[e].label }, e);
}
function mt(e) {
  return e === null ? `Mixed` : dt[e].label;
}
function ht(e) {
  return e.instanceId;
}
function gt(e) {
  return e.enabled && e.isAvailable;
}
function _t(e) {
  return e.supportsTextGeneration !== !1;
}
function vt(e) {
  return `${e.environmentId}:${e.projectId}`;
}
var yt = { versionControlSystems: [], sourceControlProviders: [] },
  bt = { git: Z, jj: he },
  xt = [`primary`, `secondary`];
function St(e) {
  return E(e);
}
function Ct(e) {
  return `auth` in e;
}
function wt(e) {
  return !Ct(e) && !e.implemented;
}
function Tt(e) {
  return e.status === `authenticated`
    ? { label: `Authenticated`, badge: null }
    : e.status === `unauthenticated`
      ? { label: `Not authenticated`, badge: `secondary` }
      : { label: `Status unknown`, badge: null };
}
function Et(e) {
  let t = (0, He.c)(2),
    n;
  return (
    t[0] === e.account
      ? (n = t[1])
      : ((n = (0, $.jsx)(Ve, {
          value: e.account,
          ariaLabel: `Toggle source control account visibility`,
          revealTooltip: `Click to reveal account`,
          hideTooltip: `Click to hide account`,
        })),
        (t[0] = e.account),
        (t[1] = n)),
    n
  );
}
function Dt(e) {
  return wt(e)
    ? `bg-muted-foreground/35`
    : Ct(e)
      ? e.status === `available` && e.auth.status === `authenticated`
        ? `bg-success`
        : `bg-muted-foreground/35`
      : e.status === `available`
        ? `bg-success`
        : `bg-warning`;
}
function Ot(e) {
  let t = Ct(e) ? y.find(e.kind) : void 0,
    n = Ct(e) ? t && _e(t) : bt[e.kind];
  return n ? (0, $.jsx)(n, { className: `size-4.5 text-foreground/80`, "aria-hidden": !0 }) : null;
}
function kt(e) {
  let t = (0, He.c)(11),
    { item: n } = e,
    r,
    i,
    a,
    o;
  if (t[0] !== n) {
    o = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = Dt(n),
        t = Ot(n);
      if (!t) {
        o = (0, $.jsx)(`span`, {
          className: M(`size-2 shrink-0 rounded-full`, e),
          "aria-hidden": !0,
        });
        break bb0;
      }
      ((i = `relative inline-flex size-5 shrink-0 items-center justify-center`),
        (a = t),
        (r = M(
          `pointer-events-none absolute -left-0.5 -top-0.5 size-2 rounded-full ring-2 ring-background`,
          e,
        )));
    }
    ((t[0] = n), (t[1] = r), (t[2] = i), (t[3] = a), (t[4] = o));
  } else ((r = t[1]), (i = t[2]), (a = t[3]), (o = t[4]));
  if (o !== Symbol.for(`react.early_return_sentinel`)) return o;
  let s;
  t[5] === r
    ? (s = t[6])
    : ((s = (0, $.jsx)(`span`, { className: r, "aria-hidden": !0 })), (t[5] = r), (t[6] = s));
  let c;
  return (
    t[7] !== i || t[8] !== a || t[9] !== s
      ? ((c = (0, $.jsxs)(`span`, { className: i, children: [a, s] })),
        (t[7] = i),
        (t[8] = a),
        (t[9] = s),
        (t[10] = c))
      : (c = t[10]),
    c
  );
}
function At({ item: e, auth: t, authAccount: n }) {
  if (wt(e))
    return (0, $.jsxs)(`span`, { children: [`Support for `, e.label, ` is coming soon.`] });
  if (e.status !== `available`)
    return (0, $.jsxs)(`span`, { children: [`Not available on this server: `, e.installHint] });
  if (t) {
    if (t.status === `authenticated`) {
      let e = St(t.detail);
      return (0, $.jsxs)($.Fragment, {
        children: [
          (0, $.jsx)(`span`, { children: `Authenticated` }),
          n
            ? (0, $.jsxs)($.Fragment, {
                children: [
                  (0, $.jsx)(`span`, { "aria-hidden": !0, children: `as` }),
                  (0, $.jsx)(Et, { account: n }),
                ],
              })
            : null,
          e ? (0, $.jsxs)(`span`, { children: [`· `, e] }) : null,
        ],
      });
    }
    if (!e.executable && t.status === `unauthenticated`)
      return (0, $.jsxs)(`span`, { children: [`Available. `, e.installHint] });
    if (t.status === `unauthenticated` && t.accounts?.some((e) => e.authenticated))
      return (0, $.jsx)(`span`, {
        children: St(t.detail) ?? `Every ${e.label} host is turned off.`,
      });
    if (t.status === `unauthenticated`)
      return (0, $.jsxs)(`span`, {
        children: [
          e.label,
          ` is not authenticated on this server. Sign in or configure credentials using the `,
          (0, $.jsx)(`code`, {
            className: `rounded bg-muted px-1 py-px text-2xs`,
            children: e.executable,
          }),
          ` tool on the server host to enable change request features.`,
        ],
      });
    let r = St(t.detail);
    return (0, $.jsxs)(`span`, {
      children: [`Could not verify `, e.label, `. `, r ?? e.installHint],
    });
  }
  return (0, $.jsx)(`span`, { children: `Available` });
}
function jt(e) {
  let t = (0, He.c)(50),
    { item: n, offered: r, children: i } = e,
    o;
  t[0] === n.version ? (o = t[1]) : ((o = St(n.version)), (t[0] = n.version), (t[1] = o));
  let s = o,
    c = Ct(n) ? n.auth : null,
    l;
  t[2] === c ? (l = t[3]) : ((l = c ? Tt(c) : null), (t[2] = c), (t[3] = l));
  let d = l,
    f = c ? St(c.account) : null,
    [p, m] = (0, Ue.useState)(!1),
    h = i !== void 0,
    g = Ce(),
    [_, v] = (0, Ue.useState)(null);
  (g === ge(n.kind) && !p && _ !== g && m(!0), _ !== g && v(g));
  let y;
  t[4] === n
    ? (y = t[5])
    : ((y = M(
        `first:rounded-t-xl last:rounded-b-xl transition-colors hover:bg-muted/20`,
        wt(n) && `opacity-80`,
      )),
      (t[4] = n),
      (t[5] = y));
  let b;
  t[6] === n ? (b = t[7]) : ((b = (0, $.jsx)(kt, { item: n })), (t[6] = n), (t[7] = b));
  let S;
  t[8] === n.label
    ? (S = t[9])
    : ((S = (0, $.jsx)(`span`, {
        className: `truncate text-sm font-medium text-foreground`,
        children: n.label,
      })),
      (t[8] = n.label),
      (t[9] = S));
  let w;
  t[10] === s
    ? (w = t[11])
    : ((w = s
        ? (0, $.jsx)(`code`, { className: `text-xs text-muted-foreground`, children: s })
        : null),
      (t[10] = s),
      (t[11] = w));
  let E;
  t[12] === n
    ? (E = t[13])
    : ((E = wt(n)
        ? (0, $.jsx)(T, { variant: `warning`, size: `sm`, children: `Coming Soon` })
        : null),
      (t[12] = n),
      (t[13] = E));
  let D;
  t[14] === d
    ? (D = t[15])
    : ((D = d?.badge ? (0, $.jsx)(T, { variant: d.badge, size: `sm`, children: d.label }) : null),
      (t[14] = d),
      (t[15] = D));
  let O;
  t[16] !== E || t[17] !== D || t[18] !== b || t[19] !== S || t[20] !== w
    ? ((O = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 flex-wrap items-center gap-2`,
        children: [b, S, w, E, D],
      })),
      (t[16] = E),
      (t[17] = D),
      (t[18] = b),
      (t[19] = S),
      (t[20] = w),
      (t[21] = O))
    : (O = t[21]);
  let k = At({ item: n, auth: c, authAccount: f }),
    A;
  t[22] === k
    ? (A = t[23])
    : ((A = (0, $.jsx)(`p`, {
        className: `flex min-w-0 flex-wrap items-center gap-x-1 text-xs leading-normal text-muted-foreground/80`,
        children: k,
      })),
      (t[22] = k),
      (t[23] = A));
  let j;
  t[24] !== O || t[25] !== A
    ? ((j = (0, $.jsxs)(`div`, { className: `min-w-0 flex-1 space-y-1`, children: [O, A] })),
      (t[24] = O),
      (t[25] = A),
      (t[26] = j))
    : (j = t[26]);
  let N;
  t[27] !== h || t[28] !== p || t[29] !== n.label || t[30] !== m
    ? ((N = h
        ? (0, $.jsx)(ee, {
            size: `icon-xs`,
            variant: `ghost-muted`,
            onClick: () => m(Mt),
            "aria-expanded": p,
            "aria-label": `Toggle ${n.label} details`,
            children: (0, $.jsx)(a, {
              className: M(`size-3.5 transition-transform`, p && `rotate-180`),
            }),
          })
        : null),
      (t[27] = h),
      (t[28] = p),
      (t[29] = n.label),
      (t[30] = m),
      (t[31] = N))
    : (N = t[31]);
  let P;
  t[32] !== n || t[33] !== r
    ? ((P = r
        ? (0, $.jsxs)(C, {
            children: [
              (0, $.jsx)(u, {
                render: (0, $.jsx)(ve, {
                  checked: r.checked,
                  disabled: r.disabled,
                  onCheckedChange: r.onChange,
                  "aria-label": `Offer ${n.label} when adding or publishing a project`,
                }),
              }),
              (0, $.jsx)(x, { side: `top`, children: `Offer when adding or publishing a project` }),
            ],
          })
        : wt(n)
          ? null
          : (0, $.jsx)(ve, {
              checked: n.status === `available`,
              disabled: !0,
              "aria-label": `${n.label} availability`,
            })),
      (t[32] = n),
      (t[33] = r),
      (t[34] = P))
    : (P = t[34]);
  let F;
  t[35] !== N || t[36] !== P
    ? ((F = (0, $.jsxs)(`div`, {
        className: `flex w-full shrink-0 items-center gap-2 sm:w-auto sm:justify-end`,
        children: [N, P],
      })),
      (t[35] = N),
      (t[36] = P),
      (t[37] = F))
    : (F = t[37]);
  let I;
  t[38] !== j || t[39] !== F
    ? ((I = (0, $.jsx)(`div`, {
        className: `px-3 py-3 sm:px-4`,
        children: (0, $.jsxs)(`div`, {
          className: `flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between`,
          children: [j, F],
        }),
      })),
      (t[38] = j),
      (t[39] = F),
      (t[40] = I))
    : (I = t[40]);
  let L;
  t[41] !== i || t[42] !== h || t[43] !== p || t[44] !== m
    ? ((L = h
        ? (0, $.jsx)(me, {
            open: p,
            onOpenChange: m,
            children: (0, $.jsx)(X, {
              children: (0, $.jsx)(`div`, { className: `px-3 pb-4 pt-1 sm:px-4`, children: i }),
            }),
          })
        : null),
      (t[41] = i),
      (t[42] = h),
      (t[43] = p),
      (t[44] = m),
      (t[45] = L))
    : (L = t[45]);
  let R;
  return (
    t[46] !== I || t[47] !== L || t[48] !== y
      ? ((R = (0, $.jsxs)(`div`, { className: y, children: [I, L] })),
        (t[46] = I),
        (t[47] = L),
        (t[48] = y),
        (t[49] = R))
      : (R = t[49]),
    R
  );
}
function Mt(e) {
  return !e;
}
function Nt(e) {
  let t = (0, He.c)(4),
    { title: n, headerAction: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`) ? ((i = xt.map(Pt)), (t[0] = i)) : (i = t[0]);
  let a;
  return (
    t[1] !== r || t[2] !== n
      ? ((a = (0, $.jsx)(Ae, { title: n, headerAction: r, children: i })),
        (t[1] = r),
        (t[2] = n),
        (t[3] = a))
      : (a = t[3]),
    a
  );
}
function Pt(e) {
  return (0, $.jsx)(
    `div`,
    {
      className: `first:rounded-t-xl last:rounded-b-xl px-3 py-3 sm:px-4`,
      children: (0, $.jsxs)(`div`, {
        className: `flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between`,
        children: [
          (0, $.jsxs)(`div`, {
            className: `min-w-0 flex-1 space-y-2`,
            children: [
              (0, $.jsxs)(`div`, {
                className: `flex items-center gap-2`,
                children: [
                  (0, $.jsxs)(`span`, {
                    className: `relative inline-flex size-5 shrink-0 items-center justify-center`,
                    children: [
                      (0, $.jsx)(U, { className: `size-4.5` }),
                      (0, $.jsx)(U, {
                        shape: `pill`,
                        className: `pointer-events-none absolute -left-0.5 -top-0.5 size-2`,
                        "aria-hidden": !0,
                      }),
                    ],
                  }),
                  (0, $.jsx)(U, { shape: `pill`, className: `h-4 w-28` }),
                  (0, $.jsx)(U, { shape: `pill`, className: `h-5 w-14` }),
                ],
              }),
              (0, $.jsx)(U, { shape: `pill`, className: `h-3 w-full max-w-xs` }),
            ],
          }),
          (0, $.jsxs)(`div`, {
            className: `flex shrink-0 items-center gap-2`,
            children: [
              (0, $.jsx)(U, { className: `size-7` }),
              (0, $.jsx)(U, { shape: `pill`, className: `h-5 w-9` }),
            ],
          }),
        ],
      }),
    },
    e,
  );
}
function Ft(e) {
  let t = (0, He.c)(18),
    { error: n, isPending: r, onScan: i } = e,
    a = n !== null,
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = Q(`source-control`)), (t[0] = o))
    : (o = t[0]);
  let s;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, $.jsx)(K, { variant: `icon`, children: (0, $.jsx)(W.pullRequest, {}) })),
      (t[1] = s))
    : (s = t[1]);
  let c = a ? `Could not scan the server environment` : `Nothing detected yet`,
    l;
  t[2] === c ? (l = t[3]) : ((l = (0, $.jsx)(fe, { children: c })), (t[2] = c), (t[3] = l));
  let u = a
      ? n
      : `Install Git on the server, add optional hosting integrations or credentials your workspace needs, then rescan.`,
    d;
  t[4] === u ? (d = t[5]) : ((d = (0, $.jsx)(Y, { children: u })), (t[4] = u), (t[5] = d));
  let f;
  t[6] !== l || t[7] !== d
    ? ((f = (0, $.jsxs)(q, { children: [l, d] })), (t[6] = l), (t[7] = d), (t[8] = f))
    : (f = t[8]);
  let p;
  t[9] === r
    ? (p = t[10])
    : ((p = (0, $.jsx)(V, { size: `sm`, refreshing: r })), (t[9] = r), (t[10] = p));
  let m;
  t[11] !== r || t[12] !== i || t[13] !== p
    ? ((m = (0, $.jsx)(J, {
        children: (0, $.jsxs)(ee, {
          size: `sm`,
          variant: `outline`,
          onClick: i,
          disabled: r,
          children: [p, `Scan`],
        }),
      })),
      (t[11] = r),
      (t[12] = i),
      (t[13] = p),
      (t[14] = m))
    : (m = t[14]);
  let h;
  return (
    t[15] !== f || t[16] !== m
      ? ((h = (0, $.jsx)(Ae, {
          id: o.id,
          title: `Server environment`,
          children: (0, $.jsxs)(pe, { children: [s, f, m] }),
        })),
        (t[15] = f),
        (t[16] = m),
        (t[17] = h))
      : (h = t[17]),
    h
  );
}
function It() {
  let e = (0, He.c)(44),
    { scope: t, environment: n, connectedEnvironments: r } = je(),
    i = n?.connection.phase === `connected` ? n.environmentId : null,
    a = t.environmentIds.length !== 1 && r.length > 1 && n ? ` · ${n.label}` : ``,
    o;
  e[0] === i
    ? (o = e[1])
    : ((o = i === null ? null : L.discovery({ environmentId: i, input: {} })),
      (e[0] = i),
      (e[1] = o));
  let s = H(o),
    c = s.data ?? yt,
    l = c.versionControlSystems.length > 0,
    d = l || c.sourceControlProviders.length > 0,
    p = s.isPending && s.data === null,
    m;
  e[2] === s
    ? (m = e[3])
    : ((m = () => {
        s.refresh();
      }),
      (e[2] = s),
      (e[3] = m));
  let h = m,
    g;
  e[4] === s
    ? (g = e[5])
    : ((g = () => {
        s.isPending || s.refresh();
      }),
      (e[4] = s),
      (e[5] = g));
  let _ = i !== null,
    v = `source-control-discovery:${i}`,
    b;
  (e[6] !== _ || e[7] !== v
    ? ((b = { enabled: _, key: v, intervalMs: null }), (e[6] = _), (e[7] = v), (e[8] = b))
    : (b = e[8]),
    ce(g, b));
  let S = n?.serverConfig?.settings.offeredSourceControlProviders,
    w;
  e[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = { label: `save source control providers` }), (e[9] = w))
    : (w = e[9]);
  let T = oe(I.updateSettings, w),
    D;
  e[10] === i ? (D = e[11]) : ((D = I.updateSettings.permissionAtom(i)), (e[10] = i), (e[11] = D));
  let O = f(D),
    k;
  e[12] !== i || e[13] !== h
    ? ((k = (e) => {
        let t = y.find(e.kind);
        if (!t?.settings || i === null) return;
        let { credentials: n } = t;
        return n
          ? (0, $.jsx)(Oe, {
              id: ge(e.kind),
              children: (0, $.jsxs)(`div`, {
                className: `grid gap-6`,
                children: [
                  n.appSignIn && e.appSignIn === !0
                    ? (0, $.jsx)(
                        ot,
                        {
                          environmentId: i,
                          definition: t,
                          appSignIn: n.appSignIn,
                          account: E(e.auth.account),
                          onChanged: h,
                        },
                        `sign-in-${i}`,
                      )
                    : null,
                  n.appSignIn && e.appSignIn === !0
                    ? (0, $.jsxs)(`div`, {
                        className: `flex items-center gap-3 text-2xs text-muted-foreground`,
                        children: [
                          (0, $.jsx)(`span`, {
                            "aria-hidden": !0,
                            className: `h-px flex-1 bg-border`,
                          }),
                          `Or use your own credentials`,
                          (0, $.jsx)(`span`, {
                            "aria-hidden": !0,
                            className: `h-px flex-1 bg-border`,
                          }),
                        ],
                      })
                    : null,
                  (0, $.jsx)(
                    ct,
                    { environmentId: i, definition: t, credentials: n, onSaved: h },
                    `token-${i}`,
                  ),
                  e.status === `available`
                    ? (0, $.jsx)(
                        Qe,
                        {
                          environmentId: i,
                          definition: t,
                          credentials: n,
                          auth: e.auth,
                          onSaved: h,
                        },
                        i,
                      )
                    : null,
                ],
              }),
            })
          : (0, $.jsx)(Oe, {
              id: ge(e.kind),
              children: (0, $.jsx)(
                We,
                { environmentId: i, definition: { ...t, settings: t.settings }, onSaved: h },
                i,
              ),
            });
      }),
      (e[12] = i),
      (e[13] = h),
      (e[14] = k))
    : (k = e[14]);
  let A = k,
    j;
  e[15] === s.isPending
    ? (j = e[16])
    : ((j = (0, $.jsx)(V, { refreshing: s.isPending })), (e[15] = s.isPending), (e[16] = j));
  let M;
  e[17] !== s.isPending || e[18] !== h || e[19] !== j
    ? ((M = (0, $.jsx)(u, {
        render: (0, $.jsx)(ee, {
          size: `icon-xs`,
          variant: `ghost-muted`,
          onClick: h,
          disabled: s.isPending,
          "aria-label": `Rescan server environment`,
          children: j,
        }),
      })),
      (e[17] = s.isPending),
      (e[18] = h),
      (e[19] = j),
      (e[20] = M))
    : (M = e[20]);
  let N;
  e[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, $.jsx)(x, { side: `top`, children: `Rescan Git and hosting integrations` })),
      (e[21] = N))
    : (N = e[21]);
  let P;
  e[22] === M
    ? (P = e[23])
    : ((P = (0, $.jsxs)(C, { children: [M, N] })), (e[22] = M), (e[23] = P));
  let F = P,
    R;
  e[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, $.jsx)(Pe, { category: `source-control` })), (e[24] = R))
    : (R = e[24]);
  let z;
  e[25] !== O ||
  e[26] !== s.error ||
  e[27] !== s.isPending ||
  e[28] !== i ||
  e[29] !== a ||
  e[30] !== h ||
  e[31] !== d ||
  e[32] !== l ||
  e[33] !== A ||
  e[34] !== p ||
  e[35] !== S ||
  e[36] !== c.sourceControlProviders ||
  e[37] !== c.versionControlSystems ||
  e[38] !== F ||
  e[39] !== T
    ? ((z =
        i === null
          ? (0, $.jsx)(Ae, {
              id: Q(`source-control`).id,
              title: `Server environment`,
              children: (0, $.jsx)(`p`, {
                className: `px-4 py-3 text-sm text-muted-foreground`,
                children: `Connect an environment to inspect its version control tools and hosting integrations.`,
              }),
            })
          : p
            ? (0, $.jsxs)($.Fragment, {
                children: [
                  (0, $.jsx)(Nt, { title: `Version Control${a}`, headerAction: F }),
                  (0, $.jsx)(Nt, { title: `Source control providers` }),
                ],
              })
            : d
              ? (0, $.jsxs)($.Fragment, {
                  children: [
                    l
                      ? (0, $.jsx)(Ae, {
                          id: Q(`source-control`).id,
                          title: `Version Control${a}`,
                          headerAction: F,
                          children: c.versionControlSystems.map(Lt),
                        })
                      : null,
                    c.sourceControlProviders.length > 0
                      ? (0, $.jsx)(Ae, {
                          id: l ? void 0 : Q(`source-control`).id,
                          title: l ? `Source control providers` : `Source control providers${a}`,
                          headerAction: l ? null : F,
                          children: c.sourceControlProviders.map((e) =>
                            (0, $.jsx)(
                              jt,
                              {
                                item: e,
                                offered: {
                                  checked: G(S, e.kind),
                                  disabled: !O,
                                  onChange: (t) =>
                                    void T({
                                      environmentId: i,
                                      input: {
                                        patch: { offeredSourceControlProviders: { [e.kind]: t } },
                                      },
                                    }),
                                },
                                children: A(e),
                              },
                              `provider:${e.kind}`,
                            ),
                          ),
                        })
                      : null,
                  ],
                })
              : (0, $.jsx)(Ft, { error: s.error, isPending: s.isPending, onScan: h })),
      (e[25] = O),
      (e[26] = s.error),
      (e[27] = s.isPending),
      (e[28] = i),
      (e[29] = a),
      (e[30] = h),
      (e[31] = d),
      (e[32] = l),
      (e[33] = A),
      (e[34] = p),
      (e[35] = S),
      (e[36] = c.sourceControlProviders),
      (e[37] = c.versionControlSystems),
      (e[38] = F),
      (e[39] = T),
      (e[40] = z))
    : (z = e[40]);
  let B;
  e[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, $.jsx)(ft, {})), (e[41] = B))
    : (B = e[41]);
  let te;
  return (
    e[42] === z
      ? (te = e[43])
      : ((te = (0, $.jsxs)(Te, { children: [R, z, B] })), (e[42] = z), (e[43] = te)),
    te
  );
}
function Lt(e) {
  return (0, $.jsx)(jt, { item: e }, `vcs:${e.kind}`);
}
var Rt = It;
export { Rt as component };
