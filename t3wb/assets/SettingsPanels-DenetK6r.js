import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { a as i } from "./search-CTfj9FjD.js";
import { t as a } from "./plus-J29_EOwO.js";
import { t as o } from "./x-CyvehhUj.js";
import {
  $r as s,
  Bh as c,
  Bu as l,
  D_ as u,
  Dr as d,
  E_ as f,
  Er as p,
  F_ as m,
  Fg as h,
  Gn as g,
  Hh as _,
  I_ as v,
  Jl as y,
  LC as b,
  LD as x,
  O_ as S,
  Or as C,
  Pr as w,
  R_ as T,
  SE as E,
  Tf as D,
  U_ as O,
  Ui as k,
  Uw as A,
  Wi as j,
  Xg as M,
  Xr as N,
  Yg as P,
  Yn as F,
  Yr as I,
  _O as L,
  _S as R,
  _h as z,
  ai as B,
  bh as V,
  eg as H,
  j_ as U,
  k_ as W,
  kh as G,
  ki as ee,
  nO as te,
  qn as ne,
  rd as re,
  uT as ie,
  ud as ae,
  wf as K,
  wr as oe,
  zD as se,
} from "./utils-1Y4QGQo8.js";
import { b as ce } from "./runtime-CNmq1bNp.js";
import { It as le, Jt as ue, Mt as de, xt as fe } from "./themePalette-9POlM2pJ.js";
import { _ as pe, h as me, v as he } from "./runtime-Ds8xo4oH.js";
import { a as ge, i as _e, o as ve, t as ye } from "./popover-4uUk3PUf.js";
import { a as q, c as be, o as xe, s as Se, t as Ce } from "./select-DGxPfvFj.js";
import { i as we, o as Te, p as Ee, r as De } from "./useTheme-DPAij3VL.js";
import { t as Oe } from "./hostedPairing-U-7v29Ak.js";
import { g as ke, i as Ae, k as je, v as Me, y as Ne } from "./toast-C60W5nmw.js";
import { d as Pe, n as Fe } from "./session-Ccn5ptHQ.js";
import { n as Ie } from "./useNavigate-2eWU8JWM.js";
import { t as Le } from "./link-CpPlHRz0.js";
import { t as Re } from "./toastHelpers-CSQRKo4F.js";
import { F as ze, I as Be, R as Ve } from "./useSettings-DgNTOQW4.js";
import { l as He } from "./timestampFormat-DrL96KcE.js";
import { t as Ue } from "./textarea-CKNJBEVU.js";
import {
  c as We,
  d as Ge,
  l as Ke,
  n as qe,
  o as Je,
  s as Ye,
  u as Xe,
} from "./dialog-UTxTeI0_.js";
import { a as Ze, n as Qe } from "./Icons-CpTuGkO8.js";
import { d as $e, f as et, p as tt } from "./threadSettled-BX9DJ1xS.js";
import {
  A as nt,
  B as rt,
  G as it,
  I as at,
  K as ot,
  P as st,
  Q as ct,
  W as lt,
  f as J,
  q as ut,
  z as dt,
} from "./settingsSearch-CmbQxk8c.js";
import {
  a as ft,
  c as pt,
  d as mt,
  f as ht,
  g as gt,
  i as _t,
  t as vt,
} from "./desktopUpdate.logic-DUnHLlTN.js";
import { a as yt, r as bt } from "./managedPolicy-CWKNzbRf.js";
import {
  Br as xt,
  Cn as St,
  Cr as Ct,
  Gr as wt,
  Hr as Tt,
  Jr as Et,
  Kr as Dt,
  Sr as Ot,
  Tr as kt,
  Ur as At,
  Vr as jt,
  Wr as Mt,
  Yr as Nt,
  _n as Pt,
  br as Ft,
  ci as It,
  cn as Lt,
  di as Rt,
  fi as zt,
  fn as Bt,
  gn as Vt,
  hn as Ht,
  ja as Ut,
  kn as Wt,
  li as Gt,
  ln as Kt,
  ma as qt,
  mi as Jt,
  mn as Yt,
  on as Xt,
  pi as Zt,
  pn as Qt,
  qr as $t,
  sn as en,
  ui as tn,
  un as nn,
  vn as rn,
  xr as an,
  yr as on,
} from "./workbench-B-DMPZT0.js";
import {
  _ as sn,
  a as Y,
  b as cn,
  g as ln,
  h as un,
  i as dn,
  m as fn,
  n as pn,
  r as X,
  s as mn,
  t as hn,
  x as gn,
} from "./settingsLayout-B-B14cLJ.js";
import { r as _n, t as vn } from "./CliCommandSettingsRow-BfXcaKnQ.js";
import { t as yn } from "./qr-code-BWQ3g0-g.js";
import { n as bn } from "./ProviderModelPicker-DDiqey4B.js";
import { t as xn } from "./useScopedModelAvailability-DOntL4zz.js";
import { t as Sn } from "./ProjectDefaultsSettings-HG-FW4_o.js";
import { l as Cn } from "./textGenerators-DXXzQeQR.js";
import { l as wn } from "./SecretSourceInput-CwuWKy6g.js";
import { t as Tn } from "./ScopedSwitch-lA_piH5D.js";
import { t as En } from "./AdvancedSettings-BguQZ7XT.js";
import { r as Dn } from "./IntegrationsSettings-6XdUe4Ny.js";
import { t as On } from "./StorageSettings-D14ybrLB.js";
var kn = {
  pl: `placeholder`,
  ti: `title`,
  alt: `alt`,
  arl: `aria-label`,
  arb: `aria-labelledby`,
  ard: `aria-describedby`,
};
function An(e) {
  if (e.lastIndexOf(`:`) === -1) return null;
  let t = e.slice(e.lastIndexOf(`:`) + 1);
  try {
    return JSON.parse(ut(t));
  } catch {
    return null;
  }
}
function jn(e) {
  return typeof e.$_hash == `string` && typeof e.$_source == `string`;
}
var Z = e(t(), 1),
  Mn = [];
function Nn({ locale: e, enableI18n: t, localesProp: n = Mn }) {
  let r = at().getDefaultLocale();
  return t && at().requiresTranslation(e) ? [...n, e, r] : [r];
}
var Q = e(r(), 1);
function Pn({
  Currency: e,
  GtInternalCurrency: t,
  DateTime: n,
  GtInternalDateTime: r,
  Num: i,
  GtInternalNum: a,
  RelativeTime: o,
  GtInternalRelativeTime: s,
  Var: c,
  GtInternalVar: l,
}) {
  return function ({
    variableType: u,
    variableValue: d,
    variableOptions: f,
    locales: p,
    enableI18n: m,
    injectionType: h,
  }) {
    let g = { _locale: p[0] ?? `en`, _enableI18n: m };
    if (u === `n`) {
      let e = h === `automatic` ? i : a,
        t = f;
      return (0, Q.jsx)(e, { ...g, options: t, children: d });
    }
    if (u === `d`) {
      let e = h === `automatic` ? n : r,
        t = f;
      return (0, Q.jsx)(e, { ...g, options: t, children: d });
    }
    if (u === `c`) {
      let n = h === `automatic` ? e : t,
        r = f;
      return (0, Q.jsx)(n, { ...g, options: r, children: d });
    }
    if (u === `rt`) {
      let e = h === `automatic` ? o : s,
        t = f;
      if (typeof d == `number` && t?.unit)
        return (0, Q.jsx)(e, { ...g, value: d, unit: t.unit, baseDate: t?.baseDate, options: t });
      let n =
        d instanceof Date ? d : typeof d == `string` || typeof d == `number` ? new Date(d) : void 0;
      return (0, Q.jsx)(e, {
        ...g,
        date: n && !isNaN(n.getTime()) ? n : void 0,
        baseDate: t?.baseDate,
        options: t,
      });
    }
    let _ = d;
    return (0, Q.jsx)(h === `automatic` ? l : c, { ...g, children: _ });
  };
}
var Fn = {
  variable: `value`,
  number: `n`,
  datetime: `date`,
  currency: `cost`,
  relativetime: `time`,
};
function In(e = {}, t) {
  return typeof e.name == `string` ? e.name : `_gt_${Fn[t] || `value`}_${e[`data-_gt`]?.id}`;
}
function Ln(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `data-_gt` in e &&
    typeof e[`data-_gt`] == `object` &&
    !!e[`data-_gt`] &&
    `transformation` in e[`data-_gt`] &&
    e[`data-_gt`]?.transformation === `variable`
  );
}
function Rn(e) {
  let t = e[`data-_gt`]?.variableType || `variable`;
  return {
    variableName: In(e, t),
    variableType: ot(t),
    injectionType: e[`data-_gt`]?.injectionType || `manual`,
    variableValue: (() => {
      if (e.value !== void 0) return e.value;
      if (e.date !== void 0) return e.date;
      if (e[`data-_gt-unformatted-value`] !== void 0) return e[`data-_gt-unformatted-value`];
      if (e.children !== void 0) return e.children;
    })(),
    variableOptions: (() => {
      let t = {
        ...(e.currency !== void 0 && { currency: e.currency }),
        ...(e.unit !== void 0 && { unit: e.unit }),
        ...(e.baseDate !== void 0 && { baseDate: e.baseDate }),
        ...(e.options !== void 0 && e.options),
      };
      return Object.keys(t).length
        ? t
        : typeof e[`data-_gt-variable-options`] == `string`
          ? JSON.parse(e[`data-_gt-variable-options`])
          : e[`data-_gt-variable-options`] || void 0;
    })(),
  };
}
function zn(e) {
  return e && e.props && e.props[`data-_gt`] ? e.props[`data-_gt`] : null;
}
function Bn(e, t, n) {
  let r = ``,
    i = null;
  return (
    typeof e == `number` && !i && n && (r = lt(e, Object.keys(n).filter(it), t)),
    r && !i && (i = n[r]),
    i
  );
}
function Vn({ renderVariable: e }) {
  return function ({ children: t, defaultLocale: n = `en`, enableI18n: r }) {
    let i = (t) => {
        let i = zn(t);
        if (Ln(t.props)) {
          let {
            variableType: i,
            variableValue: a,
            variableOptions: o,
            injectionType: s,
          } = Rn(t.props);
          return e({
            variableType: i,
            variableValue: a,
            variableOptions: o,
            locales: [n],
            enableI18n: r,
            injectionType: s,
          });
        }
        if (i?.transformation === `plural`) {
          let e = i.branches || {};
          return typeof t.props.n == `number`
            ? o(Bn(t.props.n, [n], e) ?? t.props.children)
            : t.props.children == null
              ? null
              : o(t.props.children);
        }
        if (i?.transformation === `branch`) {
          let { children: e, branch: n } = t.props,
            r = i.branches || {},
            a = n == null || n === `` ? void 0 : n.toString();
          return o(a && r[a] !== void 0 ? r[a] : e);
        }
        return i?.transformation === `fragment`
          ? Z.createElement(Z.Fragment, { key: t.props.key, children: o(t.props.children) })
          : t.props.children
            ? Z.cloneElement(t, { ...t.props, "data-_gt": void 0, children: o(t.props.children) })
            : Z.cloneElement(t, { ...t.props, "data-_gt": void 0 });
      },
      a = (e) => (Z.isValidElement(e) ? i(e) : e),
      o = (e) => (Array.isArray(e) ? Z.Children.map(e, a) : a(e));
    return o(t);
  };
}
function Hn({ renderVariable: e }) {
  let t = Vn({ renderVariable: e });
  function n({ sourceElement: e, targetElement: n, locales: i = [`en`], enableI18n: a }) {
    let { props: o } = e,
      s = o[`data-_gt`],
      c = s?.transformation,
      l = n.d,
      u = {};
    if (
      (l &&
        Object.entries(kn).forEach(([e, t]) => {
          l[e] && (u[t] = l[e]);
        }),
      c === `plural`)
    ) {
      let o = e.props.n;
      return typeof o == `number`
        ? r({
            source: Bn(o, i, s.branches || {}) ?? e.props.children,
            target: Bn(o, i, n.d?.b || {}) ?? n.c,
            locales: i,
            enableI18n: a,
          })
        : t({ children: e, defaultLocale: i[0], enableI18n: a });
    }
    if (c === `branch`) {
      let { branch: e, children: t } = o,
        c = e == null || e === `` ? void 0 : e.toString(),
        l = s.branches || {},
        u = n.d?.b || {};
      return r({
        source: c && l[c] !== void 0 ? l[c] : t,
        target: c && u[c] !== void 0 ? u[c] : n.c,
        locales: i,
        enableI18n: a,
      });
    }
    return c === `fragment` && n.c
      ? Z.createElement(Z.Fragment, {
          key: e.props.key,
          children: r({ source: o.children, target: n.c, locales: i, enableI18n: a }),
        })
      : o?.children && n?.c
        ? Z.cloneElement(e, {
            ...o,
            ...u,
            "data-_gt": void 0,
            children: r({ source: o.children, target: n.c, locales: i, enableI18n: a }),
          })
        : t({ children: e, defaultLocale: i[0], enableI18n: a });
  }
  function r({ source: r, target: i, locales: a = [`en`], enableI18n: o }) {
    if (i == null && r) return t({ children: r, defaultLocale: a[0], enableI18n: o });
    if (typeof i == `string`) return i;
    if (
      (Array.isArray(i) && !Array.isArray(r) && r && (r = [r]),
      Array.isArray(r) && Array.isArray(i))
    ) {
      let t = {},
        s = {},
        c = {},
        l = r.filter((e) => {
          if (Z.isValidElement(e)) {
            if (Ln(e.props)) {
              let {
                variableName: n,
                variableValue: r,
                variableOptions: i,
                injectionType: a,
              } = Rn(e.props);
              ((t[n] = r), (s[n] = i), (c[n] = a));
            } else return !0;
          }
          return !1;
        }),
        u = (e) =>
          l.find((t) => {
            let n = zn(t);
            return n?.id !== void 0 && n.id === e.i;
          }) || l.shift();
      return i.map((r, i) => {
        if (typeof r == `string`) return (0, Q.jsx)(Z.Fragment, { children: r }, `string_${i}`);
        if (ct(r))
          return (0, Q.jsx)(
            Z.Fragment,
            {
              children: e({
                variableType: r.v || `v`,
                variableValue: t[r.k],
                variableOptions: s[r.k],
                locales: a,
                enableI18n: o,
                injectionType: c[r.k] || `manual`,
              }),
            },
            `var_${i}`,
          );
        let l = u(r);
        return l
          ? (0, Q.jsx)(
              Z.Fragment,
              { children: n({ sourceElement: l, targetElement: r, locales: a, enableI18n: o }) },
              `element_${i}`,
            )
          : null;
      });
    }
    if (i && typeof i == `object` && !Array.isArray(i)) {
      let t = ct(i) ? `variable` : `element`;
      if (Z.isValidElement(r)) {
        if (t === `element`)
          return n({ sourceElement: r, targetElement: i, locales: a, enableI18n: o });
        if (Ln(r.props)) {
          let {
            variableValue: t,
            variableOptions: n,
            variableType: i,
            injectionType: s,
          } = Rn(r.props);
          return e({
            variableType: i,
            variableValue: t,
            variableOptions: n,
            locales: a,
            enableI18n: o,
            injectionType: s,
          });
        }
      }
    }
    return t({ children: r, defaultLocale: a[0], enableI18n: o });
  }
  return r;
}
function Un() {
  let e = at();
  return typeof e.isIdTaggingEnabled == `function` && e.isIdTaggingEnabled();
}
function Wn(...e) {
  if (!Un()) return;
  let t = dt(...e);
  return ((e[1].$_hash = t), t);
}
var Gn = { display: `contents` },
  Kn = globalThis.navigator?.product === `ReactNative`;
function qn(e) {
  if (e == null || typeof e == `boolean` || e === ``) return !0;
  if (Array.isArray(e)) return !e.some((e) => !qn(e));
  if ((0, Z.isValidElement)(e) && e.type === Z.Fragment) {
    let t = e.props.children;
    return t == null || qn(t);
  }
  return !1;
}
function Jn(e, t) {
  return Kn || !Un()
    ? e
    : (0, Z.isValidElement)(e) && typeof e.type == `string`
      ? (0, Z.cloneElement)(e, { "data-_gt-hash": t })
      : qn(e)
        ? e
        : (0, Z.createElement)(`span`, { "data-_gt-hash": t, style: Gn }, e);
}
function Yn({ renderDefaultChildren: e, renderTranslatedChildren: t }) {
  function n({
    taggedSourceChildren: e,
    targetJsxChildren: t,
    locale: n,
    defaultLocale: a,
    enableI18n: o,
    shouldTranslate: s,
    hash: c,
  }) {
    let l =
      !s || t == null
        ? r({ taggedSourceChildren: e, defaultLocale: a, enableI18n: o })
        : i({ taggedSourceChildren: e, targetJsxChildren: t, locales: [n, a], enableI18n: o });
    return c ? Jn(l, c) : l;
  }
  function r({ taggedSourceChildren: t, defaultLocale: n, enableI18n: r }) {
    return e({ children: t, defaultLocale: n, enableI18n: r });
  }
  function i({ taggedSourceChildren: e, targetJsxChildren: n, locales: r, enableI18n: i }) {
    return t({ source: e, target: n, locales: r, enableI18n: i });
  }
  return n;
}
function Xn(e) {
  let t = Pn(e),
    n = Vn({ renderVariable: t }),
    r = Hn({ renderVariable: t });
  return {
    renderVariable: t,
    renderDefaultChildren: n,
    renderTranslatedChildren: r,
    renderPreparedT: Yn({ renderDefaultChildren: n, renderTranslatedChildren: r }),
  };
}
function Zn() {
  let e = Rt();
  return e ? e.locale : Zt().getLocale();
}
function Qn() {
  let e = Rt();
  return e ? e.enableI18n : Zt().getEnableI18n();
}
function $n() {
  return (0, Z.useMemo)(() => at().getDefaultLocale(), []);
}
function er() {
  let e = Zn();
  return { locale: e, shouldTranslate: Qn() && at().requiresTranslation(e) };
}
function tr() {
  return Rt()?.i18nStore || zt();
}
function nr() {
  return Rt()?.translationsSnapshot || {};
}
var rr = () => {};
function ir() {
  return rr;
}
var ar = ir,
  or = ir,
  sr = () => 0;
function cr(e = [], t, n) {
  let r = nr(),
    i = tr(),
    a = or(n),
    o = (0, Z.useRef)(null);
  return (
    (o.current ??= new Set()),
    lr(e, o, t, n),
    (0, Z.useCallback)(
      (e) => (Jt(e), i.getTranslateSnapshot(e, r)),
      [i, r, a, !1, sr(o, i.subscribeToTranslationEvents, Jt)],
    )
  );
}
function lr(e, t, n, r) {
  let i = tr(),
    a = nr(),
    o = (0, Z.useMemo)(() => e?.length > 0 && r && !1, [e, r, !1]),
    s = (0, Z.useMemo)(
      () =>
        o
          ? e.map(({ message: e, ...t }) => {
              let r = t.$locale ?? n,
                i = { locale: r, message: e, options: st(r, t, `ICU`) };
              return [i, Jt(i)];
            })
          : [],
      [n, o, e],
    );
  (o &&
    s.forEach(([, e]) => {
      t.current.add(e);
    }),
    (0, Z.useEffect)(() => {
      o && s.filter(([e]) => i.getTranslateSnapshot(e, a) == null).forEach(([e]) => i.translate(e));
    }, [o, i, s, a]));
}
function ur(e) {
  let { locale: t, shouldTranslate: n } = er(),
    r = $n(),
    i = cr(e, t, n);
  return (0, Z.useCallback)(
    (e, a = {}) => {
      let o = st(a.$locale ?? t, a, `ICU`);
      return rt(
        n
          ? {
              source: e,
              target: i({ locale: o.$locale, message: e, options: o }),
              options: o,
              sourceLocale: r,
            }
          : { options: o, source: e, sourceLocale: r },
      );
    },
    [r, t, n, i],
  );
}
function dr(e) {
  let t = ur(e);
  return (0, Z.useCallback)(
    (e, n = {}) => {
      if (e == null) return e;
      let r = An(e) ?? {};
      return jn(r) ? t(r.$_source, r) : t(e, n);
    },
    [t],
  );
}
function fr({
  _enableI18n: e,
  _locale: t,
  children: n,
  currency: r = `USD`,
  options: i = {},
  locales: a = [],
}) {
  let o = Nn({ locale: t, enableI18n: e, localesProp: a }),
    s = at().getGTClass();
  if (n == null) return null;
  let c = typeof n == `string` ? parseFloat(n) : n;
  return s.formatCurrency(c, r, { locales: o, ...i });
}
function pr({ _enableI18n: e, _locale: t, ...n }) {
  return fr({ ...n, _enableI18n: e ?? Qn(), _locale: t ?? Zn() });
}
function mr(e) {
  return (0, Q.jsx)(pr, { ...e });
}
((pr._gtt = `variable-currency-automatic`), (mr._gtt = `variable-currency`));
function hr({ _enableI18n: e, _locale: t, children: n, options: r = {}, locales: i = [] }) {
  let a = Nn({ locale: t, enableI18n: e, localesProp: i }),
    o = at().getGTClass();
  return n == null
    ? null
    : o.formatDateTime(n, { locales: a, ...r }).replace(/[\u200F\u202B\u202E]/g, ``);
}
function gr({ _enableI18n: e, _locale: t, ...n }) {
  return hr({ ...n, _enableI18n: e ?? Qn(), _locale: t ?? Zn() });
}
function _r(e) {
  return (0, Q.jsx)(gr, { ...e });
}
((gr._gtt = `variable-datetime-automatic`), (_r._gtt = `variable-datetime`));
function vr({ _enableI18n: e, _locale: t, children: n, options: r = {}, locales: i = [] }) {
  let a = Nn({ locale: t, enableI18n: e, localesProp: i }),
    o = at().getGTClass();
  if (n == null) return null;
  let s = typeof n == `string` ? parseFloat(n) : n;
  return o.formatNum(s, { locales: a, ...r });
}
function yr({ _enableI18n: e, _locale: t, ...n }) {
  return vr({ ...n, _enableI18n: e ?? Qn(), _locale: t ?? Zn() });
}
function br(e) {
  return (0, Q.jsx)(yr, { ...e });
}
((yr._gtt = `variable-number-automatic`), (br._gtt = `variable-number`));
function xr({
  _enableI18n: e,
  _locale: t,
  date: n,
  children: r,
  value: i,
  unit: a,
  baseDate: o,
  locales: s = [],
  options: c = {},
}) {
  let l = Nn({ locale: t, enableI18n: e, localesProp: s }),
    u = at().getGTClass(),
    d = n ?? r;
  return i !== void 0 && a
    ? u.formatRelativeTime(i, a, {
        locales: l,
        numeric: c.numeric,
        style: c.style,
        localeMatcher: c.localeMatcher,
      })
    : d == null
      ? null
      : u.formatRelativeTimeFromDate(d, {
          locales: l,
          baseDate: o ?? new Date(),
          numeric: c.numeric,
          style: c.style,
          localeMatcher: c.localeMatcher,
        });
}
function Sr({ _enableI18n: e, _locale: t, ...n }) {
  return xr({ ...n, _enableI18n: e ?? Qn(), _locale: t ?? Zn() });
}
function Cr(e) {
  return (0, Q.jsx)(Sr, { ...e });
}
((Sr._gtt = `variable-relativetime-automatic`), (Cr._gtt = `variable-relativetime`));
function wr({ children: e }) {
  return e;
}
function Tr({ children: e }) {
  return wr({ children: e });
}
function Er({ children: e }) {
  return wr({ children: e });
}
((Tr._gtt = `variable-variable`), (Er._gtt = `variable-variable-automatic`));
function Dr(e) {
  let t = tr(),
    n = nr();
  return (
    ar(),
    (0, Z.useSyncExternalStore)(
      (n) => t.subscribeToTranslate(e, n),
      () => t.getTranslateSnapshot(e, n),
      () => t.getTranslateSnapshot(e, n),
    )
  );
}
var {
  renderVariable: Or,
  renderDefaultChildren: kr,
  renderTranslatedChildren: Ar,
  renderPreparedT: jr,
} = Xn({
  Currency: mr,
  GtInternalCurrency: pr,
  DateTime: _r,
  GtInternalDateTime: gr,
  Num: br,
  GtInternalNum: yr,
  RelativeTime: Cr,
  GtInternalRelativeTime: Sr,
  Var: Tr,
  GtInternalVar: Er,
});
function Mr(e, t = 0) {
  let n = t,
    r = (e) => {
      let { type: t, props: r } = e;
      n += 1;
      let i = { id: n, injectionType: `manual` },
        a;
      try {
        a = typeof t == `function` ? t._gtt : void 0;
      } catch {}
      if (a) {
        let e = a.split(`-`);
        if (
          ((e[1] === `automatic` || e[2] === `automatic`) && (i.injectionType = `automatic`),
          e[0] === `translate` && (e[0] = `fragment`),
          e[0] === `variable` && (i.variableType = e?.[1] || `variable`),
          e[0] === `plural`)
        ) {
          let e = Object.entries(r).reduce((e, [t, r]) => (it(t) && (e[t] = Mr(r, n)), e), {});
          Object.keys(e).length && (i.branches = e);
        }
        if (e[0] === `branch`) {
          let { children: e, branch: t, ...a } = r,
            o = Object.fromEntries(Object.entries(a).filter(([e]) => !e.startsWith(`data-`))),
            s = Object.entries(o).reduce((e, [t, r]) => ((e[t] = Mr(r, n)), e), {});
          Object.keys(s).length && (i.branches = s);
        }
        i.transformation = e[0];
      }
      return i;
    };
  function i(e) {
    let { props: t } = e,
      n = r(e),
      i = { ...t, "data-_gt": n };
    return (
      t.children && !n.variableType && (i.children = o(t.children)),
      e.type === Z.Fragment && (i[`data-_gt`].transformation = `fragment`),
      Z.cloneElement(e, i)
    );
  }
  function a(e) {
    return (0, Z.isValidElement)(e) ? i(e) : e;
  }
  function o(e) {
    return Array.isArray(e) ? Z.Children.map(e, a) : a(e);
  }
  return o(e);
}
function Nr(e) {
  return Ir(e, 0);
}
function Pr(e, t) {
  let { type: n, props: r } = e,
    i = Lr(n);
  if (typeof r != `object` || !r) return e;
  if (i) {
    let { componentType: n, injectionType: a } = i;
    if (n === `variable`) return e;
    if (n === `branch`)
      return (0, Z.cloneElement)(e, {
        ...Object.entries(r).reduce(
          (e, [n, r]) => ((e[n] = n !== `branch` && !n.startsWith(`data-`) ? Fr(r, t) : r), e),
          {},
        ),
      });
    if (n === `plural`)
      return (0, Z.cloneElement)(e, {
        ...Object.entries(r).reduce(
          (e, [n, r]) => ((e[n] = it(n) || n === `children` ? Fr(r, t) : r), e),
          {},
        ),
      });
    if (n === `derive`)
      return (0, Z.cloneElement)(e, {
        ...r,
        ...(`children` in r && { children: Ir(r.children, t + 1) }),
      });
    if (n === `translate` && a === `automatic` && t > 0)
      return `children` in r ? Ir(r.children, t) : void 0;
    n === `translate` && a === `automatic` && console.warn(Rr);
  }
  return (0, Z.cloneElement)(e, { ...r, ...(`children` in r && { children: Ir(r.children, t) }) });
}
function Fr(e, t) {
  return (0, Z.isValidElement)(e) ? Pr(e, t) : e;
}
function Ir(e, t) {
  return Array.isArray(e) ? Z.Children.map(e, (e) => Fr(e, t)) : Fr(e, t);
}
function Lr(e) {
  let t = typeof e == `function` && `_gtt` in e ? e._gtt : void 0;
  if (t == null || typeof t != `string`) return;
  let n = t.split(`-`);
  return {
    componentType: n[0],
    injectionType: n[1] === `automatic` || n[2] === `automatic` ? `automatic` : `manual`,
  };
}
var Rr = `'@generaltranslation/react-core Warning: A <_T> component was found injected outside of a <Derive> boundary. This may affect translation resolution for this component.`;
function zr(e) {
  return Z.isValidElement(e);
}
var Br = (e) => {
    if (!e) return ``;
    let { type: t, props: n } = e;
    if (t && typeof t == `function`) {
      if (`displayName` in t && typeof t.displayName == `string` && t.displayName)
        return t.displayName;
      if (`name` in t && typeof t.name == `string` && t.name) return t.name;
    }
    return t && typeof t == `string`
      ? t
      : n.href
        ? `a`
        : n[`data-_gt`]?.id
          ? `C${n[`data-_gt`].id}`
          : `function`;
  },
  Vr = (e, t, n) => {
    let r = Object.entries(kn).reduce((e, [n, r]) => {
      let i = t[r];
      return (typeof i == `string` && (e[n] = i), e);
    }, {});
    if ((e === `plural` || e === `branch`) && n) {
      let t = {};
      (Object.entries(n).forEach(([e, n]) => {
        t[e] = Wr(n);
      }),
        (r = { ...r, b: t, t: e === `plural` ? `p` : `b` }));
    }
    return Object.keys(r).length ? r : void 0;
  },
  Hr = (e) => {
    let { props: t } = e,
      n = { t: Br(e) };
    if (t[`data-_gt`]) {
      let e = t[`data-_gt`],
        r = e.transformation;
      if (r === `variable`) {
        let n = e.variableType || `variable`,
          r = In(t, n),
          i = ot(n);
        return { i: e.id, k: r, v: i };
      }
      ((n.i = e.id), (n.d = Vr(r, t, e.branches)));
    }
    return (t.children && (n.c = Wr(t.children)), n);
  },
  Ur = (e) => (zr(e) ? Hr(e) : typeof e == `number` ? e.toString() : e);
