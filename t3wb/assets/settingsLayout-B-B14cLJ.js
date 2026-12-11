import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { a as i, i as a } from "./search-CTfj9FjD.js";
import { n as o } from "./chevron-up-BAGflp-L.js";
import { n as s } from "./triangle-alert-DdVHj3Ls.js";
import { t as c } from "./folder-QVjkgyZD.js";
import { t as l } from "./layers-CMXDGMKE.js";
import {
  $r as u,
  Bu as d,
  Ei as f,
  Ih as p,
  Ll as m,
  Nu as h,
  Rh as g,
  T_ as _,
  Ui as v,
  Vg as y,
  Wg as b,
  Wi as x,
  Xr as S,
  Y_ as C,
  Yr as w,
  _O as T,
  _g as E,
  _h as D,
  _i as O,
  bh as k,
  gi as A,
  hg as j,
  kh as M,
  li as N,
  nx as P,
  sx as F,
  t as I,
  vi as L,
  xE as R,
  xi as z,
  yi as B,
} from "./utils-1Y4QGQo8.js";
import {
  Bt as V,
  Gt as ee,
  Ht as te,
  Kt as H,
  Mt as ne,
  Qt as re,
  Ut as U,
  Vt as ie,
  Wt as W,
  Xt as ae,
  Yt as oe,
  Zt as se,
  qt as G,
  zt as K,
} from "./themePalette-9POlM2pJ.js";
import { i as ce, o as q, t as le } from "./popover-4uUk3PUf.js";
import {
  a as ue,
  c as J,
  i as de,
  n as fe,
  s as pe,
  t as me,
  u as he,
} from "./combobox-D3vz2731.js";
import { k as ge, w as _e } from "./entities-rSoMGcP1.js";
import { i as Y } from "./toast-C60W5nmw.js";
import { c as ve, o as ye, r as be } from "./session-Ccn5ptHQ.js";
import { t as xe } from "./use-atom-command-BASHMMfv.js";
import { n as Se } from "./useNavigate-2eWU8JWM.js";
import {
  D as Ce,
  I as X,
  L as we,
  R as Te,
  S as Ee,
  p as Z,
  s as De,
  t as Oe,
  y as ke,
} from "./useSettings-DgNTOQW4.js";
import { t as Ae } from "./pullRequestDetail.logic-BDV4aaOb.js";
import { i as je } from "./sidebarProjectGrouping-BTw19hIz.js";
import { n as Me, r as Ne, t as Pe } from "./collapsible-DMhcHQTH.js";
import { i as Fe, o as Ie } from "./projectFilesQueryState-DpmZKvbB.js";
import { t as Le } from "./t3ProjectFile-blok1mJm.js";
import { n as Re } from "./EnvironmentMachineIcon-DRzFR4ls.js";
import {
  A as ze,
  _ as Be,
  a as Ve,
  c as He,
  d as Ue,
  f as We,
  h as Ge,
  i as Ke,
  l as qe,
  m as Je,
  o as Ye,
  p as Xe,
  r as Ze,
  s as Qe,
  t as $e,
  u as et,
} from "./settingsScope-BNIcqqSl.js";
import { Da as tt, Oa as nt, Zi as rt } from "./workbench-B-DMPZT0.js";
import { t as it } from "./WorkspacePageContainer-DDZLMKN6.js";
var Q = n(),
  $ = e(r(), 1);
