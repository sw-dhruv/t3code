import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { a as i } from "./search-CTfj9FjD.js";
import { t as a } from "./arrow-down-Dp5jou3t.js";
import { t as o } from "./arrow-right-A0pnzTQy.js";
import { n as s } from "./chevron-up-BAGflp-L.js";
import { t as c } from "./monitor-CwswZlBc.js";
import { t as l } from "./ellipsis-vertical-BPWSBeQI.js";
import { t as u } from "./hard-drive-BnYnQdW5.js";
import { t as d } from "./minus-BorZXJnf.js";
import { t as f } from "./plus-J29_EOwO.js";
import { t as p } from "./x-CyvehhUj.js";
import {
  $r as m,
  AE as h,
  Bh as g,
  Bu as _,
  Bv as v,
  Di as y,
  Ei as b,
  Gg as x,
  Gh as S,
  Hh as C,
  Hv as w,
  Iv as T,
  LC as E,
  Mv as D,
  Nv as O,
  Pv as k,
  Rv as A,
  S_ as j,
  T_ as M,
  Tf as N,
  Ui as P,
  Vv as F,
  Wi as I,
  Xr as L,
  Yr as R,
  ai as z,
  av as B,
  b_ as V,
  bh as ee,
  ci as te,
  di as ne,
  fi as re,
  fv as H,
  g_ as U,
  gi as ie,
  iO as ae,
  iv as oe,
  jC as W,
  kh as se,
  ki as ce,
  l as le,
  lg as ue,
  li as de,
  m_ as fe,
  nO as G,
  nx as pe,
  ov as me,
  pi as K,
  rO as q,
  t as J,
  ug as Y,
  uv as X,
  x_ as he,
  xi as ge,
  yC as _e,
  zh as ve,
} from "./utils-1Y4QGQo8.js";
import { Mt as ye } from "./themePalette-9POlM2pJ.js";
import { a as be, i as xe, o as Se, t as Ce } from "./popover-4uUk3PUf.js";
import {
  a as we,
  c as Te,
  i as Ee,
  o as De,
  r as Oe,
  s as ke,
  t as Ae,
} from "./select-DGxPfvFj.js";
import { k as je } from "./entities-rSoMGcP1.js";
import { i as Me, y as Ne } from "./toast-C60W5nmw.js";
import { d as Pe, o as Fe, r as Ie, u as Le } from "./session-Ccn5ptHQ.js";
import { t as Re } from "./query-DMRAeGKJ.js";
import { t as ze } from "./use-atom-command-BASHMMfv.js";
import {
  E as Be,
  I as Ve,
  L as He,
  c as Ue,
  m as We,
  p as Ge,
  r as Ke,
} from "./useSettings-DgNTOQW4.js";
import {
  a as qe,
  c as Je,
  d as Ye,
  l as Xe,
  n as Ze,
  o as Qe,
  r as $e,
  s as et,
  u as tt,
} from "./dialog-UTxTeI0_.js";
import { r as nt } from "./preview-Bqh9oovn.js";
import { t as rt } from "./preview-D_o_Yf4y.js";
import { n as it, r as at, t as ot } from "./collapsible-DMhcHQTH.js";
import { a as st, i as ct, n as lt, s as ut, t as dt } from "./DeviceSetup-CbDWX9VQ.js";
import { a as ft, n as pt } from "./Icons-CpTuGkO8.js";
import { t as mt } from "./previewBridge-BBm6Tlk2.js";
import { f as ht } from "./settingsSearch-CmbQxk8c.js";
import { a as gt } from "./managedPolicy-CWKNzbRf.js";
import { j as _t, p as vt } from "./settingsScope-BNIcqqSl.js";
import {
  Cr as yt,
  Fi as bt,
  Ii as xt,
  _n as St,
  aa as Ct,
  ca as wt,
  fa as Tt,
  fn as Et,
  gn as Dt,
  hn as Ot,
  ma as kt,
  mn as At,
  oa as jt,
  pn as Mt,
  vn as Nt,
  xr as Pt,
  yr as Ft,
} from "./workbench-B-DMPZT0.js";
import {
  _ as It,
  a as Lt,
  c as Rt,
  i as zt,
  m as Bt,
  r as Vt,
  s as Ht,
  x as Ut,
} from "./settingsLayout-B-B14cLJ.js";
import { l as Wt, r as Gt, t as Kt } from "./SecretSourceInput-CwuWKy6g.js";
import { t as qt } from "./ScopedSwitch-lA_piH5D.js";
import { t as Jt } from "./AdvancedSettings-BguQZ7XT.js";
import { n as Yt, r as Xt, t as Zt } from "./usePermissionStatus-eAbm1jS7.js";
var Z = n(),
  Q = e(r(), 1);
function Qt(e) {
  let t = (0, Z.c)(27),
    { tools: n, action: r, kind: i, owner: a, error: o } = e,
    s = i ? n?.[i] : void 0,
    c;
  t[0] === s
    ? (c = t[1])
    : ((c =
        s?.runningVersion ??
        (s?.installedVersions.includes(s.requiredVersion)
          ? s.requiredVersion
          : s?.installedVersions.toSorted($t).at(-1))),
      (t[0] = s),
      (t[1] = c));
  let l = c,
    u = i === `hub` ? `Device hub` : `Agent device`,
    d = i
      ? `${u}: ${l ? `version ${l}` : s ? `not installed` : `version unknown`}. Show details`
      : void 0,
    f;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Q.jsx)(I, { tone: `muted` })), (t[2] = f))
    : (f = t[2]);
  let p = i
      ? l
        ? `v${l}`
        : s
          ? `Not installed`
          : `Version unknown`
      : o
        ? `Versions unavailable`
        : `Versions`,
    m;
  t[3] !== d || t[4] !== p
    ? ((m = (0, Q.jsx)(Se, { "aria-label": d, render: f, children: p })),
      (t[3] = d),
      (t[4] = p),
      (t[5] = m))
    : (m = t[5]);
  let h = i ? u : `Device tools`,
    g;
  t[6] === h ? (g = t[7]) : ((g = (0, Q.jsx)(be, { children: h })), (t[6] = h), (t[7] = g));
  let _;
  t[8] !== i || t[9] !== u || t[10] !== n
    ? ((_ = n
        ? (0, Q.jsx)(`div`, {
            className: `mt-4 divide-y divide-border/50`,
            children: [
              [`Device hub`, n.hub],
              [`Agent device`, n.agent],
            ]
              .filter((e) => {
                let [t] = e;
                return !i || t === u;
              })
              .map((e) => {
                let [t, n] = e;
                return (0, Q.jsxs)(
                  `div`,
                  {
                    className: `space-y-2 py-3 first:pt-0 last:pb-0`,
                    children: [
                      i ? null : (0, Q.jsx)(`p`, { className: `text-xs font-medium`, children: t }),
                      (0, Q.jsxs)(`dl`, {
                        className: `grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-xs`,
                        children: [
                          (0, Q.jsx)(`dt`, {
                            className: `text-muted-foreground`,
                            children: `Running`,
                          }),
                          (0, Q.jsx)(`dd`, {
                            className: `text-right font-mono`,
                            children: n.runningVersion ?? `Not running`,
                          }),
                          (0, Q.jsx)(`dt`, {
                            className: `text-muted-foreground`,
                            children: `Required`,
                          }),
                          (0, Q.jsx)(`dd`, {
                            className: `text-right font-mono`,
                            children: n.requiredVersion,
                          }),
                          (0, Q.jsx)(`dt`, {
                            className: `text-muted-foreground`,
                            children: `Installed`,
                          }),
                          (0, Q.jsx)(`dd`, {
                            className: `text-right font-mono break-words`,
                            children: n.installedVersions.join(`, `) || `None`,
                          }),
                        ],
                      }),
                    ],
                  },
                  t,
                );
              }),
          })
        : (0, Q.jsx)(`p`, {
            className: `mt-3 text-xs text-muted-foreground`,
            children: `Versions have not been checked.`,
          })),
      (t[8] = i),
      (t[9] = u),
      (t[10] = n),
      (t[11] = _))
    : (_ = t[11]);
  let v = a ? `Managed by ${a}. ` : ``,
    y;
  t[12] === v
    ? (y = t[13])
    : ((y = (0, Q.jsxs)(`p`, {
        className: `mt-4 border-t border-border/50 pt-3 text-xs text-muted-foreground`,
        children: [v, `Tools update automatically on this host when needed.`],
      })),
      (t[12] = v),
      (t[13] = y));
  let b;
  t[14] === o
    ? (b = t[15])
    : ((b = o
        ? (0, Q.jsx)(`p`, {
            role: `status`,
            className: `mt-2 text-xs text-destructive`,
            children: o,
          })
        : null),
      (t[14] = o),
      (t[15] = b));
  let x;
  t[16] === r
    ? (x = t[17])
    : ((x = r ? (0, Q.jsx)(`div`, { className: `mt-3`, children: r }) : null),
      (t[16] = r),
      (t[17] = x));
  let S;
  t[18] !== y || t[19] !== b || t[20] !== x || t[21] !== g || t[22] !== _
    ? ((S = (0, Q.jsxs)(xe, { align: `end`, width: `md`, children: [g, _, y, b, x] })),
      (t[18] = y),
      (t[19] = b),
      (t[20] = x),
      (t[21] = g),
      (t[22] = _),
      (t[23] = S))
    : (S = t[23]);
  let C;
  return (
    t[24] !== S || t[25] !== m
      ? ((C = (0, Q.jsxs)(Ce, { children: [m, S] })), (t[24] = S), (t[25] = m), (t[26] = C))
      : (C = t[26]),
    C
  );
}
function $t(e, t) {
  return e.localeCompare(t, void 0, { numeric: !0 });
}
var $ = e(t(), 1);
function en(e) {
  let t = (0, Z.c)(4),
    { platforms: n } = e,
    r;
  t[0] === n ? (r = t[1]) : ((r = n.map(tn)), (t[0] = n), (t[1] = r));
  let i;
  return (
    t[2] === r
      ? (i = t[3])
      : ((i = (0, Q.jsx)(`div`, {
          className: `flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground`,
          children: r,
        })),
        (t[2] = r),
        (t[3] = i)),
    i
  );
}
function tn(e) {
  return (0, Q.jsxs)(
    R,
    {
      children: [
        (0, Q.jsxs)(m, {
          render: (0, Q.jsx)(`span`, { tabIndex: 0, className: `inline-flex items-center gap-1` }),
          children: [
            e.available
              ? (0, Q.jsx)(i, { className: `size-3` })
              : (0, Q.jsx)(d, { className: `size-3` }),
            e.platform === `ios` ? `iOS` : `Android`,
            ` `,
            e.available ? `available` : `unavailable`,
          ],
        }),
        (0, Q.jsx)(L, {
          children: e.reason ?? (e.platform === `ios` ? `iOS available` : `Android available`),
        }),
      ],
    },
    e.platform,
  );
}
var nn = W(k);
function rn(e) {
  let { identityFile: t, ...n } = e;
  return nn({ ...n, ...(t?.trim() ? { identityFile: t.trim() } : {}) });
}
function an(e) {
  return JSON.stringify([e.target.trim(), e.port, e.identityFile?.trim() || void 0]);
}
async function on(e, t, n, r) {
  await Promise.all(
    e.map(async (e) => {
      r(e.environmentId, { status: `pending` });
      try {
        if (!e.connected) throw Error(`Environment disconnected`);
        let i = await n(e.environmentId, t);
        r(
          e.environmentId,
          i.kind === `local`
            ? { status: `local` }
            : {
                status: `connected`,
                platforms: i.platforms,
                ...(i.tools ? { tools: i.tools } : {}),
              },
        );
      } catch (t) {
        r(e.environmentId, { status: `failed`, error: t instanceof Error ? t.message : String(t) });
      }
    }),
  );
}
function sn(e) {
  let t = (0, Z.c)(9),
    n;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = { reportFailure: !1 }), (t[0] = n))
    : (n = t[0]);
  let r = ze(jt.testHost, n),
    i;
  t[1] === Symbol.for(`react.memo_cache_sentinel`) ? ((i = {}), (t[1] = i)) : (i = t[1]);
  let [a, o] = (0, $.useState)(i),
    s;
  t[2] === Symbol.for(`react.memo_cache_sentinel`) ? ((s = new Set()), (t[2] = s)) : (s = t[2]);
  let c = (0, $.useRef)(s),
    l;
  t[3] !== e || t[4] !== r
    ? ((l = async (t) => {
        let n = an(t);
        if (c.current.has(n)) return;
        (c.current.add(n), o((e) => ({ ...e, [n]: {} })));
        let i = {};
        return (
          await on(
            e,
            t,
            async (e, t) => {
              if (!Ie(e, `settings:write`))
                throw Error(`This connection cannot test device hosts.`);
              let n = await r({ environmentId: e, input: t });
              if (n._tag === `Failure`) throw N(n);
              return n.value;
            },
            (e, t) => {
              ((i[e] = t), o((r) => ({ ...r, [n]: { ...r[n], [e]: t } })));
            },
          ).finally(() => c.current.delete(n)),
          i
        );
      }),
      (t[3] = e),
      (t[4] = r),
      (t[5] = l))
    : (l = t[5]);
  let u = l,
    d;
  return (
    t[6] !== a || t[7] !== u
      ? ((d = { checks: a, testConnection: u }), (t[6] = a), (t[7] = u), (t[8] = d))
      : (d = t[8]),
    d
  );
}
function cn(e) {
  let t = (0, Z.c)(16),
    { host: n, isNew: r, targets: i, busy: a, onSave: o, onClose: s } = e,
    c;
  t[0] !== a || t[1] !== s
    ? ((c = (e) => {
        !e && !a && s();
      }),
      (t[0] = a),
      (t[1] = s),
      (t[2] = c))
    : (c = t[2]);
  let l = !a,
    u;
  t[3] !== a || t[4] !== n || t[5] !== r || t[6] !== s || t[7] !== o || t[8] !== i
    ? ((u = (0, Q.jsx)(ln, { host: n, isNew: r, targets: i, busy: a, onSave: o, onClose: s })),
      (t[3] = a),
      (t[4] = n),
      (t[5] = r),
      (t[6] = s),
      (t[7] = o),
      (t[8] = i),
      (t[9] = u))
    : (u = t[9]);
  let d;
  t[10] !== l || t[11] !== u
    ? ((d = (0, Q.jsx)(tt, { showCloseButton: l, children: u })),
      (t[10] = l),
      (t[11] = u),
      (t[12] = d))
    : (d = t[12]);
  let f;
  return (
    t[13] !== c || t[14] !== d
      ? ((f = (0, Q.jsx)(Ze, { open: !0, onOpenChange: c, children: d })),
        (t[13] = c),
        (t[14] = d),
        (t[15] = f))
      : (f = t[15]),
    f
  );
}
function ln(e) {
  let t = (0, Z.c)(105),
    { host: n, isNew: r, targets: a, busy: o, onSave: l, onClose: u } = e,
    [d, f] = (0, $.useState)(n),
    [m, h] = (0, $.useState)(null),
    { checks: g, testConnection: _ } = sn(a),
    v;
  t[0] === d ? (v = t[1]) : ((v = an(d)), (t[0] = d), (t[1] = v));
  let b = v,
    x = g[b],
    S = Object.values(x ?? {}).some(dn),
    C,
    w;
  if (t[2] !== d) {
    let e;
    (t[5] !== d.label || t[6] !== d.target
      ? ((e = d.label.trim() || d.target), (t[5] = d.label), (t[6] = d.target), (t[7] = e))
      : (e = t[7]),
      (C = rn({ ...d, label: e })),
      (w = ae(C)),
      (t[2] = d),
      (t[3] = C),
      (t[4] = w));
  } else ((C = t[3]), (w = t[4]));
  let T = w,
    E;
  t[8] === x ? (E = t[9]) : ((E = Object.values(x ?? {}).filter(un)), (t[8] = x), (t[9] = E));
  let D = E.length,
    O = a.length === 1 || (m?.key === b ? m.open : D > 0),
    k = S
      ? `Checking environments…`
      : x
        ? D
          ? `${D} of ${a.length} failed`
          : `Connection checks passed`
        : `Check access before saving`,
    A;
  t[10] !== o || t[11] !== S || t[12] !== d.label || t[13] !== C || t[14] !== l
    ? ((A = (e) => {
        (e.preventDefault(), ae(C) && d.label.trim() && !o && !S && l(C.value));
      }),
      (t[10] = o),
      (t[11] = S),
      (t[12] = d.label),
      (t[13] = C),
      (t[14] = l),
      (t[15] = A))
    : (A = t[15]);
  let j = r ? `Add device host` : `Edit device host`,
    M;
  t[16] === j ? (M = t[17]) : ((M = (0, Q.jsx)(Ye, { children: j })), (t[16] = j), (t[17] = M));
  let N =
      a.length === 1
        ? `Connect from ${a[0]?.label}.`
        : `Connect from ${a.length} selected environments.`,
    F;
  t[18] === N
    ? (F = t[19])
    : ((F = (0, Q.jsxs)(Qe, { children: [N, ` `, `Hosts on the same machine are skipped.`] })),
      (t[18] = N),
      (t[19] = F));
  let L;
  t[20] !== M || t[21] !== F
    ? ((L = (0, Q.jsxs)(Je, { children: [M, F] })), (t[20] = M), (t[21] = F), (t[22] = L))
    : (L = t[22]);
  let R;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, Q.jsx)(`span`, { children: `Name` })), (t[23] = R))
    : (R = t[23]);
  let z;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (e) => {
        let t = e.target.value;
        f((e) => ({ ...e, label: t }));
      }),
      (t[24] = z))
    : (z = t[24]);
  let B;
  t[25] !== o || t[26] !== d.label
    ? ((B = (0, Q.jsxs)(`label`, {
        className: `block space-y-1.5 text-sm`,
        children: [
          R,
          (0, Q.jsx)(ce, {
            autoFocus: !0,
            required: !0,
            value: d.label,
            disabled: o,
            onChange: z,
            placeholder: `Mac mini`,
          }),
        ],
      })),
      (t[25] = o),
      (t[26] = d.label),
      (t[27] = B))
    : (B = t[27]);
  let V;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, Q.jsx)(`span`, { children: `SSH target` })), (t[28] = V))
    : (V = t[28]);
  let ee;
  t[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ee = (e) => {
        let t = e.target.value;
        f((e) => ({ ...e, target: t }));
      }),
      (t[29] = ee))
    : (ee = t[29]);
  let te;
  t[30] !== o || t[31] !== d.target
    ? ((te = (0, Q.jsxs)(`label`, {
        className: `block space-y-1.5 text-sm`,
        children: [
          V,
          (0, Q.jsx)(ce, {
            required: !0,
            value: d.target,
            disabled: o,
            onChange: ee,
            placeholder: `user@host or SSH alias`,
          }),
        ],
      })),
      (t[30] = o),
      (t[31] = d.target),
      (t[32] = te))
    : (te = t[32]);
  let ne = n.port !== void 0 || n.identityFile !== void 0 || void 0,
    re;
  t[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = (0, Q.jsx)(`summary`, {
        className: `cursor-pointer text-muted-foreground`,
        children: `SSH options`,
      })),
      (t[33] = re))
    : (re = t[33]);
  let H;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, Q.jsx)(`span`, { children: `Identity file` })), (t[34] = H))
    : (H = t[34]);
  let U = d.identityFile ?? ``,
    ie;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ie = (e) => {
        let t = e.target.value;
        f((e) => {
          let { identityFile: n, ...r } = e;
          return t ? { ...r, identityFile: t } : r;
        });
      }),
      (t[35] = ie))
    : (ie = t[35]);
  let oe;
  t[36] !== o || t[37] !== U
    ? ((oe = (0, Q.jsxs)(`label`, {
        className: `block space-y-1.5`,
        children: [
          H,
          (0, Q.jsx)(ce, {
            value: U,
            disabled: o,
            onChange: ie,
            placeholder: `SSH config default`,
          }),
        ],
      })),
      (t[36] = o),
      (t[37] = U),
      (t[38] = oe))
    : (oe = t[38]);
  let W;
  t[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, Q.jsx)(`span`, { children: `Port` })), (t[39] = W))
    : (W = t[39]);
  let se = d.port ?? ``,
    le;
  t[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((le = (e) => {
        let t = e.target.value;
        f((e) => {
          let { port: n, ...r } = e;
          return t ? { ...r, port: Number(t) } : r;
        });
      }),
      (t[40] = le))
    : (le = t[40]);
  let ue;
  t[41] !== o || t[42] !== se
    ? ((ue = (0, Q.jsxs)(`label`, {
        className: `block space-y-1.5`,
        children: [
          W,
          (0, Q.jsx)(ce, {
            type: `number`,
            min: 1,
            max: 65535,
            value: se,
            disabled: o,
            onChange: le,
            placeholder: `Default`,
          }),
        ],
      })),
      (t[41] = o),
      (t[42] = se),
      (t[43] = ue))
    : (ue = t[43]);
  let de;
  t[44] !== oe || t[45] !== ue
    ? ((de = (0, Q.jsxs)(`div`, {
        className: `mt-3 grid grid-cols-[minmax(0,1fr)_7rem] gap-3`,
        children: [oe, ue],
      })),
      (t[44] = oe),
      (t[45] = ue),
      (t[46] = de))
    : (de = t[46]);
  let fe;
  t[47] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((fe = (0, Q.jsx)(`p`, {
        className: `mt-2 text-xs text-muted-foreground`,
        children: `Optional. Resolved separately on each environment.`,
      })),
      (t[47] = fe))
    : (fe = t[47]);
  let G;
  t[48] !== ne || t[49] !== de
    ? ((G = (0, Q.jsxs)(`details`, { open: ne, className: `text-sm`, children: [re, de, fe] })),
      (t[48] = ne),
      (t[49] = de),
      (t[50] = G))
    : (G = t[50]);
  let pe;
  t[51] === b ? (pe = t[52]) : ((pe = (e) => h({ key: b, open: e })), (t[51] = b), (t[52] = pe));
  let me;
  t[53] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((me = (0, Q.jsx)(`div`, { className: `rounded-lg border border-border/60` })), (t[53] = me))
    : (me = t[53]);
  let K;
  t[54] !== k || t[55] !== O || t[56] !== x || t[57] !== a.length
    ? ((K =
        a.length === 1
          ? (0, Q.jsx)(`p`, {
              role: `status`,
              className: `text-xs text-muted-foreground`,
              children: k,
            })
          : (0, Q.jsx)(`div`, {
              className: `min-w-0 text-xs [--inline-button-white-space:normal]`,
              children: (0, Q.jsxs)(at, {
                disabled: !x,
                "aria-label": `${k}. Per-machine results`,
                render: (0, Q.jsx)(I, { tone: `muted` }),
                children: [
                  (0, Q.jsx)(`span`, { role: `status`, className: `text-left`, children: k }),
                  x
                    ? (0, Q.jsx)(s, { className: `size-3 shrink-0 ${O ? `rotate-180` : ``}` })
                    : null,
                ],
              }),
            })),
      (t[54] = k),
      (t[55] = O),
      (t[56] = x),
      (t[57] = a.length),
      (t[58] = K))
    : (K = t[58]);
  let q = o || S || !T,
    J;
  t[59] !== C || t[60] !== _
    ? ((J = () => {
        ae(C) && _(C.value);
      }),
      (t[59] = C),
      (t[60] = _),
      (t[61] = J))
    : (J = t[61]);
  let Y;
  t[62] === S
    ? (Y = t[63])
    : ((Y = S ? (0, Q.jsx)(y, { size: `xs` }) : null), (t[62] = S), (t[63] = Y));
  let X;
  t[64] !== q || t[65] !== J || t[66] !== Y
    ? ((X = (0, Q.jsxs)(P, {
        type: `button`,
        size: `sm`,
        variant: `outline`,
        disabled: q,
        onClick: J,
        children: [Y, ` Test connection`],
      })),
      (t[64] = q),
      (t[65] = J),
      (t[66] = Y),
      (t[67] = X))
    : (X = t[67]);
  let he;
  t[68] !== K || t[69] !== X
    ? ((he = (0, Q.jsxs)(`div`, {
        className: `flex items-center justify-between gap-3 px-3 py-2.5`,
        children: [K, X],
      })),
      (t[68] = K),
      (t[69] = X),
      (t[70] = he))
    : (he = t[70]);
  let ge;
  t[71] !== x || t[72] !== a
    ? ((ge = x
        ? (0, Q.jsx)(it, {
            render: (0, Q.jsx)(`ul`, {
              className: `border-t border-border/60 divide-y divide-border/40`,
            }),
            children: a.map((e) => {
              let t = x[e.environmentId];
              return t
                ? (0, Q.jsxs)(
                    `li`,
                    {
                      className: `px-3 py-2.5 text-xs`,
                      children: [
                        (0, Q.jsxs)(`div`, {
                          className: `flex items-center justify-between gap-3`,
                          children: [
                            (0, Q.jsx)(`span`, {
                              className: `truncate font-medium`,
                              children: e.label,
                            }),
                            (0, Q.jsx)(`span`, {
                              className: `flex shrink-0 items-center gap-1.5 ${t.status === `failed` ? `text-destructive` : `text-muted-foreground`}`,
                              children:
                                t.status === `pending`
                                  ? (0, Q.jsxs)(Q.Fragment, {
                                      children: [(0, Q.jsx)(y, { size: `xs` }), ` Checking…`],
                                    })
                                  : t.status === `local`
                                    ? (0, Q.jsxs)(Q.Fragment, {
                                        children: [
                                          (0, Q.jsx)(c, { className: `size-3` }),
                                          ` Already available locally`,
                                        ],
                                      })
                                    : t.status === `failed`
                                      ? (0, Q.jsxs)(Q.Fragment, {
                                          children: [
                                            (0, Q.jsx)(p, { className: `size-3` }),
                                            ` Failed`,
                                          ],
                                        })
                                      : (0, Q.jsxs)(Q.Fragment, {
                                          children: [
                                            (0, Q.jsx)(i, { className: `size-3` }),
                                            ` Connected`,
                                          ],
                                        }),
                            }),
                          ],
                        }),
                        t.status === `connected`
                          ? (0, Q.jsx)(`div`, {
                              className: `mt-1.5`,
                              children: (0, Q.jsx)(en, { platforms: t.platforms }),
                            })
                          : null,
                        t.status === `failed`
                          ? (0, Q.jsxs)(`details`, {
                              className: `mt-1.5 text-muted-foreground`,
                              children: [
                                (0, Q.jsx)(`summary`, {
                                  className: `cursor-pointer`,
                                  children: `Show error`,
                                }),
                                (0, Q.jsx)(`p`, {
                                  className: `mt-1 max-h-32 overflow-auto whitespace-pre-wrap break-words`,
                                  children: t.error,
                                }),
                              ],
                            })
                          : null,
                      ],
                    },
                    e.environmentId,
                  )
                : null;
            }),
          })
        : null),
      (t[71] = x),
      (t[72] = a),
      (t[73] = ge))
    : (ge = t[73]);
  let _e;
  t[74] !== O || t[75] !== pe || t[76] !== he || t[77] !== ge
    ? ((_e = (0, Q.jsxs)(ot, { open: O, onOpenChange: pe, render: me, children: [he, ge] })),
      (t[74] = O),
      (t[75] = pe),
      (t[76] = he),
      (t[77] = ge),
      (t[78] = _e))
    : (_e = t[78]);
  let ve;
  t[79] !== B || t[80] !== te || t[81] !== G || t[82] !== _e
    ? ((ve = (0, Q.jsxs)(Xe, { children: [B, te, G, _e] })),
      (t[79] = B),
      (t[80] = te),
      (t[81] = G),
      (t[82] = _e),
      (t[83] = ve))
    : (ve = t[83]);
  let ye;
  t[84] !== o || t[85] !== u
    ? ((ye = (0, Q.jsx)(P, {
        type: `button`,
        variant: `ghost`,
        disabled: o,
        onClick: u,
        children: `Cancel`,
      })),
      (t[84] = o),
      (t[85] = u),
      (t[86] = ye))
    : (ye = t[86]);
  let be;
  t[87] !== o || t[88] !== S || t[89] !== d.label || t[90] !== T
    ? ((be = o || S || !T || !d.label.trim()),
      (t[87] = o),
      (t[88] = S),
      (t[89] = d.label),
      (t[90] = T),
      (t[91] = be))
    : (be = t[91]);
  let xe;
  t[92] === o
    ? (xe = t[93])
    : ((xe = o ? (0, Q.jsx)(y, { size: `xs` }) : null), (t[92] = o), (t[93] = xe));
  let Se;
  t[94] !== be || t[95] !== xe
    ? ((Se = (0, Q.jsxs)(P, { type: `submit`, disabled: be, children: [xe, ` Save host`] })),
      (t[94] = be),
      (t[95] = xe),
      (t[96] = Se))
    : (Se = t[96]);
  let Ce;
  t[97] !== ye || t[98] !== Se
    ? ((Ce = (0, Q.jsxs)(et, { children: [ye, Se] })), (t[97] = ye), (t[98] = Se), (t[99] = Ce))
    : (Ce = t[99]);
  let we;
  return (
    t[100] !== ve || t[101] !== A || t[102] !== Ce || t[103] !== L
      ? ((we = (0, Q.jsxs)(`form`, {
          className: `flex min-h-0 flex-col`,
          onSubmit: A,
          children: [L, ve, Ce],
        })),
        (t[100] = ve),
        (t[101] = A),
        (t[102] = Ce),
        (t[103] = L),
        (t[104] = we))
      : (we = t[104]),
    we
  );
}
function un(e) {
  return e.status === `failed`;
}
function dn(e) {
  return e.status === `pending`;
}
function fn(e) {
  let t = new Map(),
    n = new Map(),
    r = new Map();
  for (let i of e) {
    let e = new Set();
    for (let a of i.hosts) {
      let o = JSON.stringify([a.target, a.port, a.identityFile]),
        s = JSON.stringify([a.label, a.target, a.port, a.identityFile]),
        c = n.get(a.id),
        l = r.get(a.target),
        u = t.get(o);
      if (e.has(o) || (c !== void 0 && c !== s) || (l !== void 0 && l !== s)) return null;
      (e.add(o), n.set(a.id, s), r.set(a.target, s));
      let d = { environmentId: i.environmentId, label: i.label, host: a };
      u ? u.members.push(d) : t.set(o, { host: a, members: [d] });
    }
  }
  return [...t.values()];
}
function pn(e, t, n, r = t) {
  let i = (e, t) => e.target === t.target && e.port === t.port && e.identityFile === t.identityFile,
    a = (t) => {
      let n = e.filter((e) => i(e, t));
      if (n.length > 1)
        throw Error(
          `Multiple hosts match this SSH destination. Select the environment to edit its hosts.`,
        );
      return n[0];
    },
    o = e.find((e) => e.id === r.id) ?? a(r) ?? (n ? void 0 : a(t));
  return n
    ? e.filter((e) => e.id !== o?.id)
    : o
      ? e.map((e) => (e.id === o.id ? { ...t, id: o.id } : e))
      : [...e, t];
}
var mn = W(D),
  hn = (e) => ({
    kind: `eas`,
    id: e,
    label: `Expo Simulators`,
    accessToken: ``,
    maxSessionMinutes: 30,
    idleMinutes: 10,
    maxConcurrentSessions: 2,
  });