function Wr(e) {
  return Array.isArray(e) ? e.map(Ur) : Ur(e);
}
function Gr({ sourceChildren: e, params: t, locale: n }) {
  let r = Kr(e),
    i = qr(r),
    a = Jr({ options: Yr(t), locale: n });
  return (Wn(i, a), { taggedSourceChildren: r, sourceJsxChildren: i, targetOptions: a });
}
function Kr(e) {
  return Mr(Nr(e));
}
function qr(e) {
  return Wr(e);
}
function Jr({ options: e, locale: t }) {
  return { ...e, $locale: t };
}
function Yr(e) {
  return {
    ...e,
    $format: `JSX`,
    $context: e.$context ?? e.context,
    $id: e.$id ?? e.id,
    $_hash: e.$_hash ?? e._hash,
    $maxChars: e.$maxChars ?? e.maxChars,
    $requiresReview: e.$requiresReview ?? e.requiresReview,
  };
}
function Xr({ sourceChildren: e, params: t, _locale: n, _enableI18n: r }) {
  let i = Zn(),
    a = Qn(),
    o = $n(),
    s = n ?? i,
    c = r ?? a;
  return {
    defaultLocale: o,
    enableI18n: c,
    locale: s,
    shouldTranslate: c && at().requiresTranslation(s),
    ...(0, Z.useMemo)(() => Gr({ sourceChildren: e, params: t, locale: s }), [s, t, e]),
  };
}
function Zr(e) {
  return Qr(e);
}
Zr._gtt = `translate-client`;
function Qr({ children: e, _locale: t, _enableI18n: n, _renderPreparedT: r = jr, ...i }) {
  let {
      defaultLocale: a,
      locale: o,
      enableI18n: s,
      targetOptions: c,
      taggedSourceChildren: l,
      sourceJsxChildren: u,
      shouldTranslate: d,
    } = Xr({ sourceChildren: e, params: i, _locale: t, _enableI18n: n }),
    f = Dr({ locale: o, message: u, options: c }),
    p = (0, Z.useRef)(null),
    m = r({
      taggedSourceChildren: l,
      targetJsxChildren: f,
      locale: o,
      defaultLocale: a,
      enableI18n: s,
      shouldTranslate: d,
      hash: c.$_hash,
    });
  return ((p.current = m), m);
}
var $ = n();
function $r() {
  let e = (0, $.c)(14),
    t = fn(ni),
    n = sn(),
    [r, i] = (0, Z.useState)(null),
    [a, o] = (0, Z.useState)(!1),
    s;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = J(`thread-notifications`)), (e[0] = s))
    : (s = e[0]);
  let c =
      r ??
      `System alerts when a thread finishes, fails, or needs input or approval. Applies to this device while T3 Code is open.`,
    l;
  e[1] === n
    ? (l = e[2])
    : ((l = async (e) => {
        if (
          e === `off` ||
          e === `notifications` ||
          e === `sound` ||
          e === `notifications-and-sound`
        ) {
          if ((i(null), Tt(e) && At(), jt(e))) {
            if (typeof Notification > `u` || !window.isSecureContext) {
              i(
                `Notifications need a supported browser over HTTPS, or the desktop app. Sound only is still available.`,
              );
              return;
            }
            o(!0);
            let e = await K(ti);
            if ((o(!1), e._tag === `Failure`)) {
              i(`Notifications are unavailable in this browser. Sound only is still available.`);
              return;
            }
            if (e.value !== `granted`) {
              i(
                `Allow notifications in your browser or system settings, then choose this option again. Sound only is still available.`,
              );
              return;
            }
          }
          n({ notificationMode: e });
        }
      }),
      (e[1] = n),
      (e[2] = l));
  let u = xt[t],
    d;
  e[3] === u
    ? (d = e[4])
    : ((d = (0, Q.jsx)(Se, {
        size: `sm`,
        className: `w-full sm:w-56`,
        "aria-label": `Thread notifications`,
        children: (0, Q.jsx)(be, { children: u }),
      })),
      (e[3] = u),
      (e[4] = d));
  let f;
  e[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Q.jsx)(xe, {
        align: `end`,
        alignItemWithTrigger: !1,
        children: Object.entries(xt).map(ei),
      })),
      (e[5] = f))
    : (f = e[5]);
  let p;
  e[6] !== t || e[7] !== a || e[8] !== l || e[9] !== d
    ? ((p = (0, Q.jsxs)(Ce, { value: t, disabled: a, onValueChange: l, children: [d, f] })),
      (e[6] = t),
      (e[7] = a),
      (e[8] = l),
      (e[9] = d),
      (e[10] = p))
    : (p = e[10]);
  let m;
  return (
    e[11] !== c || e[12] !== p
      ? ((m = (0, Q.jsx)(Y, { ...s, description: c, control: p })),
        (e[11] = c),
        (e[12] = p),
        (e[13] = m))
      : (m = e[13]),
    m
  );
}
function ei(e) {
  let [t, n] = e;
  return (0, Q.jsx)(q, { hideIndicator: !0, value: t, children: n }, t);
}
function ti() {
  return Notification.requestPermission();
}
function ni(e) {
  return e.notificationMode;
}
function ri() {
  let e = (0, $.c)(7),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = { target: `version`, onError: ii }), (e[0] = t))
    : (t = e[0]);
  let { copyToClipboard: n } = ke(t),
    r;
  e[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, Q.jsx)(`span`, { children: `Version` })), (e[1] = r))
    : (r = e[1]);
  let i;
  e[2] === n
    ? (i = e[3])
    : ((i = (0, Q.jsx)(s, {
        render: (0, Q.jsx)(j, {
          tone: `muted`,
          "aria-label": `Copy version ${me}`,
          onClick: () => n(me, void 0),
          children: me,
        }),
      })),
      (e[2] = n),
      (e[3] = i));
  let a;
  e[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, Q.jsx)(N, { children: `Copy version` })), (e[4] = a))
    : (a = e[4]);
  let o;
  return (
    e[5] === i
      ? (o = e[6])
      : ((o = (0, Q.jsxs)(`span`, {
          className: `inline-flex items-baseline gap-2`,
          children: [
            r,
            (0, Q.jsx)(`code`, {
              className: `text-2xs font-medium`,
              children: (0, Q.jsxs)(I, { children: [i, a] }),
            }),
          ],
        })),
        (e[5] = i),
        (e[6] = o)),
    o
  );
}
function ii(e) {
  Ae.add(Re({ type: `error`, title: `Could not copy version`, description: e.message }));
}
var ai = [
  {
    label: `iPhone and iPad`,
    store: `App Store`,
    url: `https://apps.apple.com/us/app/t3-code-remote-claude-more/id6787819824`,
    Icon: Ze,
  },
  {
    label: `Android`,
    store: `Google Play`,
    url: `https://play.google.com/store/apps/details?id=com.t3tools.t3code`,
    Icon: Qe,
  },
];
function oi() {
  let e = (0, $.c)(2),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = J(`mobile-app`)), (e[0] = t))
    : (t = e[0]);
  let n;
  return (
    e[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, Q.jsx)(Y, {
          ...t,
          description: `Connect to your server from your phone or tablet.`,
          control: (0, Q.jsx)(`div`, {
            className: `flex items-center gap-2`,
            children: ai.map(si),
          }),
        })),
        (e[1] = n))
      : (n = e[1]),
    n
  );
}
function si(e) {
  let { label: t, store: n, url: r, Icon: i } = e;
  return (0, Q.jsxs)(
    ye,
    {
      children: [
        (0, Q.jsxs)(ve, {
          render: (0, Q.jsx)(k, { size: `sm`, variant: `outline` }),
          children: [(0, Q.jsx)(i, {}), t],
        }),
        (0, Q.jsx)(_e, {
          align: `end`,
          children: (0, Q.jsxs)(`div`, {
            className: `flex flex-col items-center gap-3`,
            children: [
              (0, Q.jsx)(ge, { children: n }),
              (0, Q.jsx)(`p`, {
                className: `text-xs text-muted-foreground`,
                children: `Scan with your phone camera.`,
              }),
              (0, Q.jsx)(`div`, {
                className: `rounded-lg bg-white p-1.5`,
                children: (0, Q.jsx)(yn, {
                  value: r,
                  size: 128,
                  level: `M`,
                  marginSize: 1,
                  title: `${n} link`,
                }),
              }),
              (0, Q.jsxs)(k, {
                size: `sm`,
                variant: `outline`,
                render: (0, Q.jsx)(`a`, { href: r, target: `_blank`, rel: `noreferrer noopener` }),
                children: [`Open `, n],
              }),
            ],
          }),
        }),
      ],
    },
    n,
  );
}
function ci() {
  let e = (0, $.c)(22),
    t = fn(),
    { targets: n } = gn(),
    r;
  e[0] === n ? (r = e[1]) : ((r = n.map(li).join(`,`)), (e[0] = n), (e[1] = r));
  let i = r,
    a = (0, Z.useRef)(!1),
    o = sn(),
    s;
  e[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = [`threadTitleInstructions`]), (e[2] = s))
    : (s = e[2]);
  let c = un(s),
    l,
    u;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = [`threadTitleInstructions`]),
      (u = J(`thread-title-instructions`)),
      (e[3] = l),
      (e[4] = u))
    : ((l = e[3]), (u = e[4]));
  let d;
  e[5] !== c || e[6] !== t.threadTitleInstructions || e[7] !== o
    ? ((d =
        c || t.threadTitleInstructions !== ``
          ? (0, Q.jsx)(X, {
              label: `thread title instructions`,
              onClick: () => o({ threadTitleInstructions: `` }),
            })
          : null),
      (e[5] = c),
      (e[6] = t.threadTitleInstructions),
      (e[7] = o),
      (e[8] = d))
    : (d = e[8]);
  let f = `${i}:${c}:${t.threadTitleInstructions}`,
    p;
  e[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = () => {
        a.current = !0;
      }),
      (e[9] = p))
    : (p = e[9]);
  let m = c ? `` : t.threadTitleInstructions,
    h = c
      ? `Mixed. Enter instructions to apply to all selected targets.`
      : `Keep titles to a few words. Lead with the main subject.`,
    g;
  e[10] !== c || e[11] !== t.threadTitleInstructions || e[12] !== o
    ? ((g = (e) => {
        let n = e.target.value.trim();
        (a.current && (c || n !== t.threadTitleInstructions) && o({ threadTitleInstructions: n }),
          (a.current = !1));
      }),
      (e[10] = c),
      (e[11] = t.threadTitleInstructions),
      (e[12] = o),
      (e[13] = g))
    : (g = e[13]);
  let _;
  e[14] !== f || e[15] !== m || e[16] !== h || e[17] !== g
    ? ((_ = (0, Q.jsx)(`div`, {
        className: `mt-3 max-w-2xl pb-3.5`,
        children: (0, Q.jsx)(
          Ue,
          {
            "aria-label": `Thread title instructions`,
            onChange: p,
            rows: 4,
            defaultValue: m,
            placeholder: h,
            onBlur: g,
          },
          f,
        ),
      })),
      (e[14] = f),
      (e[15] = m),
      (e[16] = h),
      (e[17] = g),
      (e[18] = _))
    : (_ = e[18]);
  let v;
  return (
    e[19] !== _ || e[20] !== d
      ? ((v = (0, Q.jsx)(Y, {
          serverScoped: !0,
          settingKeys: l,
          ...u,
          description: `Appended to the prompt for new and regenerated thread titles.`,
          resetAction: d,
          children: _,
        })),
        (e[19] = _),
        (e[20] = d),
        (e[21] = v))
      : (v = e[21]),
    v
  );
}
function li(e) {
  return `${e.environmentId}:${e.projectId}`;
}
function ui(e, t) {
  let n = e.findIndex((e) => L(e, t));
  return n === -1 ? { adopt: !0 } : { adopt: !1, pending: e.slice(n + 1) };
}
function di(e, t, n) {
  let r = e
    .map((e, t) => ({ index: t, wake: $e(e, n)?.snoozedUntil ?? null }))
    .toSorted((e, t) =>
      e.wake === t.wake ? 0 : e.wake === null ? 1 : t.wake === null || e.wake < t.wake ? -1 : 1,
    );
  return { presets: r.map(({ index: t }) => e[t]), keys: r.map(({ index: e }) => t[e]) };
}
var fi = { minutes: 1, hours: 60, days: 1440 },
  pi = { minutes: `minutes`, hours: `hours`, days: `days` },
  mi = { minutes: `minute`, hours: `hour`, days: `day` },
  hi = {
    after: `In`,
    today: `Today`,
    tomorrow: `Tomorrow`,
    monday: `Monday`,
    tuesday: `Tuesday`,
    wednesday: `Wednesday`,
    thursday: `Thursday`,
    friday: `Friday`,
    saturday: `Saturday`,
    sunday: `Sunday`,
  },
  gi = [`after`, ...v.literals],
  _i = [
    ...f,
    { kind: `after`, minutes: 30 },
    { kind: `at`, day: `saturday`, time: `09:00` },
    { kind: `after`, minutes: 1440 },
  ];
function vi(e) {
  return e % fi.days === 0
    ? { amount: e / fi.days, unit: `days` }
    : e % fi.hours === 0
      ? { amount: e / fi.hours, unit: `hours` }
      : { amount: e, unit: `minutes` };
}
function yi(e) {
  let t = new Set(e.map(tt));
  return _i.find((e) => !t.has(tt(e))) ?? { kind: `after`, minutes: 60 };
}
function bi(e, t) {
  let n = (e) => e.map(tt).toSorted();
  return L(n(e), n(t));
}
var xi = b(v);
function Si(e, t, n) {
  return t === `after`
    ? e.kind === `after`
      ? e
      : { kind: `after`, minutes: n.minutes }
    : xi(t)
      ? { kind: `at`, day: t, time: e.kind === `at` ? e.time : n.time }
      : null;
}
function Ci() {
  let e = (0, $.c)(47),
    t = fn(),
    n = sn(),
    r = t.snoozePresets,
    i = `${kt()}Z`,
    a;
  e[0] === i ? (a = e[1]) : ((a = new Date(i)), (e[0] = i), (e[1] = a));
  let o = a,
    s;
  e[2] !== o || e[3] !== r
    ? ((s = () => di(r, r.map(wi), o)), (e[2] = o), (e[3] = r), (e[4] = s))
    : (s = e[4]);
  let [c, l] = (0, Z.useState)(s),
    { presets: u, keys: d } = c,
    [p, m] = (0, Z.useState)(r.length),
    [h, g] = (0, Z.useState)(r),
    _;
  e[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = [`snoozePresets`]), (e[5] = _))
    : (_ = e[5]);
  let v = un(_),
    y;
  e[6] === Symbol.for(`react.memo_cache_sentinel`) ? ((y = []), (e[6] = y)) : (y = e[6]);
  let [b, x] = (0, Z.useState)(y),
    S;
  e[7] === p
    ? (S = e[8])
    : ((S = (e) => (m(p + e), Array.from({ length: e }, (e, t) => p + t))), (e[7] = p), (e[8] = S));
  let C = S;
  if (!L(h, r)) {
    g(r);
    let e = ui(b, r);
    e.adopt ? (x([]), l(di(r, C(r.length), o))) : x(e.pending);
  }
  let w;
  e[9] !== d || e[10] !== v || e[11] !== u || e[12] !== n
    ? ((w = (e, t) => {
        let r = t === void 0 ? d : t;
        (v || !L(e, u)) &&
          (l({ presets: e, keys: r }),
          x((t) => [...t, e]),
          n(
            { snoozePresets: e },
            {
              onFailed: () => {
                (x([]), g(null));
              },
            },
          ));
      }),
      (e[9] = d),
      (e[10] = v),
      (e[11] = u),
      (e[12] = n),
      (e[13] = w))
    : (w = e[13]);
  let T = w,
    E;
  e[14] !== u || e[15] !== T
    ? ((E = (e, t) => T(u.map((n, r) => (r === e ? t : n)))), (e[14] = u), (e[15] = T), (e[16] = E))
    : (E = e[16]);
  let D = E,
    O,
    k;
  e[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = [`snoozePresets`]), (k = J(`snooze-options`)), (e[17] = O), (e[18] = k))
    : ((O = e[17]), (k = e[18]));
  let A;
  e[19] !== C || e[20] !== v || e[21] !== o || e[22] !== u || e[23] !== T
    ? ((A =
        !v && bi(u, f)
          ? null
          : (0, Q.jsx)(X, {
              label: `snooze options`,
              onClick: () => {
                let e = di(f, C(f.length), o);
                T(e.presets, e.keys);
              },
            })),
      (e[19] = C),
      (e[20] = v),
      (e[21] = o),
      (e[22] = u),
      (e[23] = T),
      (e[24] = A))
    : (A = e[24]);
  let j;
  e[25] !== d || e[26] !== u || e[27] !== T
    ? ((j = (e) =>
        T(
          u.filter((t, n) => n !== e),
          d.filter((t, n) => n !== e),
        )),
      (e[25] = d),
      (e[26] = u),
      (e[27] = T),
      (e[28] = j))
    : (j = e[28]);
  let M;
  e[29] !== C || e[30] !== d || e[31] !== u || e[32] !== T
    ? ((M = () => T([...u, yi(u)], [...d, ...C(1)])),
      (e[29] = C),
      (e[30] = d),
      (e[31] = u),
      (e[32] = T),
      (e[33] = M))
    : (M = e[33]);
  let N;
  e[34] === o
    ? (N = e[35])
    : ((N = () => l((e) => di(e.presets, e.keys, o))), (e[34] = o), (e[35] = N));
  let P;
  e[36] !== d ||
  e[37] !== u ||
  e[38] !== D ||
  e[39] !== t.timestampFormat ||
  e[40] !== j ||
  e[41] !== M ||
  e[42] !== N
    ? ((P = (0, Q.jsx)(Ti, {
        presets: u,
        keys: d,
        timestampFormat: t.timestampFormat,
        onChange: D,
        onRemove: j,
        onAdd: M,
        onSettle: N,
      })),
      (e[36] = d),
      (e[37] = u),
      (e[38] = D),
      (e[39] = t.timestampFormat),
      (e[40] = j),
      (e[41] = M),
      (e[42] = N),
      (e[43] = P))
    : (P = e[43]);
  let F;
  return (
    e[44] !== A || e[45] !== P
      ? ((F = (0, Q.jsx)(Y, {
          serverScoped: !0,
          settingKeys: O,
          ...k,
          description: `Choices in every snooze menu, listed soonest first. Weekdays mean the next one after today.`,
          resetAction: A,
          children: P,
        })),
        (e[44] = A),
        (e[45] = P),
        (e[46] = F))
      : (F = e[46]),
    F
  );
}
function wi(e, t) {
  return t;
}
function Ti(e) {
  let t = (0, $.c)(29),
    n = `${kt()}Z`,
    r,
    i,
    s,
    c,
    l;
  if (t[0] !== e || t[1] !== n) {
    let a = new Date(n),
      u;
    t[7] === e.timestampFormat
      ? (u = t[8])
      : ((u = (t) => He(t.toISOString(), e.timestampFormat)),
        (t[7] = e.timestampFormat),
        (t[8] = u));
    let d = u,
      f = new Set(),
      p = new Set(),
      m = e.presets.map((e) => {
        let t = $e(e, a, d);
        return t === null
          ? { tone: `muted`, text: `Passed for today` }
          : f.has(t.id)
            ? { tone: `muted`, text: `Duplicate of an option above` }
            : p.has(t.snoozedUntil)
              ? { tone: `muted`, text: `Same time as an option above` }
              : (f.add(t.id),
                p.add(t.snoozedUntil),
                { tone: `menu`, label: t.label, when: t.whenLabel });
      }),
      h = et(a, { presets: e.presets, formatTime: d }),
      g = new Set(h.map(Di).filter(Ei)),
      _ = h.map((e) => (g.has(e.label) ? `${e.label} ${e.whenLabel}` : e.label));
    ((s = `flex flex-col gap-1.5 pt-3 pb-2`),
      t[9] === e
        ? (c = t[10])
        : ((c = (t) => {
            let n = t.currentTarget,
              r = t.relatedTarget;
            n.contains(r) ||
              (r instanceof Element && r.closest(`[data-slot="select-popup"]`)) ||
              queueMicrotask(() => {
                n.contains(document.activeElement) || e.onSettle();
              });
          }),
          (t[9] = e),
          (t[10] = c)),
      (l = e.presets.map((t, n) => {
        let r = m[n];
        return (0, Q.jsxs)(
          `div`,
          {
            role: `group`,
            "aria-label": `Snooze option ${n + 1}`,
            className: `flex flex-wrap items-center gap-2`,
            children: [
              (0, Q.jsx)(Oi, { preset: t, onChange: (t) => e.onChange(n, t) }),
              (0, Q.jsxs)(`div`, {
                className: `ml-auto flex min-w-0 items-center gap-2 text-xs text-muted-foreground`,
                children: [
                  r.tone === `menu`
                    ? (0, Q.jsxs)(`span`, {
                        className: `truncate`,
                        children: [
                          (0, Q.jsx)(`span`, { className: `text-foreground`, children: r.label }),
                          (0, Q.jsx)(`span`, { className: `ps-2 tabular-nums`, children: r.when }),
                        ],
                      })
                    : (0, Q.jsx)(`span`, { className: `truncate`, children: r.text }),
                  (0, Q.jsx)(k, {
                    variant: `ghost-muted`,
                    size: `icon-sm`,
                    "aria-label": `Remove snooze option ${n + 1}`,
                    onClick: () => e.onRemove(n),
                    children: (0, Q.jsx)(o, {}),
                  }),
                ],
              }),
            ],
          },
          e.keys[n],
        );
      })),
      (r = `text-xs text-muted-foreground`),
      (i = _.length === 0 ? `Menus offer only Custom…` : `Menu now: ${_.join(` · `)}`),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = s),
      (t[5] = c),
      (t[6] = l));
  } else ((r = t[2]), (i = t[3]), (s = t[4]), (c = t[5]), (l = t[6]));
  let u;
  t[11] !== r || t[12] !== i
    ? ((u = (0, Q.jsx)(`p`, { className: r, children: i })), (t[11] = r), (t[12] = i), (t[13] = u))
    : (u = t[13]);
  let d = e.presets.length >= 8,
    f;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Q.jsx)(a, {})), (t[14] = f))
    : (f = t[14]);
  let p;
  t[15] !== e.onAdd || t[16] !== d
    ? ((p = (0, Q.jsxs)(k, {
        variant: `ghost-muted`,
        size: `compact`,
        disabled: d,
        onClick: e.onAdd,
        children: [f, `Add option`],
      })),
      (t[15] = e.onAdd),
      (t[16] = d),
      (t[17] = p))
    : (p = t[17]);
  let m;
  t[18] === e.presets.length
    ? (m = t[19])
    : ((m =
        e.presets.length >= 8
          ? (0, Q.jsxs)(`span`, {
              className: `ps-2 text-xs text-muted-foreground`,
              children: [`Up to `, 8, ` options`],
            })
          : null),
      (t[18] = e.presets.length),
      (t[19] = m));
  let h;
  t[20] !== m || t[21] !== p
    ? ((h = (0, Q.jsxs)(`div`, { children: [p, m] })), (t[20] = m), (t[21] = p), (t[22] = h))
    : (h = t[22]);
  let g;
  return (
    t[23] !== h || t[24] !== s || t[25] !== c || t[26] !== l || t[27] !== u
      ? ((g = (0, Q.jsxs)(`div`, { className: s, onBlur: c, children: [l, u, h] })),
        (t[23] = h),
        (t[24] = s),
        (t[25] = c),
        (t[26] = l),
        (t[27] = u),
        (t[28] = g))
      : (g = t[28]),
    g
  );
}
function Ei(e, t, n) {
  return n.indexOf(e) !== t;
}
function Di(e) {
  return e.label;
}
function Oi(e) {
  let t = (0, $.c)(16),
    { preset: n, onChange: r } = e,
    i = n.kind === `after` ? `after` : n.day,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = { minutes: 60, time: `09:00` }), (t[0] = a))
    : (a = t[0]);
  let [o, s] = (0, Z.useState)(a),
    c;
  t[1] !== o || t[2] !== r || t[3] !== n
    ? ((c = (e) => {
        let t = e === null ? null : Si(n, e, o);
        t &&
          (t.kind !== n.kind &&
            s(n.kind === `after` ? { ...o, minutes: n.minutes } : { ...o, time: n.time }),
          r(t));
      }),
      (t[1] = o),
      (t[2] = r),
      (t[3] = n),
      (t[4] = c))
    : (c = t[4]);
  let l;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Q.jsx)(Se, {
        size: `sm`,
        className: `w-32`,
        "aria-label": `When`,
        children: (0, Q.jsx)(be, {}),
      })),
      (t[5] = l))
    : (l = t[5]);
  let u;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, Q.jsx)(xe, { children: gi.map(ki) })), (t[6] = u))
    : (u = t[6]);
  let d;
  t[7] !== c || t[8] !== i
    ? ((d = (0, Q.jsxs)(Ce, { value: i, items: hi, onValueChange: c, children: [l, u] })),
      (t[7] = c),
      (t[8] = i),
      (t[9] = d))
    : (d = t[9]);
  let f;
  t[10] !== r || t[11] !== n
    ? ((f =
        n.kind === `after`
          ? (0, Q.jsx)(Ai, { minutes: n.minutes, onChange: (e) => r({ ...n, minutes: e }) })
          : (0, Q.jsxs)(`div`, {
              className: `flex min-w-0 flex-wrap items-center gap-2`,
              children: [
                (0, Q.jsx)(`span`, { className: `text-xs text-muted-foreground`, children: `at` }),
                (0, Q.jsx)(ee, {
                  nativeInput: !0,
                  size: `sm`,
                  type: `time`,
                  className: `w-32`,
                  "aria-label": `Time`,
                  value: n.time,
                  onChange: (e) => {
                    /^\d{2}:\d{2}$/.test(e.target.value) && r({ ...n, time: e.target.value });
                  },
                }),
              ],
            })),
      (t[10] = r),
      (t[11] = n),
      (t[12] = f))
    : (f = t[12]);
  let p;
  return (
    t[13] !== d || t[14] !== f
      ? ((p = (0, Q.jsxs)(`div`, {
          className: `flex min-w-0 flex-wrap items-center gap-2`,
          children: [d, f],
        })),
        (t[13] = d),
        (t[14] = f),
        (t[15] = p))
      : (p = t[15]),
    p
  );
}
function ki(e) {
  return (0, Q.jsx)(q, { hideIndicator: !0, value: e, children: hi[e] }, e);
}
function Ai(e) {
  let t = (0, $.c)(30),
    n;
  t[0] === e.minutes
    ? (n = t[1])
    : ((n = () => vi(e.minutes).unit), (t[0] = e.minutes), (t[1] = n));
  let [r, i] = (0, Z.useState)(n),
    a;
  t[2] !== r || t[3] !== e.minutes
    ? ((a = e.minutes % fi[r] === 0 ? r : vi(e.minutes).unit),
      (t[2] = r),
      (t[3] = e.minutes),
      (t[4] = a))
    : (a = t[4]);
  let o = a,
    s = e.minutes / fi[o],
    c = Math.floor(W / fi[o]),
    [l, u] = (0, Z.useState)(s),
    [d, f] = (0, Z.useState)(`${e.minutes}:${o}`);
  d !== `${e.minutes}:${o}` && (f(`${e.minutes}:${o}`), u(s));
  let p;
  t[5] !== s || t[6] !== c || t[7] !== e || t[8] !== o
    ? ((p = (t) => {
        if (t === null) {
          u(s);
          return;
        }
        let n = Math.min(c, Math.max(1, Math.round(t)));
        (u(n), n !== s && e.onChange(n * fi[o]));
      }),
      (t[5] = s),
      (t[6] = c),
      (t[7] = e),
      (t[8] = o),
      (t[9] = p))
    : (p = t[9]);
  let m;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, Q.jsxs)(an, {
        children: [
          (0, Q.jsx)(Ft, { "aria-label": `Decrease` }),
          (0, Q.jsx)(Ct, { "aria-label": `Amount`, onKeyDown: ji }),
          (0, Q.jsx)(Ot, { "aria-label": `Increase` }),
        ],
      })),
      (t[10] = m))
    : (m = t[10]);
  let h;
  t[11] !== l || t[12] !== c || t[13] !== p
    ? ((h = (0, Q.jsx)(on, {
        size: `sm`,
        className: `w-32`,
        min: 1,
        max: c,
        step: 1,
        value: l,
        onValueChange: u,
        onValueCommitted: p,
        children: m,
      })),
      (t[11] = l),
      (t[12] = c),
      (t[13] = p),
      (t[14] = h))
    : (h = t[14]);
  let g = s === 1 ? mi : pi,
    _;
  t[15] !== s || t[16] !== e
    ? ((_ = (t) => {
        (t === `minutes` || t === `hours` || t === `days`) &&
          (i(t), e.onChange(Math.min(s * fi[t], W)));
      }),
      (t[15] = s),
      (t[16] = e),
      (t[17] = _))
    : (_ = t[17]);
  let v;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, Q.jsx)(Se, {
        size: `sm`,
        className: `w-28`,
        "aria-label": `Unit`,
        children: (0, Q.jsx)(be, {}),
      })),
      (t[18] = v))
    : (v = t[18]);
  let y;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = Object.keys(pi)), (t[19] = y))
    : (y = t[19]);
  let b;
  t[20] === s
    ? (b = t[21])
    : ((b = (0, Q.jsx)(xe, {
        children: y.map((e) =>
          (0, Q.jsx)(q, { hideIndicator: !0, value: e, children: (s === 1 ? mi : pi)[e] }, e),
        ),
      })),
      (t[20] = s),
      (t[21] = b));
  let x;
  t[22] !== g || t[23] !== _ || t[24] !== b || t[25] !== o
    ? ((x = (0, Q.jsxs)(Ce, { value: o, items: g, onValueChange: _, children: [v, b] })),
      (t[22] = g),
      (t[23] = _),
      (t[24] = b),
      (t[25] = o),
      (t[26] = x))
    : (x = t[26]);
  let S;
  return (
    t[27] !== x || t[28] !== h
      ? ((S = (0, Q.jsxs)(`div`, {
          className: `flex min-w-0 flex-wrap items-center gap-2`,
          children: [h, x],
        })),
        (t[27] = x),
        (t[28] = h),
        (t[29] = S))
      : (S = t[29]),
    S
  );
}
function ji(e) {
  if (e.key !== `Enter`) return;
  let t = e.currentTarget;
  (t.blur(), t.focus());
}
function Mi(e) {
  return e !== `separate`;
}
function Ni(e, t = `repository`) {
  return e ? (t === `repository_path` ? `repository_path` : `repository`) : `separate`;
}
var Pi = `t3code:last-enabled-project-grouping-mode`;
function Fi() {
  try {
    return localStorage.getItem(Pi) === `repository_path` ? `repository_path` : `repository`;
  } catch {
    return `repository`;
  }
}
function Ii(e) {
  if (e !== `separate`)
    try {
      localStorage.setItem(Pi, e);
    } catch {}
}
function Li(e) {
  return (
    !L(e.backgroundActivity, u.backgroundActivity) ||
    e.backgroundActivityProfile !== u.backgroundActivityProfile ||
    !L(e.automaticGitFetchInterval, u.automaticGitFetchInterval) ||
    !L(e.providerHealthRefreshInterval, u.providerHealthRefreshInterval)
  );
}
function Ri(e) {
  return [
    ...(e.fontFamilySans !== u.fontFamilySans || e.fontSizeInterface !== u.fontSizeInterface
      ? [`Interface font`]
      : []),
    ...(e.fontFamilyComposer !== u.fontFamilyComposer || e.fontSizePrompt !== u.fontSizePrompt
      ? [`Prompt font`]
      : []),
    ...(e.fontFamilyCode !== u.fontFamilyCode || e.fontSizeCode !== u.fontSizeCode
      ? [`Code font`]
      : []),
    ...(e.fontFamilyTerminal !== u.fontFamilyTerminal || e.fontSizeTerminal !== u.fontSizeTerminal
      ? [`Terminal font`]
      : []),
  ];
}
function zi(e, t) {
  return e._tag === t._tag
    ? e._tag === `fill` || t._tag === `fill`
      ? !0
      : e.width !== t.width || e.height !== t.height
        ? !1
        : e._tag === `preset` && t._tag === `preset`
          ? e.presetId === t.presetId
          : !0
    : !1;
}
function Bi(e) {
  return [
    ...(zi(e.browserDefaultViewport, u.browserDefaultViewport) ? [] : [`Browser viewport`]),
    ...(e.browserDefaultZoomFactor === u.browserDefaultZoomFactor ? [] : [`Browser zoom`]),
    ...(e.browserDefaultAppearance === u.browserDefaultAppearance ? [] : [`Browser appearance`]),
    ...(e.browserRecordingFrameRate === u.browserRecordingFrameRate
      ? []
      : [`Recording frame rate`]),
    ...(e.browserRecordingShowKeyPresses ? [`Recording key presses`] : []),
    ...(e.browserRecordingShowMousePresses ? [`Recording mouse presses`] : []),
    ...(e.browserLinkTarget === u.browserLinkTarget ? [] : [`Open links in`]),
    ...(e.browserSearchEngine !== u.browserSearchEngine ||
    e.browserCustomSearchUrl !== u.browserCustomSearchUrl
      ? [`Search engine`]
      : []),
    ...(e.browserAutoShowFloatingPreview === u.browserAutoShowFloatingPreview
      ? []
      : [`Floating preview`]),
    ...(e.pullRequestLinksOpenInApp === u.pullRequestLinksOpenInApp
      ? []
      : [`Open pull requests in T3 Code`]),
  ];
}
function Vi(e) {
  let t = C(e),
    n = p({
      schemaVersion: 1,
      profile: `custom`,
      baseProfile: t.profile,
      overrides: {
        automaticGitFetchInterval: t.automaticGitFetchInterval,
        providerHealthRefreshInterval: t.providerHealthRefreshInterval,
        hostPowerMonitorActiveInterval: t.hostPowerMonitorActiveInterval,
        hostPowerMonitorIdleInterval: t.hostPowerMonitorIdleInterval,
        pauseWhenHostLocked: t.pauseWhenHostLocked,
        pauseWhenHostLowPower: t.pauseWhenHostLowPower,
        pauseWhenClientLowPower: t.pauseWhenClientLowPower,
        pauseWhenOnBattery: t.pauseWhenOnBattery,
      },
    });
  return n.profile === `custom` ? `advanced` : n.profile;
}
function Hi(e, t) {
  let n = d(e);
  return {
    schemaVersion: 1,
    profile: `custom`,
    baseProfile: t,
    overrides: n.profile === `custom` ? n.overrides : {},
  };
}
function Ui(e) {
  return {
    providerInstances: { ...e.settings.providerInstances, [e.instanceId]: e.instance },
    ...(e.textGenerationModelSelection === void 0
      ? {}
      : { textGenerationModelSelection: e.textGenerationModelSelection }),
  };
}
function Wi(e) {
  return Math.round(se(e) / 1e3);
}
function Gi(e, t = 0) {
  return e === null || !Number.isFinite(e) ? t : Math.max(t, Math.round(e));
}
function Ki(e, t, n) {
  let r = {
    automaticGitFetchInterval: t.automaticGitFetchInterval,
    providerHealthRefreshInterval: t.providerHealthRefreshInterval,
    hostPowerMonitorActiveInterval: t.hostPowerMonitorActiveInterval,
    hostPowerMonitorIdleInterval: t.hostPowerMonitorIdleInterval,
    pauseWhenHostLocked: t.pauseWhenHostLocked,
    pauseWhenHostLowPower: t.pauseWhenHostLowPower,
    pauseWhenClientLowPower: t.pauseWhenClientLowPower,
    pauseWhenOnBattery: t.pauseWhenOnBattery,
    ...n,
  };
  for (let [e, t] of Object.entries(r)) t === void 0 && delete r[e];
  return {
    backgroundActivity: { schemaVersion: 1, profile: `custom`, baseProfile: oe(e), overrides: r },
  };
}
function qi(e) {
  return { saved: e, draft: String(e), dirty: !1, pending: null, revision: 0 };
}
function Ji(e, t) {
  let n = e.pending === t ? null : e.pending;
  return e.saved === t && n === e.pending
    ? e
    : { ...e, saved: t, pending: n, draft: e.dirty ? e.draft : String(n ?? t) };
}
function Yi(e, t) {
  return { ...e, draft: t, dirty: !0 };
}
function Xi(e) {
  return { ...e, draft: String(e.pending ?? e.saved), dirty: !1 };
}
function Zi(e) {
  let t = e.pending ?? e.saved,
    n = e.draft.trim() === `` ? NaN : Number(e.draft);
  if (!Number.isInteger(n) || n < 1 || n > 90)
    return { field: { ...e, draft: String(t), dirty: !1 }, submit: null };
  let r = { ...e, draft: String(n), dirty: !1 };
  return !e.dirty || n === e.pending
    ? { field: r, submit: null }
    : { field: { ...r, pending: n, revision: e.revision + 1 }, submit: n };
}
function Qi(e, t) {
  return e.revision === t ? { ...e, pending: null, draft: e.dirty ? e.draft : String(e.saved) } : e;
}
function $i(e) {
  let t = (0, $.c)(29),
    { label: n, value: r, min: i, step: a, onCommit: o } = e,
    s = r,
    c;
  t[0] !== s || t[1] !== r
    ? ((c = { saved: r, draft: s, committed: r, revision: 0 }), (t[0] = s), (t[1] = r), (t[2] = c))
    : (c = t[2]);
  let [l, u] = (0, Z.useState)(c);
  l.saved !== r && u({ ...l, saved: r, draft: r, committed: r });
  let d = l.draft,
    f;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (e) => u((t) => ({ ...t, draft: e }))), (t[3] = f))
    : (f = t[3]);
  let p;
  t[4] !== l.committed || t[5] !== l.revision || t[6] !== i || t[7] !== o
    ? ((p = (e) => {
        if (e === null) {
          u(ea);
          return;
        }
        let t = Gi(e, i);
        if (t === l.committed) {
          u((e) => ({ ...e, draft: t }));
          return;
        }
        let n = l.revision + 1;
        (u((e) => ({ ...e, draft: t, committed: t, revision: n })),
          o(t, {
            onFailed: () =>
              u((e) =>
                e.revision === n
                  ? { ...e, committed: e.saved, draft: e.draft === t ? e.saved : e.draft }
                  : e,
              ),
          }));
      }),
      (t[4] = l.committed),
      (t[5] = l.revision),
      (t[6] = i),
      (t[7] = o),
      (t[8] = p))
    : (p = t[8]);
  let m = `Decrease ${n}`,
    h;
  t[9] === m ? (h = t[10]) : ((h = (0, Q.jsx)(Ft, { "aria-label": m })), (t[9] = m), (t[10] = h));
  let g;
  t[11] === n ? (g = t[12]) : ((g = n.charAt(0).toUpperCase()), (t[11] = n), (t[12] = g));
  let _;
  t[13] === n ? (_ = t[14]) : ((_ = n.slice(1)), (t[13] = n), (t[14] = _));
  let v = `${g}${_} in seconds`,
    y;
  t[15] === v ? (y = t[16]) : ((y = (0, Q.jsx)(Ct, { "aria-label": v })), (t[15] = v), (t[16] = y));
  let b = `Increase ${n}`,
    x;
  t[17] === b ? (x = t[18]) : ((x = (0, Q.jsx)(Ot, { "aria-label": b })), (t[17] = b), (t[18] = x));
  let S;
  t[19] !== y || t[20] !== x || t[21] !== h
    ? ((S = (0, Q.jsxs)(an, { children: [h, y, x] })),
      (t[19] = y),
      (t[20] = x),
      (t[21] = h),
      (t[22] = S))
    : (S = t[22]);
  let C;
  return (
    t[23] !== l.draft || t[24] !== i || t[25] !== a || t[26] !== S || t[27] !== p
      ? ((C = (0, Q.jsx)(on, {
          value: d,
          min: i,
          step: a,
          size: `sm`,
          className: `w-32`,
          onValueChange: f,
          onValueCommitted: p,
          children: S,
        })),
        (t[23] = l.draft),
        (t[24] = i),
        (t[25] = a),
        (t[26] = S),
        (t[27] = p),
        (t[28] = C))
      : (C = t[28]),
    C
  );
}
function ea(e) {
  return { ...e, draft: e.saved };
}
var ta = { balanced: `Balanced`, performance: `Performance`, "battery-saver": `Battery saver` },
  na = { ...ta, advanced: `Advanced` },
  ra = {
    balanced: `Pauses probes for idle clients, locked hosts, or low power mode.`,
    performance: `Allows scoped background probes while any subscribed client remains connected.`,
    "battery-saver": `Also pauses background probes when the host or client is on battery.`,
  },
  ia = `Uses custom intervals.`,
  aa = [
    { key: `pauseWhenHostLocked`, label: `Pause when host is locked` },
    { key: `pauseWhenHostLowPower`, label: `Pause on host low power` },
    { key: `pauseWhenClientLowPower`, label: `Pause on client low power` },
    { key: `pauseWhenOnBattery`, label: `Pause on battery` },
  ];
