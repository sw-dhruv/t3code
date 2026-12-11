import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { a as i } from "./search-CTfj9FjD.js";
import { n as a } from "./triangle-alert-DdVHj3Ls.js";
import { t as o } from "./star-QhifzTHt.js";
import { t as s } from "./x-CyvehhUj.js";
import {
  $r as c,
  Br as l,
  Bu as u,
  Lu as d,
  Oa as f,
  Qn as p,
  Tv as m,
  Ui as h,
  Vu as g,
  Wi as _,
  Xn as v,
  Xr as y,
  Yi as b,
  Yr as x,
  Zr as S,
  ar as C,
  as as w,
  bh as T,
  ci as E,
  du as D,
  gS as O,
  hr as ee,
  ka as k,
  kh as A,
  or as j,
  pd as M,
  pu as N,
  rc as P,
  t as F,
} from "./utils-1Y4QGQo8.js";
import { Et as I, Mt as L } from "./themePalette-9POlM2pJ.js";
import { i as R, o as z, t as te } from "./popover-4uUk3PUf.js";
import { c as B, i as ne, n as V, o as H, t as U } from "./combobox-D3vz2731.js";
import { t as W } from "./refresh-icon-tnaLTp9Y.js";
import { t as re } from "./use-atom-command-BASHMMfv.js";
import { n as ie } from "./useNavigate-2eWU8JWM.js";
import { C as ae, _ as oe } from "./useSettings-DgNTOQW4.js";
import { t as se } from "./useMediaQuery-B902WzSS.js";
import { n as G } from "./scroll-area-CyLmt-YO.js";
import { t as K } from "./commandPaletteBus-DRQcji4W.js";
import { b as ce, g as le, h as ue, v as de } from "./keybindings-B7FGES7l.js";
import { t as fe } from "./CompositeRoot-CZfxJtCs.js";
import { t as q } from "./ToolbarGroupContext-B_usGfpp.js";
import { i as J, n as pe, r as me, t as he } from "./alert-xXgNLnw3.js";
import { t as ge } from "./announce-C_RXk9eN.js";
import { n as Y } from "./modelPickerVisibility-ouyFn1aq.js";
import { v as _e } from "./Icons-CpTuGkO8.js";
import { l as ve, t as ye, u as be } from "./modelSearch-jEMeHntj.js";
import { t as xe } from "./semver-CazOVpPC.js";
import { C as Se } from "./usageLimits-m4NJfv9j.js";
import {
  Gi as Ce,
  Jt as we,
  Ki as Te,
  Nt as Ee,
  jt as X,
  qi as De,
  v as Oe,
} from "./workbench-B-DMPZT0.js";
import { o as ke, t as Ae } from "./providerSkills-BSeyb_Fs.js";
var Z = e(t(), 1),
  je = n(),
  Q = e(r(), 1),
  Me = { claudeAgent: `Claude Code`, codex: `the Codex CLI` };
function Ne(e) {
  return e.length <= 2 ? e.join(` and `) : `${e.slice(0, -1).join(`, `)}, and ${e[e.length - 1]}`;
}
function Pe(e, t = ``) {
  let n = t.trim().toLocaleLowerCase(),
    r = (e.updateRequiredModels ?? []).filter(
      (e) =>
        n.length === 0 ||
        e.name.toLocaleLowerCase().includes(n) ||
        e.slug.toLocaleLowerCase().includes(n),
    );
  if (r.length === 0) return null;
  let i = r.map((e) => e.minVersion).reduce((e, t) => (xe(t, e) > 0 ? t : e));
  return `Update ${Me[e.driver] ?? O[e.driver] ?? e.driver} to ${i.startsWith(`v`) ? i : `v${i}`} or newer to use ${Ne(r.map((e) => e.name))}.`;
}
var $ = `model:`,
  Fe = `legacy-models:`;
function Ie(e, t) {
  return `${$}${e.length}:${e}${t}`;
}
function Le(e) {
  if (!e.startsWith($)) return null;
  let t = e.slice(6),
    n = t.indexOf(`:`);
  if (n === -1) return null;
  let r = t.slice(0, n);
  if (!/^\d+$/.test(r)) return null;
  let i = Number(r),
    a = t.slice(n + 1);
  return !Number.isSafeInteger(i) || i > a.length
    ? null
    : { instanceId: a.slice(0, i), slug: a.slice(i) };
}
function Re(e) {
  return `${Fe}${e}`;
}
function ze(e) {
  return e.startsWith(Fe) ? e.slice(14) : null;
}
var Be = (0, Z.memo)(function (e) {
  let t = (0, je.c)(98),
    n,
    r,
    a,
    s,
    l,
    u,
    d,
    f,
    p,
    m,
    g,
    _;
  if (
    t[0] !== e.acpRegistryAgentId ||
    t[1] !== e.acpRegistryIconUrl ||
    t[2] !== e.disabledReason ||
    t[3] !== e.driverKind ||
    t[4] !== e.index ||
    t[5] !== e.instanceId ||
    t[6] !== e.name ||
    t[7] !== e.providerAccentColor ||
    t[8] !== e.providerDisplayName ||
    t[9] !== e.showInstanceBadge ||
    t[10] !== e.slug ||
    t[11] !== e.subProvider
  ) {
    let i = { slug: e.slug, name: e.name, subProvider: e.subProvider };
    ((n = ne),
      (d = !0),
      (f = !1),
      (p = e.index),
      t[24] !== e.instanceId || t[25] !== e.slug
        ? ((m = Ie(e.instanceId, e.slug)), (t[24] = e.instanceId), (t[25] = e.slug), (t[26] = m))
        : (m = t[26]),
      (g = !!e.disabledReason));
    let o =
      e.disabledReason && `data-disabled:pointer-events-auto data-disabled:cursor-not-allowed`;
    (t[27] === o
      ? (_ = t[28])
      : ((_ = F(`group relative w-full !min-w-0 max-w-full cursor-pointer`, o)),
        (t[27] = o),
        (t[28] = _)),
      t[29] !== e.acpRegistryAgentId ||
      t[30] !== e.acpRegistryIconUrl ||
      t[31] !== e.driverKind ||
      t[32] !== e.providerAccentColor ||
      t[33] !== e.providerDisplayName ||
      t[34] !== e.showInstanceBadge
        ? ((s = (0, Q.jsx)(De, {
            driverKind: e.driverKind,
            displayName: e.providerDisplayName,
            accentColor: e.providerAccentColor,
            acpRegistryAgentId: e.acpRegistryAgentId,
            acpRegistryIconUrl: e.acpRegistryIconUrl,
            showBadge: e.showInstanceBadge,
            className: `size-4`,
            iconClassName: `size-4`,
            indicatorBackground: `var(--popover)`,
            badgeClassName: `right-[-0.125rem] bottom-[-0.125rem] h-3 min-w-3 px-0.5 text-5xs`,
          })),
          (t[29] = e.acpRegistryAgentId),
          (t[30] = e.acpRegistryIconUrl),
          (t[31] = e.driverKind),
          (t[32] = e.providerAccentColor),
          (t[33] = e.providerDisplayName),
          (t[34] = e.showInstanceBadge),
          (t[35] = s))
        : (s = t[35]),
      (u = `flex min-w-0 flex-1 items-center gap-2 text-left`),
      (r = `min-w-0 truncate text-sm font-normal leading-snug`),
      (a = (e) => {
        let t = e.currentTarget;
        t.title = t.scrollWidth > t.clientWidth ? Ce(i) : ``;
      }),
      (l = Ce(i)),
      (t[0] = e.acpRegistryAgentId),
      (t[1] = e.acpRegistryIconUrl),
      (t[2] = e.disabledReason),
      (t[3] = e.driverKind),
      (t[4] = e.index),
      (t[5] = e.instanceId),
      (t[6] = e.name),
      (t[7] = e.providerAccentColor),
      (t[8] = e.providerDisplayName),
      (t[9] = e.showInstanceBadge),
      (t[10] = e.slug),
      (t[11] = e.subProvider),
      (t[12] = n),
      (t[13] = r),
      (t[14] = a),
      (t[15] = s),
      (t[16] = l),
      (t[17] = u),
      (t[18] = d),
      (t[19] = f),
      (t[20] = p),
      (t[21] = m),
      (t[22] = g),
      (t[23] = _));
  } else
    ((n = t[12]),
      (r = t[13]),
      (a = t[14]),
      (s = t[15]),
      (l = t[16]),
      (u = t[17]),
      (d = t[18]),
      (f = t[19]),
      (p = t[20]),
      (m = t[21]),
      (g = t[22]),
      (_ = t[23]));
  let v;
  t[36] === e.providerDisplayName
    ? (v = t[37])
    : ((v = (0, Q.jsxs)(`span`, { className: `sr-only`, children: [`, `, e.providerDisplayName] })),
      (t[36] = e.providerDisplayName),
      (t[37] = v));
  let b;
  t[38] !== r || t[39] !== a || t[40] !== v || t[41] !== l
    ? ((b = (0, Q.jsxs)(`div`, { className: r, onPointerEnter: a, children: [l, v] })),
      (t[38] = r),
      (t[39] = a),
      (t[40] = v),
      (t[41] = l),
      (t[42] = b))
    : (b = t[42]);
  let S;
  t[43] === e.isSelected
    ? (S = t[44])
    : ((S = e.isSelected
        ? (0, Q.jsx)(i, { className: `size-3.5 shrink-0`, "aria-hidden": `true` })
        : null),
      (t[43] = e.isSelected),
      (t[44] = S));
  let C;
  t[45] === e.subProvider
    ? (C = t[46])
    : ((C = e.subProvider
        ? (0, Q.jsx)(`span`, {
            className: `min-w-0 shrink truncate text-xs text-muted-foreground/70`,
            children: e.subProvider,
          })
        : null),
      (t[45] = e.subProvider),
      (t[46] = C));
  let w;
  t[47] === e.showNewBadge
    ? (w = t[48])
    : ((w = e.showNewBadge
        ? (0, Q.jsx)(`span`, {
            className: `shrink-0 rounded border border-update/35 bg-update/15 px-0.5 py-px text-3xs font-bold uppercase leading-none tracking-wide text-update-foreground`,
            "aria-label": `New model`,
            children: `New`,
          })
        : null),
      (t[47] = e.showNewBadge),
      (t[48] = w));
  let T;
  t[49] === e.unavailable
    ? (T = t[50])
    : ((T = e.unavailable
        ? (0, Q.jsx)(E, { variant: `outline`, size: `sm`, children: `Unavailable` })
        : null),
      (t[49] = e.unavailable),
      (t[50] = T));
  let D;
  t[51] !== b || t[52] !== S || t[53] !== C || t[54] !== w || t[55] !== T || t[56] !== u
    ? ((D = (0, Q.jsxs)(`div`, { className: u, children: [b, S, C, w, T] })),
      (t[51] = b),
      (t[52] = S),
      (t[53] = C),
      (t[54] = w),
      (t[55] = T),
      (t[56] = u),
      (t[57] = D))
    : (D = t[57]);
  let O;
  t[58] === e
    ? (O = t[59])
    : ((O = (t) => {
        (t.stopPropagation(), e.onToggleFavorite(e.instanceId, e.slug));
      }),
      (t[58] = e),
      (t[59] = O));
  let ee = !!e.disabledReason,
    k = e.isFavorite ? `Remove from favorites` : `Add to favorites`,
    A = e.isFavorite && `fill-current text-warning`,
    j =
      (!e.isFavorite || e.favoriteStarOnHover) &&
      `opacity-0 group-hover:opacity-100 group-data-highlighted:opacity-100 in-focus-visible:opacity-100 pointer-coarse:opacity-100`,
    M;
  t[60] !== A || t[61] !== j
    ? ((M = F(`size-3.5 sm:size-3`, A, j)), (t[60] = A), (t[61] = j), (t[62] = M))
    : (M = t[62]);
  let N;
  t[63] === M ? (N = t[64]) : ((N = (0, Q.jsx)(o, { className: M })), (t[63] = M), (t[64] = N));
  let P;
  t[65] !== O || t[66] !== ee || t[67] !== k || t[68] !== N
    ? ((P = (0, Q.jsx)(c, {
        render: (0, Q.jsx)(h, {
          size: `icon-xs`,
          variant: `ghost-muted`,
          onClick: O,
          onKeyDown: Ve,
          disabled: ee,
          "aria-label": k,
          children: N,
        }),
      })),
      (t[65] = O),
      (t[66] = ee),
      (t[67] = k),
      (t[68] = N),
      (t[69] = P))
    : (P = t[69]);
  let I = e.isFavorite ? `Remove from favorites` : `Add to favorites`,
    L;
  t[70] === I
    ? (L = t[71])
    : ((L = (0, Q.jsx)(y, { side: `top`, align: `center`, children: I })),
      (t[70] = I),
      (t[71] = L));
  let R;
  t[72] !== P || t[73] !== L
    ? ((R = (0, Q.jsxs)(x, { children: [P, L] })), (t[72] = P), (t[73] = L), (t[74] = R))
    : (R = t[74]);
  let z;
  t[75] === e.jumpLabel
    ? (z = t[76])
    : ((z = e.jumpLabel ? (0, Q.jsx)(we, { children: e.jumpLabel }) : null),
      (t[75] = e.jumpLabel),
      (t[76] = z));
  let te;
  t[77] !== R || t[78] !== z
    ? ((te = (0, Q.jsxs)(`div`, {
        className: `flex shrink-0 items-center gap-1.5`,
        children: [R, z],
      })),
      (t[77] = R),
      (t[78] = z),
      (t[79] = te))
    : (te = t[79]);
  let B;
  t[80] !== n ||
  t[81] !== s ||
  t[82] !== D ||
  t[83] !== te ||
  t[84] !== d ||
  t[85] !== f ||
  t[86] !== p ||
  t[87] !== m ||
  t[88] !== g ||
  t[89] !== _
    ? ((B = (0, Q.jsxs)(n, {
        hideIndicator: d,
        selectedFill: f,
        index: p,
        value: m,
        disabled: g,
        className: _,
        children: [s, D, te],
      })),
      (t[80] = n),
      (t[81] = s),
      (t[82] = D),
      (t[83] = te),
      (t[84] = d),
      (t[85] = f),
      (t[86] = p),
      (t[87] = m),
      (t[88] = g),
      (t[89] = _),
      (t[90] = B))
    : (B = t[90]);
  let V = B;
  if (!e.disabledReason) return V;
  let H;
  t[91] === V ? (H = t[92]) : ((H = (0, Q.jsx)(c, { render: V })), (t[91] = V), (t[92] = H));
  let U;
  t[93] === e.disabledReason
    ? (U = t[94])
    : ((U = (0, Q.jsx)(y, { side: `left`, align: `center`, children: e.disabledReason })),
      (t[93] = e.disabledReason),
      (t[94] = U));
  let W;
  return (
    t[95] !== H || t[96] !== U
      ? ((W = (0, Q.jsxs)(x, { children: [H, U] })), (t[95] = H), (t[96] = U), (t[97] = W))
      : (W = t[97]),
    W
  );
});
function Ve(e) {
  e.stopPropagation();
}
var He = Z.forwardRef(function (e, t) {
    let {
        disabled: n = !1,
        loopFocus: r,
        orientation: i = `horizontal`,
        className: a,
        render: o,
        style: s,
        ...c
      } = e,
      [l, u] = Z.useState(() => new Map()),
      d = Z.useMemo(() => {
        let e = [];
        for (let t of l.values()) t.disabled && !t.focusableWhenDisabled && e.push(t.index);
        return e;
      }, [l]),
      p = Z.useMemo(() => ({ disabled: n, orientation: i }), [n, i]),
      m = { disabled: n, orientation: i },
      h = { "aria-orientation": i, role: `toolbar` };
    return (0, Q.jsx)(f.Provider, {
      value: p,
      children: (0, Q.jsx)(fe, {
        render: o,
        className: a,
        style: s,
        state: m,
        refs: [t],
        props: [h, c],
        disabledIndices: d,
        loopFocus: r,
        onMapChange: u,
        orientation: i,
      }),
    });
  }),
  Ue = Z.forwardRef(function (e, t) {
    let {
        className: n,
        disabled: r = !1,
        focusableWhenDisabled: i = !0,
        render: a,
        nativeButton: o,
        style: s,
        ...c
      } = e,
      { disabled: l, orientation: u } = k(),
      d = q(),
      f = l || (d?.disabled ?? !1) || r,
      p = Z.useMemo(() => ({ disabled: f, focusableWhenDisabled: i }), [f, i]),
      { getButtonProps: m, buttonRef: h } = w({ disabled: f, focusableWhenDisabled: i, native: o });
    return (0, Q.jsx)(b, {
      tag: `button`,
      render: a,
      className: n,
      style: s,
      metadata: p,
      state: { disabled: f, orientation: u, focusable: i },
      refs: [t, h],
      props: [c, a ? { disabled: f } : P, m],
    });
  });
