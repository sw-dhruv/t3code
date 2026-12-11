import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { o as i } from "./wifi-off-DRDGFeHW.js";
import { _ as a } from "./volume-off-DosN7IOc.js";
import { n as o, r as s, t as c } from "./power-DSLXc0o_.js";
import { t as l } from "./camera-LPBDjxKN.js";
import { n as u } from "./chevron-up-BAGflp-L.js";
import { t as d } from "./chevron-left-Ev3ST9mD.js";
import { t as f } from "./circle-alert-Cpl6PhKx.js";
import { t as p } from "./ellipsis-4D4VP9Z-.js";
import { t as m } from "./type-Bi8SnLGp.js";
import { t as h } from "./keyboard-u7M6w8_F.js";
import { t as g } from "./maximize-CdEBn76r.js";
import { n as _, t as v } from "./sun-CAqEOwOH.js";
import { t as y } from "./play-Bnl2Pyal.js";
import { i as b } from "./trending-up-DoMzRUt_.js";
import { t as x } from "./smartphone-CKFDx9pK.js";
import { t as S } from "./square-BOIY9ipo.js";
import { t as C } from "./x-CyvehhUj.js";
import {
  $r as w,
  Bu as T,
  Di as E,
  Ei as D,
  Iu as O,
  LC as k,
  Ru as A,
  Ui as j,
  Xr as M,
  Yr as N,
  _i as P,
  gi as F,
  hC as I,
  ki as L,
  li as R,
  pi as z,
  t as ee,
  vi as B,
  xi as te,
  yC as V,
  yi as ne,
} from "./utils-1Y4QGQo8.js";
import { i as re, o as H, t as U } from "./popover-4uUk3PUf.js";
import { a as W, c as ie, o as ae, s as G, t as K } from "./select-DGxPfvFj.js";
import { t as oe } from "./query-DMRAeGKJ.js";
import { t as q } from "./use-atom-command-BASHMMfv.js";
import { d as se, u as ce } from "./rightPanelStore-BaKlQ8Wn.js";
import { U as J } from "./PanelLayoutControls-Bp3G-RVN.js";
import { n as Y } from "./dialog-UTxTeI0_.js";
import { i as X } from "./wizard-BmHHpnWy.js";
import { i as le } from "./terminalFocus-Cm9Z8TIq.js";
import { n as ue, r as de, t as fe } from "./collapsible-DMhcHQTH.js";
import { t as pe } from "./hubAccess-CsZ8CNmg.js";
import { a as me, i as he, o as ge, r as _e, s as ve } from "./DeviceSetup-CbDWX9VQ.js";
import { a as ye } from "./previewMiniPlayerStore-pOVJ_6F_.js";
import { t as be } from "./discovery-list-JybmEV9E.js";
import {
  Ma as xe,
  da as Se,
  fa as Ce,
  ga as we,
  ha as Te,
  ia as Ee,
  la as De,
  ma as Oe,
  na as ke,
  oa as Ae,
  ra as je,
  sa as Me,
} from "./workbench-B-DMPZT0.js";
import { _ as Ne, b as Pe, g as Fe, v as Ie, w as Le, y as Re } from "./_chat-B0Q21MH8.js";
var Z = e(t(), 1),
  Q = n(),
  ze = [137, 80, 78, 71, 13, 10, 26, 10],
  Be = (e) => {
    let t = e.findIndex((t, n) => ze.every((t, r) => e[n + r] === t));
    if (t < 0) return;
    let n = new DataView(e.buffer, e.byteOffset, e.byteLength);
    for (let r = t + ze.length; r + 12 <= e.length;) {
      let i = r + 12 + n.getUint32(r);
      if (i > e.length) return;
      if (String.fromCharCode(...e.subarray(r + 4, r + 8)) === `IEND`) return e.subarray(t, i);
      r = i;
    }
  },
  Ve = class extends V()(`DeviceScreenshotError`, { status: I }) {
    get message() {
      return `Screenshot capture failed (${this.status}). Try again.`;
    }
  };