function oa() {
  return { backgroundActivity: u.backgroundActivity };
}
function sa(e) {
  return { backgroundActivity: { schemaVersion: 1, profile: e, overrides: {} } };
}
function ca(e) {
  let t = (0, $.c)(94),
    { open: n, onOpenChange: r } = e,
    i = ln(),
    a = fn(),
    o = sn(),
    s,
    c,
    l,
    u,
    d,
    f;
  t[0] === a
    ? ((s = t[1]), (c = t[2]), (l = t[3]), (u = t[4]), (d = t[5]), (f = t[6]))
    : ((d = C(a)),
      (s = d.profile),
      (c = Wi(d.automaticGitFetchInterval)),
      (u = Wi(d.providerHealthRefreshInterval)),
      (l = Wi(d.hostPowerMonitorActiveInterval)),
      (f = Wi(d.hostPowerMonitorIdleInterval)),
      (t[0] = a),
      (t[1] = s),
      (t[2] = c),
      (t[3] = l),
      (t[4] = u),
      (t[5] = d),
      (t[6] = f));
  let p = f,
    m = n && i,
    h;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, Q.jsxs)(We, {
        children: [
          (0, Q.jsx)(Ge, { children: `Background Activity` }),
          (0, Q.jsx)(Je, {
            children: `Tune the shared power policy and the background intervals that feed it.`,
          }),
        ],
      })),
      (t[7] = h))
    : (h = t[7]);
  let g = !i,
    _;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, Q.jsxs)(`div`, {
        className: `min-w-0 space-y-1`,
        children: [
          (0, Q.jsx)(`div`, { className: `text-sm font-medium`, children: `Shared policy` }),
          (0, Q.jsx)(`p`, {
            className: `text-xs leading-relaxed text-muted-foreground`,
            children: `Controls whether background work may run after a subscribed interval fires.`,
          }),
        ],
      })),
      (t[8] = _))
    : (_ = t[8]);
  let v;
  t[9] !== a || t[10] !== o
    ? ((v = (e) => {
        (e === `balanced` || e === `performance` || e === `battery-saver`) &&
          o({ backgroundActivity: Hi(a, e) });
      }),
      (t[9] = a),
      (t[10] = o),
      (t[11] = v))
    : (v = t[11]);
  let y = ta[s],
    b;
  t[12] === y
    ? (b = t[13])
    : ((b = (0, Q.jsx)(Se, {
        size: `sm`,
        className: `w-full sm:w-40`,
        "aria-label": `Shared background policy`,
        children: (0, Q.jsx)(be, { children: y }),
      })),
      (t[12] = y),
      (t[13] = b));
  let S;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, Q.jsxs)(xe, {
        align: `end`,
        alignItemWithTrigger: !1,
        children: [
          (0, Q.jsx)(q, { hideIndicator: !0, value: `balanced`, children: ta.balanced }),
          (0, Q.jsx)(q, { hideIndicator: !0, value: `performance`, children: ta.performance }),
          (0, Q.jsx)(q, {
            hideIndicator: !0,
            value: `battery-saver`,
            children: ta[`battery-saver`],
          }),
        ],
      })),
      (t[14] = S))
    : (S = t[14]);
  let w;
  t[15] !== s || t[16] !== v || t[17] !== b
    ? ((w = (0, Q.jsxs)(`div`, {
        className: `flex flex-col gap-3 border-b px-4 py-3 sm:flex-row sm:items-center sm:justify-between`,
        children: [_, (0, Q.jsxs)(Ce, { value: s, onValueChange: v, children: [b, S] })],
      })),
      (t[15] = s),
      (t[16] = v),
      (t[17] = b),
      (t[18] = w))
    : (w = t[18]);
  let T;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, Q.jsxs)(`div`, {
        className: `min-w-0 space-y-1`,
        children: [
          (0, Q.jsx)(`div`, {
            className: `text-sm font-medium`,
            children: J(`git-fetch-interval`).title,
          }),
          (0, Q.jsx)(`p`, {
            className: `text-xs leading-relaxed text-muted-foreground`,
            children: `Refresh remote branch status in the background.`,
          }),
        ],
      })),
      (t[19] = T))
    : (T = t[19]);
  let E;
  t[20] !== d || t[21] !== a.backgroundActivity || t[22] !== o
    ? ((E = (e, t) => o(Ki(a.backgroundActivity, d, { automaticGitFetchInterval: x(e) }), t)),
      (t[20] = d),
      (t[21] = a.backgroundActivity),
      (t[22] = o),
      (t[23] = E))
    : (E = t[23]);
  let D;
  t[24] !== c || t[25] !== E
    ? ((D = (0, Q.jsx)($i, {
        label: `Git fetch interval`,
        value: c,
        min: 0,
        step: 5,
        onCommit: E,
      })),
      (t[24] = c),
      (t[25] = E),
      (t[26] = D))
    : (D = t[26]);
  let O;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, Q.jsx)(`span`, {
        className: `text-xs text-muted-foreground`,
        children: `seconds`,
      })),
      (t[27] = O))
    : (O = t[27]);
  let A;
  t[28] === D
    ? (A = t[29])
    : ((A = (0, Q.jsxs)(`div`, {
        className: `flex flex-col gap-3 border-b px-4 py-3 sm:flex-row sm:items-center sm:justify-between`,
        children: [
          T,
          (0, Q.jsxs)(`div`, { className: `flex shrink-0 items-center gap-2`, children: [D, O] }),
        ],
      })),
      (t[28] = D),
      (t[29] = A));
  let j;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, Q.jsxs)(`div`, {
        className: `min-w-0 space-y-1`,
        children: [
          (0, Q.jsx)(`div`, {
            className: `text-sm font-medium`,
            children: `Provider health interval`,
          }),
          (0, Q.jsx)(`p`, {
            className: `text-xs leading-relaxed text-muted-foreground`,
            children: `Refresh provider availability, versions, and auth state. Model catalog updates follow Provider update checks.`,
          }),
        ],
      })),
      (t[30] = j))
    : (j = t[30]);
  let M;
  t[31] !== d || t[32] !== a.backgroundActivity || t[33] !== o
    ? ((M = (e, t) => o(Ki(a.backgroundActivity, d, { providerHealthRefreshInterval: x(e) }), t)),
      (t[31] = d),
      (t[32] = a.backgroundActivity),
      (t[33] = o),
      (t[34] = M))
    : (M = t[34]);
  let N;
  t[35] !== u || t[36] !== M
    ? ((N = (0, Q.jsx)($i, {
        label: `provider health interval`,
        value: u,
        min: 0,
        step: 30,
        onCommit: M,
      })),
      (t[35] = u),
      (t[36] = M),
      (t[37] = N))
    : (N = t[37]);
  let P;
  t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, Q.jsx)(`span`, {
        className: `text-xs text-muted-foreground`,
        children: `seconds`,
      })),
      (t[38] = P))
    : (P = t[38]);
  let F;
  t[39] === N
    ? (F = t[40])
    : ((F = (0, Q.jsxs)(`div`, {
        className: `flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between`,
        children: [
          j,
          (0, Q.jsxs)(`div`, { className: `flex shrink-0 items-center gap-2`, children: [N, P] }),
        ],
      })),
      (t[39] = N),
      (t[40] = F));
  let I;
  t[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, Q.jsxs)(`div`, {
        className: `min-w-0 space-y-1`,
        children: [
          (0, Q.jsx)(`div`, { className: `text-sm font-medium`, children: `Host power monitor` }),
          (0, Q.jsx)(`p`, {
            className: `text-xs leading-relaxed text-muted-foreground`,
            children: `Poll host power state while clients are active.`,
          }),
        ],
      })),
      (t[41] = I))
    : (I = t[41]);
  let L;
  t[42] !== d || t[43] !== a.backgroundActivity || t[44] !== o
    ? ((L = (e, t) => o(Ki(a.backgroundActivity, d, { hostPowerMonitorActiveInterval: x(e) }), t)),
      (t[42] = d),
      (t[43] = a.backgroundActivity),
      (t[44] = o),
      (t[45] = L))
    : (L = t[45]);
  let R;
  t[46] !== l || t[47] !== L
    ? ((R = (0, Q.jsx)($i, {
        label: `active host power interval`,
        value: l,
        min: 5,
        step: 5,
        onCommit: L,
      })),
      (t[46] = l),
      (t[47] = L),
      (t[48] = R))
    : (R = t[48]);
  let z;
  t[49] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, Q.jsx)(`span`, {
        className: `text-xs text-muted-foreground`,
        children: `seconds`,
      })),
      (t[49] = z))
    : (z = t[49]);
  let B;
  t[50] === R
    ? (B = t[51])
    : ((B = (0, Q.jsxs)(`div`, {
        className: `flex flex-col gap-3 border-t px-4 py-3 sm:flex-row sm:items-center sm:justify-between`,
        children: [
          I,
          (0, Q.jsxs)(`div`, { className: `flex shrink-0 items-center gap-2`, children: [R, z] }),
        ],
      })),
      (t[50] = R),
      (t[51] = B));
  let V;
  t[52] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, Q.jsxs)(`div`, {
        className: `min-w-0 space-y-1`,
        children: [
          (0, Q.jsx)(`div`, { className: `text-sm font-medium`, children: `Idle host monitor` }),
          (0, Q.jsx)(`p`, {
            className: `text-xs leading-relaxed text-muted-foreground`,
            children: `Poll host power state when no foreground client is active.`,
          }),
        ],
      })),
      (t[52] = V))
    : (V = t[52]);
  let H;
  t[53] !== d || t[54] !== a.backgroundActivity || t[55] !== o
    ? ((H = (e, t) => o(Ki(a.backgroundActivity, d, { hostPowerMonitorIdleInterval: x(e) }), t)),
      (t[53] = d),
      (t[54] = a.backgroundActivity),
      (t[55] = o),
      (t[56] = H))
    : (H = t[56]);
  let U;
  t[57] !== p || t[58] !== H
    ? ((U = (0, Q.jsx)($i, {
        label: `idle host power interval`,
        value: p,
        min: 5,
        step: 30,
        onCommit: H,
      })),
      (t[57] = p),
      (t[58] = H),
      (t[59] = U))
    : (U = t[59]);
  let W;
  t[60] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, Q.jsx)(`span`, {
        className: `text-xs text-muted-foreground`,
        children: `seconds`,
      })),
      (t[60] = W))
    : (W = t[60]);
  let G;
  t[61] === U
    ? (G = t[62])
    : ((G = (0, Q.jsxs)(`div`, {
        className: `flex flex-col gap-3 border-t px-4 py-3 sm:flex-row sm:items-center sm:justify-between`,
        children: [
          V,
          (0, Q.jsxs)(`div`, { className: `flex shrink-0 items-center gap-2`, children: [U, W] }),
        ],
      })),
      (t[61] = U),
      (t[62] = G));
  let ee;
  t[63] !== d || t[64] !== a.backgroundActivity || t[65] !== o
    ? ((ee = aa.map((e) => {
        let { key: t, label: n } = e;
        return (0, Q.jsxs)(
          `label`,
          {
            className: `flex items-center justify-between gap-3 border-b px-4 py-3 last:border-b-0 sm:border-r sm:even:border-r-0`,
            children: [
              (0, Q.jsx)(`span`, { className: `text-sm font-medium`, children: n }),
              (0, Q.jsx)(qt, {
                checked: d[t],
                onCheckedChange: (e) => o(Ki(a.backgroundActivity, d, { [t]: !!e })),
                "aria-label": n,
              }),
            ],
          },
          t,
        );
      })),
      (t[63] = d),
      (t[64] = a.backgroundActivity),
      (t[65] = o),
      (t[66] = ee))
    : (ee = t[66]);
  let te;
  t[67] === ee
    ? (te = t[68])
    : ((te = (0, Q.jsx)(`div`, { className: `grid gap-0 border-t sm:grid-cols-2`, children: ee })),
      (t[67] = ee),
      (t[68] = te));
  let ne;
  t[69] !== w ||
  t[70] !== A ||
  t[71] !== F ||
  t[72] !== B ||
  t[73] !== G ||
  t[74] !== te ||
  t[75] !== g
    ? ((ne = (0, Q.jsx)(Ke, {
        children: (0, Q.jsxs)(`fieldset`, {
          disabled: g,
          className: `min-w-0 overflow-hidden rounded-xl border bg-card text-card-foreground`,
          children: [w, A, F, B, G, te],
        }),
      })),
      (t[69] = w),
      (t[70] = A),
      (t[71] = F),
      (t[72] = B),
      (t[73] = G),
      (t[74] = te),
      (t[75] = g),
      (t[76] = ne))
    : (ne = t[76]);
  let re = !i,
    ie;
  t[77] === o ? (ie = t[78]) : ((ie = () => o(oa())), (t[77] = o), (t[78] = ie));
  let ae;
  t[79] !== re || t[80] !== ie
    ? ((ae = (0, Q.jsx)(k, {
        variant: `outline`,
        disabled: re,
        onClick: ie,
        children: `Reset all`,
      })),
      (t[79] = re),
      (t[80] = ie),
      (t[81] = ae))
    : (ae = t[81]);
  let K;
  t[82] === r
    ? (K = t[83])
    : ((K = (0, Q.jsx)(k, { onClick: () => r(!1), children: `Done` })), (t[82] = r), (t[83] = K));
  let oe;
  t[84] !== ae || t[85] !== K
    ? ((oe = (0, Q.jsxs)(Ye, { children: [ae, K] })), (t[84] = ae), (t[85] = K), (t[86] = oe))
    : (oe = t[86]);
  let se;
  t[87] !== ne || t[88] !== oe
    ? ((se = (0, Q.jsxs)(Xe, { className: `max-w-xl`, children: [h, ne, oe] })),
      (t[87] = ne),
      (t[88] = oe),
      (t[89] = se))
    : (se = t[89]);
  let ce;
  return (
    t[90] !== r || t[91] !== m || t[92] !== se
      ? ((ce = (0, Q.jsx)(qe, { open: m, onOpenChange: r, children: se })),
        (t[90] = r),
        (t[91] = m),
        (t[92] = se),
        (t[93] = ce))
      : (ce = t[93]),
    ce
  );
}
function la() {
  let e = (0, $.c)(39),
    t = fn(),
    n = sn(),
    { scope: r, environment: i } = gn(),
    a = i?.environmentId ?? null,
    o = r.environmentIds.length === 1 && a !== null,
    [c, l] = (0, Z.useState)(!1),
    d;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = [`backgroundActivity`]), (e[0] = d))
    : (d = e[0]);
  let f = un(d),
    p = C(t),
    m = p.profile,
    h;
  e[1] === t ? (h = e[2]) : ((h = Vi(t)), (e[1] = t), (e[2] = h));
  let g = h,
    _ = g === `advanced` ? `${ia} Shared policy: ${ta[m]}.` : ra[p.profile],
    v;
  e[3] === t.backgroundActivity
    ? (v = e[4])
    : ((v = L(t.backgroundActivity, u.backgroundActivity)),
      (e[3] = t.backgroundActivity),
      (e[4] = v));
  let y = !v,
    b,
    x;
  e[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = [`backgroundActivity`]), (x = J(`background-activity`)), (e[5] = b), (e[6] = x))
    : ((b = e[5]), (x = e[6]));
  let S = x.id,
    w;
  e[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = J(`background-activity`)), (e[7] = w))
    : (w = e[7]);
  let T;
  e[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, Q.jsxs)(`span`, {
        className: `inline-flex items-center gap-1.5`,
        children: [
          w.title,
          (0, Q.jsx)(hn, {
            children: `This shared policy gates background work such as Git refreshes and provider health probes after their individual intervals elapse.`,
          }),
        ],
      })),
      (e[8] = T))
    : (T = e[8]);
  let E;
  e[9] !== y || e[10] !== n
    ? ((E = y ? (0, Q.jsx)(X, { label: `background activity`, onClick: () => n(oa()) }) : null),
      (e[9] = y),
      (e[10] = n),
      (e[11] = E))
    : (E = e[11]);
  let D = f ? null : g,
    O;
  e[12] !== o || e[13] !== n
    ? ((O = (e) => {
        e === `advanced`
          ? o && l(!0)
          : (e === `balanced` || e === `performance` || e === `battery-saver`) && n(sa(e));
      }),
      (e[12] = o),
      (e[13] = n),
      (e[14] = O))
    : (O = e[14]);
  let A;
  e[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, Q.jsx)(Se, {
        size: `sm`,
        className: `w-full sm:w-40`,
        "aria-label": `Background activity profile`,
        children: (0, Q.jsx)(be, { children: ua }),
      })),
      (e[15] = A))
    : (A = e[15]);
  let j, M, P;
  e[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, Q.jsx)(q, { hideIndicator: !0, value: `balanced`, children: ta.balanced })),
      (M = (0, Q.jsx)(q, { hideIndicator: !0, value: `performance`, children: ta.performance })),
      (P = (0, Q.jsx)(q, {
        hideIndicator: !0,
        value: `battery-saver`,
        children: ta[`battery-saver`],
      })),
      (e[16] = j),
      (e[17] = M),
      (e[18] = P))
    : ((j = e[16]), (M = e[17]), (P = e[18]));
  let F = !o,
    R = o ? na.advanced : `${na.advanced} (one environment)`,
    z;
  e[19] !== F || e[20] !== R
    ? ((z = (0, Q.jsxs)(xe, {
        align: `end`,
        alignItemWithTrigger: !1,
        children: [
          j,
          M,
          P,
          (0, Q.jsx)(q, { hideIndicator: !0, value: `advanced`, disabled: F, children: R }),
        ],
      })),
      (e[19] = F),
      (e[20] = R),
      (e[21] = z))
    : (z = e[21]);
  let B;
  e[22] !== O || e[23] !== z || e[24] !== D
    ? ((B = (0, Q.jsxs)(Ce, { value: D, onValueChange: O, children: [A, z] })),
      (e[22] = O),
      (e[23] = z),
      (e[24] = D),
      (e[25] = B))
    : (B = e[25]);
  let V;
  e[26] !== g || e[27] !== o
    ? ((V =
        g === `advanced` && o
          ? (0, Q.jsxs)(I, {
              children: [
                (0, Q.jsx)(s, {
                  render: (0, Q.jsx)(k, {
                    size: `icon-sm`,
                    variant: `outline`,
                    "aria-label": `Configure advanced background activity`,
                    onClick: () => l(!0),
                    children: (0, Q.jsx)(Ut, { className: `size-4` }),
                  }),
                }),
                (0, Q.jsx)(N, { side: `top`, children: `Configure background activity` }),
              ],
            })
          : null),
      (e[26] = g),
      (e[27] = o),
      (e[28] = V))
    : (V = e[28]);
  let H = c && o,
    U;
  e[29] === H
    ? (U = e[30])
    : ((U = (0, Q.jsx)(ca, { open: H, onOpenChange: l })), (e[29] = H), (e[30] = U));
  let W;
  e[31] !== B || e[32] !== V || e[33] !== U
    ? ((W = (0, Q.jsxs)(Q.Fragment, { children: [B, V, U] })),
      (e[31] = B),
      (e[32] = V),
      (e[33] = U),
      (e[34] = W))
    : (W = e[34]);
  let G;
  return (
    e[35] !== _ || e[36] !== W || e[37] !== E
      ? ((G = (0, Q.jsx)(Y, {
          serverScoped: !0,
          settingKeys: b,
          id: S,
          title: T,
          description: _,
          resetAction: E,
          control: W,
        })),
        (e[35] = _),
        (e[36] = W),
        (e[37] = E),
        (e[38] = G))
      : (G = e[38]),
    G
  );
}
function ua(e) {
  return e === null ? `Mixed` : na[e];
}
var da = b(h);
function fa(e) {
  return e === null
    ? new h({ reason: `Connect to this server to check releases.` })
    : e.environment.capabilities.npmReleaseLookup === !0
      ? null
      : new h({
          reason: `This server does not support registry lookups. Update it before switching tracks.`,
        });
}
function pa(e) {
  let t = te(E(e));
  return da(t)
    ? t.message
    : `Could not check this environment's npm registry. Check the connection and registry settings.`;
}
var ma = z((e) =>
  V((t) => {
    let n = t(le),
      r = n === null ? t(je.connectedEnvironmentIdsAtom) : [n],
      i = r.find((e) => fa(t(de.configValueAtom(e))) === null) ?? r[0];
    if (i === void 0) return A(new h({ reason: `Connect to a server to check releases.` }));
    let a = fa(t(de.configValueAtom(i)));
    return a === null
      ? t
          .result(de.npmRelease({ environmentId: i, input: { spec: e } }))
          .pipe(
            ie((e) =>
              e === null ? null : { version: e.version, databaseMigration: e.databaseMigration },
            ),
          )
      : A(a);
  }).pipe(G(`npm-release:${e}`)),
);
async function ha(e, t) {
  let n;
  try {
    n = await e.setUpdateChannel(t.channel, t.reinstall ? t.version : void 0);
  } catch (e) {
    return { ok: !1, message: e instanceof Error ? e.message : `The update track did not change.` };
  }
  if (!t.reinstall) return { ok: !0, local: null };
  let r = n.downloadedVersion ?? n.availableVersion;
  return (n.status === `available` || n.status === `downloaded`) &&
    r !== null &&
    Et(r, t.channel, t.version)
    ? { ok: !0, local: n }
    : {
        ok: !1,
        message:
          r === null
            ? (n.message ?? `This app found no build of ${t.version} to install.`)
            : `This app found ${r}, which is older than ${t.version}. Try again in a few minutes.`,
      };
}
function ga(e) {
  if (e.switchesLocal || e.rows.some((e) => e.skipped === null))
    return { note: null, disabledReason: null };
  let t =
    e.rows.length === 0 && !e.crossesLocal
      ? `Every connected machine is already on ${e.label}.`
      : `No machine can switch to ${e.label} now.`;
  return !e.hasTargets && e.savedChannel === e.channel
    ? { note: null, disabledReason: t }
    : { note: `${t} This only saves the track.`, disabledReason: null };
}
function _a(e, t) {
  return e?.enabled === !1 && (t !== `latest` || e.channelBlockedByPolicy !== !0);
}
function va(e) {
  let t = (0, $.c)(28),
    { channel: n, onClose: r } = e,
    i;
  t[0] === n ? (i = t[1]) : ((i = ma(n)), (t[0] = n), (t[1] = i));
  let a = l(i);
  if (_(a) && a.value !== null) {
    let e;
    t[2] !== n || t[3] !== a.value
      ? ((e = { channel: n, ...a.value }), (t[2] = n), (t[3] = a.value), (t[4] = e))
      : (e = t[4]);
    let i;
    return (
      t[5] !== r || t[6] !== e
        ? ((i = (0, Q.jsx)(ya, { release: e, onClose: r })), (t[5] = r), (t[6] = e), (t[7] = i))
        : (i = t[7]),
      i
    );
  }
  let o;
  t[8] === n ? (o = t[9]) : ((o = Dt(n)), (t[8] = n), (t[9] = o));
  let s = o,
    u;
  t[10] === r ? (u = t[11]) : ((u = (e) => !e && r()), (t[10] = r), (t[11] = u));
  let d;
  t[12] === s
    ? (d = t[13])
    : ((d = (0, Q.jsxs)(rn, { children: [`Switch to `, s] })), (t[12] = s), (t[13] = d));
  let f;
  t[14] !== s || t[15] !== a
    ? ((f = c(a)
        ? pa(a.cause)
        : _(a)
          ? `Could not find the latest ${s} release in this environment's npm registry.`
          : `Checking releases…`),
      (t[14] = s),
      (t[15] = a),
      (t[16] = f))
    : (f = t[16]);
  let p;
  t[17] === f ? (p = t[18]) : ((p = (0, Q.jsx)(Yt, { children: f })), (t[17] = f), (t[18] = p));
  let m;
  t[19] !== d || t[20] !== p
    ? ((m = (0, Q.jsxs)(Vt, { children: [d, p] })), (t[19] = d), (t[20] = p), (t[21] = m))
    : (m = t[21]);
  let h;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, Q.jsx)(Ht, {
        children: (0, Q.jsx)(Qt, {
          render: (0, Q.jsx)(k, { variant: `outline` }),
          children: `Cancel`,
        }),
      })),
      (t[22] = h))
    : (h = t[22]);
  let g;
  t[23] === m
    ? (g = t[24])
    : ((g = (0, Q.jsxs)(Pt, { children: [m, h] })), (t[23] = m), (t[24] = g));
  let v;
  return (
    t[25] !== u || t[26] !== g
      ? ((v = (0, Q.jsx)(Bt, { open: !0, onOpenChange: u, children: g })),
        (t[25] = u),
        (t[26] = g),
        (t[27] = v))
      : (v = t[27]),
    v
  );
}
function ya(e) {
  let t = (0, $.c)(50),
    { release: n, onClose: r } = e,
    i = gt(),
    { environments: a } = Be(),
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`) ? ((o = Nt(me)), (t[0] = o)) : (o = t[0]);
  let s = o !== n.channel,
    c;
  t[1] !== n.channel || t[2] !== i
    ? ((c = _a(i, n.channel)), (t[1] = n.channel), (t[2] = i), (t[3] = c))
    : (c = t[3]);
  let l = c,
    u = s && !l,
    [d, f] = (0, Z.useState)(!1),
    p = Kt(u ? n.version : null, n),
    m,
    h;
  t[4] !== s ||
  t[5] !== p.hasUpdates ||
  t[6] !== p.rows ||
  t[7] !== n.channel ||
  t[8] !== u ||
  t[9] !== i?.channel
    ? ((m = Dt(n.channel)),
      (h = ga({
        label: m,
        channel: n.channel,
        savedChannel: i?.channel ?? null,
        switchesLocal: u,
        crossesLocal: s,
        rows: p.rows,
        hasTargets: p.hasUpdates,
      })),
      (t[4] = s),
      (t[5] = p.hasUpdates),
      (t[6] = p.rows),
      (t[7] = n.channel),
      (t[8] = u),
      (t[9] = i?.channel),
      (t[10] = m),
      (t[11] = h))
    : ((m = t[10]), (h = t[11]));
  let g = h,
    _;
  if (t[12] !== a || t[13] !== n) {
    let e = a.filter(Lt).map(ba),
      r;
    (t[15] === Symbol.for(`react.memo_cache_sentinel`) ? ((r = ce()), (t[15] = r)) : (r = t[15]),
      (_ = $t(me, n, e, window.desktopBridge?.getLocalEnvironmentBootstraps().length ?? 0, !r)),
      (t[12] = a),
      (t[13] = n),
      (t[14] = _));
  } else _ = t[14];
  let v = _,
    y;
  t[16] !== p ||
  t[17] !== m ||
  t[18] !== r ||
  t[19] !== n.channel ||
  t[20] !== n.version ||
  t[21] !== u
    ? ((y = async () => {
        let e = window.desktopBridge;
        if (!e) return;
        f(!0);
        let t = (e) =>
            Ae.add(Re({ type: `error`, title: `Could not switch to ${m}`, description: e })),
          i = await ha(e, { channel: n.channel, version: n.version, reinstall: u });
        if ((r(), !i.ok)) {
          t(i.message);
          return;
        }
        let { local: a } = i,
          o = await K(() =>
            p.run(
              a === null
                ? {}
                : {
                    ...(a.status === `available`
                      ? { downloadLocal: (t) => Xt(e, { notifyDownloaded: !1, reportError: t }) }
                      : {}),
                    installLocal: async (t) => {
                      let { downloadedVersion: r } = await e.getUpdateState();
                      return r === null || !Et(r, n.channel, n.version)
                        ? (t(
                            `Could not install update`,
                            `This app downloaded ${r ?? `nothing`}, not ${n.version} or newer.`,
                          ),
                          !1)
                        : en(e, t, r);
                    },
                  },
            ),
          );
        if (o._tag === `Failure`) {
          let e = D(o);
          t(e instanceof Error ? e.message : `An unexpected error occurred.`);
        }
      }),
      (t[16] = p),
      (t[17] = m),
      (t[18] = r),
      (t[19] = n.channel),
      (t[20] = n.version),
      (t[21] = u),
      (t[22] = y))
    : (y = t[22]);
  let b = y,
    x;
  t[23] !== d || t[24] !== r
    ? ((x = (e) => !e && !d && r()), (t[23] = d), (t[24] = r), (t[25] = x))
    : (x = t[25]);
  let S = `Switch to ${m}?`,
    C;
  t[26] === g.note
    ? (C = t[27])
    : ((C = g.note === null ? [] : [g.note]), (t[26] = g.note), (t[27] = C));
  let w;
  t[28] !== s || t[29] !== l
    ? ((w = s && l ? [`This app's updates are off here, so reinstall it yourself to switch.`] : []),
      (t[28] = s),
      (t[29] = l),
      (t[30] = w))
    : (w = t[30]);
  let T;
  t[31] === u
    ? (T = t[32])
    : ((T =
        u && H(navigator.platform)
          ? [`If T3 Code does not reopen after it restarts, open it again.`]
          : []),
      (t[31] = u),
      (t[32] = T));
  let E;
  t[33] !== T || t[34] !== C || t[35] !== w
    ? ((E = [...C, ...w, ...T]), (t[33] = T), (t[34] = C), (t[35] = w), (t[36] = E))
    : (E = t[36]);
  let O = d ? `Checking…` : `Switch to ${m}`,
    k = u && v !== null ? `This app cannot switch: ${v}.` : g.disabledReason,
    A;
  t[37] === b ? (A = t[38]) : ((A = () => void b()), (t[37] = b), (t[38] = A));
  let j;
  return (
    t[39] !== d ||
    t[40] !== p.restarts ||
    t[41] !== p.rows ||
    t[42] !== n.version ||
    t[43] !== E ||
    t[44] !== O ||
    t[45] !== k ||
    t[46] !== A ||
    t[47] !== x ||
    t[48] !== S
      ? ((j = (0, Q.jsx)(nn, {
          open: !0,
          onOpenChange: x,
          title: S,
          version: n.version,
          providerCount: 0,
          rows: p.rows,
          notes: E,
          restarts: p.restarts,
          confirmLabel: O,
          busy: d,
          disabledReason: k,
          onConfirm: A,
        })),
        (t[39] = d),
        (t[40] = p.restarts),
        (t[41] = p.rows),
        (t[42] = n.version),
        (t[43] = E),
        (t[44] = O),
        (t[45] = k),
        (t[46] = A),
        (t[47] = x),
        (t[48] = S),
        (t[49] = j))
      : (j = t[49]),
    j
  );
}
function ba(e) {
  return {
    connected: e.connection.phase === `connected`,
    databaseMigration: e.serverConfig?.environment.databaseMigration,
  };
}
var xa = { turn: `Wait for the full response`, paragraph: `Show finished paragraphs` },
  Sa = {
    turn: `Text appears once the agent finishes its turn.`,
    paragraph: `Each paragraph or code block appears as soon as it is complete.`,
  },
  Ca = { updated_at: nt(`Last user message`), created_at: nt(`Created at`), manual: nt(`Manual`) },
  wa = b(m),
  Ta = { locale: nt(`System default`), "12-hour": nt(`12-hour`), "24-hour": nt(`24-hour`) },
  Ea = { stacked: `Stacked`, split: `Split` },
  Da = { direct: nt(`Direct`), hold: nt(`Hold`), "double-click": nt(`Double press`) },
  Oa = R.make(`codex`);
