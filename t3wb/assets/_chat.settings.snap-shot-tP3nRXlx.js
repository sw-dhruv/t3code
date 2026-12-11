import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { t as i } from "./play-Bnl2Pyal.js";
import {
  $D as a,
  AE as o,
  Bu as s,
  Ei as ee,
  G_ as te,
  Ui as c,
  Vu as l,
  Zh as u,
  _i as d,
  eg as f,
  gi as ne,
  jh as p,
  kh as m,
  li as h,
  nv as g,
  pi as _,
  r as v,
  tv as y,
  vi as b,
  wf as x,
} from "./utils-1Y4QGQo8.js";
import { Et as re } from "./themePalette-9POlM2pJ.js";
import { n as S } from "./select-DGxPfvFj.js";
import { f as ie } from "./useTheme-DPAij3VL.js";
import { g as ae, i as C } from "./toast-C60W5nmw.js";
import { c as oe, d as w } from "./diffRendering-BHgwIAxA.js";
import { t as T } from "./FileDiff-DXPXjqUb.js";
import { f as se, p as ce } from "./useSettings-DgNTOQW4.js";
import { n as le, o as E } from "./dialog-UTxTeI0_.js";
import { a as D, i as O, n as k, r as ue, t as de } from "./wizard-BmHHpnWy.js";
import { n as A, r as j, y as M } from "./keybindings-B7FGES7l.js";
import { h as fe, m as pe } from "./Icons-CpTuGkO8.js";
import { E as me, f as N, w as he, y as P } from "./settingsSearch-CmbQxk8c.js";
import {
  G as ge,
  Jt as _e,
  L as F,
  Yt as I,
  _ as ve,
  _a as L,
  g as ye,
  h as R,
  ma as be,
} from "./workbench-B-DMPZT0.js";
import { a as xe, c as Se, i as z, s as Ce } from "./settingsLayout-B-B14cLJ.js";
import { n as we, r as Te, t as B } from "./usePermissionStatus-eAbm1jS7.js";
var V = e(t(), 1),
  Ee = n(),
  H = {
    return: `enter`,
    page_up: `pageup`,
    page_down: `pagedown`,
    left: `arrowleft`,
    right: `arrowright`,
    up: `arrowup`,
    down: `arrowdown`,
    plus: `+`,
    minus: `-`,
  };
function De(e) {
  let t = e.trim().replace(/^Press\s+/i, ``);
  if (!t) return null;
  let n = t.match(/^((?:<[^<>]+>)+)([^<>]+)$/),
    r = (n ? n[1].replace(/<([^<>]+)>/g, `$1+`) + n[2] : t).replace(
      /\b(super|win|primary)\b/gi,
      (e) => (e.toLowerCase() === `primary` ? `ctrl` : `meta`),
    );
  if (r !== `+` && r.endsWith(`+`) && !r.endsWith(`++`)) return null;
  let i = u(r);
  if (!i) return null;
  let a = H[i.key] ?? i.key;
  return a !== ` ` &&
    !/^[^\s<>]$/u.test(a) &&
    !/^(?:f(?:[1-9]|1\d|2[0-4])|enter|tab|escape|backspace|delete|insert|home|end|pageup|pagedown|arrow(?:left|right|up|down)|pause|printscreen)$/i.test(
      a,
    )
    ? null
    : { ...i, key: a };
}
function U(e, t = navigator.platform) {
  return te(e) ? y(g(e), f(t)) : j(e, t);
}
function W(e, t) {
  return e === `shift`
    ? `⇧`
    : f(t)
      ? e === `meta`
        ? `⌘`
        : e === `control`
          ? `⌃`
          : `⌥`
      : e === `meta`
        ? v(t)
          ? `⊞`
          : `Super`
        : e === `control`
          ? `Ctrl`
          : `Alt`;
}
function Oe(e, t = navigator.platform) {
  if (te(e)) {
    let n = W(g(e), t);
    return [n, n];
  }
  let n = f(t);
  return [
    ...[
      [e.ctrlKey || (e.modKey && !n), `control`],
      [e.altKey, `alt`],
      [e.shiftKey, `shift`],
      [e.metaKey || (e.modKey && n), `meta`],
    ]
      .filter(([e]) => e)
      .map(([, e]) => W(e, t)),
    A(e.key),
  ];
}
function G(e, t, n = navigator.platform) {
  return te(e) || te(t) ? te(e) && te(t) && g(e) === g(t) : M(e, n) === M(t, n);
}
function ke(e, t, n = navigator.platform) {
  if (te(e)) return null;
  let r = M(e, n);
  return t.find((e) => M(e.shortcut, n) === r)?.command ?? null;
}
function Ae(e, t) {
  return { title: e, message: t instanceof Error ? t.message : `Try again.` };
}
var K = { state: null, refreshError: null },
  q = 0,
  je = p(
    (e) => {
      e.addFinalizer(() => {
        q++;
      });
      let t = ge();
      if (!t) return K;
      let n = () =>
        void Me(e.registry, (t) => {
          e.setSelf({
            ...a(e.self(), () => K),
            refreshError: Ae(`Couldn't check capture setup`, t),
          });
        });
      return (
        window.addEventListener(`focus`, n),
        e.addFinalizer(() => window.removeEventListener(`focus`, n)),
        e.addFinalizer(
          t.onSnapShotEvent((e) => {
            e.type === `shortcut-changed` && n();
          }),
        ),
        n(),
        K
      );
    },
    (e, t) => e.setSelf(t),
  ).pipe(m(`desktop:snap-shot:state`));
async function Me(e, t) {
  let n = ge();
  if (!n) return;
  let r = ++q;
  try {
    let t = await n.getSnapShotState();
    return (r === q && e.set(je, { state: t, refreshError: null }), t);
  } catch (e) {
    r === q && t(e);
    return;
  }
}
function Ne(e) {
  if (e.mode === `portal`)
    switch (e.linuxDesktop ?? J(e)) {
      case `gnome`:
        return `GNOME`;
      case `kde`:
        return `KDE Plasma`;
      case `niri`:
        return `Niri`;
      case `hyprland`:
        return `Hyprland`;
      default:
        return;
    }
}
function J(e) {
  return e.mode === `portal`
    ? e.linuxBackend === `niri`
      ? `niri`
      : e.linuxBackend === `kde`
        ? `kde`
        : e.linuxBackend === `hyprland`
          ? `hyprland`
          : e.linuxBackend === `screenshot-portal`
            ? `portal`
            : e.linuxBackend === `picker` && e.gnomeExtension?.status === `unsupported`
              ? `picker`
              : e.linuxBackend === `gnome-extension` || e.gnomeExtension
                ? `gnome`
                : `picker`
    : `direct`;
}
function Pe(e) {
  return e.mode === `unavailable` || e.message
    ? !1
    : J(e) === `gnome`
      ? e.gnomeExtension?.status === `enabled` && e.linuxBackend === `gnome-extension`
      : J(e) === `kde`
        ? e.kdeHelper?.status === `ready`
        : J(e) !== `hyprland` || e.hyprlandHelper?.status === `ready`;
}
function Fe(e, t) {
  let n = e.macPermissions;
  return !n || (n.screenRecording && (!t || n.accessibility));
}
function Y(e) {
  let t = J(e),
    n = t === `gnome`;
  return e.message ||
    (n && e.gnomeExtension?.status === `error`) ||
    (t === `kde` && e.kdeHelper?.status === `error`) ||
    (t === `hyprland` && e.hyprlandHelper?.status === `error`)
    ? `Still unable to check access. See Advanced for help.`
    : J(e) === `picker`
      ? `Ready. You'll choose a window each time.`
      : n && e.gnomeExtension?.status === `restart-required`
        ? `Still waiting for you to sign out and back in.`
        : Pe(e)
          ? `Ready. Continue to choose your shortcut.`
          : `Not ready yet. Finish the step above.`;
}
function Ie(e, t) {
  return t || !Pe(e)
    ? !1
    : e.linuxBackend === `hyprland`
      ? !!e.shortcutActionRegistered
      : e.linuxBackend === `niri`
        ? !!e.shortcutBinding
        : e.shortcutRegistered || !!e.shortcutPending;
}
function Le(e, t = `resume`) {
  return Pe(e)
    ? t === `resume`
      ? (e.mode === `direct` && !e.shortcutRegistered) || J(e) === `picker`
        ? `access`
        : `shortcut`
      : t
    : `access`;
}
function Re(e, t) {
  return !e && !t;
}
function ze(e, t) {
  return e
    ? e.mode === `unavailable`
      ? (e.message ?? `Not supported on this platform.`)
      : t
        ? X(e, t)
        : `Turn this on to set up snapshots.`
    : `Checking snapshots…`;
}
function X(e, t) {
  return e.message
    ? `Capture needs attention`
    : e.linuxBackend === `hyprland` && e.hyprlandHelper?.status !== `ready`
      ? e.hyprlandHelper?.status === `error`
        ? `Check capture access in setup`
        : `Install the capture helper to continue`
      : J(e) === `gnome` && e.gnomeExtension?.status !== `enabled`
        ? `Set up active-window snapshots`
        : J(e) === `kde` && e.kdeHelper?.status !== `ready`
          ? e.kdeHelper?.status === `error`
            ? `Check capture access in setup`
            : `Install the capture helper to continue`
          : J(e) === `picker`
            ? `Manual capture only. You'll choose a window each time`
            : t
              ? e.shortcutPending
                ? e.linuxBackend === `hyprland`
                  ? `Connecting your shortcut…`
                  : `Waiting for shortcut permission`
                : e.shortcutVerified
                  ? `Ready to capture`
                  : (e.linuxBackend === `niri` && e.shortcutBinding) ||
                      (e.linuxBackend === `hyprland` && e.shortcutActionRegistered)
                    ? `Use your shortcut from another app`
                    : e.shortcutRegistered
                      ? e.shortcutLabel
                        ? `Ready to capture`
                        : `Shortcut saved`
                      : `Finish shortcut setup`
              : `Enable capture to continue`;
}
function Be(e) {
  return e
    ? e.linuxBackend === `hyprland`
      ? e.shortcutMessage
      : e.shortcutPending
        ? `Approve the shortcut permission prompt to continue.`
        : e.shortcutRegistered
          ? e.mode === `portal`
            ? null
            : `Shortcut saved.`
          : e.shortcutMessage
    : null;
}
function Ve(e) {
  if (!e) return `Continue setup`;
  if (Pe(e)) return `Manage capture`;
  let t = Ne(e);
  return t ? `Set up ${t} capture` : `Continue setup`;
}
function He(e, t) {
  return e?.windows
    ? !0
    : e?.macPermissions !== void 0 && Pe(e) && Fe(e, t) && e.shortcutRegistered;
}
function Ue(e) {
  if (!(e?.mode !== `portal` || e.linuxFeedbackAvailable))
    return e.linuxBackend === `hyprland`
      ? e.hyprlandHelper?.status === `ready`
        ? `Capture effects aren't available on this desktop.`
        : `Install or update the capture helper to enable effects.`
      : e.linuxBackend === `niri`
        ? `Capture effects aren't available on Niri.`
        : e.linuxBackend === `kde`
          ? e.kdeHelper?.status === `ready`
            ? `Capture effects aren't available on this desktop.`
            : `Install or update the capture helper to enable effects.`
          : e.linuxBackend === `gnome-extension`
            ? `Update the GNOME extension, then sign out and back in to enable effects.`
            : J(e) === `gnome`
              ? `Finish extension setup to enable effects.`
              : `Capture effects aren't available on this desktop.`;
}
function We(e) {
  return e?.mode === `portal` && J(e) === `picker`
    ? `Automatic capture isn't available here. Choose a window instead.`
    : `Capture a window and attach it to your current draft.`;
}
function Z(e) {
  if (
    e?.mode === `portal` &&
    (e.linuxBackend === `picker` || e.linuxBackend === `screenshot-portal`)
  )
    return `This desktop only provides a screenshot.`;
}
function Ge(e) {
  if (!e)
    return typeof window < `u` && window.desktopBridge
      ? `Update the desktop app to use snapshots.`
      : `Only available in the desktop app.`;
}
function Ke(e) {
  return e === `off` ? { snapShotPlaySound: !1 } : { snapShotPlaySound: !0, snapShotSound: e };
}
function Q() {
  let e = null;
  return {
    tryBegin() {
      return e ? null : ((e = Symbol()), e);
    },
    clear() {
      e = null;
    },
    owns(t) {
      return e === t;
    },
  };
}
var $ = e(r(), 1);
function qe(e) {
  let t = (0, Ee.c)(7),
    { shortcut: n, platform: r } = e,
    i = r === void 0 ? navigator.platform : r,
    a,
    o;
  if (t[0] !== i || t[1] !== n) {
    let e = new Map();
    ((a = I),
      (o = Oe(n, i).map((t) => {
        let n = e.get(t) ?? 0;
        return (e.set(t, n + 1), (0, $.jsx)(_e, { "aria-hidden": !0, children: t }, `${t}-${n}`));
      })),
      (t[0] = i),
      (t[1] = n),
      (t[2] = a),
      (t[3] = o));
  } else ((a = t[2]), (o = t[3]));
  let s;
  return (
    t[4] !== a || t[5] !== o
      ? ((s = (0, $.jsx)(a, { children: o })), (t[4] = a), (t[5] = o), (t[6] = s))
      : (s = t[6]),
    s
  );
}
var Je = {
    Shift: `shift`,
    Meta: `meta`,
    OS: `meta`,
    Control: `control`,
    Alt: `alt`,
    AltGraph: `alt`,
  },
  Ye = {
    shift: [`ShiftLeft`, `ShiftRight`],
    meta: [`MetaLeft`, `MetaRight`],
    control: [`ControlLeft`, `ControlRight`],
    alt: [`AltLeft`, `AltRight`],
  };