function at(e) {
  let t = (0, Q.c)(12),
    n,
    r,
    i,
    a;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]))
    : (({ variant: i, divided: a, className: n, ...r } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a));
  let o = i === void 0 ? `grouped` : i,
    s = a === void 0 || a,
    c = o === `grouped` ? `rounded-xl border border-border/60 bg-card/40 shadow-xs/5` : `space-y-1`,
    l =
      o === `grouped` &&
      s &&
      `*:not-first:border-t *:not-first:border-border/50 [&>[data-slot=settings-row]]:rounded-none`,
    u;
  t[5] !== n || t[6] !== c || t[7] !== l
    ? ((u = I(`relative overflow-visible text-foreground`, c, l, n)),
      (t[5] = n),
      (t[6] = c),
      (t[7] = l),
      (t[8] = u))
    : (u = t[8]);
  let d;
  return (
    t[9] !== r || t[10] !== u
      ? ((d = (0, $.jsx)(`div`, { "data-slot": `settings-group`, ...r, className: u })),
        (t[9] = r),
        (t[10] = u),
        (t[11] = d))
      : (d = t[11]),
    d
  );
}
var ot = e(t(), 1);
function st() {
  let e = (0, Q.c)(6),
    t = _e(),
    n = Z(dt),
    r = Z(ut),
    i = Te(),
    { environments: a } = X(),
    o;
  if (e[0] !== a || e[1] !== i || e[2] !== t || e[3] !== n || e[4] !== r) {
    let s = new Map(a.map(lt));
    ((o = je({
      projects: t,
      settings: { sidebarProjectGroupingMode: n, sidebarProjectGroupingOverrides: r },
      primaryEnvironmentId: i,
      resolveEnvironmentLabel: (e) => s.get(e) ?? null,
    }).sort(ct)),
      (e[0] = a),
      (e[1] = i),
      (e[2] = t),
      (e[3] = n),
      (e[4] = r),
      (e[5] = o));
  } else o = e[5];
  return o;
}
function ct(e, t) {
  return e.displayName.localeCompare(t.displayName);
}
function lt(e) {
  return [e.environmentId, e.label];
}
function ut(e) {
  return e.sidebarProjectGroupingOverrides;
}
function dt(e) {
  return e.sidebarProjectGroupingMode;
}
var ft = D((e) => {
  let t = JSON.parse(e);
  return k((e) => {
    let n = new Map();
    for (let [r, i, a] of t) {
      let t = e(Fe(r, i, E));
      if (t.waiting) continue;
      let o = e(Ie(r, i, `t3.json`))?.data ?? g(t, () => null);
      n.set(a, o === null || o.exists === !1 || o.truncated ? null : Le(o.contents));
    }
    return n;
  }).pipe(M(`web-settings-member-project-files:${e}`));
});
function pt(e) {
  let t = (0, Q.c)(5),
    n;
  t[0] !== e.kind || t[1] !== e.members
    ? ((n = e.kind === `project` || e.kind === `checkout` ? e.members : []),
      (t[0] = e.kind),
      (t[1] = e.members),
      (t[2] = n))
    : (n = t[2]);
  let r = n,
    i;
  return (
    t[3] === r ? (i = t[4]) : ((i = ft(JSON.stringify(r.map(mt)))), (t[3] = r), (t[4] = i)), d(i)
  );
}
function mt(e) {
  return [e.environmentId, e.workspaceRoot, e.physicalProjectKey];
}
function ht(e, t) {
  let n = (0, Q.c)(25),
    r = st(),
    { environments: i } = X(),
    a = Te(),
    o;
  n[0] !== i || n[1] !== r || n[2] !== a || n[3] !== e || n[4] !== t
    ? ((o = t ? qe(e, $e(e, r, i), i, a) : e),
      (n[0] = i),
      (n[1] = r),
      (n[2] = a),
      (n[3] = e),
      (n[4] = t),
      (n[5] = o))
    : (o = n[5]);
  let s = o,
    c;
  n[6] !== i || n[7] !== r || n[8] !== s
    ? ((c = $e(s, r, i)), (n[6] = i), (n[7] = r), (n[8] = s), (n[9] = c))
    : (c = n[9]);
  let l = c,
    u = pt(l),
    f = d(U),
    p,
    m,
    h;
  n[10] !== i || n[11] !== f || n[12] !== a || n[13] !== u || n[14] !== l
    ? ((p = se(l, i, a)),
      (h = G(l, K(p.connectedEnvironments, f), u)),
      (m = h.find((e) => e.environmentId === p.environment?.environmentId) ?? h[0] ?? null),
      (n[10] = i),
      (n[11] = f),
      (n[12] = a),
      (n[13] = u),
      (n[14] = l),
      (n[15] = p),
      (n[16] = m),
      (n[17] = h))
    : ((p = n[15]), (m = n[16]), (h = n[17]));
  let g = m,
    _;
  return (
    n[18] !== r || n[19] !== l || n[20] !== s || n[21] !== p || n[22] !== g || n[23] !== h
      ? ((_ = { scope: l, groups: r, search: s, ...p, targets: h, target: g }),
        (n[18] = r),
        (n[19] = l),
        (n[20] = s),
        (n[21] = p),
        (n[22] = g),
        (n[23] = h),
        (n[24] = _))
      : (_ = n[24]),
    _
  );
}
var gt = (0, ot.createContext)(null);
function _t(e) {
  let t = (0, Q.c)(8),
    { search: n, onChange: r, children: i, singleEnvironment: a, deviceOnly: o } = e,
    s = a !== void 0 && a,
    c = o !== void 0 && o,
    l = ht(n, s),
    u;
  t[0] !== c || t[1] !== r || t[2] !== l || t[3] !== s
    ? ((u = { ...l, singleEnvironment: s, deviceOnly: c, selectScope: r }),
      (t[0] = c),
      (t[1] = r),
      (t[2] = l),
      (t[3] = s),
      (t[4] = u))
    : (u = t[4]);
  let d = u,
    f;
  return (
    t[5] !== i || t[6] !== d
      ? ((f = (0, $.jsx)(gt, { value: d, children: i })), (t[5] = i), (t[6] = d), (t[7] = f))
      : (f = t[7]),
    f
  );
}
function vt() {
  return (0, ot.useContext)(gt);
}
function yt() {
  let e = vt();
  if (e === null) throw Error(`Settings scope must be read inside SettingsScopeProvider.`);
  return e;
}
var bt = new Set([
  `/settings/general`,
  `/settings/appearance`,
  `/settings/chat`,
  `/settings/diffs`,
  `/settings/snap-shot`,
  `/settings/connections`,
  `/settings/access`,
  `/settings/about`,
]);
function xt() {
  let e = (0, Q.c)(23),
    t = vt(),
    n;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = { select: St }), (e[0] = n))
    : (n = e[0]);
  let r = tt(n),
    { environments: i } = X();
  if (t === null || bt.has(r)) return null;
  let a;
  e[1] !== i ||
  e[2] !== t.groups ||
  e[3] !== t.search ||
  e[4] !== t.selectScope ||
  e[5] !== t.singleEnvironment
    ? ((a = {
        value: t.search,
        singleEnvironment: t.singleEnvironment,
        groups: t.groups,
        environments: i,
        onChange: t.selectScope,
      }),
      (e[1] = i),
      (e[2] = t.groups),
      (e[3] = t.search),
      (e[4] = t.selectScope),
      (e[5] = t.singleEnvironment),
      (e[6] = a))
    : (a = e[6]);
  let o = a,
    s;
  e[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, $.jsx)(`span`, { className: `shrink-0`, children: `Applying settings for` })),
      (e[7] = s))
    : (s = e[7]);
  let c;
  e[8] === o
    ? (c = e[9])
    : ((c = (0, $.jsxs)(`span`, {
        className: `flex min-w-0 items-center gap-1.5`,
        children: [s, (0, $.jsx)(jt, { ...o })],
      })),
      (e[8] = o),
      (e[9] = c));
  let l = t.search.machine || t.scope.kind === `checkout` ? `on` : `across`,
    u;
  e[10] === l
    ? (u = e[11])
    : ((u = (0, $.jsx)(`span`, { className: `shrink-0`, children: l })), (e[10] = l), (e[11] = u));
  let d;
  e[12] === o ? (d = e[13]) : ((d = (0, $.jsx)(Dt, { ...o })), (e[12] = o), (e[13] = d));
  let f;
  e[14] !== u || e[15] !== d
    ? ((f = (0, $.jsxs)(`span`, {
        className: `flex min-w-0 items-center gap-1.5`,
        children: [u, d],
      })),
      (e[14] = u),
      (e[15] = d),
      (e[16] = f))
    : (f = e[16]);
  let p;
  e[17] === o ? (p = e[18]) : ((p = (0, $.jsx)(kt, { ...o })), (e[17] = o), (e[18] = p));
  let m;
  return (
    e[19] !== c || e[20] !== f || e[21] !== p
      ? ((m = (0, $.jsxs)(`p`, {
          className: `flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1 px-3 text-sm text-muted-foreground sm:px-4`,
          children: [c, f, p],
        })),
        (e[19] = c),
        (e[20] = f),
        (e[21] = p),
        (e[22] = m))
      : (m = e[22]),
    m
  );
}
function St(e) {
  return e.pathname;
}
function Ct(e) {
  let t = (0, Q.c)(13),
    { option: n } = e,
    r;
  t[0] === n.label
    ? (r = t[1])
    : ((r = (0, $.jsx)(`span`, { className: `block truncate`, children: n.label })),
      (t[0] = n.label),
      (t[1] = r));
  let i;
  t[2] === n.secondary
    ? (i = t[3])
    : ((i = n.secondary
        ? (0, $.jsx)(`span`, {
            className: `block truncate text-xs text-muted-foreground`,
            children: n.secondary,
          })
        : null),
      (t[2] = n.secondary),
      (t[3] = i));
  let a;
  t[4] !== r || t[5] !== i
    ? ((a = (0, $.jsxs)(`span`, { className: `min-w-0 flex-1`, children: [r, i] })),
      (t[4] = r),
      (t[5] = i),
      (t[6] = a))
    : (a = t[6]);
  let o;
  t[7] === n.offline
    ? (o = t[8])
    : ((o = n.offline
        ? (0, $.jsx)(`span`, {
            className: `shrink-0 text-xs text-muted-foreground`,
            children: `Offline`,
          })
        : null),
      (t[7] = n.offline),
      (t[8] = o));
  let s;
  return (
    t[9] !== n.icon || t[10] !== a || t[11] !== o
      ? ((s = (0, $.jsxs)($.Fragment, { children: [n.icon, a, o] })),
        (t[9] = n.icon),
        (t[10] = a),
        (t[11] = o),
        (t[12] = s))
      : (s = t[12]),
    s
  );
}
function wt(e) {
  let t = (0, Q.c)(52),
    {
      ariaLabel: n,
      icon: r,
      label: a,
      value: s,
      options: c,
      allOption: l,
      searchLabel: u,
      onChange: d,
    } = e,
    [p, m] = (0, ot.useState)(``),
    h = c.length > 6 ? he : f,
    g = `${n}: ${a}`,
    _;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, $.jsx)(v, { variant: `outline`, size: `sm` })), (t[0] = _))
    : (_ = t[0]);
  let y;
  t[1] === a
    ? (y = t[2])
    : ((y = (0, $.jsx)(`span`, { className: `min-w-0 truncate`, children: a })),
      (t[1] = a),
      (t[2] = y));
  let b;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, $.jsx)(o, {
        "aria-hidden": !0,
        strokeWidth: 1.75,
        className: `-me-0.5 size-3.5 shrink-0 text-muted-foreground opacity-70`,
      })),
      (t[3] = b))
    : (b = t[3]);
  let x;
  t[4] !== h || t[5] !== r || t[6] !== g || t[7] !== y
    ? ((x = (0, $.jsxs)(h, {
        "aria-label": g,
        render: _,
        className: `min-w-0 max-w-72`,
        children: [r, y, b],
      })),
      (t[4] = h),
      (t[5] = r),
      (t[6] = g),
      (t[7] = y),
      (t[8] = x))
    : (x = t[8]);
  let S = x,
    C;
  t[9] !== l || t[10] !== c
    ? ((C = l ? [l, ...c] : c), (t[9] = l), (t[10] = c), (t[11] = C))
    : (C = t[11]);
  let w = C;
  if (c.length > 6) {
    let e;
    if (t[12] !== w || t[13] !== p) {
      let n = p.trim().toLowerCase();
      ((e = w.filter((e) =>
        `${e.label} ${e.secondary ?? ``} ${e.value}`.toLowerCase().includes(n),
      )),
        (t[12] = w),
        (t[13] = p),
        (t[14] = e));
    } else e = t[14];
    let n = e,
      r;
    t[15] !== w || t[16] !== s
      ? ((r = w.find((e) => e.value === s) ?? null), (t[15] = w), (t[16] = s), (t[17] = r))
      : (r = t[17]);
    let a;
    t[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (e) => {
          e || m(``);
        }),
        (t[18] = a))
      : (a = t[18]);
    let o;
    t[19] === d
      ? (o = t[20])
      : ((o = (e) => {
          e && d(e.value);
        }),
        (t[19] = d),
        (t[20] = o));
    let c;
    t[21] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((c = (e) => m(e.target.value)), (t[21] = c))
      : (c = t[21]);
    let l;
    t[22] !== p || t[23] !== u
      ? ((l = (0, $.jsx)(J, { "aria-label": u, placeholder: u, value: p, onChange: c })),
        (t[22] = p),
        (t[23] = u),
        (t[24] = l))
      : (l = t[24]);
    let f;
    t[25] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((f = (0, $.jsx)(fe, { children: `No matches found.` })), (t[25] = f))
      : (f = t[25]);
    let h;
    t[26] === s
      ? (h = t[27])
      : ((h = (0, $.jsx)(ue, {
          children: (e) =>
            (0, $.jsxs)(
              de,
              {
                value: e,
                children: [
                  (0, $.jsx)(Ct, { option: e }),
                  e.value === s
                    ? (0, $.jsx)(i, { "aria-hidden": !0, className: `size-3.5 shrink-0` })
                    : null,
                ],
              },
              e.value,
            ),
        })),
        (t[26] = s),
        (t[27] = h));
    let g;
    t[28] !== l || t[29] !== h
      ? ((g = (0, $.jsxs)(pe, { align: `start`, className: `w-80`, children: [l, f, h] })),
        (t[28] = l),
        (t[29] = h),
        (t[30] = g))
      : (g = t[30]);
    let _;
    return (
      t[31] !== w || t[32] !== n || t[33] !== o || t[34] !== g || t[35] !== r || t[36] !== S
        ? ((_ = (0, $.jsxs)(me, {
            items: w,
            filteredItems: n,
            filter: null,
            autoHighlight: !0,
            itemToStringLabel: Et,
            isItemEqualToValue: Tt,
            value: r,
            onOpenChange: a,
            onValueChange: o,
            children: [S, g],
          })),
          (t[31] = w),
          (t[32] = n),
          (t[33] = o),
          (t[34] = g),
          (t[35] = r),
          (t[36] = S),
          (t[37] = _))
        : (_ = t[37]),
      _
    );
  }
  let T;
  t[38] === d
    ? (T = t[39])
    : ((T = (e) => {
        typeof e == `string` && d(e);
      }),
      (t[38] = d),
      (t[39] = T));
  let E;
  if (t[40] !== l || t[41] !== w) {
    let e;
    (t[43] === l
      ? (e = t[44])
      : ((e = (e, t) =>
          (0, $.jsxs)(
            ot.Fragment,
            {
              children: [
                (0, $.jsx)(L, {
                  value: e.value,
                  closeOnClick: !0,
                  children: (0, $.jsxs)(`span`, {
                    className: `flex min-w-0 items-center gap-2`,
                    children: [(0, $.jsx)(Ct, { option: e }), (0, $.jsx)(B, {})],
                  }),
                }),
                t === 0 && l ? (0, $.jsx)(z, {}) : null,
              ],
            },
            e.value,
          )),
        (t[43] = l),
        (t[44] = e)),
      (E = w.map(e)),
      (t[40] = l),
      (t[41] = w),
      (t[42] = E));
  } else E = t[42];
  let D;
  t[45] !== T || t[46] !== E || t[47] !== s
    ? ((D = (0, $.jsx)(A, {
        align: `start`,
        children: (0, $.jsx)(`div`, {
          className: `w-72 max-w-full`,
          children: (0, $.jsx)(O, { value: s, onValueChange: T, children: E }),
        }),
      })),
      (t[45] = T),
      (t[46] = E),
      (t[47] = s),
      (t[48] = D))
    : (D = t[48]);
  let k;
  return (
    t[49] !== D || t[50] !== S
      ? ((k = (0, $.jsxs)(N, { children: [S, D] })), (t[49] = D), (t[50] = S), (t[51] = k))
      : (k = t[51]),
    k
  );
}
function Tt(e, t) {
  return e.value === t.value;
}
function Et(e) {
  return e.label;
}
function Dt(e) {
  let t = (0, Q.c)(41),
    { value: n, groups: r, environments: i, onChange: a, singleEnvironment: o } = e,
    s;
  if (t[0] !== i || t[1] !== r || t[2] !== n) {
    let e = $e(n, r, i);
    ((s = Ze(n, e.kind === `checkout` ? e.environmentId : null)),
      (t[0] = i),
      (t[1] = r),
      (t[2] = n),
      (t[3] = s));
  } else s = t[3];
  let c = s,
    u,
    d,
    f,
    p,
    m;
  if (t[4] !== c || t[5] !== i || t[6] !== r || t[7] !== o || t[8] !== n) {
    let e;
    t[14] === c ? (e = t[15]) : ((e = (e) => e.environmentId === c), (t[14] = c), (t[15] = e));
    let a = i.find(e),
      s;
    if (t[16] !== i || t[17] !== r || t[18] !== n) {
      let e;
      t[20] === n
        ? (e = t[21])
        : ((e = (e) => e.projectKey === n.project), (t[20] = n), (t[21] = e));
      let a = r.find(e),
        o = a ? new Set(a.memberProjects.map(Ot)) : null;
      ((s = o ? i.filter((e) => o.has(e.environmentId)) : i),
        (t[16] = i),
        (t[17] = r),
        (t[18] = n),
        (t[19] = s));
    } else s = t[19];
    ((d = s),
      (u = wt),
      (f = `Environment scope`),
      (p = a
        ? (0, $.jsx)(Re, {
            "aria-hidden": !0,
            kind: y(a.serverConfig),
            className: `size-3.5 shrink-0`,
          })
        : null),
      (m = a
        ? Xe(a, i)
        : c === `all`
          ? o
            ? `No environments`
            : `All environments`
          : `Unavailable environment`),
      (t[4] = c),
      (t[5] = i),
      (t[6] = r),
      (t[7] = o),
      (t[8] = n),
      (t[9] = u),
      (t[10] = d),
      (t[11] = f),
      (t[12] = p),
      (t[13] = m));
  } else ((u = t[9]), (d = t[10]), (f = t[11]), (p = t[12]), (m = t[13]));
  let h;
  t[22] !== a || t[23] !== n
    ? ((h = (e) => a(Qe(n, e))), (t[22] = a), (t[23] = n), (t[24] = h))
    : (h = t[24]);
  let g;
  t[25] === o
    ? (g = t[26])
    : ((g = o
        ? null
        : {
            value: `all`,
            label: `All environments`,
            icon: (0, $.jsx)(l, { "aria-hidden": !0, className: `size-3.5 shrink-0` }),
          }),
      (t[25] = o),
      (t[26] = g));
  let _;
  if (t[27] !== i || t[28] !== d) {
    let e;
    (t[30] === i
      ? (e = t[31])
      : ((e = (e) => {
          let { primary: t, secondary: n } = Je(e, i);
          return {
            value: e.environmentId,
            label: t,
            secondary: i.length <= 1 ? `` : n || We(e),
            icon: (0, $.jsx)(Re, {
              "aria-hidden": !0,
              kind: y(e.serverConfig),
              className: `size-3.5 shrink-0`,
            }),
            offline: e.connection.phase !== `connected`,
          };
        }),
        (t[30] = i),
        (t[31] = e)),
      (_ = d.map(e)),
      (t[27] = i),
      (t[28] = d),
      (t[29] = _));
  } else _ = t[29];
  let v;
  return (
    t[32] !== u ||
    t[33] !== c ||
    t[34] !== f ||
    t[35] !== p ||
    t[36] !== m ||
    t[37] !== h ||
    t[38] !== g ||
    t[39] !== _
      ? ((v = (0, $.jsx)(u, {
          ariaLabel: f,
          icon: p,
          label: m,
          value: c,
          onChange: h,
          searchLabel: `Search environments`,
          allOption: g,
          options: _,
        })),
        (t[32] = u),
        (t[33] = c),
        (t[34] = f),
        (t[35] = p),
        (t[36] = m),
        (t[37] = h),
        (t[38] = g),
        (t[39] = _),
        (t[40] = v))
      : (v = t[40]),
    v
  );
}
function Ot(e) {
  return e.environmentId;
}
function kt(e) {
  let t = (0, Q.c)(36),
    { value: n, groups: r, onChange: i } = e,
    a,
    o,
    s,
    l,
    u,
    d,
    f,
    p,
    m,
    h,
    g,
    _;
  if (t[0] !== r || t[1] !== i || t[2] !== n) {
    l = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e;
      t[15] === n
        ? (e = t[16])
        : ((e = (e) => e.projectKey === n.project), (t[15] = n), (t[16] = e));
      let v = r.find(e),
        y = v ? et(v, n) : [];
      if (y.length === 0) {
        l = null;
        break bb0;
      }
      let b;
      t[17] === n.checkout
        ? (b = t[18])
        : ((b = (e) => e.physicalProjectKey === n.checkout), (t[17] = n.checkout), (t[18] = b));
      let x = y.find(b);
      ((_ = `flex min-w-0 items-center gap-1.5`),
        t[19] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((s = (0, $.jsx)(`span`, { className: `shrink-0`, children: `in` })), (t[19] = s))
          : (s = t[19]),
        (a = wt),
        (o = `Checkout scope`),
        t[20] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((u = (0, $.jsx)(c, { "aria-hidden": !0, className: `size-3.5 shrink-0` })),
            (t[20] = u))
          : (u = t[20]),
        (d = x ? Ue(x, y) : n.checkout ? `Unavailable checkout` : `All checkouts`),
        (f = n.checkout ?? `all`),
        (p = (e) => i(Ye(n, y.find((t) => t.physicalProjectKey === e) ?? null))),
        (m = `Search checkouts`),
        t[21] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((h = { value: `all`, label: `All checkouts` }), (t[21] = h))
          : (h = t[21]),
        (g = y.map(At)));
    }
    ((t[0] = r),
      (t[1] = i),
      (t[2] = n),
      (t[3] = a),
      (t[4] = o),
      (t[5] = s),
      (t[6] = l),
      (t[7] = u),
      (t[8] = d),
      (t[9] = f),
      (t[10] = p),
      (t[11] = m),
      (t[12] = h),
      (t[13] = g),
      (t[14] = _));
  } else
    ((a = t[3]),
      (o = t[4]),
      (s = t[5]),
      (l = t[6]),
      (u = t[7]),
      (d = t[8]),
      (f = t[9]),
      (p = t[10]),
      (m = t[11]),
      (h = t[12]),
      (g = t[13]),
      (_ = t[14]));
  if (l !== Symbol.for(`react.early_return_sentinel`)) return l;
  let v;
  t[22] !== a ||
  t[23] !== o ||
  t[24] !== u ||
  t[25] !== d ||
  t[26] !== f ||
  t[27] !== p ||
  t[28] !== m ||
  t[29] !== h ||
  t[30] !== g
    ? ((v = (0, $.jsx)(a, {
        ariaLabel: o,
        icon: u,
        label: d,
        value: f,
        onChange: p,
        searchLabel: m,
        allOption: h,
        options: g,
      })),
      (t[22] = a),
      (t[23] = o),
      (t[24] = u),
      (t[25] = d),
      (t[26] = f),
      (t[27] = p),
      (t[28] = m),
      (t[29] = h),
      (t[30] = g),
      (t[31] = v))
    : (v = t[31]);
  let y;
  return (
    t[32] !== s || t[33] !== v || t[34] !== _
      ? ((y = (0, $.jsxs)(`span`, { className: _, children: [s, v] })),
        (t[32] = s),
        (t[33] = v),
        (t[34] = _),
        (t[35] = y))
      : (y = t[35]),
    y
  );
}
function At(e) {
  return { value: e.physicalProjectKey, label: m(e.workspaceRoot), secondary: e.workspaceRoot };
}
function jt(e) {
  let t = (0, Q.c)(21),
    { value: n, groups: r, environments: i, onChange: a } = e,
    o;
  if (t[0] !== r || t[1] !== n) {
    let e;
    (t[3] === n ? (e = t[4]) : ((e = (e) => e.projectKey === n.project), (t[3] = n), (t[4] = e)),
      (o = r.find(e)),
      (t[0] = r),
      (t[1] = n),
      (t[2] = o));
  } else o = t[2];
  let s = o,
    c;
  if (t[5] !== i || t[6] !== r || t[7] !== a || t[8] !== s || t[9] !== n) {
    let e;
    t[11] === i
      ? (e = t[12])
      : ((e = (e) => ({ group: e, machines: Ge(e, i, !0).join(`, `) })), (t[11] = i), (t[12] = e));
    let o = Ve(r, n).map(e),
      l;
    t[13] === s
      ? (l = t[14])
      : ((l = s ? (0, $.jsx)(rt, { project: s, className: `size-3.5 shrink-0` }) : null),
        (t[13] = s),
        (t[14] = l));
    let u;
    t[15] === n ? (u = t[16]) : ((u = Ke(n)), (t[15] = n), (t[16] = u));
    let d;
    t[17] !== a || t[18] !== n
      ? ((d = (e) => a(He(n, e))), (t[17] = a), (t[18] = n), (t[19] = d))
      : (d = t[19]);
    let f;
    (t[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((f = { value: `all`, label: `All projects` }), (t[20] = f))
      : (f = t[20]),
      (c = (0, $.jsx)(wt, {
        ariaLabel: `Project scope`,
        icon: l,
        label: s?.displayName ?? (n.project ? `Unavailable project` : `All projects`),
        value: u,
        onChange: d,
        searchLabel: `Search projects`,
        allOption: f,
        options: o.map((e) => {
          let { group: t, machines: n } = e,
            r = o.filter(
              (e) => e.group.projectKey !== t.projectKey && e.group.displayName === t.displayName,
            ),
            a =
              r.length === 0
                ? i.length > 1
                  ? t.workspaceRoot
                  : ``
                : r.some((e) => e.machines === n)
                  ? `${n} · ${t.workspaceRoot}`
                  : n;
          return {
            value: t.projectKey,
            label: t.displayName,
            secondary: t.archived ? [`Archived`, a].filter(Boolean).join(` · `) : a,
            icon: (0, $.jsx)(rt, { project: t, className: `size-3.5 shrink-0` }),
          };
        }),
      })),
      (t[5] = i),
      (t[6] = r),
      (t[7] = a),
      (t[8] = s),
      (t[9] = n),
      (t[10] = c));
  } else c = t[10];
  return c;
}
var Mt = (e) => Ce(e)?.serverConfig?.settings ?? null,
  Nt = V(Mt);
function Pt(e) {
  let { target: t } = yt();
  return ke(t?.settings ?? _, e);
}
function Ft(e) {
  let t = (0, Q.c)(3),
    { targets: n } = yt(),
    r;
  return (
    t[0] !== e || t[1] !== n ? ((r = oe(n, e)), (t[0] = e), (t[1] = n), (t[2] = r)) : (r = t[2]), r
  );
}
function It(e) {
  let t = (0, Q.c)(3),
    { targets: n } = yt(),
    r;
  return (
    t[0] !== e || t[1] !== n ? ((r = ae(n, e)), (t[0] = e), (t[1] = n), (t[2] = r)) : (r = t[2]), r
  );
}
function Lt() {
  let e = (0, Q.c)(3),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = { reportFailure: !1 }), (e[0] = t))
    : (t = e[0]);
  let n = xe(ne.updateSettings, t),
    r;
  return (
    e[1] === n
      ? (r = e[2])
      : ((r = (e, t, r) => {
          let i = t(e);
          if (i.unavailableReason) {
            (Y.add({
              type: `warning`,
              title: `Setting not saved`,
              description: i.unavailableReason,
            }),
              r?.());
            return;
          }
          let a = {},
            o = (e, t) => h.update(U, (n) => re(n, { save: a, environmentId: e }, Bt, t));
          (h.update(U, (e) => [
            ...e,
            ...i.serverWrites.map((e) => {
              let { environmentId: t, patch: n } = e;
              return { save: a, environmentId: t, patch: n };
            }),
          ]),
            Nt(
              e,
              t,
              async (e) => {
                let t = C(e.input.patch).find((t) => !be(e.environmentId, t)),
                  r = t
                    ? p(
                        R(
                          new F({
                            requiredScope: t,
                            message: `This connection lacks permission to change these settings.`,
                          }),
                        ),
                      )
                    : await n(e).catch((t) => {
                        throw (o(e.environmentId), t);
                      });
                return (o(e.environmentId, r._tag === `Success` ? r.value : void 0), r);
              },
              De,
            ).then((e) => {
              let { failedEnvironments: t, savedEnvironments: n, savedEnvironmentCount: i } = e;
              t.length !== 0 &&
                (r?.(),
                Y.add({
                  type: `error`,
                  title: i > 0 ? `Setting saved on some environments` : `Setting not saved`,
                  description: [
                    ...t.map(zt),
                    ...(i > 0 ? [`Saved on ${n.map(Rt).join(`, `)}.`] : []),
                  ].join(`
`),
                }));
            }));
        }),
        (e[1] = n),
        (e[2] = r)),
    r
  );
}
function Rt(e) {
  let { label: t } = e;
  return t;
}
function zt(e) {
  let { label: t, message: n } = e;
  return `Could not save on ${t}: ${n}`;
}
function Bt(e) {
  return Mt(e) ?? void 0;
}
function Vt() {
  let e = (0, Q.c)(5),
    { scope: t, environments: n, deviceOnly: r } = yt(),
    i = Lt(),
    a;
  return (
    e[0] !== r || e[1] !== n || e[2] !== i || e[3] !== t
      ? ((a = (e, a) => i(n, (n) => H(t, n, e, { deviceOnly: r }), a?.onFailed)),
        (e[0] = r),
        (e[1] = n),
        (e[2] = i),
        (e[3] = t),
        (e[4] = a))
      : (a = e[4]),
    a
  );
}
function Ht() {
  let e = (0, Q.c)(3),
    t = vt(),
    n = Lt(),
    r;
  return (
    e[0] !== t || e[1] !== n
      ? ((r = (e) => {
          t !== null && n(t.environments, (n) => ee(t.scope, n, e));
        }),
        (e[0] = t),
        (e[1] = n),
        (e[2] = r))
      : (r = e[2]),
    r
  );
}
function Ut() {
  let e = (0, Q.c)(3),
    t = vt(),
    n = Lt(),
    r;
  return (
    e[0] !== t || e[1] !== n
      ? ((r = (e, r) => {
          t !== null && n(t.environments, (t) => W(t, e, r));
        }),
        (e[0] = t),
        (e[1] = n),
        (e[2] = r))
      : (r = e[2]),
    r
  );
}
function Wt() {
  let e = (0, Q.c)(3),
    { connectedEnvironments: t } = yt(),
    n = ve(t, P),
    r;
  return (
    e[0] !== t || e[1] !== n
      ? ((r = t.length > 0 && t.every((e) => n.has(e.environmentId))),
        (e[0] = t),
        (e[1] = n),
        (e[2] = r))
      : (r = e[2]),
    r
  );
}
var Gt = {
    repo_conventions: `Repository conventions`,
    conventional_commits: `Conventional Commits`,
    custom: `Custom instructions`,
  },
  Kt = {
    balanced: `Balanced`,
    performance: `Performance`,
    "battery-saver": `Battery saver`,
    custom: `Advanced`,
  };