function ka() {
  let e = (0, $.c)(68),
    t = gt(),
    [n, r] = (0, Z.useState)(null),
    [i, a] = (0, Z.useState)(!1),
    { environments: o } = Be(),
    c;
  e[0] === o ? (c = e[1]) : ((c = Fe(Pe(o.map(Ma)))), (e[0] = o), (e[1] = c));
  let u = l(c),
    d = Mt(),
    f = Wt(),
    p = typeof window < `u` && !!window.desktopBridge,
    m = t?.channel ?? `latest`,
    h = yt(),
    g,
    _,
    v,
    y,
    b,
    x,
    S,
    C,
    w;
  if (
    e[2] !== f ||
    e[3] !== o ||
    e[4] !== i ||
    e[5] !== h ||
    e[6] !== m ||
    e[7] !== u ||
    e[8] !== t
  ) {
    ((w = p ? P(h) : void 0),
      (b = p && h?.limits?.updates?.allowNightly === !1 ? h.organization : void 0),
      (x = p ? null : pe));
    let n;
    e[18] !== m || e[19] !== t?.enabled
      ? ((n = t?.enabled !== !1 && Nt(`0.1.9`) !== m),
        (e[18] = m),
        (e[19] = t?.enabled),
        (e[20] = n))
      : (n = e[20]);
    let r = n,
      s;
    if (e[21] !== o || e[22] !== m || e[23] !== u) {
      let t;
      (e[25] !== m || e[26] !== u
        ? ((t = (e, t) =>
            e.connection.phase === `connected` &&
            St(u[t]) &&
            wt({ serverConfig: e.serverConfig, hostedByThisApp: Lt(e) }, m)),
          (e[25] = m),
          (e[26] = u),
          (e[27] = t))
        : (t = e[27]),
        (s = o.filter(t)),
        (e[21] = o),
        (e[22] = m),
        (e[23] = u),
        (e[24] = s));
    } else s = e[24];
    ((C = +!!r + s.length),
      (y = async () => {
        let e = window.desktopBridge;
        if (!e) return;
        let n = t ? ht(t) : `none`;
        if (n === `download`) Xt(e, { notifyDownloaded: !1 });
        else if (n === `install`) {
          if (i) return;
          a(!0);
          let n;
          try {
            n = await Me().dialogs.confirm(
              pt(t ?? { availableVersion: null, downloadedVersion: null }),
              { initialFocus: `confirm` },
            );
          } catch (e) {
            let t = e;
            (a(!1),
              Ae.add(
                Re({
                  type: `error`,
                  title: `Could not confirm update`,
                  description: t instanceof Error ? t.message : `Update confirmation failed.`,
                }),
              ));
            return;
          }
          if (!n) {
            a(!1);
            return;
          }
          e.installUpdate()
            .catch(ja)
            .finally(() => a(!1));
        } else
          typeof e.checkForUpdate == `function` &&
            (f(),
            e
              .checkForUpdate()
              .then((e) => {
                e.checked ||
                  Ae.add(
                    Re({
                      type: `error`,
                      title: `Could not check for updates`,
                      description:
                        w ??
                        e.state.message ??
                        `Automatic updates are not available in this build.`,
                    }),
                  );
              })
              .catch(Aa));
      }));
    let c;
    e[28] === t ? (c = e[29]) : ((c = t ? ht(t) : `none`), (e[28] = t), (e[29] = c));
    let l = c,
      d;
    (e[30] === t ? (d = e[31]) : ((d = t ? _t(t) : null), (e[30] = t), (e[31] = d)), (v = d));
    let T;
    (e[32] !== l || e[33] !== t
      ? ((T = l === `none` ? !vt(t) : mt(t)), (e[32] = l), (e[33] = t), (e[34] = T))
      : (T = e[34]),
      (g = T));
    let E;
    e[35] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((E = { download: `Download`, install: `Install` }), (e[35] = E))
      : (E = e[35]);
    let D = E,
      O;
    e[36] === r
      ? (O = e[37])
      : ((O = {
          checking: `Checking…`,
          downloading: `Downloading…`,
          ...(r ? {} : { "up-to-date": `Up to Date` }),
        }),
        (e[36] = r),
        (e[37] = O));
    let k = O;
    ((_ = D[l] ?? k[t?.status ?? ``] ?? `Check for Updates`),
      (S =
        l === `download` || l === `install`
          ? `Update available.`
          : (ft(t, w) ?? `Current version of the application.`)),
      (e[2] = f),
      (e[3] = o),
      (e[4] = i),
      (e[5] = h),
      (e[6] = m),
      (e[7] = u),
      (e[8] = t),
      (e[9] = g),
      (e[10] = _),
      (e[11] = v),
      (e[12] = y),
      (e[13] = b),
      (e[14] = x),
      (e[15] = S),
      (e[16] = C),
      (e[17] = w));
  } else
    ((g = e[9]),
      (_ = e[10]),
      (v = e[11]),
      (y = e[12]),
      (b = e[13]),
      (x = e[14]),
      (S = e[15]),
      (C = e[16]),
      (w = e[17]));
  let T = S,
    E;
  e[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = J(`app-version`)), (e[38] = E))
    : (E = e[38]);
  let D;
  e[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, Q.jsx)(ri, {})), (e[39] = D))
    : (D = e[39]);
  let O = g || i,
    A;
  e[40] !== _ || e[41] !== y || e[42] !== O
    ? ((A = (0, Q.jsx)(s, {
        render: (0, Q.jsx)(k, {
          size: `sm`,
          variant: `outline`,
          disabled: O,
          onClick: y,
          children: _,
        }),
      })),
      (e[40] = _),
      (e[41] = y),
      (e[42] = O),
      (e[43] = A))
    : (A = e[43]);
  let j;
  e[44] === v
    ? (j = e[45])
    : ((j = v ? (0, Q.jsx)(N, { children: v }) : null), (e[44] = v), (e[45] = j));
  let F;
  e[46] !== A || e[47] !== j
    ? ((F = (0, Q.jsxs)(I, { children: [A, j] })), (e[46] = A), (e[47] = j), (e[48] = F))
    : (F = e[48]);
  let L;
  e[49] !== T || e[50] !== F || e[51] !== w
    ? ((L = (0, Q.jsx)(Y, { id: E.id, title: D, description: T, managed: w, control: F })),
      (e[49] = T),
      (e[50] = F),
      (e[51] = w),
      (e[52] = L))
    : (L = e[52]);
  let R;
  e[53] !== b ||
  e[54] !== x ||
  e[55] !== m ||
  e[56] !== n ||
  e[57] !== C ||
  e[58] !== d ||
  e[59] !== w
    ? ((R = p
        ? (0, Q.jsx)(Y, {
            ...J(`update-track`),
            description:
              b === void 0
                ? C > 0
                  ? (0, Q.jsxs)(Q.Fragment, {
                      children: [
                        C === 1 ? `1 machine still runs` : `${C} machines still run`,
                        ` `,
                        Dt(m === `nightly` ? `latest` : `nightly`),
                        `.`,
                        ` `,
                        (0, Q.jsx)(k, {
                          size: `xs`,
                          variant: `link`,
                          disabled: d !== null,
                          onClick: () => r(m),
                          children: `Review`,
                        }),
                      ],
                    })
                  : `Switches this app and every connected machine whose database the target release supports.`
                : `${M(b)} Nightly builds are not available${m === `nightly` ? `; switch to Stable to keep getting updates.` : `.`}`,
            managed: w,
            control: (0, Q.jsxs)(Ce, {
              value: m,
              onValueChange: (e) => {
                e !== m && r(e);
              },
              children: [
                (0, Q.jsx)(Se, {
                  size: `sm`,
                  className: `w-full sm:w-40`,
                  "aria-label": `Update track`,
                  disabled: n !== null || d !== null,
                  children: (0, Q.jsx)(be, { children: Dt(m) }),
                }),
                (0, Q.jsxs)(xe, {
                  align: `end`,
                  alignItemWithTrigger: !1,
                  children: [
                    (0, Q.jsx)(q, { hideIndicator: !0, value: `latest`, children: `Stable` }),
                    (0, Q.jsx)(q, {
                      hideIndicator: !0,
                      value: `nightly`,
                      disabled: b !== void 0 && m !== `nightly`,
                      children: `Nightly`,
                    }),
                  ],
                }),
              ],
            }),
          })
        : x
          ? (0, Q.jsx)(Y, {
              ...J(`update-track`),
              description: `Switches the hosted app release channel.`,
              control: (0, Q.jsxs)(Ce, {
                value: x,
                onValueChange: (e) => {
                  e !== x && window.location.assign(Oe({ channel: e }));
                },
                children: [
                  (0, Q.jsx)(Se, {
                    size: `sm`,
                    className: `w-full sm:w-40`,
                    "aria-label": `Update track`,
                    children: (0, Q.jsx)(be, { children: he }),
                  }),
                  (0, Q.jsxs)(xe, {
                    align: `end`,
                    alignItemWithTrigger: !1,
                    children: [
                      (0, Q.jsx)(q, { hideIndicator: !0, value: `latest`, children: `Latest` }),
                      (0, Q.jsx)(q, { hideIndicator: !0, value: `nightly`, children: `Nightly` }),
                    ],
                  }),
                ],
              }),
            })
          : null),
      (e[53] = b),
      (e[54] = x),
      (e[55] = m),
      (e[56] = n),
      (e[57] = C),
      (e[58] = d),
      (e[59] = w),
      (e[60] = R))
    : (R = e[60]);
  let z;
  e[61] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = p ? (0, Q.jsx)(vn, {}) : null), (e[61] = z))
    : (z = e[61]);
  let B;
  e[62] === n
    ? (B = e[63])
    : ((B = n === null ? null : (0, Q.jsx)(va, { channel: n, onClose: () => r(null) })),
      (e[62] = n),
      (e[63] = B));
  let V;
  return (
    e[64] !== B || e[65] !== L || e[66] !== R
      ? ((V = (0, Q.jsxs)(Q.Fragment, { children: [L, R, z, B] })),
        (e[64] = B),
        (e[65] = L),
        (e[66] = R),
        (e[67] = V))
      : (V = e[67]),
    V
  );
}
function Aa(e) {
  Ae.add(
    Re({
      type: `error`,
      title: `Could not check for updates`,
      description: e instanceof Error ? e.message : `Update check failed.`,
    }),
  );
}
function ja(e) {
  Ae.add(
    Re({
      type: `error`,
      title: `Could not install update`,
      description: e instanceof Error ? e.message : `Install failed.`,
    }),
  );
}
function Ma(e) {
  let { environmentId: t } = e;
  return t;
}
function Na(e) {
  let t = (0, $.c)(152),
    {
      theme: n,
      setTheme: r,
      followSystem: i,
      setFollowSystem: a,
      setThemeHalf: o,
      clearThemeHalves: s,
      themeHalves: c,
    } = Ee(),
    l = fn(),
    d = sn(),
    f;
  t[0] === l.textGenerationModelSelection
    ? (f = t[1])
    : ((f = L(l.textGenerationModelSelection ?? null, u.textGenerationModelSelection ?? null)),
      (t[0] = l.textGenerationModelSelection),
      (t[1] = f));
  let p = !f,
    m;
  t[2] === l ? (m = t[3]) : ((m = Li(l)), (t[2] = l), (t[3] = m));
  let h = m,
    g;
  t[4] === n ? (g = t[5]) : ((g = n === `system` ? [] : [`Theme`]), (t[4] = n), (t[5] = g));
  let _;
  t[6] === i ? (_ = t[7]) : ((_ = i ? [] : [`Follow system`]), (t[6] = i), (t[7] = _));
  let v;
  t[8] === c ? (v = t[9]) : ((v = c === null ? [] : [`Theme mix`]), (t[8] = c), (t[9] = v));
  let y;
  t[10] === l.appearanceContrast
    ? (y = t[11])
    : ((y = l.appearanceContrast === u.appearanceContrast ? [] : [`Contrast`]),
      (t[10] = l.appearanceContrast),
      (t[11] = y));
  let b;
  t[12] === l.glassOpacity
    ? (b = t[13])
    : ((b = l.glassOpacity === u.glassOpacity ? [] : [`Glass opacity`]),
      (t[12] = l.glassOpacity),
      (t[13] = b));
  let x;
  t[14] === l.diffColorScheme
    ? (x = t[15])
    : ((x = l.diffColorScheme === u.diffColorScheme ? [] : [`Diff colors`]),
      (t[14] = l.diffColorScheme),
      (t[15] = x));
  let S;
  t[16] === l.chatWidth
    ? (S = t[17])
    : ((S = l.chatWidth === u.chatWidth ? [] : [`Chat width`]), (t[16] = l.chatWidth), (t[17] = S));
  let C;
  t[18] === l.effortDisplay
    ? (C = t[19])
    : ((C = l.effortDisplay === u.effortDisplay ? [] : [`Effort display`]),
      (t[18] = l.effortDisplay),
      (t[19] = C));
  let w;
  t[20] === l.mathRenderingEnabled
    ? (w = t[21])
    : ((w = l.mathRenderingEnabled === u.mathRenderingEnabled ? [] : [`Render math`]),
      (t[20] = l.mathRenderingEnabled),
      (t[21] = w));
  let T;
  t[22] === l.panelAnimationDurationMs
    ? (T = t[23])
    : ((T = l.panelAnimationDurationMs === u.panelAnimationDurationMs ? [] : [`Panel animations`]),
      (t[22] = l.panelAnimationDurationMs),
      (t[23] = T));
  let E;
  t[24] === l.environmentIdentificationMode
    ? (E = t[25])
    : ((E =
        l.environmentIdentificationMode === u.environmentIdentificationMode
          ? []
          : [`Environment identification`]),
      (t[24] = l.environmentIdentificationMode),
      (t[25] = E));
  let D;
  t[26] === l.language
    ? (D = t[27])
    : ((D = l.language === u.language ? [] : [`Language`]), (t[26] = l.language), (t[27] = D));
  let O;
  t[28] === l.timestampFormat
    ? (O = t[29])
    : ((O = l.timestampFormat === u.timestampFormat ? [] : [`Time format`]),
      (t[28] = l.timestampFormat),
      (t[29] = O));
  let k;
  t[30] === l.notificationMode
    ? (k = t[31])
    : ((k = l.notificationMode === u.notificationMode ? [] : [`Thread notifications`]),
      (t[30] = l.notificationMode),
      (t[31] = k));
  let A;
  t[32] === l.inAppNotificationsEnabled
    ? (A = t[33])
    : ((A =
        l.inAppNotificationsEnabled === u.inAppNotificationsEnabled
          ? []
          : [`In-app notifications`]),
      (t[32] = l.inAppNotificationsEnabled),
      (t[33] = A));
  let j;
  t[34] === l.sidebarProjectGroupingMode
    ? (j = t[35])
    : ((j =
        l.sidebarProjectGroupingMode === u.sidebarProjectGroupingMode ? [] : [`Project Grouping`]),
      (t[34] = l.sidebarProjectGroupingMode),
      (t[35] = j));
  let M;
  t[36] === l.sidebarProjectSortOrder
    ? (M = t[37])
    : ((M = l.sidebarProjectSortOrder === u.sidebarProjectSortOrder ? [] : [`Project order`]),
      (t[36] = l.sidebarProjectSortOrder),
      (t[37] = M));
  let N;
  t[38] === l.sidebarWorkingShelfEnabled
    ? (N = t[39])
    : ((N =
        l.sidebarWorkingShelfEnabled === u.sidebarWorkingShelfEnabled ? [] : [`Working section`]),
      (t[38] = l.sidebarWorkingShelfEnabled),
      (t[39] = N));
  let P;
  t[40] === l.sidebarAutoSettleAfterDays
    ? (P = t[41])
    : ((P =
        l.sidebarAutoSettleAfterDays === u.sidebarAutoSettleAfterDays
          ? []
          : [`Auto-settle inactive threads`]),
      (t[40] = l.sidebarAutoSettleAfterDays),
      (t[41] = P));
  let F;
  t[42] === l.sidebarAutoSettleKeepPullRequests
    ? (F = t[43])
    : ((F =
        l.sidebarAutoSettleKeepPullRequests === u.sidebarAutoSettleKeepPullRequests
          ? []
          : [`Keep threads with a PR`]),
      (t[42] = l.sidebarAutoSettleKeepPullRequests),
      (t[43] = F));
  let I;
  t[44] === l.sidebarAutoSettleOnMerge
    ? (I = t[45])
    : ((I =
        l.sidebarAutoSettleOnMerge === u.sidebarAutoSettleOnMerge
          ? []
          : [`Auto-settle merged threads`]),
      (t[44] = l.sidebarAutoSettleOnMerge),
      (t[45] = I));
  let R;
  t[46] === l.autoResumeLimitedThreads
    ? (R = t[47])
    : ((R =
        l.autoResumeLimitedThreads === u.autoResumeLimitedThreads
          ? []
          : [`Resume after usage limits`]),
      (t[46] = l.autoResumeLimitedThreads),
      (t[47] = R));
  let z;
  t[48] === l.snoozeLimitedThreads
    ? (z = t[49])
    : ((z = l.snoozeLimitedThreads === u.snoozeLimitedThreads ? [] : [`Snooze until limits reset`]),
      (t[48] = l.snoozeLimitedThreads),
      (t[49] = z));
  let B;
  t[50] === l.snoozePresets
    ? (B = t[51])
    : ((B = L(l.snoozePresets, u.snoozePresets) ? [] : [`Snooze options`]),
      (t[50] = l.snoozePresets),
      (t[51] = B));
  let V;
  t[52] === l.wordWrap
    ? (V = t[53])
    : ((V = l.wordWrap === u.wordWrap ? [] : [`Word wrap`]), (t[52] = l.wordWrap), (t[53] = V));
  let H;
  t[54] === l.persistComposerContextStrip
    ? (H = t[55])
    : ((H =
        l.persistComposerContextStrip === u.persistComposerContextStrip
          ? []
          : [`Composer context`]),
      (t[54] = l.persistComposerContextStrip),
      (t[55] = H));
  let U;
  if (
    t[56] !== h ||
    t[57] !== p ||
    t[58] !== l ||
    t[59] !== w ||
    t[60] !== T ||
    t[61] !== E ||
    t[62] !== D ||
    t[63] !== O ||
    t[64] !== k ||
    t[65] !== A ||
    t[66] !== j ||
    t[67] !== M ||
    t[68] !== N ||
    t[69] !== g ||
    t[70] !== P ||
    t[71] !== F ||
    t[72] !== I ||
    t[73] !== R ||
    t[74] !== z ||
    t[75] !== B ||
    t[76] !== V ||
    t[77] !== H ||
    t[78] !== _ ||
    t[79] !== v ||
    t[80] !== y ||
    t[81] !== b ||
    t[82] !== x ||
    t[83] !== S ||
    t[84] !== C
  ) {
    let e;
    t[86] === l.diffFilesCollapsed
      ? (e = t[87])
      : ((e = l.diffFilesCollapsed === u.diffFilesCollapsed ? [] : [`Default diff file state`]),
        (t[86] = l.diffFilesCollapsed),
        (t[87] = e));
    let n;
    t[88] === l.diffIgnoreWhitespace
      ? (n = t[89])
      : ((n = l.diffIgnoreWhitespace === u.diffIgnoreWhitespace ? [] : [`Diff whitespace changes`]),
        (t[88] = l.diffIgnoreWhitespace),
        (t[89] = n));
    let r;
    t[90] === l.diffLayout
      ? (r = t[91])
      : ((r = l.diffLayout === u.diffLayout ? [] : [`Diff layout`]),
        (t[90] = l.diffLayout),
        (t[91] = r));
    let i;
    t[92] === l.proactivePanelsEnabled
      ? (i = t[93])
      : ((i =
          l.proactivePanelsEnabled === u.proactivePanelsEnabled
            ? []
            : [`Open pull requests and changes panels proactively`]),
        (t[92] = l.proactivePanelsEnabled),
        (t[93] = i));
    let a;
    t[94] === l.showSkillsInSlashMenu
      ? (a = t[95])
      : ((a =
          l.showSkillsInSlashMenu === u.showSkillsInSlashMenu ? [] : [`Show skills in slash menu`]),
        (t[94] = l.showSkillsInSlashMenu),
        (t[95] = a));
    let o;
    t[96] === l.composerRichTextEnabled
      ? (o = t[97])
      : ((o =
          l.composerRichTextEnabled === u.composerRichTextEnabled ? [] : [`Rich text composer`]),
        (t[96] = l.composerRichTextEnabled),
        (t[97] = o));
    let s;
    t[98] === l.sendShortcut
      ? (s = t[99])
      : ((s = l.sendShortcut === u.sendShortcut ? [] : [`Send shortcut`]),
        (t[98] = l.sendShortcut),
        (t[99] = s));
    let c;
    t[100] === l.followUpBehavior
      ? (c = t[101])
      : ((c = l.followUpBehavior === u.followUpBehavior ? [] : [`Follow-up behavior`]),
        (t[100] = l.followUpBehavior),
        (t[101] = c));
    let d;
    t[102] === l.toolCallVisibility
      ? (d = t[103])
      : ((d = l.toolCallVisibility === u.toolCallVisibility ? [] : [`Tool calls in chat`]),
        (t[102] = l.toolCallVisibility),
        (t[103] = d));
    let f;
    t[104] === l.screenReaderAnnouncements
      ? (f = t[105])
      : ((f =
          l.screenReaderAnnouncements === u.screenReaderAnnouncements
            ? []
            : [`Screen reader announcements`]),
        (t[104] = l.screenReaderAnnouncements),
        (t[105] = f));
    let m;
    t[106] === l.screenReaderWindowTitle
      ? (m = t[107])
      : ((m =
          l.screenReaderWindowTitle === u.screenReaderWindowTitle
            ? []
            : [`Screen reader window title`]),
        (t[106] = l.screenReaderWindowTitle),
        (t[107] = m));
    let L;
    t[108] === l.responseStreamingMode
      ? (L = t[109])
      : ((L = l.responseStreamingMode === u.responseStreamingMode ? [] : [`Response streaming`]),
        (t[108] = l.responseStreamingMode),
        (t[109] = L));
    let W;
    t[110] === l.enableProviderUpdateChecks
      ? (W = t[111])
      : ((W =
          l.enableProviderUpdateChecks === u.enableProviderUpdateChecks
            ? []
            : [`Provider update checks`]),
        (t[110] = l.enableProviderUpdateChecks),
        (t[111] = W));
    let G;
    t[112] === l.continueThreadsAfterServerUpdate
      ? (G = t[113])
      : ((G =
          l.continueThreadsAfterServerUpdate === u.continueThreadsAfterServerUpdate
            ? []
            : [`Continue threads after restarts`]),
        (t[112] = l.continueThreadsAfterServerUpdate),
        (t[113] = G));
    let ee;
    t[114] === h
      ? (ee = t[115])
      : ((ee = h ? [`Background activity`] : []), (t[114] = h), (t[115] = ee));
    let te;
    t[116] === l.keepAwakeWhileAgentsWork
      ? (te = t[117])
      : ((te =
          l.keepAwakeWhileAgentsWork === u.keepAwakeWhileAgentsWork
            ? []
            : [`Keep awake while agents work`]),
        (t[116] = l.keepAwakeWhileAgentsWork),
        (t[117] = te));
    let ne;
    t[118] === l.defaultThreadEnvMode
      ? (ne = t[119])
      : ((ne = l.defaultThreadEnvMode === u.defaultThreadEnvMode ? [] : [`New thread mode`]),
        (t[118] = l.defaultThreadEnvMode),
        (t[119] = ne));
    let re;
    t[120] === l.newWorktreesStartFromOrigin
      ? (re = t[121])
      : ((re =
          l.newWorktreesStartFromOrigin === u.newWorktreesStartFromOrigin
            ? []
            : [`New worktrees start from remote`]),
        (t[120] = l.newWorktreesStartFromOrigin),
        (t[121] = re));
    let ie;
    t[122] === l.addProjectBaseDirectory
      ? (ie = t[123])
      : ((ie =
          l.addProjectBaseDirectory === u.addProjectBaseDirectory
            ? []
            : [`Add project base directory`]),
        (t[122] = l.addProjectBaseDirectory),
        (t[123] = ie));
    let ae;
    t[124] === l.ghqCloneLayout
      ? (ae = t[125])
      : ((ae = l.ghqCloneLayout === u.ghqCloneLayout ? [] : [`Clone into host folders`]),
        (t[124] = l.ghqCloneLayout),
        (t[125] = ae));
    let K;
    t[126] === l.confirmThreadUnpin
      ? (K = t[127])
      : ((K = l.confirmThreadUnpin === u.confirmThreadUnpin ? [] : [`Unpin confirmation`]),
        (t[126] = l.confirmThreadUnpin),
        (t[127] = K));
    let oe;
    t[128] === l.confirmThreadArchive
      ? (oe = t[129])
      : ((oe = l.confirmThreadArchive === u.confirmThreadArchive ? [] : [`Archive confirmation`]),
        (t[128] = l.confirmThreadArchive),
        (t[129] = oe));
    let se;
    t[130] === l.confirmThreadDelete
      ? (se = t[131])
      : ((se = l.confirmThreadDelete === u.confirmThreadDelete ? [] : [`Delete confirmation`]),
        (t[130] = l.confirmThreadDelete),
        (t[131] = se));
    let ce;
    t[132] === l.confirmQuit
      ? (ce = t[133])
      : ((ce = l.confirmQuit === u.confirmQuit ? [] : [`Quit shortcut`]),
        (t[132] = l.confirmQuit),
        (t[133] = ce));
    let le;
    t[134] === p
      ? (le = t[135])
      : ((le = p ? [`Text generation model`] : []), (t[134] = p), (t[135] = le));
    let ue;
    t[136] === l.threadTitleInstructions
      ? (ue = t[137])
      : ((ue =
          l.threadTitleInstructions === u.threadTitleInstructions
            ? []
            : [`Thread title instructions`]),
        (t[136] = l.threadTitleInstructions),
        (t[137] = ue));
    let de;
    (t[138] === l.enableAgentBrowserAccess
      ? (de = t[139])
      : ((de =
          l.enableAgentBrowserAccess === u.enableAgentBrowserAccess
            ? []
            : [`Agent browser access`]),
        (t[138] = l.enableAgentBrowserAccess),
        (t[139] = de)),
      (U = [
        ...g,
        ..._,
        ...v,
        ...y,
        ...b,
        ...x,
        ...S,
        ...C,
        ...w,
        ...T,
        ...E,
        ...D,
        ...O,
        ...k,
        ...A,
        ...j,
        ...M,
        ...N,
        ...P,
        ...F,
        ...I,
        ...R,
        ...z,
        ...B,
        ...V,
        ...H,
        ...Ri(l),
        ...e,
        ...n,
        ...r,
        ...i,
        ...a,
        ...o,
        ...s,
        ...c,
        ...d,
        ...f,
        ...m,
        ...L,
        ...W,
        ...G,
        ...ee,
        ...te,
        ...ne,
        ...re,
        ...ie,
        ...ae,
        ...K,
        ...oe,
        ...se,
        ...ce,
        ...le,
        ...ue,
        ...Bi(l),
        ...de,
      ]),
      (t[56] = h),
      (t[57] = p),
      (t[58] = l),
      (t[59] = w),
      (t[60] = T),
      (t[61] = E),
      (t[62] = D),
      (t[63] = O),
      (t[64] = k),
      (t[65] = A),
      (t[66] = j),
      (t[67] = M),
      (t[68] = N),
      (t[69] = g),
      (t[70] = P),
      (t[71] = F),
      (t[72] = I),
      (t[73] = R),
      (t[74] = z),
      (t[75] = B),
      (t[76] = V),
      (t[77] = H),
      (t[78] = _),
      (t[79] = v),
      (t[80] = y),
      (t[81] = b),
      (t[82] = x),
      (t[83] = S),
      (t[84] = C),
      (t[85] = U));
  } else U = t[85];
  let W = U,
    G;
  t[140] !== W ||
  t[141] !== s ||
  t[142] !== e ||
  t[143] !== a ||
  t[144] !== r ||
  t[145] !== o ||
  t[146] !== n ||
  t[147] !== d
    ? ((G = async () => {
        if (
          W.length === 0 ||
          !(await (Ne() ?? Me()).dialogs.confirm(
            [`Restore default settings?`, `This will reset: ${W.join(`, `)}.`].join(`
`),
            { variant: `destructive` },
          ))
        )
          return;
        let t = n;
        try {
          t = Te();
        } catch {}
        let i = we(),
          c = t !== `system`,
          l = i !== null,
          f = De(t) !== `system`,
          p = Pa,
          m = i;
        c && !r(`system`)
          ? p()
          : (l && !s()) || (f && !a(!0))
            ? (c && r(t), m?.light && o(`light`, m.light), m?.dark && o(`dark`, m.dark), p())
            : (d({
                appearanceContrast: u.appearanceContrast,
                diffColorScheme: u.diffColorScheme,
                chatWidth: u.chatWidth,
                effortDisplay: u.effortDisplay,
                mathRenderingEnabled: u.mathRenderingEnabled,
                language: u.language,
                timestampFormat: u.timestampFormat,
                notificationMode: u.notificationMode,
                inAppNotificationsEnabled: u.inAppNotificationsEnabled,
                wordWrap: u.wordWrap,
                persistComposerContextStrip: u.persistComposerContextStrip,
                diffFilesCollapsed: u.diffFilesCollapsed,
                diffIgnoreWhitespace: u.diffIgnoreWhitespace,
                diffLayout: u.diffLayout,
                proactivePanelsEnabled: u.proactivePanelsEnabled,
                showSkillsInSlashMenu: u.showSkillsInSlashMenu,
                composerRichTextEnabled: u.composerRichTextEnabled,
                sendShortcut: u.sendShortcut,
                followUpBehavior: u.followUpBehavior,
                toolCallVisibility: u.toolCallVisibility,
                screenReaderAnnouncements: u.screenReaderAnnouncements,
                screenReaderWindowTitle: u.screenReaderWindowTitle,
                environmentIdentificationMode: u.environmentIdentificationMode,
                glassOpacity: u.glassOpacity,
                panelAnimationDurationMs: u.panelAnimationDurationMs,
                sidebarProjectGroupingMode: u.sidebarProjectGroupingMode,
                sidebarProjectSortOrder: u.sidebarProjectSortOrder,
                sidebarWorkingShelfEnabled: u.sidebarWorkingShelfEnabled,
                sidebarAutoSettleAfterDays: u.sidebarAutoSettleAfterDays,
                sidebarAutoSettleKeepPullRequests: u.sidebarAutoSettleKeepPullRequests,
                sidebarAutoSettleOnMerge: u.sidebarAutoSettleOnMerge,
                autoResumeLimitedThreads: u.autoResumeLimitedThreads,
                snoozeLimitedThreads: u.snoozeLimitedThreads,
                snoozePresets: u.snoozePresets,
                responseStreamingMode: u.responseStreamingMode,
                enableProviderUpdateChecks: u.enableProviderUpdateChecks,
                continueThreadsAfterServerUpdate: u.continueThreadsAfterServerUpdate,
                backgroundActivity: u.backgroundActivity,
                keepAwakeWhileAgentsWork: u.keepAwakeWhileAgentsWork,
                backgroundActivityProfile: u.backgroundActivityProfile,
                automaticGitFetchInterval: u.automaticGitFetchInterval,
                providerHealthRefreshInterval: u.providerHealthRefreshInterval,
                defaultThreadEnvMode: u.defaultThreadEnvMode,
                newWorktreesStartFromOrigin: u.newWorktreesStartFromOrigin,
                addProjectBaseDirectory: u.addProjectBaseDirectory,
                ghqCloneLayout: u.ghqCloneLayout,
                confirmThreadArchive: u.confirmThreadArchive,
                confirmThreadDelete: u.confirmThreadDelete,
                confirmThreadUnpin: u.confirmThreadUnpin,
                confirmQuit: u.confirmQuit,
                textGenerationModelSelection: u.textGenerationModelSelection,
                threadTitleInstructions: u.threadTitleInstructions,
                fontFamilySans: u.fontFamilySans,
                fontFamilyComposer: u.fontFamilyComposer,
                fontFamilyCode: u.fontFamilyCode,
                fontFamilyTerminal: u.fontFamilyTerminal,
                fontSizeInterface: u.fontSizeInterface,
                fontSizePrompt: u.fontSizePrompt,
                fontSizeCode: u.fontSizeCode,
                fontSizeTerminal: u.fontSizeTerminal,
                browserDefaultViewport: u.browserDefaultViewport,
                browserDefaultZoomFactor: u.browserDefaultZoomFactor,
                browserDefaultAppearance: u.browserDefaultAppearance,
                browserRecordingFrameRate: u.browserRecordingFrameRate,
                browserRecordingShowKeyPresses: u.browserRecordingShowKeyPresses,
                browserRecordingShowMousePresses: u.browserRecordingShowMousePresses,
                browserLinkTarget: u.browserLinkTarget,
                browserSearchEngine: u.browserSearchEngine,
                browserCustomSearchUrl: u.browserCustomSearchUrl,
                browserAutoShowFloatingPreview: u.browserAutoShowFloatingPreview,
                pullRequestLinksOpenInApp: u.pullRequestLinksOpenInApp,
                enableAgentBrowserAccess: u.enableAgentBrowserAccess,
              }),
              e?.());
      }),
      (t[140] = W),
      (t[141] = s),
      (t[142] = e),
      (t[143] = a),
      (t[144] = r),
      (t[145] = o),
      (t[146] = n),
      (t[147] = d),
      (t[148] = G))
    : (G = t[148]);
  let ee = G,
    te;
  return (
    t[149] !== W || t[150] !== ee
      ? ((te = { changedSettingLabels: W, restoreDefaults: ee }),
        (t[149] = W),
        (t[150] = ee),
        (t[151] = te))
      : (te = t[151]),
    te
  );
}
function Pa() {
  Ae.add(
    Re({ type: `error`, title: `Couldn’t restore theme settings`, description: `Try again.` }),
  );
}
var Fa = u.sidebarAutoSettleAfterDays ?? 7;
function Ia(e) {
  let t = (0, $.c)(18),
    { value: n, onCommit: r } = e,
    i;
  t[0] === n ? (i = t[1]) : ((i = () => qi(n)), (t[0] = n), (t[1] = i));
  let [a, o] = (0, Z.useState)(i),
    s;
  t[2] !== a || t[3] !== n ? ((s = Ji(a, n)), (t[2] = a), (t[3] = n), (t[4] = s)) : (s = t[4]);
  let c = s;
  c !== a && o(c);
  let l;
  t[5] !== c || t[6] !== r
    ? ((l = () => {
        let e = Zi(c);
        if ((o(e.field), e.submit === null)) return;
        let { revision: t } = e.field;
        r(e.submit, { onFailed: () => o((e) => Qi(e, t)) });
      }),
      (t[5] = c),
      (t[6] = r),
      (t[7] = l))
    : (l = t[7]);
  let u = l,
    d;
  t[8] === c ? (d = t[9]) : ((d = (e) => o(Yi(c, e.target.value))), (t[8] = c), (t[9] = d));
  let f;
  t[10] !== u || t[11] !== c
    ? ((f = (e) => {
        e.nativeEvent.isComposing ||
          (e.key === `Enter` && u(),
          e.key === `Escape` && c.dirty && (e.preventDefault(), e.stopPropagation(), o(Xi(c))));
      }),
      (t[10] = u),
      (t[11] = c),
      (t[12] = f))
    : (f = t[12]);
  let p;
  return (
    t[13] !== u || t[14] !== c.draft || t[15] !== d || t[16] !== f
      ? ((p = (0, Q.jsx)(ee, {
          size: `sm`,
          type: `number`,
          min: 1,
          max: 90,
          className: `w-full sm:w-24`,
          value: c.draft,
          onChange: d,
          onBlur: u,
          onKeyDown: f,
          "aria-label": `Days of inactivity before auto-settle`,
        })),
        (t[13] = u),
        (t[14] = c.draft),
        (t[15] = d),
        (t[16] = f),
        (t[17] = p))
      : (p = t[17]),
    p
  );
}
function La() {
  let e = (0, $.c)(2),
    t = dr(),
    n;
  return (
    e[0] === t
      ? (n = e[1])
      : ((n = (e) => {
          let n = J(e);
          return { ...n, title: t(n.title) };
        }),
        (e[0] = t),
        (e[1] = n)),
    n
  );
}
function Ra() {
  let e = (0, $.c)(256),
    t = ur(),
    n = dr(),
    r = La(),
    i = fn(),
    a = sn(),
    o;
  e[0] === Symbol.for(`react.memo_cache_sentinel`) ? ((o = Fi()), (e[0] = o)) : (o = e[0]);
  let s = (0, Z.useRef)(o),
    c;
  e[1] === i.language
    ? (c = e[2])
    : ((c = It.includes(i.language) ? i.language : Gt), (e[1] = i.language), (e[2] = c));
  let l = c,
    d;
  e[3] === t ? (d = e[4]) : ((d = t(`Notifications`)), (e[3] = t), (e[4] = d));
  let f;
  e[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Q.jsx)($r, {})), (e[5] = f))
    : (f = e[5]);
  let p;
  e[6] === r ? (p = e[7]) : ((p = r(`in-app-notifications`)), (e[6] = r), (e[7] = p));
  let h;
  e[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, Q.jsx)(Zr, {
        children: `Show a toast when another thread finishes, fails, or needs input or approval while this app has focus.`,
      })),
      (e[8] = h))
    : (h = e[8]);
  let g = i.inAppNotificationsEnabled,
    _;
  e[9] === a
    ? (_ = e[10])
    : ((_ = (e) => a({ inAppNotificationsEnabled: e })), (e[9] = a), (e[10] = _));
  let v;
  e[11] === t ? (v = e[12]) : ((v = t(`In-app notifications`)), (e[11] = t), (e[12] = v));
  let y;
  e[13] !== i.inAppNotificationsEnabled || e[14] !== _ || e[15] !== v
    ? ((y = (0, Q.jsx)(qt, { checked: g, onCheckedChange: _, "aria-label": v })),
      (e[13] = i.inAppNotificationsEnabled),
      (e[14] = _),
      (e[15] = v),
      (e[16] = y))
    : (y = e[16]);
  let b;
  e[17] !== p || e[18] !== y
    ? ((b = (0, Q.jsx)(Y, { ...p, description: h, control: y })),
      (e[17] = p),
      (e[18] = y),
      (e[19] = b))
    : (b = e[19]);
  let x;
  e[20] !== b || e[21] !== d
    ? ((x = (0, Q.jsxs)(mn, { id: `notifications`, title: d, children: [f, b] })),
      (e[20] = b),
      (e[21] = d),
      (e[22] = x))
    : (x = e[22]);
  let S;
  e[23] === t ? (S = e[24]) : ((S = t(`Sidebar`)), (e[23] = t), (e[24] = S));
  let C;
  e[25] === r ? (C = e[26]) : ((C = r(`project-grouping`)), (e[25] = r), (e[26] = C));
  let w;
  e[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, Q.jsx)(Zr, { children: `Combine matching repositories across environments.` })),
      (e[27] = w))
    : (w = e[27]);
  let T;
  e[28] !== i.sidebarProjectGroupingMode || e[29] !== a
    ? ((T =
        i.sidebarProjectGroupingMode === u.sidebarProjectGroupingMode
          ? null
          : (0, Q.jsx)(X, {
              label: `project grouping`,
              onClick: () => a({ sidebarProjectGroupingMode: u.sidebarProjectGroupingMode }),
            })),
      (e[28] = i.sidebarProjectGroupingMode),
      (e[29] = a),
      (e[30] = T))
    : (T = e[30]);
  let E;
  e[31] === i.sidebarProjectGroupingMode
    ? (E = e[32])
    : ((E = Mi(i.sidebarProjectGroupingMode)), (e[31] = i.sidebarProjectGroupingMode), (e[32] = E));
  let D;
  e[33] !== i.sidebarProjectGroupingMode || e[34] !== a
    ? ((D = (e) => {
        (!e &&
          i.sidebarProjectGroupingMode !== `separate` &&
          ((s.current = i.sidebarProjectGroupingMode), Ii(i.sidebarProjectGroupingMode)),
          a({ sidebarProjectGroupingMode: Ni(e, s.current) }));
      }),
      (e[33] = i.sidebarProjectGroupingMode),
      (e[34] = a),
      (e[35] = D))
    : (D = e[35]);
  let O;
  e[36] === t ? (O = e[37]) : ((O = t(`Project grouping`)), (e[36] = t), (e[37] = O));
  let k;
  e[38] !== E || e[39] !== D || e[40] !== O
    ? ((k = (0, Q.jsx)(qt, { checked: E, onCheckedChange: D, "aria-label": O })),
      (e[38] = E),
      (e[39] = D),
      (e[40] = O),
      (e[41] = k))
    : (k = e[41]);
  let A;
  e[42] !== C || e[43] !== T || e[44] !== k
    ? ((A = (0, Q.jsx)(Y, { ...C, description: w, resetAction: T, control: k })),
      (e[42] = C),
      (e[43] = T),
      (e[44] = k),
      (e[45] = A))
    : (A = e[45]);
  let j;
  e[46] === r ? (j = e[47]) : ((j = r(`project-order`)), (e[46] = r), (e[47] = j));
  let M;
  e[48] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, Q.jsx)(Zr, {
        children: `Order of projects in the sidebar project picker and command palette.`,
      })),
      (e[48] = M))
    : (M = e[48]);
  let N;
  e[49] !== i.sidebarProjectSortOrder || e[50] !== a
    ? ((N =
        i.sidebarProjectSortOrder === u.sidebarProjectSortOrder
          ? null
          : (0, Q.jsx)(X, {
              label: `project order`,
              onClick: () => a({ sidebarProjectSortOrder: u.sidebarProjectSortOrder }),
            })),
      (e[49] = i.sidebarProjectSortOrder),
      (e[50] = a),
      (e[51] = N))
    : (N = e[51]);
  let P = i.sidebarProjectSortOrder,
    F;
  e[52] === a
    ? (F = e[53])
    : ((F = (e) => {
        wa(e) && a({ sidebarProjectSortOrder: e });
      }),
      (e[52] = a),
      (e[53] = F));
  let I;
  e[54] === t ? (I = e[55]) : ((I = t(`Project order`)), (e[54] = t), (e[55] = I));
  let L = Ca[i.sidebarProjectSortOrder],
    R;
  e[56] !== n || e[57] !== L ? ((R = n(L)), (e[56] = n), (e[57] = L), (e[58] = R)) : (R = e[58]);
  let z;
  e[59] === R ? (z = e[60]) : ((z = (0, Q.jsx)(be, { children: R })), (e[59] = R), (e[60] = z));
  let V;
  e[61] !== I || e[62] !== z
    ? ((V = (0, Q.jsx)(Se, {
        size: `sm`,
        className: `w-full sm:w-44`,
        "aria-label": I,
        children: z,
      })),
      (e[61] = I),
      (e[62] = z),
      (e[63] = V))
    : (V = e[63]);
  let H;
  e[64] === n
    ? (H = e[65])
    : ((H = m.literals.map((e) =>
        (0, Q.jsx)(q, { hideIndicator: !0, value: e, children: n(Ca[e]) }, e),
      )),
      (e[64] = n),
      (e[65] = H));
  let U;
  e[66] === H
    ? (U = e[67])
    : ((U = (0, Q.jsx)(xe, { align: `end`, alignItemWithTrigger: !1, children: H })),
      (e[66] = H),
      (e[67] = U));
  let W;
  e[68] !== i.sidebarProjectSortOrder || e[69] !== F || e[70] !== V || e[71] !== U
    ? ((W = (0, Q.jsxs)(Ce, { value: P, onValueChange: F, children: [V, U] })),
      (e[68] = i.sidebarProjectSortOrder),
      (e[69] = F),
      (e[70] = V),
      (e[71] = U),
      (e[72] = W))
    : (W = e[72]);
  let G;
  e[73] !== j || e[74] !== N || e[75] !== W
    ? ((G = (0, Q.jsx)(Y, { ...j, description: M, resetAction: N, control: W })),
      (e[73] = j),
      (e[74] = N),
      (e[75] = W),
      (e[76] = G))
    : (G = e[76]);
  let ee;
  e[77] === r ? (ee = e[78]) : ((ee = r(`working-shelf`)), (e[77] = r), (e[78] = ee));
  let te;
  e[79] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = (0, Q.jsx)(Zr, {
        children: `Fold working and monitoring threads into a Working section. They return to the top of the inbox when they need you. The boring sidebar in Labs has no Working section.`,
      })),
      (e[79] = te))
    : (te = e[79]);
  let ne;
  e[80] !== i.sidebarWorkingShelfEnabled || e[81] !== a
    ? ((ne =
        i.sidebarWorkingShelfEnabled === u.sidebarWorkingShelfEnabled
          ? null
          : (0, Q.jsx)(X, {
              label: `working section`,
              onClick: () => a({ sidebarWorkingShelfEnabled: u.sidebarWorkingShelfEnabled }),
            })),
      (e[80] = i.sidebarWorkingShelfEnabled),
      (e[81] = a),
      (e[82] = ne))
    : (ne = e[82]);
  let re = i.sidebarWorkingShelfEnabled,
    ie;
  e[83] === a
    ? (ie = e[84])
    : ((ie = (e) => a({ sidebarWorkingShelfEnabled: !!e })), (e[83] = a), (e[84] = ie));
  let ae;
  e[85] === t ? (ae = e[86]) : ((ae = t(`Working section`)), (e[85] = t), (e[86] = ae));
  let K;
  e[87] !== i.sidebarWorkingShelfEnabled || e[88] !== ie || e[89] !== ae
    ? ((K = (0, Q.jsx)(qt, { checked: re, onCheckedChange: ie, "aria-label": ae })),
      (e[87] = i.sidebarWorkingShelfEnabled),
      (e[88] = ie),
      (e[89] = ae),
      (e[90] = K))
    : (K = e[90]);
  let oe;
  e[91] !== ee || e[92] !== ne || e[93] !== K
    ? ((oe = (0, Q.jsx)(Y, { ...ee, description: te, resetAction: ne, control: K })),
      (e[91] = ee),
      (e[92] = ne),
      (e[93] = K),
      (e[94] = oe))
    : (oe = e[94]);
  let se;
  e[95] !== S || e[96] !== A || e[97] !== G || e[98] !== oe
    ? ((se = (0, Q.jsxs)(mn, { id: `sidebar`, title: S, children: [A, G, oe] })),
      (e[95] = S),
      (e[96] = A),
      (e[97] = G),
      (e[98] = oe),
      (e[99] = se))
    : (se = e[99]);
  let ce;
  e[100] === t ? (ce = e[101]) : ((ce = t(`Confirmations`)), (e[100] = t), (e[101] = ce));
  let le;
  e[102] === r ? (le = e[103]) : ((le = r(`unpin-confirmation`)), (e[102] = r), (e[103] = le));
  let ue;
  e[104] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = (0, Q.jsx)(Zr, {
        children: `Ask before unpinning a thread from the pinned section.`,
      })),
      (e[104] = ue))
    : (ue = e[104]);
  let de;
  e[105] !== i.confirmThreadUnpin || e[106] !== a
    ? ((de =
        i.confirmThreadUnpin === u.confirmThreadUnpin
          ? null
          : (0, Q.jsx)(X, {
              label: `unpin confirmation`,
              onClick: () => a({ confirmThreadUnpin: u.confirmThreadUnpin }),
            })),
      (e[105] = i.confirmThreadUnpin),
      (e[106] = a),
      (e[107] = de))
    : (de = e[107]);
  let fe = i.confirmThreadUnpin,
    pe;
  e[108] === a
    ? (pe = e[109])
    : ((pe = (e) => a({ confirmThreadUnpin: !!e })), (e[108] = a), (e[109] = pe));
  let me;
  e[110] === t
    ? (me = e[111])
    : ((me = t(`Confirm thread unpinning`)), (e[110] = t), (e[111] = me));
  let he;
  e[112] !== i.confirmThreadUnpin || e[113] !== pe || e[114] !== me
    ? ((he = (0, Q.jsx)(qt, { checked: fe, onCheckedChange: pe, "aria-label": me })),
      (e[112] = i.confirmThreadUnpin),
      (e[113] = pe),
      (e[114] = me),
      (e[115] = he))
    : (he = e[115]);
  let ge;
  e[116] !== le || e[117] !== de || e[118] !== he
    ? ((ge = (0, Q.jsx)(Y, { ...le, description: ue, resetAction: de, control: he })),
      (e[116] = le),
      (e[117] = de),
      (e[118] = he),
      (e[119] = ge))
    : (ge = e[119]);
  let _e;
  e[120] === r ? (_e = e[121]) : ((_e = r(`archive-confirmation`)), (e[120] = r), (e[121] = _e));
  let ve;
  e[122] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ve = (0, Q.jsx)(Zr, {
        children: `Require a second click on the inline archive action before a thread is archived.`,
      })),
      (e[122] = ve))
    : (ve = e[122]);
  let ye;
  e[123] !== i.confirmThreadArchive || e[124] !== a
    ? ((ye =
        i.confirmThreadArchive === u.confirmThreadArchive
          ? null
          : (0, Q.jsx)(X, {
              label: `archive confirmation`,
              onClick: () => a({ confirmThreadArchive: u.confirmThreadArchive }),
            })),
      (e[123] = i.confirmThreadArchive),
      (e[124] = a),
      (e[125] = ye))
    : (ye = e[125]);
  let we = i.confirmThreadArchive,
    Te;
  e[126] === a
    ? (Te = e[127])
    : ((Te = (e) => a({ confirmThreadArchive: !!e })), (e[126] = a), (e[127] = Te));
  let Ee;
  e[128] === t
    ? (Ee = e[129])
    : ((Ee = t(`Confirm thread archiving`)), (e[128] = t), (e[129] = Ee));
  let De;
  e[130] !== i.confirmThreadArchive || e[131] !== Te || e[132] !== Ee
    ? ((De = (0, Q.jsx)(qt, { checked: we, onCheckedChange: Te, "aria-label": Ee })),
      (e[130] = i.confirmThreadArchive),
      (e[131] = Te),
      (e[132] = Ee),
      (e[133] = De))
    : (De = e[133]);
  let Oe;
  e[134] !== _e || e[135] !== ye || e[136] !== De
    ? ((Oe = (0, Q.jsx)(Y, { ..._e, description: ve, resetAction: ye, control: De })),
      (e[134] = _e),
      (e[135] = ye),
      (e[136] = De),
      (e[137] = Oe))
    : (Oe = e[137]);
  let ke;
  e[138] === r ? (ke = e[139]) : ((ke = r(`delete-confirmation`)), (e[138] = r), (e[139] = ke));
  let Ae;
  e[140] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ae = (0, Q.jsx)(Zr, { children: `Ask before deleting a thread and its chat history.` })),
      (e[140] = Ae))
    : (Ae = e[140]);
  let je;
  e[141] !== i.confirmThreadDelete || e[142] !== a
    ? ((je =
        i.confirmThreadDelete === u.confirmThreadDelete
          ? null
          : (0, Q.jsx)(X, {
              label: `delete confirmation`,
              onClick: () => a({ confirmThreadDelete: u.confirmThreadDelete }),
            })),
      (e[141] = i.confirmThreadDelete),
      (e[142] = a),
      (e[143] = je))
    : (je = e[143]);
  let Me = i.confirmThreadDelete,
    Ne;
  e[144] === a
    ? (Ne = e[145])
    : ((Ne = (e) => a({ confirmThreadDelete: !!e })), (e[144] = a), (e[145] = Ne));
  let Pe;
  e[146] === t ? (Pe = e[147]) : ((Pe = t(`Confirm thread deletion`)), (e[146] = t), (e[147] = Pe));
  let Fe;
  e[148] !== i.confirmThreadDelete || e[149] !== Ne || e[150] !== Pe
    ? ((Fe = (0, Q.jsx)(qt, { checked: Me, onCheckedChange: Ne, "aria-label": Pe })),
      (e[148] = i.confirmThreadDelete),
      (e[149] = Ne),
      (e[150] = Pe),
      (e[151] = Fe))
    : (Fe = e[151]);
  let Ie;
  e[152] !== ke || e[153] !== je || e[154] !== Fe
    ? ((Ie = (0, Q.jsx)(Y, { ...ke, description: Ae, resetAction: je, control: Fe })),
      (e[152] = ke),
      (e[153] = je),
      (e[154] = Fe),
      (e[155] = Ie))
    : (Ie = e[155]);
  let Le;
  e[156] !== t || e[157] !== n || e[158] !== r || e[159] !== i.confirmQuit || e[160] !== a
    ? ((Le = B
        ? (0, Q.jsx)(Y, {
            ...r(`quit-confirmation`),
            description: (0, Q.jsx)(Zr, { children: `Hold mode also quits on two quick presses.` }),
            resetAction:
              i.confirmQuit === u.confirmQuit
                ? null
                : (0, Q.jsx)(X, {
                    label: `quit shortcut behavior`,
                    onClick: () => a({ confirmQuit: u.confirmQuit }),
                  }),
            control: (0, Q.jsxs)(Ce, {
              value: i.confirmQuit,
              onValueChange: (e) => {
                (e === `direct` || e === `hold` || e === `double-click`) && a({ confirmQuit: e });
              },
              children: [
                (0, Q.jsx)(Se, {
                  size: `sm`,
                  className: `w-full sm:w-40`,
                  "aria-label": t(`Quit shortcut behavior`),
                  children: (0, Q.jsx)(be, { children: n(Da[i.confirmQuit]) }),
                }),
                (0, Q.jsx)(xe, {
                  align: `end`,
                  alignItemWithTrigger: !1,
                  children: Object.entries(Da).map((e) => {
                    let [t, r] = e;
                    return (0, Q.jsx)(q, { hideIndicator: !0, value: t, children: n(r) }, t);
                  }),
                }),
              ],
            }),
          })
        : null),
      (e[156] = t),
      (e[157] = n),
      (e[158] = r),
      (e[159] = i.confirmQuit),
      (e[160] = a),
      (e[161] = Le))
    : (Le = e[161]);
  let Re;
  e[162] !== ce || e[163] !== ge || e[164] !== Oe || e[165] !== Ie || e[166] !== Le
    ? ((Re = (0, Q.jsxs)(mn, { id: `confirmations`, title: ce, children: [ge, Oe, Ie, Le] })),
      (e[162] = ce),
      (e[163] = ge),
      (e[164] = Oe),
      (e[165] = Ie),
      (e[166] = Le),
      (e[167] = Re))
    : (Re = e[167]);
  let ze;
  e[168] === t ? (ze = e[169]) : ((ze = t(`Display`)), (e[168] = t), (e[169] = ze));
  let Be;
  e[170] === r ? (Be = e[171]) : ((Be = r(`language`)), (e[170] = r), (e[171] = Be));
  let Ve;
  e[172] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ve = (0, Q.jsx)(Zr, { children: `System default follows your browser or OS language.` })),
      (e[172] = Ve))
    : (Ve = e[172]);
  let He;
  e[173] !== i.language || e[174] !== a
    ? ((He =
        i.language === u.language
          ? null
          : (0, Q.jsx)(X, { label: `language`, onClick: () => a({ language: u.language }) })),
      (e[173] = i.language),
      (e[174] = a),
      (e[175] = He))
    : (He = e[175]);
  let Ue;
  e[176] === a
    ? (Ue = e[177])
    : ((Ue = (e) => {
        e && a({ language: e });
      }),
      (e[176] = a),
      (e[177] = Ue));
  let We;
  e[178] === t ? (We = e[179]) : ((We = t(`Language`)), (e[178] = t), (e[179] = We));
  let Ge;
  e[180] !== l || e[181] !== n
    ? ((Ge = l === `system` ? n(Ta.locale) : tn(l)), (e[180] = l), (e[181] = n), (e[182] = Ge))
    : (Ge = e[182]);
  let Ke;
  e[183] === Ge
    ? (Ke = e[184])
    : ((Ke = (0, Q.jsx)(be, { children: Ge })), (e[183] = Ge), (e[184] = Ke));
  let qe;
  e[185] !== We || e[186] !== Ke
    ? ((qe = (0, Q.jsx)(Se, {
        size: `sm`,
        className: `w-full sm:w-40`,
        "aria-label": We,
        children: Ke,
      })),
      (e[185] = We),
      (e[186] = Ke),
      (e[187] = qe))
    : (qe = e[187]);
  let Je;
  e[188] === n ? (Je = e[189]) : ((Je = n(Ta.locale)), (e[188] = n), (e[189] = Je));
  let Ye;
  e[190] === Je
    ? (Ye = e[191])
    : ((Ye = (0, Q.jsx)(q, { hideIndicator: !0, value: Gt, children: Je })),
      (e[190] = Je),
      (e[191] = Ye));
  let Xe;
  e[192] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Xe = It.map(za)), (e[192] = Xe))
    : (Xe = e[192]);
  let Ze;
  e[193] === Ye
    ? (Ze = e[194])
    : ((Ze = (0, Q.jsxs)(xe, { align: `end`, alignItemWithTrigger: !1, children: [Ye, Xe] })),
      (e[193] = Ye),
      (e[194] = Ze));
  let Qe;
  e[195] !== l || e[196] !== Ue || e[197] !== qe || e[198] !== Ze
    ? ((Qe = (0, Q.jsxs)(Ce, { value: l, onValueChange: Ue, children: [qe, Ze] })),
      (e[195] = l),
      (e[196] = Ue),
      (e[197] = qe),
      (e[198] = Ze),
      (e[199] = Qe))
    : (Qe = e[199]);
  let $e;
  e[200] !== Be || e[201] !== He || e[202] !== Qe
    ? (($e = (0, Q.jsx)(Y, { ...Be, description: Ve, resetAction: He, control: Qe })),
      (e[200] = Be),
      (e[201] = He),
      (e[202] = Qe),
      (e[203] = $e))
    : ($e = e[203]);
  let et;
  e[204] === r ? (et = e[205]) : ((et = r(`time-format`)), (e[204] = r), (e[205] = et));
  let tt;
  e[206] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((tt = (0, Q.jsx)(Zr, {
        children: `System default follows your browser or OS clock preference.`,
      })),
      (e[206] = tt))
    : (tt = e[206]);
  let nt;
  e[207] !== i.timestampFormat || e[208] !== a
    ? ((nt =
        i.timestampFormat === u.timestampFormat
          ? null
          : (0, Q.jsx)(X, {
              label: `time format`,
              onClick: () => a({ timestampFormat: u.timestampFormat }),
            })),
      (e[207] = i.timestampFormat),
      (e[208] = a),
      (e[209] = nt))
    : (nt = e[209]);
  let rt = i.timestampFormat,
    it;
  e[210] === a
    ? (it = e[211])
    : ((it = (e) => {
        (e === `locale` || e === `12-hour` || e === `24-hour`) && a({ timestampFormat: e });
      }),
      (e[210] = a),
      (e[211] = it));
  let at;
  e[212] === t ? (at = e[213]) : ((at = t(`Timestamp format`)), (e[212] = t), (e[213] = at));
  let ot = Ta[i.timestampFormat],
    st;
  e[214] !== n || e[215] !== ot
    ? ((st = n(ot)), (e[214] = n), (e[215] = ot), (e[216] = st))
    : (st = e[216]);
  let ct;
  e[217] === st
    ? (ct = e[218])
    : ((ct = (0, Q.jsx)(be, { children: st })), (e[217] = st), (e[218] = ct));
  let lt;
  e[219] !== at || e[220] !== ct
    ? ((lt = (0, Q.jsx)(Se, {
        size: `sm`,
        className: `w-full sm:w-40`,
        "aria-label": at,
        children: ct,
      })),
      (e[219] = at),
      (e[220] = ct),
      (e[221] = lt))
    : (lt = e[221]);
  let J;
  e[222] === n ? (J = e[223]) : ((J = n(Ta.locale)), (e[222] = n), (e[223] = J));
  let ut;
  e[224] === J
    ? (ut = e[225])
    : ((ut = (0, Q.jsx)(q, { hideIndicator: !0, value: `locale`, children: J })),
      (e[224] = J),
      (e[225] = ut));
  let dt;
  e[226] === n ? (dt = e[227]) : ((dt = n(Ta[`12-hour`])), (e[226] = n), (e[227] = dt));
  let ft;
  e[228] === dt
    ? (ft = e[229])
    : ((ft = (0, Q.jsx)(q, { hideIndicator: !0, value: `12-hour`, children: dt })),
      (e[228] = dt),
      (e[229] = ft));
  let pt;
  e[230] === n ? (pt = e[231]) : ((pt = n(Ta[`24-hour`])), (e[230] = n), (e[231] = pt));
  let mt;
  e[232] === pt
    ? (mt = e[233])
    : ((mt = (0, Q.jsx)(q, { hideIndicator: !0, value: `24-hour`, children: pt })),
      (e[232] = pt),
      (e[233] = mt));
  let ht;
  e[234] !== mt || e[235] !== ut || e[236] !== ft
    ? ((ht = (0, Q.jsxs)(xe, { align: `end`, alignItemWithTrigger: !1, children: [ut, ft, mt] })),
      (e[234] = mt),
      (e[235] = ut),
      (e[236] = ft),
      (e[237] = ht))
    : (ht = e[237]);
  let gt;
  e[238] !== i.timestampFormat || e[239] !== ht || e[240] !== it || e[241] !== lt
    ? ((gt = (0, Q.jsxs)(Ce, { value: rt, onValueChange: it, children: [lt, ht] })),
      (e[238] = i.timestampFormat),
      (e[239] = ht),
      (e[240] = it),
      (e[241] = lt),
      (e[242] = gt))
    : (gt = e[242]);
  let _t;
  e[243] !== gt || e[244] !== et || e[245] !== nt
    ? ((_t = (0, Q.jsx)(Y, { ...et, description: tt, resetAction: nt, control: gt })),
      (e[243] = gt),
      (e[244] = et),
      (e[245] = nt),
      (e[246] = _t))
    : (_t = e[246]);
  let vt;
  e[247] !== _t || e[248] !== ze || e[249] !== $e
    ? ((vt = (0, Q.jsxs)(mn, { id: `display`, title: ze, children: [$e, _t] })),
      (e[247] = _t),
      (e[248] = ze),
      (e[249] = $e),
      (e[250] = vt))
    : (vt = e[250]);
  let yt;
  return (
    e[251] !== vt || e[252] !== x || e[253] !== se || e[254] !== Re
      ? ((yt = (0, Q.jsxs)(dn, { children: [x, se, Re, vt] })),
        (e[251] = vt),
        (e[252] = x),
        (e[253] = se),
        (e[254] = Re),
        (e[255] = yt))
      : (yt = e[255]),
    yt
  );
}
function za(e) {
  return (0, Q.jsx)(q, { hideIndicator: !0, value: e, children: tn(e) }, e);
}
function Ba() {
  let e = (0, $.c)(70),
    t = H(navigator.platform) ? `⌘` : `Ctrl`,
    n;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = [
        { value: `enter`, label: `Enter` },
        { value: `mod-enter-multiline`, label: `${t} + Enter for multiline prompts` },
        { value: `mod-enter`, label: `${t} + Enter always` },
      ]),
      (e[0] = n))
    : (n = e[0]);
  let r = n,
    a = fn(),
    o = sn(),
    s;
  e[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = J(`composer-rich-text`)), (e[1] = s))
    : (s = e[1]);
  let c;
  e[2] !== a.composerRichTextEnabled || e[3] !== o
    ? ((c =
        a.composerRichTextEnabled === u.composerRichTextEnabled
          ? null
          : (0, Q.jsx)(X, {
              label: `rich text composer`,
              onClick: () => o({ composerRichTextEnabled: u.composerRichTextEnabled }),
            })),
      (e[2] = a.composerRichTextEnabled),
      (e[3] = o),
      (e[4] = c))
    : (c = e[4]);
  let l;
  e[5] === o
    ? (l = e[6])
    : ((l = (e) => o({ composerRichTextEnabled: !!e })), (e[5] = o), (e[6] = l));
  let d;
  e[7] !== a.composerRichTextEnabled || e[8] !== l
    ? ((d = (0, Q.jsx)(qt, {
        checked: a.composerRichTextEnabled,
        onCheckedChange: l,
        "aria-label": `Rich text composer`,
      })),
      (e[7] = a.composerRichTextEnabled),
      (e[8] = l),
      (e[9] = d))
    : (d = e[9]);
  let f;
  e[10] !== c || e[11] !== d
    ? ((f = (0, Q.jsx)(Y, {
        ...s,
        description: `Show formatted Markdown as you type.`,
        resetAction: c,
        control: d,
      })),
      (e[10] = c),
      (e[11] = d),
      (e[12] = f))
    : (f = e[12]);
  let p;
  e[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = J(`send-shortcut`)), (e[13] = p))
    : (p = e[13]);
  let m;
  e[14] !== a.sendShortcut || e[15] !== o
    ? ((m =
        a.sendShortcut === u.sendShortcut
          ? null
          : (0, Q.jsx)(X, {
              label: `send shortcut`,
              onClick: () => o({ sendShortcut: u.sendShortcut }),
            })),
      (e[14] = a.sendShortcut),
      (e[15] = o),
      (e[16] = m))
    : (m = e[16]);
  let h;
  e[17] === o
    ? (h = e[18])
    : ((h = (e) => {
        let t = r.find((t) => t.value === e);
        t && o({ sendShortcut: t.value });
      }),
      (e[17] = o),
      (e[18] = h));
  let g = r.find((e) => e.value === a.sendShortcut)?.label,
    _;
  e[19] === g
    ? (_ = e[20])
    : ((_ = (0, Q.jsx)(Se, {
        size: `sm`,
        className: `w-auto min-w-0 max-w-full`,
        "aria-label": `Send shortcut`,
        children: (0, Q.jsx)(be, { children: g }),
      })),
      (e[19] = g),
      (e[20] = _));
  let v;
  e[21] === a.sendShortcut
    ? (v = e[22])
    : ((v = (0, Q.jsx)(xe, {
        align: `end`,
        alignItemWithTrigger: !1,
        children: r.map((e) =>
          (0, Q.jsx)(
            q,
            {
              value: e.value,
              children: (0, Q.jsxs)(`span`, {
                className: `flex items-center justify-between gap-4`,
                children: [
                  e.label,
                  a.sendShortcut === e.value && (0, Q.jsx)(i, { "aria-hidden": `true` }),
                ],
              }),
            },
            e.value,
          ),
        ),
      })),
      (e[21] = a.sendShortcut),
      (e[22] = v));
  let y;
  e[23] !== a.sendShortcut || e[24] !== _ || e[25] !== v || e[26] !== h
    ? ((y = (0, Q.jsxs)(Ce, { value: a.sendShortcut, onValueChange: h, children: [_, v] })),
      (e[23] = a.sendShortcut),
      (e[24] = _),
      (e[25] = v),
      (e[26] = h),
      (e[27] = y))
    : (y = e[27]);
  let b;
  e[28] !== y || e[29] !== m
    ? ((b = (0, Q.jsx)(Y, {
        ...p,
        description: `Choose when Enter sends a prompt or inserts a new line`,
        resetAction: m,
        control: y,
      })),
      (e[28] = y),
      (e[29] = m),
      (e[30] = b))
    : (b = e[30]);
  let x;
  e[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = [J(`skills-in-slash-menu`).id]), (e[31] = x))
    : (x = e[31]);
  let S;
  e[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = J(`skills-in-slash-menu`)), (e[32] = S))
    : (S = e[32]);
  let C;
  e[33] !== a.showSkillsInSlashMenu || e[34] !== o
    ? ((C =
        a.showSkillsInSlashMenu === u.showSkillsInSlashMenu
          ? null
          : (0, Q.jsx)(X, {
              label: `skills in slash menu`,
              onClick: () => o({ showSkillsInSlashMenu: u.showSkillsInSlashMenu }),
            })),
      (e[33] = a.showSkillsInSlashMenu),
      (e[34] = o),
      (e[35] = C))
    : (C = e[35]);
  let w;
  e[36] === o
    ? (w = e[37])
    : ((w = (e) => o({ showSkillsInSlashMenu: !!e })), (e[36] = o), (e[37] = w));
  let T;
  e[38] !== a.showSkillsInSlashMenu || e[39] !== w
    ? ((T = (0, Q.jsx)(qt, {
        checked: a.showSkillsInSlashMenu,
        onCheckedChange: w,
        "aria-label": `Show skills in slash menu`,
      })),
      (e[38] = a.showSkillsInSlashMenu),
      (e[39] = w),
      (e[40] = T))
    : (T = e[40]);
  let E;
  e[41] !== C || e[42] !== T
    ? ((E = (0, Q.jsx)(En, {
        targetIds: x,
        children: (0, Q.jsx)(Y, {
          ...S,
          description: `Also include skills in the / command menu. Skills always appear when you type $.`,
          resetAction: C,
          control: T,
        }),
      })),
      (e[41] = C),
      (e[42] = T),
      (e[43] = E))
    : (E = e[43]);
  let D;
  e[44] !== b || e[45] !== E || e[46] !== f
    ? ((D = (0, Q.jsxs)(mn, { id: `composer`, title: `Composer`, children: [f, b, E] })),
      (e[44] = b),
      (e[45] = E),
      (e[46] = f),
      (e[47] = D))
    : (D = e[47]);
  let O;
  e[48] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = J(`follow-up-behavior`)), (e[48] = O))
    : (O = e[48]);
  let k =
      `Queue follow-ups while the agent runs or steer the current run. ` +
      (a.sendShortcut === `mod-enter-multiline`
        ? `Press ${t} + Enter for single-line prompts or ${t} + Shift + Enter for multiline prompts to do the opposite for one message.`
        : `Press ${t}${a.sendShortcut === `mod-enter` ? ` + Shift` : ``} + Enter to do the opposite for one message.`),
    A;
  e[49] !== a.followUpBehavior || e[50] !== o
    ? ((A =
        a.followUpBehavior === u.followUpBehavior
          ? null
          : (0, Q.jsx)(X, {
              label: `follow-up behavior`,
              onClick: () => o({ followUpBehavior: u.followUpBehavior }),
            })),
      (e[49] = a.followUpBehavior),
      (e[50] = o),
      (e[51] = A))
    : (A = e[51]);
  let j;
  e[52] === o
    ? (j = e[53])
    : ((j = (e) => {
        (e === `queue` || e === `steer`) && o({ followUpBehavior: e });
      }),
      (e[52] = o),
      (e[53] = j));
  let M = a.followUpBehavior === `queue` ? `Queue` : `Steer`,
    N;
  e[54] === M
    ? (N = e[55])
    : ((N = (0, Q.jsx)(Se, {
        size: `sm`,
        className: `w-auto min-w-0`,
        "aria-label": `Follow-up behavior`,
        children: (0, Q.jsx)(be, { children: M }),
      })),
      (e[54] = M),
      (e[55] = N));
  let P;
  e[56] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, Q.jsxs)(xe, {
        align: `end`,
        alignItemWithTrigger: !1,
        children: [
          (0, Q.jsx)(q, { value: `queue`, children: `Queue` }),
          (0, Q.jsx)(q, { value: `steer`, children: `Steer` }),
        ],
      })),
      (e[56] = P))
    : (P = e[56]);
  let F;
  e[57] !== a.followUpBehavior || e[58] !== j || e[59] !== N
    ? ((F = (0, Q.jsxs)(Ce, { value: a.followUpBehavior, onValueChange: j, children: [N, P] })),
      (e[57] = a.followUpBehavior),
      (e[58] = j),
      (e[59] = N),
      (e[60] = F))
    : (F = e[60]);
  let I;
  e[61] !== k || e[62] !== A || e[63] !== F
    ? ((I = (0, Q.jsx)(mn, {
        id: `follow-ups`,
        title: `Follow-ups`,
        children: (0, Q.jsx)(Y, { ...O, description: k, resetAction: A, control: F }),
      })),
      (e[61] = k),
      (e[62] = A),
      (e[63] = F),
      (e[64] = I))
    : (I = e[64]);
  let L;
  e[65] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, Q.jsx)(mn, { id: `activity`, title: `Activity`, children: (0, Q.jsx)(Ua, {}) })),
      (e[65] = L))
    : (L = e[65]);
  let R;
  e[66] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, Q.jsxs)(mn, {
        id: `screen-reader`,
        title: `Screen reader`,
        children: [(0, Q.jsx)(qa, {}), (0, Q.jsx)(Ya, {})],
      })),
      (e[66] = R))
    : (R = e[66]);
  let z;
  return (
    e[67] !== D || e[68] !== I
      ? ((z = (0, Q.jsxs)(dn, { children: [D, I, L, R] })), (e[67] = D), (e[68] = I), (e[69] = z))
      : (z = e[69]),
    z
  );
}
var Va = {
    showAll: `Show all`,
    hideSuccessful: `Hide successful`,
    hideAll: `Hide all`,
    zen: `Zen`,
  },
  Ha = b(T);