async function He(e, t) {
  let n = e.platform === `ios` ? `serve-sim` : `serve-emu`,
    r = pe(
      `${e.access.httpBase}/vendor/${n}/api/screenshot?device=${encodeURIComponent(e.deviceId)}`,
      e.access,
    ),
    i = await fetch(r, {
      method: `POST`,
      credentials: e.access.credentials ? `include` : `omit`,
      signal: AbortSignal.any([t, AbortSignal.timeout(2e4)]),
    });
  if (!i.ok) throw new Ve({ status: i.status });
  let a = Be(new Uint8Array(await i.arrayBuffer()));
  if (!a) throw Error(`The device returned an incomplete screenshot. Try again.`);
  return new Blob([a], { type: `image/png` });
}
var $ = e(r(), 1);
function Ue(e) {
  let t = (0, Q.c)(73),
    { view: n, handle: r, controls: a } = e,
    u = a.detail?.settings,
    f = !r?.inputConnected,
    y = e.hostKind === `local` || e.hostKind === `ssh`,
    w = u?.appearance === `dark` ? `light` : `dark`,
    T;
  t[0] === r ? (T = t[1]) : ((T = () => r?.pressButton(`home`)), (t[0] = r), (t[1] = T));
  let E;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, $.jsx)(o, {})), (t[2] = E))
    : (E = t[2]);
  let O;
  t[3] !== f || t[4] !== T
    ? ((O = (0, $.jsx)(Ke, {
        tooltipSide: `left`,
        label: `Home`,
        disabled: f,
        onClick: T,
        children: E,
      })),
      (t[3] = f),
      (t[4] = T),
      (t[5] = O))
    : (O = t[5]);
  let k;
  t[6] !== a ||
  t[7] !== r ||
  t[8] !== f ||
  t[9] !== e.hostKind ||
  t[10] !== e.platform ||
  t[11] !== y ||
  t[12] !== n.keyboard?.attached
    ? ((k =
        e.platform === `android`
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(Ke, {
                  tooltipSide: `left`,
                  label: `Back`,
                  disabled: f,
                  onClick: () => r?.pressButton(`back`),
                  children: (0, $.jsx)(d, {}),
                }),
                (0, $.jsx)(Ke, {
                  tooltipSide: `left`,
                  label: `Recents`,
                  disabled: f,
                  onClick: () => r?.pressButton(`recents`),
                  children: (0, $.jsx)(S, {}),
                }),
                y
                  ? (0, $.jsxs)(R, {
                      children: [
                        (0, $.jsx)(D, {
                          render: (0, $.jsx)(j, {
                            size: `icon-sm`,
                            variant: `ghost`,
                            "aria-label": `Rotate device`,
                            disabled: a.disabled,
                          }),
                          children: (0, $.jsx)(xe, {}),
                        }),
                        (0, $.jsxs)(F, {
                          side: `left`,
                          children: [
                            (0, $.jsx)(z, {
                              onClick: () =>
                                void a.act({ type: `setOrientation`, value: `portrait` }),
                              children: `Portrait`,
                            }),
                            (0, $.jsx)(z, {
                              onClick: () =>
                                void a.act({ type: `setOrientation`, value: `landscape_left` }),
                              children: `Landscape`,
                            }),
                          ],
                        }),
                      ],
                    })
                  : null,
              ],
            })
          : e.hostKind === `simlock`
            ? null
            : (0, $.jsx)(Ke, {
                tooltipSide: `left`,
                label: `Rotate device`,
                disabled: f || !!n.keyboard?.attached,
                onClick: () => r?.rotate(),
                children: (0, $.jsx)(xe, {}),
              })),
      (t[6] = a),
      (t[7] = r),
      (t[8] = f),
      (t[9] = e.hostKind),
      (t[10] = e.platform),
      (t[11] = y),
      (t[12] = n.keyboard?.attached),
      (t[13] = k))
    : (k = t[13]);
  let A;
  t[14] !== a ||
  t[15] !== w ||
  t[16] !== e.onTools ||
  t[17] !== e.toolsOpen ||
  t[18] !== y ||
  t[19] !== u?.appearance ||
  t[20] !== u?.textSize
    ? ((A = y
        ? (0, $.jsxs)($.Fragment, {
            children: [
              (0, $.jsx)(Ge, {}),
              (0, $.jsx)(Ke, {
                tooltipSide: `left`,
                label: `Switch device to ${w} mode`,
                disabled: a.disabled || !u?.appearance,
                onClick: () => void a.act({ type: `setAppearance`, value: w }),
                children: u?.appearance === `dark` ? (0, $.jsx)(v, {}) : (0, $.jsx)(_, {}),
              }),
              (0, $.jsxs)(R, {
                children: [
                  (0, $.jsx)(D, {
                    render: (0, $.jsx)(j, {
                      size: `icon-sm`,
                      variant: `ghost`,
                      "aria-label": `Device text size`,
                      title: `Device text size`,
                      disabled: a.disabled || !u?.textSize,
                    }),
                    children: (0, $.jsx)(m, {}),
                  }),
                  (0, $.jsx)(F, {
                    side: `left`,
                    className: `min-w-40`,
                    children: (0, $.jsx)(P, {
                      value: u?.textSize ?? ``,
                      onValueChange: (e) => {
                        (e === `small` ||
                          e === "default" ||
                          e === `large` ||
                          e === `extra-large`) &&
                          a.act({ type: `setTextSize`, value: e });
                      },
                      children: [
                        [`small`, `Small`],
                        [`default`, `Default`],
                        [`large`, `Large`],
                        [`extra-large`, `Extra large`],
                      ].map(We),
                    }),
                  }),
                ],
              }),
              (0, $.jsx)(Ke, {
                tooltipSide: `left`,
                label: `Device tools`,
                pressed: e.toolsOpen,
                onClick: e.onTools,
                children: (0, $.jsx)(b, {}),
              }),
            ],
          })
        : null),
      (t[14] = a),
      (t[15] = w),
      (t[16] = e.onTools),
      (t[17] = e.toolsOpen),
      (t[18] = y),
      (t[19] = u?.appearance),
      (t[20] = u?.textSize),
      (t[21] = A))
    : (A = t[21]);
  let M;
  t[22] !== e.hostKind ||
  t[23] !== e.onScreenshot ||
  t[24] !== e.screenshotPending ||
  t[25] !== n.streaming
    ? ((M =
        e.hostKind === `simlock`
          ? null
          : (0, $.jsx)(Ke, {
              tooltipSide: `left`,
              label: e.screenshotPending ? `Capturing screenshot` : `Save screenshot`,
              disabled: !n.streaming || e.screenshotPending,
              onClick: e.onScreenshot,
              children: (0, $.jsx)(l, {}),
            })),
      (t[22] = e.hostKind),
      (t[23] = e.onScreenshot),
      (t[24] = e.screenshotPending),
      (t[25] = n.streaming),
      (t[26] = M))
    : (M = t[26]);
  let N;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, $.jsx)(D, {
        render: (0, $.jsx)(j, {
          size: `icon-sm`,
          variant: `ghost`,
          "aria-label": `More device actions`,
          title: `More device actions`,
        }),
        children: (0, $.jsx)(p, {}),
      })),
      (t[27] = N))
    : (N = t[27]);
  let I;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, $.jsx)(i, {})), (t[28] = I))
    : (I = t[28]);
  let L;
  t[29] === e.onFloat
    ? (L = t[30])
    : ((L = (0, $.jsxs)(z, { onClick: e.onFloat, children: [I, `Float device over chat`] })),
      (t[29] = e.onFloat),
      (t[30] = L));
  let ee;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ee = (0, $.jsx)(C, {})), (t[31] = ee))
    : (ee = t[31]);
  let B;
  t[32] === e.onClose
    ? (B = t[33])
    : ((B = (0, $.jsxs)(z, { onClick: e.onClose, children: [ee, `Close device panel`] })),
      (t[32] = e.onClose),
      (t[33] = B));
  let V;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, $.jsx)(te, {})), (t[34] = V))
    : (V = t[34]);
  let ne;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ne = (0, $.jsx)(c, {})), (t[35] = ne))
    : (ne = t[35]);
  let re = e.hostKind === `simlock` ? `Return device to the pool` : `Power off device`,
    H;
  t[36] !== e.onPowerOff || t[37] !== re
    ? ((H = (0, $.jsxs)(z, { variant: `destructive`, onClick: e.onPowerOff, children: [ne, re] })),
      (t[36] = e.onPowerOff),
      (t[37] = re),
      (t[38] = H))
    : (H = t[38]);
  let U;
  t[39] !== B || t[40] !== H || t[41] !== L
    ? ((U = (0, $.jsxs)(R, {
        children: [N, (0, $.jsxs)(F, { side: `left`, align: `end`, children: [L, B, V, H] })],
      })),
      (t[39] = B),
      (t[40] = H),
      (t[41] = L),
      (t[42] = U))
    : (U = t[42]);
  let W;
  t[43] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, $.jsx)(Ge, {})), (t[43] = W))
    : (W = t[43]);
  let ie = !n.streaming || !!n.phoneUnavailableReason,
    ae = n.phoneUnavailableReason ?? void 0,
    G;
  t[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, $.jsx)(s, {})), (t[44] = G))
    : (G = t[44]);
  let K;
  t[45] !== ie || t[46] !== ae || t[47] !== n.phone || t[48] !== n.showPhone
    ? ((K = (0, $.jsx)(Ke, {
        tooltipSide: `left`,
        label: `3D view`,
        pressed: n.phone,
        disabled: ie,
        description: ae,
        onClick: n.showPhone,
        children: G,
      })),
      (t[45] = ie),
      (t[46] = ae),
      (t[47] = n.phone),
      (t[48] = n.showPhone),
      (t[49] = K))
    : (K = t[49]);
  let oe = !n.phone,
    q = !n.streaming,
    se;
  t[50] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((se = (0, $.jsx)(x, {})), (t[50] = se))
    : (se = t[50]);
  let ce;
  t[51] !== oe || t[52] !== q || t[53] !== n.showFlat
    ? ((ce = (0, $.jsx)(Ke, {
        tooltipSide: `left`,
        label: `Flat view`,
        pressed: oe,
        disabled: q,
        onClick: n.showFlat,
        children: se,
      })),
      (t[51] = oe),
      (t[52] = q),
      (t[53] = n.showFlat),
      (t[54] = ce))
    : (ce = t[54]);
  let J;
  t[55] === n.keyboard
    ? (J = t[56])
    : ((J = n.keyboard
        ? (0, $.jsx)(Ke, {
            tooltipSide: `left`,
            label: n.keyboard.attached ? `Detach Magic Keyboard` : `Attach Magic Keyboard`,
            pressed: n.keyboard.attached,
            onClick: n.keyboard.toggle,
            children: (0, $.jsx)(h, {}),
          })
        : null),
      (t[55] = n.keyboard),
      (t[56] = J));
  let Y;
  t[57] !== n.phone || t[58] !== n.resetView
    ? ((Y = n.phone
        ? (0, $.jsx)(Ke, {
            tooltipSide: `left`,
            label: `Restore 3D view`,
            onClick: n.resetView,
            children: (0, $.jsx)(g, {}),
          })
        : null),
      (t[57] = n.phone),
      (t[58] = n.resetView),
      (t[59] = Y))
    : (Y = t[59]);
  let X;
  t[60] !== U ||
  t[61] !== O ||
  t[62] !== K ||
  t[63] !== ce ||
  t[64] !== J ||
  t[65] !== Y ||
  t[66] !== k ||
  t[67] !== A ||
  t[68] !== M
    ? ((X = (0, $.jsxs)(`div`, {
        className: `pointer-events-auto flex shrink-0 flex-col items-center gap-1 overflow-y-auto rounded-full border border-border/50 bg-background/80 p-2 shadow-sm [scrollbar-width:none]`,
        children: [O, k, A, M, U, W, K, ce, J, Y],
      })),
      (t[60] = U),
      (t[61] = O),
      (t[62] = K),
      (t[63] = ce),
      (t[64] = J),
      (t[65] = Y),
      (t[66] = k),
      (t[67] = A),
      (t[68] = M),
      (t[69] = X))
    : (X = t[69]);
  let le;
  return (
    t[70] !== X || t[71] !== n.foldingControls
      ? ((le = (0, $.jsxs)(`aside`, {
          "aria-label": `Device controls`,
          "data-layout": `rail`,
          className: `pointer-events-none absolute inset-y-0 right-0 z-10 flex w-14 flex-col items-center gap-2 overflow-y-auto [justify-content:safe_center] py-3 pr-2 [scrollbar-width:none]`,
          children: [X, n.foldingControls],
        })),
        (t[70] = X),
        (t[71] = n.foldingControls),
        (t[72] = le))
      : (le = t[72]),
    le
  );
}
function We(e) {
  let [t, n] = e;
  return (0, $.jsx)(
    B,
    {
      value: t,
      children: (0, $.jsxs)(`span`, {
        className: `flex items-center gap-2`,
        children: [(0, $.jsx)(`span`, { className: `flex-1`, children: n }), (0, $.jsx)(ne, {})],
      }),
    },
    t,
  );
}
function Ge() {
  let e = (0, Q.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(`div`, {
          "aria-hidden": !0,
          className: `my-1 h-px w-5 shrink-0 bg-border/70`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function Ke(e) {
  let t = (0, Q.c)(18),
    n = e.pressed ? `secondary` : `ghost`,
    r;
  t[0] !== e.children ||
  t[1] !== e.disabled ||
  t[2] !== e.label ||
  t[3] !== e.onClick ||
  t[4] !== e.pressed ||
  t[5] !== n
    ? ((r = (0, $.jsx)(j, {
        size: `icon-sm`,
        variant: n,
        "aria-label": e.label,
        "aria-pressed": e.pressed,
        disabled: e.disabled,
        onClick: e.onClick,
        children: e.children,
      })),
      (t[0] = e.children),
      (t[1] = e.disabled),
      (t[2] = e.label),
      (t[3] = e.onClick),
      (t[4] = e.pressed),
      (t[5] = n),
      (t[6] = r))
    : (r = t[6]);
  let i = r,
    a;
  t[7] !== i || t[8] !== e.description || t[9] !== e.disabled || t[10] !== e.label
    ? ((a =
        e.disabled && e.description
          ? (0, $.jsx)(w, {
              render: (0, $.jsx)(`span`, {
                className: `inline-flex`,
                tabIndex: 0,
                role: `group`,
                "aria-label": e.label,
              }),
              children: i,
            })
          : (0, $.jsx)(w, { render: i })),
      (t[7] = i),
      (t[8] = e.description),
      (t[9] = e.disabled),
      (t[10] = e.label),
      (t[11] = a))
    : (a = t[11]);
  let o = e.description ?? e.label,
    s;
  t[12] !== e.tooltipSide || t[13] !== o
    ? ((s = (0, $.jsx)(M, { side: e.tooltipSide, children: o })),
      (t[12] = e.tooltipSide),
      (t[13] = o),
      (t[14] = s))
    : (s = t[14]);
  let c;
  return (
    t[15] !== a || t[16] !== s
      ? ((c = (0, $.jsxs)(N, { children: [a, s] })), (t[15] = a), (t[16] = s), (t[17] = c))
      : (c = t[17]),
    c
  );
}
var qe = [
    { value: `small`, label: `Small` },
    { value: `default`, label: `Default` },
    { value: `large`, label: `Large` },
    { value: `extra-large`, label: `Extra large` },
  ],
  Je = [
    { value: `none`, label: `None` },
    { value: `grayscale`, label: `Grayscale` },
    { value: `red-green`, label: `Red / green (protanopia)` },
    { value: `green-red`, label: `Green / red (deuteranopia)` },
    { value: `blue-yellow`, label: `Blue / yellow (tritanopia)` },
  ],
  Ye = [
    { value: `portrait`, label: `Portrait` },
    { value: `landscape_left`, label: `Landscape left` },
    { value: `portrait_upside_down`, label: `Upside down` },
    { value: `landscape_right`, label: `Landscape right` },
  ],
  Xe = [
    { value: `camera`, label: `Camera` },
    { value: `microphone`, label: `Microphone` },
    { value: `photos`, label: `Photos` },
    { value: `contacts`, label: `Contacts` },
    { value: `calendar`, label: `Calendar` },
    { value: `reminders`, label: `Reminders` },
    { value: `location`, label: `Location` },
    { value: `notifications`, label: `Notifications` },
    { value: `motion`, label: `Motion` },
    { value: `media-library`, label: `Media library` },
    { value: `faceid`, label: `Face ID` },
  ],
  Ze = [
    { value: `camera`, label: `Camera` },
    { value: `microphone`, label: `Microphone` },
    { value: `photos`, label: `Photos` },
    { value: `contacts`, label: `Contacts` },
    { value: `calendar`, label: `Calendar` },
    { value: `location`, label: `Location` },
    { value: `notifications`, label: `Notifications` },
    { value: `motion`, label: `Physical activity` },
  ],
  Qe = [
    { label: `San Francisco`, latitude: 37.7749, longitude: -122.4194 },
    { label: `New York`, latitude: 40.7128, longitude: -74.006 },
    { label: `London`, latitude: 51.5074, longitude: -0.1278 },
    { label: `Stockholm`, latitude: 59.3293, longitude: 18.0686 },
    { label: `Tokyo`, latitude: 35.6762, longitude: 139.6503 },
  ];
function $e(e) {
  let t = (0, Q.c)(129),
    { device: n, controls: r } = e,
    { detail: i, pending: a, error: o, foregroundApp: s, disabled: c, act: l } = r,
    u = i?.settings,
    d = n.platform === `ios`,
    f;
  t[0] === e.className
    ? (f = t[1])
    : ((f = ee(`flex min-h-0 flex-col border-border bg-background text-sm`, e.className)),
      (t[0] = e.className),
      (t[1] = f));
  let p;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, $.jsx)(`span`, { className: `font-medium`, children: `Tools` })), (t[2] = p))
    : (p = t[2]);
  let m;
  t[3] === a
    ? (m = t[4])
    : ((m = a ? (0, $.jsx)(E, { size: `sm` }) : null), (t[3] = a), (t[4] = m));
  let h;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, $.jsx)(C, {})), (t[5] = h))
    : (h = t[5]);
  let g;
  t[6] === e.onClose
    ? (g = t[7])
    : ((g = (0, $.jsx)(j, {
        size: `icon-xs`,
        variant: `ghost-muted`,
        "aria-label": `Close tools`,
        className: `ml-auto`,
        onClick: e.onClose,
        children: h,
      })),
      (t[6] = e.onClose),
      (t[7] = g));
  let _;
  t[8] !== m || t[9] !== g
    ? ((_ = (0, $.jsxs)(`div`, {
        className: `flex h-9 shrink-0 items-center gap-2 border-b px-3`,
        children: [p, m, g],
      })),
      (t[8] = m),
      (t[9] = g),
      (t[10] = _))
    : (_ = t[10]);
  let v;
  t[11] === o
    ? (v = t[12])
    : ((v = o
        ? (0, $.jsx)(`p`, {
            className: `border-b bg-destructive/10 px-3 py-2 text-xs text-destructive`,
            children: o,
          })
        : null),
      (t[11] = o),
      (t[12] = v));
  let y;
  t[13] !== i || t[14] !== o
    ? ((y =
        i === null && !o
          ? (0, $.jsxs)(`div`, {
              className: `flex items-center gap-2 px-3 py-3 text-xs text-muted-foreground`,
              children: [(0, $.jsx)(E, { size: `sm` }), ` Reading device settings…`],
            })
          : null),
      (t[13] = i),
      (t[14] = o),
      (t[15] = y))
    : (y = t[15]);
  let b;
  t[16] === e.hostDiagnostics
    ? (b = t[17])
    : ((b = e.hostDiagnostics
        ? (0, $.jsx)(et, {
            title: `Host diagnostics`,
            children: (0, $.jsx)(`p`, {
              className: `whitespace-pre-line text-xs text-muted-foreground`,
              children: e.hostDiagnostics,
            }),
          })
        : null),
      (t[16] = e.hostDiagnostics),
      (t[17] = b));
  let x = s?.id ?? `-`,
    S;
  t[18] === x
    ? (S = t[19])
    : ((S = (0, $.jsx)(tt, {
        label: `Foreground`,
        children: (0, $.jsx)(`span`, { className: `truncate font-mono text-xs`, children: x }),
      })),
      (t[18] = x),
      (t[19] = S));
  let w;
  t[20] !== l || t[21] !== c || t[22] !== s
    ? ((w = s
        ? (0, $.jsxs)(`div`, {
            className: `flex gap-1.5`,
            children: [
              (0, $.jsx)(j, {
                size: `xs`,
                variant: `outline`,
                disabled: c,
                onClick: () => void l({ type: `terminateApp`, appId: s.id }),
                children: `Terminate`,
              }),
              (0, $.jsx)(j, {
                size: `xs`,
                variant: `outline`,
                disabled: c,
                onClick: () => void l({ type: `launchApp`, appId: s.id }),
                children: `Relaunch`,
              }),
            ],
          })
        : null),
      (t[20] = l),
      (t[21] = c),
      (t[22] = s),
      (t[23] = w))
    : (w = t[23]);
  let T;
  t[24] === l
    ? (T = t[25])
    : ((T = (e) => l({ type: `openUrl`, url: e })), (t[24] = l), (t[25] = T));
  let D;
  t[26] !== c || t[27] !== T
    ? ((D = (0, $.jsx)(at, {
        placeholder: `https://… or myapp://`,
        action: `Open`,
        disabled: c,
        onSubmit: T,
      })),
      (t[26] = c),
      (t[27] = T),
      (t[28] = D))
    : (D = t[28]);
  let O = d ? `Bundle ID to launch` : `Package name to launch`,
    k;
  t[29] === l
    ? (k = t[30])
    : ((k = (e) => l({ type: `launchApp`, appId: e })), (t[29] = l), (t[30] = k));
  let A;
  t[31] !== c || t[32] !== O || t[33] !== k
    ? ((A = (0, $.jsx)(at, { placeholder: O, action: `Launch`, disabled: c, onSubmit: k })),
      (t[31] = c),
      (t[32] = O),
      (t[33] = k),
      (t[34] = A))
    : (A = t[34]);
  let M;
  t[35] !== S || t[36] !== w || t[37] !== D || t[38] !== A
    ? ((M = (0, $.jsxs)(et, { title: `App`, children: [S, w, D, A] })),
      (t[35] = S),
      (t[36] = w),
      (t[37] = D),
      (t[38] = A),
      (t[39] = M))
    : (M = t[39]);
  let N = d ? `Simulator` : `Emulator`,
    P;
  t[40] === u ? (P = t[41]) : ((P = u?.appearance ? [u.appearance] : []), (t[40] = u), (t[41] = P));
  let F;
  t[42] === l
    ? (F = t[43])
    : ((F = (e) => {
        let t = e[0];
        (t === `light` || t === `dark`) && l({ type: `setAppearance`, value: t });
      }),
      (t[42] = l),
      (t[43] = F));
  let I, L;
  t[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, $.jsx)(Te, { value: `light`, children: `Light` })),
      (L = (0, $.jsx)(Te, { value: `dark`, children: `Dark` })),
      (t[44] = I),
      (t[45] = L))
    : ((I = t[44]), (L = t[45]));
  let R;
  t[46] !== c || t[47] !== P || t[48] !== F
    ? ((R = (0, $.jsx)(tt, {
        label: `Appearance`,
        children: (0, $.jsxs)(we, {
          "aria-label": `Appearance`,
          value: P,
          disabled: c,
          onValueChange: F,
          children: [I, L],
        }),
      })),
      (t[46] = c),
      (t[47] = P),
      (t[48] = F),
      (t[49] = R))
    : (R = t[49]);
  let z = u?.textSize ?? null,
    B;
  t[50] === l
    ? (B = t[51])
    : ((B = (e) => l({ type: `setTextSize`, value: e })), (t[50] = l), (t[51] = B));
  let te;
  t[52] !== c || t[53] !== z || t[54] !== B
    ? ((te = (0, $.jsx)(tt, {
        label: `Text size`,
        children: (0, $.jsx)(rt, {
          ariaLabel: `Text size`,
          value: z,
          options: qe,
          disabled: c,
          onChange: B,
        }),
      })),
      (t[52] = c),
      (t[53] = z),
      (t[54] = B),
      (t[55] = te))
    : (te = t[55]);
  let V;
  t[56] !== l || t[57] !== c || t[58] !== d || t[59] !== u
    ? ((V = d
        ? (0, $.jsxs)($.Fragment, {
            children: [
              (0, $.jsx)(tt, {
                label: `Liquid Glass`,
                children: (0, $.jsxs)(we, {
                  "aria-label": `Liquid Glass`,
                  value: u?.liquidGlass ? [u.liquidGlass] : [],
                  disabled: c || u?.liquidGlass === void 0,
                  onValueChange: (e) => {
                    let t = e[0];
                    (t === `clear` || t === `tinted`) && l({ type: `setLiquidGlass`, value: t });
                  },
                  children: [
                    (0, $.jsx)(Te, { value: `clear`, children: `Clear` }),
                    (0, $.jsx)(Te, { value: `tinted`, children: `Tinted` }),
                  ],
                }),
              }),
              (0, $.jsx)(tt, {
                label: `Color filter`,
                children: (0, $.jsx)(rt, {
                  ariaLabel: `Color filter`,
                  value: u?.colorFilter ?? null,
                  options: Je,
                  disabled: c,
                  onChange: (e) => l({ type: `setColorFilter`, value: e }),
                }),
              }),
            ],
          })
        : (0, $.jsx)(tt, {
            label: `Orientation`,
            children: (0, $.jsx)(rt, {
              ariaLabel: `Orientation`,
              value: null,
              placeholder: `Rotate to…`,
              options: Ye,
              disabled: c,
              onChange: (e) => l({ type: `setOrientation`, value: e }),
            }),
          })),
      (t[56] = l),
      (t[57] = c),
      (t[58] = d),
      (t[59] = u),
      (t[60] = V))
    : (V = t[60]);
  let ne = u?.reduceMotion,
    re;
  t[61] === l
    ? (re = t[62])
    : ((re = (e) => l({ type: `setToggle`, setting: `reduceMotion`, value: e })),
      (t[61] = l),
      (t[62] = re));
  let H;
  t[63] !== c || t[64] !== ne || t[65] !== re
    ? ((H = (0, $.jsx)(nt, { label: `Reduce Motion`, checked: ne, disabled: c, onChange: re })),
      (t[63] = c),
      (t[64] = ne),
      (t[65] = re),
      (t[66] = H))
    : (H = t[66]);
  let U;
  t[67] !== l ||
  t[68] !== c ||
  t[69] !== d ||
  t[70] !== u?.increaseContrast ||
  t[71] !== u?.networkEnabled ||
  t[72] !== u?.reduceTransparency ||
  t[73] !== u?.showBorders ||
  t[74] !== u?.voiceOver
    ? ((U = d
        ? (0, $.jsxs)($.Fragment, {
            children: [
              (0, $.jsx)(nt, {
                label: `Increase Contrast`,
                checked: u?.increaseContrast,
                disabled: c,
                onChange: (e) => l({ type: `setToggle`, setting: `increaseContrast`, value: e }),
              }),
              (0, $.jsx)(nt, {
                label: `Reduce Transparency`,
                checked: u?.reduceTransparency,
                disabled: c,
                onChange: (e) => l({ type: `setToggle`, setting: `reduceTransparency`, value: e }),
              }),
              (0, $.jsx)(nt, {
                label: `Show Borders`,
                checked: u?.showBorders,
                disabled: c,
                onChange: (e) => l({ type: `setToggle`, setting: `showBorders`, value: e }),
              }),
              (0, $.jsx)(nt, {
                label: `VoiceOver`,
                checked: u?.voiceOver,
                disabled: c,
                onChange: (e) => l({ type: `setToggle`, setting: `voiceOver`, value: e }),
              }),
            ],
          })
        : (0, $.jsx)(nt, {
            label: `Network`,
            checked: u?.networkEnabled,
            disabled: c,
            onChange: (e) => l({ type: `setToggle`, setting: `networkEnabled`, value: e }),
          })),
      (t[67] = l),
      (t[68] = c),
      (t[69] = d),
      (t[70] = u?.increaseContrast),
      (t[71] = u?.networkEnabled),
      (t[72] = u?.reduceTransparency),
      (t[73] = u?.showBorders),
      (t[74] = u?.voiceOver),
      (t[75] = U))
    : (U = t[75]);
  let W;
  t[76] !== N || t[77] !== R || t[78] !== te || t[79] !== V || t[80] !== H || t[81] !== U
    ? ((W = (0, $.jsxs)(et, { title: N, children: [R, te, V, H, U] })),
      (t[76] = N),
      (t[77] = R),
      (t[78] = te),
      (t[79] = V),
      (t[80] = H),
      (t[81] = U),
      (t[82] = W))
    : (W = t[82]);
  let ie = e.access === null,
    ae;
  t[83] === e
    ? (ae = t[84])
    : ((ae = (t) => (e.onAxOverlayChange(t), Promise.resolve())), (t[83] = e), (t[84] = ae));
  let G;
  t[85] !== e.axOverlay || t[86] !== ie || t[87] !== ae
    ? ((G = (0, $.jsx)(et, {
        title: `Accessibility`,
        children: (0, $.jsx)(nt, {
          label: `Overlay element frames`,
          checked: e.axOverlay,
          disabled: ie,
          onChange: ae,
        }),
      })),
      (t[85] = e.axOverlay),
      (t[86] = ie),
      (t[87] = ae),
      (t[88] = G))
    : (G = t[88]);
  let K, oe;
  t[89] === l
    ? ((K = t[90]), (oe = t[91]))
    : ((K = (e, t) => l({ type: `setLocation`, latitude: e, longitude: t })),
      (oe = () => l({ type: `clearLocation` })),
      (t[89] = l),
      (t[90] = K),
      (t[91] = oe));
  let q;
  t[92] !== c || t[93] !== d || t[94] !== K || t[95] !== oe
    ? ((q = (0, $.jsx)(ot, { disabled: c, canClear: d, onSet: K, onClear: oe })),
      (t[92] = c),
      (t[93] = d),
      (t[94] = K),
      (t[95] = oe),
      (t[96] = q))
    : (q = t[96]);
  let se = d ? Xe : Ze,
    ce = s?.id ?? ``,
    J;
  t[97] === l
    ? (J = t[98])
    : ((J = (e, t, n) => l({ type: `setPermission`, appId: e, permission: t, decision: n })),
      (t[97] = l),
      (t[98] = J));
  let Y;
  t[99] !== c || t[100] !== d || t[101] !== se || t[102] !== ce || t[103] !== J
    ? ((Y = (0, $.jsx)(ct, {
        permissions: se,
        canReset: d,
        defaultAppId: ce,
        disabled: c,
        onDecide: J,
      })),
      (t[99] = c),
      (t[100] = d),
      (t[101] = se),
      (t[102] = ce),
      (t[103] = J),
      (t[104] = Y))
    : (Y = t[104]);
  let X;
  t[105] !== l || t[106] !== c || t[107] !== s || t[108] !== d
    ? ((X = d
        ? (0, $.jsxs)(et, {
            title: `Push notification`,
            children: [
              (0, $.jsx)(at, {
                placeholder: `Alert text`,
                action: `Send`,
                disabled: c || !s,
                onSubmit: (e) =>
                  s ? l({ type: `sendPush`, appId: s.id, payload: e }) : Promise.resolve(!1),
              }),
              s
                ? null
                : (0, $.jsx)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: `Open an app first.`,
                  }),
            ],
          })
        : null),
      (t[105] = l),
      (t[106] = c),
      (t[107] = s),
      (t[108] = d),
      (t[109] = X))
    : (X = t[109]);
  let le;
  t[110] !== n || t[111] !== d || t[112] !== e.access
    ? ((le = d && e.access ? (0, $.jsx)(lt, { access: e.access, device: n }) : null),
      (t[110] = n),
      (t[111] = d),
      (t[112] = e.access),
      (t[113] = le))
    : (le = t[113]);
  let ue;
  t[114] !== M ||
  t[115] !== W ||
  t[116] !== G ||
  t[117] !== q ||
  t[118] !== Y ||
  t[119] !== X ||
  t[120] !== le ||
  t[121] !== v ||
  t[122] !== y ||
  t[123] !== b
    ? ((ue = (0, $.jsxs)(`div`, {
        className: `min-h-0 flex-1 overflow-y-auto`,
        children: [v, y, b, M, W, G, q, Y, X, le],
      })),
      (t[114] = M),
      (t[115] = W),
      (t[116] = G),
      (t[117] = q),
      (t[118] = Y),
      (t[119] = X),
      (t[120] = le),
      (t[121] = v),
      (t[122] = y),
      (t[123] = b),
      (t[124] = ue))
    : (ue = t[124]);
  let de;
  return (
    t[125] !== f || t[126] !== ue || t[127] !== _
      ? ((de = (0, $.jsxs)(`div`, { className: f, children: [_, ue] })),
        (t[125] = f),
        (t[126] = ue),
        (t[127] = _),
        (t[128] = de))
      : (de = t[128]),
    de
  );
}
function et(e) {
  let t = (0, Q.c)(5),
    n;
  t[0] === e.title
    ? (n = t[1])
    : ((n = (0, $.jsx)(`h3`, {
        className: `text-xs font-medium text-muted-foreground`,
        children: e.title,
      })),
      (t[0] = e.title),
      (t[1] = n));
  let r;
  return (
    t[2] !== e.children || t[3] !== n
      ? ((r = (0, $.jsxs)(`section`, {
          className: `flex flex-col gap-2 border-b px-3 py-2.5 last:border-b-0`,
          children: [n, e.children],
        })),
        (t[2] = e.children),
        (t[3] = n),
        (t[4] = r))
      : (r = t[4]),
    r
  );
}
function tt(e) {
  let t = (0, Q.c)(7),
    n;
  t[0] === e.label
    ? (n = t[1])
    : ((n = (0, $.jsx)(`span`, {
        className: `shrink-0 text-xs text-muted-foreground`,
        children: e.label,
      })),
      (t[0] = e.label),
      (t[1] = n));
  let r;
  t[2] === e.children
    ? (r = t[3])
    : ((r = (0, $.jsx)(`div`, {
        className: `flex min-w-0 items-center justify-end`,
        children: e.children,
      })),
      (t[2] = e.children),
      (t[3] = r));
  let i;
  return (
    t[4] !== n || t[5] !== r
      ? ((i = (0, $.jsxs)(`div`, {
          className: `flex min-h-7 items-center justify-between gap-3`,
          children: [n, r],
        })),
        (t[4] = n),
        (t[5] = r),
        (t[6] = i))
      : (i = t[6]),
    i
  );
}
function nt(e) {
  let t = (0, Q.c)(10),
    n = e.checked ?? !1,
    r = e.disabled || e.checked === void 0,
    i;
  t[0] === e ? (i = t[1]) : ((i = (t) => void e.onChange(t)), (t[0] = e), (t[1] = i));
  let a;
  t[2] !== e.label || t[3] !== n || t[4] !== r || t[5] !== i
    ? ((a = (0, $.jsx)(Oe, {
        size: `sm`,
        "aria-label": e.label,
        checked: n,
        disabled: r,
        onCheckedChange: i,
      })),
      (t[2] = e.label),
      (t[3] = n),
      (t[4] = r),
      (t[5] = i),
      (t[6] = a))
    : (a = t[6]);
  let o;
  return (
    t[7] !== e.label || t[8] !== a
      ? ((o = (0, $.jsx)(tt, { label: e.label, children: a })),
        (t[7] = e.label),
        (t[8] = a),
        (t[9] = o))
      : (o = t[9]),
    o
  );
}
function rt(e) {
  let t = (0, Q.c)(25),
    n;
  if (t[0] !== e.options || t[1] !== e.value) {
    let r;
    (t[3] === e.value
      ? (r = t[4])
      : ((r = (t) => t.value === e.value), (t[3] = e.value), (t[4] = r)),
      (n = e.options.find(r)),
      (t[0] = e.options),
      (t[1] = e.value),
      (t[2] = n));
  } else n = t[2];
  let r = n,
    i = e.value,
    a = e.disabled,
    o;
  t[5] === e
    ? (o = t[6])
    : ((o = (t) => {
        t !== null && t !== e.value && e.onChange(t);
      }),
      (t[5] = e),
      (t[6] = o));
  let s;
  t[7] !== r || t[8] !== e.placeholder
    ? ((s = r
        ? r.label
        : (0, $.jsx)(`span`, {
            className: `text-muted-foreground`,
            children: e.placeholder ?? `Unknown`,
          })),
      (t[7] = r),
      (t[8] = e.placeholder),
      (t[9] = s))
    : (s = t[9]);
  let c;
  t[10] === s ? (c = t[11]) : ((c = (0, $.jsx)(ie, { children: s })), (t[10] = s), (t[11] = c));
  let l;
  t[12] !== e.ariaLabel || t[13] !== c
    ? ((l = (0, $.jsx)(G, {
        size: `xs`,
        className: `w-40`,
        "aria-label": e.ariaLabel,
        children: c,
      })),
      (t[12] = e.ariaLabel),
      (t[13] = c),
      (t[14] = l))
    : (l = t[14]);
  let u;
  t[15] === e.options ? (u = t[16]) : ((u = e.options.map(it)), (t[15] = e.options), (t[16] = u));
  let d;
  t[17] === u
    ? (d = t[18])
    : ((d = (0, $.jsx)(ae, { align: `end`, alignItemWithTrigger: !1, children: u })),
      (t[17] = u),
      (t[18] = d));
  let f;
  return (
    t[19] !== e.disabled || t[20] !== e.value || t[21] !== o || t[22] !== l || t[23] !== d
      ? ((f = (0, $.jsxs)(K, { value: i, disabled: a, onValueChange: o, children: [l, d] })),
        (t[19] = e.disabled),
        (t[20] = e.value),
        (t[21] = o),
        (t[22] = l),
        (t[23] = d),
        (t[24] = f))
      : (f = t[24]),
    f
  );
}
function it(e) {
  return (0, $.jsx)(W, { value: e.value, children: e.label }, e.value);
}
function at(e) {
  let t = (0, Q.c)(20),
    [n, r] = (0, Z.useState)(``),
    i;
  t[0] !== e || t[1] !== n
    ? ((i = () => {
        let t = n.trim();
        t &&
          e.onSubmit(t).then((e) => {
            e && r(``);
          });
      }),
      (t[0] = e),
      (t[1] = n),
      (t[2] = i))
    : (i = t[2]);
  let a = i,
    o;
  t[3] === a
    ? (o = t[4])
    : ((o = (e) => {
        (e.preventDefault(), a());
      }),
      (t[3] = a),
      (t[4] = o));
  let s;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (e) => r(e.target.value)), (t[5] = s))
    : (s = t[5]);
  let c;
  t[6] !== e.disabled || t[7] !== e.placeholder || t[8] !== n
    ? ((c = (0, $.jsx)(L, {
        size: `compact`,
        font: `mono`,
        className: `min-w-0 flex-1`,
        placeholder: e.placeholder,
        value: n,
        disabled: e.disabled,
        onChange: s,
      })),
      (t[6] = e.disabled),
      (t[7] = e.placeholder),
      (t[8] = n),
      (t[9] = c))
    : (c = t[9]);
  let l;
  t[10] !== e.disabled || t[11] !== n
    ? ((l = e.disabled || n.trim().length === 0), (t[10] = e.disabled), (t[11] = n), (t[12] = l))
    : (l = t[12]);
  let u;
  t[13] !== e.action || t[14] !== l
    ? ((u = (0, $.jsx)(j, {
        type: `submit`,
        size: `xs`,
        variant: `outline`,
        disabled: l,
        children: e.action,
      })),
      (t[13] = e.action),
      (t[14] = l),
      (t[15] = u))
    : (u = t[15]);
  let d;
  return (
    t[16] !== o || t[17] !== c || t[18] !== u
      ? ((d = (0, $.jsxs)(`form`, { className: `flex gap-1.5`, onSubmit: o, children: [c, u] })),
        (t[16] = o),
        (t[17] = c),
        (t[18] = u),
        (t[19] = d))
      : (d = t[19]),
    d
  );
}
function ot(e) {
  let t = (0, Q.c)(40),
    [n, r] = (0, Z.useState)(``),
    [i, a] = (0, Z.useState)(``),
    o = Number(n),
    s = Number(i),
    c,
    l;
  t[0] !== n || t[1] !== i || t[2] !== o || t[3] !== s
    ? ((c = { latitude: o, longitude: s }),
      (l =
        n.trim() !== `` &&
        i.trim() !== `` &&
        Math.abs(c.latitude) <= 90 &&
        Math.abs(c.longitude) <= 180),
      (t[0] = n),
      (t[1] = i),
      (t[2] = o),
      (t[3] = s),
      (t[4] = c),
      (t[5] = l))
    : ((c = t[4]), (l = t[5]));
  let u = l,
    d;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (e) => r(e.target.value)), (t[6] = d))
    : (d = t[6]);
  let f;
  t[7] !== n || t[8] !== e.disabled
    ? ((f = (0, $.jsx)(L, {
        size: `compact`,
        font: `mono`,
        className: `min-w-0 flex-1`,
        placeholder: `Latitude`,
        inputMode: `decimal`,
        value: n,
        disabled: e.disabled,
        onChange: d,
      })),
      (t[7] = n),
      (t[8] = e.disabled),
      (t[9] = f))
    : (f = t[9]);
  let p;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (e) => a(e.target.value)), (t[10] = p))
    : (p = t[10]);
  let m;
  t[11] !== i || t[12] !== e.disabled
    ? ((m = (0, $.jsx)(L, {
        size: `compact`,
        font: `mono`,
        className: `min-w-0 flex-1`,
        placeholder: `Longitude`,
        inputMode: `decimal`,
        value: i,
        disabled: e.disabled,
        onChange: p,
      })),
      (t[11] = i),
      (t[12] = e.disabled),
      (t[13] = m))
    : (m = t[13]);
  let h;
  t[14] !== f || t[15] !== m
    ? ((h = (0, $.jsxs)(`div`, { className: `flex gap-1.5`, children: [f, m] })),
      (t[14] = f),
      (t[15] = m),
      (t[16] = h))
    : (h = t[16]);
  let g;
  t[17] === e
    ? (g = t[18])
    : ((g = (t) => {
        let n = Qe.find((e) => e.label === t);
        n && (r(String(n.latitude)), a(String(n.longitude)), e.onSet(n.latitude, n.longitude));
      }),
      (t[17] = e),
      (t[18] = g));
  let _;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, $.jsx)(G, {
        size: `xs`,
        className: `w-32`,
        "aria-label": `Location preset`,
        children: (0, $.jsx)(ie, {
          children: (0, $.jsx)(`span`, { className: `text-muted-foreground`, children: `Preset…` }),
        }),
      })),
      (t[19] = _))
    : (_ = t[19]);
  let v;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, $.jsx)(ae, { align: `start`, alignItemWithTrigger: !1, children: Qe.map(st) })),
      (t[20] = v))
    : (v = t[20]);
  let y;
  t[21] !== e.disabled || t[22] !== g
    ? ((y = (0, $.jsxs)(K, {
        value: null,
        disabled: e.disabled,
        onValueChange: g,
        children: [_, v],
      })),
      (t[21] = e.disabled),
      (t[22] = g),
      (t[23] = y))
    : (y = t[23]);
  let b = e.disabled || !u,
    x;
  t[24] !== c.latitude || t[25] !== c.longitude || t[26] !== e
    ? ((x = () => void e.onSet(c.latitude, c.longitude)),
      (t[24] = c.latitude),
      (t[25] = c.longitude),
      (t[26] = e),
      (t[27] = x))
    : (x = t[27]);
  let S;
  t[28] !== b || t[29] !== x
    ? ((S = (0, $.jsx)(j, {
        size: `xs`,
        variant: `outline`,
        disabled: b,
        onClick: x,
        children: `Set`,
      })),
      (t[28] = b),
      (t[29] = x),
      (t[30] = S))
    : (S = t[30]);
  let C;
  t[31] === e
    ? (C = t[32])
    : ((C = e.canClear
        ? (0, $.jsx)(j, {
            size: `xs`,
            variant: `ghost`,
            disabled: e.disabled,
            onClick: () => {
              (r(``), a(``), e.onClear());
            },
            children: `Clear`,
          })
        : null),
      (t[31] = e),
      (t[32] = C));
  let w;
  t[33] !== y || t[34] !== S || t[35] !== C
    ? ((w = (0, $.jsxs)(`div`, {
        className: `flex flex-wrap items-center gap-1.5`,
        children: [y, S, C],
      })),
      (t[33] = y),
      (t[34] = S),
      (t[35] = C),
      (t[36] = w))
    : (w = t[36]);
  let T;
  return (
    t[37] !== w || t[38] !== h
      ? ((T = (0, $.jsxs)(et, { title: `Location`, children: [h, w] })),
        (t[37] = w),
        (t[38] = h),
        (t[39] = T))
      : (T = t[39]),
    T
  );
}
function st(e) {
  return (0, $.jsx)(W, { value: e.label, children: e.label }, e.label);
}
function ct(e) {
  let t = (0, Q.c)(40),
    [n, r] = (0, Z.useState)(``),
    [i, a] = (0, Z.useState)(`camera`),
    o;
  t[0] !== n || t[1] !== e.defaultAppId
    ? ((o = n.trim() || e.defaultAppId), (t[0] = n), (t[1] = e.defaultAppId), (t[2] = o))
    : (o = t[2]);
  let s = o,
    c;
  t[3] !== i || t[4] !== e || t[5] !== s
    ? ((c = (t) => void e.onDecide(s, i, t)), (t[3] = i), (t[4] = e), (t[5] = s), (t[6] = c))
    : (c = t[6]);
  let l = c,
    u = e.defaultAppId || `App ID`,
    d;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (e) => r(e.target.value)), (t[7] = d))
    : (d = t[7]);
  let f;
  t[8] !== n || t[9] !== e.disabled || t[10] !== u
    ? ((f = (0, $.jsx)(L, {
        size: `compact`,
        font: `mono`,
        placeholder: u,
        value: n,
        disabled: e.disabled,
        onChange: d,
      })),
      (t[8] = n),
      (t[9] = e.disabled),
      (t[10] = u),
      (t[11] = f))
    : (f = t[11]);
  let p;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (e) => (a(e), Promise.resolve())), (t[12] = p))
    : (p = t[12]);
  let m;
  t[13] !== i || t[14] !== e.disabled || t[15] !== e.permissions
    ? ((m = (0, $.jsx)(rt, {
        ariaLabel: `Permission`,
        value: i,
        options: e.permissions,
        disabled: e.disabled,
        onChange: p,
      })),
      (t[13] = i),
      (t[14] = e.disabled),
      (t[15] = e.permissions),
      (t[16] = m))
    : (m = t[16]);
  let h = e.disabled || !s,
    g;
  t[17] === l ? (g = t[18]) : ((g = () => l(`grant`)), (t[17] = l), (t[18] = g));
  let _;
  t[19] !== h || t[20] !== g
    ? ((_ = (0, $.jsx)(j, {
        size: `xs`,
        variant: `outline`,
        disabled: h,
        onClick: g,
        children: `Grant`,
      })),
      (t[19] = h),
      (t[20] = g),
      (t[21] = _))
    : (_ = t[21]);
  let v = e.disabled || !s,
    y;
  t[22] === l ? (y = t[23]) : ((y = () => l(`revoke`)), (t[22] = l), (t[23] = y));
  let b;
  t[24] !== v || t[25] !== y
    ? ((b = (0, $.jsx)(j, {
        size: `xs`,
        variant: `outline`,
        disabled: v,
        onClick: y,
        children: `Revoke`,
      })),
      (t[24] = v),
      (t[25] = y),
      (t[26] = b))
    : (b = t[26]);
  let x;
  t[27] !== l || t[28] !== e.canReset || t[29] !== e.disabled || t[30] !== s
    ? ((x = e.canReset
        ? (0, $.jsx)(j, {
            size: `xs`,
            variant: `ghost`,
            disabled: e.disabled || !s,
            onClick: () => l(`reset`),
            children: `Reset`,
          })
        : null),
      (t[27] = l),
      (t[28] = e.canReset),
      (t[29] = e.disabled),
      (t[30] = s),
      (t[31] = x))
    : (x = t[31]);
  let S;
  t[32] !== b || t[33] !== x || t[34] !== m || t[35] !== _
    ? ((S = (0, $.jsxs)(`div`, {
        className: `flex flex-wrap items-center gap-1.5`,
        children: [m, _, b, x],
      })),
      (t[32] = b),
      (t[33] = x),
      (t[34] = m),
      (t[35] = _),
      (t[36] = S))
    : (S = t[36]);
  let C;
  return (
    t[37] !== S || t[38] !== f
      ? ((C = (0, $.jsxs)(et, { title: `Permissions`, children: [f, S] })),
        (t[37] = S),
        (t[38] = f),
        (t[39] = C))
      : (C = t[39]),
    C
  );
}
function lt(e) {
  let t = (0, Q.c)(11),
    [n, r] = (0, Z.useState)(!1),
    i = n && `rotate-180`,
    a;
  t[0] === i
    ? (a = t[1])
    : ((a = ee(`ml-auto size-3.5 transition-transform`, i)), (t[0] = i), (t[1] = a));
  let o;
  t[2] === a
    ? (o = t[3])
    : ((o = (0, $.jsxs)(de, {
        className: `flex w-full items-center gap-1.5 border-b px-3 py-2.5 text-left text-xs font-medium text-muted-foreground`,
        children: [`Event log`, (0, $.jsx)(u, { className: a })],
      })),
      (t[2] = a),
      (t[3] = o));
  let s;
  t[4] !== e.access || t[5] !== e.device
    ? ((s = (0, $.jsx)(ue, { children: (0, $.jsx)(ut, { access: e.access, device: e.device }) })),
      (t[4] = e.access),
      (t[5] = e.device),
      (t[6] = s))
    : (s = t[6]);
  let c;
  return (
    t[7] !== n || t[8] !== o || t[9] !== s
      ? ((c = (0, $.jsxs)(fe, { open: n, onOpenChange: r, children: [o, s] })),
        (t[7] = n),
        (t[8] = o),
        (t[9] = s),
        (t[10] = c))
      : (c = t[10]),
    c
  );
}
function ut(e) {
  let t = (0, Q.c)(8),
    n;
  t[0] !== e.access || t[1] !== e.device.id || t[2] !== e.device.platform
    ? ((n = Re({ access: e.access, platform: e.device.platform, deviceId: e.device.id })),
      (t[0] = e.access),
      (t[1] = e.device.id),
      (t[2] = e.device.platform),
      (t[3] = n))
    : (n = t[3]);
  let r = T(n),
    i;
  t[4] === r
    ? (i = t[5])
    : ((i =
        r.length === 0
          ? (0, $.jsx)(`li`, { className: `text-muted-foreground`, children: `No events yet.` })
          : r.map(dt)),
      (t[4] = r),
      (t[5] = i));
  let a;
  return (
    t[6] === i
      ? (a = t[7])
      : ((a = (0, $.jsx)(`ol`, {
          className: `max-h-64 overflow-y-auto px-3 py-2 font-mono text-2xs leading-relaxed`,
          children: i,
        })),
        (t[6] = i),
        (t[7] = a)),
    a
  );
}
function dt(e) {
  return (0, $.jsxs)(
    `li`,
    {
      className: `flex gap-2`,
      children: [
        (0, $.jsx)(`span`, {
          className: `shrink-0 text-muted-foreground`,
          children: e.timestamp.slice(11, 19),
        }),
        (0, $.jsx)(`span`, { className: `truncate`, children: e.summary }),
      ],
    },
    e.id,
  );
}
function ft(e) {
  let t = (0, Q.c)(20),
    { environmentId: n, device: r, access: i, visible: a } = e,
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = { reportFailure: !1 }), (t[0] = o))
    : (o = t[0]);
  let s = q(Ae.action, o),
    { hostId: c, id: l } = r,
    u = { environmentId: n, hostId: c, deviceId: l },
    { detail: d, error: f } = T(je(u)),
    p = A(je(u));
  O(a ? Ee(u) : Ne);
  let m;
  t[1] !== i || t[2] !== r.platform || t[3] !== l || t[4] !== a
    ? ((m = i && a ? Pe({ access: i, platform: r.platform, deviceId: l }) : Ie),
      (t[1] = i),
      (t[2] = r.platform),
      (t[3] = l),
      (t[4] = a),
      (t[5] = m))
    : (m = t[5]);
  let h = T(m),
    [g, _] = (0, Z.useState)(!1),
    v = (0, Z.useRef)(!1),
    y = d !== null && a,
    b;
  t[6] !== y || t[7] !== l || t[8] !== n || t[9] !== c || t[10] !== s || t[11] !== p
    ? ((b = async (e) =>
        v.current || !y
          ? !1
          : ((v.current = !0),
            _(!0),
            p(pt),
            s({ environmentId: n, input: { hostId: c, deviceId: l, ...e } })
              .then(
                (e) => (
                  p((t) =>
                    e._tag === `Success`
                      ? { detail: e.value, error: null }
                      : { ...t, error: oe(e.cause) },
                  ),
                  e._tag === `Success`
                ),
              )
              .finally(() => {
                ((v.current = !1), _(!1));
              }))),
      (t[6] = y),
      (t[7] = l),
      (t[8] = n),
      (t[9] = c),
      (t[10] = s),
      (t[11] = p),
      (t[12] = b))
    : (b = t[12]);
  let x = b,
    S = g || !d || !a,
    C = h === void 0 ? (d?.foregroundApp ?? null) : h,
    w;
  return (
    t[13] !== x || t[14] !== d || t[15] !== f || t[16] !== g || t[17] !== S || t[18] !== C
      ? ((w = { detail: d, pending: g, error: f, act: x, disabled: S, foregroundApp: C }),
        (t[13] = x),
        (t[14] = d),
        (t[15] = f),
        (t[16] = g),
        (t[17] = S),
        (t[18] = C),
        (t[19] = w))
      : (w = t[19]),
    w
  );
}
function pt(e) {
  return { ...e, error: null };
}
var mt = k(Ve),
  ht = 6e4;