function qt(e, t) {
  if (t == null)
    return e === `pullRequestMergeMethod`
      ? `Last selected`
      : e === `sidebarAutoSettleAfterDays`
        ? `Never`
        : e === `defaultModelSelection`
          ? `Automatic`
          : e === `sourceControlWriterModelSelection`
            ? `Text generation model`
            : e === `reviewGuideModelSelection`
              ? `Source control writer model`
              : e === `defaultThreadEnvMode` || e === `worktreeSubmodules`
                ? `Inherit`
                : `Not set`;
  if (typeof t == `boolean`) return t ? `On` : `Off`;
  if (typeof t == `number`)
    return e === `sidebarAutoSettleAfterDays` ? `${t} ${t === 1 ? `day` : `days`}` : String(t);
  if (typeof t == `string`)
    return e === `defaultThreadEnvMode` && (t === `local` || t === `worktree`)
      ? ze(t)
      : e === `worktreeSubmodules` && t in Be
        ? Be[t]
        : e === `pullRequestMergeMethod` && t in Ae
          ? Ae[t]
          : t === ``
            ? `Empty`
            : t;
  if (Array.isArray(t)) return `${t.length} ${t.length === 1 ? `item` : `items`}`;
  if (typeof t == `object`) {
    if (e === `backgroundActivity` && `profile` in t && typeof t.profile == `string`)
      return Kt[t.profile] ?? t.profile;
    if (`model` in t && typeof t.model == `string`) return t.model;
    if (`mode` in t && typeof t.mode == `string`)
      return e === `worktreeCleanup`
        ? t.mode === `off`
          ? `Off`
          : `Custom`
        : e === `sourceControlWritingStyle`
          ? (Gt[t.mode] ?? t.mode)
          : t.mode;
  }
  return `Custom`;
}
function Jt(e, t, n) {
  let r = t[n],
    i = ie(n) ? e.sources[n] : `environment`,
    a = !T(r, _[n]),
    o = Yt(n),
    s = [];
  (e.projectId !== null &&
    ie(n) &&
    s.push({
      key: `project`,
      label: `Project`,
      value: i === `project` ? qt(n, e.settings[n]) : `Inherits`,
      effective: i === `project`,
      set: i === `project`,
    }),
    s.push({
      key: `environment`,
      label: e.label,
      value: a ? qt(n, r) : `Inherits`,
      effective: i === `environment` && a,
      set: a,
    }),
    o &&
      e.projectId !== null &&
      s.push({
        key: `t3.json`,
        label: `t3.json`,
        value: i === `t3.json` ? qt(n, e.settings[n]) : `Inherits`,
        effective: i === `t3.json`,
        set: i === `t3.json`,
      }));
  let c = o ? j[n].builtIn : _[n];
  return (
    s.push({
      key: `built-in`,
      label: `Default`,
      value: qt(n, c),
      effective: i === `environment` && !a,
      set: !0,
    }),
    s
  );
}
function Yt(e) {
  return Object.hasOwn(j, e);
}
function Xt(e) {
  let t = (0, Q.c)(52),
    {
      state: n,
      summary: r,
      targets: i,
      environments: o,
      keys: s,
      overridingProjects: c,
      onClearOverrides: d,
    } = e,
    f;
  t[0] === c ? (f = t[1]) : ((f = c === void 0 ? [] : c), (t[0] = c), (t[1] = f));
  let p = f,
    m = vt(),
    h = s[0];
  if (!h || i.length === 0) return null;
  let g;
  t[2] === i ? (g = t[3]) : ((g = new Set(i.map(tn))), (t[2] = i), (t[3] = g));
  let _ = g.size > 1,
    b =
      p.length > 0 ? `${r} · ${p.length} project ${p.length === 1 ? `override` : `overrides`}` : r,
    C,
    E,
    D,
    O,
    k,
    A,
    j,
    M;
  if (
    t[4] !== o ||
    t[5] !== _ ||
    t[6] !== h ||
    t[7] !== s ||
    t[8] !== d ||
    t[9] !== b ||
    t[10] !== p ||
    t[11] !== m?.scope ||
    t[12] !== m?.target?.environmentId ||
    t[13] !== m?.target?.projectId ||
    t[14] !== n ||
    t[15] !== i
  ) {
    let e = i.flatMap((e) => {
        let t = o.find((t) => t.environmentId === e.environmentId);
        if (!t?.serverConfig) return [];
        let n = Je(t, o),
          r = m?.scope.members.find(
            (t) => t.environmentId === e.environmentId && t.id === e.projectId,
          )?.workspaceRoot,
          i = [n.secondary, r?.split(/[\\/]/).filter(Boolean).slice(-2).join(`/`)]
            .filter(Boolean)
            .join(` · `),
          a = Jt(e, t.serverConfig.settings, h),
          c = a.find(en);
        return [
          {
            id: `${e.environmentId}:${e.projectId ?? ``}`,
            target: e,
            label: [n.primary, i].filter(Boolean).join(` · `),
            machineLabel: [n.primary, n.secondary].filter(Boolean).join(` · `),
            overrides: t.serverConfig.settings.projectSettingsOverrides,
            machine: y(t.serverConfig),
            layers: a,
            winningLayer: c,
            resolution: {
              winner: c?.key,
              layers: a.map($t),
              settings: s.map((t) => e.settings[t]),
            },
          },
        ];
      }),
      r =
        e.find((e) => {
          let { target: t } = e;
          return (
            t.environmentId === m?.target?.environmentId && t.projectId === m?.target?.projectId
          );
        }) ?? e[0],
      c = (t) => e.find((e) => e.target.environmentId === t)?.machineLabel ?? ``,
      f = [];
    for (let t of _ && r ? [r, ...e.filter((e) => e !== r)] : e) {
      let e =
        _ &&
        f.find((e) => {
          let [n] = e;
          return n && T(n.resolution, t.resolution);
        });
      e ? e.push(t) : f.push([t]);
    }
    E = le;
    let g = `${b}. Show where this value comes from`,
      N;
    t[24] === g
      ? (N = t[25])
      : ((N = (0, $.jsx)(q, {
          render: (0, $.jsx)(v, { size: `icon-micro`, variant: `ghost-muted`, "aria-label": g }),
        })),
        (t[24] = g),
        (t[25] = N));
    let P = n === `overridden` && `text-primary`,
      F = n === `mixed` && `text-warning`,
      L;
    t[26] !== P || t[27] !== F
      ? ((L = I(`size-3`, P, F)), (t[26] = P), (t[27] = F), (t[28] = L))
      : (L = t[28]);
    let R;
    t[29] === L ? (R = t[30]) : ((R = (0, $.jsx)(l, { className: L })), (t[29] = L), (t[30] = R));
    let z;
    t[31] !== N || t[32] !== R
      ? ((z = (0, $.jsx)(u, { render: N, children: R })), (t[31] = N), (t[32] = R), (t[33] = z))
      : (z = t[33]);
    let B;
    (t[34] === b
      ? (B = t[35])
      : ((B = (0, $.jsx)(S, { side: `top`, children: b })), (t[34] = b), (t[35] = B)),
      t[36] !== z || t[37] !== B
        ? ((M = (0, $.jsxs)(w, { children: [z, B] })), (t[36] = z), (t[37] = B), (t[38] = M))
        : (M = t[38]),
      (C = ce),
      (k = `start`),
      (A = `md`),
      (j = `none`),
      (D = `divide-y divide-border/60`),
      (O = f.map((e) => {
        let t = e[0];
        if (!t) return null;
        let { id: n, target: r, machine: i, layers: o, winningLayer: s } = t,
          l = (0, $.jsx)(`ol`, { role: `list`, className: `text-sm`, children: o.map(Qt) });
        return (0, $.jsxs)(
          `section`,
          {
            className: `px-3 py-2.5`,
            children: [
              _
                ? null
                : (0, $.jsxs)(`h4`, {
                    className: `flex items-center gap-1.5 pb-1.5 text-xs font-medium text-muted-foreground`,
                    children: [
                      (0, $.jsx)(Re, {
                        "aria-hidden": !0,
                        kind: i,
                        className: `size-3.5 shrink-0`,
                      }),
                      (0, $.jsx)(`span`, { className: `min-w-0 truncate`, children: r.label }),
                    ],
                  }),
              _ && f.length > 1
                ? (0, $.jsxs)(Pe, {
                    children: [
                      (0, $.jsx)(Ne, {
                        render: (0, $.jsx)(v, {
                          variant: `ghost`,
                          size: `sm-multiline`,
                          className: `w-full justify-start text-left`,
                        }),
                        children: (0, $.jsxs)(`span`, {
                          className: `flex w-full min-w-0 flex-col`,
                          children: [
                            (0, $.jsxs)(`span`, {
                              className: `flex min-w-0 items-center gap-2`,
                              children: [
                                (0, $.jsx)(`span`, {
                                  className: `min-w-0 flex-1 truncate text-sm text-foreground tabular-nums`,
                                  children: s?.value,
                                }),
                                (0, $.jsx)(`span`, {
                                  className: `text-xs text-muted-foreground`,
                                  children: s?.key === `environment` ? `Environment` : s?.label,
                                }),
                                (0, $.jsx)(a, {
                                  "aria-hidden": !0,
                                  className: `size-3 shrink-0 text-muted-foreground [[data-panel-open]_&]:rotate-90`,
                                }),
                              ],
                            }),
                            (0, $.jsx)(`span`, {
                              className: `flex min-w-0 flex-col gap-0.5 text-xs text-muted-foreground`,
                              children: e.map(Zt),
                            }),
                          ],
                        }),
                      }),
                      (0, $.jsx)(Me, {
                        children: (0, $.jsx)(`div`, { className: `pt-1.5`, children: l }),
                      }),
                    ],
                  })
                : (0, $.jsxs)($.Fragment, {
                    children: [
                      l,
                      _
                        ? (0, $.jsx)(`p`, {
                            className: `px-2 pt-1.5 text-xs text-muted-foreground`,
                            children: `Same on all machines`,
                          })
                        : null,
                    ],
                  }),
              (() => {
                let t = p.filter((t) => e.some((e) => e.target.environmentId === t.environmentId));
                if (t.length === 0) return null;
                let n = _ && t.length > 3,
                  r = (0, $.jsxs)(`div`, {
                    className: `flex items-center justify-between gap-3 px-2 text-xs text-muted-foreground`,
                    children: [
                      n
                        ? (0, $.jsxs)(Ne, {
                            render: (0, $.jsx)(x, { tone: `muted` }),
                            children: [
                              (0, $.jsx)(a, {
                                "aria-hidden": !0,
                                className: `size-3 [[data-panel-open]_&]:rotate-90`,
                              }),
                              `Overridden by`,
                            ],
                          })
                        : (0, $.jsx)(`span`, { children: `Overridden by` }),
                      d
                        ? (0, $.jsxs)(x, {
                            onClick: () => d(t),
                            children: [`Reset `, t.length === 1 ? `it` : `all`],
                          })
                        : null,
                    ],
                  }),
                  i = (0, $.jsx)(`ul`, {
                    role: `list`,
                    className: I(`mt-0.5 text-sm`, n && `max-h-48 overflow-y-auto`),
                    children: t.map((t) =>
                      (0, $.jsxs)(
                        `li`,
                        {
                          className: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-2 py-1`,
                          children: [
                            (0, $.jsxs)(`span`, {
                              className: `flex min-w-0 flex-col items-start`,
                              children: [
                                (0, $.jsx)(x, {
                                  className: `min-w-0 max-w-full justify-start`,
                                  onClick: t.open,
                                  children: (0, $.jsx)(`span`, {
                                    className: `truncate`,
                                    children: t.label,
                                  }),
                                }),
                                _
                                  ? (0, $.jsx)(`span`, {
                                      className: `max-w-full truncate text-xs text-muted-foreground`,
                                      children: c(t.environmentId),
                                    })
                                  : null,
                              ],
                            }),
                            (0, $.jsx)(`span`, {
                              className: `max-w-32 truncate text-muted-foreground tabular-nums`,
                              children: ie(h)
                                ? qt(
                                    h,
                                    e.find((e) => e.target.environmentId === t.environmentId)
                                      ?.overrides[t.projectId]?.[h],
                                  )
                                : null,
                            }),
                          ],
                        },
                        `${t.environmentId}:${t.projectId}`,
                      ),
                    ),
                  });
                return (0, $.jsx)(`div`, {
                  className: `mt-2 border-t border-border/60 pt-2`,
                  children: n
                    ? (0, $.jsxs)(Pe, { children: [r, (0, $.jsx)(Me, { children: i })] })
                    : (0, $.jsxs)($.Fragment, { children: [r, i] }),
                });
              })(),
            ],
          },
          n,
        );
      })),
      (t[4] = o),
      (t[5] = _),
      (t[6] = h),
      (t[7] = s),
      (t[8] = d),
      (t[9] = b),
      (t[10] = p),
      (t[11] = m?.scope),
      (t[12] = m?.target?.environmentId),
      (t[13] = m?.target?.projectId),
      (t[14] = n),
      (t[15] = i),
      (t[16] = C),
      (t[17] = E),
      (t[18] = D),
      (t[19] = O),
      (t[20] = k),
      (t[21] = A),
      (t[22] = j),
      (t[23] = M));
  } else
    ((C = t[16]),
      (E = t[17]),
      (D = t[18]),
      (O = t[19]),
      (k = t[20]),
      (A = t[21]),
      (j = t[22]),
      (M = t[23]));
  let N;
  t[39] !== D || t[40] !== O
    ? ((N = (0, $.jsx)(`div`, { className: D, children: O })),
      (t[39] = D),
      (t[40] = O),
      (t[41] = N))
    : (N = t[41]);
  let P;
  t[42] !== C || t[43] !== N || t[44] !== k || t[45] !== A || t[46] !== j
    ? ((P = (0, $.jsx)(C, { align: k, width: A, padding: j, children: N })),
      (t[42] = C),
      (t[43] = N),
      (t[44] = k),
      (t[45] = A),
      (t[46] = j),
      (t[47] = P))
    : (P = t[47]);
  let F;
  return (
    t[48] !== E || t[49] !== P || t[50] !== M
      ? ((F = (0, $.jsxs)(E, { children: [M, P] })),
        (t[48] = E),
        (t[49] = P),
        (t[50] = M),
        (t[51] = F))
      : (F = t[51]),
    F
  );
}
function Zt(e) {
  return (0, $.jsxs)(
    `span`,
    {
      className: `flex min-w-0 max-w-full items-center gap-1`,
      children: [
        (0, $.jsx)(Re, { "aria-hidden": !0, kind: e.machine, className: `size-3 shrink-0` }),
        (0, $.jsx)(`span`, { className: `truncate`, children: e.label }),
      ],
    },
    e.id,
  );
}
function Qt(e) {
  return (0, $.jsxs)(
    `li`,
    {
      className: I(
        `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 rounded-md px-2 py-1`,
        e.effective && `bg-foreground/[0.06]`,
      ),
      children: [
        (0, $.jsx)(`span`, {
          className: I(
            `min-w-0 truncate`,
            e.effective ? `font-medium text-foreground` : `text-muted-foreground`,
          ),
          children: e.key === `environment` ? `Environment` : e.label,
        }),
        (0, $.jsxs)(`span`, {
          className: I(
            `flex items-center gap-1.5 tabular-nums`,
            e.effective
              ? `text-foreground`
              : e.set
                ? `text-muted-foreground`
                : `text-muted-foreground/60`,
          ),
          children: [
            (0, $.jsx)(`span`, { className: `max-w-32 truncate`, children: e.value }),
            e.effective
              ? (0, $.jsx)(i, { "aria-hidden": !0, className: `size-3.5 shrink-0 text-primary` })
              : (0, $.jsx)(`span`, { "aria-hidden": !0, className: `size-3.5 shrink-0` }),
          ],
        }),
      ],
    },
    e.key,
  );
}
function $t(e) {
  let { key: t, value: n } = e;
  return [t, n];
}
function en(e) {
  return e.effective;
}
function tn(e) {
  return e.environmentId;
}
var nn = [],
  rn = [],
  an = () => void 0,
  on = (0, ot.createContext)({ targetId: null, highlightTarget: !0, onTargetHandled: an });
function sn(e) {
  let t = (0, Q.c)(7),
    { targetId: n, highlightTarget: r, onTargetHandled: i, children: a } = e,
    o = r === void 0 || r,
    s = i === void 0 ? an : i,
    c;
  t[0] !== o || t[1] !== s || t[2] !== n
    ? ((c = { targetId: n, highlightTarget: o, onTargetHandled: s }),
      (t[0] = o),
      (t[1] = s),
      (t[2] = n),
      (t[3] = c))
    : (c = t[3]);
  let l = c,
    u;
  return (
    t[4] !== a || t[5] !== l
      ? ((u = (0, $.jsx)(on, { value: l, children: a })), (t[4] = a), (t[5] = l), (t[6] = u))
      : (u = t[6]),
    u
  );
}
var cn;
function ln(e, t = !0) {
  cn?.abort();
  let n = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
    r =
      (typeof e.querySelector == `function`
        ? e.querySelector(`:scope > [data-settings-scroll-target]`)
        : null) ?? (e.tagName === `SECTION` && e.firstElementChild ? e.firstElementChild : e),
    i = () => r.scrollIntoView({ behavior: n ? `auto` : `smooth`, block: `center` });
  i();
  let a = e.parentElement?.closest(`[data-slot="collapsible-panel"][data-open]`),
    o = () =>
      a
        ?.getAnimations()
        .find((e) => e instanceof CSSTransition && e.transitionProperty === `height`);
  if (a && (a.hasAttribute(`data-starting-style`) || o())) {
    let t = new AbortController();
    cn = t;
    let { signal: n } = t,
      r = () => {
        n.aborted ||
          (t.abort(),
          a.hasAttribute(`data-open`) && e.isConnected && document.activeElement === e && i());
      },
      s = () => {
        let e = o();
        e ? e.finished.then(r, () => t.abort()) : r();
      };
    if (a.hasAttribute(`data-starting-style`)) {
      let e = new MutationObserver(() => {
        a.hasAttribute(`data-starting-style`) || (e.disconnect(), s());
      });
      (e.observe(a, { attributes: !0, attributeFilter: [`data-starting-style`] }),
        n.addEventListener(`abort`, () => e.disconnect(), { once: !0 }));
    } else s();
    e.addEventListener(`blur`, () => t.abort(), { once: !0, signal: n });
  }
  (e.focus({ preventScroll: !0 }),
    e.classList.remove(`settings-search-target-pulse`),
    t &&
      !n &&
      (e.offsetWidth,
      e.classList.add(`settings-search-target-pulse`),
      e.addEventListener(`blur`, () => e.classList.remove(`settings-search-target-pulse`), {
        once: !0,
      })));
}
function un() {
  return (0, ot.useContext)(on).targetId;
}
function dn(e) {
  let t = (0, Q.c)(4),
    { targetId: n, highlightTarget: r, onTargetHandled: i } = (0, ot.useContext)(on),
    a = e !== void 0 && e === n,
    o;
  return (
    t[0] !== r || t[1] !== a || t[2] !== i
      ? ((o = (e) => {
          e && a && (ln(e, r), i());
        }),
        (t[0] = r),
        (t[1] = a),
        (t[2] = i),
        (t[3] = o))
      : (o = t[3]),
    o
  );
}
function fn(e) {
  let t = (0, Q.c)(8),
    n,
    r;
  if (t[0] !== e) {
    let { children: i, title: a, ...o } = e;
    ((n = i), (r = o), (t[0] = e), (t[1] = n), (t[2] = r));
  } else ((n = t[1]), (r = t[2]));
  let i = dn(r.id),
    a = r.id ? -1 : r.tabIndex,
    o;
  return (
    t[3] !== n || t[4] !== a || t[5] !== r || t[6] !== i
      ? ((o = (0, $.jsx)(`div`, { ...r, ref: i, tabIndex: a, children: n })),
        (t[3] = n),
        (t[4] = a),
        (t[5] = r),
        (t[6] = i),
        (t[7] = o))
      : (o = t[7]),
    o
  );
}
var pn = `min-w-0 max-w-none shrink-0 border-input bg-background font-normal text-foreground shadow-xs/5 hover:bg-accent/50 dark:bg-input/32 [&_svg[data-composer-control-chevron]]:stroke-[1.75] [&_svg[data-composer-control-chevron]]:opacity-70`;
function mn(e) {
  let t = (0, Q.c)(3),
    { children: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, $.jsx)(u, {
        delay: 200,
        render: (0, $.jsx)(v, {
          size: `icon-micro`,
          variant: `ghost-muted`,
          "aria-label": `Background policy details`,
          children: (0, $.jsx)(s, { className: `size-3.5` }),
        }),
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  return (
    t[1] === n
      ? (i = t[2])
      : ((i = (0, $.jsxs)(w, { children: [r, (0, $.jsx)(S, { side: `top`, children: n })] })),
        (t[1] = n),
        (t[2] = i)),
    i
  );
}
function hn(e) {
  let t = (0, Q.c)(30),
    n,
    r,
    i,
    a,
    o,
    s,
    c,
    l,
    u;
  t[0] === e
    ? ((n = t[1]),
      (r = t[2]),
      (i = t[3]),
      (a = t[4]),
      (o = t[5]),
      (s = t[6]),
      (c = t[7]),
      (l = t[8]),
      (u = t[9]))
    : (({
        title: l,
        hideTitle: s,
        icon: a,
        titleAction: u,
        headerAction: i,
        variant: c,
        children: n,
        className: r,
        ...o
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l),
      (t[9] = u));
  let d = s !== void 0 && s,
    f = c === void 0 ? `grouped` : c,
    p = dn(o.id),
    m = o.id ? -1 : o.tabIndex,
    h = !d && `space-y-2.5`,
    g;
  t[10] !== r || t[11] !== h ? ((g = I(h, r)), (t[10] = r), (t[11] = h), (t[12] = g)) : (g = t[12]);
  let _;
  t[13] !== i || t[14] !== d || t[15] !== a || t[16] !== l || t[17] !== u
    ? ((_ = d
        ? (0, $.jsx)(`h2`, { className: `sr-only`, children: l })
        : (0, $.jsxs)(`div`, {
            "data-settings-scroll-target": !0,
            className: `flex min-h-7 flex-wrap items-start justify-between gap-x-4 gap-y-1 px-3 sm:px-4`,
            children: [
              (0, $.jsxs)(`div`, {
                className: `flex min-w-0 items-center gap-1`,
                children: [
                  (0, $.jsxs)(`h2`, {
                    className: `flex min-h-7 items-center gap-2 text-base font-semibold text-foreground`,
                    children: [a, l],
                  }),
                  u,
                ],
              }),
              i
                ? (0, $.jsx)(`div`, {
                    className: `flex min-h-7 min-w-7 items-center justify-end`,
                    children: i,
                  })
                : null,
            ],
          })),
      (t[13] = i),
      (t[14] = d),
      (t[15] = a),
      (t[16] = l),
      (t[17] = u),
      (t[18] = _))
    : (_ = t[18]);
  let v = d ? `` : void 0,
    y;
  t[19] !== n || t[20] !== v || t[21] !== f
    ? ((y = (0, $.jsx)(at, { "data-settings-scroll-target": v, variant: f, children: n })),
      (t[19] = n),
      (t[20] = v),
      (t[21] = f),
      (t[22] = y))
    : (y = t[22]);
  let b;
  return (
    t[23] !== o || t[24] !== m || t[25] !== g || t[26] !== _ || t[27] !== y || t[28] !== p
      ? ((b = (0, $.jsxs)(`section`, {
          ...o,
          ref: p,
          tabIndex: m,
          className: g,
          children: [_, y],
        })),
        (t[23] = o),
        (t[24] = m),
        (t[25] = g),
        (t[26] = _),
        (t[27] = y),
        (t[28] = p),
        (t[29] = b))
      : (b = t[29]),
    b
  );
}
function gn(e) {
  let t = (0, Q.c)(8),
    { children: n, message: r } = e;
  if (r === void 0) return n;
  let i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, $.jsx)(s, { className: `mt-0.5 size-3.5 shrink-0 text-warning` })), (t[0] = i))
    : (i = t[0]);
  let a;
  t[1] === r
    ? (a = t[2])
    : ((a = (0, $.jsxs)(`div`, {
        className: `flex items-start gap-2 px-3 py-2 text-xs leading-relaxed text-muted-foreground sm:px-4`,
        children: [i, (0, $.jsx)(`p`, { children: r })],
      })),
      (t[1] = r),
      (t[2] = a));
  let o;
  t[3] === n
    ? (o = t[4])
    : ((o = (0, $.jsx)(`div`, { className: `[&_h3]:opacity-64 [&_p]:opacity-64`, children: n })),
      (t[3] = n),
      (t[4] = o));
  let c;
  return (
    t[5] !== a || t[6] !== o
      ? ((c = (0, $.jsxs)(`div`, {
          className: `border-border/60 bg-muted/20 py-1.5`,
          children: [a, o],
        })),
        (t[5] = a),
        (t[6] = o),
        (t[7] = c))
      : (c = t[7]),
    c
  );
}
function _n(e, t) {
  return e === null || t.length === 0
    ? []
    : te(e.connectedEnvironments, t).flatMap((t) => {
        let n = e.groups.find((e) =>
          e.memberProjects.some((e) => e.environmentId === t.environmentId && e.id === t.projectId),
        );
        return n
          ? [
              {
                ...t,
                label: n.displayName,
                open: () =>
                  e.selectScope({
                    project: n.projectKey,
                    ...(e.search.machine ? { machine: e.search.machine } : {}),
                  }),
              },
            ]
          : [];
      });
}
function vn(e) {
  let t = (0, Q.c)(139),
    n,
    r,
    i,
    a,
    o,
    s,
    c,
    l,
    d,
    f,
    p,
    m,
    h,
    g,
    v;
  t[0] === e
    ? ((n = t[1]),
      (r = t[2]),
      (i = t[3]),
      (a = t[4]),
      (o = t[5]),
      (s = t[6]),
      (c = t[7]),
      (l = t[8]),
      (d = t[9]),
      (f = t[10]),
      (p = t[11]),
      (m = t[12]),
      (h = t[13]),
      (g = t[14]),
      (v = t[15]))
    : (({
        title: v,
        description: a,
        status: f,
        resetAction: l,
        onResetOverride: c,
        control: i,
        serverScoped: p,
        devicePreference: m,
        settingKeys: h,
        managedPaths: g,
        mixed: s,
        managed: o,
        children: n,
        className: r,
        ...d
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l),
      (t[9] = d),
      (t[10] = f),
      (t[11] = p),
      (t[12] = m),
      (t[13] = h),
      (t[14] = g),
      (t[15] = v));
  let y = p !== void 0 && p,
    x = m !== void 0 && m,
    C = h === void 0 ? nn : h,
    E = g === void 0 ? rn : g,
    D = dn(d.id),
    O = Ee(),
    k = vt(),
    A = Te(),
    j = we(),
    M = ye(A, P),
    N;
  t[16] === k?.connectedEnvironments
    ? (N = t[17])
    : ((N = k?.connectedEnvironments ?? []), (t[16] = k?.connectedEnvironments), (t[17] = N));
  let F = ve(N, P),
    L;
  t[18] !== k || t[19] !== M || t[20] !== F
    ? ((L = k
        ? k.connectedEnvironments.length > 0 &&
          k.connectedEnvironments.every((e) => F.has(e.environmentId))
        : M),
      (t[18] = k),
      (t[19] = M),
      (t[20] = F),
      (t[21] = L))
    : (L = t[21]);
  let R = L,
    z = ge(),
    B;
  if (t[22] !== k || t[23] !== E || t[24] !== A || t[25] !== z || t[26] !== C) {
    let e = [...C, ...E];
    ((B =
      e.length === 0
        ? void 0
        : (k ? k.connectedEnvironments.map(Sn) : [A === null ? void 0 : z.get(A)])
            .map(xn)
            .find((t) => t !== void 0 && e.some((e) => b(t, e)))?.organization),
      (t[22] = k),
      (t[23] = E),
      (t[24] = A),
      (t[25] = z),
      (t[26] = C),
      (t[27] = B));
  } else B = t[27];
  let V = B,
    ee = Ht(),
    te = Ut(),
    H = k !== null && (k.scope.kind === `project` || k.scope.kind === `checkout`),
    ne,
    re,
    U,
    W,
    se,
    G,
    K,
    ce,
    q;
  if (
    t[28] !== R ||
    t[29] !== ee ||
    t[30] !== k ||
    t[31] !== i ||
    t[32] !== x ||
    t[33] !== H ||
    t[34] !== o ||
    t[35] !== V ||
    t[36] !== s ||
    t[37] !== c ||
    t[38] !== j?.label ||
    t[39] !== O ||
    t[40] !== l ||
    t[41] !== y ||
    t[42] !== C ||
    t[43] !== v ||
    t[44] !== F
  ) {
    G = C.filter(ie);
    let e = H && y && G.length === 0,
      n = H && x,
      r;
    (t[54] !== k || t[55] !== s || t[56] !== C
      ? ((r = s ?? (k !== null && oe(k.targets, C))),
        (t[54] = k),
        (t[55] = s),
        (t[56] = C),
        (t[57] = r))
      : (r = t[57]),
      (re = r),
      (K = k && H ? ae(k.targets, G) : null),
      (q = y && (!R || !(k ? k.connectedEnvironments.length > 0 : O))),
      (ne =
        K === `environment` && k?.scope.environmentIds.length === 1
          ? (k.environments.find((e) => e.environmentId === k.scope.environmentIds[0])?.label ??
            `environment`)
          : `environment`));
    let a;
    t[58] === k?.connectedEnvironments
      ? (a = t[59])
      : ((a = k?.connectedEnvironments ?? []), (t[58] = k?.connectedEnvironments), (t[59] = a));
    let d = new Map(a.flatMap(bn));
    U = H ? [] : _n(k, G);
    let f;
    (t[60] !== ee ||
    t[61] !== n ||
    t[62] !== H ||
    t[63] !== o ||
    t[64] !== V ||
    t[65] !== c ||
    t[66] !== l ||
    t[67] !== G ||
    t[68] !== K ||
    t[69] !== v ||
    t[70] !== q
      ? ((f =
          q || n || V !== void 0 || o !== void 0
            ? null
            : H && G.length > 0
              ? K === `project` || K === `mixed`
                ? (0, $.jsx)(Cn, {
                    label: typeof v == `string` ? v : `override`,
                    tooltip: `Reset to inherited value`,
                    onClick: () => (c ? c() : ee(G)),
                  })
                : null
              : l),
        (t[60] = ee),
        (t[61] = n),
        (t[62] = H),
        (t[63] = o),
        (t[64] = V),
        (t[65] = c),
        (t[66] = l),
        (t[67] = G),
        (t[68] = K),
        (t[69] = v),
        (t[70] = q),
        (t[71] = f))
      : (f = t[71]),
      (se = f));
    let p;
    t[72] === i
      ? (p = t[73])
      : ((p = (e) =>
          (0, $.jsxs)(w, {
            children: [
              (0, $.jsx)(u, {
                render: (0, $.jsx)(`span`, {
                  tabIndex: 0,
                  className: `flex w-full items-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring @min-[32rem]/settings-row:w-auto`,
                }),
                children: (0, $.jsx)(`div`, {
                  inert: !0,
                  className: `flex w-full items-center gap-2 opacity-50 @min-[32rem]/settings-row:w-auto`,
                  children: i,
                }),
              }),
              (0, $.jsx)(S, { side: `top`, children: e }),
            ],
          })),
        (t[72] = i),
        (t[73] = p));
    let m = p,
      h;
    (t[74] !== R ||
    t[75] !== k ||
    t[76] !== i ||
    t[77] !== n ||
    t[78] !== e ||
    t[79] !== m ||
    t[80] !== o ||
    t[81] !== V ||
    t[82] !== j?.label ||
    t[83] !== q ||
    t[84] !== F
      ? ((h =
          o !== void 0 && i
            ? m(o)
            : V !== void 0 && i
              ? m(`Managed by ${V}.`)
              : q && i
                ? m(
                    R
                      ? k
                        ? `Reconnect the selected environment to change this setting.`
                        : Oe
                      : `This connection lacks permission to change settings on ${
                          k
                            ? k.connectedEnvironments
                                .filter((e) => !F.has(e.environmentId))
                                .map(yn)
                                .join(`, `) || `the selected environment`
                            : (j?.label ?? `the primary environment`)
                        }.`,
                  )
                : e && i
                  ? m(`Environment-wide setting. Select an environment to change it.`)
                  : n && i
                    ? m(`Saved on this device. Select All projects to change it.`)
                    : i),
        (t[74] = R),
        (t[75] = k),
        (t[76] = i),
        (t[77] = n),
        (t[78] = e),
        (t[79] = m),
        (t[80] = o),
        (t[81] = V),
        (t[82] = j?.label),
        (t[83] = q),
        (t[84] = F),
        (t[85] = h))
      : (h = t[85]),
      (W = h),
      (ce =
        k !== null &&
        C.some((e) =>
          k.targets.some((t) => {
            let n = d.get(t.environmentId);
            return n !== void 0 && !T(n[e], _[e]);
          }),
        )),
      (t[28] = R),
      (t[29] = ee),
      (t[30] = k),
      (t[31] = i),
      (t[32] = x),
      (t[33] = H),
      (t[34] = o),
      (t[35] = V),
      (t[36] = s),
      (t[37] = c),
      (t[38] = j?.label),
      (t[39] = O),
      (t[40] = l),
      (t[41] = y),
      (t[42] = C),
      (t[43] = v),
      (t[44] = F),
      (t[45] = ne),
      (t[46] = re),
      (t[47] = U),
      (t[48] = W),
      (t[49] = se),
      (t[50] = G),
      (t[51] = K),
      (t[52] = ce),
      (t[53] = q));
  } else
    ((ne = t[45]),
      (re = t[46]),
      (U = t[47]),
      (W = t[48]),
      (se = t[49]),
      (G = t[50]),
      (K = t[51]),
      (ce = t[52]),
      (q = t[53]));
  let le = ce,
    ue;
  t[86] !== le || t[87] !== ne || t[88] !== re || t[89] !== G || t[90] !== K
    ? ((ue = re
        ? { state: `mixed`, summary: `Mixed across selected environments` }
        : K === `project`
          ? { state: `overridden`, summary: `Overridden for this project` }
          : K === `t3.json`
            ? { state: `inherited`, summary: `Inherited from the repository's t3.json` }
            : K === `environment` && G.length > 0
              ? { state: `inherited`, summary: `Inherited from ${ne}` }
              : le
                ? { state: `environment`, summary: `Set on the environment` }
                : { state: `default`, summary: `Built-in default` }),
      (t[86] = le),
      (t[87] = ne),
      (t[88] = re),
      (t[89] = G),
      (t[90] = K),
      (t[91] = ue))
    : (ue = t[91]);
  let J = ue,
    de;
  t[92] !== R ||
  t[93] !== te ||
  t[94] !== k ||
  t[95] !== J ||
  t[96] !== U ||
  t[97] !== G ||
  t[98] !== y ||
  t[99] !== C
    ? ((de =
        k && y && C.length > 0
          ? (0, $.jsx)(Xt, {
              state: J.state,
              summary: J.summary,
              targets: k.targets,
              environments: k.connectedEnvironments,
              keys: C,
              overridingProjects: U,
              ...(R ? { onClearOverrides: (e) => te(e, G) } : {}),
            })
          : null),
      (t[92] = R),
      (t[93] = te),
      (t[94] = k),
      (t[95] = J),
      (t[96] = U),
      (t[97] = G),
      (t[98] = y),
      (t[99] = C),
      (t[100] = de))
    : (de = t[100]);
  let fe = de,
    pe = f,
    me = d.id ? -1 : d.tabIndex,
    he = n ? `pt-3 pb-1` : `py-3`,
    _e;
  t[101] !== r || t[102] !== he
    ? ((_e = I(
        `group/settings-row @container/settings-row rounded-xl px-3 sm:px-4 aria-disabled:opacity-64 aria-disabled:[&_*]:text-muted-foreground`,
        he,
        r,
      )),
      (t[101] = r),
      (t[102] = he),
      (t[103] = _e))
    : (_e = t[103]);
  let Y;
  t[104] === v
    ? (Y = t[105])
    : ((Y = (0, $.jsx)(`h3`, { className: `text-sm font-medium text-foreground`, children: v })),
      (t[104] = v),
      (t[105] = Y));
  let be;
  t[106] !== J || t[107] !== U || t[108] !== fe
    ? ((be = fe
        ? (0, $.jsx)(`span`, {
            className: I(
              `inline-flex h-5 w-5 shrink-0 items-center justify-center`,
              (J.state === "default" || J.state === `environment`) &&
                U.length === 0 &&
                `opacity-0 group-hover/settings-row:opacity-100 has-focus-visible:opacity-100 has-data-popup-open:opacity-100`,
            ),
            children: fe,
          })
        : null),
      (t[106] = J),
      (t[107] = U),
      (t[108] = fe),
      (t[109] = be))
    : (be = t[109]);
  let xe;
  t[110] === se
    ? (xe = t[111])
    : ((xe = (0, $.jsx)(`span`, {
        className: `inline-flex h-5 w-5 shrink-0 items-center justify-center`,
        children: se,
      })),
      (t[110] = se),
      (t[111] = xe));
  let Se;
  t[112] !== Y || t[113] !== be || t[114] !== xe
    ? ((Se = (0, $.jsxs)(`div`, {
        className: `flex min-h-5 items-center gap-1.5`,
        children: [Y, be, xe],
      })),
      (t[112] = Y),
      (t[113] = be),
      (t[114] = xe),
      (t[115] = Se))
    : (Se = t[115]);
  let Ce;
  t[116] === a
    ? (Ce = t[117])
    : ((Ce = a
        ? (0, $.jsx)(`p`, {
            className: `max-w-2xl text-pretty text-xs leading-normal text-muted-foreground`,
            children: a,
          })
        : null),
      (t[116] = a),
      (t[117] = Ce));
  let X;
  t[118] === pe
    ? (X = t[119])
    : ((X = pe
        ? (0, $.jsx)(`div`, { className: `pt-0.5 text-xs text-muted-foreground`, children: pe })
        : null),
      (t[118] = pe),
      (t[119] = X));
  let Z;
  t[120] !== Se || t[121] !== Ce || t[122] !== X
    ? ((Z = (0, $.jsxs)(`div`, { className: `min-w-0 flex-1 space-y-1`, children: [Se, Ce, X] })),
      (t[120] = Se),
      (t[121] = Ce),
      (t[122] = X),
      (t[123] = Z))
    : (Z = t[123]);
  let De;
  t[124] === W
    ? (De = t[125])
    : ((De = W
        ? (0, $.jsx)(`div`, {
            className: `flex w-full min-w-0 shrink-0 items-center gap-2 @min-[32rem]/settings-row:w-auto @min-[32rem]/settings-row:justify-end @min-[32rem]/settings-row:[&_[data-slot=select-trigger]]:min-w-40`,
            children: W,
          })
        : null),
      (t[124] = W),
      (t[125] = De));
  let ke;
  t[126] !== Z || t[127] !== De
    ? ((ke = (0, $.jsxs)(`div`, {
        className: `flex flex-col gap-3 @min-[32rem]/settings-row:grid @min-[32rem]/settings-row:grid-cols-[minmax(0,1fr)_auto] @min-[32rem]/settings-row:items-center @min-[32rem]/settings-row:gap-8`,
        children: [Z, De],
      })),
      (t[126] = Z),
      (t[127] = De),
      (t[128] = ke))
    : (ke = t[128]);
  let Ae;
  t[129] !== n || t[130] !== q
    ? ((Ae = q && n ? (0, $.jsx)(`div`, { inert: !0, className: `opacity-50`, children: n }) : n),
      (t[129] = n),
      (t[130] = q),
      (t[131] = Ae))
    : (Ae = t[131]);
  let je;
  return (
    t[132] !== d || t[133] !== me || t[134] !== _e || t[135] !== ke || t[136] !== Ae || t[137] !== D
      ? ((je = (0, $.jsxs)(`div`, {
          ...d,
          ref: D,
          tabIndex: me,
          "data-slot": `settings-row`,
          className: _e,
          children: [ke, Ae],
        })),
        (t[132] = d),
        (t[133] = me),
        (t[134] = _e),
        (t[135] = ke),
        (t[136] = Ae),
        (t[137] = D),
        (t[138] = je))
      : (je = t[138]),
    je
  );
}
function yn(e) {
  return e.label;
}
function bn(e) {
  return e.serverConfig ? [[e.environmentId, e.serverConfig.settings]] : [];
}
function xn(e) {
  return e?.managedPolicy;
}
function Sn(e) {
  return e.serverConfig;
}
function Cn(e) {
  let t = (0, Q.c)(12),
    { label: n, tooltip: r, disabled: i, onClick: a } = e,
    o = r === void 0 ? `Reset to default` : r,
    s = i !== void 0 && i,
    c = `Reset ${n} to default`,
    l;
  t[0] === a
    ? (l = t[1])
    : ((l = (e) => {
        (e.stopPropagation(), a());
      }),
      (t[0] = a),
      (t[1] = l));
  let d;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, $.jsx)(nt, { className: `size-3` })), (t[2] = d))
    : (d = t[2]);
  let f;
  t[3] !== s || t[4] !== c || t[5] !== l
    ? ((f = (0, $.jsx)(u, {
        render: (0, $.jsx)(v, {
          size: `icon-micro`,
          variant: `ghost-muted`,
          "aria-label": c,
          disabled: s,
          onClick: l,
          children: d,
        }),
      })),
      (t[3] = s),
      (t[4] = c),
      (t[5] = l),
      (t[6] = f))
    : (f = t[6]);
  let p;
  t[7] === o
    ? (p = t[8])
    : ((p = (0, $.jsx)(S, { side: `top`, children: o })), (t[7] = o), (t[8] = p));
  let m;
  return (
    t[9] !== f || t[10] !== p
      ? ((m = (0, $.jsxs)(w, { children: [f, p] })), (t[9] = f), (t[10] = p), (t[11] = m))
      : (m = t[11]),
    m
  );
}
function wn(e) {
  let t = (0, Q.c)(18),
    { children: n, className: r, width: i, searchTargetFallbacks: a } = e,
    o = i === void 0 ? `readable` : i,
    s = Se(),
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = { select: En }), (t[0] = c))
    : (c = t[0]);
  let l = tt(c),
    u;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = { select: Tn }), (t[1] = u))
    : (u = t[1]);
  let d = tt(u),
    f;
  t[2] === l ? (f = t[3]) : ((f = l.replace(/^#/, ``) || null), (t[2] = l), (t[3] = f));
  let p = f,
    m;
  t[4] === s
    ? (m = t[5])
    : ((m = () => {
        s({
          hash: ``,
          replace: !0,
          resetScroll: !1,
          hashScrollIntoView: !1,
          state: { settingsTargetHighlight: !0 },
        });
      }),
      (t[4] = s),
      (t[5] = m));
  let h = m,
    g = p === null ? null : (a?.[p] ?? p),
    _;
  t[6] === r ? (_ = t[7]) : ((_ = I(`gap-8`, r)), (t[6] = r), (t[7] = _));
  let v;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, $.jsx)(xt, {})), (t[8] = v))
    : (v = t[8]);
  let y;
  t[9] !== n || t[10] !== _ || t[11] !== o
    ? ((y = (0, $.jsx)(`div`, {
        className: `topbar-scroll-fade scrollbar-gutter-both flex-1 overflow-y-auto`,
        "data-settings-page-scroll": !0,
        children: (0, $.jsxs)(it, { width: o, className: _, children: [v, n] }),
      })),
      (t[9] = n),
      (t[10] = _),
      (t[11] = o),
      (t[12] = y))
    : (y = t[12]);
  let b;
  return (
    t[13] !== h || t[14] !== d || t[15] !== g || t[16] !== y
      ? ((b = (0, $.jsx)(sn, { targetId: g, highlightTarget: d, onTargetHandled: h, children: y })),
        (t[13] = h),
        (t[14] = d),
        (t[15] = g),
        (t[16] = y),
        (t[17] = b))
      : (b = t[17]),
    b
  );
}
function Tn(e) {
  return e.state.settingsTargetHighlight !== !1;
}
function En(e) {
  return e.hash;
}
function Dn(e, { highlight: t = !0 } = {}) {
  let n = document.getElementById(e);
  return n ? (ln(n, t), !0) : !1;
}
export {
  at as C,
  st as S,
  Vt as _,
  vn as a,
  vt as b,
  gn as c,
  un as d,
  Ht as f,
  Wt as g,
  Ft as h,
  wn as i,
  Dn as l,
  Pt as m,
  pn as n,
  fn as o,
  It as p,
  Cn as r,
  hn as s,
  mn as t,
  dn as u,
  bt as v,
  yt as x,
  _t as y,
};