function We(e) {
  let t = e.displayName;
  if ((!e.enabled && e.isAvailable) || e.status === `disabled`)
    return `${t}: Disabled in settings.`;
  if (e.status === `ready` && e.isAvailable) return t;
  let n = e.status === `error` ? `Unavailable` : e.status === `warning` ? `Limited` : `Not ready`,
    r = e.snapshot.message?.trim();
  return r ? `${t}: ${n}. ${r}` : `${t}: ${n}.`;
}
var Ge = `left`,
  Ke = 8,
  qe = (0, Z.memo)(function (e) {
    let t = (0, je.c)(27),
      n;
    t[0] === e
      ? (n = t[1])
      : ((n = (t) => {
          e.onSelectInstance(t);
        }),
        (t[0] = e),
        (t[1] = n));
    let r = n,
      i = e.showFavorites ?? !0,
      [a, s] = (0, Z.useState)(null),
      l = (0, Z.useRef)(null),
      [u, d] = (0, Z.useState)(null),
      f;
    t[2] === e.selectedInstanceId
      ? (f = t[3])
      : ((f = () => {
          let t = l.current;
          if (!t) return;
          let n = Array.from(t.querySelectorAll(`[data-model-picker-provider]`)).find(
            (t) => t.dataset.modelPickerProvider === e.selectedInstanceId,
          );
          d(n ? n.offsetTop + n.offsetHeight / 2 - 10 : null);
        }),
        (t[2] = e.selectedInstanceId),
        (t[3] = f));
    let p;
    (t[4] !== e.instanceEntries || t[5] !== e.selectedInstanceId || t[6] !== i
      ? ((p = [e.instanceEntries, e.selectedInstanceId, i]),
        (t[4] = e.instanceEntries),
        (t[5] = e.selectedInstanceId),
        (t[6] = i),
        (t[7] = p))
      : (p = t[7]),
      (0, Z.useLayoutEffect)(f, p));
    let m;
    t[8] === e
      ? (m = t[9])
      : ((m = (t) => {
          t.altKey ||
            t.ctrlKey ||
            t.metaKey ||
            t.shiftKey ||
            (t.key === `ArrowRight` && (t.preventDefault(), e.onFocusSearch()));
        }),
        (t[8] = e),
        (t[9] = m));
    let h;
    t[10] === u
      ? (h = t[11])
      : ((h =
          u === null
            ? null
            : (0, Q.jsx)(`div`, {
                "data-model-picker-selected-indicator": `true`,
                className: `pointer-events-none absolute right-1 z-10 h-5 w-0.75 rounded-full bg-primary transition-[top] duration-200 ease-out`,
                style: { top: u },
              })),
        (t[10] = u),
        (t[11] = h));
    let g;
    t[12] !== r || t[13] !== e.selectedInstanceId || t[14] !== i
      ? ((g = i
          ? (0, Q.jsxs)(Q.Fragment, {
              children: [
                (0, Q.jsx)(`div`, {
                  className: `relative w-full`,
                  "data-model-picker-provider": `favorites`,
                  children: (0, Q.jsxs)(x, {
                    children: [
                      (0, Q.jsx)(c, {
                        render: (0, Q.jsx)(Ue, {
                          className: F(
                            `relative isolate flex w-full cursor-pointer aspect-square items-center justify-center rounded-md transition-colors hover:bg-foreground/10 focus-visible:bg-foreground/10 focus-visible:outline-none`,
                          ),
                          onClick: () => r(`favorites`),
                          type: `button`,
                          "aria-label": `Favorites`,
                          "aria-pressed": e.selectedInstanceId === `favorites`,
                          children: (0, Q.jsx)(o, {
                            className: `size-5 fill-current shrink-0`,
                            "aria-hidden": !0,
                          }),
                        }),
                      }),
                      (0, Q.jsx)(y, {
                        side: Ge,
                        sideOffset: Ke,
                        align: `center`,
                        children: `Favorites`,
                      }),
                    ],
                  }),
                }),
                (0, Q.jsx)(`div`, {
                  className: `border-b border-border/70`,
                  "aria-hidden": `true`,
                }),
              ],
            })
          : null),
        (t[12] = r),
        (t[13] = e.selectedInstanceId),
        (t[14] = i),
        (t[15] = g))
      : (g = t[15]);
    let _;
    t[16] !== r || t[17] !== a || t[18] !== e
      ? ((_ = e.instanceEntries.map((t) => {
          let n = !C(t),
            i = e.disabledInstanceIds?.has(t.instanceId) ?? !1,
            o = e.selectableUnavailableInstanceIds?.has(t.instanceId) ?? !1,
            l = (n && !o) || i,
            u = e.selectedInstanceId === t.instanceId,
            d = a === t.instanceId,
            f = ee(t, e.instanceEntries),
            p = n
              ? We(t)
              : i
                ? (e.getDisabledInstanceTooltip?.(t) ?? t.displayName)
                : t.displayName,
            m = (0, Q.jsx)(Ue, {
              className: F(
                `relative isolate flex w-full cursor-pointer aspect-square items-center justify-center rounded-md transition-colors hover:bg-foreground/10 focus-visible:bg-foreground/10 focus-visible:outline-none`,
                l && `opacity-50 cursor-not-allowed hover:bg-transparent`,
              ),
              "data-provider-accent-color": t.accentColor,
              onClick: () => !l && r(t.instanceId),
              onMouseEnter: () => s(t.instanceId),
              onMouseLeave: () => s((e) => (e === t.instanceId ? null : e)),
              onFocus: () => s(t.instanceId),
              onBlur: () => s((e) => (e === t.instanceId ? null : e)),
              disabled: l,
              focusableWhenDisabled: !l,
              "aria-pressed": u,
              type: `button`,
              "aria-label": n || i ? p : t.displayName,
              children: (0, Q.jsx)(De, {
                driverKind: t.driverKind,
                displayName: t.displayName,
                accentColor: t.accentColor,
                acpRegistryAgentId: t.acpRegistryAgentId,
                acpRegistryIconUrl: t.acpRegistryIconUrl,
                showBadge: f,
                className: `size-6 z-30`,
                iconClassName: `size-5`,
                indicatorBackground:
                  d && !l
                    ? `var(--muted)`
                    : u
                      ? `var(--background)`
                      : `color-mix(in oklab, var(--muted) 30%, transparent)`,
                ...(t.accentColor ? { badgeClassName: `h-3 min-w-3 px-0.5 text-5xs` } : {}),
              }),
            }),
            h = l ? (0, Q.jsx)(`span`, { className: `relative block w-full`, children: m }) : m;
          return (0, Q.jsx)(
            `div`,
            {
              className: `relative w-full`,
              "data-model-picker-provider": t.instanceId,
              children: (0, Q.jsxs)(x, {
                children: [
                  (0, Q.jsx)(c, { render: h }),
                  (0, Q.jsx)(y, { side: Ge, sideOffset: Ke, align: `center`, children: p }),
                ],
              }),
            },
            t.instanceId,
          );
        })),
        (t[16] = r),
        (t[17] = a),
        (t[18] = e),
        (t[19] = _))
      : (_ = t[19]);
    let v;
    t[20] !== h || t[21] !== g || t[22] !== _
      ? ((v = (0, Q.jsx)(`div`, {
          className: `h-full overflow-y-auto overscroll-contain [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`,
          children: (0, Q.jsxs)(`div`, {
            ref: l,
            className: `relative flex min-h-full flex-col gap-1 p-1`,
            children: [h, g, _],
          }),
        })),
        (t[20] = h),
        (t[21] = g),
        (t[22] = _),
        (t[23] = v))
      : (v = t[23]);
    let b;
    return (
      t[24] !== m || t[25] !== v
        ? ((b = (0, Q.jsx)(He, {
            className: `w-11 shrink-0 overflow-hidden bg-muted/30`,
            "data-model-picker-sidebar": `true`,
            "aria-label": `Providers`,
            orientation: `vertical`,
            onKeyDown: m,
            children: v,
          })),
          (t[24] = m),
          (t[25] = v),
          (t[26] = b))
        : (b = t[26]),
      b
    );
  }),
  Je = Ae({ providers: L.providersValueAtom, refreshProviders: L.refreshProviders }),
  Ye = T(void 0).pipe(A(`provider-workspace-snapshot-refresh:idle`));