function gn(e, t, n, r = !1) {
  if (n) return e.filter((e) => e.id !== t.id);
  let i = e.find((e) => e.id === t.id),
    a = r ? { ...t, accessToken: i?.accessToken ?? `` } : t;
  return i ? e.map((e) => (e.id === t.id ? a : e)) : [...e, a];
}
function _n(e) {
  return `Up to ${e.maxConcurrentSessions === 1 ? `1 session` : `${e.maxConcurrentSessions} sessions`} at once, each stopped after ${e.maxSessionMinutes} min or ${e.idleMinutes} idle min`;
}
var vn = `thread-project`,
  yn = {
    settings: `the access token saved here`,
    env: `EXPO_TOKEN on the server`,
    "eas-login": `the server's eas login`,
  },
  bn = (e) => {
    let t = h(e);
    return t instanceof Error ? t.message : String(t);
  };
function xn(e) {
  let t = (0, Z.c)(145),
    n;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = { reportFailure: !1 }), (t[0] = n))
    : (n = t[0]);
  let r = ze(jt.easAccount, n),
    [i, a] = (0, $.useState)(e.host),
    o = (0, $.useId)(),
    s = Gt(e.environmentId),
    [c, l] = (0, $.useState)(!0),
    [u, d] = (0, $.useState)(0),
    f;
  t[1] === e.host.accessToken
    ? (f = t[2])
    : ((f = e.host.accessToken ? { kind: `saved` } : { kind: `cleared` }),
      (t[1] = e.host.accessToken),
      (t[2] = f));
  let [m, h] = (0, $.useState)(f),
    g;
  t[3] !== e.environmentId || t[4] !== e.host.accessToken || t[5] !== e.host.id || t[6] !== e.isNew
    ? ((g = Ct({
        environmentId: e.environmentId,
        input: e.host.accessToken ? (e.isNew ? {} : { hostId: e.host.id }) : { accessToken: `` },
      })),
      (t[3] = e.environmentId),
      (t[4] = e.host.accessToken),
      (t[5] = e.host.id),
      (t[6] = e.isNew),
      (t[7] = g))
    : (g = t[7]);
  let v = _(g),
    [b, x] = (0, $.useState)(null),
    S;
  t[8] !== b || t[9] !== v
    ? ((S =
        b ??
        (v._tag === `Initial` || v.waiting
          ? { status: `checking` }
          : v._tag === `Success`
            ? { status: `signed-in`, account: v.value }
            : { status: `failed`, error: bn(v.cause) })),
      (t[8] = b),
      (t[9] = v),
      (t[10] = S))
    : (S = t[10]);
  let C = S,
    w,
    E;
  t[11] !== i ||
  t[12] !== e.host.accessToken ||
  t[13] !== m.kind ||
  t[14] !== m.value ||
  t[15] !== c
    ? ((w = {
        ...i,
        label: i.label.trim(),
        accessToken: m.kind === `saved` ? e.host.accessToken : m.kind === `new` ? m.value : ``,
      }),
      (E = c && ae(mn(w))),
      (t[11] = i),
      (t[12] = e.host.accessToken),
      (t[13] = m.kind),
      (t[14] = m.value),
      (t[15] = c),
      (t[16] = w),
      (t[17] = E))
    : ((w = t[16]), (E = t[17]));
  let D = E,
    O = D
      ? null
      : c
        ? i.maxSessionMinutes > 0 && i.idleMinutes >= i.maxSessionMinutes
          ? `Idle minutes must be smaller than session minutes.`
          : `Give the host a label and limits within the ranges shown.`
        : `Enter a valid secret reference.`,
    k;
  t[18] !== C.account || t[19] !== C.status
    ? ((k = C.status === `signed-in` ? C.account.apps : []),
      (t[18] = C.account),
      (t[19] = C.status),
      (t[20] = k))
    : (k = t[20]);
  let A = k,
    j = (0, $.useRef)(0),
    M;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = () => {
        ((j.current += 1), x({ status: `idle` }));
      }),
      (t[21] = M))
    : (M = t[21]);
  let N = M,
    F;
  if (
    t[22] !== r ||
    t[23] !== e.environmentId ||
    t[24] !== e.host.id ||
    t[25] !== e.isNew ||
    t[26] !== m.kind ||
    t[27] !== m.value
  ) {
    let n = async () => {
      let t = (j.current += 1),
        n = await r({
          environmentId: e.environmentId,
          input: {
            ...(m.kind === `saved` && !e.isNew ? { hostId: e.host.id } : {}),
            ...(m.kind === `new`
              ? { accessToken: m.value }
              : m.kind === `cleared`
                ? { accessToken: `` }
                : {}),
          },
        });
      t === j.current &&
        x(
          n._tag === `Success`
            ? { status: `signed-in`, account: n.value }
            : { status: `failed`, error: bn(n.cause) },
        );
    };
    ((F = () => {
      (x({ status: `checking` }), n());
    }),
      (t[22] = r),
      (t[23] = e.environmentId),
      (t[24] = e.host.id),
      (t[25] = e.isNew),
      (t[26] = m.kind),
      (t[27] = m.value),
      (t[28] = F));
  } else F = t[28];
  let I = F,
    L;
  t[29] !== i || t[30] !== e.busy
    ? ((L = (t, n, r) =>
        (0, Q.jsxs)(`label`, {
          className: `block space-y-1.5`,
          children: [
            (0, Q.jsx)(`span`, { children: n }),
            (0, Q.jsx)(ce, {
              type: `number`,
              min: 1,
              max: r,
              value: i[t],
              disabled: e.busy,
              onChange: (e) => {
                let n = Number(e.target.value);
                a((e) => ({ ...e, [t]: n }));
              },
            }),
          ],
        })),
      (t[29] = i),
      (t[30] = e.busy),
      (t[31] = L))
    : (L = t[31]);
  let R = L,
    z;
  t[32] === e
    ? (z = t[33])
    : ((z = (t) => {
        !t && !e.busy && e.onClose();
      }),
      (t[32] = e),
      (t[33] = z));
  let B = !e.busy,
    V;
  t[34] !== w || t[35] !== e || t[36] !== D
    ? ((V = (t) => {
        (t.preventDefault(), D && !e.busy && e.onSave(w));
      }),
      (t[34] = w),
      (t[35] = e),
      (t[36] = D),
      (t[37] = V))
    : (V = t[37]);
  let ee = e.isNew ? `Add Expo host` : `Edit Expo host`,
    te;
  t[38] === ee
    ? (te = t[39])
    : ((te = (0, Q.jsx)(Ye, { children: ee })), (t[38] = ee), (t[39] = te));
  let ne;
  t[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ne = (0, Q.jsx)(Qe, {
        children: `The environment's server signs in to Expo and starts the sessions. Without a token here it uses EXPO_TOKEN, then its eas login.`,
      })),
      (t[40] = ne))
    : (ne = t[40]);
  let re;
  t[41] === te
    ? (re = t[42])
    : ((re = (0, Q.jsxs)(Je, { children: [te, ne] })), (t[41] = te), (t[42] = re));
  let H;
  t[43] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, Q.jsx)(`span`, { children: `Name` })), (t[43] = H))
    : (H = t[43]);
  let U;
  t[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (e) => {
        let t = e.target.value;
        a((e) => ({ ...e, label: t }));
      }),
      (t[44] = U))
    : (U = t[44]);
  let ie;
  t[45] !== i.label || t[46] !== e.busy
    ? ((ie = (0, Q.jsxs)(`label`, {
        className: `block space-y-1.5 text-sm`,
        children: [
          H,
          (0, Q.jsx)(ce, {
            autoFocus: !0,
            required: !0,
            value: i.label,
            disabled: e.busy,
            onChange: U,
          }),
        ],
      })),
      (t[45] = i.label),
      (t[46] = e.busy),
      (t[47] = ie))
    : (ie = t[47]);
  let oe;
  t[48] === o
    ? (oe = t[49])
    : ((oe = (0, Q.jsx)(`label`, {
        htmlFor: o,
        className: `block`,
        children: `Expo access token`,
      })),
      (t[48] = o),
      (t[49] = oe));
  let W = m.kind === `saved` && typeof e.host.accessToken == `string`,
    se;
  t[50] !== e.host.accessToken || t[51] !== m.kind || t[52] !== m.value
    ? ((se =
        m.kind === `new`
          ? m.value
          : m.kind === `saved` && T(e.host.accessToken)
            ? e.host.accessToken
            : ``),
      (t[50] = e.host.accessToken),
      (t[51] = m.kind),
      (t[52] = m.value),
      (t[53] = se))
    : (se = t[53]);
  let le, ue;
  t[54] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((le = (e) => {
        (l(e), N());
      }),
      (ue = (e) => {
        (h(e ? { kind: `new`, value: e } : { kind: `cleared` }), N());
      }),
      (t[54] = le),
      (t[55] = ue))
    : ((le = t[54]), (ue = t[55]));
  let de;
  t[56] === e.host.accessToken
    ? (de = t[57])
    : ((de = (t) => {
        let n = t.target.value;
        (h(
          n
            ? { kind: `new`, value: n }
            : e.host.accessToken
              ? { kind: `saved` }
              : { kind: `cleared` },
        ),
          N());
      }),
      (t[56] = e.host.accessToken),
      (t[57] = de));
  let fe;
  t[58] !== e.busy ||
  t[59] !== e.environmentId ||
  t[60] !== s ||
  t[61] !== W ||
  t[62] !== se ||
  t[63] !== de ||
  t[64] !== o ||
  t[65] !== u
    ? ((fe = (0, Q.jsx)(
        Kt,
        {
          id: o,
          "aria-label": `Expo access token`,
          className: `min-w-0 flex-1`,
          configured: W,
          value: se,
          sources: s,
          environmentId: e.environmentId,
          onValidityChange: le,
          onSecretChange: ue,
          disabled: e.busy,
          placeholder: `Optional`,
          onChange: de,
        },
        u,
      )),
      (t[58] = e.busy),
      (t[59] = e.environmentId),
      (t[60] = s),
      (t[61] = W),
      (t[62] = se),
      (t[63] = de),
      (t[64] = o),
      (t[65] = u),
      (t[66] = fe))
    : (fe = t[66]);
  let G;
  t[67] === m.kind
    ? (G = t[68])
    : ((G =
        m.kind === `cleared`
          ? null
          : (0, Q.jsx)(P, {
              type: `button`,
              size: `icon-sm`,
              variant: `ghost-destructive`,
              "aria-label": `Clear access token`,
              onClick: () => {
                (h({ kind: `cleared` }), l(!0), d(Cn), N());
              },
              children: (0, Q.jsx)(p, { className: `size-3.5` }),
            })),
      (t[67] = m.kind),
      (t[68] = G));
  let pe;
  t[69] !== fe || t[70] !== G
    ? ((pe = (0, Q.jsxs)(`div`, { className: `flex items-center gap-2`, children: [fe, G] })),
      (t[69] = fe),
      (t[70] = G),
      (t[71] = pe))
    : (pe = t[71]);
  let me;
  t[72] !== oe || t[73] !== pe
    ? ((me = (0, Q.jsxs)(`div`, { className: `space-y-1.5 text-sm`, children: [oe, pe] })),
      (t[72] = oe),
      (t[73] = pe),
      (t[74] = me))
    : (me = t[74]);
  let K =
      C.status === `signed-in`
        ? `Signed in as ${C.account.signedInAs} with ${yn[C.account.credentialSource]}.`
        : C.status === `failed`
          ? C.error
          : C.status === `checking`
            ? `Checking the Expo account…`
            : `Check the Expo account before choosing a project.`,
    q;
  t[75] === K
    ? (q = t[76])
    : ((q = (0, Q.jsx)(`p`, {
        role: `status`,
        className: `min-w-0 text-xs text-muted-foreground`,
        children: K,
      })),
      (t[75] = K),
      (t[76] = q));
  let J = e.busy || !c || C.status === `checking`,
    Y;
  t[77] === I ? (Y = t[78]) : ((Y = () => void I()), (t[77] = I), (t[78] = Y));
  let X;
  t[79] === C.status
    ? (X = t[80])
    : ((X = C.status === `checking` ? (0, Q.jsx)(y, { size: `xs` }) : null),
      (t[79] = C.status),
      (t[80] = X));
  let he;
  t[81] !== J || t[82] !== Y || t[83] !== X
    ? ((he = (0, Q.jsxs)(P, {
        type: `button`,
        size: `sm`,
        variant: `outline`,
        disabled: J,
        onClick: Y,
        children: [X, ` Check account`],
      })),
      (t[81] = J),
      (t[82] = Y),
      (t[83] = X),
      (t[84] = he))
    : (he = t[84]);
  let ge;
  t[85] !== q || t[86] !== he
    ? ((ge = (0, Q.jsxs)(`div`, {
        className: `flex items-center justify-between gap-3 rounded-lg border border-border/60 px-3 py-2.5`,
        children: [q, he],
      })),
      (t[85] = q),
      (t[86] = he),
      (t[87] = ge))
    : (ge = t[87]);
  let _e;
  t[88] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_e = (0, Q.jsx)(`span`, { children: `Expo project` })), (t[88] = _e))
    : (_e = t[88]);
  let ve = i.appId ?? vn,
    ye = e.busy,
    be;
  t[89] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((be = (e) => {
        typeof e == `string` &&
          a((t) => {
            let { appId: n, ...r } = t;
            return e === vn ? r : { ...r, appId: e };
          });
      }),
      (t[89] = be))
    : (be = t[89]);
  let xe;
  t[90] === A
    ? (xe = t[91])
    : ((xe = (0, Q.jsx)(ke, {
        size: `sm`,
        "aria-label": `Expo project`,
        children: (0, Q.jsx)(Te, {
          children: (e) =>
            e === vn ? `From the thread's project` : (A.find((t) => t.id === e)?.fullName ?? e),
        }),
      })),
      (t[90] = A),
      (t[91] = xe));
  let Se;
  t[92] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Se = (0, Q.jsx)(we, { value: vn, children: `From the thread's project` })), (t[92] = Se))
    : (Se = t[92]);
  let Ce;
  t[93] !== A || t[94] !== i.appId
    ? ((Ce =
        i.appId && !A.some((e) => e.id === i.appId)
          ? (0, Q.jsx)(we, { value: i.appId, children: i.appId })
          : null),
      (t[93] = A),
      (t[94] = i.appId),
      (t[95] = Ce))
    : (Ce = t[95]);
  let Ee;
  t[96] === A ? (Ee = t[97]) : ((Ee = A.map(Sn)), (t[96] = A), (t[97] = Ee));
  let Oe;
  t[98] !== Ce || t[99] !== Ee
    ? ((Oe = (0, Q.jsxs)(De, { children: [Se, Ce, Ee] })),
      (t[98] = Ce),
      (t[99] = Ee),
      (t[100] = Oe))
    : (Oe = t[100]);
  let je;
  t[101] !== e.busy || t[102] !== ve || t[103] !== xe || t[104] !== Oe
    ? ((je = (0, Q.jsxs)(Ae, { value: ve, disabled: ye, onValueChange: be, children: [xe, Oe] })),
      (t[101] = e.busy),
      (t[102] = ve),
      (t[103] = xe),
      (t[104] = Oe),
      (t[105] = je))
    : (je = t[105]);
  let Me;
  t[106] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Me = (0, Q.jsx)(`p`, {
        className: `text-xs text-muted-foreground`,
        children: `Sessions bill the project's Expo account. "From the thread's project" reads extra.eas.projectId from the project's app config.`,
      })),
      (t[106] = Me))
    : (Me = t[106]);
  let Ne;
  t[107] === je
    ? (Ne = t[108])
    : ((Ne = (0, Q.jsxs)(`div`, { className: `space-y-1.5 text-sm`, children: [_e, je, Me] })),
      (t[107] = je),
      (t[108] = Ne));
  let Pe;
  t[109] === R
    ? (Pe = t[110])
    : ((Pe = (0, Q.jsxs)(`div`, {
        className: `grid grid-cols-3 gap-3 text-sm`,
        children: [
          R(`maxConcurrentSessions`, `Sessions at once`, 20),
          R(`maxSessionMinutes`, `Session minutes`, 115),
          R(`idleMinutes`, `Idle minutes`, 60),
        ],
      })),
      (t[109] = R),
      (t[110] = Pe));
  let Fe = e.isNew ? null : ` Saving restarts this host and stops its running sessions.`,
    Ie;
  t[111] === Fe
    ? (Ie = t[112])
    : ((Ie = (0, Q.jsxs)(`p`, {
        className: `text-xs text-muted-foreground`,
        children: [
          `Expo Simulators needs a paid Expo account. A session runs for up to 115 minutes and stops early when it is idle for the idle minutes, so idle minutes must be less than session minutes.`,
          Fe,
        ],
      })),
      (t[111] = Fe),
      (t[112] = Ie));
  let Le;
  t[113] === O
    ? (Le = t[114])
    : ((Le =
        O === null
          ? null
          : (0, Q.jsx)(`p`, { className: `text-xs text-destructive`, role: `alert`, children: O })),
      (t[113] = O),
      (t[114] = Le));
  let Re;
  t[115] !== ie ||
  t[116] !== me ||
  t[117] !== ge ||
  t[118] !== Ne ||
  t[119] !== Pe ||
  t[120] !== Ie ||
  t[121] !== Le
    ? ((Re = (0, Q.jsxs)(Xe, { children: [ie, me, ge, Ne, Pe, Ie, Le] })),
      (t[115] = ie),
      (t[116] = me),
      (t[117] = ge),
      (t[118] = Ne),
      (t[119] = Pe),
      (t[120] = Ie),
      (t[121] = Le),
      (t[122] = Re))
    : (Re = t[122]);
  let Be;
  t[123] !== e.busy || t[124] !== e.onClose
    ? ((Be = (0, Q.jsx)(P, {
        type: `button`,
        variant: `ghost`,
        disabled: e.busy,
        onClick: e.onClose,
        children: `Cancel`,
      })),
      (t[123] = e.busy),
      (t[124] = e.onClose),
      (t[125] = Be))
    : (Be = t[125]);
  let Ve = e.busy || !D,
    He;
  t[126] === e.busy
    ? (He = t[127])
    : ((He = e.busy ? (0, Q.jsx)(y, { size: `xs` }) : null), (t[126] = e.busy), (t[127] = He));
  let Ue;
  t[128] !== Ve || t[129] !== He
    ? ((Ue = (0, Q.jsxs)(P, { type: `submit`, disabled: Ve, children: [He, ` Save host`] })),
      (t[128] = Ve),
      (t[129] = He),
      (t[130] = Ue))
    : (Ue = t[130]);
  let We;
  t[131] !== Be || t[132] !== Ue
    ? ((We = (0, Q.jsxs)(et, { children: [Be, Ue] })), (t[131] = Be), (t[132] = Ue), (t[133] = We))
    : (We = t[133]);
  let Ge;
  t[134] !== V || t[135] !== re || t[136] !== Re || t[137] !== We
    ? ((Ge = (0, Q.jsxs)(`form`, {
        className: `flex min-h-0 flex-col`,
        onSubmit: V,
        children: [re, Re, We],
      })),
      (t[134] = V),
      (t[135] = re),
      (t[136] = Re),
      (t[137] = We),
      (t[138] = Ge))
    : (Ge = t[138]);
  let Ke;
  t[139] !== B || t[140] !== Ge
    ? ((Ke = (0, Q.jsx)(tt, { showCloseButton: B, children: Ge })),
      (t[139] = B),
      (t[140] = Ge),
      (t[141] = Ke))
    : (Ke = t[141]);
  let qe;
  return (
    t[142] !== Ke || t[143] !== z
      ? ((qe = (0, Q.jsx)(Ze, { open: !0, onOpenChange: z, children: Ke })),
        (t[142] = Ke),
        (t[143] = z),
        (t[144] = qe))
      : (qe = t[144]),
    qe
  );
}
function Sn(e) {
  return (0, Q.jsx)(we, { value: e.id, children: e.fullName }, e.id);
}
function Cn(e) {
  return e + 1;
}
var wn = W(O),
  Tn = (e) => ({
    kind: `simlock`,
    id: e,
    label: `Simlock`,
    gatewayUrl: ``,
    agentToken: ``,
    maxLeases: 2,
    maxLeaseMinutes: 60,
  });