function gt(e) {
  let t = (0, Q.c)(49),
    [n, r] = (0, Z.useState)(!1),
    [i, a] = (0, Z.useState)(!1),
    [o, s] = (0, Z.useState)(!1),
    [c, l] = (0, Z.useState)(null),
    u = (0, Z.useRef)(!1),
    d = Se(e.environmentId, e.device.hostId),
    f = e.hostKind === `local` || e.hostKind === `ssh`,
    p = e.visible && f,
    m;
  t[0] !== d || t[1] !== e || t[2] !== p
    ? ((m = { ...e, access: d, visible: p }), (t[0] = d), (t[1] = e), (t[2] = p), (t[3] = m))
    : (m = t[3]);
  let h = ft(m),
    g;
  t[4] !== d ||
  t[5] !== e.device.id ||
  t[6] !== e.device.name ||
  t[7] !== e.device.platform ||
  t[8] !== e.environmentId ||
  t[9] !== e.visible
    ? ((g = () => {
        if (d && !u.current && e.visible)
          return (
            (u.current = !0),
            s(!0),
            l(null),
            He(
              { access: d, platform: e.device.platform, deviceId: e.device.id },
              new AbortController().signal,
            )
              .then((t) => {
                let n = URL.createObjectURL(t),
                  r = document.createElement(`a`);
                ((r.href = n),
                  (r.download = `${e.device.name.replace(/[^a-z0-9-]/gi, `-`)}-${Date.now()}.png`),
                  document.body.append(r),
                  r.click(),
                  r.remove(),
                  window.setTimeout(() => URL.revokeObjectURL(n), ht));
              })
              .catch((t) => {
                (mt(t) && t.status === 401 && De(e.environmentId),
                  l(t instanceof Error ? t.message : `Screenshot capture failed. Try again.`));
              })
              .finally(() => {
                ((u.current = !1), s(!1));
              })
          );
      }),
      (t[4] = d),
      (t[5] = e.device.id),
      (t[6] = e.device.name),
      (t[7] = e.device.platform),
      (t[8] = e.environmentId),
      (t[9] = e.visible),
      (t[10] = g))
    : (g = t[10]);
  let _ = g,
    v;
  t[11] !== h || t[12] !== c || t[13] !== n
    ? ((v =
        c || (h.error && !n)
          ? (0, $.jsx)(`p`, {
              role: `alert`,
              className: `px-3 py-2 text-xs text-destructive`,
              children: c ?? h.error,
            })
          : null),
      (t[11] = h),
      (t[12] = c),
      (t[13] = n),
      (t[14] = v))
    : (v = t[14]);
  let y = `${e.hostLabel} · ${e.device.version}`,
    b = e.hostKind === `simlock`,
    x;
  t[15] !== h ||
  t[16] !== e.device.platform ||
  t[17] !== e.hostKind ||
  t[18] !== e.onClose ||
  t[19] !== e.onFloat ||
  t[20] !== e.onPowerOff ||
  t[21] !== _ ||
  t[22] !== o ||
  t[23] !== n
    ? ((x = (t) =>
        (0, $.jsx)(Ue, {
          platform: e.device.platform,
          hostKind: e.hostKind,
          handle: t.handle,
          view: t,
          controls: h,
          screenshotPending: o,
          onScreenshot: () => void _(),
          toolsOpen: n,
          onTools: () => r(!n),
          onFloat: e.onFloat,
          onClose: e.onClose,
          onPowerOff: e.onPowerOff,
        })),
      (t[15] = h),
      (t[16] = e.device.platform),
      (t[17] = e.hostKind),
      (t[18] = e.onClose),
      (t[19] = e.onFloat),
      (t[20] = e.onPowerOff),
      (t[21] = _),
      (t[22] = o),
      (t[23] = n),
      (t[24] = x))
    : (x = t[24]);
  let S;
  t[25] !== i ||
  t[26] !== e.device.hostId ||
  t[27] !== e.device.id ||
  t[28] !== e.device.name ||
  t[29] !== e.device.platform ||
  t[30] !== e.environmentId ||
  t[31] !== e.visible ||
  t[32] !== y ||
  t[33] !== b ||
  t[34] !== x
    ? ((S = (0, $.jsx)(`div`, {
        className: `min-h-0 flex-1`,
        children: (0, $.jsx)(Fe, {
          environmentId: e.environmentId,
          platform: e.device.platform,
          deviceName: e.device.name,
          deviceDescription: y,
          deviceId: e.device.id,
          hostId: e.device.hostId,
          visible: e.visible,
          serveSimOnly: b,
          axOverlay: i,
          allowPhoneView: !0,
          renderControls: x,
        }),
      })),
      (t[25] = i),
      (t[26] = e.device.hostId),
      (t[27] = e.device.id),
      (t[28] = e.device.name),
      (t[29] = e.device.platform),
      (t[30] = e.environmentId),
      (t[31] = e.visible),
      (t[32] = y),
      (t[33] = b),
      (t[34] = x),
      (t[35] = S))
    : (S = t[35]);
  let C;
  t[36] !== v || t[37] !== S
    ? ((C = (0, $.jsxs)(`div`, {
        className: `relative flex min-h-0 min-w-0 flex-1 flex-col`,
        children: [v, S],
      })),
      (t[36] = v),
      (t[37] = S),
      (t[38] = C))
    : (C = t[38]);
  let w;
  t[39] !== d ||
  t[40] !== i ||
  t[41] !== h ||
  t[42] !== e.device ||
  t[43] !== e.hostDiagnostics ||
  t[44] !== n
    ? ((w = n
        ? (0, $.jsx)($e, {
            device: e.device,
            controls: h,
            hostDiagnostics: e.hostDiagnostics,
            access: d,
            axOverlay: i,
            onAxOverlayChange: a,
            onClose: () => r(!1),
            className: `absolute inset-y-0 right-0 z-10 w-full max-w-72 border-l shadow-lg @[700px]:static @[700px]:w-72 @[700px]:shrink-0 @[700px]:shadow-none`,
          })
        : null),
      (t[39] = d),
      (t[40] = i),
      (t[41] = h),
      (t[42] = e.device),
      (t[43] = e.hostDiagnostics),
      (t[44] = n),
      (t[45] = w))
    : (w = t[45]);
  let T;
  return (
    t[46] !== C || t[47] !== w
      ? ((T = (0, $.jsxs)($.Fragment, { children: [C, w] })), (t[46] = C), (t[47] = w), (t[48] = T))
      : (T = t[48]),
    T
  );
}
var _t = (e) => (e === `ios` ? `iOS Simulators` : `Android Emulators`),
  vt = (e) => `${e.hostId}\u0000${e.id}`;