function Xe(e) {
  let t = (0, je.c)(9),
    { environmentId: n, gitCwd: r, instanceId: i } = e,
    a;
  t[0] !== n || t[1] !== r || t[2] !== i
    ? ((a = n && r && i ? Je({ environmentId: n, instanceId: i, cwd: r }) : Ye),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a))
    : (a = t[3]);
  let o = a,
    s = d(o),
    c = u(o),
    l;
  t[4] === c ? (l = t[5]) : ((l = ke(c)), (t[4] = c), (t[5] = l));
  let f;
  return (
    t[6] !== s || t[7] !== l
      ? ((f = { refresh: s, scanning: l }), (t[6] = s), (t[7] = l), (t[8] = f))
      : (f = t[8]),
    f
  );
}
function Ze(e) {
  let t = e.compatibilityAdvisory;
  return e.status === `error` && e.auth.status === `unauthenticated`
    ? null
    : t?.status === `broken` || (e.status === `ready` && t?.status === `unsupported`)
      ? t
      : null;
}
function Qe(e) {
  if (!e || e.status === `disabled`) return null;
  let t = Ze(e);
  return t
    ? [e.instanceId, t.status, e.version ?? ``, t.message ?? ``].join(`\0`)
    : e.status === `ready` ||
        (e.driver === `antigravity` &&
          e.installed &&
          e.status === `warning` &&
          e.auth.status === `unknown`)
      ? null
      : [e.instanceId, e.status, e.auth.status, e.message ?? ``].join(`\0`);
}
function $e(e, t) {
  return Qe(e) !== null && !t;
}
function et(e, t) {
  let n = Qe(t);
  return n === null ? null : `${e ?? ``}\u0000${n}`;
}
var tt = new Set(),
  nt = new Set();
function rt(e) {
  if (!(e === null || tt.has(e))) {
    tt.add(e);
    for (let e of nt) e();
  }
}
function it(e) {
  return e !== null && tt.has(e);
}
function at(e) {
  return (nt.add(e), () => nt.delete(e));
}
function ot(e) {
  let t = (0, je.c)(2),
    n;
  return (
    t[0] === e ? (n = t[1]) : ((n = () => it(e)), (t[0] = e), (t[1] = n)),
    (0, Z.useSyncExternalStore)(at, n)
  );
}
function st(e) {
  return (
    e.driver === `antigravity` || e.setup?.canAuthenticate === !0 || e.setup?.canInstall === !0
  );
}
function ct(e) {
  if (
    e.auth.status !== `unauthenticated` &&
    e.compatibilityAdvisory?.status === `broken` &&
    e.compatibilityAdvisory.message
  )
    return e.compatibilityAdvisory.message;
  if (e.message) return e.message;
  let t = e.displayName?.trim() || D(e.driver);
  return !e.installed && st(e)
    ? `Open provider setup to install ${D(e.driver)} on this environment.`
    : e.auth.status === `unauthenticated`
      ? st(e)
        ? e.driver === `antigravity`
          ? `Open provider setup to sign in with Google.`
          : `Open provider setup to sign in.`
        : `Sign in via the CLI to authenticate again.`
      : e.status === `ready`
        ? `No models are available for this provider.`
        : e.status === `error`
          ? `${t} provider is unavailable.`
          : `${t} provider has limited availability.`;
}
var lt = (0, Z.memo)(function (e) {
  let t = (0, je.c)(49),
    { environmentId: n, onDismiss: r, onOpenProviderSetup: i, status: o } = e,
    l;
  t[0] === n ? (l = t[1]) : ((l = L.refreshProviders.permissionAtom(n)), (t[0] = n), (t[1] = l));
  let d = u(l),
    f;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = { label: `Refresh provider status` }), (t[2] = f))
    : (f = t[2]);
  let p = re(L.refreshProviders, f),
    m = (0, Z.useRef)(!1),
    [g, v] = (0, Z.useState)(!1),
    b;
  t[3] !== d || t[4] !== n || t[5] !== p || t[6] !== o
    ? ((b = async () => {
        o &&
          d &&
          !m.current &&
          ((m.current = !0),
          v(!0),
          await p({ environmentId: n, input: { instanceId: o.instanceId, refreshModels: !0 } }),
          (m.current = !1),
          v(!1));
      }),
      (t[3] = d),
      (t[4] = n),
      (t[5] = p),
      (t[6] = o),
      (t[7] = b))
    : (b = t[7]);
  let S = b;
  if (!o || Qe(o) === null) return null;
  let C;
  t[8] !== o.displayName || t[9] !== o.driver
    ? ((C = o.displayName?.trim() || D(o.driver)),
      (t[8] = o.displayName),
      (t[9] = o.driver),
      (t[10] = C))
    : (C = t[10]);
  let w = C,
    T = o.status === `error` && o.auth.status === `unauthenticated`,
    E;
  t[11] === o ? (E = t[12]) : ((E = Ze(o)), (t[11] = o), (t[12] = E));
  let O = E,
    ee = T
      ? `${w} is unauthenticated`
      : O
        ? `${w} ${o.version ?? ``} is ${O.status === `broken` ? `known to be broken` : `unsupported`}`
        : `${w} provider status`,
    k;
  t[13] !== O?.message || t[14] !== o
    ? ((k = O?.message ?? ct(o)), (t[13] = O?.message), (t[14] = o), (t[15] = k))
    : (k = t[15]);
  let A = k,
    j = O?.status !== `broken` && (o.status === `warning` || O !== null) ? `warning` : `error`,
    M = O && O.status !== `broken` ? `status` : `alert`,
    N;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, Q.jsx)(a, {})), (t[16] = N))
    : (N = t[16]);
  let P;
  t[17] === ee ? (P = t[18]) : ((P = (0, Q.jsx)(J, { children: ee })), (t[17] = ee), (t[18] = P));
  let F;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, Q.jsx)(`div`, { className: `line-clamp-3` })), (t[19] = F))
    : (F = t[19]);
  let I;
  t[20] === A
    ? (I = t[21])
    : ((I = (0, Q.jsxs)(x, {
        children: [
          (0, Q.jsx)(c, { render: F, children: A }),
          (0, Q.jsx)(y, { side: `top`, className: `whitespace-pre-wrap`, children: A }),
        ],
      })),
      (t[20] = A),
      (t[21] = I));
  let R;
  t[22] !== i || t[23] !== o
    ? ((R =
        i && st(o)
          ? (0, Q.jsx)(_, { onClick: () => i(o.instanceId), children: `Open provider setup` })
          : null),
      (t[22] = i),
      (t[23] = o),
      (t[24] = R))
    : (R = t[24]);
  let z = `Refresh ${w} provider status`,
    te = !d || g,
    B;
  t[25] === S ? (B = t[26]) : ((B = () => void S()), (t[25] = S), (t[26] = B));
  let ne;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ne = (0, Q.jsx)(W, {})), (t[27] = ne))
    : (ne = t[27]);
  let V = g ? `Refreshing...` : `Refresh`,
    H;
  t[28] !== z || t[29] !== te || t[30] !== B || t[31] !== V
    ? ((H = (0, Q.jsxs)(h, {
        "aria-label": z,
        disabled: te,
        onClick: B,
        size: `xs`,
        variant: `outline`,
        children: [ne, V],
      })),
      (t[28] = z),
      (t[29] = te),
      (t[30] = B),
      (t[31] = V),
      (t[32] = H))
    : (H = t[32]);
  let U;
  t[33] !== R || t[34] !== H
    ? ((U = (0, Q.jsxs)(`div`, {
        className: `flex flex-wrap items-center justify-end gap-3`,
        children: [R, H],
      })),
      (t[33] = R),
      (t[34] = H),
      (t[35] = U))
    : (U = t[35]);
  let ie;
  t[36] !== I || t[37] !== U
    ? ((ie = (0, Q.jsx)(me, {
        children: (0, Q.jsxs)(`div`, { className: `flex flex-col gap-2`, children: [I, U] }),
      })),
      (t[36] = I),
      (t[37] = U),
      (t[38] = ie))
    : (ie = t[38]);
  let ae = `Dismiss ${w} provider ${o.status}`,
    oe;
  t[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((oe = (0, Q.jsx)(s, {})), (t[39] = oe))
    : (oe = t[39]);
  let se;
  t[40] !== r || t[41] !== ae
    ? ((se = (0, Q.jsx)(pe, {
        children: (0, Q.jsx)(h, {
          "aria-label": ae,
          onClick: r,
          size: `icon-xs`,
          variant: `ghost-muted`,
          children: oe,
        }),
      })),
      (t[40] = r),
      (t[41] = ae),
      (t[42] = se))
    : (se = t[42]);
  let G;
  return (
    t[43] !== P || t[44] !== ie || t[45] !== se || t[46] !== j || t[47] !== M
      ? ((G = (0, Q.jsx)(`div`, {
          className: `pointer-events-auto mx-auto w-fit max-w-[calc(100%-2rem)] pt-3`,
          children: (0, Q.jsxs)(he, {
            variant: j,
            role: M,
            surface: `glass`,
            controlAlignment: `first-line`,
            children: [N, P, ie, se],
          }),
        })),
        (t[43] = P),
        (t[44] = ie),
        (t[45] = se),
        (t[46] = j),
        (t[47] = M),
        (t[48] = G))
      : (G = t[48]),
    G
  );
});
function ut(e) {
  if (e.driverKind === `antigravity` && e.model === `antigravity-default`) {
    let t = e.options.filter((e) => e.slug !== `antigravity-default` && !e.isUnavailable);
    return t.find((e) => e.aliases?.includes(`antigravity-default`)) ?? t.find((e) => e.isDefault);
  }
  return e.options.find((t) => t.slug === e.model);
}
function dt(e) {
  return e.entry.driverKind === `antigravity` && e.option.slug === `antigravity-default`
    ? !1
    : C(e.entry)
      ? !0
      : e.entry.enabled &&
        N(e.entry.driverKind) &&
        e.entry.instanceId === e.activeInstanceId &&
        e.option.slug === e.activeModel &&
        e.option.isUnavailable === !0;
}
function ft(e, t) {
  return (
    e.enabled &&
    e.status !== `disabled` &&
    st(e.snapshot) &&
    (!C(e) ||
      !e.installed ||
      e.snapshot.auth.status === `unauthenticated` ||
      !t.some((e) => !e.isUnavailable))
  );
}
function pt(e) {
  let t = [
      `favorites`,
      ...e.entries
        .filter(
          (t) =>
            !e.disabledInstanceIds?.has(t.instanceId) &&
            (C(t) || e.selectableUnavailableInstanceIds?.has(t.instanceId)),
        )
        .map((e) => e.instanceId),
    ],
    n = t.indexOf(e.selectedInstanceId);
  return t[
    n < 0 ? (e.direction === 1 ? 0 : t.length - 1) : (n + e.direction + t.length) % t.length
  ];
}
var mt = new Map(),
  ht = 32,
  gt = 8,
  _t = 0.5,
  vt = 15.5;