function En(e, t, n) {
  return n
    ? e.filter((e) => e.id !== t.id)
    : e.some((e) => e.id === t.id)
      ? e.map((e) => (e.id === t.id ? t : e))
      : [...e, t];
}
function Dn(e) {
  let t = { ...e, agentToken: `token` };
  return ae(wn(t))
    ? null
    : e.label.trim()
      ? q(wn({ ...t, maxLeases: 1, maxLeaseMinutes: 60 }))
        ? `Enter the gateway's origin, such as https://gateway.example.ts.net:4700.`
        : `Keep the limits within the ranges shown.`
      : `Give the host a label.`;
}
function On(e) {
  return `Up to ${e.maxLeases === 1 ? `1 device` : `${e.maxLeases} devices`} at once, each released after ${e.maxLeaseMinutes} min`;
}
function kn(e, t, n) {
  let r = Dn(t);
  if (r) return { problem: r };
  let i = [];
  for (let r of e) {
    let e = r.hosts.find((e) => e.id === t.id)?.agentToken ?? ``,
      a = n.get(r.environmentId) ?? { kind: `cleared` },
      o =
        a.kind === `saved`
          ? e
          : a.kind === `new`
            ? typeof a.value == `string`
              ? a.value.trim()
              : a.value
            : ``;
    i.push({ environmentId: r.environmentId, hosts: En(r.hosts, { ...t, agentToken: o }, !1) });
  }
  return { patches: i };
}
var An = (e) => {
    let t = h(e);
    return t instanceof Error ? t.message : String(t);
  },
  jn = Le(`web-simlock-machine-gateways`, (e) => wt({ environmentId: e, input: {} })),
  Mn = ee(ve()).pipe(se(`simlock-identity:none`));
function Nn(e) {
  let t = (0, Z.c)(98),
    [n, r] = (0, $.useState)(e.host),
    [i, a] = (0, $.useState)(!1),
    o;
  t[0] !== e.environments || t[1] !== e.isNew
    ? ((o = jn(Pe(e.isNew ? e.environments.map(Fn) : []))),
      (t[0] = e.environments),
      (t[1] = e.isNew),
      (t[2] = o))
    : (o = t[2]);
  let s = _(o),
    c;
  t[3] === s ? (c = t[4]) : ((c = s.map(Pn).find(Boolean)), (t[3] = s), (t[4] = c));
  let l = c,
    u = i || n.gatewayUrl ? n.gatewayUrl : (l ?? ``),
    d;
  t[5] === e.host
    ? (d = t[6])
    : ((d = (t) => t.hosts.find((t) => t.id === e.host.id)?.agentToken ?? ``),
      (t[5] = e.host),
      (t[6] = d));
  let f = d,
    p;
  t[7] === f ? (p = t[8]) : ((p = (e) => f(e) !== ``), (t[7] = f), (t[8] = p));
  let m = p,
    h;
  t[9] !== e.environments || t[10] !== m
    ? ((h = () =>
        new Map(
          e.environments.map((e) => [
            e.environmentId,
            m(e) ? { kind: `saved` } : { kind: `cleared` },
          ]),
        )),
      (t[9] = e.environments),
      (t[10] = m),
      (t[11] = h))
    : (h = t[11]);
  let [g, v] = (0, $.useState)(h),
    b = { ...n, label: n.label.trim(), gatewayUrl: u.trim() },
    x = Dn(b) === null ? b.gatewayUrl : null,
    S;
  t[12] === Symbol.for(`react.memo_cache_sentinel`) ? ((S = new Set()), (t[12] = S)) : (S = t[12]);
  let [C, w] = (0, $.useState)(S),
    T = kn(e.environments, b, g),
    E = `problem` in T ? T.problem : C.size > 0 ? `Enter a valid secret reference.` : null,
    D = e.environments.length > 1,
    O;
  t[13] !== n || t[14] !== e.busy
    ? ((O = (t, i, a, o) =>
        (0, Q.jsxs)(`label`, {
          className: `block space-y-1.5`,
          children: [
            (0, Q.jsx)(`span`, { children: i }),
            (0, Q.jsx)(ce, {
              type: `number`,
              min: a,
              max: o,
              value: n[t],
              disabled: e.busy,
              onChange: (e) => {
                let n = Number(e.target.value);
                r((e) => ({ ...e, [t]: n }));
              },
            }),
          ],
        })),
      (t[13] = n),
      (t[14] = e.busy),
      (t[15] = O))
    : (O = t[15]);
  let k = O,
    A;
  t[16] === e
    ? (A = t[17])
    : ((A = (t) => {
        !t && !e.busy && e.onClose();
      }),
      (t[16] = e),
      (t[17] = A));
  let j = !e.busy,
    M = (t) => {
      (t.preventDefault(), E === null && !e.busy && e.onSave(b, g));
    },
    N = e.isNew ? `Add Simlock host` : `Edit Simlock host`,
    F;
  t[18] === N ? (F = t[19]) : ((F = (0, Q.jsx)(Ye, { children: N })), (t[18] = N), (t[19] = F));
  let I = D
      ? `Each selected environment's server leases devices from your Simlock gateway with its own agent token, and releases them when they close.`
      : `The environment's server leases devices from your Simlock gateway and releases them when they close.`,
    L;
  t[20] === I ? (L = t[21]) : ((L = (0, Q.jsx)(Qe, { children: I })), (t[20] = I), (t[21] = L));
  let R;
  t[22] !== F || t[23] !== L
    ? ((R = (0, Q.jsxs)(Je, { children: [F, L] })), (t[22] = F), (t[23] = L), (t[24] = R))
    : (R = t[24]);
  let z;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, Q.jsx)(`span`, { children: `Name` })), (t[25] = z))
    : (z = t[25]);
  let B;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (e) => {
        let t = e.target.value;
        r((e) => ({ ...e, label: t }));
      }),
      (t[26] = B))
    : (B = t[26]);
  let V;
  t[27] !== n.label || t[28] !== e.busy
    ? ((V = (0, Q.jsxs)(`label`, {
        className: `block space-y-1.5 text-sm`,
        children: [
          z,
          (0, Q.jsx)(ce, {
            autoFocus: !0,
            required: !0,
            value: n.label,
            disabled: e.busy,
            onChange: B,
          }),
        ],
      })),
      (t[27] = n.label),
      (t[28] = e.busy),
      (t[29] = V))
    : (V = t[29]);
  let ee;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ee = (0, Q.jsx)(`span`, { children: `Gateway URL` })), (t[30] = ee))
    : (ee = t[30]);
  let te;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = (e) => {
        let t = e.target.value;
        (a(!0), r((e) => ({ ...e, gatewayUrl: t })));
      }),
      (t[31] = te))
    : (te = t[31]);
  let ne;
  t[32] !== u || t[33] !== e.busy
    ? ((ne = (0, Q.jsxs)(`label`, {
        className: `block space-y-1.5 text-sm`,
        children: [
          ee,
          (0, Q.jsx)(ce, {
            required: !0,
            type: `url`,
            placeholder: `https://gateway.example.ts.net:4700`,
            value: u,
            disabled: e.busy,
            onChange: te,
          }),
        ],
      })),
      (t[32] = u),
      (t[33] = e.busy),
      (t[34] = ne))
    : (ne = t[34]);
  let re;
  if (
    t[35] !== x ||
    t[36] !== e.busy ||
    t[37] !== e.environments ||
    t[38] !== e.host ||
    t[39] !== e.isNew ||
    t[40] !== f ||
    t[41] !== w ||
    t[42] !== D ||
    t[43] !== g
  ) {
    let n;
    (t[45] !== x ||
    t[46] !== e.busy ||
    t[47] !== e.host ||
    t[48] !== e.isNew ||
    t[49] !== f ||
    t[50] !== w ||
    t[51] !== D ||
    t[52] !== g
      ? ((n = (t) =>
          (0, Q.jsx)(
            In,
            {
              environmentId: t.environmentId,
              hostId: e.isNew ? null : e.host.id,
              gatewayUrl: x,
              label: D ? `Agent token · ${t.label}` : `Agent token`,
              token: g.get(t.environmentId) ?? { kind: `cleared` },
              saved: f(t),
              busy: e.busy,
              onChange: (e) => v((n) => new Map(n).set(t.environmentId, e)),
              onValidityChange: (e) =>
                w((n) => {
                  let r = new Set(n);
                  return (e ? r.delete(t.environmentId) : r.add(t.environmentId), r);
                }),
            },
            t.environmentId,
          )),
        (t[45] = x),
        (t[46] = e.busy),
        (t[47] = e.host),
        (t[48] = e.isNew),
        (t[49] = f),
        (t[50] = w),
        (t[51] = D),
        (t[52] = g),
        (t[53] = n))
      : (n = t[53]),
      (re = e.environments.map(n)),
      (t[35] = x),
      (t[36] = e.busy),
      (t[37] = e.environments),
      (t[38] = e.host),
      (t[39] = e.isNew),
      (t[40] = f),
      (t[41] = w),
      (t[42] = D),
      (t[43] = g),
      (t[44] = re));
  } else re = t[44];
  let H = D ? ` per environment` : ``,
    U;
  t[54] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, Q.jsx)(`code`, { children: `simlock --gateway token create --role agent` })),
      (t[54] = U))
    : (U = t[54]);
  let ie;
  t[55] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ie = (0, Q.jsx)(`code`, { children: `AGENT_DEVICE_DAEMON_AUTH_TOKEN` })), (t[55] = ie))
    : (ie = t[55]);
  let ae;
  t[56] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = (0, Q.jsx)(`code`, { children: `AGENT_DEVICE_DAEMON_BASE_URL` })), (t[56] = ae))
    : (ae = t[56]);
  let oe;
  t[57] === H
    ? (oe = t[58])
    : ((oe = (0, Q.jsxs)(`p`, {
        className: `text-xs text-muted-foreground`,
        children: [
          `Leases, drives, and streams devices. Create one`,
          H,
          ` `,
          `with `,
          U,
          `, or leave it blank to add it later. A blank token uses the machine's`,
          ` `,
          ie,
          ` when its`,
          ` `,
          ae,
          ` is this gateway.`,
        ],
      })),
      (t[57] = H),
      (t[58] = oe));
  let W;
  t[59] !== re || t[60] !== oe
    ? ((W = (0, Q.jsxs)(`div`, { className: `space-y-3`, children: [re, oe] })),
      (t[59] = re),
      (t[60] = oe),
      (t[61] = W))
    : (W = t[61]);
  let se;
  t[62] === k
    ? (se = t[63])
    : ((se = (0, Q.jsxs)(`div`, {
        className: `grid grid-cols-2 gap-3 text-sm`,
        children: [
          k(`maxLeases`, `Devices at once`, 1, 20),
          k(`maxLeaseMinutes`, `Lease minutes`, 5, 240),
        ],
      })),
      (t[62] = k),
      (t[63] = se));
  let le = e.isNew ? null : ` Saving restarts this host, which releases its devices.`,
    ue;
  t[64] === le
    ? (ue = t[65])
    : ((ue = (0, Q.jsxs)(`p`, {
        className: `text-xs text-muted-foreground`,
        children: [`A lease ends after the lease minutes even while in use.`, le],
      })),
      (t[64] = le),
      (t[65] = ue));
  let de;
  t[66] !== u || t[67] !== E
    ? ((de =
        E === null || !u
          ? null
          : (0, Q.jsx)(`p`, { className: `text-xs text-destructive`, role: `alert`, children: E })),
      (t[66] = u),
      (t[67] = E),
      (t[68] = de))
    : (de = t[68]);
  let fe;
  t[69] !== V || t[70] !== ne || t[71] !== W || t[72] !== se || t[73] !== ue || t[74] !== de
    ? ((fe = (0, Q.jsxs)(Xe, { children: [V, ne, W, se, ue, de] })),
      (t[69] = V),
      (t[70] = ne),
      (t[71] = W),
      (t[72] = se),
      (t[73] = ue),
      (t[74] = de),
      (t[75] = fe))
    : (fe = t[75]);
  let G;
  t[76] !== e.busy || t[77] !== e.onClose
    ? ((G = (0, Q.jsx)(P, {
        type: `button`,
        variant: `ghost`,
        disabled: e.busy,
        onClick: e.onClose,
        children: `Cancel`,
      })),
      (t[76] = e.busy),
      (t[77] = e.onClose),
      (t[78] = G))
    : (G = t[78]);
  let pe = e.busy || E !== null,
    me;
  t[79] === e.busy
    ? (me = t[80])
    : ((me = e.busy ? (0, Q.jsx)(y, { size: `xs` }) : null), (t[79] = e.busy), (t[80] = me));
  let K;
  t[81] !== pe || t[82] !== me
    ? ((K = (0, Q.jsxs)(P, { type: `submit`, disabled: pe, children: [me, ` Save host`] })),
      (t[81] = pe),
      (t[82] = me),
      (t[83] = K))
    : (K = t[83]);
  let q;
  t[84] !== G || t[85] !== K
    ? ((q = (0, Q.jsxs)(et, { children: [G, K] })), (t[84] = G), (t[85] = K), (t[86] = q))
    : (q = t[86]);
  let J;
  t[87] !== R || t[88] !== fe || t[89] !== q || t[90] !== M
    ? ((J = (0, Q.jsxs)(`form`, {
        className: `flex min-h-0 flex-col`,
        onSubmit: M,
        children: [R, fe, q],
      })),
      (t[87] = R),
      (t[88] = fe),
      (t[89] = q),
      (t[90] = M),
      (t[91] = J))
    : (J = t[91]);
  let Y;
  t[92] !== J || t[93] !== j
    ? ((Y = (0, Q.jsx)(tt, { showCloseButton: j, children: J })),
      (t[92] = J),
      (t[93] = j),
      (t[94] = Y))
    : (Y = t[94]);
  let X;
  return (
    t[95] !== Y || t[96] !== A
      ? ((X = (0, Q.jsx)(Ze, { open: !0, onOpenChange: A, children: Y })),
        (t[95] = Y),
        (t[96] = A),
        (t[97] = X))
      : (X = t[97]),
    X
  );
}
function Pn(e) {
  return G(S(e))?.gatewayUrl;
}
function Fn(e) {
  return e.environmentId;
}
function In(e) {
  let t = (0, Z.c)(47),
    n = (0, $.useId)(),
    r = Gt(e.environmentId),
    [i, a] = (0, $.useState)(0),
    o = typeof e.saved == `string` && e.saved !== ``,
    s;
  t[0] !== e.token.kind || t[1] !== e.token.value
    ? ((s =
        e.token.kind === `new`
          ? typeof e.token.value == `string`
            ? e.token.value.trim()
            : e.token.value
          : ``),
      (t[0] = e.token.kind),
      (t[1] = e.token.value),
      (t[2] = s))
    : (s = t[2]);
  let c = s,
    l;
  t[3] !== c ||
  t[4] !== e.environmentId ||
  t[5] !== e.gatewayUrl ||
  t[6] !== e.hostId ||
  t[7] !== e.token.kind
    ? ((l =
        e.gatewayUrl === null
          ? Mn
          : wt({
              environmentId: e.environmentId,
              input: {
                gatewayUrl: e.gatewayUrl,
                ...(c
                  ? { agentToken: c }
                  : e.token.kind === `saved` && e.hostId !== null
                    ? { hostId: e.hostId }
                    : {}),
              },
            })),
      (t[3] = c),
      (t[4] = e.environmentId),
      (t[5] = e.gatewayUrl),
      (t[6] = e.hostId),
      (t[7] = e.token.kind),
      (t[8] = l))
    : (l = t[8]);
  let u = _(l),
    d;
  t[9] === u ? (d = t[10]) : ((d = C(u) ? u.value : null), (t[9] = u), (t[10] = d));
  let f = d,
    m;
  t[11] !== u || t[12] !== f || t[13] !== e.gatewayUrl || t[14] !== e.token.kind
    ? ((m =
        e.gatewayUrl === null
          ? null
          : u._tag === `Initial` || u.waiting
            ? (0, Q.jsx)(`span`, { className: `text-muted-foreground`, children: `Checking…` })
            : f
              ? (0, Q.jsx)(`span`, {
                  className: `text-muted-foreground`,
                  children:
                    f.tokenSource === `env`
                      ? `Using this machine's agent-device token (${f.signedInAs}).`
                      : `Accepted as ${f.signedInAs}.`,
                })
              : g(u)
                ? (0, Q.jsx)(`span`, {
                    className:
                      e.token.kind === `cleared` ? `text-muted-foreground` : `text-destructive`,
                    children: An(u.cause),
                  })
                : null),
      (t[11] = u),
      (t[12] = f),
      (t[13] = e.gatewayUrl),
      (t[14] = e.token.kind),
      (t[15] = m))
    : (m = t[15]);
  let h = m,
    v;
  t[16] !== n || t[17] !== e.label
    ? ((v = (0, Q.jsx)(`label`, { htmlFor: n, className: `block`, children: e.label })),
      (t[16] = n),
      (t[17] = e.label),
      (t[18] = v))
    : (v = t[18]);
  let y = e.token.kind === `saved` && typeof e.saved == `string`,
    b =
      e.token.kind === `new`
        ? e.token.value
        : e.token.kind === `saved` && T(e.saved)
          ? e.saved
          : ``,
    x;
  t[19] !== e || t[20] !== o
    ? ((x = (t) =>
        e.onChange(t ? { kind: `new`, value: t } : o ? { kind: `saved` } : { kind: `cleared` })),
      (t[19] = e),
      (t[20] = o),
      (t[21] = x))
    : (x = t[21]);
  let S;
  t[22] !== e || t[23] !== o
    ? ((S = (t) => {
        let n = t.target.value;
        e.onChange(n ? { kind: `new`, value: n } : o ? { kind: `saved` } : { kind: `cleared` });
      }),
      (t[22] = e),
      (t[23] = o),
      (t[24] = S))
    : (S = t[24]);
  let w;
  t[25] !== n ||
  t[26] !== i ||
  t[27] !== e.busy ||
  t[28] !== e.environmentId ||
  t[29] !== e.onValidityChange ||
  t[30] !== r ||
  t[31] !== y ||
  t[32] !== b ||
  t[33] !== x ||
  t[34] !== S
    ? ((w = (0, Q.jsx)(
        Kt,
        {
          id: n,
          "aria-label": `Agent token`,
          environmentId: e.environmentId,
          className: `min-w-0 flex-1`,
          configured: y,
          value: b,
          sources: r,
          onValidityChange: e.onValidityChange,
          onSecretChange: x,
          disabled: e.busy,
          onChange: S,
        },
        i,
      )),
      (t[25] = n),
      (t[26] = i),
      (t[27] = e.busy),
      (t[28] = e.environmentId),
      (t[29] = e.onValidityChange),
      (t[30] = r),
      (t[31] = y),
      (t[32] = b),
      (t[33] = x),
      (t[34] = S),
      (t[35] = w))
    : (w = t[35]);
  let E;
  t[36] === e
    ? (E = t[37])
    : ((E =
        e.token.kind === `cleared`
          ? null
          : (0, Q.jsx)(P, {
              type: `button`,
              size: `icon-sm`,
              variant: `ghost-destructive`,
              "aria-label": `Clear agent token`,
              disabled: e.busy,
              onClick: () => {
                (e.onChange({ kind: `cleared` }), e.onValidityChange(!0), a(Ln));
              },
              children: (0, Q.jsx)(p, { className: `size-3.5` }),
            })),
      (t[36] = e),
      (t[37] = E));
  let D;
  t[38] !== E || t[39] !== w
    ? ((D = (0, Q.jsxs)(`div`, { className: `flex items-center gap-2`, children: [w, E] })),
      (t[38] = E),
      (t[39] = w),
      (t[40] = D))
    : (D = t[40]);
  let O;
  t[41] === h
    ? (O = t[42])
    : ((O = h ? (0, Q.jsx)(`p`, { className: `text-xs`, children: h }) : null),
      (t[41] = h),
      (t[42] = O));
  let k;
  return (
    t[43] !== D || t[44] !== O || t[45] !== v
      ? ((k = (0, Q.jsxs)(`div`, { className: `space-y-1.5 text-sm`, children: [v, D, O] })),
        (t[43] = D),
        (t[44] = O),
        (t[45] = v),
        (t[46] = k))
      : (k = t[46]),
    k
  );
}
function Ln(e) {
  return e + 1;
}
var Rn = Le(`web-device-host-states`, (e) => jt.state({ environmentId: e, input: {} })),
  zn = (e) => {
    let t = h(e);
    return t instanceof Error ? t.message : String(t);
  };