function Xe(e) {
  let t = (0, Ee.c)(43),
    {
      shortcut: n,
      shortcutLabel: r,
      disabled: i,
      allowModifierPairs: a,
      onRecord: o,
      onStart: s,
      onError: ee,
    } = e,
    l = i !== void 0 && i,
    d = a === void 0 || a,
    f;
  t[0] === Symbol.for(`react.memo_cache_sentinel`) ? ((f = ge()), (t[0] = f)) : (f = t[0]);
  let ne = f,
    p;
  t[1] !== n || t[2] !== r ? ((p = r ? De(r) : n), (t[1] = n), (t[2] = r), (t[3] = p)) : (p = t[3]);
  let m = p,
    [h, g] = (0, V.useState)(!1),
    [_] = (0, V.useState)(Q),
    v;
  t[4] === Symbol.for(`react.memo_cache_sentinel`) ? ((v = new Set()), (t[4] = v)) : (v = t[4]);
  let y = (0, V.useRef)(v),
    b;
  t[5] === _
    ? (b = t[6])
    : ((b = () => {
        (_.clear(), y.current.clear(), g(!1), ne?.setSnapShotShortcutSuppressed(!1).catch(Qe));
      }),
      (t[5] = _),
      (t[6] = b));
  let x = b,
    re;
  t[7] !== l || t[8] !== ee || t[9] !== s || t[10] !== _
    ? ((re = async () => {
        if (!ne || l) return;
        let e = _.tryBegin();
        if (e) {
          (y.current.clear(), s?.());
          try {
            (await ne.setSnapShotShortcutSuppressed(!0), _.owns(e) && g(!0));
          } catch (t) {
            let n = t;
            if (!_.owns(e)) return;
            (_.clear(), ee(n instanceof Error ? n.message : `Could not start shortcut recording.`));
          }
        }
      }),
      (t[7] = l),
      (t[8] = ee),
      (t[9] = s),
      (t[10] = _),
      (t[11] = re))
    : (re = t[11]);
  let S = re,
    ie,
    ae;
  (t[12] === _
    ? ((ie = t[13]), (ae = t[14]))
    : ((ie = () => () => {
        (_.clear(), ne?.setSnapShotShortcutSuppressed(!1).catch(Ze));
      }),
      (ae = [ne, _]),
      (t[12] = _),
      (t[13] = ie),
      (t[14] = ae)),
    (0, V.useEffect)(ie, ae));
  let C;
  t[15] !== d || t[16] !== ee || t[17] !== o || t[18] !== h || t[19] !== x
    ? ((C = (e) => {
        if (!h || e.key === `Tab` || e.repeat) return;
        if ((e.preventDefault(), e.stopPropagation(), e.key === `Escape`)) {
          x();
          return;
        }
        let t = Je[e.key];
        if (t) {
          let n = y.current;
          n.add(e.code);
          let [r, i] = Ye[t];
          if (n.has(r) && n.has(i)) {
            if (!d) {
              ee(`Add a letter, number, or function key to your shortcut.`);
              return;
            }
            (x(),
              o(
                t === `shift`
                  ? { kind: `both-shift-keys` }
                  : { kind: `modifier-pair`, modifier: t },
              ));
          }
          return;
        }
        if (!e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey) return;
        let n = he(e, navigator.platform);
        if (!n) return;
        let r = u(n);
        r && (x(), o(r));
      }),
      (t[15] = d),
      (t[16] = ee),
      (t[17] = o),
      (t[18] = h),
      (t[19] = x),
      (t[20] = C))
    : (C = t[20]);
  let oe = C,
    w = h ? `secondary` : `outline`,
    T;
  t[21] === m
    ? (T = t[22])
    : ((T = m ? `Record snapshot shortcut, currently ${U(m)}` : `Change snapshot shortcut`),
      (t[21] = m),
      (t[22] = T));
  let se;
  t[23] === S ? (se = t[24]) : ((se = () => void S()), (t[23] = S), (t[24] = se));
  let ce;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ce = (e) => y.current.delete(e.code)), (t[25] = ce))
    : (ce = t[25]);
  let le;
  t[26] !== d || t[27] !== m || t[28] !== h
    ? ((le = h
        ? `Press shortcut…`
        : m
          ? !d && te(m)
            ? `Choose shortcut`
            : (0, $.jsx)(qe, { shortcut: m })
          : `Change shortcut`),
      (t[26] = d),
      (t[27] = m),
      (t[28] = h),
      (t[29] = le))
    : (le = t[29]);
  let E;
  t[30] !== l ||
  t[31] !== oe ||
  t[32] !== h ||
  t[33] !== x ||
  t[34] !== w ||
  t[35] !== T ||
  t[36] !== se ||
  t[37] !== le
    ? ((E = (0, $.jsx)(c, {
        type: `button`,
        size: `xs`,
        variant: w,
        disabled: l,
        "aria-label": T,
        "aria-pressed": h,
        "data-keybinding-capture": ``,
        onClick: se,
        onKeyDown: oe,
        onKeyUp: ce,
        onBlur: x,
        children: le,
      })),
      (t[30] = l),
      (t[31] = oe),
      (t[32] = h),
      (t[33] = x),
      (t[34] = w),
      (t[35] = T),
      (t[36] = se),
      (t[37] = le),
      (t[38] = E))
    : (E = t[38]);
  let D;
  return (
    t[39] !== h || t[40] !== x || t[41] !== E
      ? ((D = { recording: h, stopRecording: x, input: E }),
        (t[39] = h),
        (t[40] = x),
        (t[41] = E),
        (t[42] = D))
      : (D = t[42]),
    D
  );
}
function Ze() {}
function Qe() {}
var $e = u(`Ctrl+Shift+2`);
function et(e) {
  let t = (0, Ee.c)(131),
    { state: n, disabled: r, onBusyChange: i, onSaved: a, onComplete: s } = e,
    ee = r !== void 0 && r,
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`) ? ((l = ge()), (t[0] = l)) : (l = t[0]);
  let d = l,
    f = ie(),
    { copyToClipboard: ne, isCopied: p } = ae(),
    [m, h] = (0, V.useState)(null),
    [g, _] = (0, V.useState)(null),
    [v, y] = (0, V.useState)(null),
    [b, re] = (0, V.useState)(null),
    [S, se] = (0, V.useState)(null),
    [ce, le] = (0, V.useState)(!1),
    E = ee || b !== null,
    D = m !== null && m.before !== m.after,
    O = n.linuxBackend === `niri`,
    k = O ? `Niri` : `Hyprland`,
    ue,
    de;
  if (t[1] !== S || t[2] !== m?.shortcut) {
    let e = (S ?? m?.shortcut)?.trim();
    ((de = Xe),
      (ue = e ? (u(e.replace(/super/gi, `meta`)) ?? $e) : $e),
      (t[1] = S),
      (t[2] = m?.shortcut),
      (t[3] = ue),
      (t[4] = de));
  } else ((ue = t[3]), (de = t[4]));
  let A, j, M;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = () => y(null)),
      (j = (e) => y({ message: e })),
      (M = (e) => {
        te(e) || (se(me({ ...e, ctrlKey: e.ctrlKey || e.modKey, modKey: !1 })), h(null), y(null));
      }),
      (t[5] = A),
      (t[6] = j),
      (t[7] = M))
    : ((A = t[5]), (j = t[6]), (M = t[7]));
  let fe;
  t[8] !== E || t[9] !== ue
    ? ((fe = {
        shortcut: ue,
        disabled: E,
        allowModifierPairs: !1,
        onStart: A,
        onError: j,
        onRecord: M,
      }),
      (t[8] = E),
      (t[9] = ue),
      (t[10] = fe))
    : (fe = t[10]);
  let pe = de(fe),
    N = E || pe.recording,
    he;
  t[11] !== D || t[12] !== m
    ? ((he =
        m && D
          ? w({ name: m.path, contents: m.before }, { name: m.path, contents: m.after })
          : null),
      (t[11] = D),
      (t[12] = m),
      (t[13] = he))
    : (he = t[13]);
  let P = he,
    _e;
  t[14] === i
    ? (_e = t[15])
    : ((_e = (e) => {
        (re(e), i?.(!0), y(null));
      }),
      (t[14] = i),
      (t[15] = _e));
  let F = _e,
    I;
  t[16] === i
    ? (I = t[17])
    : ((I = () => {
        (re(null), i?.(!1));
      }),
      (t[16] = i),
      (t[17] = I));
  let ve = I,
    ye;
  t[18] !== N || t[19] !== F || t[20] !== ce || t[21] !== ve || t[22] !== S
    ? ((ye = async (e, t) => {
        let n = e === void 0 ? ce : e,
          r = t === void 0 ? `install` : t;
        if (N || !d) return;
        (F(`reading`), h(null), _(null), le(n));
        let i = await x(() =>
          d.previewSnapShotConfig({
            operation: r,
            chooseFile: n,
            ...(S?.trim() ? { shortcut: S.trim() } : {}),
          }),
        );
        if (i._tag === `Success`) h(i.value);
        else {
          let e = o(i.cause);
          y({
            message: `Couldn't prepare the changes. Check Advanced for help.`,
            ...(e instanceof Error ? { detail: e.message } : {}),
          });
        }
        ve();
      }),
      (t[18] = N),
      (t[19] = F),
      (t[20] = ce),
      (t[21] = ve),
      (t[22] = S),
      (t[23] = ye))
    : (ye = t[23]);
  let R = ye,
    be;
  t[24] !== N || t[25] !== F || t[26] !== ve || t[27] !== s || t[28] !== a || t[29] !== m
    ? ((be = async () => {
        if (N || !m || !d) return;
        F(`writing`);
        let e = await x(async () => {
          let e = await d.applySnapShotConfig(m.id);
          (_(e),
            await a?.(),
            !e.warning &&
              m.operation === `install` &&
              s &&
              (C.add({
                type: `success`,
                title: `Shortcut saved`,
                description: `Use ${m.shortcut} from another app.`,
              }),
              await s()));
        });
        if (e._tag === `Failure`) {
          let t = o(e.cause);
          (y({
            message: `Couldn't save your shortcut. Review the changes and try again.`,
            ...(t instanceof Error ? { detail: t.message } : {}),
          }),
            h(null));
        }
        ve();
      }),
      (t[24] = N),
      (t[25] = F),
      (t[26] = ve),
      (t[27] = s),
      (t[28] = a),
      (t[29] = m),
      (t[30] = be))
    : (be = t[30]);
  let xe = be,
    Se;
  t[31] !== pe.input || t[32] !== g
    ? ((Se = g
        ? null
        : (0, $.jsxs)(`div`, {
            className: `flex items-center justify-between gap-3`,
            children: [(0, $.jsx)(`span`, { children: `Shortcut` }), pe.input],
          })),
      (t[31] = pe.input),
      (t[32] = g),
      (t[33] = Se))
    : (Se = t[33]);
  let z;
  t[34] === pe.recording
    ? (z = t[35])
    : ((z = pe.recording
        ? (0, $.jsx)(`p`, {
            role: `status`,
            className: `text-xs text-muted-foreground`,
            children: `Press your shortcut. Esc cancels.`,
          })
        : null),
      (t[34] = pe.recording),
      (t[35] = z));
  let Ce;
  t[36] !== N ||
  t[37] !== xe ||
  t[38] !== D ||
  t[39] !== P ||
  t[40] !== m ||
  t[41] !== R ||
  t[42] !== f ||
  t[43] !== g ||
  t[44] !== n.shortcutActionRegistered ||
  t[45] !== b
    ? ((Ce = g
        ? (0, $.jsx)(`p`, {
            role: `status`,
            children: g.warning
              ? `Saved, but the shortcut needs attention. Check Advanced for help.`
              : m?.operation === `remove`
                ? `Shortcut removed.`
                : `Use ${m?.shortcut} from another app to capture a window.`,
          })
        : m
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(`p`, {
                  className: `text-muted-foreground`,
                  children: D
                    ? m.operation === `remove`
                      ? `Review the change below to remove your shortcut.`
                      : `Review the change below, then save your shortcut.`
                    : m.operation === `remove`
                      ? `There's no capture shortcut to remove.`
                      : `This shortcut is already set up.`,
                }),
                P
                  ? (0, $.jsx)(`div`, {
                      className: `max-h-80 overflow-auto rounded-lg border text-xs`,
                      "aria-label": `Shortcut changes`,
                      children: (0, $.jsx)(T, {
                        fileDiff: P,
                        options: {
                          diffStyle: `unified`,
                          theme: oe(f),
                          overflow: `wrap`,
                          preferredHighlighter: L,
                        },
                      }),
                    })
                  : null,
                D
                  ? (0, $.jsx)(`p`, {
                      className: `text-xs text-muted-foreground`,
                      children: `Only these changes will be saved. We'll keep a backup.`,
                    })
                  : null,
                (0, $.jsxs)(`div`, {
                  className: `flex gap-2`,
                  children: [
                    D || m.operation === `install`
                      ? (0, $.jsx)(c, {
                          disabled:
                            N || (m.operation === `install` && n.shortcutActionRegistered === !1),
                          "aria-busy": b === `writing`,
                          onClick: () => void xe(),
                          children:
                            b === `writing`
                              ? `Saving…`
                              : D
                                ? m.operation === `install`
                                  ? `Save shortcut`
                                  : `Remove shortcut`
                                : `Done`,
                        })
                      : null,
                    (0, $.jsx)(c, {
                      variant: `ghost`,
                      disabled: N,
                      onClick: () => h(null),
                      children: `Cancel`,
                    }),
                  ],
                }),
              ],
            })
          : (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(`p`, {
                  className: `text-muted-foreground`,
                  children: `Allow T3 Code to read your desktop settings. You'll review any changes here before saving.`,
                }),
                (0, $.jsx)(c, {
                  disabled: N || !d,
                  "aria-busy": b === `reading`,
                  onClick: () => void R(),
                  children: b === `reading` ? `Preparing changes…` : `Review changes`,
                }),
              ],
            })),
      (t[36] = N),
      (t[37] = xe),
      (t[38] = D),
      (t[39] = P),
      (t[40] = m),
      (t[41] = R),
      (t[42] = f),
      (t[43] = g),
      (t[44] = n.shortcutActionRegistered),
      (t[45] = b),
      (t[46] = Ce))
    : (Ce = t[46]);
  let we;
  t[47] === v
    ? (we = t[48])
    : ((we = v
        ? (0, $.jsx)(`p`, { role: `alert`, className: `text-destructive`, children: v.message })
        : null),
      (t[47] = v),
      (t[48] = we));
  let Te;
  t[49] !== n.shortcutActionRegistered || t[50] !== n.shortcutMessage || t[51] !== n.shortcutPending
    ? ((Te =
        n.shortcutActionRegistered === !1 && n.shortcutMessage
          ? (0, $.jsx)(`p`, {
              role: `status`,
              className: `text-muted-foreground`,
              children: n.shortcutPending
                ? `Connecting to your desktop…`
                : `Restart T3 Code to finish connecting your shortcut.`,
            })
          : null),
      (t[49] = n.shortcutActionRegistered),
      (t[50] = n.shortcutMessage),
      (t[51] = n.shortcutPending),
      (t[52] = Te))
    : (Te = t[52]);
  let B;
  t[53] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, $.jsx)(`summary`, { className: `cursor-pointer`, children: `Advanced` })),
      (t[53] = B))
    : (B = t[53]);
  let H;
  t[54] !== v?.detail || t[55] !== g?.warning
    ? ((H =
        v?.detail || g?.warning
          ? (0, $.jsxs)(`div`, {
              className: `space-y-1`,
              children: [
                (0, $.jsx)(`p`, {
                  className: `font-medium text-foreground`,
                  children: `Troubleshooting`,
                }),
                (0, $.jsx)(`p`, { className: `break-words`, children: v?.detail ?? g?.warning }),
              ],
            })
          : null),
      (t[54] = v?.detail),
      (t[55] = g?.warning),
      (t[56] = H))
    : (H = t[56]);
  let De;
  t[57] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((De = (0, $.jsx)(`p`, {
        className: `font-medium text-foreground`,
        children: `Settings file`,
      })),
      (t[57] = De))
    : (De = t[57]);
  let U =
      m?.path ??
      n.shortcutConfigPath ??
      (O ? `~/.config/niri/config.kdl` : `~/.config/hypr/hyprland.conf`),
    W;
  t[58] === U
    ? (W = t[59])
    : ((W = (0, $.jsx)(`p`, { className: `break-all font-mono`, children: U })),
      (t[58] = U),
      (t[59] = W));
  let Oe;
  t[60] === O
    ? (Oe = t[61])
    : ((Oe = O
        ? (0, $.jsx)(`p`, { children: `T3 Code also reads any files included by this file.` })
        : null),
      (t[60] = O),
      (t[61] = Oe));
  let G;
  t[62] === m
    ? (G = t[63])
    : ((G =
        m && m.resolvedPath !== m.path
          ? (0, $.jsxs)(`p`, {
              className: `break-all`,
              children: [`Linked to `, m.resolvedPath, `. The link will be kept.`],
            })
          : null),
      (t[62] = m),
      (t[63] = G));
  let ke;
  t[64] !== W || t[65] !== Oe || t[66] !== G
    ? ((ke = (0, $.jsxs)(`div`, { className: `space-y-1`, children: [De, W, Oe, G] })),
      (t[64] = W),
      (t[65] = Oe),
      (t[66] = G),
      (t[67] = ke))
    : (ke = t[67]);
  let Ae = N || !d,
    K;
  t[68] === R ? (K = t[69]) : ((K = () => void R(!0)), (t[68] = R), (t[69] = K));
  let q;
  t[70] !== Ae || t[71] !== K
    ? ((q = (0, $.jsx)(c, {
        size: `sm`,
        variant: `outline`,
        disabled: Ae,
        onClick: K,
        children: `Choose a different file…`,
      })),
      (t[70] = Ae),
      (t[71] = K),
      (t[72] = q))
    : (q = t[72]);
  let je = N || !d,
    Me;
  t[73] !== ce || t[74] !== R
    ? ((Me = () => void R(ce, `remove`)), (t[73] = ce), (t[74] = R), (t[75] = Me))
    : (Me = t[75]);
  let Ne;
  t[76] !== je || t[77] !== Me
    ? ((Ne = (0, $.jsx)(c, {
        size: `sm`,
        variant: `ghost`,
        disabled: je,
        onClick: Me,
        children: `Remove shortcut…`,
      })),
      (t[76] = je),
      (t[77] = Me),
      (t[78] = Ne))
    : (Ne = t[78]);
  let J;
  t[79] !== N || t[80] !== R || t[81] !== g
    ? ((J = g
        ? (0, $.jsx)(c, {
            size: `sm`,
            variant: `outline`,
            disabled: N || !d,
            onClick: () => void R(),
            children: `Review changes`,
          })
        : null),
      (t[79] = N),
      (t[80] = R),
      (t[81] = g),
      (t[82] = J))
    : (J = t[82]);
  let Pe;
  t[83] !== q || t[84] !== Ne || t[85] !== J
    ? ((Pe = (0, $.jsxs)(`div`, { className: `flex flex-wrap gap-2`, children: [q, Ne, J] })),
      (t[83] = q),
      (t[84] = Ne),
      (t[85] = J),
      (t[86] = Pe))
    : (Pe = t[86]);
  let Fe = O
      ? `A custom --config or NIRI_CONFIG can change its location.`
      : `On Omarchy, use your own bindings file, not its defaults.`,
    Y;
  t[87] === Fe
    ? (Y = t[88])
    : ((Y = (0, $.jsxs)(`p`, {
        children: [`Use your desktop's shortcut settings file.`, ` `, Fe],
      })),
      (t[87] = Fe),
      (t[88] = Y));
  let Ie;
  t[89] === g
    ? (Ie = t[90])
    : ((Ie = g?.backupPath
        ? (0, $.jsxs)(`p`, { className: `break-all`, children: [`Backup: `, g.backupPath] })
        : null),
      (t[89] = g),
      (t[90] = Ie));
  let Le;
  t[91] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Le = (0, $.jsx)(`p`, {
        className: `font-medium text-foreground`,
        children: `Manual setup`,
      })),
      (t[91] = Le))
    : (Le = t[91]);
  let Re = O
      ? `Paste this inside binds { … } in your Niri config, then save.`
      : `Add this binding to your Hyprland config, then save.`,
    ze;
  t[92] === Re
    ? (ze = t[93])
    : ((ze = (0, $.jsxs)(`p`, { children: [Re, ` `, `Change the keys if needed.`] })),
      (t[92] = Re),
      (t[93] = ze));
  let X;
  t[94] === n.shortcutBinding
    ? (X = t[95])
    : ((X = (0, $.jsx)(`pre`, {
        className: `max-h-40 overflow-auto whitespace-pre-wrap break-all rounded-xl bg-muted/50 p-3`,
        children: n.shortcutBinding,
      })),
      (t[94] = n.shortcutBinding),
      (t[95] = X));
  let Be = N || !n.shortcutBinding,
    Ve;
  t[96] !== ne || t[97] !== n.shortcutBinding
    ? ((Ve = () => {
        n.shortcutBinding && ne(n.shortcutBinding);
      }),
      (t[96] = ne),
      (t[97] = n.shortcutBinding),
      (t[98] = Ve))
    : (Ve = t[98]);
  let He = p ? `Copied` : `Copy shortcut`,
    Ue;
  t[99] !== Be || t[100] !== Ve || t[101] !== He
    ? ((Ue = (0, $.jsx)(c, {
        size: `sm`,
        variant: `outline`,
        disabled: Be,
        onClick: Ve,
        children: He,
      })),
      (t[99] = Be),
      (t[100] = Ve),
      (t[101] = He),
      (t[102] = Ue))
    : (Ue = t[102]);
  let We;
  t[103] === k
    ? (We = t[104])
    : ((We = (0, $.jsxs)(`p`, {
        children: [
          `Turn capture off in T3 Code to stop it. Remove the shortcut from `,
          k,
          ` to free up the keys.`,
        ],
      })),
      (t[103] = k),
      (t[104] = We));
  let Z;
  t[105] !== n.shortcutActionRegistered || t[106] !== n.shortcutMessage
    ? ((Z =
        n.shortcutActionRegistered === !1
          ? (0, $.jsx)(`p`, { role: `status`, children: n.shortcutMessage })
          : null),
      (t[105] = n.shortcutActionRegistered),
      (t[106] = n.shortcutMessage),
      (t[107] = Z))
    : (Z = t[107]);
  let Ge;
  t[108] !== N || t[109] !== s || t[110] !== n.shortcutActionRegistered
    ? ((Ge = s
        ? (0, $.jsx)(c, {
            size: `sm`,
            variant: `outline`,
            disabled: N || n.shortcutActionRegistered === !1,
            onClick: () => void s(),
            children: `I've added the shortcut`,
          })
        : null),
      (t[108] = N),
      (t[109] = s),
      (t[110] = n.shortcutActionRegistered),
      (t[111] = Ge))
    : (Ge = t[111]);
  let Ke;
  t[112] !== H ||
  t[113] !== ke ||
  t[114] !== Pe ||
  t[115] !== Y ||
  t[116] !== Ie ||
  t[117] !== ze ||
  t[118] !== X ||
  t[119] !== Ue ||
  t[120] !== We ||
  t[121] !== Z ||
  t[122] !== Ge
    ? ((Ke = (0, $.jsxs)(`details`, {
        className: `text-xs text-muted-foreground`,
        children: [
          B,
          (0, $.jsxs)(`div`, {
            className: `mt-3 space-y-3`,
            children: [H, ke, Pe, Y, Ie, Le, ze, X, Ue, We, Z, Ge],
          }),
        ],
      })),
      (t[112] = H),
      (t[113] = ke),
      (t[114] = Pe),
      (t[115] = Y),
      (t[116] = Ie),
      (t[117] = ze),
      (t[118] = X),
      (t[119] = Ue),
      (t[120] = We),
      (t[121] = Z),
      (t[122] = Ge),
      (t[123] = Ke))
    : (Ke = t[123]);
  let Q;
  return (
    t[124] !== Se ||
    t[125] !== z ||
    t[126] !== Ce ||
    t[127] !== we ||
    t[128] !== Te ||
    t[129] !== Ke
      ? ((Q = (0, $.jsxs)(`div`, {
          className: `space-y-4 text-sm`,
          children: [Se, z, Ce, we, Te, Ke],
        })),
        (t[124] = Se),
        (t[125] = z),
        (t[126] = Ce),
        (t[127] = we),
        (t[128] = Te),
        (t[129] = Ke),
        (t[130] = Q))
      : (Q = t[130]),
    Q
  );
}
var tt = [
    { id: `access`, label: `Access` },
    { id: `shortcut`, label: `Shortcut` },
  ],
  nt = {
    "not-installed": {
      title: `Install the extension`,
      description: `The T3 Code GNOME extension lets you capture other windows and bring them into your draft. Sign out once after installing.`,
    },
    "restart-required": {
      title: `Extension installed`,
      description: `Save your work, then sign out and back in. Your setup will be waiting here.`,
    },
    "update-required": {
      title: `Update the extension`,
      description: `Install the update, then sign out and back in.`,
    },
    "extensions-disabled": {
      title: `Allow GNOME extensions`,
      description: `Open GNOME Extensions and turn on extensions, then check again.`,
    },
    disabled: {
      title: `Enable the extension`,
      description: `Enable T3 Code SnapShots to start capturing windows.`,
    },
    enabled: { title: `Capture is ready`, description: `Next, choose your shortcut.` },
    unsupported: {
      title: `Automatic capture isn't available`,
      description: `Use Take snapshot from the command palette to choose a window.`,
    },
    error: {
      title: `Couldn't set up the extension`,
      description: `Check T3 Code SnapShots in GNOME Extensions, then try again.`,
    },
  };