function yt() {
  let e = (0, je.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Q.jsx)(`div`, { className: `h-0.5` })), (e[0] = t))
      : (t = e[0]),
    t
  );
}
function bt(e, t, n) {
  let r = {
      platform: navigator.platform,
      context: { terminalFocus: !1, terminalOpen: n, modelPickerOpen: !0 },
    },
    i = new Map();
  for (let [n, a] of e.entries()) {
    let e = ue(n),
      o = e && ce(t, e, r);
    o && i.set(a, o);
  }
  return i.size > 0 ? i : mt;
}
function xt(e) {
  let t = (0, je.c)(15),
    {
      setupEntries: n,
      updateRequiredNotices: r,
      emptyLabel: i,
      onRequestClose: a,
      onOpenProviderSetup: o,
    } = e,
    s = ie(),
    c;
  t[0] !== i || t[1] !== o || t[2] !== a || t[3] !== n
    ? ((c =
        n.length > 0
          ? (0, Q.jsx)(`div`, {
              className: `max-h-44 shrink-0 overflow-y-auto border-t border-border/70 p-2`,
              children: n.map((e) =>
                (0, Q.jsxs)(
                  `div`,
                  {
                    className: `px-1 py-1.5 text-xs leading-snug`,
                    children: [
                      (0, Q.jsx)(`p`, {
                        className: `line-clamp-3 text-muted-foreground`,
                        children: ct(e.snapshot),
                      }),
                      (0, Q.jsx)(_, {
                        className: `mt-1`,
                        onClick: () => {
                          (a?.(), o?.(e.instanceId));
                        },
                        children: n.length > 1 ? `Set up ${e.displayName}` : `Open provider setup`,
                      }),
                    ],
                  },
                  e.instanceId,
                ),
              ),
            })
          : (0, Q.jsx)(V, { className: `empty:h-0`, children: i })),
      (t[0] = i),
      (t[1] = o),
      (t[2] = a),
      (t[3] = n),
      (t[4] = c))
    : (c = t[4]);
  let l;
  if (t[5] !== s || t[6] !== a || t[7] !== r) {
    let e;
    (t[9] !== s || t[10] !== a
      ? ((e = (e) => {
          let { instanceId: t, notice: n } = e;
          return (0, Q.jsxs)(
            `p`,
            {
              className: `shrink-0 border-t border-border/70 px-3 py-2 text-xs leading-snug text-muted-foreground`,
              children: [
                n,
                ` `,
                (0, Q.jsx)(_, {
                  onClick: () => {
                    (a?.(), s({ to: `/settings/providers` }));
                  },
                  children: `Provider settings`,
                }),
              ],
            },
            t,
          );
        }),
        (t[9] = s),
        (t[10] = a),
        (t[11] = e))
      : (e = t[11]),
      (l = r.map(e)),
      (t[5] = s),
      (t[6] = a),
      (t[7] = r),
      (t[8] = l));
  } else l = t[8];
  let u;
  return (
    t[12] !== c || t[13] !== l
      ? ((u = (0, Q.jsxs)(Q.Fragment, { children: [c, l] })), (t[12] = c), (t[13] = l), (t[14] = u))
      : (u = t[14]),
    u
  );
}
function St(e) {
  let t = (0, je.c)(17),
    { listRef: n, itemKeys: r, extraData: i, renderItem: a } = e,
    [o, s] = (0, Z.useState)(!1),
    [c, l] = (0, Z.useState)(!1),
    u;
  t[0] === n
    ? (u = t[1])
    : ((u = () => {
        let e = n.current?.getState();
        e && (s(!e.isAtStart), l(!e.isAtEnd));
      }),
      (t[0] = n),
      (t[1] = u));
  let d = u,
    f = Ee(n, d),
    p = r.length > 0 ? `flex-1` : `h-0`,
    m;
  t[2] === p
    ? (m = t[3])
    : ((m = F(`relative min-h-0 overflow-hidden pr-px`, p)), (t[2] = p), (t[3] = m));
  let h;
  t[4] !== c || t[5] !== o
    ? ((h = F(
        `scrollbar-gutter-stable h-full overflow-x-hidden overscroll-y-contain py-1.5 [&::-webkit-scrollbar-track]:my-2`,
        G({ top: o, bottom: c }),
      )),
      (t[4] = c),
      (t[5] = o),
      (t[6] = h))
    : (h = t[6]);
  let g;
  t[7] !== i || t[8] !== r || t[9] !== a || t[10] !== f || t[11] !== h || t[12] !== d
    ? ((g = (0, Q.jsx)(H, {
        children: (0, Q.jsx)(X, {
          ref: f,
          data: r,
          extraData: i,
          keyExtractor: Ct,
          renderItem: a,
          estimatedItemSize: ht,
          drawDistance: 480,
          recycleItems: !0,
          contentContainerClassName: `pl-2 pr-px`,
          ItemSeparatorComponent: yt,
          onLayout: d,
          onScroll: d,
          onReady: d,
          className: h,
        }),
      })),
      (t[7] = i),
      (t[8] = r),
      (t[9] = a),
      (t[10] = f),
      (t[11] = h),
      (t[12] = d),
      (t[13] = g))
    : (g = t[13]);
  let _;
  return (
    t[14] !== m || t[15] !== g
      ? ((_ = (0, Q.jsx)(`div`, { className: m, children: g })),
        (t[14] = m),
        (t[15] = g),
        (t[16] = _))
      : (_ = t[16]),
    _
  );
}
function Ct(e) {
  return e;
}
function wt(e) {
  let t = (0, je.c)(3),
    { onKeyDown: n } = e,
    r = (0, Z.useEffectEvent)(n),
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = () => {
        let e = (e) => r(e);
        return (
          window.addEventListener(`keydown`, e, !0),
          () => {
            window.removeEventListener(`keydown`, e, !0);
          }
        );
      }),
      (t[0] = r),
      (t[1] = i));
  let a;
  return (
    t[2] === Symbol.for(`react.memo_cache_sentinel`) ? ((a = []), (t[2] = a)) : (a = t[2]),
    (0, Z.useEffect)(i, a),
    null
  );
}
var Tt = (0, Z.memo)(function (e) {
  let t = (0, je.c)(118),
    {
      searchInputRef: n,
      keybindings: r,
      modelOptionsByInstance: i,
      instanceEntries: a,
      getModelDisabledReason: o,
      onInstanceModelChange: s,
      onToggleModel: c,
      onRequestClose: l,
      onOpenProviderSetup: d,
    } = e,
    [f, h] = (0, Z.useState)(``),
    g = (0, Z.useRef)(null),
    _ = (0, Z.useRef)(null),
    y;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`) ? ((y = []), (t[0] = y)) : (y = t[0]),
    (0, Z.useLayoutEffect)(Et, y));
  let b = (0, Z.useRef)(null),
    { favorites: x } = oe(e.environmentId),
    w,
    T,
    E,
    D,
    O,
    k,
    A;
  if (
    t[1] !== a ||
    t[2] !== i ||
    t[3] !== d ||
    t[4] !== e.activeInstanceId ||
    t[5] !== e.instanceEntries ||
    t[6] !== e.model ||
    t[7] !== e.selectedModels
  ) {
    let n;
    t[15] === e.activeInstanceId
      ? (n = t[16])
      : ((n = (t) => t.instanceId === e.activeInstanceId),
        (t[15] = e.activeInstanceId),
        (t[16] = n));
    let r = e.instanceEntries.find(n);
    ((T = ut({
      driverKind: r?.driverKind,
      model: e.model,
      options: i.get(e.activeInstanceId) ?? [],
    })),
      (D = T?.slug ?? (e.model === `antigravity-default` ? `` : e.model)),
      (E = D ? Ie(e.activeInstanceId, D) : null),
      (k = e.selectedModels?.map((e) => {
        let t = ut({
          driverKind: a.find((t) => t.instanceId === e.instanceId)?.driverKind,
          model: e.model,
          options: i.get(e.instanceId) ?? [],
        });
        return Ie(e.instanceId, t?.slug ?? e.model);
      })),
      (O = new Set(k ?? (E ? [E] : []))),
      (w =
        r !== void 0 &&
        (i.get(e.activeInstanceId) ?? []).some((t) =>
          dt({ entry: r, option: t, activeInstanceId: e.activeInstanceId, activeModel: D }),
        ) &&
        !C(r)),
      (A = d !== void 0 && r !== void 0 && ft(r, i.get(e.activeInstanceId) ?? [])),
      (t[1] = a),
      (t[2] = i),
      (t[3] = d),
      (t[4] = e.activeInstanceId),
      (t[5] = e.instanceEntries),
      (t[6] = e.model),
      (t[7] = e.selectedModels),
      (t[8] = w),
      (t[9] = T),
      (t[10] = E),
      (t[11] = D),
      (t[12] = O),
      (t[13] = k),
      (t[14] = A));
  } else ((w = t[8]), (T = t[9]), (E = t[10]), (D = t[11]), (O = t[12]), (k = t[13]), (A = t[14]));
  let N = A,
    P;
  t[17] !== w ||
  t[18] !== N ||
  t[19] !== D ||
  t[20] !== x ||
  t[21] !== a ||
  t[22] !== i ||
  t[23] !== e.activeInstanceId ||
  t[24] !== e.lockedProvider
    ? ((P = () =>
        e.lockedProvider !== null || w || N
          ? e.activeInstanceId
          : x.some((t) => {
                let n = a.find((e) => e.instanceId === t.provider);
                return (
                  n !== void 0 &&
                  (i.get(t.provider) ?? []).some(
                    (r) =>
                      r.slug === t.model &&
                      dt({
                        entry: n,
                        option: r,
                        activeInstanceId: e.activeInstanceId,
                        activeModel: D,
                      }),
                  )
                );
              })
            ? `favorites`
            : e.activeInstanceId),
      (t[17] = w),
      (t[18] = N),
      (t[19] = D),
      (t[20] = x),
      (t[21] = a),
      (t[22] = i),
      (t[23] = e.activeInstanceId),
      (t[24] = e.lockedProvider),
      (t[25] = P))
    : (P = t[25]);
  let [L, R] = (0, Z.useState)(P),
    z = e.workspaceCwd ?? null,
    te = L === `favorites` ? void 0 : L,
    V;
  t[26] !== e.environmentId || t[27] !== z || t[28] !== te
    ? ((V = { environmentId: e.environmentId, gitCwd: z, instanceId: te }),
      (t[26] = e.environmentId),
      (t[27] = z),
      (t[28] = te),
      (t[29] = V))
    : (V = t[29]);
  let { scanning: H } = Xe(V),
    W = new Set(x.map(Dt)),
    [re, ie] = (0, Z.useState)(
      () => new Set(T?.isLegacy && !W.has(v(e.activeInstanceId, D)) ? [e.activeInstanceId] : []),
    ),
    se = u(I),
    G = r ?? se,
    [ce, ue] = (0, Z.useState)(0),
    fe = ae(e.environmentId),
    q;
  t[30] === n
    ? (q = t[31])
    : ((q = () => {
        n.current?.focus({ preventScroll: !0 });
      }),
      (t[30] = n),
      (t[31] = q));
  let J = q,
    pe;
  t[32] === J
    ? (pe = t[33])
    : ((pe = (e) => {
        (R(e),
          !window.matchMedia(`(pointer: coarse)`).matches &&
            window.requestAnimationFrame(() => {
              J();
            }));
      }),
      (t[32] = J),
      (t[33] = pe));
  let me = pe,
    he;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((he = (e) => {
        ie((t) => {
          let n = new Set(t);
          return (n.has(e) ? n.delete(e) : n.add(e), n);
        });
      }),
      (t[34] = he))
    : (he = t[34]);
  let Y = he,
    _e;
  t[35] !== o || t[36] !== a || t[37] !== i || t[38] !== s || t[39] !== c
    ? ((_e = (e, t, n) => {
        let r = n !== void 0 && n;
        if (o?.(t, e)) return null;
        let l = i.get(t);
        if (!l) return null;
        let u = a.find((e) => e.instanceId === t);
        if (!u) return null;
        let d = M(u.driverKind, e, l);
        return d ? (r && c ? c(t, d) : s(t, d), d) : null;
      }),
      (t[35] = o),
      (t[36] = a),
      (t[37] = i),
      (t[38] = s),
      (t[39] = c),
      (t[40] = _e))
    : (_e = t[40]);
  let ve = _e,
    be;
  t[41] === e.terminalOpen
    ? (be = t[42])
    : ((be = { terminalFocus: !1, terminalOpen: e.terminalOpen, modelPickerOpen: !0 }),
      (t[41] = e.terminalOpen),
      (t[42] = be));
  let xe = be,
    Se = e.lockedProvider,
    Ce = e.lockedContinuationGroupKey,
    we = d !== void 0,
    Te = new Map(a.map(Ot)),
    Ee;
  t[43] !== Ce || t[44] !== Se
    ? ((Ee = (e) =>
        Se === null ? !0 : e.driverKind === Se ? !Ce || e.continuationGroupKey === Ce : !1),
      (t[43] = Ce),
      (t[44] = Se),
      (t[45] = Ee))
    : (Ee = t[45]);
  let X = Ee,
    De;
  if (t[46] !== w || t[47] !== we || t[48] !== a || t[49] !== i || t[50] !== e.activeInstanceId) {
    if (((De = new Set()), w && De.add(e.activeInstanceId), we))
      for (let e of a) ft(e, i.get(e.instanceId) ?? []) && De.add(e.instanceId);
    ((t[46] = w),
      (t[47] = we),
      (t[48] = a),
      (t[49] = i),
      (t[50] = e.activeInstanceId),
      (t[51] = De));
  } else De = t[51];
  let Oe = De.size > 0 ? De : void 0,
    ke = [];
  for (let [t, n] of i) {
    let r = Te.get(t);
    if (r)
      for (let i of n)
        dt({ entry: r, option: i, activeInstanceId: e.activeInstanceId, activeModel: D }) &&
          ke.push({
            slug: i.slug,
            name: i.name,
            ...(i.shortName ? { shortName: i.shortName } : {}),
            ...(i.subProvider ? { subProvider: i.subProvider } : {}),
            ...(i.badge ? { badge: i.badge } : {}),
            ...(i.isLegacy ? { isLegacy: !0 } : {}),
            ...(i.isUnavailable ? { isUnavailable: !0 } : {}),
            instanceId: t,
            driverKind: r.driverKind,
            instanceDisplayName: r.displayName,
            ...(r.accentColor ? { instanceAccentColor: r.accentColor } : {}),
            ...(r.acpRegistryAgentId ? { acpRegistryAgentId: r.acpRegistryAgentId } : {}),
            ...(r.acpRegistryIconUrl ? { acpRegistryIconUrl: r.acpRegistryIconUrl } : {}),
            ...(r.continuationGroupKey ? { continuationGroupKey: r.continuationGroupKey } : {}),
          });
  }
  let Ae = ke,
    Me = Se !== null,
    Ne;
  t[52] === f ? (Ne = t[53]) : ((Ne = f.trim()), (t[52] = f), (t[53] = Ne));
  let $ = Ne.length > 0,
    Fe = new Map(),
    Ve = (e) => {
      let t = Fe.get(e);
      Fe.set(e, t === void 0 ? gt : t + _t + gt);
    },
    He = new Set();
  for (let e of Ae) {
    if (!X(e)) continue;
    let t = W.has(v(e.instanceId, e.slug));
    (t && Ve(`favorites`), e.isLegacy && !t ? He.add(e.instanceId) : Ve(e.instanceId));
  }
  for (let e of He) Ve(e);
  let Ue = Math.max(0, ...Fe.values()),
    We;
  bb0: {
    if (!Me) {
      We = void 0;
      break bb0;
    }
    let e;
    if (t[54] !== a || t[55] !== X) {
      e = new Set();
      for (let t of a) X(t) || e.add(t.instanceId);
      ((t[54] = a), (t[55] = X), (t[56] = e));
    } else e = t[56];
    We = e;
  }
  let Ge = We,
    Ke;
  if (t[57] !== a || t[58] !== Me || t[59] !== X) {
    bb1: {
      let e = a.filter(j);
      if (!Me) {
        Ke = e;
        break bb1;
      }
      let n = [],
        r = [];
      for (let t of e) X(t) ? n.push(t) : r.push(t);
      let i;
      (t[61] !== n || t[62] !== r
        ? ((i = [...n, ...r]), (t[61] = n), (t[62] = r), (t[63] = i))
        : (i = t[63]),
        (Ke = i));
    }
    ((t[57] = a), (t[58] = Me), (t[59] = X), (t[60] = Ke));
  } else Ke = t[60];
  let Je = Ke,
    Ye = !$ && Je.length > 0,
    Ze = a.map(kt),
    Qe;
  bb2: {
    let e = Ae;
    if (f.trim()) {
      let t = Se === null ? e : e.filter((e) => X(e));
      Qe = ye(t, f, (e) => ({
        name: e.name,
        ...(e.shortName ? { shortName: e.shortName } : {}),
        ...(e.subProvider ? { subProvider: e.subProvider } : {}),
        driverKind: e.driverKind,
        providerDisplayName: e.instanceDisplayName,
        isFavorite: W.has(v(e.instanceId, e.slug)),
      }));
      break bb2;
    }
    (Se === null
      ? (e =
          L === `favorites`
            ? e.filter((e) => W.has(v(e.instanceId, e.slug)))
            : e.filter((e) => e.instanceId === L))
      : ((e = e.filter((e) => X(e))),
        (e =
          L === `favorites`
            ? e.filter((e) => W.has(v(e.instanceId, e.slug)))
            : e.filter((e) => e.instanceId === L))),
      (Qe = p(e, {
        favoriteModelKeys: W,
        groupFavorites: L !== `favorites`,
        instanceOrder: L === `favorites` ? Ze : [],
      })));
  }
  let $e = Qe,
    et;
  bb3: {
    if ($ || L === `favorites`) {
      et = null;
      break bb3;
    }
    let e = [],
      t = [];
    for (let n of $e) (n.isLegacy && !W.has(v(n.instanceId, n.slug)) ? t : e).push(n);
    if (t.length === 0) {
      et = null;
      break bb3;
    }
    et = { key: Re(L), currentModels: e, legacyModels: t, isExpanded: re.has(L) };
  }
  let tt = et,
    nt;
  bb4: {
    if (!tt) {
      nt = $e;
      break bb4;
    }
    nt = [...tt.currentModels, ...(tt.isExpanded ? tt.legacyModels : [])];
  }
  let rt = nt,
    it = L === `favorites` ? void 0 : Te.get(L),
    at =
      !$ && we
        ? a.filter(
            (e) =>
              X(e) &&
              ft(e, i.get(e.instanceId) ?? []) &&
              (it ? e.instanceId === it.instanceId : $e.length === 0),
          )
        : [],
    ot = a.flatMap((e) => {
      let t = ($ ? X(e) : e.instanceId === it?.instanceId) ? Pe(e.snapshot, f) : null;
      return t ? [{ instanceId: e.instanceId, notice: t }] : [];
    }),
    st;
  t[64] === o
    ? (st = t[65])
    : ((st = (e) => !o?.(e.instanceId, e.slug)), (t[64] = o), (t[65] = st));
  let ct = rt.filter(st).slice(0, m.length).map(At),
    lt = [...Ae.map(jt), ...new Set(Ae.filter(Mt).map(Nt))],
    mt = rt.map(Pt),
    ht = tt ? [...mt, tt.key] : mt,
    yt = new Map(rt.map(Ft)),
    Ct = bt(ct, G, e.terminalOpen),
    Tt;
  t[66] === a
    ? (Tt = t[67])
    : ((Tt = new Set(a.filter((e) => ee(e, a)).map(It))), (t[66] = a), (t[67] = Tt));
  let Bt = Tt,
    Vt = {
      badgedInstanceIds: Bt,
      favoritesSet: W,
      modelJumpLabelByKey: Ct,
      activeModelKey: E,
      selectedModelKeySet: O,
    },
    Ht = (e) => {
      if (e.defaultPrevented || e.repeat || e.isComposing || e.keyCode === 229 || K()) return;
      let t = de(e, G, { platform: navigator.platform, context: xe });
      if (t === `modelPicker.previousProvider` || t === `modelPicker.nextProvider`) {
        (e.preventDefault(), e.stopPropagation());
        let n = pt({
          entries: Je,
          selectedInstanceId: L,
          direction: t === `modelPicker.nextProvider` ? 1 : -1,
          disabledInstanceIds: Ge,
          selectableUnavailableInstanceIds: Oe,
        });
        (h(``),
          me(n),
          ge(n === `favorites` ? `Favorites` : (Te.get(n)?.displayName ?? n), `model-picker`));
        return;
      }
      let n = le(t ?? ``);
      if (n === null) return;
      (e.preventDefault(), e.stopPropagation());
      let r = ct[n];
      if (!r) return;
      let i = Le(r);
      if (!i) return;
      let a = ve(i.slug, i.instanceId);
      if (a === null) return;
      let o = Ae.find((e) => e.slug === a && e.instanceId === i.instanceId)?.name;
      ge(`Model: ${o ?? a}`, `model-picker`);
    },
    Ut;
  t[68] === Ht
    ? (Ut = t[69])
    : ((Ut = (0, Q.jsx)(wt, { onKeyDown: Ht })), (t[68] = Ht), (t[69] = Ut));
  let Wt = e.docked ? `max-sm:h-56 max-sm:w-full max-sm:max-w-none` : `max-h-86.5`,
    Gt;
  t[70] === Wt
    ? (Gt = t[71])
    : ((Gt = F(`relative flex w-screen max-w-90 flex-row overflow-hidden`, Wt)),
      (t[70] = Wt),
      (t[71] = Gt));
  let Kt;
  t[72] !== $ || t[73] !== e.docked || t[74] !== ce || t[75] !== Ue
    ? ((Kt = e.docked
        ? void 0
        : $
          ? { height: ce }
          : {
              minHeight: `min(calc(var(--spacing) * ${Ue + vt} + 1px), calc(var(--spacing) * 86.5))`,
            }),
      (t[72] = $),
      (t[73] = e.docked),
      (t[74] = ce),
      (t[75] = Ue),
      (t[76] = Kt))
    : (Kt = t[76]);
  let qt;
  t[77] !== J ||
  t[78] !== me ||
  t[79] !== Ge ||
  t[80] !== Oe ||
  t[81] !== L ||
  t[82] !== Ye ||
  t[83] !== Je
    ? ((qt =
        Ye &&
        (0, Q.jsx)(qe, {
          selectedInstanceId: L,
          onSelectInstance: me,
          onFocusSearch: J,
          instanceEntries: Je,
          showFavorites: !0,
          ...(Oe ? { selectableUnavailableInstanceIds: Oe } : {}),
          ...(Ge ? { disabledInstanceIds: Ge, getDisabledInstanceTooltip: Lt } : {}),
        })),
      (t[77] = J),
      (t[78] = me),
      (t[79] = Ge),
      (t[80] = Oe),
      (t[81] = L),
      (t[82] = Ye),
      (t[83] = Je),
      (t[84] = qt))
    : (qt = t[84]);
  let Jt;
  t[85] !== E || t[86] !== c || t[87] !== O
    ? ((Jt = c ? [...O] : E), (t[85] = E), (t[86] = c), (t[87] = O), (t[88] = Jt))
    : (Jt = t[88]);
  let Yt;
  t[89] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Yt = (e, t) => {
        ((b.current = typeof e == `string` ? e : null),
          t.reason === `keyboard` &&
            t.index >= 0 &&
            g.current?.scrollIndexIntoView?.({ index: t.index, animated: !1 }));
      }),
      (t[89] = Yt))
    : (Yt = t[89]);
  let Xt;
  t[90] !== ve || t[91] !== O || t[92] !== Y
    ? ((Xt = (e, t) => {
        let n = Array.isArray(e)
          ? (e.find((e) => !O.has(e)) ?? [...O].find((t) => !e.includes(t)))
          : e;
        if (typeof n != `string`) return;
        let r = ze(n);
        if (r) {
          Y(r);
          return;
        }
        let i = Le(n);
        i && ve(i.slug, i.instanceId, `shiftKey` in t.event && t.event.shiftKey === !0);
      }),
      (t[90] = ve),
      (t[91] = O),
      (t[92] = Y),
      (t[93] = Xt))
    : (Xt = t[93]);
  let Zt = Ye && `border-l border-border/70`,
    Qt;
  t[94] === Zt
    ? (Qt = t[95])
    : ((Qt = F(`flex min-h-0 flex-1 flex-col overflow-hidden bg-muted/40`, Zt)),
      (t[94] = Zt),
      (t[95] = Qt));
  let $t;
  t[96] !== $ || t[97] !== ue
    ? (($t = (e) => {
        ($ || ue(_.current?.offsetHeight ?? 0), h(e.target.value));
      }),
      (t[96] = $),
      (t[97] = ue),
      (t[98] = $t))
    : ($t = t[98]);
  let en;
  t[99] !== E ||
  t[100] !== ve ||
  t[101] !== l ||
  t[102] !== e ||
  t[103] !== f ||
  t[104] !== Ye ||
  t[105] !== Y
    ? ((en = (t) => {
        if (t.nativeEvent.isComposing || t.keyCode === 229)
          (t.preventBaseUIHandler?.(), t.stopPropagation());
        else {
          if (
            Ye &&
            !t.altKey &&
            !t.ctrlKey &&
            !t.metaKey &&
            ((t.key === `ArrowLeft` && !t.shiftKey && f.length === 0) ||
              (t.key === `Tab` && t.shiftKey))
          ) {
            let e = t.currentTarget
                .closest(`[data-model-picker-content]`)
                ?.querySelector(`[data-model-picker-sidebar]`),
              n =
                e?.querySelector(`button[aria-pressed="true"]:not(:disabled)`) ??
                e?.querySelector(`button:not(:disabled)`);
            if (n) {
              (t.preventDefault(), t.stopPropagation(), n.focus());
              return;
            }
          }
          if (t.key === `Escape`) (t.preventDefault(), t.stopPropagation(), l?.());
          else if (
            e.onFocusEffort &&
            t.key === `ArrowRight` &&
            !t.altKey &&
            !t.ctrlKey &&
            !t.metaKey &&
            !t.shiftKey &&
            t.currentTarget.selectionStart === f.length
          ) {
            (t.preventDefault(), t.stopPropagation());
            let n = b.current ? Le(b.current) : null;
            (n === null || b.current === E || ve(n.slug, n.instanceId) === null) &&
              e.onFocusEffort();
          } else if (t.key === `Enter` && b.current) {
            (t.preventBaseUIHandler?.(), t.preventDefault(), t.stopPropagation());
            let e = ze(b.current);
            if (e) {
              Y(e);
              return;
            }
            let n = Le(b.current);
            n && ve(n.slug, n.instanceId, t.shiftKey);
          } else t.stopPropagation();
        }
      }),
      (t[99] = E),
      (t[100] = ve),
      (t[101] = l),
      (t[102] = e),
      (t[103] = f),
      (t[104] = Ye),
      (t[105] = Y),
      (t[106] = en))
    : (en = t[106]);
  let tn;
  t[107] !== n || t[108] !== f || t[109] !== $t || t[110] !== en
    ? ((tn = (0, Q.jsx)(B, {
        ref: n,
        placeholder: `Search models...`,
        value: f,
        onChange: $t,
        onKeyDown: en,
        onMouseDown: Rt,
        onTouchStart: zt,
      })),
      (t[107] = n),
      (t[108] = f),
      (t[109] = $t),
      (t[110] = en),
      (t[111] = tn))
    : (tn = t[111]);
  let nn =
      L === `favorites` && !$
        ? `No favorites yet`
        : H
          ? `Searching project models...`
          : `No models found`,
    rn;
  return (
    t[112] !== d || t[113] !== l || t[114] !== at || t[115] !== nn || t[116] !== ot
      ? ((rn = (0, Q.jsx)(xt, {
          setupEntries: at,
          updateRequiredNotices: ot,
          emptyLabel: nn,
          onRequestClose: l,
          onOpenProviderSetup: d,
        })),
        (t[112] = d),
        (t[113] = l),
        (t[114] = at),
        (t[115] = nn),
        (t[116] = ot),
        (t[117] = rn))
      : (rn = t[117]),
    (0, Q.jsxs)(S, {
      delay: 0,
      children: [
        Ut,
        (0, Q.jsxs)(`div`, {
          ref: _,
          className: Gt,
          style: Kt,
          "data-model-picker-content": `true`,
          children: [
            qt,
            (0, Q.jsx)(U, {
              inline: !0,
              items: lt,
              filteredItems: ht,
              filter: null,
              autoHighlight: !0,
              open: !0,
              virtualized: !0,
              multiple: c !== void 0,
              value: Jt,
              onItemHighlighted: Yt,
              onValueChange: Xt,
              children: (0, Q.jsxs)(`div`, {
                className: Qt,
                children: [
                  tn,
                  (0, Q.jsx)(St, {
                    listRef: g,
                    itemKeys: ht,
                    extraData: Vt,
                    renderItem: (e) => {
                      let { item: t, index: n } = e;
                      if (tt?.key === t)
                        return (0, Q.jsx)(ne, {
                          hideIndicator: !0,
                          index: n,
                          value: t,
                          "aria-expanded": tt.isExpanded,
                          className: `group w-full cursor-pointer`,
                          children: (0, Q.jsx)(`span`, {
                            className: `text-sm leading-snug text-muted-foreground group-hover:text-foreground group-data-highlighted:text-foreground`,
                            children: tt.isExpanded ? `Show less` : `Show more`,
                          }),
                        });
                      let r = yt.get(t);
                      if (!r) return null;
                      let i = o?.(r.instanceId, r.slug) ?? null;
                      return (0, Q.jsx)(
                        Be,
                        {
                          index: n,
                          slug: r.slug,
                          name: r.name,
                          subProvider: r.subProvider,
                          instanceId: r.instanceId,
                          driverKind: r.driverKind,
                          providerDisplayName: r.instanceDisplayName,
                          providerAccentColor: r.instanceAccentColor,
                          acpRegistryAgentId: r.acpRegistryAgentId,
                          acpRegistryIconUrl: r.acpRegistryIconUrl,
                          isFavorite: W.has(v(r.instanceId, r.slug)),
                          isSelected: k === void 0 ? t === E : O.has(t),
                          favoriteStarOnHover: L === `favorites` && !$,
                          showInstanceBadge: Bt.has(r.instanceId),
                          showNewBadge: r.badge === `new`,
                          unavailable: r.isUnavailable === !0,
                          jumpLabel: Ct.get(t) ?? null,
                          disabledReason: i,
                          onToggleFavorite: fe,
                        },
                        t,
                      );
                    },
                  }),
                  rn,
                  e.listFooter,
                ],
              }),
            }),
          ],
        }),
      ],
    })
  );
});
function Et() {
  return Y();
}
function Dt(e) {
  return v(e.provider, e.model);
}
function Ot(e) {
  return [e.instanceId, e];
}
function kt(e) {
  return e.instanceId;
}
function At(e) {
  return Ie(e.instanceId, e.slug);
}
function jt(e) {
  return Ie(e.instanceId, e.slug);
}
function Mt(e) {
  return e.isLegacy;
}
function Nt(e) {
  return Re(e.instanceId);
}
function Pt(e) {
  return Ie(e.instanceId, e.slug);
}
function Ft(e) {
  return [Ie(e.instanceId, e.slug), e];
}
function It(e) {
  return e.instanceId;
}
function Lt(e) {
  return `${e.displayName} is unavailable in this thread. Start a new thread to switch providers.`;
}
function Rt(e) {
  return e.stopPropagation();
}
function zt(e) {
  return e.stopPropagation();
}
function Bt(e, t) {
  if (
    !(!e || (e.enabled && e.isAvailable) || !t) &&
    e.driverKind !== `opencode` &&
    e.driverKind !== `antigravity`
  )
    return e.models.find((e) => e.slug === t) ?? { slug: t, name: t };
}
var Vt = `Fast and Ultrafast are unavailable with this ChatGPT connection. Use an existing Codex CLI login for speed options your account supports.`;
function Ht(e) {
  let t = (0, je.c)(14),
    { provider: n } = e,
    r = (0, Z.useId)();
  if (!Se(n)) return null;
  let i;
  t[0] === r
    ? (i = t[1])
    : ((i = (0, Q.jsx)(`span`, {
        "aria-describedby": r,
        tabIndex: 0,
        className: `flex items-center gap-2 rounded-sm text-xs text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring`,
      })),
      (t[0] = r),
      (t[1] = i));
  let a;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, Q.jsx)(_e, { className: `size-3.5`, "aria-hidden": `true` })), (t[2] = a))
    : (a = t[2]);
  let o;
  t[3] === i
    ? (o = t[4])
    : ((o = (0, Q.jsxs)(c, { render: i, children: [a, `Using ChatGPT plan`] })),
      (t[3] = i),
      (t[4] = o));
  let s;
  t[5] === r
    ? (s = t[6])
    : ((s = (0, Q.jsx)(`span`, { id: r, className: `sr-only`, children: Vt })),
      (t[5] = r),
      (t[6] = s));
  let l;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Q.jsx)(y, { side: `top`, children: Vt })), (t[7] = l))
    : (l = t[7]);
  let u;
  t[8] !== o || t[9] !== s
    ? ((u = (0, Q.jsxs)(x, { children: [o, s, l] })), (t[8] = o), (t[9] = s), (t[10] = u))
    : (u = t[10]);
  let d;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, Q.jsx)(Oe, { size: `xs` })), (t[11] = d))
    : (d = t[11]);
  let f;
  return (
    t[12] === u
      ? (f = t[13])
      : ((f = (0, Q.jsxs)(`div`, {
          className: `flex items-center justify-between gap-4 border-t px-3 py-2`,
          children: [u, d],
        })),
        (t[12] = u),
        (t[13] = f)),
    f
  );
}
function Ut(e) {
  if (!e) return;
  let { documentElement: t, body: n } = document,
    r = t.style.overscrollBehavior,
    i = n.style.overflow,
    a = n.style.paddingRight,
    o = window.innerWidth - t.clientWidth;
  ((t.style.overscrollBehavior = `contain`),
    (n.style.overflow = `hidden`),
    o > 0 && (n.style.paddingRight = `${o}px`));
  let s = (e) =>
      e instanceof Element &&
      e.closest(
        `[data-model-picker-content], [data-model-picker-effort], [data-model-picker-option-menu]`,
      ),
    c = (e) => {
      s(e.target) || e.preventDefault();
    },
    l = (e) => {
      s(e.target) || e.preventDefault();
    };
  return (
    document.addEventListener(`wheel`, c, { capture: !0, passive: !1 }),
    document.addEventListener(`touchmove`, l, { capture: !0, passive: !1 }),
    () => {
      (document.removeEventListener(`wheel`, c, { capture: !0 }),
        document.removeEventListener(`touchmove`, l, { capture: !0 }),
        (t.style.overscrollBehavior = r),
        (n.style.overflow = i),
        (n.style.paddingRight = a));
    }
  );
}
var Wt = (0, Z.createContext)({ modelLabel: `` }),
  Gt = (0, Z.memo)(function (e) {
    let t = (0, je.c)(162),
      n = be(),
      [r, i] = (0, Z.useState)(!1),
      a = e.open ?? r,
      o = (0, Z.useContext)(g),
      s;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = { reportFailure: !1 }), (t[0] = s))
      : (s = t[0]);
    let u = re(L.refreshProviders, s),
      d;
    t[1] !== e.environmentId || t[2] !== u || t[3] !== o
      ? ((d = () => {
          let t = e.environmentId;
          t !== null &&
            o.get(L.configValueAtom(t))?.environment.capabilities.modelCatalogRefresh === !0 &&
            u({ environmentId: t, input: { modelCatalogOnly: !0 } });
        }),
        (t[1] = e.environmentId),
        (t[2] = u),
        (t[3] = o),
        (t[4] = d))
      : (d = t[4]);
    let f = (0, Z.useEffectEvent)(d),
      p;
    t[5] !== a || t[6] !== f
      ? ((p = () => {
          a && f();
        }),
        (t[5] = a),
        (t[6] = f),
        (t[7] = p))
      : (p = t[7]);
    let m;
    (t[8] === a ? (m = t[9]) : ((m = [a]), (t[8] = a), (t[9] = m)), (0, Z.useEffect)(p, m));
    let h = (0, Z.useRef)(null),
      _ = (0, Z.useRef)(null),
      v = (0, Z.useRef)(null),
      b;
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((b = { pointer: `coarse` }), (t[10] = b))
      : (b = t[10]);
    let S = se(b),
      C = e.size ?? `sm`,
      w = e.effortColumn !== void 0,
      T,
      D,
      O,
      k,
      A,
      j;
    if (
      t[11] !== e.activeInstanceId ||
      t[12] !== e.instanceEntries ||
      t[13] !== e.model ||
      t[14] !== e.modelOptionsByInstance
    ) {
      ((T = e.instanceEntries.find((t) => t.instanceId === e.activeInstanceId) ?? null),
        (D = e.activeInstanceId));
      let n = e.modelOptionsByInstance.get(D) ?? [];
      ((O =
        ut({ driverKind: T?.driverKind, model: e.model, options: n }) ??
        Bt(T, e.model) ??
        (T?.driverKind === `opencode` || T?.driverKind === `antigravity` ? void 0 : n[0])),
        (j = O
          ? Te(O, T?.driverKind)
          : e.model === `antigravity-default`
            ? `Choose model`
            : e.model || `Choose model`),
        (A = O ? `${Ce(O)}${O.isUnavailable ? ` (Unavailable)` : ``}` : j),
        (k = T !== null && ee(T, e.instanceEntries)),
        (t[11] = e.activeInstanceId),
        (t[12] = e.instanceEntries),
        (t[13] = e.model),
        (t[14] = e.modelOptionsByInstance),
        (t[15] = T),
        (t[16] = D),
        (t[17] = O),
        (t[18] = k),
        (t[19] = A),
        (t[20] = j));
    } else ((T = t[15]), (D = t[16]), (O = t[17]), (k = t[18]), (A = t[19]), (j = t[20]));
    let M = k,
      N;
    t[21] === e
      ? (N = t[22])
      : ((N = (t) => {
          (e.onOpenChange?.(t), e.open === void 0 && i(t));
        }),
        (t[21] = e),
        (t[22] = N));
    let P = N,
      I;
    t[23] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((I = (e) => {
          let t = v.current?.querySelector(`[data-model-picker-effort]`),
            n =
              t?.querySelector(`[data-effort-level][aria-checked="true"]:not(:disabled)`) ??
              t?.querySelector(`[data-effort-level]:not(:disabled)`) ??
              (e === `any` ? t?.querySelector(`[data-effort-row]:not(:disabled)`) : null);
          return (
            n?.focus({ preventScroll: !0 }), n?.scrollIntoView({ block: `nearest` }), n != null
          );
        }),
        (t[23] = I))
      : (I = t[23]);
    let B = I,
      ne;
    t[24] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((ne = (e) => {
          e === `effort`
            ? B(`any`)
            : v.current?.querySelector(`[data-composer-permissions-trigger]`)?.click();
        }),
        (t[24] = ne))
      : (ne = t[24]);
    let V = ne,
      H;
    t[25] !== w || t[26] !== e || t[27] !== P
      ? ((H = (t, n) => {
          e.disabled ||
            (e.onInstanceModelChange(t, n),
            w ? window.requestAnimationFrame(() => B(`levels`)) : P(!1));
        }),
        (t[25] = w),
        (t[26] = e),
        (t[27] = P),
        (t[28] = H))
      : (H = t[28]);
    let U = H,
      W;
    t[29] === e.keybindings
      ? (W = t[30])
      : ((W = e.keybindings ? ce(e.keybindings, `modelPicker.toggle`) : null),
        (t[29] = e.keybindings),
        (t[30] = W));
    let ie = W,
      ae,
      oe,
      G,
      K,
      le,
      ue,
      de,
      fe,
      q,
      J,
      pe,
      me,
      he;
    if (
      t[31] !== T ||
      t[32] !== D ||
      t[33] !== w ||
      t[34] !== U ||
      t[35] !== a ||
      t[36] !== e ||
      t[37] !== P ||
      t[38] !== ie ||
      t[39] !== M ||
      t[40] !== C ||
      t[41] !== A ||
      t[42] !== j
    ) {
      K = e.selectedModels?.map((t) => {
        let n = e.instanceEntries.find((e) => e.instanceId === t.instanceId),
          r = ut({
            driverKind: n?.driverKind,
            model: t.model,
            options: e.modelOptionsByInstance.get(t.instanceId) ?? [],
          }),
          i = r?.isUnavailable ? ` (Unavailable)` : ``;
        return {
          ...t,
          entry: n,
          label: r ? `${Te(r, n?.driverKind)}${i}` : t.model,
          fullLabel: r ? `${Ce(r)}${i}` : t.model,
        };
      });
      let n = K
          ? K.length === 0
            ? `Choose models`
            : `${K.slice(0, 2).map(Kt).join(`, `)}${K.length > 2 ? `, ${K.length - 2} more` : ``}`
          : void 0,
        r = K ? K.map(qt).join(`, `) || `Choose models` : void 0;
      ((he = [e.triggerLabel ?? r ?? A, e.triggerDetail, ie].filter(Boolean).join(` · `)),
        (pe = e.triggerLabel ?? n ?? j));
      let i = e.isComposerOwned && `max-w-56`,
        o;
      t[56] === i
        ? (o = t[57])
        : ((o = F(`min-w-0 flex-1 overflow-hidden truncate`, i)), (t[56] = i), (t[57] = o));
      let s;
      (t[58] === o
        ? (s = t[59])
        : ((s = { className: o, "data-chat-provider-model-picker-label": `true` }),
          (t[58] = o),
          (t[59] = s)),
        (me = s));
      let c = e.workspaceCwd ?? null,
        u;
      t[60] === e.selectedModels
        ? (u = t[61])
        : ((u = e.selectedModels === void 0 ? {} : { selectedModels: e.selectedModels }),
          (t[60] = e.selectedModels),
          (t[61] = u));
      let d;
      t[62] === e
        ? (d = t[63])
        : ((d = e.onToggleModel
            ? {
                onToggleModel: (t, n) => {
                  e.disabled || e.onToggleModel?.(t, n);
                },
              }
            : {}),
          (t[62] = e),
          (t[63] = d));
      let f = e.lockedContinuationGroupKey ?? null,
        p;
      t[64] === e.keybindings
        ? (p = t[65])
        : ((p = e.keybindings ? { keybindings: e.keybindings } : {}),
          (t[64] = e.keybindings),
          (t[65] = p));
      let m = e.terminalOpen ?? !1,
        g;
      t[66] === P ? (g = t[67]) : ((g = () => P(!1)), (t[66] = P), (t[67] = g));
      let v;
      t[68] === e.onOpenProviderSetup
        ? (v = t[69])
        : ((v = e.onOpenProviderSetup ? { onOpenProviderSetup: e.onOpenProviderSetup } : {}),
          (t[68] = e.onOpenProviderSetup),
          (t[69] = v));
      let y;
      t[70] === e
        ? (y = t[71])
        : ((y = (t, n) =>
            e.disabled ? `Model picker is disabled` : (e.getModelDisabledReason?.(t, n) ?? null)),
          (t[70] = e),
          (t[71] = y));
      let b;
      t[72] !== T?.snapshot || t[73] !== w || t[74] !== e.selectedModels
        ? ((b = w
            ? {
                docked: w,
                onFocusEffort: () => void B(`any`),
                ...(e.selectedModels === void 0
                  ? { listFooter: (0, Q.jsx)(Ht, { provider: T?.snapshot ?? null }) }
                  : {}),
              }
            : {}),
          (t[72] = T?.snapshot),
          (t[73] = w),
          (t[74] = e.selectedModels),
          (t[75] = b))
        : (b = t[75]);
      let x;
      (t[76] !== D ||
      t[77] !== U ||
      t[78] !== e.environmentId ||
      t[79] !== e.instanceEntries ||
      t[80] !== e.lockedProvider ||
      t[81] !== e.model ||
      t[82] !== e.modelOptionsByInstance ||
      t[83] !== c ||
      t[84] !== u ||
      t[85] !== d ||
      t[86] !== f ||
      t[87] !== p ||
      t[88] !== m ||
      t[89] !== g ||
      t[90] !== v ||
      t[91] !== y ||
      t[92] !== b
        ? ((x = (0, Q.jsx)(Tt, {
            searchInputRef: h,
            environmentId: e.environmentId,
            workspaceCwd: c,
            activeInstanceId: D,
            model: e.model,
            ...u,
            ...d,
            lockedProvider: e.lockedProvider,
            lockedContinuationGroupKey: f,
            instanceEntries: e.instanceEntries,
            ...p,
            modelOptionsByInstance: e.modelOptionsByInstance,
            terminalOpen: m,
            onRequestClose: g,
            ...v,
            getModelDisabledReason: y,
            onInstanceModelChange: U,
            ...b,
          })),
          (t[76] = D),
          (t[77] = U),
          (t[78] = e.environmentId),
          (t[79] = e.instanceEntries),
          (t[80] = e.lockedProvider),
          (t[81] = e.model),
          (t[82] = e.modelOptionsByInstance),
          (t[83] = c),
          (t[84] = u),
          (t[85] = d),
          (t[86] = f),
          (t[87] = p),
          (t[88] = m),
          (t[89] = g),
          (t[90] = v),
          (t[91] = y),
          (t[92] = b),
          (t[93] = x))
        : (x = t[93]),
        (G = x),
        (oe = te),
        (fe = a),
        t[94] !== e.disabled || t[95] !== P
          ? ((q = (t) => {
              e.disabled ? P(!1) : P(t);
            }),
            (t[94] = e.disabled),
            (t[95] = P),
            (t[96] = q))
          : (q = t[96]),
        t[97] === w
          ? (J = t[98])
          : ((J = (e) => {
              let t = ve(_.current);
              e && w && t && V(t);
            }),
            (t[97] = w),
            (t[98] = J)),
        (ae = z));
      let S = [e.triggerAriaLabel ?? e.triggerLabel ?? r ?? A, e.triggerDetail]
          .filter(Boolean)
          .join(`, `),
        E = e.triggerShortcuts,
        O;
      t[99] !== w || t[100] !== a
        ? ((O = (e) => {
            if (!a || !w) return;
            let t = ve(_.current);
            t && (e.preventBaseUIHandler?.(), V(t));
          }),
          (t[99] = w),
          (t[100] = a),
          (t[101] = O))
        : (O = t[101]);
      let ee = e.compact ? `max-w-42 shrink-0` : !e.isComposerOwned && `max-w-48 sm:max-w-56`,
        k;
      (t[102] !== e.triggerClassName || t[103] !== ee
        ? ((k = F(`min-w-0 shrink justify-between whitespace-nowrap`, ee, e.triggerClassName)),
          (t[102] = e.triggerClassName),
          (t[103] = ee),
          (t[104] = k))
        : (k = t[104]),
        t[105] !== e.disabled ||
        t[106] !== e.triggerShortcuts ||
        t[107] !== C ||
        t[108] !== S ||
        t[109] !== O ||
        t[110] !== k
          ? ((de = (0, Q.jsx)(l, {
              ref: _,
              "aria-label": S,
              size: C,
              "data-chat-provider-model-picker": `true`,
              "data-composer-shortcut": E,
              onClick: O,
              className: k,
              disabled: e.disabled,
            })),
            (t[105] = e.disabled),
            (t[106] = e.triggerShortcuts),
            (t[107] = C),
            (t[108] = S),
            (t[109] = O),
            (t[110] = k),
            (t[111] = de))
          : (de = t[111]));
      let N = C === `xs` ? `gap-1` : `gap-1.5`;
      (t[112] === N
        ? (le = t[113])
        : ((le = F(`flex min-w-0 flex-1 items-center`, N)), (t[112] = N), (t[113] = le)),
        (ue =
          K && e.triggerLabel === void 0
            ? (0, Q.jsxs)(`span`, {
                "data-chat-provider-model-picker-icon": !0,
                className: `flex shrink-0 items-center -space-x-1`,
                "aria-hidden": `true`,
                children: [
                  K.slice(0, 3).map(Jt),
                  K.length > 3
                    ? (0, Q.jsxs)(`span`, {
                        className: `relative z-30 flex size-4 items-center justify-center rounded-full bg-(--chat-composer-glass-surface,var(--background)) text-3xs ring-2 ring-(--chat-composer-glass-surface,var(--background))`,
                        children: [`+`, K.length - 3],
                      })
                    : null,
                ],
              })
            : T && e.triggerLabel === void 0
              ? (0, Q.jsx)(`span`, {
                  "data-chat-provider-model-picker-icon": !0,
                  className: `contents`,
                  children: (0, Q.jsx)(De, {
                    driverKind: T.driverKind,
                    displayName: T.displayName,
                    accentColor: T.accentColor,
                    acpRegistryAgentId: T.acpRegistryAgentId,
                    acpRegistryIconUrl: T.acpRegistryIconUrl,
                    showBadge: M,
                    className: `size-4`,
                    iconClassName: F(`size-4`, e.activeProviderIconClassName),
                    indicatorBackground: e.instanceIndicatorBackground ?? `var(--contrast-input)`,
                    badgeClassName: F(
                      `right-[-0.125rem] bottom-[-0.125rem] h-3 min-w-3 px-0.5 text-5xs`,
                      C === `xs` && `shadow-none`,
                    ),
                  }),
                })
              : null),
        (t[31] = T),
        (t[32] = D),
        (t[33] = w),
        (t[34] = U),
        (t[35] = a),
        (t[36] = e),
        (t[37] = P),
        (t[38] = ie),
        (t[39] = M),
        (t[40] = C),
        (t[41] = A),
        (t[42] = j),
        (t[43] = ae),
        (t[44] = oe),
        (t[45] = G),
        (t[46] = K),
        (t[47] = le),
        (t[48] = ue),
        (t[49] = de),
        (t[50] = fe),
        (t[51] = q),
        (t[52] = J),
        (t[53] = pe),
        (t[54] = me),
        (t[55] = he));
    } else
      ((ae = t[43]),
        (oe = t[44]),
        (G = t[45]),
        (K = t[46]),
        (le = t[47]),
        (ue = t[48]),
        (de = t[49]),
        (fe = t[50]),
        (q = t[51]),
        (J = t[52]),
        (pe = t[53]),
        (me = t[54]),
        (he = t[55]));
    let ge;
    t[114] !== e.isComposerOwned || t[115] !== pe || t[116] !== me || t[117] !== he
      ? ((ge = e.isComposerOwned
          ? (0, Q.jsx)(`span`, { ...me, children: pe })
          : (0, Q.jsxs)(x, {
              children: [
                (0, Q.jsx)(c, { render: (0, Q.jsx)(`span`, { ...me }), children: pe }),
                (0, Q.jsx)(y, { side: `top`, children: he }),
              ],
            })),
        (t[114] = e.isComposerOwned),
        (t[115] = pe),
        (t[116] = me),
        (t[117] = he),
        (t[118] = ge))
      : (ge = t[118]);
    let Y;
    t[119] !== e.triggerLabel || t[120] !== K || t[121] !== O?.isUnavailable
      ? ((Y =
          O?.isUnavailable && !K && e.triggerLabel === void 0
            ? (0, Q.jsx)(E, { variant: `outline`, size: `sm`, children: `Unavailable` })
            : null),
        (t[119] = e.triggerLabel),
        (t[120] = K),
        (t[121] = O?.isUnavailable),
        (t[122] = Y))
      : (Y = t[122]);
    let _e;
    t[123] !== e.triggerSuffix || t[124] !== le || t[125] !== ue || t[126] !== ge || t[127] !== Y
      ? ((_e = (0, Q.jsxs)(`span`, { className: le, children: [ue, ge, e.triggerSuffix, Y] })),
        (t[123] = e.triggerSuffix),
        (t[124] = le),
        (t[125] = ue),
        (t[126] = ge),
        (t[127] = Y),
        (t[128] = _e))
      : (_e = t[128]);
    let ye;
    t[129] !== ae || t[130] !== de || t[131] !== _e
      ? ((ye = (0, Q.jsx)(ae, { render: de, children: _e })),
        (t[129] = ae),
        (t[130] = de),
        (t[131] = _e),
        (t[132] = ye))
      : (ye = t[132]);
    let xe;
    t[133] !== n || t[134] !== e.isComposerOwned
      ? ((xe = e.isComposerOwned ? n : {}),
        (t[133] = n),
        (t[134] = e.isComposerOwned),
        (t[135] = xe))
      : (xe = t[135]);
    let Se;
    t[136] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((Se = (e) => {
          v.current = e;
          let t = Ut(e);
          return () => {
            ((v.current = null), t?.());
          };
        }),
        (t[136] = Se))
      : (Se = t[136]);
    let we = S ? v : h,
      Ee = e.popupAlign ?? `start`,
      X;
    t[137] === w
      ? (X = t[138])
      : ((X = w ? { side: `top`, collisionAvoidance: { side: `shift`, align: `shift` } } : {}),
        (t[137] = w),
        (t[138] = X));
    let Oe;
    t[139] !== G || t[140] !== e.effortColumn || t[141] !== e.footer || t[142] !== j
      ? ((Oe = e.effortColumn
          ? (0, Q.jsx)(Wt, {
              value: { modelLabel: j },
              children: (0, Q.jsxs)(`div`, {
                className: `flex max-h-(--available-height) flex-col`,
                children: [
                  (0, Q.jsxs)(`div`, {
                    className: `flex h-86.5 min-h-0 max-sm:h-auto max-sm:flex-col`,
                    children: [
                      G,
                      (0, Q.jsx)(`div`, {
                        "data-model-picker-effort": !0,
                        className: `flex min-h-0 w-48 flex-col sm:shrink-0 border-l border-border/70 bg-muted/40 max-sm:h-64 max-sm:w-full max-sm:border-t max-sm:border-l-0`,
                        onKeyDown: (e) => {
                          e.key !== `ArrowLeft` ||
                            e.altKey ||
                            e.ctrlKey ||
                            e.metaKey ||
                            (e.preventDefault(), e.stopPropagation(), h.current?.focus());
                        },
                        children: e.effortColumn,
                      }),
                    ],
                  }),
                  e.footer,
                ],
              }),
            })
          : G),
        (t[139] = G),
        (t[140] = e.effortColumn),
        (t[141] = e.footer),
        (t[142] = j),
        (t[143] = Oe))
      : (Oe = t[143]);
    let ke;
    t[144] !== T?.snapshot || t[145] !== w || t[146] !== e.selectedModels
      ? ((ke =
          e.selectedModels === void 0 && !w
            ? (0, Q.jsx)(Ht, { provider: T?.snapshot ?? null })
            : null),
        (t[144] = T?.snapshot),
        (t[145] = w),
        (t[146] = e.selectedModels),
        (t[147] = ke))
      : (ke = t[147]);
    let Ae;
    t[148] !== xe ||
    t[149] !== we ||
    t[150] !== Ee ||
    t[151] !== X ||
    t[152] !== Oe ||
    t[153] !== ke
      ? ((Ae = (0, Q.jsxs)(R, {
          ...xe,
          ref: Se,
          initialFocus: we,
          align: Ee,
          ...X,
          className: `before:hidden`,
          padding: `none`,
          touchBackdrop: !0,
          children: [Oe, ke],
        })),
        (t[148] = xe),
        (t[149] = we),
        (t[150] = Ee),
        (t[151] = X),
        (t[152] = Oe),
        (t[153] = ke),
        (t[154] = Ae))
      : (Ae = t[154]);
    let Me;
    return (
      t[155] !== oe ||
      t[156] !== fe ||
      t[157] !== q ||
      t[158] !== J ||
      t[159] !== ye ||
      t[160] !== Ae
        ? ((Me = (0, Q.jsxs)(oe, {
            open: fe,
            onOpenChange: q,
            onOpenChangeComplete: J,
            children: [ye, Ae],
          })),
          (t[155] = oe),
          (t[156] = fe),
          (t[157] = q),
          (t[158] = J),
          (t[159] = ye),
          (t[160] = Ae),
          (t[161] = Me))
        : (Me = t[161]),
      Me
    );
  });
function Kt(e) {
  return e.label;
}
function qt(e) {
  return e.fullLabel;
}
function Jt(e) {
  return e.entry
    ? (0, Q.jsx)(
        De,
        {
          driverKind: e.entry.driverKind,
          displayName: e.entry.displayName,
          accentColor: e.entry.accentColor,
          acpRegistryAgentId: e.entry.acpRegistryAgentId,
          acpRegistryIconUrl: e.entry.acpRegistryIconUrl,
          className: `size-4 rounded-full bg-(--chat-composer-glass-surface,var(--background)) ring-2 ring-(--chat-composer-glass-surface,var(--background))`,
          iconClassName: `size-4`,
        },
        `${e.instanceId}:${e.model}`,
      )
    : null;
}
export { rt as a, $e as c, lt as i, ot as l, Gt as n, et as o, ut as r, st as s, Wt as t, Xe as u };