function Bn(e, t) {
  if (!e) return { tone: `pending`, label: `Loading` };
  let n = e.hostStatuses[t];
  switch (n?.status) {
    case `ready`: {
      let e = st(n);
      return e.length === 0
        ? void 0
        : {
            tone: `warning`,
            label: `${e.length > 1 ? `Device` : e[0] === `ios` ? `iOS` : `Android`} list may be incomplete`,
            detail: n.detail,
          };
    }
    case `installing`:
    case `starting`:
      return { tone: `pending`, label: `Starting`, detail: n.detail };
    case `failed`:
      return { tone: `error`, label: `Failed`, detail: n.detail };
    default:
      return;
  }
}
var Vn = (e, t) => e?.hosts.find((e) => e.id === t)?.platforms;
function Hn(e) {
  let t = (0, Z.c)(56),
    { scope: n, environments: r, connectedEnvironments: i, environment: a } = Ut(),
    o = n.kind === `project` || n.kind === `checkout`,
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = { reportFailure: !1 }), (t[0] = c))
    : (c = t[0]);
  let u = ze(ye.updateSettings, c),
    d;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = { reportFailure: !1 }), (t[1] = d))
    : (d = t[1]);
  let p = ze(jt.list, d),
    [m, h] = (0, $.useState)(null),
    [g, v] = (0, $.useState)(!1),
    y;
  t[2] === r ? (y = t[3]) : ((y = (e) => vt(e, r)), (t[2] = r), (t[3] = y));
  let x = y,
    C;
  if (t[4] !== r || t[5] !== x) {
    let e;
    (t[7] === x
      ? (e = t[8])
      : ((e = (e) => ({
          environmentId: e.environmentId,
          label: x(e),
          connected: e.connection.phase === `connected`,
        })),
        (t[7] = x),
        (t[8] = e)),
      (C = r.map(e)),
      (t[4] = r),
      (t[5] = x),
      (t[6] = C));
  } else C = t[6];
  let w = C,
    { testConnection: T } = sn(w),
    E,
    D;
  if (t[9] !== i) {
    let e = i.map(er);
    ((E = _), (D = Rn(Pe(e))), (t[9] = i), (t[10] = E), (t[11] = D));
  } else ((E = t[10]), (D = t[11]));
  let O = E(D),
    k;
  t[12] !== x || t[13] !== O
    ? ((k = (e, t) => {
        let n = O[t];
        return {
          environmentId: e.environmentId,
          label: x(e),
          settings: e.serverConfig?.settings,
          state: n ? G(S(n)) : void 0,
        };
      }),
      (t[12] = x),
      (t[13] = O),
      (t[14] = k))
    : (k = t[14]);
  let A = i.map(k),
    j = A.filter($n),
    M = A.some(Qn),
    N = o || g || A.length === 0,
    F = async (e, t) => {
      if (o) return !1;
      let n = (e) => A.find((t) => t.environmentId === e)?.label ?? e,
        r = e.filter(Zn);
      if (r.length > 0)
        return (
          Me.add({
            type: `error`,
            title: t,
            description: `This connection cannot change settings on ${r.map((e) => n(e.environmentId)).join(`, `)}.`,
          }),
          !1
        );
      v(!0);
      let i = await Promise.all(
        e.map((e) => u({ environmentId: e.environmentId, input: { patch: e.patch } })),
      );
      v(!1);
      let a = e.flatMap((e, t) => {
        let r = i[t];
        return r && r._tag === `Failure` ? [`${n(e.environmentId)}: ${zn(r.cause)}`] : [];
      });
      return (
        a.length === 0 ||
        (Me.add({
          type: `error`,
          title: t,
          description: a.join(`
`),
        }),
        !1)
      );
    },
    I = async (e, t, n, r) => {
      let i = n === void 0 ? e : n;
      try {
        (await F(
          A.filter((e) => !r || r.has(e.environmentId)).map((n) => ({
            environmentId: n.environmentId,
            patch: { deviceHosts: pn(n.settings?.deviceHosts ?? [], e, t, i) },
          })),
          t ? `Device host not removed everywhere` : `Device host not saved everywhere`,
        )) && h(null);
      } catch (e) {
        let t = e;
        Me.add({
          type: `error`,
          title: `Device host not saved`,
          description: t instanceof Error ? t.message : String(t),
        });
      }
    },
    L = async (e, t, n) => {
      let r = n !== void 0 && e.accessToken === n.accessToken;
      (await F(
        A.map((n) => ({
          environmentId: n.environmentId,
          patch: { easDeviceHosts: gn(n.settings?.easDeviceHosts ?? [], e, t, r) },
        })),
        t ? `Expo host not removed everywhere` : `Expo host not saved everywhere`,
      )) && h(null);
    },
    R = A.map(Xn),
    z = async (e, t) => {
      let n = kn(R, e, t);
      `problem` in n ||
        ((await F(n.patches.map(Yn), `Simlock host not saved everywhere`)) && h(null));
    },
    B = (e) =>
      void F(
        R.filter((t) => t.hosts.some((t) => t.id === e.id)).map((t) => ({
          environmentId: t.environmentId,
          patch: { simlockDeviceHosts: En(t.hosts, e, !0) },
        })),
        `Simlock host not removed everywhere`,
      ),
    V;
  t[15] === Symbol.for(`react.memo_cache_sentinel`) ? ((V = new Set()), (t[15] = V)) : (V = t[15]);
  let [ee, te] = (0, $.useState)(V),
    ne;
  t[16] !== w || t[17] !== T
    ? ((ne = async (e) => {
        te((t) => new Set(t).add(e.id));
        let t = await T(e).finally(() =>
          te((t) => {
            let n = new Set(t);
            return (n.delete(e.id), n);
          }),
        );
        if (!t) return;
        let n = w.filter((e) => t[e.environmentId]?.status === `failed`);
        Me.add({
          type: n.length ? `error` : `success`,
          title: n.length
            ? `${e.label}: ${n.length} of ${w.length} environments failed`
            : `${e.label}: connection checks passed`,
          description: n.length
            ? n.map((e) => {
                let n = t[e.environmentId];
                return `${e.label}: ${n?.status === `failed` ? n.error : `failed`}`;
              }).join(`
`)
            : `Connected or already available locally on each selected environment.`,
        });
      }),
      (t[16] = w),
      (t[17] = T),
      (t[18] = ne))
    : (ne = t[18]);
  let re = ne,
    H;
  t[19] === p
    ? (H = t[20])
    : ((H = (e, t) => void p({ environmentId: e, input: { retryHostId: t } })),
      (t[19] = p),
      (t[20] = H));
  let U = H,
    ae;
  t[21] === N
    ? (ae = t[22])
    : ((ae = (e, t, n) =>
        (0, Q.jsxs)(Q.Fragment, {
          children: [
            (0, Q.jsx)(P, {
              size: `sm`,
              variant: `outline`,
              disabled: N,
              onClick: e,
              children: `Edit`,
            }),
            (0, Q.jsxs)(de, {
              children: [
                (0, Q.jsx)(b, {
                  render: (0, Q.jsx)(P, {
                    size: `icon-sm`,
                    variant: `ghost-muted`,
                    disabled: N,
                    "aria-label": `More`,
                  }),
                  children: (0, Q.jsx)(l, {}),
                }),
                (0, Q.jsxs)(ie, {
                  align: `end`,
                  children: [
                    n,
                    (0, Q.jsx)(K, { variant: `destructive`, onClick: t, children: `Remove` }),
                  ],
                }),
              ],
            }),
          ],
        })),
      (t[21] = N),
      (t[22] = ae));
  let oe = ae,
    W = [],
    se;
  (t[23] === p
    ? (se = t[24])
    : ((se = (e) => {
        let t = e.state?.hosts.find(Jn),
          n = t ? Bn(e.state, t.id) : Bn(e.state, ``);
        return {
          environmentId: e.environmentId,
          label: e.label,
          added: !0,
          platforms: t?.platforms,
          status:
            n?.tone === `error`
              ? {
                  ...n,
                  action: {
                    label: `Refresh`,
                    run: () => void p({ environmentId: e.environmentId, input: {} }),
                  },
                }
              : n,
        };
      }),
      (t[23] = p),
      (t[24] = se)),
    W.push({
      key: `local`,
      shared: !1,
      title: `Local simulators`,
      description:
        A.length > 1
          ? `Simulators and emulators installed on each environment's own machine.`
          : `Simulators and emulators installed on this environment's machine.`,
      environments: j.map(se),
    }));
  let ce = fn(A.map(qn)),
    ue = ce ?? A.flatMap(Kn);
  for (let e of ue) {
    let t = e.host,
      n = new Set(e.members.map(Gn));
    W.push({
      key: `ssh:${t.id}:${e.members.map(Wn).join(`,`)}`,
      shared: !0,
      title: t.label,
      kind: `SSH`,
      description: t.target,
      environments: j.map((n) => {
        let r = e.members.find((e) => e.environmentId === n.environmentId);
        if (!r) return { environmentId: n.environmentId, label: n.label, added: !1 };
        let i = ee.has(t.id)
          ? { tone: `pending`, label: `Testing connection` }
          : Bn(n.state, r.host.id);
        return {
          environmentId: n.environmentId,
          label: n.label,
          added: !0,
          platforms: Vn(n.state, r.host.id),
          status:
            i?.tone === `error` && n.state?.supportsHostRetry
              ? {
                  ...i,
                  label: `Can't connect`,
                  action: { label: `Retry`, run: () => U(n.environmentId, r.host.id) },
                }
              : i,
        };
      }),
      actions: oe(
        () => h({ kind: `ssh`, host: t, original: t, ...(ce ? {} : { only: n }) }),
        () => void I(t, !0, t, n),
        (0, Q.jsx)(K, { onClick: () => void re(t), children: `Test connection` }),
      ),
    });
  }
  if (e.supportsEas) {
    let e = new Map();
    for (let t of A) for (let n of t.settings?.easDeviceHosts ?? []) e.has(n.id) || e.set(n.id, n);
    for (let t of e.values()) {
      let e = A.filter((e) => (e.settings?.easDeviceHosts ?? []).some((e) => e.id === t.id)),
        [n] = e;
      if (!n) continue;
      let r = (e.find((e) => e.environmentId === a?.environmentId) ?? n).environmentId;
      W.push({
        key: `eas:${t.id}`,
        shared: !0,
        title: t.label,
        kind: `Expo`,
        description: _n(t),
        environments: j.map((e) => {
          let n = (e.settings?.easDeviceHosts ?? []).some((e) => e.id === t.id);
          return {
            environmentId: e.environmentId,
            label: e.label,
            added: n,
            ...(n ? { status: Bn(e.state, t.id), platforms: Vn(e.state, t.id) } : {}),
          };
        }),
        actions: oe(
          () => h({ kind: `eas`, host: t, isNew: !1, environmentId: r }),
          () => void L(t, !0),
        ),
      });
    }
  }
  if (e.supportsSimlock && M) {
    let e = new Map();
    for (let t of R) for (let n of t.hosts) e.has(n.id) || e.set(n.id, n);
    for (let t of e.values())
      W.push({
        key: `simlock:${t.id}`,
        shared: !0,
        title: t.label,
        kind: `Simlock`,
        description: `${t.gatewayUrl.replace(/^https?:\/\//, ``)} · ${On(t)}`,
        environments: j.map((e) =>
          (e.settings?.simlockDeviceHosts ?? []).find((e) => e.id === t.id)
            ? {
                environmentId: e.environmentId,
                label: e.label,
                added: !0,
                platforms: Vn(e.state, t.id),
                status: Bn(e.state, t.id),
              }
            : { environmentId: e.environmentId, label: e.label, added: !1 },
        ),
        actions: oe(
          () => h({ kind: `simlock`, host: t, isNew: !1 }),
          () => B(t),
        ),
      });
  }
  let fe = N || m !== null,
    pe;
  t[25] === fe
    ? (pe = t[26])
    : ((pe = (0, Q.jsx)(P, { size: `sm`, variant: `outline`, disabled: fe })),
      (t[25] = fe),
      (t[26] = pe));
  let me;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((me = (0, Q.jsx)(f, { className: `size-3.5` })), (t[27] = me))
    : (me = t[27]);
  let q;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, Q.jsx)(s, { className: `size-3.5` })), (t[28] = q))
    : (q = t[28]);
  let J;
  t[29] === pe
    ? (J = t[30])
    : ((J = (0, Q.jsxs)(b, { render: pe, children: [me, ` Add source`, q] })),
      (t[29] = pe),
      (t[30] = J));
  let Y;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Y = (0, Q.jsx)(K, {
        onClick: () =>
          h({
            kind: `ssh`,
            host: { kind: `ssh`, id: le(), label: ``, target: `` },
            original: null,
          }),
        children: `Machine over SSH`,
      })),
      (t[31] = Y))
    : (Y = t[31]);
  let X;
  t[32] !== a || t[33] !== e.supportsEas
    ? ((X = e.supportsEas
        ? (0, Q.jsx)(K, {
            onClick: () =>
              a && h({ kind: `eas`, host: hn(le()), isNew: !0, environmentId: a.environmentId }),
            children: `Expo Simulators`,
          })
        : null),
      (t[32] = a),
      (t[33] = e.supportsEas),
      (t[34] = X))
    : (X = t[34]);
  let he;
  t[35] !== e.supportsSimlock || t[36] !== M
    ? ((he =
        e.supportsSimlock && M
          ? (0, Q.jsx)(K, {
              onClick: () => h({ kind: `simlock`, host: Tn(le()), isNew: !0 }),
              children: `Simlock pool (alpha)`,
            })
          : null),
      (t[35] = e.supportsSimlock),
      (t[36] = M),
      (t[37] = he))
    : (he = t[37]);
  let ge;
  t[38] !== X || t[39] !== he
    ? ((ge = (0, Q.jsxs)(ie, { align: `end`, children: [Y, X, he] })),
      (t[38] = X),
      (t[39] = he),
      (t[40] = ge))
    : (ge = t[40]);
  let _e;
  t[41] !== J || t[42] !== ge
    ? ((_e = (0, Q.jsxs)(de, { children: [J, ge] })), (t[41] = J), (t[42] = ge), (t[43] = _e))
    : (_e = t[43]);
  let ve = _e,
    be = W.map(Un),
    xe;
  t[44] !== g ||
  t[45] !== m ||
  t[46] !== L ||
  t[47] !== z ||
  t[48] !== I ||
  t[49] !== R ||
  t[50] !== w
    ? ((xe =
        m?.kind === `ssh`
          ? (0, Q.jsx)(
              cn,
              {
                host: m.host,
                isNew: m.original === null,
                targets: w,
                busy: g,
                onSave: (e) => void I(e, !1, m.original ?? e, m.only),
                onClose: () => h(null),
              },
              m.host.id,
            )
          : m?.kind === `eas`
            ? (0, Q.jsx)(
                xn,
                {
                  environmentId: m.environmentId,
                  host: m.host,
                  isNew: m.isNew,
                  busy: g,
                  onSave: (e) => void L(e, !1, m.isNew ? void 0 : m.host),
                  onClose: () => h(null),
                },
                m.host.id,
              )
            : m?.kind === `simlock`
              ? (0, Q.jsx)(
                  Nn,
                  {
                    host: m.host,
                    isNew: m.isNew,
                    environments: R,
                    busy: g,
                    onSave: (e, t) => void z(e, t),
                    onClose: () => h(null),
                  },
                  m.host.id,
                )
              : null),
      (t[44] = g),
      (t[45] = m),
      (t[46] = L),
      (t[47] = z),
      (t[48] = I),
      (t[49] = R),
      (t[50] = w),
      (t[51] = xe))
    : (xe = t[51]);
  let Se;
  return (
    t[52] !== ve || t[53] !== be || t[54] !== xe
      ? ((Se = (0, Q.jsxs)(Ht, {
          id: `device-sources`,
          title: `Device sources`,
          headerAction: ve,
          children: [be, xe],
        })),
        (t[52] = ve),
        (t[53] = be),
        (t[54] = xe),
        (t[55] = Se))
      : (Se = t[55]),
    Se
  );
}
function Un(e) {
  return (0, Q.jsx)(or, { row: e }, e.key);
}
function Wn(e) {
  return e.environmentId;
}
function Gn(e) {
  return e.environmentId;
}
function Kn(e) {
  return (e.settings?.deviceHosts ?? []).map((t) => ({
    host: t,
    members: [{ environmentId: e.environmentId, label: e.label, host: t }],
  }));
}
function qn(e) {
  return { environmentId: e.environmentId, label: e.label, hosts: e.settings?.deviceHosts ?? [] };
}
function Jn(e) {
  return e.kind === `local`;
}
function Yn(e) {
  return { environmentId: e.environmentId, patch: { simlockDeviceHosts: e.hosts } };
}
function Xn(e) {
  return {
    environmentId: e.environmentId,
    label: e.label,
    hosts: e.settings?.simlockDeviceHosts ?? [],
  };
}
function Zn(e) {
  return !Ie(e.environmentId, pe);
}
function Qn(e) {
  return e.settings?.simlockDeviceHostsEnabled;
}
function $n(e) {
  return e.settings?.enableDeviceSupport;
}
function er(e) {
  return e.environmentId;
}
var tr = [
  { platform: `ios`, label: `iOS`, Icon: ft },
  { platform: `android`, label: `Android`, Icon: pt },
];
function nr(e) {
  let t = e.row.environments.filter((e) => e.added).filter((e) => e.platforms !== void 0);
  return tr
    .filter(({ platform: e }) => t.some((t) => t.platforms?.some((t) => t.platform === e)))
    .map((n) => (0, Q.jsx)(rr, { ...n, row: e.row, known: t }, n.platform));
}
function rr(e) {
  let t = (0, Z.c)(53),
    n;
  t[0] === e.platform
    ? (n = t[1])
    : ((n = (t) => t.platforms?.find((t) => t.platform === e.platform)),
      (t[0] = e.platform),
      (t[1] = n));
  let r = n,
    i,
    a,
    o,
    s,
    c,
    l,
    u,
    d;
  if (
    t[2] !== r ||
    t[3] !== e.Icon ||
    t[4] !== e.known ||
    t[5] !== e.label ||
    t[6] !== e.platform ||
    t[7] !== e.row.environments ||
    t[8] !== e.row.shared ||
    t[9] !== e.row.title
  ) {
    let n;
    t[18] === r ? (n = t[19]) : ((n = (e) => r(e)?.available), (t[18] = r), (t[19] = n));
    let f = e.known.filter(n),
      p = e.row.environments.length > 1,
      m = f.length > 0,
      h = m && f.length < e.known.length,
      g;
    t[20] !== r || t[21] !== e.known
      ? ((g = e.known.map(r).find(Boolean)), (t[20] = r), (t[21] = e.known), (t[22] = g))
      : (g = t[22]);
    let _ = g,
      v = e.known.every((e) => r(e)?.available === _?.available && r(e)?.reason === _?.reason),
      y = e.known.filter((e) => !r(e)?.available),
      b = e.row.environments.filter(ar),
      x = e.row.environments.filter(ir);
    a = Ce;
    let S = `${e.row.title}: ${e.label} ${m ? `available` : `not available`}`,
      C = m ? `text-foreground` : `text-muted-foreground/45`,
      w;
    t[23] === C
      ? (w = t[24])
      : ((w = J(
          `relative grid size-6 shrink-0 place-items-center rounded-md outline-hidden hover:bg-accent focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring`,
          C,
        )),
        (t[23] = C),
        (t[24] = w));
    let T;
    t[25] !== w || t[26] !== S
      ? ((T = (0, Q.jsx)(`button`, { type: `button`, "aria-label": S, className: w })),
        (t[25] = w),
        (t[26] = S),
        (t[27] = T))
      : (T = t[27]);
    let E = e.Icon,
      D = e.platform === `ios` && `-translate-y-px`,
      O;
    t[28] === D ? (O = t[29]) : ((O = J(`size-3.5`, D)), (t[28] = D), (t[29] = O));
    let k;
    t[30] !== e.Icon || t[31] !== O
      ? ((k = (0, Q.jsx)(E, { className: O })), (t[30] = e.Icon), (t[31] = O), (t[32] = k))
      : (k = t[32]);
    let A;
    (t[33] === h
      ? (A = t[34])
      : ((A = h
          ? (0, Q.jsx)(`span`, {
              "aria-hidden": !0,
              className: `absolute top-0.5 right-0.5 size-1.5 rounded-full bg-warning ring-2 ring-background`,
            })
          : null),
        (t[33] = h),
        (t[34] = A)),
      t[35] !== T || t[36] !== k || t[37] !== A
        ? ((d = (0, Q.jsxs)(Se, {
            openOnHover: !0,
            delay: 150,
            closeDelay: 100,
            render: T,
            children: [k, A],
          })),
          (t[35] = T),
          (t[36] = k),
          (t[37] = A),
          (t[38] = d))
        : (d = t[38]),
      (i = xe),
      (o = `top`),
      (s = `end`),
      (c = `sm`));
    let j = m ? (h ? `available on some` : `available`) : `not available`;
    (t[39] !== e.label || t[40] !== j
      ? ((l = (0, Q.jsxs)(`p`, { className: `text-sm font-medium`, children: [e.label, ` `, j] })),
        (t[39] = e.label),
        (t[40] = j),
        (t[41] = l))
      : (l = t[41]),
      (u = e.row.shared
        ? (0, Q.jsxs)(Q.Fragment, {
            children: [
              v && !m && _?.reason
                ? (0, Q.jsx)(`p`, {
                    className: `mt-1 text-xs text-muted-foreground`,
                    children: _.reason,
                  })
                : null,
              p
                ? (0, Q.jsx)(`dl`, {
                    className: `mt-2 space-y-1.5 text-xs`,
                    children: [
                      ...(v
                        ? [[`Connected`, b]]
                        : [
                            [`Available`, f],
                            [`Not available`, y],
                          ]),
                      [`Not added`, x],
                    ].map((e) => {
                      let [t, n] = e;
                      return n.length > 0
                        ? (0, Q.jsxs)(
                            `div`,
                            {
                              children: [
                                (0, Q.jsx)(`dt`, {
                                  className: `text-muted-foreground`,
                                  children: t,
                                }),
                                n.map((e) => {
                                  let n = t === `Not available` ? r(e)?.reason : void 0;
                                  return (0, Q.jsxs)(
                                    `dd`,
                                    {
                                      children: [
                                        (0, Q.jsx)(`span`, {
                                          className: `block truncate`,
                                          children: e.label,
                                        }),
                                        n
                                          ? (0, Q.jsx)(`span`, {
                                              className: `block text-muted-foreground`,
                                              children: n,
                                            })
                                          : null,
                                      ],
                                    },
                                    e.environmentId,
                                  );
                                }),
                              ],
                            },
                            t,
                          )
                        : null;
                    }),
                  })
                : null,
            ],
          })
        : p
          ? (0, Q.jsx)(`dl`, {
              className: `mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-xs`,
              children: e.known.map((e) => {
                let t = r(e);
                return (0, Q.jsxs)(
                  $.Fragment,
                  {
                    children: [
                      (0, Q.jsx)(`dt`, { className: `text-muted-foreground`, children: e.label }),
                      (0, Q.jsx)(`dd`, {
                        className: t?.available ? `` : `text-muted-foreground`,
                        children: t?.available ? `Available` : (t?.reason ?? `Not available`),
                      }),
                    ],
                  },
                  e.environmentId,
                );
              }),
            })
          : m
            ? null
            : (0, Q.jsx)(`p`, {
                className: `mt-1 text-xs text-muted-foreground`,
                children: r(e.known[0])?.reason ?? `Not set up on this machine.`,
              })),
      (t[2] = r),
      (t[3] = e.Icon),
      (t[4] = e.known),
      (t[5] = e.label),
      (t[6] = e.platform),
      (t[7] = e.row.environments),
      (t[8] = e.row.shared),
      (t[9] = e.row.title),
      (t[10] = i),
      (t[11] = a),
      (t[12] = o),
      (t[13] = s),
      (t[14] = c),
      (t[15] = l),
      (t[16] = u),
      (t[17] = d));
  } else
    ((i = t[10]),
      (a = t[11]),
      (o = t[12]),
      (s = t[13]),
      (c = t[14]),
      (l = t[15]),
      (u = t[16]),
      (d = t[17]));
  let f;
  t[42] !== i || t[43] !== o || t[44] !== s || t[45] !== c || t[46] !== l || t[47] !== u
    ? ((f = (0, Q.jsxs)(i, { side: o, align: s, width: c, children: [l, u] })),
      (t[42] = i),
      (t[43] = o),
      (t[44] = s),
      (t[45] = c),
      (t[46] = l),
      (t[47] = u),
      (t[48] = f))
    : (f = t[48]);
  let p;
  return (
    t[49] !== a || t[50] !== d || t[51] !== f
      ? ((p = (0, Q.jsxs)(a, { children: [d, f] })),
        (t[49] = a),
        (t[50] = d),
        (t[51] = f),
        (t[52] = p))
      : (p = t[52]),
    p
  );
}
function ir(e) {
  return !e.added;
}
function ar(e) {
  return e.added;
}
function or(e) {
  let t = (0, Z.c)(37),
    { row: n } = e,
    r = n.environments.length > 1,
    i,
    a,
    o,
    s,
    c,
    l;
  if (
    t[0] !== n.description ||
    t[1] !== n.environments ||
    t[2] !== n.kind ||
    t[3] !== n.title ||
    t[4] !== r
  ) {
    let e = n.environments.filter(lr),
      u = e.filter(cr);
    ((i = e.find(sr)),
      (l = `flex items-center gap-3 border-t border-border/60 px-3 py-3 first:border-t-0 sm:px-4`),
      (a = `min-w-0 flex-1`));
    let d;
    t[11] === n.title
      ? (d = t[12])
      : ((d = (0, Q.jsx)(`p`, { className: `truncate text-sm font-medium`, children: n.title })),
        (t[11] = n.title),
        (t[12] = d));
    let f;
    (t[13] === n.kind
      ? (f = t[14])
      : ((f = n.kind
          ? (0, Q.jsx)(`span`, {
              className: `shrink-0 rounded border border-border px-1 text-3xs uppercase tracking-wide text-muted-foreground`,
              children: n.kind,
            })
          : null),
        (t[13] = n.kind),
        (t[14] = f)),
      t[15] !== d || t[16] !== f
        ? ((o = (0, Q.jsxs)(`div`, {
            className: `flex min-w-0 items-center gap-1.5`,
            children: [d, f],
          })),
          (t[15] = d),
          (t[16] = f),
          (t[17] = o))
        : (o = t[17]),
      t[18] === n.description
        ? (s = t[19])
        : ((s = (0, Q.jsx)(`p`, {
            className: `truncate text-xs text-muted-foreground`,
            children: n.description,
          })),
          (t[18] = n.description),
          (t[19] = s)));
    let p;
    (t[20] === r
      ? (p = t[21])
      : ((p = (e) =>
          (0, Q.jsxs)(
            `p`,
            {
              role: `status`,
              className: J(
                `mt-1 flex flex-wrap items-center gap-1.5 text-xs`,
                e.status.tone === `error` ? `text-destructive` : `text-warning`,
              ),
              children: [
                (0, Q.jsxs)(`span`, {
                  className: `min-w-0 break-words`,
                  children: [
                    r ? `${e.label}: ` : ``,
                    e.status.tone === `error` && !r && e.status.detail
                      ? e.status.detail
                      : e.status.label,
                  ],
                }),
                e.status.tone === `warning` && e.status.detail
                  ? (0, Q.jsxs)(Ce, {
                      children: [
                        (0, Q.jsx)(Se, { render: (0, Q.jsx)(I, {}), children: `Details` }),
                        (0, Q.jsx)(xe, {
                          side: `bottom`,
                          align: `start`,
                          width: `lg`,
                          padding: `compact`,
                          children: (0, Q.jsx)(`p`, {
                            className: `whitespace-pre-wrap break-words font-mono text-xs text-muted-foreground`,
                            children: e.status.detail,
                          }),
                        }),
                      ],
                    })
                  : null,
                e.status.action
                  ? (0, Q.jsx)(I, { onClick: e.status.action.run, children: e.status.action.label })
                  : null,
              ],
            },
            e.environmentId,
          )),
        (t[20] = r),
        (t[21] = p)),
      (c = u.map(p)),
      (t[0] = n.description),
      (t[1] = n.environments),
      (t[2] = n.kind),
      (t[3] = n.title),
      (t[4] = r),
      (t[5] = i),
      (t[6] = a),
      (t[7] = o),
      (t[8] = s),
      (t[9] = c),
      (t[10] = l));
  } else ((i = t[5]), (a = t[6]), (o = t[7]), (s = t[8]), (c = t[9]), (l = t[10]));
  let u;
  t[22] !== a || t[23] !== o || t[24] !== s || t[25] !== c
    ? ((u = (0, Q.jsxs)(`div`, { className: a, children: [o, s, c] })),
      (t[22] = a),
      (t[23] = o),
      (t[24] = s),
      (t[25] = c),
      (t[26] = u))
    : (u = t[26]);
  let d;
  t[27] !== i || t[28] !== n
    ? ((d = i
        ? (0, Q.jsxs)(`span`, {
            role: `status`,
            className: `flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground`,
            children: [(0, Q.jsx)(y, { size: `xs` }), i.status.label],
          })
        : (0, Q.jsx)(`div`, {
            className: `flex shrink-0 items-center gap-0.5`,
            children: (0, Q.jsx)(nr, { row: n }),
          })),
      (t[27] = i),
      (t[28] = n),
      (t[29] = d))
    : (d = t[29]);
  let f;
  t[30] === n.actions
    ? (f = t[31])
    : ((f = n.actions
        ? (0, Q.jsx)(`div`, { className: `flex shrink-0 items-center gap-1`, children: n.actions })
        : null),
      (t[30] = n.actions),
      (t[31] = f));
  let p;
  return (
    t[32] !== l || t[33] !== u || t[34] !== d || t[35] !== f
      ? ((p = (0, Q.jsxs)(`div`, { className: l, children: [u, d, f] })),
        (t[32] = l),
        (t[33] = u),
        (t[34] = d),
        (t[35] = f),
        (t[36] = p))
      : (p = t[36]),
    p
  );
}
function sr(e) {
  return e.status.tone === `pending`;
}
function cr(e) {
  return e.status.tone !== `pending`;
}
function lr(e) {
  return e.status !== void 0;
}
function ur(e, t) {
  if (e) return { kind: `new` };
  let n = t[0];
  return n ? { kind: `existing`, profileId: n.id } : { kind: `new` };
}
function dr(e, t, n) {
  if (e.kind === `new`) return { kind: `new`, profileId: t };
  let r = n.find((t) => t.id === e.profileId);
  if (r !== void 0) return { kind: `existing`, profileId: e.profileId, name: r.name };
}
function fr(e) {
  return e.step !== `importing`;
}
function pr(e) {
  return e.unavailable === `browserRunning`
    ? { step: `quit` }
    : e.unavailable === `needsFullDiskAccess`
      ? { step: `fullDiskAccess`, resume: `configure` }
      : e.unavailable === void 0
        ? e.profiles.length === 0
          ? { step: `blocked`, reason: `unknownSourceProfile` }
          : { step: `configure` }
        : { step: `blocked`, reason: e.unavailable };
}
function mr(e) {
  return e.kind === `imported`
    ? {
        step: `done`,
        imported: e.imported,
        skipped: e.skipped,
        skippedDomains: e.skippedDomains,
        targetName: e.targetName,
      }
    : e.reason === `browserRunning`
      ? { step: `quit` }
      : e.reason === `needsFullDiskAccess`
        ? { step: `fullDiskAccess`, resume: `import`, checked: !0 }
        : e.message === void 0
          ? { step: `blocked`, reason: e.reason }
          : { step: `blocked`, reason: e.reason, message: e.message };
}
function hr(e) {
  return e === void 0 ? { step: `blocked`, reason: `unknownSource` } : pr(e);
}
function gr(e) {
  let t = hr(e);
  return t.step === `fullDiskAccess` ? { ...t, checked: !0 } : t;
}
function _r(e, t) {
  return t.profiles.some((t) => t.directory === e) ? e : (t.profiles[0]?.directory ?? ``);
}
function vr(e) {
  switch (e) {
    case `needsKeychainApproval`:
    case `keychainItemMissing`:
    case `keychainUnavailable`:
    case `readFailed`:
    case `sessionUnavailable`:
    case `profileNotSaved`:
      return !0;
    default:
      return !1;
  }
}
function yr(e) {
  return e.length === 0
    ? ``
    : e.length === 1
      ? e[0]
      : e.length <= 3
        ? `${e.slice(0, -1).join(`, `)} and ${e.at(-1)}`
        : `${e.slice(0, 3).join(`, `)} and ${e.length - 3} more`;
}
function br(e) {
  let t = (0, Z.c)(46),
    {
      source: n,
      destinationEnvironmentName: r,
      targetProfiles: i,
      canCreateProfile: a,
      onImport: o,
      onRefreshSource: s,
      onOpenFullDiskAccessSettings: c,
      onCheckFullDiskAccess: l,
      onClose: u,
    } = e,
    [d, f] = (0, $.useState)(n),
    p;
  t[0] === n ? (p = t[1]) : ((p = () => pr(n)), (t[0] = n), (t[1] = p));
  let [m, h] = (0, $.useState)(p),
    g;
  t[2] === n.profiles[0]?.directory
    ? (g = t[3])
    : ((g = () => n.profiles[0]?.directory ?? ``), (t[2] = n.profiles[0]?.directory), (t[3] = g));
  let [_, v] = (0, $.useState)(g),
    y;
  t[4] !== a || t[5] !== i
    ? ((y = () => ur(a, i)), (t[4] = a), (t[5] = i), (t[6] = y))
    : (y = t[6]);
  let [b, x] = (0, $.useState)(y),
    [S, C] = (0, $.useState)(),
    w;
  t[7] === Symbol.for(`react.memo_cache_sentinel`) ? ((w = le()), (t[7] = w)) : (w = t[7]);
  let T = (0, $.useRef)(`profile-${w}`),
    E = (0, $.useRef)(!1),
    D;
  t[8] !== o || t[9] !== _ || t[10] !== b || t[11] !== i
    ? ((D = () => {
        if (E.current) return;
        let e = dr(b, T.current, i);
        e === void 0
          ? (C(`That profile is no longer available. Choose where to import these cookies.`),
            h({ step: `configure` }))
          : (C(void 0),
            (E.current = !0),
            h({ step: `importing` }),
            o({ sourceProfileDirectory: _, target: e })
              .then((e) => h(mr(e)))
              .catch(() => h({ step: `blocked`, reason: `readFailed` }))
              .finally(() => {
                E.current = !1;
              }));
      }),
      (t[8] = o),
      (t[9] = _),
      (t[10] = b),
      (t[11] = i),
      (t[12] = D))
    : (D = t[12]);
  let O = D,
    k;
  t[13] === s
    ? (k = t[14])
    : ((k = (e, t) => {
        (h({ step: `checking`, check: e }),
          s()
            .then((e) => {
              (e && (f(e), v((t) => _r(t, e))), h(t(e)));
            })
            .catch(() => h({ step: `blocked`, reason: `readFailed` })));
      }),
      (t[13] = s),
      (t[14] = k));
  let A = k,
    j;
  t[15] === A ? (j = t[16]) : ((j = () => A(`browser`, hr)), (t[15] = A), (t[16] = j));
  let M = j,
    N;
  t[17] === A ? (N = t[18]) : ((N = () => A(`fullDiskAccess`, gr)), (t[17] = A), (t[18] = N));
  let P = N,
    F;
  t[19] !== u || t[20] !== m
    ? ((F = (e) => (e || !fr(m) ? void 0 : u())), (t[19] = u), (t[20] = m), (t[21] = F))
    : (F = t[21]);
  let I;
  t[22] === m ? (I = t[23]) : ((I = fr(m)), (t[22] = m), (t[23] = I));
  let L;
  t[24] !== a ||
  t[25] !== r ||
  t[26] !== l ||
  t[27] !== u ||
  t[28] !== c ||
  t[29] !== s ||
  t[30] !== M ||
  t[31] !== P ||
  t[32] !== O ||
  t[33] !== d ||
  t[34] !== _ ||
  t[35] !== m ||
  t[36] !== b ||
  t[37] !== S ||
  t[38] !== i
    ? ((L =
        m.step === `quit`
          ? (0, Q.jsx)(xr, { source: d, onCancel: u, onRechecked: M })
          : m.step === `fullDiskAccess`
            ? (0, Q.jsx)(wr, {
                source: d,
                onCancel: u,
                onOpenSettings: c,
                onCheck:
                  l ??
                  (async () => {
                    let e = await s();
                    return e !== void 0 && e.unavailable === void 0;
                  }),
                onGranted: m.resume === `import` ? O : P,
                stillRequired: m.checked === !0,
              })
            : m.step === `importing`
              ? (0, Q.jsx)(Dr, {})
              : m.step === `checking`
                ? (0, Q.jsx)(Or, { sourceName: d.name, check: m.check })
                : m.step === `done`
                  ? (0, Q.jsx)(kr, { ...m, destinationEnvironmentName: r, onClose: u })
                  : m.step === `blocked`
                    ? (0, Q.jsx)(Ar, {
                        source: d,
                        reason: m.reason,
                        message: m.message,
                        onClose: u,
                        onRetry: m.message === void 0 && vr(m.reason) ? O : void 0,
                      })
                    : (0, Q.jsx)(Tr, {
                        source: d,
                        destinationEnvironmentName: r,
                        targetProfiles: i,
                        canCreateProfile: a,
                        sourceProfileDirectory: _,
                        onSourceProfileChange: v,
                        target: b,
                        onTargetChange: (e) => {
                          (x(e), C(void 0));
                        },
                        targetError: S,
                        onCancel: u,
                        onImport: O,
                      })),
      (t[24] = a),
      (t[25] = r),
      (t[26] = l),
      (t[27] = u),
      (t[28] = c),
      (t[29] = s),
      (t[30] = M),
      (t[31] = P),
      (t[32] = O),
      (t[33] = d),
      (t[34] = _),
      (t[35] = m),
      (t[36] = b),
      (t[37] = S),
      (t[38] = i),
      (t[39] = L))
    : (L = t[39]);
  let R;
  t[40] !== I || t[41] !== L
    ? ((R = (0, Q.jsx)(tt, { className: `max-w-lg`, showCloseButton: I, children: L })),
      (t[40] = I),
      (t[41] = L),
      (t[42] = R))
    : (R = t[42]);
  let z;
  return (
    t[43] !== R || t[44] !== F
      ? ((z = (0, Q.jsx)(Ze, { open: !0, onOpenChange: F, children: R })),
        (t[43] = R),
        (t[44] = F),
        (t[45] = z))
      : (z = t[45]),
    z
  );
}
function xr(e) {
  let t = (0, Z.c)(12),
    { source: n, onCancel: r, onRechecked: i } = e,
    a;
  t[0] === n.name
    ? (a = t[1])
    : ((a = (0, Q.jsxs)(Je, {
        children: [
          (0, Q.jsxs)(Ye, { children: [`Quit `, n.name, ` to import`] }),
          (0, Q.jsxs)(Qe, {
            children: [
              n.name,
              ` is open, so its cookies can’t be read yet. Quit it, then continue.`,
            ],
          }),
        ],
      })),
      (t[0] = n.name),
      (t[1] = a));
  let o;
  t[2] === r
    ? (o = t[3])
    : ((o = (0, Q.jsx)(P, { variant: `outline`, onClick: r, children: `Cancel` })),
      (t[2] = r),
      (t[3] = o));
  let s;
  t[4] === i
    ? (s = t[5])
    : ((s = (0, Q.jsx)($e, { onClick: i, children: `I’ve quit it` })), (t[4] = i), (t[5] = s));
  let c;
  t[6] !== o || t[7] !== s
    ? ((c = (0, Q.jsxs)(et, { children: [o, s] })), (t[6] = o), (t[7] = s), (t[8] = c))
    : (c = t[8]);
  let l;
  return (
    t[9] !== a || t[10] !== c
      ? ((l = (0, Q.jsxs)(Q.Fragment, { children: [a, c] })), (t[9] = a), (t[10] = c), (t[11] = l))
      : (l = t[11]),
    l
  );
}
function Sr(e) {
  if (e !== void 0)
    return e === 0 ? `no cookies` : `${e.toLocaleString()} ${e === 1 ? `cookie` : `cookies`}`;
}
function Cr(e) {
  return `${e.toLocaleString()} ${e === 1 ? `cookie` : `cookies`}`;
}
function wr(e) {
  let t = (0, Z.c)(43),
    { source: n, onCancel: r, onOpenSettings: i, onGranted: a, stillRequired: o, onCheck: s } = e,
    [c, l] = (0, $.useState)(!1),
    [d, f] = (0, $.useState)(null),
    p;
  t[0] === s
    ? (p = t[1])
    : ((p = async () => ({ fullDiskAccess: await s() })), (t[0] = s), (t[1] = p));
  let m;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = { fullDiskAccess: !1 }), (t[2] = m))
    : (m = t[2]);
  let h = Zt(p, m),
    g;
  t[3] !== i || t[4] !== c
    ? ((g = () => {
        c ||
          (l(!0),
          f(null),
          Promise.resolve()
            .then(i)
            .catch(() => f(`Could not open System Settings. Try Allow again.`))
            .finally(() => l(!1)));
      }),
      (t[3] = i),
      (t[4] = c),
      (t[5] = g))
    : (g = t[5]);
  let _ = g,
    v;
  t[6] === n.name
    ? (v = t[7])
    : ((v = (0, Q.jsxs)(Je, {
        children: [
          (0, Q.jsxs)(Ye, { children: [`Let T3 Code read `, n.name, `’s cookies`] }),
          (0, Q.jsxs)(Qe, {
            children: [
              `To import cookies from `,
              n.name,
              `, T3 Code needs Full Disk Access. Turn it on in System Settings, then come back to finish the import. You can revoke it again once the import is done.`,
            ],
          }),
        ],
      })),
      (t[6] = n.name),
      (t[7] = v));
  let y;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, Q.jsx)(u, {
        className: `size-8 shrink-0 text-muted-foreground`,
        "aria-hidden": `true`,
      })),
      (t[8] = y))
    : (y = t[8]);
  let b = `Read ${n.name}'s cookies for this import.`,
    x;
  t[9] === _ ? (x = t[10]) : ((x = () => void _()), (t[9] = _), (t[10] = x));
  let S;
  t[11] !== h.status.fullDiskAccess || t[12] !== b || t[13] !== x
    ? ((S = [
        {
          id: `fullDiskAccess`,
          icon: y,
          title: `Full Disk Access`,
          description: b,
          granted: h.status.fullDiskAccess,
          onAllow: x,
        },
      ]),
      (t[11] = h.status.fullDiskAccess),
      (t[12] = b),
      (t[13] = x),
      (t[14] = S))
    : (S = t[14]);
  let C;
  t[15] !== c || t[16] !== S
    ? ((C = (0, Q.jsx)(Yt, { busy: c, permissions: S })), (t[15] = c), (t[16] = S), (t[17] = C))
    : (C = t[17]);
  let w;
  t[18] !== d || t[19] !== h.error
    ? ((w =
        d || h.error
          ? (0, Q.jsx)(`p`, {
              role: `status`,
              className: `mt-3 text-xs text-muted-foreground`,
              children: d ?? h.error,
            })
          : null),
      (t[18] = d),
      (t[19] = h.error),
      (t[20] = w))
    : (w = t[20]);
  let T;
  t[21] !== h || t[22] !== o
    ? ((T = h.isReady([`fullDiskAccess`])
        ? null
        : (0, Q.jsx)(`p`, {
            className: `mt-3 text-xs text-muted-foreground`,
            children: o
              ? `Access is still required. Quit and reopen T3 Code if you just allowed it, then retry the import.`
              : `If access doesn't update after you allow it, quit and reopen T3 Code, then retry the import.`,
          })),
      (t[21] = h),
      (t[22] = o),
      (t[23] = T))
    : (T = t[23]);
  let E;
  t[24] !== w || t[25] !== T || t[26] !== C
    ? ((E = (0, Q.jsxs)(Xe, { children: [C, w, T] })),
      (t[24] = w),
      (t[25] = T),
      (t[26] = C),
      (t[27] = E))
    : (E = t[27]);
  let D;
  t[28] === r
    ? (D = t[29])
    : ((D = (0, Q.jsx)(P, { variant: `outline`, onClick: r, children: `Cancel` })),
      (t[28] = r),
      (t[29] = D));
  let O;
  t[30] === h ? (O = t[31]) : ((O = h.isReady([`fullDiskAccess`])), (t[30] = h), (t[31] = O));
  let k;
  t[32] !== a || t[33] !== c || t[34] !== O
    ? ((k = (0, Q.jsx)(Xt, { ready: O, busy: c, onClick: a, children: `Continue` })),
      (t[32] = a),
      (t[33] = c),
      (t[34] = O),
      (t[35] = k))
    : (k = t[35]);
  let A;
  t[36] !== D || t[37] !== k
    ? ((A = (0, Q.jsxs)(et, { children: [D, k] })), (t[36] = D), (t[37] = k), (t[38] = A))
    : (A = t[38]);
  let j;
  return (
    t[39] !== E || t[40] !== A || t[41] !== v
      ? ((j = (0, Q.jsxs)(Q.Fragment, { children: [v, E, A] })),
        (t[39] = E),
        (t[40] = A),
        (t[41] = v),
        (t[42] = j))
      : (j = t[42]),
    j
  );
}
function Tr(e) {
  let t = (0, Z.c)(59),
    {
      source: n,
      destinationEnvironmentName: r,
      targetProfiles: i,
      canCreateProfile: s,
      sourceProfileDirectory: c,
      onSourceProfileChange: l,
      target: u,
      targetError: d,
      onTargetChange: f,
      onCancel: p,
      onImport: m,
    } = e,
    h;
  t[0] !== u.kind || t[1] !== u.profileId || t[2] !== i
    ? ((h = u.kind === `existing` && !i.some((e) => e.id === u.profileId)),
      (t[0] = u.kind),
      (t[1] = u.profileId),
      (t[2] = i),
      (t[3] = h))
    : (h = t[3]);
  let g = h,
    _ = u.kind === `new` && !s,
    v =
      d ??
      (g
        ? `That profile is no longer available. Choose where to import these cookies.`
        : _
          ? `You've reached the profile limit. Choose an existing profile to import into.`
          : void 0),
    y;
  t[4] === n.name
    ? (y = t[5])
    : ((y = (0, Q.jsxs)(Ye, { children: [`Import from `, n.name] })), (t[4] = n.name), (t[5] = y));
  let b;
  t[6] === r
    ? (b = t[7])
    : ((b = (0, Q.jsxs)(Qe, { children: [`Choose which cookies to import for `, r, `.`] })),
      (t[6] = r),
      (t[7] = b));
  let x;
  t[8] !== y || t[9] !== b
    ? ((x = (0, Q.jsxs)(Je, { children: [y, b] })), (t[8] = y), (t[9] = b), (t[10] = x))
    : (x = t[10]);
  let S;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, Q.jsx)(`p`, {
        className: `text-xs font-medium uppercase tracking-wide text-muted-foreground`,
        children: `From`,
      })),
      (t[11] = S))
    : (S = t[11]);
  let C;
  if (t[12] !== l || t[13] !== n.profiles || t[14] !== c) {
    let e;
    (t[16] !== l || t[17] !== c
      ? ((e = (e) =>
          (0, Q.jsx)(
            Er,
            {
              selected: c === e.directory,
              title: e.name,
              subtitle: Sr(e.cookieCount),
              onSelect: () => l(e.directory),
            },
            e.directory,
          )),
        (t[16] = l),
        (t[17] = c),
        (t[18] = e))
      : (e = t[18]),
      (C = n.profiles.map(e)),
      (t[12] = l),
      (t[13] = n.profiles),
      (t[14] = c),
      (t[15] = C));
  } else C = t[15];
  let w;
  t[19] === C
    ? (w = t[20])
    : ((w = (0, Q.jsxs)(`section`, { className: `flex-1 space-y-2`, children: [S, C] })),
      (t[19] = C),
      (t[20] = w));
  let T;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, Q.jsxs)(`div`, {
        className: `flex shrink-0 items-center justify-center text-muted-foreground`,
        children: [
          (0, Q.jsx)(a, { className: `size-4 sm:hidden` }),
          (0, Q.jsx)(o, { className: `hidden size-4 sm:block` }),
        ],
      })),
      (t[21] = T))
    : (T = t[21]);
  let E;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, Q.jsx)(`p`, {
        className: `text-xs font-medium uppercase tracking-wide text-muted-foreground`,
        children: `Into`,
      })),
      (t[22] = E))
    : (E = t[22]);
  let D;
  t[23] !== s || t[24] !== f || t[25] !== u.kind
    ? ((D = s
        ? (0, Q.jsx)(Er, {
            selected: u.kind === `new`,
            title: `New profile`,
            subtitle: `Created for these cookies`,
            onSelect: () => f({ kind: `new` }),
          })
        : null),
      (t[23] = s),
      (t[24] = f),
      (t[25] = u.kind),
      (t[26] = D))
    : (D = t[26]);
  let O;
  if (t[27] !== f || t[28] !== u.kind || t[29] !== u.profileId || t[30] !== i) {
    let e;
    (t[32] !== f || t[33] !== u.kind || t[34] !== u.profileId
      ? ((e = (e) =>
          (0, Q.jsx)(
            Er,
            {
              selected: u.kind === `existing` && u.profileId === e.id,
              title: e.name,
              subtitle: `Existing profile`,
              onSelect: () => f({ kind: `existing`, profileId: e.id }),
            },
            e.id,
          )),
        (t[32] = f),
        (t[33] = u.kind),
        (t[34] = u.profileId),
        (t[35] = e))
      : (e = t[35]),
      (O = i.map(e)),
      (t[27] = f),
      (t[28] = u.kind),
      (t[29] = u.profileId),
      (t[30] = i),
      (t[31] = O));
  } else O = t[31];
  let k;
  t[36] !== D || t[37] !== O
    ? ((k = (0, Q.jsxs)(`section`, { className: `flex-1 space-y-2`, children: [E, D, O] })),
      (t[36] = D),
      (t[37] = O),
      (t[38] = k))
    : (k = t[38]);
  let A;
  t[39] !== k || t[40] !== w
    ? ((A = (0, Q.jsxs)(`div`, {
        className: `flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4`,
        children: [w, T, k],
      })),
      (t[39] = k),
      (t[40] = w),
      (t[41] = A))
    : (A = t[41]);
  let j;
  t[42] === v
    ? (j = t[43])
    : ((j = v
        ? (0, Q.jsx)(`p`, {
            role: `alert`,
            className: `mt-3 text-sm text-destructive`,
            children: v,
          })
        : null),
      (t[42] = v),
      (t[43] = j));
  let M;
  t[44] !== A || t[45] !== j
    ? ((M = (0, Q.jsxs)(Xe, { children: [A, j] })), (t[44] = A), (t[45] = j), (t[46] = M))
    : (M = t[46]);
  let N;
  t[47] === p
    ? (N = t[48])
    : ((N = (0, Q.jsx)(P, { variant: `outline`, onClick: p, children: `Cancel` })),
      (t[47] = p),
      (t[48] = N));
  let F = c === `` || g || _,
    I;
  t[49] !== m || t[50] !== F
    ? ((I = (0, Q.jsx)(P, { disabled: F, onClick: m, children: `Import` })),
      (t[49] = m),
      (t[50] = F),
      (t[51] = I))
    : (I = t[51]);
  let L;
  t[52] !== N || t[53] !== I
    ? ((L = (0, Q.jsxs)(et, { children: [N, I] })), (t[52] = N), (t[53] = I), (t[54] = L))
    : (L = t[54]);
  let R;
  return (
    t[55] !== M || t[56] !== L || t[57] !== x
      ? ((R = (0, Q.jsxs)(Q.Fragment, { children: [x, M, L] })),
        (t[55] = M),
        (t[56] = L),
        (t[57] = x),
        (t[58] = R))
      : (R = t[58]),
    R
  );
}
function Er(e) {
  let t = (0, Z.c)(22),
    { selected: n, title: r, subtitle: a, onSelect: o } = e,
    s = n
      ? `border-primary bg-primary/8`
      : `border-border/60 hover:border-border hover:bg-muted/40`,
    c;
  t[0] === s
    ? (c = t[1])
    : ((c = J(
        `flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background`,
        s,
      )),
      (t[0] = s),
      (t[1] = c));
  let l;
  t[2] === r
    ? (l = t[3])
    : ((l = (0, Q.jsx)(`span`, {
        className: `block truncate text-sm font-medium text-foreground`,
        children: r,
      })),
      (t[2] = r),
      (t[3] = l));
  let u;
  t[4] === a
    ? (u = t[5])
    : ((u = a
        ? (0, Q.jsx)(`span`, {
            className: `block truncate text-xs tabular-nums text-muted-foreground`,
            children: a,
          })
        : null),
      (t[4] = a),
      (t[5] = u));
  let d;
  t[6] !== l || t[7] !== u
    ? ((d = (0, Q.jsxs)(`span`, { className: `min-w-0`, children: [l, u] })),
      (t[6] = l),
      (t[7] = u),
      (t[8] = d))
    : (d = t[8]);
  let f = n ? `border-primary bg-primary text-primary-foreground` : `border-input`,
    p;
  t[9] === f
    ? (p = t[10])
    : ((p = J(`grid size-4 shrink-0 place-items-center rounded-full border`, f)),
      (t[9] = f),
      (t[10] = p));
  let m;
  t[11] === n
    ? (m = t[12])
    : ((m = n ? (0, Q.jsx)(i, { className: `size-2.5` }) : null), (t[11] = n), (t[12] = m));
  let h;
  t[13] !== p || t[14] !== m
    ? ((h = (0, Q.jsx)(`span`, { className: p, children: m })),
      (t[13] = p),
      (t[14] = m),
      (t[15] = h))
    : (h = t[15]);
  let g;
  return (
    t[16] !== o || t[17] !== n || t[18] !== c || t[19] !== d || t[20] !== h
      ? ((g = (0, Q.jsxs)(`button`, {
          type: `button`,
          "aria-pressed": n,
          onClick: o,
          className: c,
          children: [d, h],
        })),
        (t[16] = o),
        (t[17] = n),
        (t[18] = c),
        (t[19] = d),
        (t[20] = h),
        (t[21] = g))
      : (g = t[21]),
    g
  );
}
function Dr() {
  let e = (0, Z.c)(2),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = (0, Q.jsxs)(Je, {
        children: [
          (0, Q.jsx)(Ye, { children: `Importing cookies` }),
          (0, Q.jsx)(Qe, { children: `This may take a moment.` }),
        ],
      })),
      (e[0] = t))
    : (t = e[0]);
  let n;
  return (
    e[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, Q.jsxs)(Q.Fragment, {
          children: [
            t,
            (0, Q.jsx)(Xe, {
              children: (0, Q.jsxs)(`div`, {
                className: `flex items-center gap-3 py-2`,
                children: [
                  (0, Q.jsx)(y, { size: `md`, tone: `muted` }),
                  (0, Q.jsx)(`span`, {
                    className: `text-sm text-muted-foreground`,
                    children: `Importing…`,
                  }),
                ],
              }),
            }),
          ],
        })),
        (e[1] = n))
      : (n = e[1]),
    n
  );
}
function Or(e) {
  let t = (0, Z.c)(13),
    { sourceName: n, check: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, Q.jsxs)(Ye, { children: [`Checking `, n] })), (t[0] = n), (t[1] = i));
  let a =
      r === `fullDiskAccess`
        ? `Checking Full Disk Access.`
        : `Checking whether the browser has closed.`,
    o;
  t[2] === a ? (o = t[3]) : ((o = (0, Q.jsx)(Qe, { children: a })), (t[2] = a), (t[3] = o));
  let s;
  t[4] !== i || t[5] !== o
    ? ((s = (0, Q.jsxs)(Je, { children: [i, o] })), (t[4] = i), (t[5] = o), (t[6] = s))
    : (s = t[6]);
  let c;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, Q.jsx)(y, { size: `md`, tone: `muted` })), (t[7] = c))
    : (c = t[7]);
  let l = r === `fullDiskAccess` ? `Checking access…` : `Checking…`,
    u;
  t[8] === l
    ? (u = t[9])
    : ((u = (0, Q.jsx)(Xe, {
        children: (0, Q.jsxs)(`div`, {
          className: `flex items-center gap-3 py-2`,
          children: [
            c,
            (0, Q.jsx)(`span`, { className: `text-sm text-muted-foreground`, children: l }),
          ],
        }),
      })),
      (t[8] = l),
      (t[9] = u));
  let d;
  return (
    t[10] !== s || t[11] !== u
      ? ((d = (0, Q.jsxs)(Q.Fragment, { children: [s, u] })), (t[10] = s), (t[11] = u), (t[12] = d))
      : (d = t[12]),
    d
  );
}
function kr(e) {
  let t = (0, Z.c)(24),
    {
      imported: n,
      skipped: r,
      skippedDomains: i,
      targetName: a,
      destinationEnvironmentName: o,
      onClose: s,
    } = e,
    c;
  t[0] !== n || t[1] !== r
    ? ((c = n > 0 ? `Imported ${Cr(n)}` : r > 0 ? `Skipped ${Cr(r)}` : `No cookies found`),
      (t[0] = n),
      (t[1] = r),
      (t[2] = c))
    : (c = t[2]);
  let l;
  t[3] === c ? (l = t[4]) : ((l = (0, Q.jsx)(Ye, { children: c })), (t[3] = c), (t[4] = l));
  let u;
  t[5] !== o || t[6] !== n || t[7] !== r || t[8] !== a
    ? ((u =
        n > 0
          ? `Added to ${a} for ${o}.${r > 0 ? ` ${Cr(r)} skipped.` : ``}`
          : r > 0
            ? `No cookies were imported for ${o}.`
            : `There were no cookies to import for ${o}.`),
      (t[5] = o),
      (t[6] = n),
      (t[7] = r),
      (t[8] = a),
      (t[9] = u))
    : (u = t[9]);
  let d;
  t[10] === u ? (d = t[11]) : ((d = (0, Q.jsx)(Qe, { children: u })), (t[10] = u), (t[11] = d));
  let f;
  t[12] !== l || t[13] !== d
    ? ((f = (0, Q.jsxs)(Je, { children: [l, d] })), (t[12] = l), (t[13] = d), (t[14] = f))
    : (f = t[14]);
  let p;
  t[15] === i
    ? (p = t[16])
    : ((p =
        i.length > 0
          ? (0, Q.jsxs)(Xe, {
              children: [
                (0, Q.jsx)(`p`, {
                  className: `text-xs font-medium uppercase tracking-wide text-muted-foreground`,
                  children: `Skipped`,
                }),
                (0, Q.jsx)(`p`, { className: `mt-1 text-sm text-foreground`, children: yr(i) }),
              ],
            })
          : null),
      (t[15] = i),
      (t[16] = p));
  let m;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, Q.jsx)(P, {})), (t[17] = m))
    : (m = t[17]);
  let h;
  t[18] === s
    ? (h = t[19])
    : ((h = (0, Q.jsx)(et, {
        children: (0, Q.jsx)(qe, { render: m, onClick: s, children: `Done` }),
      })),
      (t[18] = s),
      (t[19] = h));
  let g;
  return (
    t[20] !== f || t[21] !== p || t[22] !== h
      ? ((g = (0, Q.jsxs)(Q.Fragment, { children: [f, p, h] })),
        (t[20] = f),
        (t[21] = p),
        (t[22] = h),
        (t[23] = g))
      : (g = t[23]),
    g
  );
}
function Ar(e) {
  let t = (0, Z.c)(17),
    { source: n, reason: r, message: i, onClose: a, onRetry: o } = e,
    s;
  t[0] === n.name
    ? (s = t[1])
    : ((s = (0, Q.jsxs)(Ye, { children: [`Couldn’t import from `, n.name] })),
      (t[0] = n.name),
      (t[1] = s));
  let c = i ?? ue[r],
    l;
  t[2] === c ? (l = t[3]) : ((l = (0, Q.jsx)(Qe, { children: c })), (t[2] = c), (t[3] = l));
  let u;
  t[4] !== s || t[5] !== l
    ? ((u = (0, Q.jsxs)(Je, { children: [s, l] })), (t[4] = s), (t[5] = l), (t[6] = u))
    : (u = t[6]);
  let d;
  t[7] === a
    ? (d = t[8])
    : ((d = (0, Q.jsx)(P, { variant: `outline`, onClick: a, children: `Close` })),
      (t[7] = a),
      (t[8] = d));
  let f;
  t[9] === o
    ? (f = t[10])
    : ((f = o ? (0, Q.jsx)($e, { onClick: o, children: `Try again` }) : null),
      (t[9] = o),
      (t[10] = f));
  let p;
  t[11] !== d || t[12] !== f
    ? ((p = (0, Q.jsxs)(et, { children: [d, f] })), (t[11] = d), (t[12] = f), (t[13] = p))
    : (p = t[13]);
  let m;
  return (
    t[14] !== u || t[15] !== p
      ? ((m = (0, Q.jsxs)(Q.Fragment, { children: [u, p] })), (t[14] = u), (t[15] = p), (t[16] = m))
      : (m = t[16]),
    m
  );
}
var jr = `fill`,
  Mr = `responsive`;