function yt(e) {
  let t = (0, Q.c)(88),
    { environmentId: n, threadId: r } = e.threadRef,
    { state: i, loaded: o, error: s, refresh: c } = Ce(n),
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = { reportFailure: !1 }), (t[0] = l))
    : (l = t[0]);
  let u = q(Ae.list, l),
    d = q(Ae.open),
    f = q(Ae.close),
    p = `${n}\u0000${r}`,
    [m, h] = (0, Z.useState)(null),
    g = m?.scope === p ? m.pending : null,
    _ = m?.scope === p ? m.error : null,
    v;
  t[1] === g ? (v = t[2]) : ((v = g ? vt(g) : null), (t[1] = g), (t[2] = v));
  let b = v,
    S = i.hostStatus === `disabled`,
    C;
  (t[3] !== n || t[4] !== S || t[5] !== o || t[6] !== e.visible
    ? ((C = e.visible && o && !S ? Me(n) : ke),
      (t[3] = n),
      (t[4] = S),
      (t[5] = o),
      (t[6] = e.visible),
      (t[7] = C))
    : (C = t[7]),
    O(C));
  let w;
  if (t[8] !== e.surface.target || t[9] !== i.sessions || t[10] !== r) {
    let n;
    t[12] === r ? (n = t[13]) : ((n = (e) => e.threadId === r), (t[12] = r), (t[13] = n));
    let a = i.sessions.filter(n);
    ((w = e.surface.target
      ? a.find(
          (t) => t.deviceId === e.surface.target?.deviceId && t.hostId === e.surface.target.hostId,
        )
      : void 0),
      (t[8] = e.surface.target),
      (t[9] = i.sessions),
      (t[10] = r),
      (t[11] = w));
  } else w = t[11];
  let T = w,
    D,
    k,
    A,
    M,
    N,
    P,
    F;
  if (
    t[14] !== T ||
    t[15] !== f ||
    t[16] !== n ||
    t[17] !== S ||
    t[18] !== u ||
    t[19] !== o ||
    t[20] !== d ||
    t[21] !== _ ||
    t[22] !== g ||
    t[23] !== b ||
    t[24] !== e ||
    t[25] !== c ||
    t[26] !== p ||
    t[27] !== i ||
    t[28] !== s ||
    t[29] !== r
  ) {
    F = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let l = T ? i.devices.find((e) => e.hostId === T.hostId && e.id === T.deviceId) : void 0,
        m = l ? i.hosts.find((e) => e.id === l.hostId) : void 0,
        v = Ot(i),
        C;
      t[37] === p
        ? (C = t[38])
        : ((C = (e) => {
            let t = { scope: p, pending: e, error: null };
            return (h(t), (e) => h((n) => (n === t ? { ...t, pending: null, error: e } : n)));
          }),
          (t[37] = p),
          (t[38] = C));
      let w = C,
        O;
      t[39] !== n ||
      t[40] !== d ||
      t[41] !== e.threadRef ||
      t[42] !== w ||
      t[43] !== i.devices ||
      t[44] !== r
        ? ((O = async (t) => {
            let a = i.devices.find((e) => vt(e) === t);
            if (!a) return;
            let o = w(a),
              s = await d({
                environmentId: n,
                input: { threadId: r, hostId: a.hostId, deviceId: a.id, platform: a.platform },
              });
            s._tag === `Failure`
              ? o(oe(s.cause))
              : (se
                  .getState()
                  .openDevice(e.threadRef, {
                    hostId: s.value.hostId,
                    deviceId: s.value.deviceId,
                    platform: a.platform,
                    name: a.name,
                  }),
                o(null));
          }),
          (t[39] = n),
          (t[40] = d),
          (t[41] = e.threadRef),
          (t[42] = w),
          (t[43] = i.devices),
          (t[44] = r),
          (t[45] = O))
        : (O = t[45]);
      let I = O,
        L = () => {
          l &&
            (ye
              .getState()
              .open(e.threadRef, {
                kind: `device`,
                hostId: l.hostId,
                deviceId: l.id,
                platform: l.platform,
                name: l.name,
              }),
            se.getState().close(e.threadRef));
        },
        R;
      t[46] !== e.surface.id || t[47] !== e.threadRef
        ? ((R = () => {
            let t = se.getState(),
              { activeSurfaceId: n } = ce(t.byThreadKey, e.threadRef);
            (t.closeSurface(e.threadRef, e.surface.id), le(e.threadRef, n));
          }),
          (t[46] = e.surface.id),
          (t[47] = e.threadRef),
          (t[48] = R))
        : (R = t[48]);
      let z = R,
        B;
      t[49] !== T || t[50] !== f || t[51] !== z || t[52] !== n || t[53] !== w || t[54] !== r
        ? ((B = (e) => {
            if (!e) {
              z();
              return;
            }
            if (!T) return;
            let t = w(null);
            f({
              environmentId: n,
              input: { threadId: r, hostId: T.hostId, deviceId: T.deviceId, shutdown: e },
            }).then((e) => {
              e._tag === `Failure` ? t(oe(e.cause)) : z();
            });
          }),
          (t[49] = T),
          (t[50] = f),
          (t[51] = z),
          (t[52] = n),
          (t[53] = w),
          (t[54] = r),
          (t[55] = B))
        : (B = t[55]);
      let te = B,
        V = i.bootingDevices?.filter((e) => e.threadId === r) ?? [],
        { ready: ne, busy: re } = he(i),
        H = !l && (g !== null || re || !o),
        U = o ? null : s,
        W;
      t[56] !== i.hostStatus || t[57] !== i.hostStatusDetail || t[58] !== i.hostStatuses
        ? ((W = (e) => {
            let t = i.hostStatuses[e.id],
              n = t?.detail ?? (e.kind === `local` ? i.hostStatusDetail : void 0);
            return n && (t?.status ?? i.hostStatus) === `ready`
              ? [{ hostId: e.id, label: e.label, detail: n, incompletePlatforms: me(t) }]
              : [];
          }),
          (t[56] = i.hostStatus),
          (t[57] = i.hostStatusDetail),
          (t[58] = i.hostStatuses),
          (t[59] = W))
        : (W = t[59]);
      let ie = i.hosts.flatMap(W),
        ae = i.hosts.flatMap(Ct);
      if (o && (!i.onboardingCompleted || S)) {
        let r;
        t[60] === e
          ? (r = t[61])
          : ((r = (t) => {
              t || e.onDismissSetup();
            }),
            (t[60] = e),
            (t[61] = r));
        let a;
        t[62] !== n || t[63] !== i
          ? ((a = (0, $.jsx)(X, { children: (0, $.jsx)(_e, { environmentId: n, state: i }) })),
            (t[62] = n),
            (t[63] = i),
            (t[64] = a))
          : (a = t[64]);
        let o;
        (t[65] !== e.visible || t[66] !== r || t[67] !== a
          ? ((o = (0, $.jsx)(Y, { open: e.visible, onOpenChange: r, children: a })),
            (t[65] = e.visible),
            (t[66] = r),
            (t[67] = a),
            (t[68] = o))
          : (o = t[68]),
          (F = o));
        break bb0;
      }
      ((D = J), (P = e.mode), (M = `relative flex min-h-0 flex-1 flex-col`));
      let G;
      t[69] !== n || t[70] !== u
        ? ((G = (e) =>
            (0, $.jsx)(
              Et,
              {
                label: e.label,
                detail: e.detail,
                incompletePlatforms: e.incompletePlatforms,
                onRetry: () => u({ environmentId: n, input: {} }),
              },
              `${n}\u0000${e.hostId}`,
            )),
          (t[69] = n),
          (t[70] = u),
          (t[71] = G))
        : (G = t[71]);
      let K;
      t[72] !== n || t[73] !== i
        ? ((K = (0, $.jsx)(ve, { state: i, environmentId: n })),
          (t[72] = n),
          (t[73] = i),
          (t[74] = K))
        : (K = t[74]);
      let q;
      (t[75] === _
        ? (q = t[76])
        : ((q = _ ? (0, $.jsx)(Tt, { onDismiss: () => h(null), children: _ }) : null),
          (t[75] = _),
          (t[76] = q)),
        (N = (0, $.jsxs)(`div`, {
          className: ee(
            `shrink-0 bg-background`,
            H && `absolute inset-x-0 top-0 z-10 max-h-[40%] overflow-y-auto`,
          ),
          children: [
            (0, $.jsx)(`div`, { hidden: !!l, children: ie.map(G) }),
            K,
            V.length > 0
              ? (0, $.jsxs)(`div`, {
                  role: `status`,
                  className: `border-b px-3 py-2 text-xs text-muted-foreground`,
                  children: [`Starting `, V.map(St).join(`, `), `… This can take a minute.`],
                })
              : null,
            q,
          ],
        })),
        (k = `@container relative flex min-h-0 flex-1`),
        (A =
          l && T
            ? (0, $.jsx)(
                gt,
                {
                  environmentId: n,
                  device: l,
                  hostLabel: m?.label ?? `Device host`,
                  hostKind: m?.kind,
                  hostDiagnostics: ie.find((e) => {
                    let { hostId: t } = e;
                    return t === l.hostId;
                  })?.detail,
                  visible: e.visible,
                  onFloat: L,
                  onClose: () => te(!1),
                  onPowerOff: () => te(!0),
                },
                `${n}\u0000${vt(l)}`,
              )
            : H
              ? (0, $.jsx)(Le, {
                  name: g?.name ?? `Devices`,
                  description: g
                    ? `${i.hosts.find((e) => e.id === g.hostId)?.label ?? `Device host`} · ${g.version}`
                    : ``,
                  stage: `opening`,
                  message:
                    U ??
                    (g
                      ? g.booted
                        ? `Opening device…`
                        : `Starting device…`
                      : i.hostStatus === `installing`
                        ? (i.hostStatusDetail ?? `Installing device support…`)
                        : `Finding devices…`),
                  error: U !== null,
                  children:
                    U === null
                      ? null
                      : (0, $.jsx)(j, {
                          size: `sm`,
                          variant: `outline`,
                          onClick: c,
                          children: `Retry`,
                        }),
                })
              : (0, $.jsx)(`div`, {
                  className: `scrollbar-gutter-both flex size-full flex-col overflow-y-auto px-5 py-8 text-sm text-muted-foreground`,
                  children: (0, $.jsxs)(`div`, {
                    className: ee(
                      `mx-auto flex w-full max-w-xl flex-col gap-6`,
                      v.length === 0 && `my-auto items-center text-center`,
                    ),
                    children: [
                      v.length === 0
                        ? (0, $.jsxs)($.Fragment, {
                            children: [
                              (0, $.jsx)(x, { className: `size-6 opacity-60` }),
                              (0, $.jsx)(`p`, {
                                className: `max-h-32 w-full max-w-sm overflow-y-auto whitespace-pre-line break-words`,
                                tabIndex: i.hostStatus === `failed` ? 0 : void 0,
                                children:
                                  i.hostStatus === `failed`
                                    ? (i.hostStatusDetail ?? `The device hub failed to start.`)
                                    : `No simulators or emulators were found on this environment.`,
                              }),
                            ],
                          })
                        : null,
                      ne && v.length > 0
                        ? (0, $.jsx)(`div`, {
                            className: `w-full space-y-6 text-left`,
                            children: v.map((e) =>
                              (0, $.jsxs)(
                                `section`,
                                {
                                  className: `space-y-3`,
                                  children: [
                                    (0, $.jsxs)(`div`, {
                                      className: `flex items-center gap-2 text-sm text-muted-foreground`,
                                      children: [
                                        (0, $.jsx)(x, { className: `size-4 shrink-0` }),
                                        (0, $.jsx)(`h3`, {
                                          className: `font-medium`,
                                          children: _t(e.platform),
                                        }),
                                      ],
                                    }),
                                    (0, $.jsx)(be, {
                                      children: e.devices.map((e) =>
                                        (0, $.jsxs)(
                                          `div`,
                                          {
                                            className: `flex items-center gap-3 px-3 py-3`,
                                            children: [
                                              (0, $.jsx)(`span`, {
                                                className: `grid size-8 shrink-0 place-items-center rounded-md border border-border/60`,
                                                children: (0, $.jsx)(x, { className: `size-4` }),
                                              }),
                                              (0, $.jsxs)(`div`, {
                                                className: `flex min-w-0 flex-1 flex-col`,
                                                children: [
                                                  (0, $.jsx)(`span`, {
                                                    className: `truncate text-sm font-medium text-foreground`,
                                                    children: e.name,
                                                  }),
                                                  (0, $.jsx)(`span`, {
                                                    className: `truncate text-xs text-muted-foreground`,
                                                    children: `${i.hosts.find((t) => t.id === e.hostId)?.label} · ${e.version} · ${e.booted ? `Running` : `Stopped`}`,
                                                  }),
                                                ],
                                              }),
                                              (0, $.jsxs)(j, {
                                                variant: `outline`,
                                                size: `sm`,
                                                disabled: b !== null,
                                                "aria-label": `${e.booted ? `Open` : `Start`} ${e.name}`,
                                                onClick: () => void I(vt(e)),
                                                children: [
                                                  b === vt(e)
                                                    ? (0, $.jsx)(E, { size: `xs` })
                                                    : e.booted
                                                      ? (0, $.jsx)(a, {})
                                                      : (0, $.jsx)(y, {}),
                                                  e.booted ? `Open` : `Start`,
                                                ],
                                              }),
                                            ],
                                          },
                                          vt(e),
                                        ),
                                      ),
                                    }),
                                  ],
                                },
                                e.platform,
                              ),
                            ),
                          })
                        : null,
                      ne && !ge(i) && !i.devices.some(xt) && !ae.some(bt)
                        ? (0, $.jsx)(`p`, {
                            className: `max-w-sm text-xs`,
                            children: `No Android virtual devices found. Create one in Android Studio's Device Manager, then refresh.`,
                          })
                        : null,
                      o && !re
                        ? (0, $.jsx)(j, {
                            className: v.length > 0 ? `self-start` : `self-center`,
                            variant: `outline`,
                            size: `sm`,
                            onClick: () => void u({ environmentId: n, input: {} }),
                            children: `Refresh devices`,
                          })
                        : null,
                    ],
                  }),
                })));
    }
    ((t[14] = T),
      (t[15] = f),
      (t[16] = n),
      (t[17] = S),
      (t[18] = u),
      (t[19] = o),
      (t[20] = d),
      (t[21] = _),
      (t[22] = g),
      (t[23] = b),
      (t[24] = e),
      (t[25] = c),
      (t[26] = p),
      (t[27] = i),
      (t[28] = s),
      (t[29] = r),
      (t[30] = D),
      (t[31] = k),
      (t[32] = A),
      (t[33] = M),
      (t[34] = N),
      (t[35] = P),
      (t[36] = F));
  } else
    ((D = t[30]), (k = t[31]), (A = t[32]), (M = t[33]), (N = t[34]), (P = t[35]), (F = t[36]));
  if (F !== Symbol.for(`react.early_return_sentinel`)) return F;
  let I;
  t[77] !== k || t[78] !== A
    ? ((I = (0, $.jsx)(`div`, { className: k, children: A })),
      (t[77] = k),
      (t[78] = A),
      (t[79] = I))
    : (I = t[79]);
  let L;
  t[80] !== I || t[81] !== M || t[82] !== N
    ? ((L = (0, $.jsxs)(`div`, { className: M, children: [N, I] })),
      (t[80] = I),
      (t[81] = M),
      (t[82] = N),
      (t[83] = L))
    : (L = t[83]);
  let R;
  return (
    t[84] !== D || t[85] !== L || t[86] !== P
      ? ((R = (0, $.jsx)(D, { mode: P, children: L })),
        (t[84] = D),
        (t[85] = L),
        (t[86] = P),
        (t[87] = R))
      : (R = t[87]),
    R
  );
}
function bt(e) {
  return e.platform === `android`;
}
function xt(e) {
  return e.platform === `android`;
}
function St(e) {
  return e.name;
}
function Ct(e) {
  return e.platforms.filter(wt).map((t) => ({ ...t, hostId: e.id, hostLabel: e.label }));
}
function wt(e) {
  return !e.available;
}
function Tt(e) {
  let t = (0, Q.c)(9),
    n;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = (0, $.jsx)(f, { className: `mt-1 size-3.5 shrink-0` })), (t[0] = n))
    : (n = t[0]);
  let r;
  t[1] === e.children
    ? (r = t[2])
    : ((r = (0, $.jsx)(`div`, {
        className: `max-h-32 min-w-0 flex-1 overflow-y-auto whitespace-pre-wrap break-words`,
        tabIndex: 0,
        children: e.children,
      })),
      (t[1] = e.children),
      (t[2] = r));
  let i;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, $.jsx)(C, {})), (t[3] = i))
    : (i = t[3]);
  let a;
  t[4] === e.onDismiss
    ? (a = t[5])
    : ((a = (0, $.jsx)(j, {
        size: `icon-xs`,
        variant: `ghost`,
        "aria-label": `Dismiss device error`,
        onClick: e.onDismiss,
        children: i,
      })),
      (t[4] = e.onDismiss),
      (t[5] = a));
  let o;
  return (
    t[6] !== r || t[7] !== a
      ? ((o = (0, $.jsxs)(`div`, {
          role: `alert`,
          className: `flex items-start gap-2 border-b bg-destructive/5 px-3 py-2 text-xs text-destructive`,
          children: [n, r, a],
        })),
        (t[6] = r),
        (t[7] = a),
        (t[8] = o))
      : (o = t[8]),
    o
  );
}
function Et(e) {
  let t = (0, Q.c)(47),
    [n, r] = (0, Z.useState)(!1),
    [i, a] = (0, Z.useState)(!1),
    [o, s] = (0, Z.useState)(null),
    c;
  t[0] === e.incompletePlatforms
    ? (c = t[1])
    : ((c = e.incompletePlatforms.join()), (t[0] = e.incompletePlatforms), (t[1] = c));
  let l = `${c}\u0000${e.detail}`;
  if ((o !== null && o !== l && s(null), o === l)) return null;
  let u, d, p, m, h, g, _;
  t[2] !== e.incompletePlatforms || t[3] !== e.label
    ? ((u = e.incompletePlatforms.map(Dt)),
      (g = `status`),
      (_ = `flex flex-wrap items-center gap-x-2 gap-y-0.5 border-b px-3 py-1 text-xs text-muted-foreground`),
      (m = `flex min-w-0 flex-1 basis-56 items-start gap-2`),
      t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((h = (0, $.jsx)(f, { className: `mt-px size-3.5 shrink-0 text-warning-foreground` })),
          (t[11] = h))
        : (h = t[11]),
      (d = `min-w-0`),
      (p =
        u.length > 0
          ? `${u.join(` and `)} ${u.length > 1 ? `lists` : `list`} on ${e.label} may be incomplete.`
          : `Device discovery on ${e.label} reported a warning.`),
      (t[2] = e.incompletePlatforms),
      (t[3] = e.label),
      (t[4] = u),
      (t[5] = d),
      (t[6] = p),
      (t[7] = m),
      (t[8] = h),
      (t[9] = g),
      (t[10] = _))
    : ((u = t[4]), (d = t[5]), (p = t[6]), (m = t[7]), (h = t[8]), (g = t[9]), (_ = t[10]));
  let v;
  t[12] !== d || t[13] !== p
    ? ((v = (0, $.jsx)(`span`, { className: d, children: p })),
      (t[12] = d),
      (t[13] = p),
      (t[14] = v))
    : (v = t[14]);
  let y;
  t[15] !== m || t[16] !== h || t[17] !== v
    ? ((y = (0, $.jsxs)(`span`, { className: m, children: [h, v] })),
      (t[15] = m),
      (t[16] = h),
      (t[17] = v),
      (t[18] = y))
    : (y = t[18]);
  let b;
  t[19] !== u.length || t[20] !== e || t[21] !== i
    ? ((b =
        u.length > 0
          ? (0, $.jsx)(j, {
              size: `micro`,
              variant: `ghost`,
              disabled: i,
              "aria-label": `Retry device discovery on ${e.label}`,
              onClick: () => {
                (a(!0), e.onRetry().finally(() => a(!1)));
              },
              children: i ? `Retrying…` : `Retry`,
            })
          : null),
      (t[19] = u.length),
      (t[20] = e),
      (t[21] = i),
      (t[22] = b))
    : (b = t[22]);
  let x = `Details for ${e.label}`,
    S;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, $.jsx)(j, { size: `micro`, variant: `ghost` })), (t[23] = S))
    : (S = t[23]);
  let w;
  t[24] === x
    ? (w = t[25])
    : ((w = (0, $.jsx)(H, { "aria-label": x, render: S, children: `Details` })),
      (t[24] = x),
      (t[25] = w));
  let T;
  t[26] === e.detail
    ? (T = t[27])
    : ((T = (0, $.jsx)(re, {
        side: `bottom`,
        align: `end`,
        width: `lg`,
        padding: `compact`,
        children: (0, $.jsx)(`p`, {
          className: `whitespace-pre-wrap break-words font-mono text-xs text-muted-foreground`,
          children: e.detail,
        }),
      })),
      (t[26] = e.detail),
      (t[27] = T));
  let E;
  t[28] !== n || t[29] !== w || t[30] !== T
    ? ((E = (0, $.jsxs)(U, { open: n, onOpenChange: r, children: [w, T] })),
      (t[28] = n),
      (t[29] = w),
      (t[30] = T),
      (t[31] = E))
    : (E = t[31]);
  let D = `Dismiss device warning for ${e.label}`,
    O;
  t[32] === l
    ? (O = t[33])
    : ((O = () => {
        (r(!1), s(l));
      }),
      (t[32] = l),
      (t[33] = O));
  let k;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, $.jsx)(C, {})), (t[34] = k))
    : (k = t[34]);
  let A;
  t[35] !== D || t[36] !== O
    ? ((A = (0, $.jsx)(j, {
        size: `icon-micro`,
        variant: `ghost`,
        "aria-label": D,
        onClick: O,
        children: k,
      })),
      (t[35] = D),
      (t[36] = O),
      (t[37] = A))
    : (A = t[37]);
  let M;
  t[38] !== E || t[39] !== A || t[40] !== b
    ? ((M = (0, $.jsxs)(`span`, {
        className: `ml-auto flex shrink-0 items-center gap-0.5`,
        children: [b, E, A],
      })),
      (t[38] = E),
      (t[39] = A),
      (t[40] = b),
      (t[41] = M))
    : (M = t[41]);
  let N;
  return (
    t[42] !== M || t[43] !== g || t[44] !== _ || t[45] !== y
      ? ((N = (0, $.jsxs)(`div`, { role: g, className: _, children: [y, M] })),
        (t[42] = M),
        (t[43] = g),
        (t[44] = _),
        (t[45] = y),
        (t[46] = N))
      : (N = t[46]),
    N
  );
}
function Dt(e) {
  return e === `ios` ? `iOS` : `Android`;
}
function Ot(e) {
  let t = [];
  for (let n of [`ios`, `android`]) {
    let r = e.devices
      .filter((e) => e.platform === n)
      .toSorted((e, t) => Number(t.booted) - Number(e.booted) || e.name.localeCompare(t.name));
    r.length > 0 && t.push({ platform: n, devices: r });
  }
  return t;
}
export { yt as DevicePanel };