function Ua() {
  let e = (0, $.c)(16),
    t = fn(),
    n = sn(),
    r;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = J(`tool-call-visibility`)), (e[0] = r))
    : (r = e[0]);
  let i;
  e[1] !== t.toolCallVisibility || e[2] !== n
    ? ((i =
        t.toolCallVisibility === u.toolCallVisibility
          ? null
          : (0, Q.jsx)(X, {
              label: `tool calls in chat`,
              onClick: () => n({ toolCallVisibility: u.toolCallVisibility }),
            })),
      (e[1] = t.toolCallVisibility),
      (e[2] = n),
      (e[3] = i))
    : (i = e[3]);
  let a;
  e[4] === n
    ? (a = e[5])
    : ((a = (e) => {
        Ha(e) && n({ toolCallVisibility: e });
      }),
      (e[4] = n),
      (e[5] = a));
  let o = Va[t.toolCallVisibility],
    s;
  e[6] === o
    ? (s = e[7])
    : ((s = (0, Q.jsx)(Se, {
        size: `sm`,
        className: `w-full sm:w-40`,
        "aria-label": `Tool calls in chat`,
        children: (0, Q.jsx)(be, { children: o }),
      })),
      (e[6] = o),
      (e[7] = s));
  let c;
  e[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, Q.jsx)(xe, {
        align: `end`,
        alignItemWithTrigger: !1,
        children: T.literals.map(Wa),
      })),
      (e[8] = c))
    : (c = e[8]);
  let l;
  e[9] !== t.toolCallVisibility || e[10] !== a || e[11] !== s
    ? ((l = (0, Q.jsxs)(Ce, { value: t.toolCallVisibility, onValueChange: a, children: [s, c] })),
      (e[9] = t.toolCallVisibility),
      (e[10] = a),
      (e[11] = s),
      (e[12] = l))
    : (l = e[12]);
  let d;
  return (
    e[13] !== i || e[14] !== l
      ? ((d = (0, Q.jsx)(Y, {
          ...r,
          description: `Hide the commands, edits, and searches agents run. Hide successful keeps failures. Zen shows only final answers. Approvals, questions, and errors always show.`,
          resetAction: i,
          control: l,
        })),
        (e[13] = i),
        (e[14] = l),
        (e[15] = d))
      : (d = e[15]),
    d
  );
}
function Wa(e) {
  return (0, Q.jsx)(q, { value: e, children: Va[e] }, e);
}
var Ga = { status: `Status only`, messages: `Status and messages`, everything: `Everything` },
  Ka = b(U);