async function Nr(e, t, n, r) {
  let i = e === null ? [] : t,
    a = r?.environmentIds ?? [];
  if (i.length === 0 && a.length === 0)
    throw Error(`Browser profile data is not available to clear.`);
  await Promise.all([
    ...i.flatMap((t) => [e.clearCookies(t, n), e.clearCache(t, n)]),
    ...a.map((e) => r.clear(e, n)),
  ]);
}
function Pr(e, t, n, r = 0) {
  return (e || r > 0) && t && n > 0;
}
var Fr = { width: 1280, height: 800 },
  Ir = { useGrouping: !1 },
  Lr = { system: `System`, light: `Light`, dark: `Dark` },
  Rr = (e) => `${Math.round(e * 100)}%`,
  zr = class extends _e()(`ProfileLimitReachedError`, {}) {
    get message() {
      return `Browser profile limit reached.`;
    }
  },
  Br = E(zr),
  Vr = (e) => {
    let t = String(e?.message ?? ``);
    return Y.literals.find((e) => t.includes(`failed: ${e}.`)) ?? `readFailed`;
  },
  Hr = (e) => {
    let t = String(e?.message ?? ``);
    return (
      /The managed policy at .* importing browser cookies is not allowed\./u.exec(t)?.[0] ??
      /(?:^|: )([^:]*'s policy does not allow importing browser cookies\.)/u.exec(t)?.[1]
    );
  };
async function Ur(e, t, n, r) {
  try {
    let i = await e.importBrowserCookies({
      environmentId: n,
      sourceId: t.id,
      sourceProfileDirectory: r.sourceProfileDirectory,
      targetProfileId: r.target.profileId,
    });
    if (
      r.target.kind === `existing` &&
      !w(Ke().browserProfiles).some((e) => e.id === r.target.profileId)
    )
      return { kind: `blocked`, reason: `readFailed` };
    let a;
    if (r.target.kind === `new`) {
      if (i.imported > 0)
        try {
          a =
            (
              await Ue((e) => {
                if (e.browserProfiles.find((e) => e.id === r.target.profileId)) return e;
                if (e.browserProfiles.length >= 24) throw new zr();
                let n = new Set(w(e.browserProfiles).map((e) => e.name)),
                  i = t.name;
                for (let e = 2; n.has(i); e += 1) i = `${t.name} ${e}`;
                return {
                  ...e,
                  browserProfiles: [
                    ...e.browserProfiles,
                    { id: r.target.profileId, name: i, kind: `persistent` },
                  ],
                };
              })
            ).browserProfiles.find((e) => e.id === r.target.profileId)?.name ?? t.name;
        } catch (i) {
          await Nr(e, [n], r.target.profileId).catch(() => void 0);
          let a = Br(i) ? `profileLimitReached` : `profileNotSaved`;
          throw Error(`Importing cookies from ${t.id} failed: ${a}.`, { cause: i });
        }
      else a = t.name;
    } else a = r.target.name;
    return {
      kind: `imported`,
      imported: i.imported,
      skipped: i.skipped,
      skippedDomains: i.skippedDomains,
      targetName: a,
    };
  } catch (e) {
    let t = Hr(e);
    return t === void 0
      ? { kind: `blocked`, reason: Vr(e) }
      : { kind: `blocked`, reason: `readFailed`, message: t };
  }
}
var Wr = (e) =>
    e._tag === `fill`
      ? jr
      : e._tag === `preset` && xt.some((t) => t.id === e.presetId)
        ? e.presetId
        : Mr,
  Gr = (e) => {
    let t = Wr(e);
    return t === jr
      ? `Fill panel`
      : t === Mr
        ? `Responsive`
        : (xt.find((e) => e.id === t)?.label ?? `Responsive`);
  },
  Kr = (e) => Number.isInteger(e) && e >= 240 && e <= 3840,
  qr = (e) => ({ ...e, width: e.height, height: e.width });
function Jr(e) {
  let t = (0, Z.c)(42),
    { disabled: n } = e,
    r = Ge(Xr),
    i = It(),
    a = r._tag === `fill` ? null : r,
    o = a?.width ?? Fr.width,
    s = a?.height ?? Fr.height,
    c;
  t[0] !== o || t[1] !== s
    ? ((c = { width: o, height: s }), (t[0] = o), (t[1] = s), (t[2] = c))
    : (c = t[2]);
  let l = c,
    u;
  t[3] !== a?.height || t[4] !== a?.width || t[5] !== i
    ? ((u = (e) => {
        if (e === jr) {
          i({ browserDefaultViewport: me });
          return;
        }
        if (e === Mr) {
          i({
            browserDefaultViewport: {
              _tag: `freeform`,
              width: a?.width ?? Fr.width,
              height: a?.height ?? Fr.height,
            },
          });
          return;
        }
        let t = xt.find((t) => t.id === e);
        t &&
          i({
            browserDefaultViewport: {
              _tag: `preset`,
              width: t.width,
              height: t.height,
              presetId: t.id,
            },
          });
      }),
      (t[3] = a?.height),
      (t[4] = a?.width),
      (t[5] = i),
      (t[6] = u))
    : (u = t[6]);
  let d = u,
    f;
  t[7] !== l || t[8] !== a || t[9] !== i
    ? ((f = (e, t) => {
        if (t === null || !Kr(t)) return;
        let n = { ...l, [e]: t };
        n.width * n.height > 8294400 ||
          (a && n.width === a.width && n.height === a.height) ||
          i({ browserDefaultViewport: { _tag: `freeform`, ...n } });
      }),
      (t[7] = l),
      (t[8] = a),
      (t[9] = i),
      (t[10] = f))
    : (f = t[10]);
  let p = f,
    h;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = ht(`browser-default-viewport`)), (t[11] = h))
    : (h = t[11]);
  let g;
  t[12] !== n || t[13] !== i || t[14] !== r._tag
    ? ((g =
        !n && r._tag !== j._tag
          ? (0, Q.jsx)(Vt, {
              label: `default browser viewport`,
              onClick: () => i({ browserDefaultViewport: j }),
            })
          : null),
      (t[12] = n),
      (t[13] = i),
      (t[14] = r._tag),
      (t[15] = g))
    : (g = t[15]);
  let _;
  t[16] === r ? (_ = t[17]) : ((_ = Wr(r)), (t[16] = r), (t[17] = _));
  let v;
  t[18] === r ? (v = t[19]) : ((v = Gr(r)), (t[18] = r), (t[19] = v));
  let y;
  t[20] === v
    ? (y = t[21])
    : ((y = (0, Q.jsx)(ke, {
        size: `sm`,
        className: `w-full min-w-0 sm:w-44`,
        "aria-label": `Default browser viewport`,
        children: (0, Q.jsx)(Te, { children: v }),
      })),
      (t[20] = v),
      (t[21] = y));
  let b, x;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, Q.jsx)(we, { value: jr, children: `Fill panel` })),
      (x = (0, Q.jsx)(we, { value: Mr, children: `Responsive` })),
      (t[22] = b),
      (t[23] = x))
    : ((b = t[22]), (x = t[23]));
  let S;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, Q.jsxs)(De, {
        align: `end`,
        alignItemWithTrigger: !1,
        children: [
          b,
          x,
          (0, Q.jsxs)(Oe, { children: [(0, Q.jsx)(Ee, { children: `Standard` }), xt.map(Yr)] }),
        ],
      })),
      (t[24] = S))
    : (S = t[24]);
  let C;
  t[25] !== n || t[26] !== d || t[27] !== y || t[28] !== _
    ? ((C = (0, Q.jsxs)(Ae, { value: _, onValueChange: d, disabled: n, children: [y, S] })),
      (t[25] = n),
      (t[26] = d),
      (t[27] = y),
      (t[28] = _),
      (t[29] = C))
    : (C = t[29]);
  let w;
  t[30] !== p || t[31] !== n || t[32] !== l || t[33] !== a || t[34] !== i
    ? ((w = a
        ? (0, Q.jsxs)(`div`, {
            className: `flex min-w-0 items-center gap-1`,
            children: [
              (0, Q.jsx)(Ft, {
                value: l.width,
                min: 240,
                max: X,
                disabled: n,
                format: Ir,
                size: `sm`,
                className: `w-20`,
                onValueCommitted: (e) => p(`width`, e),
                children: (0, Q.jsx)(Pt, {
                  children: (0, Q.jsx)(yt, { "aria-label": `Default viewport width` }),
                }),
              }),
              (0, Q.jsx)(`span`, { className: `text-xs text-muted-foreground`, children: `×` }),
              (0, Q.jsx)(Ft, {
                value: l.height,
                min: 240,
                max: X,
                disabled: n,
                format: Ir,
                size: `sm`,
                className: `w-20`,
                onValueCommitted: (e) => p(`height`, e),
                children: (0, Q.jsx)(Pt, {
                  children: (0, Q.jsx)(yt, { "aria-label": `Default viewport height` }),
                }),
              }),
              (0, Q.jsxs)(R, {
                children: [
                  (0, Q.jsx)(m, {
                    render: (0, Q.jsx)(P, {
                      size: `icon-sm`,
                      variant: `ghost-muted`,
                      disabled: n,
                      "aria-label": `Rotate to ${l.height >= l.width ? `landscape` : `portrait`}`,
                      onClick: () => i({ browserDefaultViewport: qr(a) }),
                      children: (0, Q.jsx)(bt, {}),
                    }),
                  }),
                  (0, Q.jsx)(L, { side: `top`, children: `Rotate` }),
                ],
              }),
            ],
          })
        : null),
      (t[30] = p),
      (t[31] = n),
      (t[32] = l),
      (t[33] = a),
      (t[34] = i),
      (t[35] = w))
    : (w = t[35]);
  let T;
  t[36] !== C || t[37] !== w
    ? ((T = (0, Q.jsxs)(`div`, {
        className: `flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto`,
        children: [C, w],
      })),
      (t[36] = C),
      (t[37] = w),
      (t[38] = T))
    : (T = t[38]);
  let E;
  return (
    t[39] !== T || t[40] !== g
      ? ((E = (0, Q.jsx)(Lt, {
          ...h,
          devicePreference: !0,
          description: `Tab size for you and agents. Fill fits the panel; other sizes show the device toolbar.`,
          resetAction: g,
          control: T,
        })),
        (t[39] = T),
        (t[40] = g),
        (t[41] = E))
      : (E = t[41]),
    E
  );
}
function Yr(e) {
  return (0, Q.jsx)(
    we,
    {
      value: e.id,
      children: (0, Q.jsxs)(`span`, {
        className: `flex w-full items-center justify-between gap-5`,
        children: [
          (0, Q.jsx)(`span`, { children: e.label }),
          (0, Q.jsx)(`span`, {
            className: `text-xs tabular-nums text-muted-foreground`,
            children: e.detail,
          }),
        ],
      }),
    },
    e.id,
  );
}
function Xr(e) {
  return e.browserDefaultViewport;
}
function Zr(e) {
  let t = (0, Z.c)(20),
    { disabled: n } = e,
    r = Ge($r),
    i = It(),
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = ht(`browser-default-zoom`)), (t[0] = a))
    : (a = t[0]);
  let o;
  t[1] !== n || t[2] !== i || t[3] !== r
    ? ((o =
        !n && r !== 1
          ? (0, Q.jsx)(Vt, {
              label: `default browser zoom`,
              onClick: () => i({ browserDefaultZoomFactor: 1 }),
            })
          : null),
      (t[1] = n),
      (t[2] = i),
      (t[3] = r),
      (t[4] = o))
    : (o = t[4]);
  let s = String(r),
    c;
  t[5] === i
    ? (c = t[6])
    : ((c = (e) => {
        let t = H.find((t) => String(t) === e);
        t !== void 0 && i({ browserDefaultZoomFactor: t });
      }),
      (t[5] = i),
      (t[6] = c));
  let l;
  t[7] === r ? (l = t[8]) : ((l = Rr(r)), (t[7] = r), (t[8] = l));
  let u;
  t[9] === l
    ? (u = t[10])
    : ((u = (0, Q.jsx)(ke, {
        size: `sm`,
        className: `w-full sm:w-40`,
        "aria-label": `Default browser zoom`,
        children: (0, Q.jsx)(Te, { children: l }),
      })),
      (t[9] = l),
      (t[10] = u));
  let d;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, Q.jsx)(De, { align: `end`, alignItemWithTrigger: !1, children: H.map(Qr) })),
      (t[11] = d))
    : (d = t[11]);
  let f;
  t[12] !== n || t[13] !== s || t[14] !== c || t[15] !== u
    ? ((f = (0, Q.jsxs)(Ae, { disabled: n, value: s, onValueChange: c, children: [u, d] })),
      (t[12] = n),
      (t[13] = s),
      (t[14] = c),
      (t[15] = u),
      (t[16] = f))
    : (f = t[16]);
  let p;
  return (
    t[17] !== o || t[18] !== f
      ? ((p = (0, Q.jsx)(Lt, {
          ...a,
          devicePreference: !0,
          description: `Page zoom applied to new browser tabs.`,
          resetAction: o,
          control: f,
        })),
        (t[17] = o),
        (t[18] = f),
        (t[19] = p))
      : (p = t[19]),
    p
  );
}
function Qr(e) {
  return (0, Q.jsx)(we, { hideIndicator: !0, value: String(e), children: Rr(e) }, e);
}
function $r(e) {
  return e.browserDefaultZoomFactor;
}
function ei(e) {
  let t = (0, Z.c)(18),
    { disabled: n } = e,
    r = Ge(ni),
    i = It(),
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = ht(`browser-default-appearance`)), (t[0] = a))
    : (a = t[0]);
  let o;
  t[1] !== r || t[2] !== n || t[3] !== i
    ? ((o =
        !n && r !== `system`
          ? (0, Q.jsx)(Vt, {
              label: `default browser appearance`,
              onClick: () => i({ browserDefaultAppearance: B }),
            })
          : null),
      (t[1] = r),
      (t[2] = n),
      (t[3] = i),
      (t[4] = o))
    : (o = t[4]);
  let s;
  t[5] === i
    ? (s = t[6])
    : ((s = (e) => {
        (e === `system` || e === `light` || e === `dark`) && i({ browserDefaultAppearance: e });
      }),
      (t[5] = i),
      (t[6] = s));
  let c = Lr[r],
    l;
  t[7] === c
    ? (l = t[8])
    : ((l = (0, Q.jsx)(ke, {
        size: `sm`,
        className: `w-full sm:w-40`,
        "aria-label": `Default browser appearance`,
        children: (0, Q.jsx)(Te, { children: c }),
      })),
      (t[7] = c),
      (t[8] = l));
  let u;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, Q.jsx)(De, {
        align: `end`,
        alignItemWithTrigger: !1,
        children: Object.entries(Lr).map(ti),
      })),
      (t[9] = u))
    : (u = t[9]);
  let d;
  t[10] !== r || t[11] !== n || t[12] !== s || t[13] !== l
    ? ((d = (0, Q.jsxs)(Ae, { disabled: n, value: r, onValueChange: s, children: [l, u] })),
      (t[10] = r),
      (t[11] = n),
      (t[12] = s),
      (t[13] = l),
      (t[14] = d))
    : (d = t[14]);
  let f;
  return (
    t[15] !== o || t[16] !== d
      ? ((f = (0, Q.jsx)(Lt, {
          ...a,
          devicePreference: !0,
          description: `The color scheme pages are told to prefer. System follows your OS setting.`,
          resetAction: o,
          control: d,
        })),
        (t[15] = o),
        (t[16] = d),
        (t[17] = f))
      : (f = t[17]),
    f
  );
}
function ti(e) {
  let [t, n] = e;
  return (0, Q.jsx)(we, { hideIndicator: !0, value: t, children: n }, t);
}
function ni(e) {
  return e.browserDefaultAppearance;
}
function ri(e) {
  let t = (0, Z.c)(17),
    { disabled: n } = e,
    r = Ge(ai),
    i = Ge(ii),
    a = It(),
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = ht(`browser-recording-key-presses`)), (t[0] = o))
    : (o = t[0]);
  let s;
  t[1] === a
    ? (s = t[2])
    : ((s = (e) => a({ browserRecordingShowKeyPresses: !!e })), (t[1] = a), (t[2] = s));
  let c;
  t[3] !== n || t[4] !== r || t[5] !== s
    ? ((c = (0, Q.jsx)(Lt, {
        ...o,
        devicePreference: !0,
        description: `Show pressed keys and shortcuts in new recordings. Password fields are excluded.`,
        control: (0, Q.jsx)(kt, {
          disabled: n,
          checked: r,
          "aria-label": `Show key presses in recordings`,
          onCheckedChange: s,
        }),
      })),
      (t[3] = n),
      (t[4] = r),
      (t[5] = s),
      (t[6] = c))
    : (c = t[6]);
  let l;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = ht(`browser-recording-mouse-presses`)), (t[7] = l))
    : (l = t[7]);
  let u;
  t[8] === a
    ? (u = t[9])
    : ((u = (e) => a({ browserRecordingShowMousePresses: !!e })), (t[8] = a), (t[9] = u));
  let d;
  t[10] !== n || t[11] !== i || t[12] !== u
    ? ((d = (0, Q.jsx)(Lt, {
        ...l,
        devicePreference: !0,
        description: `Highlight mouse presses and held buttons in new recordings.`,
        control: (0, Q.jsx)(kt, {
          disabled: n,
          checked: i,
          "aria-label": `Show mouse presses in recordings`,
          onCheckedChange: u,
        }),
      })),
      (t[10] = n),
      (t[11] = i),
      (t[12] = u),
      (t[13] = d))
    : (d = t[13]);
  let f;
  return (
    t[14] !== c || t[15] !== d
      ? ((f = (0, Q.jsxs)(Q.Fragment, { children: [c, d] })), (t[14] = c), (t[15] = d), (t[16] = f))
      : (f = t[16]),
    f
  );
}
function ii(e) {
  return e.browserRecordingShowMousePresses;
}
function ai(e) {
  return e.browserRecordingShowKeyPresses;
}
function oi(e) {
  let t = (0, Z.c)(18),
    { disabled: n } = e,
    r = Ge(ci),
    i = It(),
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = ht(`browser-recording-frame-rate`)), (t[0] = a))
    : (a = t[0]);
  let o;
  t[1] !== n || t[2] !== r || t[3] !== i
    ? ((o =
        !n && r !== 30
          ? (0, Q.jsx)(Vt, {
              label: `browser recording frame rate`,
              onClick: () => i({ browserRecordingFrameRate: 30 }),
            })
          : null),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = o))
    : (o = t[4]);
  let s = String(r),
    c;
  t[5] === i
    ? (c = t[6])
    : ((c = (e) => {
        let t = oe.find((t) => String(t) === e);
        t !== void 0 && i({ browserRecordingFrameRate: t });
      }),
      (t[5] = i),
      (t[6] = c));
  let l;
  t[7] === r
    ? (l = t[8])
    : ((l = (0, Q.jsx)(ke, {
        size: `sm`,
        className: `w-full sm:w-40`,
        "aria-label": `Browser recording frame rate`,
        children: (0, Q.jsxs)(Te, { children: [r, ` fps`] }),
      })),
      (t[7] = r),
      (t[8] = l));
  let u;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, Q.jsx)(De, { align: `end`, alignItemWithTrigger: !1, children: oe.map(si) })),
      (t[9] = u))
    : (u = t[9]);
  let d;
  t[10] !== n || t[11] !== s || t[12] !== c || t[13] !== l
    ? ((d = (0, Q.jsxs)(Ae, { disabled: n, value: s, onValueChange: c, children: [l, u] })),
      (t[10] = n),
      (t[11] = s),
      (t[12] = c),
      (t[13] = l),
      (t[14] = d))
    : (d = t[14]);
  let f;
  return (
    t[15] !== o || t[16] !== d
      ? ((f = (0, Q.jsx)(Lt, {
          ...a,
          devicePreference: !0,
          description: `Maximum recording rate. 30 fps saves CPU and storage; 60 fps is smoother.`,
          resetAction: o,
          control: d,
        })),
        (t[15] = o),
        (t[16] = d),
        (t[17] = f))
      : (f = t[17]),
    f
  );
}
function si(e) {
  return (0, Q.jsxs)(we, { hideIndicator: !0, value: String(e), children: [e, ` fps`] }, e);
}
function ci(e) {
  return e.browserRecordingFrameRate;
}
var li = { system: `Your default browser`, app: `T3 Code` };
function ui(e) {
  let t = (0, Z.c)(19),
    { disabled: n } = e,
    r = Ge(fi),
    i = It(),
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = ht(`browser-link-target`)), (t[0] = a))
    : (a = t[0]);
  let o;
  t[1] !== n || t[2] !== r || t[3] !== i
    ? ((o =
        !n && r !== `system`
          ? (0, Q.jsx)(Vt, { label: `link target`, onClick: () => i({ browserLinkTarget: V }) })
          : null),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = o))
    : (o = t[4]);
  let s;
  t[5] === i
    ? (s = t[6])
    : ((s = (e) => {
        (e === `system` || e === `app`) && i({ browserLinkTarget: e });
      }),
      (t[5] = i),
      (t[6] = s));
  let c = li[r],
    l;
  t[7] === c
    ? (l = t[8])
    : ((l = (0, Q.jsx)(ke, {
        size: `sm`,
        className: `w-full sm:w-40`,
        "aria-label": `Open links in`,
        children: (0, Q.jsx)(Te, { children: c }),
      })),
      (t[7] = c),
      (t[8] = l));
  let u;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = Object.keys(li)), (t[9] = u))
    : (u = t[9]);
  let d;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, Q.jsx)(De, { align: `end`, alignItemWithTrigger: !1, children: u.map(di) })),
      (t[10] = d))
    : (d = t[10]);
  let f;
  t[11] !== n || t[12] !== r || t[13] !== s || t[14] !== l
    ? ((f = (0, Q.jsxs)(Ae, { disabled: n, value: r, onValueChange: s, children: [l, d] })),
      (t[11] = n),
      (t[12] = r),
      (t[13] = s),
      (t[14] = l),
      (t[15] = f))
    : (f = t[15]);
  let p;
  return (
    t[16] !== o || t[17] !== f
      ? ((p = (0, Q.jsx)(Lt, {
          ...a,
          devicePreference: !0,
          description: `Where links in the chat and terminal open. Hold ⌘ or Ctrl while clicking a link to open it in your default browser either way.`,
          resetAction: o,
          control: f,
        })),
        (t[16] = o),
        (t[17] = f),
        (t[18] = p))
      : (p = t[18]),
    p
  );
}
function di(e) {
  return (0, Q.jsx)(we, { hideIndicator: !0, value: e, children: li[e] }, e);
}
function fi(e) {
  return e.browserLinkTarget;
}
var pi = {
  duckduckgo: `DuckDuckGo`,
  google: `Google`,
  bing: `Bing`,
  brave: `Brave Search`,
  kagi: `Kagi`,
  ecosia: `Ecosia`,
  custom: `Custom`,
};
function mi() {
  let e = (0, Z.c)(24),
    t = Ge(_i),
    n = Ge(gi),
    r = It(),
    i;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = ht(`browser-search-engine`)), (e[0] = i))
    : (i = e[0]);
  let a;
  e[1] !== n || e[2] !== t || e[3] !== r
    ? ((a =
        t !== `duckduckgo` || n !== ``
          ? (0, Q.jsx)(Vt, {
              label: `search engine`,
              onClick: () => r({ browserSearchEngine: he, browserCustomSearchUrl: `` }),
            })
          : null),
      (e[1] = n),
      (e[2] = t),
      (e[3] = r),
      (e[4] = a))
    : (a = e[4]);
  let o;
  e[5] === r
    ? (o = e[6])
    : ((o = (e) => {
        let t = U.literals.find((t) => t === e);
        t !== void 0 && r({ browserSearchEngine: t });
      }),
      (e[5] = r),
      (e[6] = o));
  let s = pi[t],
    c;
  e[7] === s
    ? (c = e[8])
    : ((c = (0, Q.jsx)(ke, {
        size: `sm`,
        className: `w-full sm:w-40`,
        "aria-label": `Search engine`,
        children: (0, Q.jsx)(Te, { children: s }),
      })),
      (e[7] = s),
      (e[8] = c));
  let l;
  e[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Q.jsx)(De, {
        align: `end`,
        alignItemWithTrigger: !1,
        children: U.literals.map(hi),
      })),
      (e[9] = l))
    : (l = e[9]);
  let u;
  e[10] !== t || e[11] !== o || e[12] !== c
    ? ((u = (0, Q.jsxs)(Ae, { value: t, onValueChange: o, children: [c, l] })),
      (e[10] = t),
      (e[11] = o),
      (e[12] = c),
      (e[13] = u))
    : (u = e[13]);
  let d;
  e[14] !== a || e[15] !== u
    ? ((d = (0, Q.jsx)(Lt, {
        ...i,
        devicePreference: !0,
        description: `What the address bar searches when you type something that isn't a URL.`,
        resetAction: a,
        control: u,
      })),
      (e[14] = a),
      (e[15] = u),
      (e[16] = d))
    : (d = e[16]);
  let f;
  e[17] !== n || e[18] !== t || e[19] !== r
    ? ((f =
        t === `custom`
          ? (0, Q.jsx)(Lt, {
              title: `Custom search URL`,
              devicePreference: !0,
              description: `Use %s where the search terms go.`,
              status: nt(n)
                ? void 0
                : `Enter an http or https URL containing %s. Searches use DuckDuckGo until then.`,
              control: (0, Q.jsx)(Wt, {
                nativeInput: !0,
                size: `sm`,
                className: `w-full sm:w-64`,
                "aria-label": `Custom search URL`,
                placeholder: `https://example.com/search?q=%s`,
                autoCapitalize: `none`,
                spellCheck: !1,
                maxLength: fe,
                value: n,
                onCommit: (e) => r({ browserCustomSearchUrl: e.trim() }),
              }),
            })
          : null),
      (e[17] = n),
      (e[18] = t),
      (e[19] = r),
      (e[20] = f))
    : (f = e[20]);
  let p;
  return (
    e[21] !== d || e[22] !== f
      ? ((p = (0, Q.jsxs)(Q.Fragment, { children: [d, f] })), (e[21] = d), (e[22] = f), (e[23] = p))
      : (p = e[23]),
    p
  );
}
function hi(e) {
  return (0, Q.jsx)(we, { hideIndicator: !0, value: e, children: pi[e] }, e);
}
function gi(e) {
  return e.browserCustomSearchUrl;
}
function _i(e) {
  return e.browserSearchEngine;
}
function vi() {
  let e = (0, Z.c)(12),
    t = Ge(yi),
    n = Be(),
    r;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = ht(`pull-request-links-open-in-app`)), (e[0] = r))
    : (r = e[0]);
  let i;
  e[1] !== t || e[2] !== n
    ? ((i = t
        ? null
        : (0, Q.jsx)(Vt, {
            label: `open pull requests in T3 Code`,
            onClick: () => n({ pullRequestLinksOpenInApp: !0 }),
          })),
      (e[1] = t),
      (e[2] = n),
      (e[3] = i))
    : (i = e[3]);
  let a;
  e[4] === n
    ? (a = e[5])
    : ((a = (e) => n({ pullRequestLinksOpenInApp: !!e })), (e[4] = n), (e[5] = a));
  let o;
  e[6] !== t || e[7] !== a
    ? ((o = (0, Q.jsx)(kt, {
        checked: t,
        onCheckedChange: a,
        "aria-label": `Open pull requests in T3 Code`,
      })),
      (e[6] = t),
      (e[7] = a),
      (e[8] = o))
    : (o = e[8]);
  let s;
  return (
    e[9] !== i || e[10] !== o
      ? ((s = (0, Q.jsx)(Lt, {
          ...r,
          description: `Clicking a pull request link opens it in T3 Code. Turn off to open pull request links like any other link, on your git host.`,
          resetAction: i,
          control: o,
        })),
        (e[9] = i),
        (e[10] = o),
        (e[11] = s))
      : (s = e[11]),
    s
  );
}
function yi(e) {
  return e.pullRequestLinksOpenInApp;
}
function bi() {
  let e = (0, Z.c)(13),
    { search: t, environment: n } = Ut(),
    r = Bt(),
    i = n?.connection.phase === `connected` && n.serverConfig !== null ? n.environmentId : null,
    { state: a } = Tt(i),
    o;
  e[0] === t ? (o = e[1]) : ((o = JSON.stringify(t)), (e[0] = t), (e[1] = o));
  let s = `${i}:${o}`,
    c;
  e[2] !== i || e[3] !== r.enableAgentDeviceAccess || e[4] !== r.enableDeviceSupport || e[5] !== s
    ? ((c = (0, Q.jsx)(Ht, {
        id: `devices`,
        title: `Devices`,
        children: (0, Q.jsx)(
          xi,
          {
            environmentId: i,
            enabled: r.enableDeviceSupport,
            agentAccessEnabled: r.enableAgentDeviceAccess,
          },
          s,
        ),
      })),
      (e[2] = i),
      (e[3] = r.enableAgentDeviceAccess),
      (e[4] = r.enableDeviceSupport),
      (e[5] = s),
      (e[6] = c))
    : (c = e[6]);
  let l = a.supportsEasHosts === !0,
    u = a.supportsSimlockHosts === !0,
    d;
  e[7] !== l || e[8] !== u
    ? ((d = (0, Q.jsx)(Hn, { supportsEas: l, supportsSimlock: u })),
      (e[7] = l),
      (e[8] = u),
      (e[9] = d))
    : (d = e[9]);
  let f;
  return (
    e[10] !== c || e[11] !== d
      ? ((f = (0, Q.jsxs)(Q.Fragment, { children: [c, d] })), (e[10] = c), (e[11] = d), (e[12] = f))
      : (f = e[12]),
    f
  );
}
function xi(e) {
  let t = (0, Z.c)(93),
    { environmentId: n, enabled: r, agentAccessEnabled: i } = e,
    a = Fe(n, pe),
    { state: o, loaded: s } = Tt(n),
    { scope: c, environments: l, connectedEnvironments: u } = Ut(),
    d = It(),
    f = c.kind === `project` || c.kind === `checkout`,
    p;
  t[0] === u ? (p = t[1]) : ((p = u.some(Di)), (t[0] = u), (t[1] = p));
  let m = p,
    h;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = { reportFailure: !1 }), (t[2] = h))
    : (h = t[2]);
  let g = ze(jt.configure, h),
    _;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = { reportFailure: !1 }), (t[3] = _))
    : (_ = t[3]);
  let v = ze(jt.list, _),
    [y, b] = (0, $.useState)(null),
    x;
  t[4] === o ? (x = t[5]) : ((x = ct(o)), (t[4] = o), (t[5] = x));
  let { busy: S } = x,
    C;
  t[6] !== g || t[7] !== n || t[8] !== l
    ? ((C = async (e, t) => {
        if (!n || !Ie(n, `settings:write`)) return;
        b(e);
        let r = await Promise.allSettled(
          l.map(async (e) => {
            if (e.connection.phase !== `connected` || !e.serverConfig)
              throw Error(`Environment disconnected`);
            if (!Ie(e.environmentId, `settings:write`))
              throw Error(`This connection cannot change device settings.`);
            return g({
              environmentId: e.environmentId,
              input: { ...t, ...(t.enabled ? { onboardingCompleted: !0 } : {}) },
            });
          }),
        );
        b(null);
        let i = l.filter((e, t) => {
          let n = r[t];
          return n?.status !== `fulfilled` || n.value._tag === `Failure`;
        });
        i.length > 0 &&
          Me.add({
            type: `error`,
            title: `Device settings not saved on all environments`,
            description: `Could not update ${i.map(Ei).join(`, `)}.`,
          });
      }),
      (t[6] = g),
      (t[7] = n),
      (t[8] = l),
      (t[9] = C))
    : (C = t[9]);
  let w = C,
    [T, E] = (0, $.useState)(null),
    D,
    O,
    k,
    A,
    j,
    M,
    N,
    F,
    I;
  if (
    t[10] !== S ||
    t[11] !== a ||
    t[12] !== r ||
    t[13] !== n ||
    t[14] !== v ||
    t[15] !== s ||
    t[16] !== y ||
    t[17] !== f ||
    t[18] !== o ||
    t[19] !== w ||
    t[20] !== T
  ) {
    let e = o.hosts.find(Ti)?.tools,
      i = (t) => {
        let r = e?.[t],
          i = r && !r.installedVersions.includes(r.requiredVersion);
        return (0, Q.jsxs)(`div`, {
          className: `space-y-2`,
          children: [
            (0, Q.jsxs)(`div`, {
              className: `flex flex-wrap gap-2`,
              children: [
                o.supportsToolUpdate && i
                  ? (0, Q.jsx)(P, {
                      size: `sm`,
                      disabled: !n || y !== null || S,
                      onClick: () => {
                        n &&
                          (E(null),
                          b(`update-${t}`),
                          v({ environmentId: n, input: { updateTool: t } })
                            .then((e) => {
                              e._tag === `Failure` && E({ tool: t, message: Re(e.cause) });
                            })
                            .finally(() => b(null)));
                      },
                      children: y === `update-${t}` ? `Updating…` : `Update`,
                    })
                  : null,
                o.supportsToolInspection
                  ? (0, Q.jsx)(P, {
                      size: `sm`,
                      variant: `outline`,
                      disabled: !n || y !== null || S,
                      onClick: () => {
                        n &&
                          (b(`check`),
                          v({ environmentId: n, input: { inspectOnly: !0 } }).finally(() =>
                            b(null),
                          ));
                      },
                      children: y === `check` ? `Checking…` : `Check versions`,
                    })
                  : null,
              ],
            }),
            T?.tool === t
              ? (0, Q.jsx)(`p`, {
                  role: `alert`,
                  className: `text-xs text-destructive`,
                  children: T.message,
                })
              : null,
          ],
        });
      },
      c;
    t[30] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((c = ht(`device-hub`)), (t[30] = c))
      : (c = t[30]);
    let l;
    t[31] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((l = [`enableDeviceSupport`]), (t[31] = l))
      : (l = t[31]);
    let u;
    t[32] === o.hosts
      ? (u = t[33])
      : ((u = o.hosts.find(wi)?.tools), (t[32] = o.hosts), (t[33] = u));
    let d = (0, Q.jsx)(Qt, { action: i(`hub`), kind: `hub`, tools: u }),
      p;
    t[34] === d
      ? (p = t[35])
      : ((p = (0, Q.jsxs)(Q.Fragment, {
          children: [`Open simulators and emulators in the Device panel. Hub:`, ` `, d],
        })),
        (t[34] = d),
        (t[35] = p));
    let m;
    t[36] !== y || t[37] !== o
      ? ((m = y === `hub` ? (0, Q.jsx)(lt, { state: o, pending: !0, compact: !0 }) : null),
        (t[36] = y),
        (t[37] = o),
        (t[38] = m))
      : (m = t[38]);
    let h;
    t[39] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((h = [`enableDeviceSupport`]), (t[39] = h))
      : (h = t[39]);
    let g = !a || f || !s || !n || S || y !== null,
      _;
    t[40] === w
      ? (_ = t[41])
      : ((_ = (e) => void w(`hub`, { enabled: !!e, ...(e ? {} : { agentAccessEnabled: !1 }) })),
        (t[40] = w),
        (t[41] = _));
    let x;
    t[42] !== r || t[43] !== g || t[44] !== _
      ? ((x = (0, Q.jsx)(qt, {
          settingKeys: h,
          checked: r,
          disabled: g,
          "aria-label": `Device hub`,
          onCheckedChange: _,
        })),
        (t[42] = r),
        (t[43] = g),
        (t[44] = _),
        (t[45] = x))
      : (x = t[45]);
    let C;
    (t[46] !== m || t[47] !== x
      ? ((C = (0, Q.jsxs)(Q.Fragment, { children: [m, x] })), (t[46] = m), (t[47] = x), (t[48] = C))
      : (C = t[48]),
      t[49] !== p || t[50] !== C
        ? ((j = (0, Q.jsx)(Lt, {
            ...c,
            serverScoped: !0,
            settingKeys: l,
            description: p,
            control: C,
          })),
          (t[49] = p),
          (t[50] = C),
          (t[51] = j))
        : (j = t[51]),
      (O = Lt),
      t[52] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((I = ht(`agent-device-access`)), (t[52] = I))
        : (I = t[52]),
      (k = !0),
      t[53] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((A = [`enableAgentDeviceAccess`]), (t[53] = A))
        : (A = t[53]),
      (N = `New agent sessions can open and drive these devices. agent-device:`),
      (F = ` `),
      (D = Qt),
      (M = i(`agent`)),
      (t[10] = S),
      (t[11] = a),
      (t[12] = r),
      (t[13] = n),
      (t[14] = v),
      (t[15] = s),
      (t[16] = y),
      (t[17] = f),
      (t[18] = o),
      (t[19] = w),
      (t[20] = T),
      (t[21] = D),
      (t[22] = O),
      (t[23] = k),
      (t[24] = A),
      (t[25] = j),
      (t[26] = M),
      (t[27] = N),
      (t[28] = F),
      (t[29] = I));
  } else
    ((D = t[21]),
      (O = t[22]),
      (k = t[23]),
      (A = t[24]),
      (j = t[25]),
      (M = t[26]),
      (N = t[27]),
      (F = t[28]),
      (I = t[29]));
  let L;
  t[54] === o.hosts ? (L = t[55]) : ((L = o.hosts.find(Ci)?.tools), (t[54] = o.hosts), (t[55] = L));
  let R;
  t[56] !== D || t[57] !== L || t[58] !== M
    ? ((R = (0, Q.jsx)(D, { action: M, kind: `agent`, tools: L })),
      (t[56] = D),
      (t[57] = L),
      (t[58] = M),
      (t[59] = R))
    : (R = t[59]);
  let z;
  t[60] !== R || t[61] !== N || t[62] !== F
    ? ((z = (0, Q.jsxs)(Q.Fragment, { children: [N, F, R] })),
      (t[60] = R),
      (t[61] = N),
      (t[62] = F),
      (t[63] = z))
    : (z = t[63]);
  let B;
  t[64] !== y || t[65] !== o
    ? ((B = y === `agent` ? (0, Q.jsx)(dt, { state: o, pending: !0, compact: !0 }) : null),
      (t[64] = y),
      (t[65] = o),
      (t[66] = B))
    : (B = t[66]);
  let V;
  t[67] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = [`enableAgentDeviceAccess`]), (t[67] = V))
    : (V = t[67]);
  let ee = !a || u.length === 0 || (!f && (!s || !m || S)) || y !== null,
    te;
  t[68] !== f || t[69] !== w || t[70] !== d
    ? ((te = (e) =>
        f ? d({ enableAgentDeviceAccess: !!e }) : void w(`agent`, { agentAccessEnabled: !!e })),
      (t[68] = f),
      (t[69] = w),
      (t[70] = d),
      (t[71] = te))
    : (te = t[71]);
  let ne;
  t[72] !== i || t[73] !== ee || t[74] !== te
    ? ((ne = (0, Q.jsx)(qt, {
        settingKeys: V,
        checked: i,
        disabled: ee,
        "aria-label": `Agent device access`,
        onCheckedChange: te,
      })),
      (t[72] = i),
      (t[73] = ee),
      (t[74] = te),
      (t[75] = ne))
    : (ne = t[75]);
  let re;
  t[76] !== B || t[77] !== ne
    ? ((re = (0, Q.jsxs)(Q.Fragment, { children: [B, ne] })),
      (t[76] = B),
      (t[77] = ne),
      (t[78] = re))
    : (re = t[78]);
  let H;
  t[79] !== O || t[80] !== k || t[81] !== A || t[82] !== z || t[83] !== re || t[84] !== I
    ? ((H = (0, Q.jsx)(O, { ...I, serverScoped: k, settingKeys: A, description: z, control: re })),
      (t[79] = O),
      (t[80] = k),
      (t[81] = A),
      (t[82] = z),
      (t[83] = re),
      (t[84] = I),
      (t[85] = H))
    : (H = t[85]);
  let U;
  t[86] !== n || t[87] !== o
    ? ((U = n
        ? (0, Q.jsx)(ut, { state: { ...o, hosts: o.hosts.filter(Si) }, environmentId: n })
        : null),
      (t[86] = n),
      (t[87] = o),
      (t[88] = U))
    : (U = t[88]);
  let ie;
  return (
    t[89] !== j || t[90] !== H || t[91] !== U
      ? ((ie = (0, Q.jsxs)(Q.Fragment, { children: [j, H, U] })),
        (t[89] = j),
        (t[90] = H),
        (t[91] = U),
        (t[92] = ie))
      : (ie = t[92]),
    ie
  );
}
function Si(e) {
  return e.kind === `local`;
}
function Ci(e) {
  return e.kind === `local`;
}
function wi(e) {
  return e.kind === `local`;
}
function Ti(e) {
  return e.kind === `local`;
}
function Ei(e) {
  return e.label;
}
function Di(e) {
  return e.serverConfig?.settings.enableDeviceSupport;
}
function Oi() {
  let e = (0, Z.c)(15),
    { scope: t } = Ut(),
    n = Bt(),
    r = It(),
    i = t.kind === `project` || t.kind === `checkout`,
    a,
    o;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = [`enableAgentBrowserAccess`]), (o = ht(`agent-browser-access`)), (e[0] = a), (e[1] = o))
    : ((a = e[0]), (o = e[1]));
  let s = i
      ? `Allow agents in this project to use the shared browser. Applies when the agent session next starts.`
      : `Allow agents to use the shared browser. Projects can override it.`,
    c;
  e[2] !== n.enableAgentBrowserAccess || e[3] !== r
    ? ((c =
        n.enableAgentBrowserAccess === M.enableAgentBrowserAccess
          ? null
          : (0, Q.jsx)(Vt, {
              label: `default browser access`,
              onClick: () => r({ enableAgentBrowserAccess: M.enableAgentBrowserAccess }),
            })),
      (e[2] = n.enableAgentBrowserAccess),
      (e[3] = r),
      (e[4] = c))
    : (c = e[4]);
  let l;
  e[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = [`enableAgentBrowserAccess`]), (e[5] = l))
    : (l = e[5]);
  let u;
  e[6] === r
    ? (u = e[7])
    : ((u = (e) => r({ enableAgentBrowserAccess: e })), (e[6] = r), (e[7] = u));
  let d;
  e[8] !== n.enableAgentBrowserAccess || e[9] !== u
    ? ((d = (0, Q.jsx)(qt, {
        settingKeys: l,
        "aria-label": `Agent browser access`,
        checked: n.enableAgentBrowserAccess,
        onCheckedChange: u,
      })),
      (e[8] = n.enableAgentBrowserAccess),
      (e[9] = u),
      (e[10] = d))
    : (d = e[10]);
  let f;
  return (
    e[11] !== s || e[12] !== c || e[13] !== d
      ? ((f = (0, Q.jsx)(Lt, {
          serverScoped: !0,
          settingKeys: a,
          ...o,
          description: s,
          resetAction: c,
          control: d,
        })),
        (e[11] = s),
        (e[12] = c),
        (e[13] = d),
        (e[14] = f))
      : (f = e[14]),
    f
  );
}
function ki(e) {
  let t = (0, Z.c)(14),
    { disabled: n } = e,
    r = Ge(Ai),
    i = It(),
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = ht(`browser-auto-show-floating-preview`)), (t[0] = a))
    : (a = t[0]);
  let o;
  t[1] !== r || t[2] !== n || t[3] !== i
    ? ((o =
        !n && r !== !0
          ? (0, Q.jsx)(Vt, {
              label: `auto-show floating preview`,
              onClick: () => i({ browserAutoShowFloatingPreview: !0 }),
            })
          : null),
      (t[1] = r),
      (t[2] = n),
      (t[3] = i),
      (t[4] = o))
    : (o = t[4]);
  let s;
  t[5] === i
    ? (s = t[6])
    : ((s = (e) => i({ browserAutoShowFloatingPreview: !!e })), (t[5] = i), (t[6] = s));
  let c;
  t[7] !== r || t[8] !== n || t[9] !== s
    ? ((c = (0, Q.jsx)(kt, {
        disabled: n,
        checked: r,
        onCheckedChange: s,
        "aria-label": `Auto-show floating preview`,
      })),
      (t[7] = r),
      (t[8] = n),
      (t[9] = s),
      (t[10] = c))
    : (c = t[10]);
  let l;
  return (
    t[11] !== o || t[12] !== c
      ? ((l = (0, Q.jsx)(Lt, {
          ...a,
          devicePreference: !0,
          description: `Show the floating preview when an agent opens a browser or device unless the agent says otherwise.`,
          resetAction: o,
          control: c,
        })),
        (t[11] = o),
        (t[12] = c),
        (t[13] = l))
      : (l = t[13]),
    l
  );
}
function Ai(e) {
  return e.browserAutoShowFloatingPreview;
}
function ji(e) {
  let t = (0, Z.c)(166),
    { disabled: n } = e,
    r = Ge(Wi),
    i = Ge(Ui),
    a = We(),
    o = Be(),
    s = It(),
    { scope: c } = Ut(),
    u = c.kind === `project` || c.kind === `checkout`,
    { environments: d, isReady: p } = Ve(),
    m = He(),
    h = gt(),
    g;
  t[0] === h ? (g = t[1]) : ((g = x(h, `browserCookieImport`)), (t[0] = h), (t[1] = g));
  let _ = g,
    [y, S] = (0, $.useState)(null),
    [C, T] = (0, $.useState)(null),
    [E, D] = (0, $.useState)(null),
    [O, k] = (0, $.useState)(null),
    [j, M] = (0, $.useState)(null),
    [I, L] = (0, $.useState)(!1),
    R = je(),
    z;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = { reportFailure: !1 }), (t[2] = z))
    : (z = t[2]);
  let B = ze(rt.clearProfile, z),
    V,
    ee;
  if (t[3] !== d || t[4] !== p || t[5] !== B || t[6] !== R) {
    let e;
    t[9] === R
      ? (e = t[10])
      : ((e = (e) => R.get(e)?.environment.capabilities.serverBrowser === !0),
        (t[9] = R),
        (t[10] = e));
    let n;
    (t[11] === B
      ? (n = t[12])
      : ((n = async (e, t) => {
          let n = await B({ environmentId: e, input: { profileId: t } });
          if (n._tag === `Failure`) throw N(n);
        }),
        (t[11] = B),
        (t[12] = n)),
      (V = { environmentIds: d.map(Hi).filter(e), clear: n }),
      (ee = Pr(mt !== null, p, d.length, V.environmentIds.length)),
      (t[3] = d),
      (t[4] = p),
      (t[5] = B),
      (t[6] = R),
      (t[7] = V),
      (t[8] = ee));
  } else ((V = t[7]), (ee = t[8]));
  let H = ee,
    U = (0, $.useRef)(!1),
    [ae, oe] = (0, $.useState)(!1),
    W = n || !a,
    se;
  if (
    t[13] !== _ ||
    t[14] !== i ||
    t[15] !== u ||
    t[16] !== d ||
    t[17] !== p ||
    t[18] !== ae ||
    t[19] !== C ||
    t[20] !== m ||
    t[21] !== O ||
    t[22] !== E ||
    t[23] !== j ||
    t[24] !== I ||
    t[25] !== W ||
    t[26] !== H ||
    t[27] !== V ||
    t[28] !== a ||
    t[29] !== y ||
    t[30] !== s ||
    t[31] !== o ||
    t[32] !== r
  ) {
    let e = w(r).filter(Vi),
      n = v(e, i)?.id ?? `default`,
      c;
    t[34] !== a || t[35] !== o
      ? ((c = (e) => {
          if (!a || U.current) return;
          let t = Ke().browserProfiles;
          if (t.length >= 24) return;
          let n = w(t),
            r = new Set(n.map(Bi)),
            i = e;
          for (let t = 2; r.has(i); t += 1) i = `${e} ${t}`;
          let s = { id: `profile-${le()}`, name: i, kind: `persistent` };
          return (o({ browserProfiles: [...t, s] }), s);
        }),
        (t[34] = a),
        (t[35] = o),
        (t[36] = c))
      : (c = t[36]);
    let h = c,
      g = (e, t) => {
        if (!a || U.current) return;
        let n = t.trim().slice(0, 48);
        if (n === ``) return;
        let r = Ke().browserProfiles;
        o({ browserProfiles: r.map((t) => (t.id === e ? { ...t, name: n } : t)) });
      },
      x;
    t[37] !== d || t[38] !== H || t[39] !== V || t[40] !== a
      ? ((x = (e, t) => {
          a &&
            !U.current &&
            (H
              ? Nr(mt, d.map(zi), e, V)
                  .then(() => {
                    Me.add({ type: `success`, title: `Cleared ${t}'s cookies and cache` });
                  })
                  .catch(() => {
                    Me.add({ type: `error`, title: `Could not clear ${t}'s data` });
                  })
              : Me.add({
                  type: `error`,
                  title: `Could not clear ${t}'s data`,
                  description: `You're not connected to a server yet.`,
                }));
        }),
        (t[37] = d),
        (t[38] = H),
        (t[39] = V),
        (t[40] = a),
        (t[41] = x))
      : (x = t[41]);
    let N = x,
      R;
    t[42] !== d || t[43] !== p || t[44] !== H || t[45] !== V || t[46] !== a || t[47] !== o
      ? ((R = async (e) => {
          if (!a || U.current) return;
          if (!H) {
            M(`Connect to an environment before removing this profile.`);
            return;
          }
          (M(null), L(!0));
          try {
            await Nr(mt, p ? d.map(Ri) : [], e, V);
          } catch {
            (M(`Profile data could not be deleted. Try again.`), L(!1));
            return;
          }
          let t = Ke();
          (o({
            browserProfiles: t.browserProfiles.filter((t) => t.id !== e),
            ...(t.browserDefaultProfileId === e ? { browserDefaultProfileId: A } : {}),
          }),
            L(!1),
            D(null));
        }),
        (t[42] = d),
        (t[43] = p),
        (t[44] = H),
        (t[45] = V),
        (t[46] = a),
        (t[47] = o),
        (t[48] = R))
      : (R = t[48]);
    let z = R,
      B;
    t[49] === y ? (B = t[50]) : ((B = y ?? []), (t[49] = y), (t[50] = B));
    let ee, ce, ue, fe, G, pe, me, q, Y, X, he, _e, ve, ye, be, xe, Se;
    if (
      t[51] !== _ ||
      t[52] !== h ||
      t[53] !== ae ||
      t[54] !== m ||
      t[55] !== W ||
      t[56] !== a ||
      t[57] !== y ||
      t[58] !== B ||
      t[59] !== r.length
    ) {
      let e = B.filter(Li),
        n;
      t[77] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = () => {
            mt &&
              mt
                .listBrowserImportSources()
                .then(S)
                .catch(() => S(Ii));
          }),
          (t[77] = n))
        : (n = t[77]);
      let i = n,
        o;
      (t[78] === a
        ? (o = t[79])
        : ((o = async (e, t, n) =>
            !mt || !a
              ? { kind: `blocked`, reason: `sessionUnavailable` }
              : (n.target.kind === `existing` &&
                    !w(Ke().browserProfiles).some((e) => e.id === n.target.profileId)) ||
                  U.current
                ? { kind: `blocked`, reason: `readFailed` }
                : ((U.current = !0),
                  oe(!0),
                  Ur(mt, e, t, n).finally(() => {
                    ((U.current = !1), oe(!1));
                  }))),
          (t[78] = a),
          (t[79] = o)),
        (me = o));
      let s;
      (t[80] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((s = async (e) => {
            if (mt)
              try {
                let t = await mt.listBrowserImportSources();
                return (S(t), t.find((t) => t.id === e));
              } catch {
                return;
              }
          }),
          (t[80] = s))
        : (s = t[80]),
        (pe = s),
        (G = r.length >= 24),
        (fe = Lt),
        t[81] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((xe = ht(`browser-profiles`)), (t[81] = xe))
          : (xe = t[81]),
        (Se = `Profiles separate cookies and logins. Incognito data is cleared when the app closes.`),
        (ue = de),
        t[82] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ye = (e) => e && i()), (t[82] = ye))
          : (ye = t[82]));
      let c = W || ae,
        l;
      t[83] === c
        ? (l = t[84])
        : ((l = (0, Q.jsx)(P, { size: `sm`, variant: `outline`, disabled: c })),
          (t[83] = c),
          (t[84] = l));
      let u;
      (t[85] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((u = (0, Q.jsx)(f, {})), (t[85] = u))
        : (u = t[85]),
        t[86] === l
          ? (be = t[87])
          : ((be = (0, Q.jsxs)(b, { render: l, children: [u, `Add profile`] })),
            (t[86] = l),
            (t[87] = be)),
        (ce = ie),
        (X = `end`));
      let d = !a || G,
        p;
      (t[88] === h ? (p = t[89]) : ((p = () => h(`New profile`)), (t[88] = h), (t[89] = p)),
        t[90] !== d || t[91] !== p
          ? ((he = (0, Q.jsx)(K, { disabled: d, onClick: p, children: `Blank profile` })),
            (t[90] = d),
            (t[91] = p),
            (t[92] = he))
          : (he = t[92]),
        t[93] === G
          ? (_e = t[94])
          : ((_e = G
              ? (0, Q.jsx)(K, { disabled: !0, children: `You’ve reached the profile limit` })
              : null),
            (t[93] = G),
            (t[94] = _e)),
        t[95] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ve = (0, Q.jsx)(ge, {})), (t[95] = ve))
          : (ve = t[95]),
        (ee = ne),
        t[96] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((q = (0, Q.jsx)(re, { children: `Import from` })), (t[96] = q))
          : (q = t[96]),
        (Y =
          _ === void 0
            ? y === null
              ? (0, Q.jsx)(K, { disabled: !0, children: `Looking for browsers…` })
              : e.length === 0
                ? (0, Q.jsx)(K, { disabled: !0, children: `No supported browsers found` })
                : (0, Q.jsxs)(Q.Fragment, {
                    children: [
                      e.map((e) =>
                        (0, Q.jsx)(
                          K,
                          {
                            disabled: !a || m == null,
                            onClick: () => {
                              a &&
                                m != null &&
                                T({
                                  source: e,
                                  environmentId: m.environmentId,
                                  environmentName: _t({
                                    isPrimary: !0,
                                    environmentId: m.environmentId,
                                    runtimeLabel: m.label,
                                  }),
                                });
                            },
                            children: e.name,
                          },
                          e.id,
                        ),
                      ),
                      m == null
                        ? (0, Q.jsx)(K, {
                            disabled: !0,
                            children: `Connect to an environment to import cookies`,
                          })
                        : null,
                    ],
                  })
            : (0, Q.jsx)(K, { disabled: !0, children: _ })),
        (t[51] = _),
        (t[52] = h),
        (t[53] = ae),
        (t[54] = m),
        (t[55] = W),
        (t[56] = a),
        (t[57] = y),
        (t[58] = B),
        (t[59] = r.length),
        (t[60] = ee),
        (t[61] = ce),
        (t[62] = ue),
        (t[63] = fe),
        (t[64] = G),
        (t[65] = pe),
        (t[66] = me),
        (t[67] = q),
        (t[68] = Y),
        (t[69] = X),
        (t[70] = he),
        (t[71] = _e),
        (t[72] = ve),
        (t[73] = ye),
        (t[74] = be),
        (t[75] = xe),
        (t[76] = Se));
    } else
      ((ee = t[60]),
        (ce = t[61]),
        (ue = t[62]),
        (fe = t[63]),
        (G = t[64]),
        (pe = t[65]),
        (me = t[66]),
        (q = t[67]),
        (Y = t[68]),
        (X = t[69]),
        (he = t[70]),
        (_e = t[71]),
        (ve = t[72]),
        (ye = t[73]),
        (be = t[74]),
        (xe = t[75]),
        (Se = t[76]));
    let Ce;
    t[97] !== ee || t[98] !== q || t[99] !== Y
      ? ((Ce = (0, Q.jsxs)(ee, { children: [q, Y] })),
        (t[97] = ee),
        (t[98] = q),
        (t[99] = Y),
        (t[100] = Ce))
      : (Ce = t[100]);
    let we;
    t[101] !== ce ||
    t[102] !== X ||
    t[103] !== he ||
    t[104] !== _e ||
    t[105] !== ve ||
    t[106] !== Ce
      ? ((we = (0, Q.jsxs)(ce, { align: X, children: [he, _e, ve, Ce] })),
        (t[101] = ce),
        (t[102] = X),
        (t[103] = he),
        (t[104] = _e),
        (t[105] = ve),
        (t[106] = Ce),
        (t[107] = we))
      : (we = t[107]);
    let Te;
    t[108] !== ue || t[109] !== ye || t[110] !== be || t[111] !== we
      ? ((Te = (0, Q.jsxs)(ue, { onOpenChange: ye, children: [be, we] })),
        (t[108] = ue),
        (t[109] = ye),
        (t[110] = be),
        (t[111] = we),
        (t[112] = Te))
      : (Te = t[112]);
    let Ee = E !== null,
      De;
    t[113] === I
      ? (De = t[114])
      : ((De = (e) => {
          !e && !I && (D(null), M(null));
        }),
        (t[113] = I),
        (t[114] = De));
    let Oe = E?.name,
      ke;
    t[115] === Oe
      ? (ke = t[116])
      : ((ke = (0, Q.jsxs)(Nt, { children: [`Remove “`, Oe, `”?`] })),
        (t[115] = Oe),
        (t[116] = ke));
    let Ae;
    t[117] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((Ae = (0, Q.jsx)(At, {
          children: `Its cookies and logins are deleted. Desktop tabs already open in this profile stay open until you close them; server browser tabs close now.`,
        })),
        (t[117] = Ae))
      : (Ae = t[117]);
    let je;
    t[118] === j
      ? (je = t[119])
      : ((je = j
          ? (0, Q.jsx)(`p`, {
              "aria-live": `polite`,
              className: `text-sm text-destructive`,
              children: j,
            })
          : null),
        (t[118] = j),
        (t[119] = je));
    let Ne;
    t[120] === H
      ? (Ne = t[121])
      : ((Ne = H
          ? null
          : (0, Q.jsx)(`p`, {
              className: `text-sm text-muted-foreground`,
              children: `Connect to an environment to remove this profile and its data.`,
            })),
        (t[120] = H),
        (t[121] = Ne));
    let Pe;
    t[122] !== ke || t[123] !== je || t[124] !== Ne
      ? ((Pe = (0, Q.jsxs)(Dt, { children: [ke, Ae, je, Ne] })),
        (t[122] = ke),
        (t[123] = je),
        (t[124] = Ne),
        (t[125] = Pe))
      : (Pe = t[125]);
    let Fe;
    t[126] === I
      ? (Fe = t[127])
      : ((Fe = (0, Q.jsx)(P, { variant: `outline`, disabled: I })), (t[126] = I), (t[127] = Fe));
    let Ie;
    t[128] !== I || t[129] !== Fe
      ? ((Ie = (0, Q.jsx)(Mt, { disabled: I, render: Fe, children: `Cancel` })),
        (t[128] = I),
        (t[129] = Fe),
        (t[130] = Ie))
      : (Ie = t[130]);
    let Le = I || !a || !H,
      Re;
    t[131] !== E || t[132] !== H || t[133] !== z || t[134] !== a
      ? ((Re = () => {
          E && a && H && z(E.id);
        }),
        (t[131] = E),
        (t[132] = H),
        (t[133] = z),
        (t[134] = a),
        (t[135] = Re))
      : (Re = t[135]);
    let ze = I ? `Removing…` : `Remove profile`,
      Be;
    t[136] !== Le || t[137] !== Re || t[138] !== ze
      ? ((Be = (0, Q.jsx)(P, { variant: `destructive`, disabled: Le, onClick: Re, children: ze })),
        (t[136] = Le),
        (t[137] = Re),
        (t[138] = ze),
        (t[139] = Be))
      : (Be = t[139]);
    let Ve;
    t[140] !== Ie || t[141] !== Be
      ? ((Ve = (0, Q.jsxs)(Ot, { children: [Ie, Be] })),
        (t[140] = Ie),
        (t[141] = Be),
        (t[142] = Ve))
      : (Ve = t[142]);
    let He;
    t[143] !== Pe || t[144] !== Ve
      ? ((He = (0, Q.jsxs)(St, { children: [Pe, Ve] })),
        (t[143] = Pe),
        (t[144] = Ve),
        (t[145] = He))
      : (He = t[145]);
    let Ue;
    t[146] !== Ee || t[147] !== De || t[148] !== He
      ? ((Ue = (0, Q.jsx)(Et, { open: Ee, onOpenChange: De, children: He })),
        (t[146] = Ee),
        (t[147] = De),
        (t[148] = He),
        (t[149] = Ue))
      : (Ue = t[149]);
    let We = O !== null,
      Ge;
    t[150] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((Ge = (e) => {
          e || k(null);
        }),
        (t[150] = Ge))
      : (Ge = t[150]);
    let qe = O?.name,
      Je;
    t[151] === qe
      ? (Je = t[152])
      : ((Je = (0, Q.jsxs)(Nt, { children: [`Clear “`, qe, `”’s cookies and cache?`] })),
        (t[151] = qe),
        (t[152] = Je));
    let Ye;
    t[153] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((Ye = (0, Q.jsx)(At, {
          children: `You are signed out of its sites. Server browser tabs open in this profile close now.`,
        })),
        (t[153] = Ye))
      : (Ye = t[153]);
    let Xe;
    t[154] === Je
      ? (Xe = t[155])
      : ((Xe = (0, Q.jsxs)(Dt, { children: [Je, Ye] })), (t[154] = Je), (t[155] = Xe));
    let Ze;
    t[156] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((Ze = (0, Q.jsx)(Mt, {
          render: (0, Q.jsx)(P, { variant: `outline` }),
          children: `Cancel`,
        })),
        (t[156] = Ze))
      : (Ze = t[156]);
    let Qe;
    t[157] !== N || t[158] !== O
      ? ((Qe = (0, Q.jsxs)(Ot, {
          children: [
            Ze,
            (0, Q.jsx)(P, {
              variant: `destructive`,
              onClick: () => {
                (O && N(O.id, O.name), k(null));
              },
              children: `Clear data`,
            }),
          ],
        })),
        (t[157] = N),
        (t[158] = O),
        (t[159] = Qe))
      : (Qe = t[159]);
    let $e;
    t[160] !== Xe || t[161] !== Qe
      ? (($e = (0, Q.jsxs)(St, { children: [Xe, Qe] })),
        (t[160] = Xe),
        (t[161] = Qe),
        (t[162] = $e))
      : ($e = t[162]);
    let et;
    (t[163] !== We || t[164] !== $e
      ? ((et = (0, Q.jsx)(Et, { open: We, onOpenChange: Ge, children: $e })),
        (t[163] = We),
        (t[164] = $e),
        (t[165] = et))
      : (et = t[165]),
      (se = (0, Q.jsxs)(fe, {
        ...xe,
        description: Se,
        control: Te,
        children: [
          (0, Q.jsx)(`div`, {
            className: `mt-2 mb-2 overflow-hidden rounded-lg border border-border/60`,
            children: e.map((e, t) => {
              let r = F(e.id),
                i = e.id === n;
              return (0, Q.jsxs)(
                `div`,
                {
                  className: J(
                    `flex items-center gap-3 px-3 py-2`,
                    t > 0 && `border-t border-border/60`,
                  ),
                  children: [
                    (0, Q.jsxs)(`span`, {
                      className: `flex min-w-0 flex-1 items-center gap-2`,
                      children: [
                        r
                          ? (0, Q.jsx)(`span`, {
                              className: J(`truncate text-sm text-foreground`, W && `opacity-64`),
                              children: e.name,
                            })
                          : (0, Q.jsx)(Wt, {
                              nativeInput: !0,
                              size: `sm`,
                              className: `w-full max-w-56`,
                              "aria-label": `Rename ${e.name}`,
                              disabled: W || ae,
                              maxLength: 48,
                              value: e.name,
                              onCommit: (t) => g(e.id, t),
                            }),
                        i
                          ? (0, Q.jsx)(`span`, {
                              className: J(`flex`, W && `opacity-64`),
                              children: (0, Q.jsx)(te, { children: `Default` }),
                            })
                          : null,
                      ],
                    }),
                    (0, Q.jsxs)(de, {
                      children: [
                        (0, Q.jsx)(b, {
                          render: (0, Q.jsx)(P, {
                            size: `icon-xs`,
                            variant: `ghost-muted`,
                            disabled: W || ae,
                            "aria-label": `${e.name} options`,
                          }),
                          children: (0, Q.jsx)(l, {}),
                        }),
                        (0, Q.jsxs)(ie, {
                          align: `end`,
                          children: [
                            (0, Q.jsx)(K, {
                              disabled: !a || i || u,
                              onClick: () => {
                                a && s({ browserDefaultProfileId: e.id });
                              },
                              children: `Set as default`,
                            }),
                            (0, Q.jsx)(K, {
                              disabled: !a || !H,
                              onClick: () => {
                                V.environmentIds.length > 0 ? k(e) : N(e.id, e.name);
                              },
                              children: `Clear cookies and cache`,
                            }),
                            r
                              ? null
                              : (0, Q.jsx)(K, {
                                  variant: `destructive`,
                                  disabled: !a || !H,
                                  onClick: () => {
                                    a && D(e);
                                  },
                                  children: `Remove profile and data`,
                                }),
                            H
                              ? null
                              : (0, Q.jsxs)(Q.Fragment, {
                                  children: [
                                    (0, Q.jsx)(ge, {}),
                                    (0, Q.jsx)(K, {
                                      disabled: !0,
                                      children: p
                                        ? `Connect to an environment to clear profile data`
                                        : `Checking environments…`,
                                    }),
                                  ],
                                }),
                          ],
                        }),
                      ],
                    }),
                  ],
                },
                e.id,
              );
            }),
          }),
          Ue,
          et,
          C
            ? (0, Q.jsx)(br, {
                source: C.source,
                destinationEnvironmentName: C.environmentName,
                targetProfiles: e.map(Fi),
                canCreateProfile: a && !G,
                onImport: (e) => me(C.source, C.environmentId, e),
                onRefreshSource: () => pe(C.source.id),
                onCheckFullDiskAccess: window.desktopBridge ? Pi : void 0,
                onOpenFullDiskAccessSettings: Mi,
                onClose: () => T(null),
              })
            : null,
        ],
      })),
      (t[13] = _),
      (t[14] = i),
      (t[15] = u),
      (t[16] = d),
      (t[17] = p),
      (t[18] = ae),
      (t[19] = C),
      (t[20] = m),
      (t[21] = O),
      (t[22] = E),
      (t[23] = j),
      (t[24] = I),
      (t[25] = W),
      (t[26] = H),
      (t[27] = V),
      (t[28] = a),
      (t[29] = y),
      (t[30] = s),
      (t[31] = o),
      (t[32] = r),
      (t[33] = se));
  } else se = t[33];
  return se;
}
async function Mi() {
  await Ne()?.shell.openSystemSettings(`full-disk-access`).catch(Ni);
}
function Ni() {
  Me.add({
    type: `error`,
    title: `Could not open System Settings`,
    description: `Open Privacy & Security → Full Disk Access manually.`,
  });
}
function Pi() {
  return window.desktopBridge.checkSystemPermission(`full-disk-access`);
}
function Fi(e) {
  return { id: e.id, name: e.name };
}
function Ii(e) {
  return e ?? [];
}
function Li(e) {
  return e.unavailable !== `notInstalled` && e.unavailable !== `unsupportedPlatform`;
}
function Ri(e) {
  return e.environmentId;
}
function zi(e) {
  return e.environmentId;
}
function Bi(e) {
  return e.name;
}
function Vi(e) {
  return e.kind !== `incognito`;
}
function Hi(e) {
  return e.environmentId;
}
function Ui(e) {
  return e.browserDefaultProfileId;
}
function Wi(e) {
  return e.browserProfiles;
}
function Gi() {
  let e = (0, Z.c)(8),
    t = !z,
    n = t ? `Only available in the desktop app.` : void 0,
    r;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, Q.jsx)(Ht, {
        id: `browser-agent-access`,
        title: `Agent access`,
        children: (0, Q.jsx)(Oi, {}),
      })),
      (e[0] = r))
    : (r = e[0]);
  let i, a;
  e[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, Q.jsxs)(Rt, {
        message: n,
        children: [
          (0, Q.jsx)(ji, { disabled: t }),
          (0, Q.jsx)(ui, { disabled: t }),
          (0, Q.jsx)(ki, { disabled: t }),
        ],
      })),
      (a = (0, Q.jsx)(mi, {})),
      (e[1] = i),
      (e[2] = a))
    : ((i = e[1]), (a = e[2]));
  let o;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = ht(`browser-default-viewport`)), (e[3] = o))
    : (o = e[3]);
  let s = o.id,
    c;
  e[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = ht(`browser-default-zoom`)), (e[4] = c))
    : (c = e[4]);
  let l;
  e[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = [s, c.id, ht(`browser-default-appearance`).id]), (e[5] = l))
    : (l = e[5]);
  let u;
  e[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, Q.jsxs)(Ht, {
        id: `browser`,
        title: `Browsing`,
        children: [
          i,
          a,
          (0, Q.jsx)(Jt, {
            targetIds: l,
            children: (0, Q.jsxs)(Rt, {
              message: n,
              children: [
                (0, Q.jsx)(Jr, { disabled: t }),
                (0, Q.jsx)(Zr, { disabled: t }),
                (0, Q.jsx)(ei, { disabled: t }),
              ],
            }),
          }),
        ],
      })),
      (e[6] = u))
    : (u = e[6]);
  let d;
  return (
    e[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((d = (0, Q.jsxs)(zt, {
          children: [
            r,
            u,
            (0, Q.jsx)(Ht, {
              id: `browser-recordings`,
              title: `Recordings`,
              children: (0, Q.jsxs)(Rt, {
                message: n,
                children: [(0, Q.jsx)(oi, { disabled: t }), (0, Q.jsx)(ri, { disabled: t })],
              }),
            }),
          ],
        })),
        (e[7] = d))
      : (d = e[7]),
    d
  );
}
function Ki() {
  let e = (0, Z.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Q.jsx)(zt, { children: (0, Q.jsx)(bi, {}) })), (e[0] = t))
      : (t = e[0]),
    t
  );
}
export { Ki as n, vi as r, Gi as t };