function rt(e) {
  let t = (0, Ee.c)(161),
    {
      state: n,
      initialStep: r,
      wasEnabled: i,
      includeAccessibility: a,
      busy: o,
      error: s,
      shortcutInput: ee,
      shortcutStatus: l,
      shortcutChanged: u,
      canSaveShortcut: d,
      onSaveShortcut: f,
      onEnable: ne,
      onAction: p,
      onRefresh: m,
      onClose: h,
      onLeaveStep: g,
    } = e,
    _;
  t[0] !== r || t[1] !== n
    ? ((_ = () => Le(n, r)), (t[0] = r), (t[1] = n), (t[2] = _))
    : (_ = t[2]);
  let [v, y] = (0, V.useState)(_),
    [b, x] = (0, V.useState)(!1),
    [re, S] = (0, V.useState)(!1),
    [ie, ae] = (0, V.useState)(!1),
    C = o || b || ie,
    oe;
  t[3] === n ? (oe = t[4]) : ((oe = J(n)), (t[3] = n), (t[4] = oe));
  let w = oe,
    T = w === `niri` || w === `hyprland`,
    se;
  t[5] === n ? (se = t[6]) : ((se = Ne(n)), (t[5] = n), (t[6] = se));
  let ce = se,
    A = n.gnomeExtension,
    j = w === `hyprland` ? n.hyprlandHelper : n.kdeHelper,
    M = w === `kde` || w === `hyprland`,
    me = w === `hyprland` ? `install-hyprland-helper` : `install-kde-helper`,
    N = w === `hyprland` ? `remove-hyprland-helper` : `remove-kde-helper`,
    he;
  t[7] === n ? (he = t[8]) : ((he = Pe(n)), (t[7] = n), (t[8] = he));
  let P = he,
    ge;
  t[9] === m
    ? (ge = t[10])
    : ((ge = async () => {
        let e = await m();
        if (!e?.macPermissions) throw Error(`Permission status unavailable`);
        return e.macPermissions;
      }),
      (t[9] = m),
      (t[10] = ge));
  let _e;
  t[11] === n.macPermissions
    ? (_e = t[12])
    : ((_e = n.macPermissions ?? { screenRecording: !1, accessibility: !1 }),
      (t[11] = n.macPermissions),
      (t[12] = _e));
  let F = B(ge, _e, !!n.macPermissions && v === `access` && !C),
    I = n.macPermissions ? F.status : void 0,
    ve;
  t[13] !== a || t[14] !== I || t[15] !== F
    ? ((ve = !I || F.isReady(a ? [`screenRecording`, `accessibility`] : [`screenRecording`])),
      (t[13] = a),
      (t[14] = I),
      (t[15] = F),
      (t[16] = ve))
    : (ve = t[16]);
  let L = ve,
    ye;
  t[17] !== u || t[18] !== n
    ? ((ye = Ie(n, u)), (t[17] = u), (t[18] = n), (t[19] = ye))
    : (ye = t[19]);
  let R = ye,
    be = A?.status === `not-installed` || A?.status === `update-required`,
    xe = A?.status === `disabled`,
    Se;
  t[20] === g
    ? (Se = t[21])
    : ((Se = (e) => {
        (g(), S(!1), y(e));
      }),
      (t[20] = g),
      (t[21] = Se));
  let z = Se,
    Ce;
  t[22] !== C || t[23] !== m
    ? ((Ce = async () => {
        if (C) return;
        (x(!0), S(!1));
        let e = await m().finally(() => x(!1));
        S(e !== void 0);
      }),
      (t[22] = C),
      (t[23] = m),
      (t[24] = Ce))
    : (Ce = t[24]);
  let H = Ce,
    De;
  t[25] !== P ||
  t[26] !== w ||
  t[27] !== A ||
  t[28] !== j?.status ||
  t[29] !== M ||
  t[30] !== I ||
  t[31] !== L ||
  t[32] !== n.message
    ? ((De =
        n.message && !I
          ? {
              title: `Let's try that again`,
              description: `Couldn't check snapshots. Try again to continue.`,
            }
          : w === `gnome` && A
            ? A.status === `enabled` && !P
              ? {
                  title: `Check capture access`,
                  description: `The extension isn't ready yet. Try again in a moment.`,
                }
              : nt[A.status]
            : M
              ? j?.status === `ready`
                ? { title: `Capture is ready`, description: `Next, choose your shortcut.` }
                : j?.status === `error`
                  ? {
                      title: `Let's fix capture access`,
                      description: `Try reinstalling the capture helper, then check again.`,
                    }
                  : {
                      title:
                        j?.status === `update-required`
                          ? `Update the capture helper`
                          : `Allow snapshots`,
                      description: `T3 Code's capture helper lets you capture other apps and return to your draft. It's included with T3 Code.`,
                    }
              : w === `niri`
                ? { title: `Capture is ready`, description: `Next, choose your shortcut.` }
                : w === `picker`
                  ? {
                      title: `Choose a window each time`,
                      description: `Your desktop doesn't support automatic capture. You'll choose the window to capture instead.`,
                    }
                  : {
                      title: `Allow snapshots`,
                      description:
                        w === `portal`
                          ? `Your desktop may ask for permission when you first capture.`
                          : I
                            ? L
                              ? `Test a snapshot of the current window. If macOS asks to bypass its window picker, choose Allow. The test image is discarded.`
                              : `Allow each permission, then continue.`
                            : `Allow access when prompted to start capturing windows.`,
                    }),
      (t[25] = P),
      (t[26] = w),
      (t[27] = A),
      (t[28] = j?.status),
      (t[29] = M),
      (t[30] = I),
      (t[31] = L),
      (t[32] = n.message),
      (t[33] = De))
    : (De = t[33]);
  let U = De,
    W = v === `access` ? U.title : `Choose your shortcut`,
    Oe =
      v === `access`
        ? U.description
        : T
          ? `Click the shortcut, then press the keys you want.`
          : n.mode === `portal`
            ? `Choose your keys, then approve the permission prompt if asked.`
            : `Use both Shift keys, or record a different shortcut.`,
    G;
  t[34] === v
    ? (G = t[35])
    : ((G = (e) => {
        let { id: t } = e;
        return t === v;
      }),
      (t[34] = v),
      (t[35] = G));
  let ke = tt.findIndex(G),
    Ae;
  t[36] !== w || t[37] !== A || t[38] !== j || t[39] !== M || t[40] !== n.message || t[41] !== v
    ? ((Ae =
        v === `access`
          ? [
              n.message,
              w === `gnome` && (A?.status === `error` || A?.status === `unsupported`)
                ? A.message
                : null,
              M && j?.status === `error` ? j.message : null,
            ]
          : []),
      (t[36] = w),
      (t[37] = A),
      (t[38] = j),
      (t[39] = M),
      (t[40] = n.message),
      (t[41] = v),
      (t[42] = Ae))
    : (Ae = t[42]);
  let K;
  t[43] !== s || t[44] !== Ae
    ? ((K = new Set([s, ...Ae].filter(ot))), (t[43] = s), (t[44] = Ae), (t[45] = K))
    : (K = t[45]);
  let q;
  t[46] === K ? (q = t[47]) : ((q = [...K]), (t[46] = K), (t[47] = q));
  let je = q,
    Me;
  t[48] !== C || t[49] !== h
    ? ((Me = (e) => {
        !e && !C && h(!1);
      }),
      (t[48] = C),
      (t[49] = h),
      (t[50] = Me))
    : (Me = t[50]);
  let Fe = !C,
    Re = ce ? `Set up snapshots for ${ce}` : `Set up snapshots`,
    ze;
  t[51] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ze = tt.map(at)), (t[51] = ze))
    : (ze = t[51]);
  let X;
  t[52] !== C || t[53] !== ke
    ? ((X = (e) => C || e > ke), (t[52] = C), (t[53] = ke), (t[54] = X))
    : (X = t[54]);
  let Be;
  t[55] !== z || t[56] !== v
    ? ((Be = (e) => {
        let t = tt[e];
        t && t.id !== v && z(t.id);
      }),
      (t[55] = z),
      (t[56] = v),
      (t[57] = Be))
    : (Be = t[57]);
  let Ve;
  t[58] !== ke || t[59] !== X || t[60] !== Be
    ? ((Ve = (0, $.jsx)(D, { steps: ze, currentStep: ke, isStepDisabled: X, onStepChange: Be })),
      (t[58] = ke),
      (t[59] = X),
      (t[60] = Be),
      (t[61] = Ve))
    : (Ve = t[61]);
  let He;
  t[62] !== Re || t[63] !== Ve
    ? ((He = (0, $.jsx)(k, { title: Re, children: Ve })), (t[62] = Re), (t[63] = Ve), (t[64] = He))
    : (He = t[64]);
  let Ue;
  t[65] === W
    ? (Ue = t[66])
    : ((Ue = (0, $.jsx)(`h3`, { className: `flex items-center gap-2 font-medium`, children: W })),
      (t[65] = W),
      (t[66] = Ue));
  let We;
  t[67] === Oe
    ? (We = t[68])
    : ((We = (0, $.jsx)(E, { children: Oe })), (t[67] = Oe), (t[68] = We));
  let Z;
  t[69] !== Ue || t[70] !== We
    ? ((Z = (0, $.jsxs)(`div`, {
        className: `space-y-2`,
        "aria-live": `polite`,
        children: [Ue, We],
      })),
      (t[69] = Ue),
      (t[70] = We),
      (t[71] = Z))
    : (Z = t[71]);
  let Ge;
  t[72] !== P ||
  t[73] !== o ||
  t[74] !== C ||
  t[75] !== re ||
  t[76] !== b ||
  t[77] !== T ||
  t[78] !== s ||
  t[79] !== j?.status ||
  t[80] !== M ||
  t[81] !== a ||
  t[82] !== me ||
  t[83] !== I ||
  t[84] !== p ||
  t[85] !== h ||
  t[86] !== m ||
  t[87] !== F ||
  t[88] !== u ||
  t[89] !== ee ||
  t[90] !== l ||
  t[91] !== n ||
  t[92] !== v
    ? ((Ge =
        v === `access`
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(`p`, {
                  role: `status`,
                  "aria-atomic": `true`,
                  className: re && !C && !s ? `text-xs text-muted-foreground` : `sr-only`,
                  children: re && !C && !s ? Y(n) : null,
                }),
                I
                  ? (0, $.jsx)(we, {
                      busy: C,
                      permissions: [
                        {
                          id: `screenRecording`,
                          icon: (0, $.jsx)(fe, { className: `size-8 shrink-0 drop-shadow-sm` }),
                          title: `Screen Recording`,
                          description: `Capture the window you're using.`,
                          granted: I.screenRecording,
                          onAllow: () => void p(`allow-screen-recording`),
                        },
                        {
                          id: `accessibility`,
                          icon: (0, $.jsx)(pe, { className: `size-8 shrink-0 drop-shadow-sm` }),
                          title: `Accessibility`,
                          description: a
                            ? `Include text and controls from the captured app.`
                            : `Optional. Include text and controls from the captured app.`,
                          granted: I.accessibility,
                          onAllow: () => void p(`allow-accessibility`),
                        },
                      ],
                    })
                  : null,
                F.error && I
                  ? (0, $.jsx)(`p`, {
                      role: `status`,
                      className: `text-xs text-muted-foreground`,
                      children: F.error,
                    })
                  : null,
                M && j?.status === `error`
                  ? (0, $.jsx)(c, {
                      size: `xs`,
                      variant: `outline`,
                      disabled: C,
                      onClick: () => void p(me),
                      children: `Reinstall helper`,
                    })
                  : null,
              ],
            })
          : T
            ? (0, $.jsx)(et, {
                state: n,
                disabled: o || b || !P,
                onBusyChange: ae,
                onSaved: m,
                onComplete: () => h(!0),
              })
            : (0, $.jsxs)(`div`, {
                className: `space-y-3`,
                children: [
                  ee,
                  l
                    ? (0, $.jsx)(`p`, {
                        className: `text-xs text-muted-foreground`,
                        role: `status`,
                        children: l,
                      })
                    : null,
                  !u &&
                  !n.shortcutRegistered &&
                  !n.shortcutPending &&
                  n.shortcutCanRetry !== !1 &&
                  !te(n.shortcut)
                    ? (0, $.jsx)(c, {
                        variant: `ghost`,
                        size: `sm`,
                        disabled: C,
                        onClick: () => void p(`retry-shortcut`),
                        children: n.mode === `portal` ? `Shortcut permissions` : `Try again`,
                      })
                    : null,
                ],
              })),
      (t[72] = P),
      (t[73] = o),
      (t[74] = C),
      (t[75] = re),
      (t[76] = b),
      (t[77] = T),
      (t[78] = s),
      (t[79] = j?.status),
      (t[80] = M),
      (t[81] = a),
      (t[82] = me),
      (t[83] = I),
      (t[84] = p),
      (t[85] = h),
      (t[86] = m),
      (t[87] = F),
      (t[88] = u),
      (t[89] = ee),
      (t[90] = l),
      (t[91] = n),
      (t[92] = v),
      (t[93] = Ge))
    : (Ge = t[93]);
  let Ke;
  t[94] !== P || t[95] !== v
    ? ((Ke =
        v === `shortcut` && !P
          ? (0, $.jsx)(`p`, {
              role: `alert`,
              className: `text-destructive`,
              children: `Capture needs attention. Go back to check access.`,
            })
          : null),
      (t[94] = P),
      (t[95] = v),
      (t[96] = Ke))
    : (Ke = t[96]);
  let Q;
  t[97] === s
    ? (Q = t[98])
    : ((Q = s
        ? (0, $.jsx)(`p`, {
            role: `alert`,
            className: `text-destructive`,
            children: `Couldn't finish this step. Try again or check Advanced for help.`,
          })
        : null),
      (t[97] = s),
      (t[98] = Q));
  let qe;
  t[99] !== w ||
  t[100] !== C ||
  t[101] !== je ||
  t[102] !== A?.status ||
  t[103] !== j?.status ||
  t[104] !== M ||
  t[105] !== p ||
  t[106] !== N ||
  t[107] !== v
    ? ((qe =
        je.length > 0 || (v === `access` && (w === `gnome` || M))
          ? (0, $.jsxs)(`details`, {
              className: `text-xs text-muted-foreground`,
              children: [
                (0, $.jsx)(`summary`, { className: `cursor-pointer`, children: `Advanced` }),
                (0, $.jsxs)(`div`, {
                  className: `mt-3 space-y-3`,
                  children: [
                    je.map(it),
                    v === `access` && (w === `gnome` || M)
                      ? (0, $.jsx)(`p`, { children: `Included with T3 Code. No download needed.` })
                      : null,
                    v === `access` && w === `gnome` && A?.status === `enabled`
                      ? (0, $.jsx)(c, {
                          size: `xs`,
                          variant: `ghost`,
                          disabled: C,
                          onClick: () => void p(`disable-extension`),
                          children: `Disable extension`,
                        })
                      : null,
                    v === `access` && M && j?.status !== `not-installed`
                      ? (0, $.jsx)(c, {
                          size: `xs`,
                          variant: `ghost`,
                          disabled: C,
                          onClick: () => void p(N),
                          children: `Remove capture helper`,
                        })
                      : null,
                  ],
                }),
              ],
            })
          : null),
      (t[99] = w),
      (t[100] = C),
      (t[101] = je),
      (t[102] = A?.status),
      (t[103] = j?.status),
      (t[104] = M),
      (t[105] = p),
      (t[106] = N),
      (t[107] = v),
      (t[108] = qe))
    : (qe = t[108]);
  let Je;
  t[109] !== Z || t[110] !== Ge || t[111] !== Ke || t[112] !== Q || t[113] !== qe
    ? ((Je = (0, $.jsx)(ue, {
        children: (0, $.jsxs)(`div`, {
          className: `space-y-4 text-sm`,
          children: [Z, Ge, Ke, Q, qe],
        }),
      })),
      (t[109] = Z),
      (t[110] = Ge),
      (t[111] = Ke),
      (t[112] = Q),
      (t[113] = qe),
      (t[114] = Je))
    : (Je = t[114]);
  let Ye;
  t[115] !== C || t[116] !== z || t[117] !== v
    ? ((Ye =
        v === `access`
          ? null
          : (0, $.jsx)(c, {
              variant: `ghost`,
              disabled: C,
              onClick: () => z(`access`),
              children: `Back`,
            })),
      (t[115] = C),
      (t[116] = z),
      (t[117] = v),
      (t[118] = Ye))
    : (Ye = t[118]);
  let Xe;
  t[119] === h ? (Xe = t[120]) : ((Xe = () => void h(!1)), (t[119] = h), (t[120] = Xe));
  let Ze = i ? `Close` : `Finish later`,
    Qe;
  t[121] !== C || t[122] !== Xe || t[123] !== Ze
    ? ((Qe = (0, $.jsx)(c, { variant: `ghost`, disabled: C, onClick: Xe, children: Ze })),
      (t[121] = C),
      (t[122] = Xe),
      (t[123] = Ze),
      (t[124] = Qe))
    : (Qe = t[124]);
  let $e;
  t[125] !== P ||
  t[126] !== w ||
  t[127] !== C ||
  t[128] !== d ||
  t[129] !== z ||
  t[130] !== H ||
  t[131] !== b ||
  t[132] !== T ||
  t[133] !== xe ||
  t[134] !== A?.status ||
  t[135] !== j?.status ||
  t[136] !== M ||
  t[137] !== be ||
  t[138] !== me ||
  t[139] !== I ||
  t[140] !== L ||
  t[141] !== p ||
  t[142] !== h ||
  t[143] !== ne ||
  t[144] !== f ||
  t[145] !== u ||
  t[146] !== R ||
  t[147] !== v
    ? (($e =
        v === `access`
          ? M && !P && j?.status !== `ready`
            ? (0, $.jsx)(c, {
                disabled: C,
                "aria-busy": C,
                onClick: () => void (j?.status === `error` ? H() : p(me)),
                children: b
                  ? `Checking…`
                  : C
                    ? `Installing…`
                    : j?.status === `error`
                      ? `Check again`
                      : j?.status === `update-required`
                        ? `Update helper`
                        : `Install helper`,
              })
            : w === `gnome` && !P && A?.status !== `enabled`
              ? (0, $.jsx)(c, {
                  disabled: C,
                  "aria-busy": b,
                  onClick: () =>
                    void (be ? p(`install-extension`) : xe ? p(`enable-extension`) : H()),
                  children: b
                    ? `Checking…`
                    : C
                      ? be
                        ? `Installing…`
                        : xe
                          ? `Enabling…`
                          : `Working…`
                      : be
                        ? A?.status === `update-required`
                          ? `Update extension`
                          : `Install extension`
                        : xe
                          ? `Enable extension`
                          : `Check again`,
                })
              : (0, $.jsx)(Te, {
                  ready: L,
                  busy: C,
                  onClick: async () => {
                    (await ne()) && z(`shortcut`);
                  },
                  children: C
                    ? `Working…`
                    : I
                      ? `Test capture and continue`
                      : w === `direct`
                        ? `Allow capture`
                        : !P && !I
                          ? `Try again`
                          : `Continue`,
                })
          : T
            ? null
            : (0, $.jsx)(c, {
                disabled: C || !P || (u ? !d : !R),
                onClick: async () => {
                  (!u || (await f())) && (await h(!0));
                },
                children: C ? `Saving…` : u ? `Save and finish` : `Done`,
              })),
      (t[125] = P),
      (t[126] = w),
      (t[127] = C),
      (t[128] = d),
      (t[129] = z),
      (t[130] = H),
      (t[131] = b),
      (t[132] = T),
      (t[133] = xe),
      (t[134] = A?.status),
      (t[135] = j?.status),
      (t[136] = M),
      (t[137] = be),
      (t[138] = me),
      (t[139] = I),
      (t[140] = L),
      (t[141] = p),
      (t[142] = h),
      (t[143] = ne),
      (t[144] = f),
      (t[145] = u),
      (t[146] = R),
      (t[147] = v),
      (t[148] = $e))
    : ($e = t[148]);
  let rt;
  t[149] !== Ye || t[150] !== Qe || t[151] !== $e
    ? ((rt = (0, $.jsxs)(de, { children: [Ye, Qe, $e] })),
      (t[149] = Ye),
      (t[150] = Qe),
      (t[151] = $e),
      (t[152] = rt))
    : (rt = t[152]);
  let st;
  t[153] !== Fe || t[154] !== He || t[155] !== Je || t[156] !== rt
    ? ((st = (0, $.jsxs)(O, { showCloseButton: Fe, children: [He, Je, rt] })),
      (t[153] = Fe),
      (t[154] = He),
      (t[155] = Je),
      (t[156] = rt),
      (t[157] = st))
    : (st = t[157]);
  let ct;
  return (
    t[158] !== Me || t[159] !== st
      ? ((ct = (0, $.jsx)(le, { open: !0, onOpenChange: Me, children: st })),
        (t[158] = Me),
        (t[159] = st),
        (t[160] = ct))
      : (ct = t[160]),
    ct
  );
}
function it(e) {
  return (0, $.jsx)(`p`, { className: `break-words`, children: e }, e);
}
function at(e) {
  return e.label;
}
function ot(e) {
  return e !== null;
}
var st = `grid grid-cols-[1fr_auto]`;
function ct() {
  let e = (0, Ee.c)(158),
    t = ce(dt),
    n = s(re),
    r;
  e[0] === Symbol.for(`react.memo_cache_sentinel`) ? ((r = ge()), (e[0] = r)) : (r = e[0]);
  let a = r,
    u = (0, V.useContext)(l),
    { state: f, refreshError: p } = s(je),
    [m, g] = (0, V.useState)(!1),
    [v, y] = (0, V.useState)(null),
    [ie] = (0, V.useState)(ye),
    [ae, oe] = (0, V.useState)(),
    w;
  e[1] !== ae || e[2] !== ie || e[3] !== f?.macPermissions
    ? ((w =
        ae === void 0
          ? f?.macPermissions && ie
            ? { initialStep: `access`, wasEnabled: ie.wasEnabled }
            : null
          : ae),
      (e[1] = ae),
      (e[2] = ie),
      (e[3] = f?.macPermissions),
      (e[4] = w))
    : (w = e[4]);
  let T = w,
    le;
  e[5] === T
    ? (le = e[6])
    : ((le = (e, t) => {
        let n = Ae(e, t);
        (y(n), T || C.add({ type: `error`, title: n.title, description: n.message }));
      }),
      (e[5] = T),
      (e[6] = le));
  let E = le,
    D;
  e[7] !== u || e[8] !== E
    ? ((D = () => Me(u, (e) => E(`Couldn't check capture setup`, e))),
      (e[7] = u),
      (e[8] = E),
      (e[9] = D))
    : (D = e[9]);
  let O = D,
    [k, ue] = (0, V.useState)(t.snapShotShortcut),
    de;
  e[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((de = { status: `idle`, availability: null }), (e[10] = de))
    : (de = e[10]);
  let [A, j] = (0, V.useState)(de),
    M = t.snapShotShortcut,
    fe;
  e[11] !== k || e[12] !== A || e[13] !== M
    ? ((fe =
        A.status === `idle` || (G(A.shortcut, k) && G(A.savedShortcut, M))
          ? A
          : { status: `idle`, availability: null }),
      (e[11] = k),
      (e[12] = A),
      (e[13] = M),
      (e[14] = fe))
    : (fe = e[14]);
  let pe = fe,
    me = (0, V.useRef)(0),
    he;
  e[15] === Symbol.for(`react.memo_cache_sentinel`) ? ((he = Ge(!!a)), (e[15] = he)) : (he = e[15]);
  let _e = he,
    F = !!a && f !== null && f.mode !== `unavailable`,
    I;
  e[16] === f ? (I = e[17]) : ((I = Ue(f)), (e[16] = f), (e[17] = I));
  let L = I,
    we = f?.linuxBackend === `niri` || f?.linuxBackend === `hyprland`,
    Te;
  e[18] !== k || e[19] !== we || e[20] !== M
    ? ((Te = !we && !G(k, M)), (e[18] = k), (e[19] = we), (e[20] = M), (e[21] = Te))
    : (Te = e[21]);
  let B = Te,
    H = B ? k : (f?.shortcut ?? M),
    De = B ? ke(k, n) : null,
    U = B && De === null && pe.availability?.available === !0,
    W = t.snapShotPlaySound ? t.snapShotSound : `off`,
    Oe = W === `off` ? `Off` : W === `soft-pop` ? `Whoosh (Default)` : `Click`,
    K;
  e[22] !== O || e[23] !== E || e[24] !== m || e[25] !== f?.macPermissions || e[26] !== T
    ? ((K = async (e) => {
        if (!a || m) return;
        (g(!0), y(null));
        let t = await x(async () => {
          (f?.macPermissions &&
            T &&
            (e === `allow-screen-recording` || e === `allow-accessibility`) &&
            ve(T.wasEnabled),
            await a.setupSnapShot(e),
            await O());
        });
        (t._tag === `Failure` &&
          E(
            e === `retry-shortcut`
              ? `Couldn't open shortcut permissions`
              : `Couldn't complete capture setup`,
            o(t.cause),
          ),
          g(!1));
      }),
      (e[22] = O),
      (e[23] = E),
      (e[24] = m),
      (e[25] = f?.macPermissions),
      (e[26] = T),
      (e[27] = K))
    : (K = e[27]);
  let q = K,
    [Ne, J] = (0, V.useState)(M);
  G(Ne, M) || (J(M), ue(M), j({ status: `idle`, availability: null }));
  let Fe;
  e[28] !== O || e[29] !== E
    ? ((Fe = async (e) => {
        y(null);
        try {
          return (await se(e), await O());
        } catch (e) {
          E(`Couldn't save capture settings`, e);
        }
      }),
      (e[28] = O),
      (e[29] = E),
      (e[30] = Fe))
    : (Fe = e[30]);
  let Y = Fe,
    Ie;
  e[31] !== E || e[32] !== Y || e[33] !== t.snapShotEnabled
    ? ((Ie = async (e) => {
        try {
          (e && t.snapShotEnabled && (await a?.requestSnapShotPermissions(!0)),
            await Y({ snapShotIncludeAccessibility: e }));
        } catch (e) {
          E(`Couldn't allow app text capture`, e);
        }
      }),
      (e[31] = E),
      (e[32] = Y),
      (e[33] = t.snapShotEnabled),
      (e[34] = Ie))
    : (Ie = e[34]);
  let X = Ie,
    Q;
  e[35] !== n || e[36] !== M
    ? ((Q = async (e) => {
        let t = (me.current += 1);
        if ((ue(e), !ke(e, n) && a)) {
          j({ status: `checking`, availability: null, shortcut: e, savedShortcut: M });
          try {
            let n = await a.checkSnapShotShortcut(e);
            t === me.current &&
              j({ status: `checked`, availability: n, shortcut: e, savedShortcut: M });
          } catch (n) {
            let r = n;
            if (t !== me.current) return;
            j({
              status: `checked`,
              shortcut: e,
              savedShortcut: M,
              availability: {
                available: !1,
                message: r instanceof Error ? r.message : `Could not check this shortcut.`,
              },
            });
          }
        }
      }),
      (e[35] = n),
      (e[36] = M),
      (e[37] = Q))
    : (Q = e[37]);
  let qe = Q,
    Je = B ? void 0 : f?.shortcutLabel,
    Ye = f?.mode !== `portal`,
    Ze;
  e[38] === qe ? (Ze = e[39]) : ((Ze = (e) => void qe(e)), (e[38] = qe), (e[39] = Ze));
  let Qe;
  e[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Qe = () => {
        ((me.current += 1), j({ status: `idle`, availability: null }));
      }),
      (e[40] = Qe))
    : (Qe = e[40]);
  let $e;
  e[41] !== k || e[42] !== M
    ? (($e = (e) =>
        j({
          status: `checked`,
          shortcut: k,
          savedShortcut: M,
          availability: { available: !1, message: e },
        })),
      (e[41] = k),
      (e[42] = M),
      (e[43] = $e))
    : ($e = e[43]);
  let et;
  e[44] !== H || e[45] !== m || e[46] !== Je || e[47] !== Ye || e[48] !== Ze || e[49] !== $e
    ? ((et = {
        shortcut: H,
        shortcutLabel: Je,
        disabled: m,
        allowModifierPairs: Ye,
        onRecord: Ze,
        onStart: Qe,
        onError: $e,
      }),
      (e[44] = H),
      (e[45] = m),
      (e[46] = Je),
      (e[47] = Ye),
      (e[48] = Ze),
      (e[49] = $e),
      (e[50] = et))
    : (et = e[50]);
  let { recording: tt, stopRecording: nt, input: it } = Xe(et),
    at = tt
      ? `Press your shortcut. Esc cancels.`
      : De
        ? `T3 Code already uses this for "${P(De)}".`
        : pe.status === `checking`
          ? `Checking shortcut…`
          : pe.availability
            ? pe.availability.available
              ? `Ready to save.`
              : pe.availability.message
            : f?.mode === `portal` && !f.shortcutLabel && te(H)
              ? `Try a shortcut such as Ctrl+Shift+2.`
              : Be(f),
    ot;
  if (
    e[51] !== O ||
    e[52] !== Y ||
    e[53] !== M ||
    e[54] !== t.snapShotEnabled ||
    e[55] !== m ||
    e[56] !== f ||
    e[57] !== nt
  ) {
    ot = async (e) => {
      let t = e === void 0 ? `resume` : e;
      f &&
        !m &&
        (nt(),
        (me.current += 1),
        ue(M),
        j({ status: `idle`, availability: null }),
        y(null),
        g(!0),
        await n(t).finally(() => g(!1)));
    };
    let n = async (e) => {
      let n = await O();
      n &&
        (n.macPermissions && (e = `access`),
        !t.snapShotEnabled && Le(n, e) !== `access` && ((n = await Y({ snapShotEnabled: !0 })), !n)
          ? oe({ initialStep: `access`, wasEnabled: !1 })
          : oe({ initialStep: Le(n, e), wasEnabled: t.snapShotEnabled }));
    };
    ((e[51] = O),
      (e[52] = Y),
      (e[53] = M),
      (e[54] = t.snapShotEnabled),
      (e[55] = m),
      (e[56] = f),
      (e[57] = nt),
      (e[58] = ot));
  } else ot = e[58];
  let ct;
  e[59] !== O ||
  e[60] !== E ||
  e[61] !== Y ||
  e[62] !== t.snapShotEnabled ||
  e[63] !== t.snapShotIncludeAccessibility ||
  e[64] !== m ||
  e[65] !== f?.macPermissions ||
  e[66] !== f?.message ||
  e[67] !== f?.mode ||
  e[68] !== T?.wasEnabled
    ? ((ct = async () => {
        if (m) return !1;
        (g(!0), y(null));
        let e = await x(async () => {
          (f?.macPermissions &&
            (ve(T?.wasEnabled ?? t.snapShotEnabled), await a?.setupSnapShot(`test-mac-capture`)),
            f?.mode === `direct` &&
              (await a?.requestSnapShotPermissions(t.snapShotIncludeAccessibility)));
          let e = t.snapShotEnabled && !f?.message ? await O() : await Y({ snapShotEnabled: !0 });
          return e !== void 0 && Pe(e);
        });
        return (
          g(!1),
          e._tag === `Success` ? e.value : (E(`Couldn't verify capture access`, o(e.cause)), !1)
        );
      }),
      (e[59] = O),
      (e[60] = E),
      (e[61] = Y),
      (e[62] = t.snapShotEnabled),
      (e[63] = t.snapShotIncludeAccessibility),
      (e[64] = m),
      (e[65] = f?.macPermissions),
      (e[66] = f?.message),
      (e[67] = f?.mode),
      (e[68] = T?.wasEnabled),
      (e[69] = ct))
    : (ct = e[69]);
  let ft = ct,
    pt;
  e[70] !== E ||
  e[71] !== Y ||
  e[72] !== t.snapShotEnabled ||
  e[73] !== m ||
  e[74] !== nt ||
  e[75] !== T
    ? ((pt = async (e) => {
        if (!T || m) return;
        g(!0);
        let n = await x(async () => {
          (t.snapShotEnabled && Re(T.wasEnabled, e) && !(await Y({ snapShotEnabled: !1 }))) ||
            (nt(), y(null), R(), oe(null));
        });
        (n._tag === `Failure` && E(`Couldn't close capture setup`, o(n.cause)), g(!1));
      }),
      (e[70] = E),
      (e[71] = Y),
      (e[72] = t.snapShotEnabled),
      (e[73] = m),
      (e[74] = nt),
      (e[75] = T),
      (e[76] = pt))
    : (pt = e[76]);
  let mt = pt,
    ht;
  e[77] !== U || e[78] !== k || e[79] !== Y || e[80] !== m
    ? ((ht = async () => {
        if (!U || m) return !1;
        g(!0);
        let e = await Y({ snapShotShortcut: k }).finally(() => g(!1));
        return !!(e?.shortcutRegistered || e?.shortcutPending);
      }),
      (e[77] = U),
      (e[78] = k),
      (e[79] = Y),
      (e[80] = m),
      (e[81] = ht))
    : (ht = e[81]);
  let gt = ht,
    _t;
  e[82] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_t = N(`snap-shot-enabled`)), (e[82] = _t))
    : (_t = e[82]);
  let vt;
  e[83] === f ? (vt = e[84]) : ((vt = We(f)), (e[83] = f), (e[84] = vt));
  let yt;
  e[85] !== p || e[86] !== t.snapShotEnabled || e[87] !== m || e[88] !== f || e[89] !== T
    ? ((yt = a
        ? m && !T
          ? `Updating capture settings…`
          : p
            ? `${p.title}. ${p.message}`
            : ze(f, t.snapShotEnabled)
        : void 0),
      (e[85] = p),
      (e[86] = t.snapShotEnabled),
      (e[87] = m),
      (e[88] = f),
      (e[89] = T),
      (e[90] = yt))
    : (yt = e[90]);
  let bt;
  e[91] !== ot ||
  e[92] !== t.snapShotEnabled ||
  e[93] !== t.snapShotIncludeAccessibility ||
  e[94] !== m ||
  e[95] !== f
    ? ((bt =
        t.snapShotEnabled && !He(f, t.snapShotIncludeAccessibility)
          ? (0, $.jsx)(c, {
              size: `xs`,
              variant: `outline`,
              disabled: m,
              onClick: () => void ot(),
              children: Ve(f),
            })
          : null),
      (e[91] = ot),
      (e[92] = t.snapShotEnabled),
      (e[93] = t.snapShotIncludeAccessibility),
      (e[94] = m),
      (e[95] = f),
      (e[96] = bt))
    : (bt = e[96]);
  let xt = t.snapShotEnabled || !!T,
    St = !F || m,
    Ct;
  e[97] !== ot || e[98] !== Y || e[99] !== f?.windows
    ? ((Ct = (e) => {
        e ? (f?.windows ? Y({ snapShotEnabled: !0 }) : ot()) : Y({ snapShotEnabled: !1 });
      }),
      (e[97] = ot),
      (e[98] = Y),
      (e[99] = f?.windows),
      (e[100] = Ct))
    : (Ct = e[100]);
  let wt;
  e[101] !== xt || e[102] !== St || e[103] !== Ct
    ? ((wt = (0, $.jsx)(be, {
        checked: xt,
        disabled: St,
        "aria-label": `Enable snapshots`,
        onCheckedChange: Ct,
      })),
      (e[101] = xt),
      (e[102] = St),
      (e[103] = Ct),
      (e[104] = wt))
    : (wt = e[104]);
  let Tt;
  e[105] !== bt || e[106] !== wt
    ? ((Tt = (0, $.jsxs)($.Fragment, { children: [bt, wt] })),
      (e[105] = bt),
      (e[106] = wt),
      (e[107] = Tt))
    : (Tt = e[107]);
  let Et;
  e[108] !== vt || e[109] !== yt || e[110] !== Tt
    ? ((Et = (0, $.jsx)(xe, { ..._t, description: vt, status: yt, control: Tt })),
      (e[108] = vt),
      (e[109] = yt),
      (e[110] = Tt),
      (e[111] = Et))
    : (Et = e[111]);
  let Dt;
  e[112] !== U ||
  e[113] !== F ||
  e[114] !== L ||
  e[115] !== we ||
  e[116] !== ot ||
  e[117] !== Y ||
  e[118] !== X ||
  e[119] !== gt ||
  e[120] !== M ||
  e[121] !== t.snapShotAnimations ||
  e[122] !== t.snapShotEnabled ||
  e[123] !== t.snapShotFlash ||
  e[124] !== t.snapShotIncludeAccessibility ||
  e[125] !== q ||
  e[126] !== m ||
  e[127] !== B ||
  e[128] !== it ||
  e[129] !== at ||
  e[130] !== Oe ||
  e[131] !== W ||
  e[132] !== f ||
  e[133] !== nt
    ? ((Dt =
        t.snapShotEnabled && F
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(xe, {
                  ...N(`snap-shot-accessibility`),
                  description: `Include text and controls when the app makes them available.`,
                  status: Z(f),
                  control: (0, $.jsx)(be, {
                    checked: !Z(f) && t.snapShotIncludeAccessibility,
                    disabled: !F || !!Z(f),
                    "aria-label": `Include app text in snapshots`,
                    onCheckedChange: (e) => void X(e),
                  }),
                }),
                (0, $.jsx)(xe, {
                  ...N(`snap-shot-shortcut`),
                  description:
                    f?.linuxBackend === `picker`
                      ? `Choose a window to capture from any app.`
                      : `Capture the window you're using without switching apps.`,
                  status: we ? void 0 : at,
                  control: we
                    ? (0, $.jsx)(c, {
                        size: `xs`,
                        variant: `outline`,
                        disabled: m,
                        onClick: () => void ot(`shortcut`),
                        children: `Change shortcut`,
                      })
                    : (0, $.jsxs)($.Fragment, {
                        children: [
                          it,
                          B
                            ? (0, $.jsxs)($.Fragment, {
                                children: [
                                  (0, $.jsx)(c, {
                                    size: `xs`,
                                    disabled: !U || m,
                                    onClick: () => void gt(),
                                    children: m ? `Saving…` : `Save`,
                                  }),
                                  (0, $.jsx)(c, {
                                    size: `xs`,
                                    variant: `ghost`,
                                    disabled: m,
                                    onClick: () => {
                                      (nt(),
                                        (me.current += 1),
                                        ue(M),
                                        j({ status: `idle`, availability: null }));
                                    },
                                    children: `Cancel`,
                                  }),
                                ],
                              })
                            : f?.mode === `portal` && f.shortcutCanRetry !== !1 && !te(M)
                              ? (0, $.jsx)(c, {
                                  size: `xs`,
                                  variant: `ghost`,
                                  disabled: m || f.shortcutPending,
                                  onClick: () => void q(`retry-shortcut`),
                                  children: `Shortcut permissions`,
                                })
                              : null,
                        ],
                      }),
                }),
                (0, $.jsx)(xe, {
                  ...N(`snap-shot-sound`),
                  description: `Choose the sound played when capture starts.`,
                  control: (0, $.jsxs)(h, {
                    children: [
                      (0, $.jsx)(ee, {
                        "aria-label": `Snapshot sound: ` + Oe,
                        render: (0, $.jsx)(S, { size: `sm` }),
                        className: `w-auto min-w-0`,
                        disabled: !F,
                        children:
                          W === `off`
                            ? `Off`
                            : W === `soft-pop`
                              ? (0, $.jsxs)($.Fragment, {
                                  children: [
                                    `Whoosh `,
                                    (0, $.jsx)(`span`, {
                                      className: `text-muted-foreground`,
                                      children: `(Default)`,
                                    }),
                                  ],
                                })
                              : `Click`,
                      }),
                      (0, $.jsx)(ne, {
                        align: `end`,
                        children: (0, $.jsxs)(d, {
                          onValueChange: (e) => void Y(Ke(e)),
                          value: W,
                          children: [
                            (0, $.jsx)(b, { closeOnClick: !0, value: `off`, children: `Off` }),
                            (0, $.jsxs)(`div`, {
                              className: st,
                              children: [
                                (0, $.jsxs)(b, {
                                  closeOnClick: !0,
                                  value: `soft-pop`,
                                  children: [
                                    `Whoosh `,
                                    (0, $.jsx)(`span`, {
                                      className: `text-muted-foreground`,
                                      children: `(Default)`,
                                    }),
                                  ],
                                }),
                                (0, $.jsx)(_, {
                                  "aria-label": `Play Whoosh`,
                                  closeOnClick: !1,
                                  onClick: ut,
                                  children: (0, $.jsx)(i, {}),
                                }),
                              ],
                            }),
                            (0, $.jsxs)(`div`, {
                              className: st,
                              children: [
                                (0, $.jsx)(b, {
                                  closeOnClick: !0,
                                  value: `camera-shutter`,
                                  children: `Click`,
                                }),
                                (0, $.jsx)(_, {
                                  "aria-label": `Play Click`,
                                  closeOnClick: !1,
                                  onClick: lt,
                                  children: (0, $.jsx)(i, {}),
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                }),
                (0, $.jsx)(xe, {
                  ...N(`snap-shot-flash`),
                  description: `Show a gentle cue on the captured window.`,
                  status: L,
                  control: (0, $.jsx)(be, {
                    checked: !L && t.snapShotFlash,
                    disabled: !F || !!L,
                    "aria-label": `Flash captured window`,
                    onCheckedChange: (e) => void Y({ snapShotFlash: e }),
                  }),
                }),
                (0, $.jsx)(xe, {
                  ...N(`snap-shot-animations`),
                  description: `Animate captured windows into your draft.`,
                  status: L,
                  control: (0, $.jsx)(be, {
                    checked: !L && t.snapShotAnimations,
                    disabled: !F || !!L,
                    "aria-label": `Animate snapshots`,
                    onCheckedChange: (e) => void Y({ snapShotAnimations: e }),
                  }),
                }),
              ],
            })
          : null),
      (e[112] = U),
      (e[113] = F),
      (e[114] = L),
      (e[115] = we),
      (e[116] = ot),
      (e[117] = Y),
      (e[118] = X),
      (e[119] = gt),
      (e[120] = M),
      (e[121] = t.snapShotAnimations),
      (e[122] = t.snapShotEnabled),
      (e[123] = t.snapShotFlash),
      (e[124] = t.snapShotIncludeAccessibility),
      (e[125] = q),
      (e[126] = m),
      (e[127] = B),
      (e[128] = it),
      (e[129] = at),
      (e[130] = Oe),
      (e[131] = W),
      (e[132] = f),
      (e[133] = nt),
      (e[134] = Dt))
    : (Dt = e[134]);
  let Ot;
  e[135] !== Et || e[136] !== Dt
    ? ((Ot = (0, $.jsx)(Ce, {
        id: `snap-shot`,
        title: `SnapShots`,
        children: (0, $.jsxs)(Se, { message: _e, children: [Et, Dt] }),
      })),
      (e[135] = Et),
      (e[136] = Dt),
      (e[137] = Ot))
    : (Ot = e[137]);
  let kt;
  e[138] !== U ||
  e[139] !== mt ||
  e[140] !== ft ||
  e[141] !== p ||
  e[142] !== O ||
  e[143] !== gt ||
  e[144] !== t.snapShotIncludeAccessibility ||
  e[145] !== q ||
  e[146] !== m ||
  e[147] !== v ||
  e[148] !== B ||
  e[149] !== it ||
  e[150] !== at ||
  e[151] !== f ||
  e[152] !== nt ||
  e[153] !== T
    ? ((kt =
        T && f
          ? (0, $.jsx)(rt, {
              state: f,
              initialStep: T.initialStep,
              wasEnabled: T.wasEnabled,
              includeAccessibility: t.snapShotIncludeAccessibility,
              busy: m,
              error: (v ?? p)?.message ?? null,
              shortcutInput: it,
              shortcutStatus: at,
              shortcutChanged: B,
              canSaveShortcut: U,
              onSaveShortcut: gt,
              onEnable: ft,
              onAction: q,
              onRefresh: O,
              onClose: mt,
              onLeaveStep: nt,
            })
          : null),
      (e[138] = U),
      (e[139] = mt),
      (e[140] = ft),
      (e[141] = p),
      (e[142] = O),
      (e[143] = gt),
      (e[144] = t.snapShotIncludeAccessibility),
      (e[145] = q),
      (e[146] = m),
      (e[147] = v),
      (e[148] = B),
      (e[149] = it),
      (e[150] = at),
      (e[151] = f),
      (e[152] = nt),
      (e[153] = T),
      (e[154] = kt))
    : (kt = e[154]);
  let At;
  return (
    e[155] !== Ot || e[156] !== kt
      ? ((At = (0, $.jsxs)(z, { children: [Ot, kt] })), (e[155] = Ot), (e[156] = kt), (e[157] = At))
      : (At = e[157]),
    At
  );
}
function lt() {
  return F(`camera-shutter`);
}
function ut() {
  return F(`soft-pop`);
}
function dt(e) {
  return {
    snapShotAnimations: e.snapShotAnimations,
    snapShotEnabled: e.snapShotEnabled,
    snapShotFlash: e.snapShotFlash,
    snapShotIncludeAccessibility: e.snapShotIncludeAccessibility,
    snapShotPlaySound: e.snapShotPlaySound,
    snapShotShortcut: e.snapShotShortcut,
    snapShotSound: e.snapShotSound,
  };
}
function ft() {
  let e = (0, Ee.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(ct, {})), (e[0] = t))
      : (t = e[0]),
    t
  );
}
export { ft as component };