function qa() {
  let e = (0, $.c)(16),
    t = fn(),
    n = sn(),
    r;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = J(`screen-reader-announcements`)), (e[0] = r))
    : (r = e[0]);
  let i;
  e[1] !== t.screenReaderAnnouncements || e[2] !== n
    ? ((i =
        t.screenReaderAnnouncements === u.screenReaderAnnouncements
          ? null
          : (0, Q.jsx)(X, {
              label: `screen reader announcements`,
              onClick: () => n({ screenReaderAnnouncements: u.screenReaderAnnouncements }),
            })),
      (e[1] = t.screenReaderAnnouncements),
      (e[2] = n),
      (e[3] = i))
    : (i = e[3]);
  let a;
  e[4] === n
    ? (a = e[5])
    : ((a = (e) => {
        Ka(e) && n({ screenReaderAnnouncements: e });
      }),
      (e[4] = n),
      (e[5] = a));
  let o = Ga[t.screenReaderAnnouncements],
    s;
  e[6] === o
    ? (s = e[7])
    : ((s = (0, Q.jsx)(Se, {
        size: `sm`,
        className: `w-full sm:w-48`,
        "aria-label": `Screen reader announcements`,
        children: (0, Q.jsx)(be, { children: o }),
      })),
      (e[6] = o),
      (e[7] = s));
  let c;
  e[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, Q.jsx)(xe, {
        align: `end`,
        alignItemWithTrigger: !1,
        children: U.literals.map(Ja),
      })),
      (e[8] = c))
    : (c = e[8]);
  let l;
  e[9] !== t.screenReaderAnnouncements || e[10] !== a || e[11] !== s
    ? ((l = (0, Q.jsxs)(Ce, {
        value: t.screenReaderAnnouncements,
        onValueChange: a,
        children: [s, c],
      })),
      (e[9] = t.screenReaderAnnouncements),
      (e[10] = a),
      (e[11] = s),
      (e[12] = l))
    : (l = e[12]);
  let d;
  return (
    e[13] !== i || e[14] !== l
      ? ((d = (0, Q.jsx)(Y, {
          ...r,
          description: `What a screen reader hears from the open thread: a turn starting, needing you, and ending. Status and messages adds what the agent writes before its last message. Everything adds each step.`,
          resetAction: i,
          control: l,
        })),
        (e[13] = i),
        (e[14] = l),
        (e[15] = d))
      : (d = e[15]),
    d
  );
}
function Ja(e) {
  return (0, Q.jsx)(q, { value: e, children: Ga[e] }, e);
}
function Ya() {
  let e = (0, $.c)(12),
    t = fn(),
    n = sn(),
    r;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = J(`screen-reader-window-title`)), (e[0] = r))
    : (r = e[0]);
  let i;
  e[1] !== t.screenReaderWindowTitle || e[2] !== n
    ? ((i =
        t.screenReaderWindowTitle === u.screenReaderWindowTitle
          ? null
          : (0, Q.jsx)(X, {
              label: `screen reader window title`,
              onClick: () => n({ screenReaderWindowTitle: u.screenReaderWindowTitle }),
            })),
      (e[1] = t.screenReaderWindowTitle),
      (e[2] = n),
      (e[3] = i))
    : (i = e[3]);
  let a;
  e[4] === n
    ? (a = e[5])
    : ((a = (e) => n({ screenReaderWindowTitle: e })), (e[4] = n), (e[5] = a));
  let o;
  e[6] !== t.screenReaderWindowTitle || e[7] !== a
    ? ((o = (0, Q.jsx)(qt, {
        checked: t.screenReaderWindowTitle,
        onCheckedChange: a,
        "aria-label": `Screen reader window title`,
      })),
      (e[6] = t.screenReaderWindowTitle),
      (e[7] = a),
      (e[8] = o))
    : (o = e[8]);
  let s;
  return (
    e[9] !== i || e[10] !== o
      ? ((s = (0, Q.jsx)(Y, {
          ...r,
          description: `Start the window title with the thread's status, like Needs approval, and its name, so screen readers read them first when you switch apps. Taskbars, shared screens, and time trackers see it too.`,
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
function Xa() {
  let e = (0, $.c)(23),
    t = fn(),
    n = sn(),
    r;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = J(`diff-color-scheme`)), (e[0] = r))
    : (r = e[0]);
  let i;
  e[1] !== t.diffColorScheme || e[2] !== n
    ? ((i =
        t.diffColorScheme === u.diffColorScheme
          ? null
          : (0, Q.jsx)(X, {
              label: `diff colors`,
              onClick: () => n({ diffColorScheme: u.diffColorScheme }),
            })),
      (e[1] = t.diffColorScheme),
      (e[2] = n),
      (e[3] = i))
    : (i = e[3]);
  let a;
  e[4] === n
    ? (a = e[5])
    : ((a = (e) => {
        (e === `red-green` || e === `blue-orange`) && n({ diffColorScheme: e });
      }),
      (e[4] = n),
      (e[5] = a));
  let o =
      t.diffColorScheme === `blue-orange`
        ? `flex shrink-0 flex-row-reverse gap-1`
        : `flex shrink-0 gap-1`,
    s,
    c;
  e[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, Q.jsx)(`span`, { className: `size-2 rounded-full bg-diff-deletion` })),
      (c = (0, Q.jsx)(`span`, { className: `size-2 rounded-full bg-diff-addition` })),
      (e[6] = s),
      (e[7] = c))
    : ((s = e[6]), (c = e[7]));
  let l;
  e[8] === o
    ? (l = e[9])
    : ((l = (0, Q.jsxs)(`span`, { "aria-hidden": `true`, className: o, children: [s, c] })),
      (e[8] = o),
      (e[9] = l));
  let d = t.diffColorScheme === `blue-orange` ? `Blue & orange` : `Red & green`,
    f;
  e[10] === d ? (f = e[11]) : ((f = (0, Q.jsx)(be, { children: d })), (e[10] = d), (e[11] = f));
  let p;
  e[12] !== l || e[13] !== f
    ? ((p = (0, Q.jsxs)(Se, {
        size: `sm`,
        className: `w-full min-w-0`,
        "aria-label": `Diff colors`,
        children: [l, f],
      })),
      (e[12] = l),
      (e[13] = f),
      (e[14] = p))
    : (p = e[14]);
  let m;
  e[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, Q.jsxs)(xe, {
        align: `end`,
        alignItemWithTrigger: !1,
        children: [
          (0, Q.jsx)(q, { value: `red-green`, children: `Red & green (default)` }),
          (0, Q.jsx)(q, { value: `blue-orange`, children: `Blue & orange` }),
        ],
      })),
      (e[15] = m))
    : (m = e[15]);
  let h;
  e[16] !== t.diffColorScheme || e[17] !== a || e[18] !== p
    ? ((h = (0, Q.jsx)(`div`, {
        className: `w-full sm:w-40`,
        children: (0, Q.jsxs)(Ce, { value: t.diffColorScheme, onValueChange: a, children: [p, m] }),
      })),
      (e[16] = t.diffColorScheme),
      (e[17] = a),
      (e[18] = p),
      (e[19] = h))
    : (h = e[19]);
  let g;
  return (
    e[20] !== i || e[21] !== h
      ? ((g = (0, Q.jsx)(Y, {
          ...r,
          description: `Choose colors for additions and deletions, including change counts.`,
          resetAction: i,
          control: h,
        })),
        (e[20] = i),
        (e[21] = h),
        (e[22] = g))
      : (g = e[22]),
    g
  );
}
function Za() {
  let e = (0, $.c)(67),
    t = fn(),
    n = sn(),
    r;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = J(`diff-layout`)), (e[0] = r))
    : (r = e[0]);
  let i;
  e[1] !== t.diffLayout || e[2] !== n
    ? ((i =
        t.diffLayout === u.diffLayout
          ? null
          : (0, Q.jsx)(X, {
              label: `diff layout`,
              onClick: () => n({ diffLayout: u.diffLayout }),
            })),
      (e[1] = t.diffLayout),
      (e[2] = n),
      (e[3] = i))
    : (i = e[3]);
  let a;
  e[4] === n
    ? (a = e[5])
    : ((a = (e) => {
        (e === `stacked` || e === `split`) && n({ diffLayout: e });
      }),
      (e[4] = n),
      (e[5] = a));
  let o = Ea[t.diffLayout],
    s;
  e[6] === o
    ? (s = e[7])
    : ((s = (0, Q.jsx)(Se, {
        size: `sm`,
        className: `w-full sm:w-40`,
        "aria-label": `Diff layout`,
        children: (0, Q.jsx)(be, { children: o }),
      })),
      (e[6] = o),
      (e[7] = s));
  let c;
  e[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, Q.jsxs)(xe, {
        align: `end`,
        alignItemWithTrigger: !1,
        children: [
          (0, Q.jsx)(q, { hideIndicator: !0, value: `stacked`, children: Ea.stacked }),
          (0, Q.jsx)(q, { hideIndicator: !0, value: `split`, children: Ea.split }),
        ],
      })),
      (e[8] = c))
    : (c = e[8]);
  let l;
  e[9] !== t.diffLayout || e[10] !== a || e[11] !== s
    ? ((l = (0, Q.jsxs)(Ce, { value: t.diffLayout, onValueChange: a, children: [s, c] })),
      (e[9] = t.diffLayout),
      (e[10] = a),
      (e[11] = s),
      (e[12] = l))
    : (l = e[12]);
  let d;
  e[13] !== i || e[14] !== l
    ? ((d = (0, Q.jsx)(Y, {
        ...r,
        description: `Show diffs stacked or side by side. The toggle in the diff toolbar changes this too.`,
        resetAction: i,
        control: l,
      })),
      (e[13] = i),
      (e[14] = l),
      (e[15] = d))
    : (d = e[15]);
  let f;
  e[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = J(`hide-whitespace-changes`)), (e[16] = f))
    : (f = e[16]);
  let p;
  e[17] !== t.diffIgnoreWhitespace || e[18] !== n
    ? ((p =
        t.diffIgnoreWhitespace === u.diffIgnoreWhitespace
          ? null
          : (0, Q.jsx)(X, {
              label: `diff whitespace changes`,
              onClick: () => n({ diffIgnoreWhitespace: u.diffIgnoreWhitespace }),
            })),
      (e[17] = t.diffIgnoreWhitespace),
      (e[18] = n),
      (e[19] = p))
    : (p = e[19]);
  let m;
  e[20] === n
    ? (m = e[21])
    : ((m = (e) => n({ diffIgnoreWhitespace: !!e })), (e[20] = n), (e[21] = m));
  let h;
  e[22] !== t.diffIgnoreWhitespace || e[23] !== m
    ? ((h = (0, Q.jsx)(qt, {
        checked: t.diffIgnoreWhitespace,
        onCheckedChange: m,
        "aria-label": `Hide whitespace changes by default`,
      })),
      (e[22] = t.diffIgnoreWhitespace),
      (e[23] = m),
      (e[24] = h))
    : (h = e[24]);
  let g;
  e[25] !== h || e[26] !== p
    ? ((g = (0, Q.jsx)(Y, {
        ...f,
        description: `Set whether the diff panel ignores whitespace-only edits by default.`,
        resetAction: p,
        control: h,
      })),
      (e[25] = h),
      (e[26] = p),
      (e[27] = g))
    : (g = e[27]);
  let _;
  e[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = J(`default-diff-file-state`)), (e[28] = _))
    : (_ = e[28]);
  let v;
  e[29] !== t.diffFilesCollapsed || e[30] !== n
    ? ((v =
        t.diffFilesCollapsed === u.diffFilesCollapsed
          ? null
          : (0, Q.jsx)(X, {
              label: `default diff file state`,
              onClick: () => n({ diffFilesCollapsed: u.diffFilesCollapsed }),
            })),
      (e[29] = t.diffFilesCollapsed),
      (e[30] = n),
      (e[31] = v))
    : (v = e[31]);
  let y = t.diffFilesCollapsed ? `collapsed` : `expanded`,
    b;
  e[32] === n
    ? (b = e[33])
    : ((b = (e) => {
        (e === `expanded` || e === `collapsed`) && n({ diffFilesCollapsed: e === `collapsed` });
      }),
      (e[32] = n),
      (e[33] = b));
  let x = t.diffFilesCollapsed ? `Collapsed` : `Expanded`,
    S;
  e[34] === x
    ? (S = e[35])
    : ((S = (0, Q.jsx)(Se, {
        size: `sm`,
        className: `w-full sm:w-40`,
        "aria-label": `Default diff file state`,
        children: (0, Q.jsx)(be, { children: x }),
      })),
      (e[34] = x),
      (e[35] = S));
  let C;
  e[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, Q.jsxs)(xe, {
        align: `end`,
        alignItemWithTrigger: !1,
        children: [
          (0, Q.jsx)(q, { hideIndicator: !0, value: `expanded`, children: `Expanded` }),
          (0, Q.jsx)(q, { hideIndicator: !0, value: `collapsed`, children: `Collapsed` }),
        ],
      })),
      (e[36] = C))
    : (C = e[36]);
  let w;
  e[37] !== y || e[38] !== b || e[39] !== S
    ? ((w = (0, Q.jsxs)(Ce, { value: y, onValueChange: b, children: [S, C] })),
      (e[37] = y),
      (e[38] = b),
      (e[39] = S),
      (e[40] = w))
    : (w = e[40]);
  let T;
  e[41] !== v || e[42] !== w
    ? ((T = (0, Q.jsx)(Y, {
        ..._,
        description: `Start with files expanded or collapsed when opening diffs or a pull request's Code tab.`,
        resetAction: v,
        control: w,
      })),
      (e[41] = v),
      (e[42] = w),
      (e[43] = T))
    : (T = e[43]);
  let E;
  e[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, Q.jsx)(Xa, {})), (e[44] = E))
    : (E = e[44]);
  let D;
  e[45] !== g || e[46] !== T || e[47] !== d
    ? ((D = (0, Q.jsxs)(mn, { id: `diffs`, title: `Diffs`, children: [d, g, T, E] })),
      (e[45] = g),
      (e[46] = T),
      (e[47] = d),
      (e[48] = D))
    : (D = e[48]);
  let O;
  e[49] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = J(`proactive-panels`)), (e[49] = O))
    : (O = e[49]);
  let k;
  e[50] !== t.proactivePanelsEnabled || e[51] !== n
    ? ((k =
        t.proactivePanelsEnabled === u.proactivePanelsEnabled
          ? null
          : (0, Q.jsx)(X, {
              label: `proactive panels`,
              onClick: () => n({ proactivePanelsEnabled: u.proactivePanelsEnabled }),
            })),
      (e[50] = t.proactivePanelsEnabled),
      (e[51] = n),
      (e[52] = k))
    : (k = e[52]);
  let A;
  e[53] === n
    ? (A = e[54])
    : ((A = (e) => n({ proactivePanelsEnabled: !!e })), (e[53] = n), (e[54] = A));
  let j;
  e[55] !== t.proactivePanelsEnabled || e[56] !== A
    ? ((j = (0, Q.jsx)(qt, {
        checked: t.proactivePanelsEnabled,
        onCheckedChange: A,
        "aria-label": `Open pull requests and changes panels proactively`,
      })),
      (e[55] = t.proactivePanelsEnabled),
      (e[56] = A),
      (e[57] = j))
    : (j = e[57]);
  let M;
  e[58] !== k || e[59] !== j
    ? ((M = (0, Q.jsx)(Y, {
        ...O,
        description: `Open linked pull requests first. Otherwise, open Changes for edits to at least 3 files or 50 lines.`,
        resetAction: k,
        control: j,
      })),
      (e[58] = k),
      (e[59] = j),
      (e[60] = M))
    : (M = e[60]);
  let N;
  e[61] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, Q.jsx)(Dn, {})), (e[61] = N))
    : (N = e[61]);
  let P;
  e[62] === M
    ? (P = e[63])
    : ((P = (0, Q.jsxs)(mn, { id: `pull-requests`, title: `Pull requests`, children: [M, N] })),
      (e[62] = M),
      (e[63] = P));
  let F;
  return (
    e[64] !== D || e[65] !== P
      ? ((F = (0, Q.jsxs)(dn, { children: [D, P] })), (e[64] = D), (e[65] = P), (e[66] = F))
      : (F = e[66]),
    F
  );
}
function Qa() {
  return cn() === null ? null : (0, Q.jsx)($a, {});
}
function $a() {
  let e = (0, $.c)(28),
    t = fn(),
    n = sn(),
    { targets: r } = gn(),
    i;
  e[0] !== t || e[1] !== r
    ? ((i = r.length > 0 ? r : [{ settings: t }]), (e[0] = t), (e[1] = r), (e[2] = i))
    : (i = e[2]);
  let a;
  e[3] === i ? (a = e[4]) : ((a = ue(i)), (e[3] = i), (e[4] = a));
  let o = a,
    s;
  e[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = [`idleCompaction`, `compactIdleThreads`]), (e[5] = s))
    : (s = e[5]);
  let c = o.mixed,
    l;
  e[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = J(`compact-idle-threads`)), (e[6] = l))
    : (l = e[6]);
  let d;
  e[7] !== t || e[8] !== n
    ? ((d =
        O(t) === O(u)
          ? null
          : (0, Q.jsx)(X, {
              label: `compact idle threads`,
              onClick: () => n({ idleCompaction: O(u) }),
            })),
      (e[7] = t),
      (e[8] = n),
      (e[9] = d))
    : (d = e[9]);
  let f;
  e[10] !== o.mixed || e[11] !== t
    ? ((f = o.mixed ? null : O(t)), (e[10] = o.mixed), (e[11] = t), (e[12] = f))
    : (f = e[12]);
  let p;
  e[13] === n
    ? (p = e[14])
    : ((p = (e) => {
        let t = S.find((t) => t.value === e);
        t && n({ idleCompaction: t.value });
      }),
      (e[13] = n),
      (e[14] = p));
  let m;
  e[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, Q.jsx)(Se, {
        size: `sm`,
        className: `w-full sm:w-56`,
        "aria-label": `Compact idle threads`,
        children: (0, Q.jsx)(be, { children: eo }),
      })),
      (e[15] = m))
    : (m = e[15]);
  let h;
  e[16] === o.neverAvailable
    ? (h = e[17])
    : ((h = S.map((e) =>
        (0, Q.jsx)(
          q,
          {
            hideIndicator: !0,
            value: e.value,
            disabled: e.value === `off` && !o.neverAvailable,
            children: e.label,
          },
          e.value,
        ),
      )),
      (e[16] = o.neverAvailable),
      (e[17] = h));
  let g;
  e[18] === h
    ? (g = e[19])
    : ((g = (0, Q.jsx)(xe, { align: `end`, alignItemWithTrigger: !1, children: h })),
      (e[18] = h),
      (e[19] = g));
  let _;
  e[20] !== g || e[21] !== f || e[22] !== p
    ? ((_ = (0, Q.jsxs)(Ce, { value: f, onValueChange: p, children: [m, g] })),
      (e[20] = g),
      (e[21] = f),
      (e[22] = p),
      (e[23] = _))
    : (_ = e[23]);
  let v;
  return (
    e[24] !== o.mixed || e[25] !== _ || e[26] !== d
      ? ((v = (0, Q.jsx)(Y, {
          serverScoped: !0,
          settingKeys: s,
          mixed: c,
          ...l,
          description: `When to compact an idle Claude thread over 200,000 tokens: after you return, just before its prompt cache expires, or never. Each Claude provider can override this.`,
          resetAction: d,
          control: _,
        })),
        (e[24] = o.mixed),
        (e[25] = _),
        (e[26] = d),
        (e[27] = v))
      : (v = e[27]),
    v
  );
}
function eo(e) {
  return e === null ? `Mixed` : S.find((t) => t.value === e)?.label;
}
function to() {
  let e = (0, $.c)(128),
    t = fn(),
    n = sn(),
    r = Ie(),
    { environment: i, connectedEnvironments: a, target: o, scope: s } = gn(),
    c = s.kind === `project` || s.kind === `checkout`,
    l = i?.environmentId ?? null,
    d = a.length > 0,
    f;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = [`responseStreamingMode`]), (e[0] = f))
    : (f = e[0]);
  let p = un(f),
    m = ze(),
    h,
    _,
    v,
    b,
    x;
  if (e[1] !== a || e[2] !== i || e[3] !== l || e[4] !== m || e[5] !== t) {
    let n = (i?.serverConfig ? m.get(i.environmentId) : void 0) ?? fe,
      r;
    (e[11] === a ? (r = e[12]) : ((r = a.every(ao)), (e[11] = a), (e[12] = r)),
      (h = r),
      (x = Cn),
      (_ = l),
      (v = t),
      (b = n.filter(io)),
      (e[1] = a),
      (e[2] = i),
      (e[3] = l),
      (e[4] = m),
      (e[5] = t),
      (e[6] = h),
      (e[7] = _),
      (e[8] = v),
      (e[9] = b),
      (e[10] = x));
  } else ((h = e[6]), (_ = e[7]), (v = e[8]), (b = e[9]), (x = e[10]));
  let S = o?.projectId ?? null,
    C;
  e[13] === t.textGenerationModelSelection
    ? (C = e[14])
    : ((C = [t.textGenerationModelSelection]),
      (e[13] = t.textGenerationModelSelection),
      (e[14] = C));
  let T;
  e[15] !== _ || e[16] !== v || e[17] !== b || e[18] !== S || e[19] !== C
    ? ((T = { environmentId: _, settings: v, providers: b, projectId: S, selections: C }),
      (e[15] = _),
      (e[16] = v),
      (e[17] = b),
      (e[18] = S),
      (e[19] = C),
      (e[20] = T))
    : (T = e[20]);
  let E = x(T),
    D = E.providers,
    O = ne(t, D),
    k = O.instanceId,
    A = O.model,
    j = O.options,
    M = E.entries,
    N = M.some(ro),
    P = M.find((e) => e.instanceId === k),
    I = P?.driverKind ?? Oa,
    R = g(t, D, k, A),
    z;
  e[21] === t.textGenerationModelSelection
    ? (z = e[22])
    : ((z = L(t.textGenerationModelSelection ?? null, u.textGenerationModelSelection ?? null)),
      (e[21] = t.textGenerationModelSelection),
      (e[22] = z));
  let B = !z,
    V = xn(t, M, !0),
    H;
  e[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = [`addProjectBaseDirectory`]), (e[23] = H))
    : (H = e[23]);
  let U = un(H),
    W;
  e[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = [`textGenerationModelSelection`]), (e[24] = W))
    : (W = e[24]);
  let G = un(W),
    ee = dn,
    te,
    ie;
  e[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = [`addProjectBaseDirectory`]),
      (ie = J(`add-project-starts-in`)),
      (e[25] = te),
      (e[26] = ie))
    : ((te = e[25]), (ie = e[26]));
  let K;
  e[27] !== t.addProjectBaseDirectory || e[28] !== n
    ? ((K =
        t.addProjectBaseDirectory === u.addProjectBaseDirectory
          ? null
          : (0, Q.jsx)(X, {
              label: `add project base directory`,
              onClick: () => n({ addProjectBaseDirectory: u.addProjectBaseDirectory }),
            })),
      (e[27] = t.addProjectBaseDirectory),
      (e[28] = n),
      (e[29] = K))
    : (K = e[29]);
  let oe = U ? `` : t.addProjectBaseDirectory,
    se;
  e[30] === n
    ? (se = e[31])
    : ((se = (e) => n({ addProjectBaseDirectory: e })), (e[30] = n), (e[31] = se));
  let ce = U ? `Mixed` : `~/`,
    le;
  e[32] !== oe || e[33] !== se || e[34] !== ce
    ? ((le = (0, Q.jsx)(wn, {
        size: `sm`,
        className: `w-full sm:w-72`,
        value: oe,
        onCommit: se,
        normalizeDraft: y,
        placeholder: ce,
        spellCheck: !1,
        "aria-label": `Add project base directory`,
      })),
      (e[32] = oe),
      (e[33] = se),
      (e[34] = ce),
      (e[35] = le))
    : (le = e[35]);
  let ue;
  e[36] !== K || e[37] !== le
    ? ((ue = (0, Q.jsx)(Y, {
        serverScoped: !0,
        settingKeys: te,
        ...ie,
        description: `Leave empty to use "~/" when the Add Project browser opens.`,
        resetAction: K,
        control: le,
      })),
      (e[36] = K),
      (e[37] = le),
      (e[38] = ue))
    : (ue = e[38]);
  let de, pe;
  e[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((de = [`ghqCloneLayout`]), (pe = J(`ghq-clone-layout`)), (e[39] = de), (e[40] = pe))
    : ((de = e[39]), (pe = e[40]));
  let me;
  e[41] !== t.ghqCloneLayout || e[42] !== n
    ? ((me =
        t.ghqCloneLayout === u.ghqCloneLayout
          ? null
          : (0, Q.jsx)(X, {
              label: `clone into host folders`,
              onClick: () => n({ ghqCloneLayout: u.ghqCloneLayout }),
            })),
      (e[41] = t.ghqCloneLayout),
      (e[42] = n),
      (e[43] = me))
    : (me = e[43]);
  let he;
  e[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((he = [`ghqCloneLayout`]), (e[44] = he))
    : (he = e[44]);
  let ge;
  e[45] === n
    ? (ge = e[46])
    : ((ge = (e) => n({ ghqCloneLayout: !!e })), (e[45] = n), (e[46] = ge));
  let _e;
  e[47] !== t.ghqCloneLayout || e[48] !== ge
    ? ((_e = (0, Q.jsx)(Tn, {
        settingKeys: he,
        checked: t.ghqCloneLayout,
        onCheckedChange: ge,
        "aria-label": `Clone into host folders`,
      })),
      (e[47] = t.ghqCloneLayout),
      (e[48] = ge),
      (e[49] = _e))
    : (_e = e[49]);
  let ve;
  e[50] !== me || e[51] !== _e
    ? ((ve = (0, Q.jsx)(Y, {
        serverScoped: !0,
        settingKeys: de,
        ...pe,
        description: `Clones go to github.com/owner/repo under the folder above, like ghq.`,
        resetAction: me,
        control: _e,
      })),
      (e[50] = me),
      (e[51] = _e),
      (e[52] = ve))
    : (ve = e[52]);
  let ye;
  e[53] !== ue || e[54] !== ve
    ? ((ye = (0, Q.jsxs)(mn, { id: `new-projects`, title: `New projects`, children: [ue, ve] })),
      (e[53] = ue),
      (e[54] = ve),
      (e[55] = ye))
    : (ye = e[55]);
  let we;
  e[56] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((we = (0, Q.jsx)(Sn, { category: `general` })), (e[56] = we))
    : (we = e[56]);
  let Te;
  e[57] === c
    ? (Te = e[58])
    : ((Te = c
        ? null
        : (0, Q.jsx)(mn, { id: `snooze`, title: `Snooze`, children: (0, Q.jsx)(Ci, {}) })),
      (e[57] = c),
      (e[58] = Te));
  let Ee;
  e[59] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ee = J(`auto-resume-limited-threads`)), (e[59] = Ee))
    : (Ee = e[59]);
  let De;
  e[60] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((De = [`autoResumeLimitedThreads`]), (e[60] = De))
    : (De = e[60]);
  let Oe;
  e[61] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Oe = [`autoResumeLimitedThreads`]), (e[61] = Oe))
    : (Oe = e[61]);
  let ke;
  e[62] === n
    ? (ke = e[63])
    : ((ke = (e) => n({ autoResumeLimitedThreads: !!e })), (e[62] = n), (e[63] = ke));
  let je;
  e[64] !== t.autoResumeLimitedThreads || e[65] !== ke
    ? ((je = (0, Q.jsx)(Y, {
        serverScoped: !0,
        ...Ee,
        description: `Automatically resume threads when their usage limits reset. You can cancel auto-resume in each thread.`,
        settingKeys: De,
        control: (0, Q.jsx)(Tn, {
          settingKeys: Oe,
          checked: t.autoResumeLimitedThreads,
          onCheckedChange: ke,
          "aria-label": `Resume after usage limits`,
        }),
      })),
      (e[64] = t.autoResumeLimitedThreads),
      (e[65] = ke),
      (e[66] = je))
    : (je = e[66]);
  let Me;
  e[67] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Me = J(`snooze-limited-threads`)), (e[67] = Me))
    : (Me = e[67]);
  let Ne;
  e[68] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ne = [`snoozeLimitedThreads`]), (e[68] = Ne))
    : (Ne = e[68]);
  let Pe;
  e[69] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Pe = [`snoozeLimitedThreads`]), (e[69] = Pe))
    : (Pe = e[69]);
  let Fe;
  e[70] === n
    ? (Fe = e[71])
    : ((Fe = (e) => n({ snoozeLimitedThreads: !!e })), (e[70] = n), (e[71] = Fe));
  let Le;
  e[72] !== t.snoozeLimitedThreads || e[73] !== Fe
    ? ((Le = (0, Q.jsx)(Y, {
        serverScoped: !0,
        ...Me,
        description: `Snooze threads until their usage limits reset. Enable auto-resume to continue the agent after the reset.`,
        settingKeys: Ne,
        control: (0, Q.jsx)(Tn, {
          settingKeys: Pe,
          checked: t.snoozeLimitedThreads,
          onCheckedChange: Fe,
          "aria-label": `Snooze until limits reset`,
        }),
      })),
      (e[72] = t.snoozeLimitedThreads),
      (e[73] = Fe),
      (e[74] = Le))
    : (Le = e[74]);
  let Re;
  e[75] !== je || e[76] !== Le
    ? ((Re = (0, Q.jsxs)(mn, { id: `usage-limits`, title: `Usage limits`, children: [je, Le] })),
      (e[75] = je),
      (e[76] = Le),
      (e[77] = Re))
    : (Re = e[77]);
  let Be;
  e[78] !== d ||
  e[79] !== t.sidebarAutoSettleAfterDays ||
  e[80] !== t.sidebarAutoSettleKeepPullRequests ||
  e[81] !== t.sidebarAutoSettleOnMerge ||
  e[82] !== h ||
  e[83] !== n
    ? ((Be = d
        ? (0, Q.jsxs)(mn, {
            id: `auto-settle`,
            title: `Auto-settle`,
            children: [
              (0, Q.jsx)(Y, {
                serverScoped: !0,
                settingKeys: [`sidebarAutoSettleOnMerge`],
                ...J(`auto-settle-merged-threads`),
                description: `Settle a thread when its pull request merges. Closed pull requests still settle automatically.`,
                resetAction:
                  t.sidebarAutoSettleOnMerge === u.sidebarAutoSettleOnMerge
                    ? null
                    : (0, Q.jsx)(X, {
                        label: `auto-settle on merge`,
                        onClick: () => n({ sidebarAutoSettleOnMerge: u.sidebarAutoSettleOnMerge }),
                      }),
                control: (0, Q.jsx)(Tn, {
                  settingKeys: [`sidebarAutoSettleOnMerge`],
                  checked: t.sidebarAutoSettleOnMerge,
                  onCheckedChange: (e) => n({ sidebarAutoSettleOnMerge: !!e }),
                  "aria-label": `Auto-settle merged threads`,
                }),
              }),
              (0, Q.jsx)(Y, {
                serverScoped: !0,
                settingKeys: [`sidebarAutoSettleAfterDays`],
                ...J(`auto-settle-inactive-threads`),
                description: `Sidebar threads with no activity for this long settle automatically.`,
                resetAction:
                  t.sidebarAutoSettleAfterDays === u.sidebarAutoSettleAfterDays
                    ? null
                    : (0, Q.jsx)(X, {
                        label: `auto-settle`,
                        onClick: () =>
                          n({ sidebarAutoSettleAfterDays: u.sidebarAutoSettleAfterDays }),
                      }),
                control: (0, Q.jsx)(Tn, {
                  settingKeys: [`sidebarAutoSettleAfterDays`],
                  checked: t.sidebarAutoSettleAfterDays !== null,
                  onCheckedChange: (e) => n({ sidebarAutoSettleAfterDays: e ? Fa : null }),
                  "aria-label": `Auto-settle inactive threads`,
                }),
              }),
              t.sidebarAutoSettleAfterDays === null
                ? null
                : (0, Q.jsx)(Y, {
                    serverScoped: !0,
                    settingKeys: [`sidebarAutoSettleAfterDays`],
                    title: J(`days-before-auto-settle`).title,
                    description: `Any new activity un-settles a thread automatically.`,
                    control: (0, Q.jsx)(Ia, {
                      value: t.sidebarAutoSettleAfterDays,
                      onCommit: (e, t) => n({ sidebarAutoSettleAfterDays: e }, t),
                    }),
                  }),
              t.sidebarAutoSettleAfterDays !== null && h
                ? (0, Q.jsx)(Y, {
                    serverScoped: !0,
                    settingKeys: [`sidebarAutoSettleKeepPullRequests`],
                    title: `Keep threads with a PR`,
                    description: `Inactivity does not settle threads with a pull request. Merge and close still do.`,
                    control: (0, Q.jsx)(Tn, {
                      settingKeys: [`sidebarAutoSettleKeepPullRequests`],
                      checked: t.sidebarAutoSettleKeepPullRequests,
                      onCheckedChange: (e) => n({ sidebarAutoSettleKeepPullRequests: e }),
                      "aria-label": `Keep threads with a PR`,
                    }),
                  })
                : null,
            ],
          })
        : null),
      (e[78] = d),
      (e[79] = t.sidebarAutoSettleAfterDays),
      (e[80] = t.sidebarAutoSettleKeepPullRequests),
      (e[81] = t.sidebarAutoSettleOnMerge),
      (e[82] = h),
      (e[83] = n),
      (e[84] = Be))
    : (Be = e[84]);
  let Ve = mn,
    He = Y,
    Ue,
    We;
  e[85] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ue = [`textGenerationModelSelection`]),
      (We = J(`text-generation-model`)),
      (e[85] = Ue),
      (e[86] = We))
    : ((Ue = e[85]), (We = e[86]));
  let Ge;
  e[87] !== d || e[88] !== B || e[89] !== n
    ? ((Ge =
        d && B
          ? (0, Q.jsx)(X, {
              label: `text generation model`,
              onClick: () => n({ textGenerationModelSelection: u.textGenerationModelSelection }),
            })
          : null),
      (e[87] = d),
      (e[88] = B),
      (e[89] = n),
      (e[90] = Ge))
    : (Ge = e[90]);
  let Ke = d
      ? N
        ? (0, Q.jsxs)(`div`, {
            className: `flex flex-wrap items-center justify-end gap-1.5`,
            children: [
              (0, Q.jsx)(bn, {
                environmentId: l,
                activeInstanceId: k,
                model: A,
                lockedProvider: null,
                instanceEntries: M,
                modelOptionsByInstance: R,
                triggerClassName: pn,
                ...(G ? { triggerLabel: `Mixed` } : {}),
                getModelDisabledReason: V,
                ...(l
                  ? {
                      onOpenProviderSetup: (e) => {
                        r({
                          to: `/settings/providers`,
                          search: { environmentId: l, instanceId: e },
                        });
                      },
                    }
                  : {}),
                onInstanceModelChange: (e, r) => {
                  let i = V(e, r);
                  i
                    ? Ae.add({
                        type: `error`,
                        title: `Text generation model not saved`,
                        description: i,
                      })
                    : n({
                        textGenerationModelSelection: ne(
                          { ...t, textGenerationModelSelection: ae(O, e, r) },
                          D,
                        ),
                      });
                },
              }),
              P
                ? (0, Q.jsx)(w, {
                    provider: I,
                    models: P?.models ?? [],
                    model: A,
                    modelOptions: j,
                    allowPromptInjectedEffort: !1,
                    includePlanAgent: F(j),
                    triggerClassName: pn,
                    onModelOptionsChange: (e) => {
                      n({
                        textGenerationModelSelection: ne(
                          { ...t, textGenerationModelSelection: re(k, A, e) },
                          D,
                        ),
                      });
                    },
                  })
                : null,
            ],
          })
        : (0, Q.jsx)(`span`, {
            className: `text-sm text-muted-foreground`,
            children: `No text generation providers available.`,
          })
      : (0, Q.jsx)(`span`, {
          className: `text-sm text-muted-foreground`,
          children: `Connect an environment to choose its text generation model.`,
        }),
    qe;
  e[91] !== He || e[92] !== Ue || e[93] !== We || e[94] !== Ge || e[95] !== Ke
    ? ((qe = (0, Q.jsx)(He, {
        serverScoped: !0,
        settingKeys: Ue,
        ...We,
        description: `For thread titles and other generated text. Source control has its own setting. Text generators from Providers also appear here.`,
        resetAction: Ge,
        control: Ke,
      })),
      (e[91] = He),
      (e[92] = Ue),
      (e[93] = We),
      (e[94] = Ge),
      (e[95] = Ke),
      (e[96] = qe))
    : (qe = e[96]);
  let Je;
  e[97] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Je = J(`thread-title-instructions`)), (e[97] = Je))
    : (Je = e[97]);
  let Ye, Xe;
  e[98] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ye = [Je.id, J(`response-streaming`).id]),
      (Xe = (0, Q.jsx)(ci, {})),
      (e[98] = Ye),
      (e[99] = Xe))
    : ((Ye = e[98]), (Xe = e[99]));
  let Ze, Qe;
  e[100] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ze = [`responseStreamingMode`]),
      (Qe = J(`response-streaming`)),
      (e[100] = Ze),
      (e[101] = Qe))
    : ((Ze = e[100]), (Qe = e[101]));
  let $e = p ? `The selected targets use different streaming modes.` : Sa[t.responseStreamingMode],
    et;
  e[102] !== t.responseStreamingMode || e[103] !== n
    ? ((et =
        t.responseStreamingMode === u.responseStreamingMode
          ? null
          : (0, Q.jsx)(X, {
              label: `response streaming`,
              onClick: () => n({ responseStreamingMode: u.responseStreamingMode }),
            })),
      (e[102] = t.responseStreamingMode),
      (e[103] = n),
      (e[104] = et))
    : (et = e[104]);
  let tt = p ? null : t.responseStreamingMode,
    nt;
  e[105] === n
    ? (nt = e[106])
    : ((nt = (e) => {
        (e === `turn` || e === `paragraph`) && n({ responseStreamingMode: e });
      }),
      (e[105] = n),
      (e[106] = nt));
  let rt;
  e[107] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((rt = (0, Q.jsx)(Se, {
        size: `sm`,
        className: `w-full sm:w-56`,
        "aria-label": `Response streaming`,
        children: (0, Q.jsx)(be, { children: no }),
      })),
      (e[107] = rt))
    : (rt = e[107]);
  let it;
  e[108] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((it = (0, Q.jsxs)(xe, {
        align: `end`,
        alignItemWithTrigger: !1,
        children: [
          (0, Q.jsx)(q, { hideIndicator: !0, value: `turn`, children: xa.turn }),
          (0, Q.jsx)(q, { hideIndicator: !0, value: `paragraph`, children: xa.paragraph }),
        ],
      })),
      (e[108] = it))
    : (it = e[108]);
  let at;
  e[109] !== tt || e[110] !== nt
    ? ((at = (0, Q.jsxs)(Ce, { value: tt, onValueChange: nt, children: [rt, it] })),
      (e[109] = tt),
      (e[110] = nt),
      (e[111] = at))
    : (at = e[111]);
  let ot;
  e[112] !== $e || e[113] !== et || e[114] !== at
    ? ((ot = (0, Q.jsxs)(En, {
        targetIds: Ye,
        children: [
          Xe,
          (0, Q.jsx)(Y, {
            serverScoped: !0,
            settingKeys: Ze,
            ...Qe,
            description: $e,
            resetAction: et,
            control: at,
          }),
        ],
      })),
      (e[112] = $e),
      (e[113] = et),
      (e[114] = at),
      (e[115] = ot))
    : (ot = e[115]);
  let st;
  e[116] !== Ve || e[117] !== qe || e[118] !== ot
    ? ((st = (0, Q.jsxs)(Ve, {
        id: `text-generation`,
        title: `Text generation`,
        children: [qe, ot],
      })),
      (e[116] = Ve),
      (e[117] = qe),
      (e[118] = ot),
      (e[119] = st))
    : (st = e[119]);
  let ct;
  return (
    e[120] !== ee ||
    e[121] !== ye ||
    e[122] !== we ||
    e[123] !== Te ||
    e[124] !== Re ||
    e[125] !== Be ||
    e[126] !== st
      ? ((ct = (0, Q.jsxs)(ee, { children: [ye, we, Te, Re, Be, st] })),
        (e[120] = ee),
        (e[121] = ye),
        (e[122] = we),
        (e[123] = Te),
        (e[124] = Re),
        (e[125] = Be),
        (e[126] = st),
        (e[127] = ct))
      : (ct = e[127]),
    ct
  );
}
function no(e) {
  return e === null ? `Mixed` : xa[e];
}
function ro(e) {
  return e.enabled && e.isAvailable;
}
function io(e) {
  return e.supportsTextGeneration !== !1;
}
function ao(e) {
  return e.serverConfig?.environment.capabilities.threadAutoSettlementScope === !0;
}
function oo() {
  let e = (0, $.c)(60),
    t = fn(),
    n = sn(),
    { scope: r, environment: i, connectedEnvironments: a } = gn(),
    o = i?.environmentId ?? null,
    s = r.environmentIds.length === 1 && o !== null,
    c = a.length > 0,
    l,
    d;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = [`enableProviderUpdateChecks`]),
      (d = J(`provider-update-checks`)),
      (e[0] = l),
      (e[1] = d))
    : ((l = e[0]), (d = e[1]));
  let f;
  e[2] !== t.enableProviderUpdateChecks || e[3] !== n
    ? ((f =
        t.enableProviderUpdateChecks === u.enableProviderUpdateChecks
          ? null
          : (0, Q.jsx)(X, {
              label: `provider update checks`,
              onClick: () => n({ enableProviderUpdateChecks: u.enableProviderUpdateChecks }),
            })),
      (e[2] = t.enableProviderUpdateChecks),
      (e[3] = n),
      (e[4] = f))
    : (f = e[4]);
  let p;
  e[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = [`enableProviderUpdateChecks`]), (e[5] = p))
    : (p = e[5]);
  let m;
  e[6] === n
    ? (m = e[7])
    : ((m = (e) => n({ enableProviderUpdateChecks: !!e })), (e[6] = n), (e[7] = m));
  let h;
  e[8] !== t.enableProviderUpdateChecks || e[9] !== m
    ? ((h = (0, Q.jsx)(Tn, {
        settingKeys: p,
        checked: t.enableProviderUpdateChecks,
        onCheckedChange: m,
        "aria-label": `Check provider versions`,
      })),
      (e[8] = t.enableProviderUpdateChecks),
      (e[9] = m),
      (e[10] = h))
    : (h = e[10]);
  let g;
  e[11] !== f || e[12] !== h
    ? ((g = (0, Q.jsx)(Y, {
        serverScoped: !0,
        settingKeys: l,
        ...d,
        description: `Check installed provider CLIs for newer available versions and fetch model catalog updates. When off, new models may not appear.`,
        resetAction: f,
        control: h,
      })),
      (e[11] = f),
      (e[12] = h),
      (e[13] = g))
    : (g = e[13]);
  let _;
  e[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = J(`continue-threads-after-server-update`)), (e[14] = _))
    : (_ = e[14]);
  let v;
  e[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = [`continueThreadsAfterServerUpdate`]), (e[15] = v))
    : (v = e[15]);
  let y = c ? void 0 : `All selected connected environments must support restart continuation.`,
    b;
  e[16] !== c || e[17] !== t.continueThreadsAfterServerUpdate || e[18] !== n
    ? ((b =
        c && t.continueThreadsAfterServerUpdate !== u.continueThreadsAfterServerUpdate
          ? (0, Q.jsx)(X, {
              label: `continue threads after restarts`,
              onClick: () =>
                n({ continueThreadsAfterServerUpdate: u.continueThreadsAfterServerUpdate }),
            })
          : null),
      (e[16] = c),
      (e[17] = t.continueThreadsAfterServerUpdate),
      (e[18] = n),
      (e[19] = b))
    : (b = e[19]);
  let x;
  e[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = [`continueThreadsAfterServerUpdate`]), (e[20] = x))
    : (x = e[20]);
  let S = !c,
    C;
  e[21] === n
    ? (C = e[22])
    : ((C = (e) => n({ continueThreadsAfterServerUpdate: !!e })), (e[21] = n), (e[22] = C));
  let w;
  e[23] !== t.continueThreadsAfterServerUpdate || e[24] !== S || e[25] !== C
    ? ((w = (0, Q.jsx)(Tn, {
        settingKeys: x,
        checked: t.continueThreadsAfterServerUpdate,
        disabled: S,
        onCheckedChange: C,
        "aria-label": `Continue threads after restarts`,
      })),
      (e[23] = t.continueThreadsAfterServerUpdate),
      (e[24] = S),
      (e[25] = C),
      (e[26] = w))
    : (w = e[26]);
  let T;
  e[27] !== b || e[28] !== w || e[29] !== y
    ? ((T = (0, Q.jsx)(Y, {
        ..._,
        serverScoped: !0,
        settingKeys: v,
        description: `Automatically resume interrupted threads after an update, crash, or machine restart on the selected environments.`,
        status: y,
        resetAction: b,
        control: w,
      })),
      (e[27] = b),
      (e[28] = w),
      (e[29] = y),
      (e[30] = T))
    : (T = e[30]);
  let E;
  e[31] !== T || e[32] !== g
    ? ((E = (0, Q.jsxs)(mn, { id: `updates`, title: `Updates`, children: [g, T] })),
      (e[31] = T),
      (e[32] = g),
      (e[33] = E))
    : (E = e[33]);
  let D;
  e[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, Q.jsx)(la, {})), (e[34] = D))
    : (D = e[34]);
  let O, A;
  e[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = [`keepAwakeWhileAgentsWork`]),
      (A = J(`keep-awake-while-agents-work`)),
      (e[35] = O),
      (e[36] = A))
    : ((O = e[35]), (A = e[36]));
  let j;
  e[37] !== t.keepAwakeWhileAgentsWork || e[38] !== n
    ? ((j =
        t.keepAwakeWhileAgentsWork === u.keepAwakeWhileAgentsWork
          ? null
          : (0, Q.jsx)(X, {
              label: `keep awake while agents work`,
              onClick: () => n({ keepAwakeWhileAgentsWork: u.keepAwakeWhileAgentsWork }),
            })),
      (e[37] = t.keepAwakeWhileAgentsWork),
      (e[38] = n),
      (e[39] = j))
    : (j = e[39]);
  let M;
  e[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = [`keepAwakeWhileAgentsWork`]), (e[40] = M))
    : (M = e[40]);
  let N;
  e[41] === n
    ? (N = e[42])
    : ((N = (e) => n({ keepAwakeWhileAgentsWork: !!e })), (e[41] = n), (e[42] = N));
  let P;
  e[43] !== t.keepAwakeWhileAgentsWork || e[44] !== N
    ? ((P = (0, Q.jsx)(Tn, {
        settingKeys: M,
        checked: t.keepAwakeWhileAgentsWork,
        onCheckedChange: N,
        "aria-label": `Keep awake while agents work`,
      })),
      (e[43] = t.keepAwakeWhileAgentsWork),
      (e[44] = N),
      (e[45] = P))
    : (P = e[45]);
  let F;
  e[46] !== j || e[47] !== P
    ? ((F = (0, Q.jsxs)(mn, {
        id: `background`,
        title: `Background activity`,
        children: [
          D,
          (0, Q.jsx)(Y, {
            serverScoped: !0,
            settingKeys: O,
            ...A,
            description: `Stop the computer from going to sleep while agents are working, and let it sleep once they finish. Closing a laptop lid still puts it to sleep.`,
            resetAction: j,
            control: P,
          }),
        ],
      })),
      (e[46] = j),
      (e[47] = P),
      (e[48] = F))
    : (F = e[48]);
  let I;
  e[49] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, Q.jsx)(On, {})), (e[49] = I))
    : (I = e[49]);
  let L;
  e[50] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = J(`diagnostics`)), (e[50] = L))
    : (L = e[50]);
  let R = s
      ? `Inspect processes, resource use, and logs on this environment.`
      : `Inspect processes, resource use, and logs on one environment at a time.`,
    z = o ?? void 0,
    B;
  e[51] === z
    ? (B = e[52])
    : ((B = (0, Q.jsx)(k, {
        render: (0, Q.jsx)(Le, { to: `/settings/diagnostics`, search: { machine: z } }),
        size: `sm`,
        variant: `outline`,
        children: `View diagnostics`,
      })),
      (e[51] = z),
      (e[52] = B));
  let V;
  e[53] !== R || e[54] !== B
    ? ((V = (0, Q.jsx)(mn, {
        id: `diagnostics-section`,
        title: `Diagnostics`,
        children: (0, Q.jsx)(Y, { ...L, description: R, control: B }),
      })),
      (e[53] = R),
      (e[54] = B),
      (e[55] = V))
    : (V = e[55]);
  let H;
  return (
    e[56] !== E || e[57] !== F || e[58] !== V
      ? ((H = (0, Q.jsxs)(dn, { children: [E, F, I, V] })),
        (e[56] = E),
        (e[57] = F),
        (e[58] = V),
        (e[59] = H))
      : (H = e[59]),
    H
  );
}
function so() {
  let e = (0, $.c)(22),
    t = yt(),
    n = Ve(),
    r;
  e[0] === t ? (r = e[1]) : ((r = bt(t)), (e[0] = t), (e[1] = r));
  let i = r,
    a;
  e[2] === t
    ? (a = e[3])
    : ((a = t
        ? (0, Q.jsx)(Y, {
            title: `Organization`,
            description: `This environment is managed by ${t.organization}. Some settings and features follow its policy.`,
            control: t.supportUrl
              ? (0, Q.jsx)(k, {
                  render: (0, Q.jsx)(`a`, {
                    href: t.supportUrl,
                    target: `_blank`,
                    rel: `noreferrer noopener`,
                  }),
                  size: `sm`,
                  variant: `outline`,
                  children: `Get help`,
                })
              : null,
          })
        : null),
      (e[2] = t),
      (e[3] = a));
  let o, s;
  e[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o =
        B || pe
          ? (0, Q.jsx)(ka, {})
          : (0, Q.jsx)(Q.Fragment, {
              children: (0, Q.jsx)(Y, {
                id: J(`app-version`).id,
                title: (0, Q.jsx)(ri, {}),
                description: `Current version of the application.`,
              }),
            })),
      (s = (0, Q.jsx)(oi, {})),
      (e[4] = o),
      (e[5] = s))
    : ((o = e[4]), (s = e[5]));
  let c;
  e[6] === n
    ? (c = e[7])
    : ((c =
        n === null
          ? null
          : (0, Q.jsx)(Y, {
              ...J(`welcome-page`),
              description: `See your agents, import projects, and set up your phone.`,
              control: (0, Q.jsx)(k, {
                size: `sm`,
                variant: `outline`,
                render: (0, Q.jsx)(Le, { to: `/welcome` }),
                children: `Open`,
              }),
            })),
      (e[6] = n),
      (e[7] = c));
  let l;
  e[8] !== a || e[9] !== c
    ? ((l = (0, Q.jsxs)(mn, { id: `about`, title: `App`, children: [a, o, s, c] })),
      (e[8] = a),
      (e[9] = c),
      (e[10] = l))
    : (l = e[10]);
  let u;
  e[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = J(`privacy-policy`)), (e[11] = u))
    : (u = e[11]);
  let d =
      i === void 0
        ? `How we handle your data, including the anonymous usage data T3 Code collects.`
        : `How we handle your data. ${i}`,
    f;
  e[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Q.jsx)(k, {
        render: (0, Q.jsx)(`a`, { href: _n, target: `_blank`, rel: `noreferrer noopener` }),
        size: `sm`,
        variant: `outline`,
        children: `View policy`,
      })),
      (e[12] = f))
    : (f = e[12]);
  let p;
  e[13] === d
    ? (p = e[14])
    : ((p = (0, Q.jsx)(Y, { ...u, description: d, control: f })), (e[13] = d), (e[14] = p));
  let m;
  e[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = J(`open-source-licenses`)), (e[15] = m))
    : (m = e[15]);
  let h;
  e[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, Q.jsx)(Y, {
        ...m,
        description: `Notices for dependencies, assets, and optional tools used by T3 Code.`,
        control: (0, Q.jsx)(k, {
          render: (0, Q.jsx)(Le, { to: `/settings/open-source-licenses` }),
          size: `sm`,
          variant: `outline`,
          children: `View licenses`,
        }),
      })),
      (e[16] = h))
    : (h = e[16]);
  let g;
  e[17] === p
    ? (g = e[18])
    : ((g = (0, Q.jsxs)(mn, { id: `legal`, title: `Legal`, children: [p, h] })),
      (e[17] = p),
      (e[18] = g));
  let _;
  return (
    e[19] !== g || e[20] !== l
      ? ((_ = (0, Q.jsxs)(dn, { children: [l, g] })), (e[19] = g), (e[20] = l), (e[21] = _))
      : (_ = e[21]),
    _
  );
}
export {
  Ra as a,
  Na as c,
  Ui as d,
  Wi as f,
  ur as h,
  Za as i,
  $i as l,
  dr as m,
  Ba as n,
  oo as o,
  Zr as p,
  Qa as r,
  to as s,
  so as t,
  Ki as u,
};
