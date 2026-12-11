import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { t as i } from "./arrow-right-A0pnzTQy.js";
import { o as a, u as o } from "./wifi-off-DRDGFeHW.js";
import { t as s } from "./camera-LPBDjxKN.js";
import { n as c, t as l } from "./chevron-up-BAGflp-L.js";
import { n as u } from "./table-2-CZqIOP-o.js";
import { t as d } from "./ellipsis-vertical-BPWSBeQI.js";
import { t as f } from "./external-link-Cx0clkEV.js";
import { t as p } from "./globe-DZb8_i8h.js";
import { t as m } from "./minus-BorZXJnf.js";
import { t as h } from "./plus-J29_EOwO.js";
import { t as g } from "./radio-tower-C4orHk9N.js";
import { t as _ } from "./x-CyvehhUj.js";
import {
  $r as v,
  Au as y,
  Bu as b,
  Ci as x,
  Dl as S,
  Ei as C,
  Eu as ee,
  N as w,
  Nd as te,
  Ou as T,
  Qb as E,
  Si as D,
  Tf as O,
  Ti as ne,
  Ui as k,
  Xr as A,
  Yr as j,
  _f as re,
  _i as ie,
  ci as ae,
  di as M,
  fi as oe,
  fv as N,
  gi as P,
  l as F,
  li as I,
  ov as L,
  pi as R,
  t as z,
  vd as B,
  vi as V,
  wf as H,
  wi as se,
  xd as ce,
  xi as U,
} from "./utils-1Y4QGQo8.js";
import { Et as le } from "./themePalette-9POlM2pJ.js";
import { i as W } from "./imageCompression-RgmyQLBg.js";
import { t as G } from "./refresh-icon-tnaLTp9Y.js";
import { C as K, I as q, b as ue } from "./entities-rSoMGcP1.js";
import { i as J, v as de } from "./toast-C60W5nmw.js";
import { o as fe, r as pe } from "./session-Ccn5ptHQ.js";
import { t as me } from "./use-atom-command-BASHMMfv.js";
import { d as he } from "./rightPanelStore-BaKlQ8Wn.js";
import { n as ge, t as _e } from "./useDictationShortcut-Daseb-D-.js";
import { t as ve } from "./useStableCallback-B86gD7bj.js";
import { n as ye } from "./useNavigate-2eWU8JWM.js";
import { t as be } from "./toastHelpers-CSQRKo4F.js";
import { U as xe, V as Se } from "./PanelLayoutControls-Bp3G-RVN.js";
import { M as Ce, R as we, j as Te, r as Ee } from "./useSettings-DgNTOQW4.js";
import { D as De, p as Oe, t as ke } from "./useEnvironmentSpeechInput-CjiJmEwd.js";
import { t as Ae } from "./observeResize-CTGknFBf.js";
import { b as je, t as Me } from "./keybindings-B7FGES7l.js";
import { a as Ne, i as Pe, n as Fe, o as Ie, s as Le, t as Re } from "./preview-Bqh9oovn.js";
import {
  S as ze,
  T as Be,
  b as Ve,
  i as He,
  m as Ue,
  n as We,
  v as Ge,
  w as Ke,
  x as qe,
  y as Je,
} from "./browserDefaults-DLyKBVAi.js";
import { t as Ye } from "./preview-D_o_Yf4y.js";
import { i as Xe } from "./openFileInPreview-DSSS-nUU.js";
import { a as Ze, o as Y, r as Qe, t as $e } from "./empty-BCUCp1Xb.js";
import { a as et, i as tt, t as nt } from "./previewMiniPlayerStore-pOVJ_6F_.js";
import { n as rt, t as X } from "./discovery-list-JybmEV9E.js";
import { t as it } from "./RelativeTime-B8eymHGu.js";
import { n as at, r as ot, t as st } from "./input-group-Bcouwl94.js";
import { t as Z } from "./previewBridge-BBm6Tlk2.js";
import {
  Ci as ct,
  Di as lt,
  Ei as ut,
  Ha as dt,
  Li as ft,
  Ma as pt,
  Mi as mt,
  Ni as ht,
  Oi as gt,
  Pi as _t,
  Ti as vt,
  Vi as yt,
  ji as bt,
  wi as xt,
  zi as St,
} from "./workbench-B-DMPZT0.js";
import {
  a as Ct,
  c as wt,
  d as Tt,
  i as Et,
  l as Dt,
  n as Ot,
  o as kt,
  r as At,
  s as jt,
  u as Mt,
} from "./_chat-B0Q21MH8.js";
var Q = e(t(), 1),
  Nt = n(),
  Pt = `data:image/png;base64,`;
function Ft(e) {
  if (!e.screenshot) return { status: `none` };
  try {
    let { dataUrl: t } = e.screenshot;
    if (!t.startsWith(Pt)) return { status: `failed` };
    let n = W(t, `preview-annotation-${e.id}.png`, `image/png`);
    return n.size > 0 ? { status: `captured`, file: n } : { status: `failed` };
  } catch {
    return { status: `failed` };
  }
}
var $ = e(r(), 1);
function It(e) {
  let t = (0, Nt.c)(74),
    { threadRef: n, tabId: r, config: i, keybindings: a } = e,
    o = ye(),
    s = q(n),
    c;
  t[0] === n ? (c = t[1]) : ((c = (e) => e.getDraftThreadByRef(n)), (t[0] = n), (t[1] = c));
  let l = w(c),
    u = s?.projectId ?? l?.projectId ?? null,
    d;
  t[2] !== u || t[3] !== n.environmentId
    ? ((d = u ? B(n.environmentId, u) : null), (t[2] = u), (t[3] = n.environmentId), (t[4] = d))
    : (d = t[4]);
  let f = K(d),
    p;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = { text: ``, cursor: 0, selectionEnd: 0 }), (t[5] = p))
    : (p = t[5]);
  let m = (0, Q.useRef)(p),
    h = (0, Q.useRef)(null),
    g = (0, Q.useRef)(!1),
    _,
    v;
  (t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = () => {
        let e = () => {
          g.current = !1;
        };
        return (
          window.addEventListener(`focus`, e),
          window.addEventListener(`focusin`, e),
          () => {
            (window.removeEventListener(`focus`, e), window.removeEventListener(`focusin`, e));
          }
        );
      }),
      (v = []),
      (t[6] = _),
      (t[7] = v))
    : ((_ = t[6]), (v = t[7])),
    (0, Q.useEffect)(_, v));
  let y = n.environmentId,
    b;
  t[8] !== i.sessionId || t[9] !== r || t[10] !== n
    ? ((b = JSON.stringify([`preview-annotation`, n, r, i.sessionId])),
      (t[8] = i.sessionId),
      (t[9] = r),
      (t[10] = n),
      (t[11] = b))
    : (b = t[11]);
  let x;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = () => ({
        text: m.current.text,
        selection: { start: m.current.cursor, end: m.current.selectionEnd },
      })),
      (t[12] = x))
    : (x = t[12]);
  let S = ke({
      environmentId: y,
      projectId: u,
      projectName: f?.title,
      ownerKey: b,
      offerSetup: !1,
      readDraft: x,
      commitDraft: (e, t) => {
        ((m.current = { text: e, cursor: t.start, selectionEnd: t.end }),
          z(I.current.voiceState, { text: e, cursor: t.start }));
      },
    }),
    C;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (e) => (
        (h.current = e),
        () => {
          h.current = null;
        }
      )),
      (t[13] = C))
    : (C = t[13]);
  let ee = ve(C),
    te;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = () => g.current), (t[14] = te))
    : (te = t[14]);
  let T;
  t[15] !== a || t[16] !== S || t[17] !== ee
    ? ((T = {
        keybindings: a,
        speech: S,
        disabled: !1,
        terminalOpen: !1,
        modelPickerOpen: !1,
        previewFocus: !0,
        ownsFocus: te,
        subscribeKeys: ee,
      }),
      (t[15] = a),
      (t[16] = S),
      (t[17] = ee),
      (t[18] = T))
    : (T = t[18]);
  let E = _e(T),
    { available: D, state: O, preview: ne, freezesEditor: k, blocksSubmission: A, level: j } = S,
    re = i.sessionId,
    ie = O.phase,
    ae = O.errorAction,
    M;
  t[19] === O ? (M = t[20]) : ((M = De(O, null)), (t[19] = O), (t[20] = M));
  let oe = ne ? ne.committed + ne.tentative : null,
    N;
  t[21] !== D ||
  t[22] !== A ||
  t[23] !== i.sessionId ||
  t[24] !== k ||
  t[25] !== j ||
  t[26] !== E ||
  t[27] !== O.errorAction ||
  t[28] !== O.phase ||
  t[29] !== M.status ||
  t[30] !== oe ||
  t[31] !== r
    ? ((N = {
        tabId: r,
        sessionId: re,
        available: D,
        phase: ie,
        errorAction: ae,
        status: M.status,
        preview: oe,
        level: j,
        shortcutLabel: E,
        freezesEditor: k,
        blocksSubmission: A,
      }),
      (t[21] = D),
      (t[22] = A),
      (t[23] = i.sessionId),
      (t[24] = k),
      (t[25] = j),
      (t[26] = E),
      (t[27] = O.errorAction),
      (t[28] = O.phase),
      (t[29] = M.status),
      (t[30] = oe),
      (t[31] = r),
      (t[32] = N))
    : (N = t[32]);
  let P = N,
    F;
  t[33] !== S || t[34] !== P
    ? ((F = { speech: S, voiceState: P }), (t[33] = S), (t[34] = P), (t[35] = F))
    : (F = t[35]);
  let I = (0, Q.useRef)(F),
    L;
  (t[36] !== S || t[37] !== P
    ? ((L = () => {
        I.current = { speech: S, voiceState: P };
      }),
      (t[36] = S),
      (t[37] = P),
      (t[38] = L))
    : (L = t[38]),
    (0, Q.useEffect)(L));
  let R;
  t[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = async (e, t) => {
        try {
          await Z?.annotationVoice.update({ ...e, draft: t });
        } catch (e) {
          let t = e;
          (I.current.speech.cancel(),
            J.add({
              type: `error`,
              title: `Could not update annotation voice input`,
              description: t instanceof Error ? t.message : String(t),
            }));
        }
      }),
      (t[39] = R))
    : (R = t[39]);
  let z = ve(R),
    V;
  t[40] !== z || t[41] !== P
    ? ((V = () => {
        z(P, null);
      }),
      (t[40] = z),
      (t[41] = P),
      (t[42] = V))
    : (V = t[42]);
  let H;
  (t[43] !== z || t[44] !== P ? ((H = [z, P]), (t[43] = z), (t[44] = P), (t[45] = H)) : (H = t[45]),
    (0, Q.useEffect)(V, H));
  let se;
  t[46] !== i.sessionId || t[47] !== o || t[48] !== z || t[49] !== r
    ? ((se = () =>
        Z?.annotationVoice.onEvent((e, t) => {
          if (e !== r || t.sessionId !== i.sessionId) return;
          ((m.current = {
            text: t.text,
            cursor: Math.min(t.cursor, t.text.length),
            selectionEnd: Math.min(t.selectionEnd ?? t.cursor, t.text.length),
          }),
            (t.action === `focus` || t.action === `key` || t.action === `start`) &&
              (g.current = !0),
            t.action === `blur` && (g.current = !1));
          let n = I.current.speech;
          bb112: switch (t.action) {
            case `focus`:
            case `sync`:
              z(I.current.voiceState, null);
              break bb112;
            case `start`:
              n.start();
              break bb112;
            case `stop`:
              n.stop();
              break bb112;
            case `cancel`:
              n.cancel();
              break bb112;
            case `settings`:
              (n.cancel(), o({ to: `/settings/voice` }));
              break bb112;
            case `skip`:
              n.skipPostProcessing();
              break bb112;
            case `blur`:
              h.current?.blur();
              break bb112;
            case `key`:
              if (!t.keyboard) break bb112;
              h.current?.[t.keyboard.type](new KeyboardEvent(t.keyboard.type, t.keyboard));
          }
        })),
      (t[46] = i.sessionId),
      (t[47] = o),
      (t[48] = z),
      (t[49] = r),
      (t[50] = se))
    : (se = t[50]);
  let ce;
  (t[51] !== i.sessionId || t[52] !== o || t[53] !== z || t[54] !== r
    ? ((ce = [r, i.sessionId, z, o]),
      (t[51] = i.sessionId),
      (t[52] = o),
      (t[53] = z),
      (t[54] = r),
      (t[55] = ce))
    : (ce = t[55]),
    (0, Q.useEffect)(se, ce));
  let U, le, W;
  t[56] === S.setup
    ? ((U = t[57]), (le = t[58]), (W = t[59]))
    : ((U = () => void S.setup.download()),
      (le = () => void S.setup.cancelDownload()),
      (W = () => void S.setup.startRecording()),
      (t[56] = S.setup),
      (t[57] = U),
      (t[58] = le),
      (t[59] = W));
  let G;
  return (
    t[60] !== S.setup.downloading ||
    t[61] !== S.setup.error ||
    t[62] !== S.setup.language ||
    t[63] !== S.setup.model ||
    t[64] !== S.setup.open ||
    t[65] !== S.setup.retryCatalog ||
    t[66] !== S.setup.setOpen ||
    t[67] !== S.setup.step ||
    t[68] !== S.status ||
    t[69] !== S.transcriptionEnvironmentId ||
    t[70] !== U ||
    t[71] !== le ||
    t[72] !== W
      ? ((G = (0, $.jsx)(Oe, {
          environmentId: S.transcriptionEnvironmentId,
          open: S.setup.open,
          step: S.setup.step,
          status: S.status,
          model: S.setup.model,
          language: S.setup.language,
          downloading: S.setup.downloading,
          error: S.setup.error,
          onOpenChange: S.setup.setOpen,
          onRetryCatalog: S.setup.retryCatalog,
          onDownload: U,
          onCancelDownload: le,
          onStartRecording: W,
        })),
        (t[60] = S.setup.downloading),
        (t[61] = S.setup.error),
        (t[62] = S.setup.language),
        (t[63] = S.setup.model),
        (t[64] = S.setup.open),
        (t[65] = S.setup.retryCatalog),
        (t[66] = S.setup.setOpen),
        (t[67] = S.setup.step),
        (t[68] = S.status),
        (t[69] = S.transcriptionEnvironmentId),
        (t[70] = U),
        (t[71] = le),
        (t[72] = W),
        (t[73] = G))
      : (G = t[73]),
    G
  );
}
var Lt = () => {};
function Rt(e) {
  let t = (0, Nt.c)(89),
    {
      url: n,
      loading: r,
      canGoBack: o,
      canGoForward: c,
      refreshDisabled: l,
      inputDisabled: d,
      urlInputRef: p,
      onBack: m,
      onForward: h,
      onRefresh: g,
      onStopLoading: _,
      onSubmit: y,
      onOpenInBrowser: b,
      onCapture: x,
      captureDisabled: S,
      recording: C,
      onPictureInPicture: ee,
      pictureInPicture: w,
      pictureInPictureDisabled: te,
      onPickElement: T,
      pickActive: E,
      pickDisabled: D,
      pickDisabledReason: O,
      trailingActions: ne,
      leadingActions: re,
    } = e,
    [ie, ae] = (0, Q.useState)(n),
    [M, oe] = (0, Q.useState)(!1),
    N;
  t[0] !== ie || t[1] !== p || t[2] !== y
    ? ((N = (e) => {
        e?.preventDefault();
        let t = ie.trim();
        t.length !== 0 && (y(t), p.current?.blur());
      }),
      (t[0] = ie),
      (t[1] = p),
      (t[2] = y),
      (t[3] = N))
    : (N = t[3]);
  let P = N,
    F = o ? m : Lt,
    I = !o,
    L;
  t[4] !== F || t[5] !== I
    ? ((L = (0, $.jsx)(k, {
        variant: `ghost`,
        size: `icon-xs`,
        onClick: F,
        disabled: I,
        "aria-label": `Back`,
        type: `button`,
      })),
      (t[4] = F),
      (t[5] = I),
      (t[6] = L))
    : (L = t[6]);
  let R;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, $.jsx)(dt, {})), (t[7] = R))
    : (R = t[7]);
  let B;
  t[8] === L
    ? (B = t[9])
    : ((B = (0, $.jsx)(v, { render: L, children: R })), (t[8] = L), (t[9] = B));
  let V;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, $.jsx)(A, { children: `Back` })), (t[10] = V))
    : (V = t[10]);
  let H;
  t[11] === B
    ? (H = t[12])
    : ((H = (0, $.jsxs)(j, { children: [B, V] })), (t[11] = B), (t[12] = H));
  let se = c ? h : Lt,
    ce = !c,
    U;
  t[13] !== ce || t[14] !== se
    ? ((U = (0, $.jsx)(k, {
        variant: `ghost`,
        size: `icon-xs`,
        onClick: se,
        disabled: ce,
        "aria-label": `Forward`,
        type: `button`,
      })),
      (t[13] = ce),
      (t[14] = se),
      (t[15] = U))
    : (U = t[15]);
  let le;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((le = (0, $.jsx)(i, {})), (t[16] = le))
    : (le = t[16]);
  let W;
  t[17] === U
    ? (W = t[18])
    : ((W = (0, $.jsx)(v, { render: U, children: le })), (t[17] = U), (t[18] = W));
  let K;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = (0, $.jsx)(A, { children: `Forward` })), (t[19] = K))
    : (K = t[19]);
  let q;
  t[20] === W
    ? (q = t[21])
    : ((q = (0, $.jsxs)(j, { children: [W, K] })), (t[20] = W), (t[21] = q));
  let ue = l ? Lt : r ? _ : g,
    J = r ? `Stop` : `Refresh`,
    de;
  t[22] !== l || t[23] !== ue || t[24] !== J
    ? ((de = (0, $.jsx)(k, {
        variant: `ghost`,
        size: `icon-xs`,
        onClick: ue,
        disabled: l,
        "aria-label": J,
        type: `button`,
      })),
      (t[22] = l),
      (t[23] = ue),
      (t[24] = J),
      (t[25] = de))
    : (de = t[25]);
  let fe;
  t[26] === r ? (fe = t[27]) : ((fe = (0, $.jsx)(G, { refreshing: r })), (t[26] = r), (t[27] = fe));
  let pe;
  t[28] !== de || t[29] !== fe
    ? ((pe = (0, $.jsx)(v, { render: de, children: fe })), (t[28] = de), (t[29] = fe), (t[30] = pe))
    : (pe = t[30]);
  let me = r ? `Stop` : `Refresh`,
    he;
  t[31] === me
    ? (he = t[32])
    : ((he = (0, $.jsx)(A, { children: me })), (t[31] = me), (t[32] = he));
  let ge;
  t[33] !== pe || t[34] !== he
    ? ((ge = (0, $.jsxs)(j, { children: [pe, he] })), (t[33] = pe), (t[34] = he), (t[35] = ge))
    : (ge = t[35]);
  let _e;
  t[36] !== q || t[37] !== ge || t[38] !== H
    ? ((_e = (0, $.jsxs)(`div`, {
        className: `flex items-center gap-0.5`,
        role: `group`,
        "aria-label": `Navigation`,
        children: [H, q, ge],
      })),
      (t[36] = q),
      (t[37] = ge),
      (t[38] = H),
      (t[39] = _e))
    : (_e = t[39]);
  let ve = M ? ie : n,
    ye;
  t[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ye = (e) => ae(e.target.value)), (t[40] = ye))
    : (ye = t[40]);
  let be;
  t[41] !== p || t[42] !== n
    ? ((be = () => {
        (ae(n), oe(!0), queueMicrotask(() => p.current?.select()));
      }),
      (t[41] = p),
      (t[42] = n),
      (t[43] = be))
    : (be = t[43]);
  let xe;
  t[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((xe = () => {
        oe(!1);
      }),
      (t[44] = xe))
    : (xe = t[44]);
  let Se;
  t[45] !== p || t[46] !== P || t[47] !== n
    ? ((Se = (e) => {
        e.nativeEvent.isComposing || e.keyCode === 229
          ? e.key === `Enter` && e.preventDefault()
          : (e.key === `Enter` && P(e),
            e.key === `Escape` && (e.preventDefault(), ae(n), p.current?.blur()));
      }),
      (t[45] = p),
      (t[46] = P),
      (t[47] = n),
      (t[48] = Se))
    : (Se = t[48]);
  let Ce;
  t[49] !== d || t[50] !== p || t[51] !== ve || t[52] !== be || t[53] !== Se
    ? ((Ce = (0, $.jsx)(j, {
        children: (0, $.jsx)(v, {
          render: (0, $.jsx)(ot, {
            ref: p,
            value: ve,
            onChange: ye,
            onFocus: be,
            onBlur: xe,
            onKeyDown: Se,
            placeholder: `Search or enter URL`,
            "aria-label": `Search or enter URL`,
            "data-workspace-focus-default": !0,
            spellCheck: !1,
            disabled: d,
            "data-preview-url-input": !0,
            size: `sm`,
          }),
        }),
      })),
      (t[49] = d),
      (t[50] = p),
      (t[51] = ve),
      (t[52] = be),
      (t[53] = Se),
      (t[54] = Ce))
    : (Ce = t[54]);
  let we;
  t[55] !== M || t[56] !== b
    ? ((we =
        b && !M
          ? (0, $.jsx)(at, {
              align: `inline-end`,
              children: (0, $.jsx)(`span`, {
                className: `pointer-events-none flex opacity-0 transition-opacity focus-within:pointer-events-auto focus-within:opacity-100 group-hover/address:pointer-events-auto group-hover/address:opacity-100`,
                children: (0, $.jsxs)(j, {
                  children: [
                    (0, $.jsx)(v, {
                      render: (0, $.jsx)(k, {
                        variant: `ghost`,
                        size: `icon-xs`,
                        onClick: b,
                        "aria-label": `Open in system browser`,
                        type: `button`,
                      }),
                      children: (0, $.jsx)(f, {}),
                    }),
                    (0, $.jsx)(A, { children: `Open in system browser` }),
                  ],
                }),
              }),
            })
          : null),
      (t[55] = M),
      (t[56] = b),
      (t[57] = we))
    : (we = t[57]);
  let Te;
  t[58] !== Ce || t[59] !== we
    ? ((Te = (0, $.jsxs)(st, {
        variant: `ghost`,
        className: `group/address h-7 flex-1`,
        children: [Ce, we],
      })),
      (t[58] = Ce),
      (t[59] = we),
      (t[60] = Te))
    : (Te = t[60]);
  let Ee;
  t[61] !== T || t[62] !== E || t[63] !== D || t[64] !== O
    ? ((Ee = T
        ? (0, $.jsxs)(j, {
            children: [
              (0, $.jsx)(v, {
                render: (0, $.jsx)(k, {
                  variant: E ? `secondary` : `ghost`,
                  size: `icon-xs`,
                  onClick: T,
                  disabled: D,
                  "aria-label": E ? `Cancel annotation` : `Annotate preview`,
                  "aria-pressed": E ? `true` : `false`,
                  type: `button`,
                }),
                children: (0, $.jsx)(u, { className: z(E && `text-primary`) }),
              }),
              (0, $.jsx)(A, {
                children:
                  D && O
                    ? O
                    : E
                      ? `Cancel annotation (Esc)`
                      : `Annotate elements, regions, and drawings`,
              }),
            ],
          })
        : null),
      (t[61] = T),
      (t[62] = E),
      (t[63] = D),
      (t[64] = O),
      (t[65] = Ee))
    : (Ee = t[65]);
  let De;
  t[66] !== S || t[67] !== x || t[68] !== C
    ? ((De = x
        ? (0, $.jsxs)(j, {
            children: [
              (0, $.jsxs)(v, {
                render: (0, $.jsx)(k, {
                  variant: C ? `secondary` : `ghost`,
                  size: `icon-xs`,
                  onClick: (e) => x(e.shiftKey),
                  "aria-label": C ? `Stop recording` : `Capture screenshot`,
                  type: `button`,
                  className: `relative`,
                  disabled: S,
                }),
                children: [
                  (0, $.jsx)(s, { className: z(C && `text-destructive`) }),
                  C
                    ? (0, $.jsx)(`span`, {
                        className: `absolute right-0.5 top-0.5 size-1.5 motion-safe:animate-status-pulse rounded-full bg-destructive`,
                      })
                    : null,
                ],
              }),
              (0, $.jsx)(A, {
                children: C ? `Stop recording` : `Screenshot · Shift-click to record`,
              }),
            ],
          })
        : null),
      (t[66] = S),
      (t[67] = x),
      (t[68] = C),
      (t[69] = De))
    : (De = t[69]);
  let Oe;
  t[70] !== ee || t[71] !== w || t[72] !== te
    ? ((Oe = ee
        ? (0, $.jsxs)(j, {
            children: [
              (0, $.jsx)(v, {
                render: (0, $.jsx)(k, {
                  variant: w ? `secondary` : `ghost`,
                  size: `icon-xs`,
                  onClick: ee,
                  "aria-label": w ? `Close floating preview` : `Float preview over chat`,
                  "aria-pressed": w ? `true` : `false`,
                  type: `button`,
                  disabled: te,
                }),
                children: (0, $.jsx)(a, { className: z(w && `text-primary`) }),
              }),
              (0, $.jsx)(A, { children: w ? `Close floating preview` : `Float preview over chat` }),
            ],
          })
        : null),
      (t[70] = ee),
      (t[71] = w),
      (t[72] = te),
      (t[73] = Oe))
    : (Oe = t[73]);
  let ke;
  t[74] !== re ||
  t[75] !== P ||
  t[76] !== _e ||
  t[77] !== Te ||
  t[78] !== Ee ||
  t[79] !== De ||
  t[80] !== Oe ||
  t[81] !== ne
    ? ((ke = (0, $.jsxs)(`form`, {
        onSubmit: P,
        className: `flex h-10 min-h-10 shrink-0 items-center gap-1 border-b border-border/60 bg-background px-2 in-data-[preview-panel-mode=inline]:mb-3 in-data-[preview-panel-mode=inline]:h-7 in-data-[preview-panel-mode=inline]:min-h-7 in-data-[preview-panel-mode=inline]:border-b-transparent`,
        "data-surface-subheader": !0,
        children: [_e, re, Te, Ee, De, Oe, ne],
      })),
      (t[74] = re),
      (t[75] = P),
      (t[76] = _e),
      (t[77] = Te),
      (t[78] = Ee),
      (t[79] = De),
      (t[80] = Oe),
      (t[81] = ne),
      (t[82] = ke))
    : (ke = t[82]);
  let Ae;
  t[83] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ae = { boxShadow: `0 0 6px 1px var(--color-ring)` }), (t[83] = Ae))
    : (Ae = t[83]);
  let je;
  t[84] === r
    ? (je = t[85])
    : ((je = (0, $.jsx)(`div`, {
        "aria-hidden": !0,
        "data-loading": r,
        className: `preview-loading-progress pointer-events-none absolute bottom-0 left-0 z-10 h-0.5 w-full origin-left rounded-r-full bg-primary`,
        style: Ae,
      })),
      (t[84] = r),
      (t[85] = je));
  let Me;
  return (
    t[86] !== ke || t[87] !== je
      ? ((Me = (0, $.jsxs)(`div`, { className: `relative`, children: [ke, je] })),
        (t[86] = ke),
        (t[87] = je),
        (t[88] = Me))
      : (Me = t[88]),
    Me
  );
}
function zt(e) {
  let t = (0, Nt.c)(10),
    { threadRef: n, server: r, onOpen: i } = e,
    a;
  t[0] === r ? (a = t[1]) : ((a = Bt(r)), (t[0] = r), (t[1] = a));
  let o = a,
    s;
  t[2] !== r.requestedUrl || t[3] !== n
    ? ((s = (0, $.jsx)(Se, { threadRef: n, url: r.requestedUrl })),
      (t[2] = r.requestedUrl),
      (t[3] = n),
      (t[4] = s))
    : (s = t[4]);
  let c = `${r.host}:${r.port}`,
    l;
  return (
    t[5] !== i || t[6] !== o || t[7] !== s || t[8] !== c
      ? ((l = (0, $.jsx)(rt, { onClick: i, icon: s, title: o, description: c })),
        (t[5] = i),
        (t[6] = o),
        (t[7] = s),
        (t[8] = c),
        (t[9] = l))
      : (l = t[9]),
    l
  );
}
function Bt(e) {
  return e.processName ? e.processName : `Listening`;
}
function Vt(e) {
  let t = (0, Nt.c)(26),
    { threadRef: n, entry: r, onOpen: i, onRemove: a } = e,
    o;
  t[0] === r.url ? (o = t[1]) : ((o = new URL(r.url)), (t[0] = r.url), (t[1] = o));
  let s = o,
    c = s.pathname === `/` ? `` : s.pathname,
    l = `${s.host}${c}${s.search}${s.hash}`,
    u;
  t[2] === r.lastVisitedAt
    ? (u = t[3])
    : ((u = Ve(r.lastVisitedAt)
        ? (0, $.jsx)(it, { timestamp: new Date(r.lastVisitedAt).toISOString() })
        : null),
      (t[2] = r.lastVisitedAt),
      (t[3] = u));
  let d = u,
    f;
  t[4] !== r.url || t[5] !== n
    ? ((f = (0, $.jsx)(Se, { threadRef: n, url: r.url })), (t[4] = r.url), (t[5] = n), (t[6] = f))
    : (f = t[6]);
  let p = r.title ?? l,
    m;
  t[7] === p
    ? (m = t[8])
    : ((m = (0, $.jsx)(`span`, {
        className: `truncate text-sm font-medium text-foreground`,
        children: p,
      })),
      (t[7] = p),
      (t[8] = m));
  let h = r.title ? `${l} · ` : ``,
    g;
  t[9] !== h || t[10] !== d
    ? ((g = (0, $.jsxs)(`span`, {
        className: `truncate text-xs text-muted-foreground`,
        children: [h, d],
      })),
      (t[9] = h),
      (t[10] = d),
      (t[11] = g))
    : (g = t[11]);
  let v;
  t[12] !== m || t[13] !== g
    ? ((v = (0, $.jsxs)(`div`, { className: `flex min-w-0 flex-1 flex-col`, children: [m, g] })),
      (t[12] = m),
      (t[13] = g),
      (t[14] = v))
    : (v = t[14]);
  let y;
  t[15] !== i || t[16] !== f || t[17] !== v
    ? ((y = (0, $.jsxs)(`button`, {
        type: `button`,
        onClick: i,
        className: `flex w-full items-center gap-3 px-3 py-3 pr-10 text-left hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring`,
        children: [f, v],
      })),
      (t[15] = i),
      (t[16] = f),
      (t[17] = v),
      (t[18] = y))
    : (y = t[18]);
  let b = `Remove ${l} from history`,
    x;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, $.jsx)(_, { className: `size-3.5` })), (t[19] = x))
    : (x = t[19]);
  let S;
  t[20] !== a || t[21] !== b
    ? ((S = (0, $.jsx)(`button`, {
        type: `button`,
        "aria-label": b,
        onClick: a,
        className: `absolute right-3 rounded p-1 text-muted-foreground opacity-0 hover:bg-accent hover:text-foreground focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring group-hover:opacity-100`,
        children: x,
      })),
      (t[20] = a),
      (t[21] = b),
      (t[22] = S))
    : (S = t[22]);
  let C;
  return (
    t[23] !== S || t[24] !== y
      ? ((C = (0, $.jsxs)(`div`, {
          className: `group relative flex w-full items-center`,
          children: [y, S],
        })),
        (t[23] = S),
        (t[24] = y),
        (t[25] = C))
      : (C = t[25]),
    C
  );
}
function Ht(e) {
  let t = (0, Nt.c)(9),
    n = jt(e.environmentId, e.configuredUrls),
    r;
  if (
    t[0] !== e.configuredUrls ||
    t[1] !== e.environmentId ||
    t[2] !== n.configuredUrlProbing ||
    t[3] !== n.servers
  ) {
    let i;
    t[5] === e.environmentId
      ? (i = t[6])
      : ((i = (t) => ({ ...t, url: Be(e.environmentId, t.url), requestedUrl: t.url })),
        (t[5] = e.environmentId),
        (t[6] = i));
    let a;
    (t[7] === e.configuredUrls
      ? (a = t[8])
      : ((a = e.configuredUrls ?? []), (t[7] = e.configuredUrls), (t[8] = a)),
      (r = Ut({
        scanner: n.servers.map(i),
        configuredUrls: a,
        configuredUrlProbing: n.configuredUrlProbing,
      })),
      (t[0] = e.configuredUrls),
      (t[1] = e.environmentId),
      (t[2] = n.configuredUrlProbing),
      (t[3] = n.servers),
      (t[4] = r));
  } else r = t[4];
  return r;
}
function Ut(e) {
  let t = new Map();
  for (let n of e.configuredUrls) {
    let e = Gt(n);
    if (!e) continue;
    let r = Wt(e.host, e.port);
    t.has(r) || t.set(r, e);
  }
  let n = [];
  for (let r of e.scanner) {
    let i = Wt(r.host, r.port),
      a = t.get(i);
    n.push({
      ...r,
      requestedUrl: a && e.configuredUrlProbing === !1 ? a.url : r.requestedUrl,
      source: a ? `configured` : `scanner`,
    });
  }
  return n.toSorted((e, t) => {
    let n = { configured: 0, scanner: 1 };
    return n[e.source] === n[t.source] ? e.port - t.port : n[e.source] - n[t.source];
  });
}
function Wt(e, t) {
  let n = e.toLowerCase();
  return `${Re(n) ? `loopback` : n}:${t}`;
}
function Gt(e) {
  try {
    let t = new URL(e);
    if ((t.protocol !== `http:` && t.protocol !== `https:`) || !Re(t.hostname)) return null;
    let n = t.port ? Number.parseInt(t.port, 10) : t.protocol === `http:` ? 80 : 443;
    return !Number.isFinite(n) || n <= 0 ? null : { host: t.hostname, port: n, url: t.href };
  } catch {
    return null;
  }
}
function Kt(e) {
  let t = (0, Nt.c)(24),
    {
      threadRef: n,
      environmentId: r,
      configuredUrls: i,
      recentEntries: a,
      onRemoveRecent: s,
      onOpenUrl: c,
    } = e,
    l;
  t[0] !== i || t[1] !== r
    ? ((l = { environmentId: r, configuredUrls: i }), (t[0] = i), (t[1] = r), (t[2] = l))
    : (l = t[2]);
  let u = Ht(l),
    d,
    f,
    m,
    h;
  if (t[3] !== c || t[4] !== s || t[5] !== a || t[6] !== u.length || t[7] !== n) {
    h = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = a.filter(qt).slice(0, 8);
      if (u.length === 0 && e.length === 0) {
        let e;
        (t[12] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsxs)($e, {
              children: [
                (0, $.jsx)(Ze, {
                  variant: `icon`,
                  children: (0, $.jsx)(p, { className: `size-4.5 text-muted-foreground` }),
                }),
                (0, $.jsx)(Y, { children: `No preview yet` }),
                (0, $.jsx)(Qe, {
                  children: `Type a URL above, or run a dev script. Local servers this thread starts will show up here automatically.`,
                }),
              ],
            })),
            (t[12] = e))
          : (e = t[12]),
          (h = e));
        break bb0;
      }
      ((m = `scrollbar-gutter-both flex h-full min-h-0 overflow-y-auto px-5 py-8`),
        (d = `mx-auto flex w-full max-w-xl flex-col gap-6`),
        (f =
          e.length > 0
            ? (0, $.jsxs)(`div`, {
                className: `flex flex-col gap-3`,
                children: [
                  (0, $.jsxs)(`div`, {
                    className: `flex items-center gap-2 text-sm text-muted-foreground`,
                    children: [
                      (0, $.jsx)(o, { className: `size-4 shrink-0` }),
                      (0, $.jsx)(`h2`, { className: `font-medium`, children: `Recently used` }),
                    ],
                  }),
                  (0, $.jsx)(X, {
                    children: e.map((e) =>
                      (0, $.jsx)(
                        Vt,
                        {
                          threadRef: n,
                          entry: e,
                          onOpen: () => c(e.url),
                          onRemove: () => s(e.url),
                        },
                        e.url,
                      ),
                    ),
                  }),
                ],
              })
            : null));
    }
    ((t[3] = c),
      (t[4] = s),
      (t[5] = a),
      (t[6] = u.length),
      (t[7] = n),
      (t[8] = d),
      (t[9] = f),
      (t[10] = m),
      (t[11] = h));
  } else ((d = t[8]), (f = t[9]), (m = t[10]), (h = t[11]));
  if (h !== Symbol.for(`react.early_return_sentinel`)) return h;
  let _;
  t[13] !== c || t[14] !== u || t[15] !== n
    ? ((_ =
        u.length > 0
          ? (0, $.jsxs)(`div`, {
              className: `flex flex-col gap-3`,
              children: [
                (0, $.jsxs)(`div`, {
                  className: `flex items-center gap-2 text-sm text-muted-foreground`,
                  children: [
                    (0, $.jsx)(g, { className: `size-4 shrink-0` }),
                    (0, $.jsx)(`h2`, { className: `font-medium`, children: `Local servers` }),
                  ],
                }),
                (0, $.jsx)(X, {
                  children: u.map((e) =>
                    (0, $.jsx)(
                      zt,
                      { threadRef: n, server: e, onOpen: () => c(e.requestedUrl) },
                      `${e.host}:${e.port}`,
                    ),
                  ),
                }),
                (0, $.jsx)(`p`, {
                  className: `px-1 text-xs text-muted-foreground`,
                  children: `Select a live local server to open it in this browser tab.`,
                }),
              ],
            })
          : null),
      (t[13] = c),
      (t[14] = u),
      (t[15] = n),
      (t[16] = _))
    : (_ = t[16]);
  let v;
  t[17] !== d || t[18] !== f || t[19] !== _
    ? ((v = (0, $.jsxs)(`div`, { className: d, children: [f, _] })),
      (t[17] = d),
      (t[18] = f),
      (t[19] = _),
      (t[20] = v))
    : (v = t[20]);
  let y;
  return (
    t[21] !== m || t[22] !== v
      ? ((y = (0, $.jsx)(`div`, { className: m, children: v })),
        (t[21] = m),
        (t[22] = v),
        (t[23] = y))
      : (y = t[23]),
    y
  );
}
function qt(e) {
  return S(e.url) !== null;
}
var Jt = [
    { value: `system`, label: `System` },
    { value: `light`, label: `Light` },
    { value: `dark`, label: `Dark` },
  ],
  Yt = () => {
    let e = (0, Nt.c)(1),
      t;
    return (
      e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, $.jsxs)(j, {
            children: [
              (0, $.jsx)(v, {
                render: (0, $.jsx)(C, {
                  render: (0, $.jsx)(k, {
                    variant: `ghost`,
                    size: `icon-xs`,
                    type: `button`,
                    "aria-label": `Preview menu`,
                  }),
                }),
                children: (0, $.jsx)(d, {}),
              }),
              (0, $.jsx)(A, { children: `More` }),
            ],
          })),
          (e[0] = t))
        : (t = e[0]),
      t
    );
  };
function Xt(e) {
  let t = (0, Nt.c)(79),
    {
      enabled: n,
      actions: r,
      zoomFactor: i,
      colorScheme: a,
      deviceToolbarVisible: o,
      onToggleDeviceToolbar: s,
      nativePictureInPicture: c,
      profileName: l,
      findShortcutLabel: u,
      move: d,
    } = e,
    f;
  t[0] === i ? (f = t[1]) : ((f = Math.round(i * 100)), (t[0] = i), (t[1] = f));
  let p = `${f}%`,
    g = !n,
    _;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, $.jsx)(Yt, {})), (t[2] = _))
    : (_ = t[2]);
  let v;
  t[3] !== r.find || t[4] !== g || t[5] !== u
    ? ((v = r.find
        ? (0, $.jsxs)(R, {
            onClick: r.find,
            disabled: g,
            children: [`Find on page`, u ? (0, $.jsx)(D, { children: u }) : null],
          })
        : null),
      (t[3] = r.find),
      (t[4] = g),
      (t[5] = u),
      (t[6] = v))
    : (v = t[6]);
  let y;
  t[7] !== r.hardReload || t[8] !== g
    ? ((y = (0, $.jsx)(R, { onClick: r.hardReload, disabled: g, children: `Hard reload` })),
      (t[7] = r.hardReload),
      (t[8] = g),
      (t[9] = y))
    : (y = t[9]);
  let b;
  t[10] !== r.openDevTools || t[11] !== g
    ? ((b = r.openDevTools
        ? (0, $.jsx)(R, { onClick: r.openDevTools, disabled: g, children: `Open DevTools` })
        : null),
      (t[10] = r.openDevTools),
      (t[11] = g),
      (t[12] = b))
    : (b = t[12]);
  let S;
  t[13] !== r.toggleNativePictureInPicture || t[14] !== g || t[15] !== c
    ? ((S = r.toggleNativePictureInPicture
        ? (0, $.jsx)(R, {
            onClick: r.toggleNativePictureInPicture,
            disabled: g,
            children: c ? `Close separate preview window` : `Open separate preview window`,
          })
        : null),
      (t[13] = r.toggleNativePictureInPicture),
      (t[14] = g),
      (t[15] = c),
      (t[16] = S))
    : (S = t[16]);
  let C;
  t[17] === d
    ? (C = t[18])
    : ((C = d ? (0, $.jsx)(R, { onClick: d.onMove, children: d.label }) : null),
      (t[17] = d),
      (t[18] = C));
  let ee = o ? `Hide device toolbar` : `Show device toolbar`,
    w;
  t[19] !== g || t[20] !== s || t[21] !== ee
    ? ((w = (0, $.jsx)(R, { onClick: s, disabled: g, children: ee })),
      (t[19] = g),
      (t[20] = s),
      (t[21] = ee),
      (t[22] = w))
    : (w = t[22]);
  let te;
  t[23] === g
    ? (te = t[24])
    : ((te = (0, $.jsx)(ne, { disabled: g, children: `Appearance` })), (t[23] = g), (t[24] = te));
  let T;
  t[25] === r ? (T = t[26]) : ((T = (e) => r.setColorScheme(e)), (t[25] = r), (t[26] = T));
  let E;
  t[27] === Symbol.for(`react.memo_cache_sentinel`) ? ((E = Jt.map(Qt)), (t[27] = E)) : (E = t[27]);
  let O;
  t[28] !== a || t[29] !== T
    ? ((O = (0, $.jsx)(se, {
        children: (0, $.jsx)(ie, { value: a, onValueChange: T, children: E }),
      })),
      (t[28] = a),
      (t[29] = T),
      (t[30] = O))
    : (O = t[30]);
  let A;
  t[31] !== te || t[32] !== O
    ? ((A = (0, $.jsxs)(x, { children: [te, O] })), (t[31] = te), (t[32] = O), (t[33] = A))
    : (A = t[33]);
  let j;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, $.jsx)(U, {})), (t[34] = j))
    : (j = t[34]);
  let re;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = (0, $.jsx)(`span`, { children: `Zoom` })), (t[35] = re))
    : (re = t[35]);
  let ae;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = (0, $.jsx)(m, {})), (t[36] = ae))
    : (ae = t[36]);
  let N;
  t[37] !== r.zoomOut || t[38] !== g
    ? ((N = (0, $.jsx)(k, {
        variant: `outline`,
        size: `icon-xs`,
        type: `button`,
        onClick: r.zoomOut,
        "aria-label": `Zoom out`,
        disabled: g,
        children: ae,
      })),
      (t[37] = r.zoomOut),
      (t[38] = g),
      (t[39] = N))
    : (N = t[39]);
  let F;
  t[40] === p
    ? (F = t[41])
    : ((F = (0, $.jsx)(`span`, {
        className: `min-w-12 text-center text-xs tabular-nums text-muted-foreground`,
        children: p,
      })),
      (t[40] = p),
      (t[41] = F));
  let L;
  t[42] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, $.jsx)(h, {})), (t[42] = L))
    : (L = t[42]);
  let z;
  t[43] !== r.zoomIn || t[44] !== g
    ? ((z = (0, $.jsx)(k, {
        variant: `outline`,
        size: `icon-xs`,
        type: `button`,
        onClick: r.zoomIn,
        "aria-label": `Zoom in`,
        disabled: g,
        children: L,
      })),
      (t[43] = r.zoomIn),
      (t[44] = g),
      (t[45] = z))
    : (z = t[45]);
  let B;
  t[46] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, $.jsx)(pt, {})), (t[46] = B))
    : (B = t[46]);
  let V;
  t[47] !== r.resetZoom || t[48] !== g
    ? ((V = (0, $.jsx)(k, {
        variant: `ghost`,
        size: `icon-xs`,
        type: `button`,
        onClick: r.resetZoom,
        "aria-label": `Reset zoom`,
        disabled: g,
        children: B,
      })),
      (t[47] = r.resetZoom),
      (t[48] = g),
      (t[49] = V))
    : (V = t[49]);
  let H;
  t[50] !== N || t[51] !== F || t[52] !== z || t[53] !== V
    ? ((H = (0, $.jsxs)(`span`, { className: `flex items-center gap-1`, children: [N, F, z, V] })),
      (t[50] = N),
      (t[51] = F),
      (t[52] = z),
      (t[53] = V),
      (t[54] = H))
    : (H = t[54]);
  let ce;
  t[55] !== g || t[56] !== H
    ? ((ce = (0, $.jsxs)(R, {
        closeOnClick: !1,
        onClick: Zt,
        className: `justify-between`,
        disabled: g,
        children: [re, H],
      })),
      (t[55] = g),
      (t[56] = H),
      (t[57] = ce))
    : (ce = t[57]);
  let le;
  t[58] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((le = (0, $.jsx)(U, {})), (t[58] = le))
    : (le = t[58]);
  let W;
  t[59] === l
    ? (W = t[60])
    : ((W = l
        ? (0, $.jsx)(oe, {
            className: `max-w-64`,
            children: (0, $.jsxs)(`span`, {
              className: `block truncate`,
              children: [`Profile: `, l],
            }),
          })
        : null),
      (t[59] = l),
      (t[60] = W));
  let G;
  t[61] === r.clearCookies
    ? (G = t[62])
    : ((G = (0, $.jsx)(R, { onClick: r.clearCookies, children: `Clear cookies` })),
      (t[61] = r.clearCookies),
      (t[62] = G));
  let K;
  t[63] === r.clearCache
    ? (K = t[64])
    : ((K = (0, $.jsx)(R, { onClick: r.clearCache, children: `Clear cache` })),
      (t[63] = r.clearCache),
      (t[64] = K));
  let q;
  t[65] !== W || t[66] !== G || t[67] !== K
    ? ((q = (0, $.jsxs)(M, { children: [W, G, K] })),
      (t[65] = W),
      (t[66] = G),
      (t[67] = K),
      (t[68] = q))
    : (q = t[68]);
  let ue;
  return (
    t[69] !== A ||
    t[70] !== ce ||
    t[71] !== v ||
    t[72] !== q ||
    t[73] !== y ||
    t[74] !== b ||
    t[75] !== S ||
    t[76] !== C ||
    t[77] !== w
      ? ((ue = (0, $.jsxs)(I, {
          children: [
            _,
            (0, $.jsxs)(P, {
              align: `end`,
              sideOffset: 6,
              children: [v, y, b, S, C, w, A, j, ce, le, q],
            }),
          ],
        })),
        (t[69] = A),
        (t[70] = ce),
        (t[71] = v),
        (t[72] = q),
        (t[73] = y),
        (t[74] = b),
        (t[75] = S),
        (t[76] = C),
        (t[77] = w),
        (t[78] = ue))
      : (ue = t[78]),
    ue
  );
}
function Zt(e) {
  return e.preventDefault();
}
function Qt(e) {
  return (0, $.jsx)(V, { value: e.value, children: e.label }, e.value);
}
var $t = 1500,
  en = 0.001;
function tn(e) {
  let t = (0, Nt.c)(11),
    { zoomFactor: n } = e,
    [r, i] = (0, Q.useState)(!1),
    a = (0, Q.useRef)(n),
    o = (0, Q.useRef)(null),
    s,
    c;
  (t[0] === n
    ? ((s = t[1]), (c = t[2]))
    : ((s = () => {
        if (!(Math.abs(a.current - n) < en))
          return (
            (a.current = n),
            i(!0),
            o.current !== null && window.clearTimeout(o.current),
            (o.current = window.setTimeout(() => {
              (i(!1), (o.current = null));
            }, $t)),
            () => {
              o.current !== null && (window.clearTimeout(o.current), (o.current = null));
            }
          );
      }),
      (c = [n]),
      (t[0] = n),
      (t[1] = s),
      (t[2] = c)),
    (0, Q.useEffect)(s, c));
  let l;
  t[3] === n ? (l = t[4]) : ((l = Math.round(n * 100)), (t[3] = n), (t[4] = l));
  let u = `${l}%`,
    d = !r,
    f = r ? `opacity-100 translate-y-0` : `opacity-0 -translate-y-1`,
    p;
  t[5] === f
    ? (p = t[6])
    : ((p = z(
        `pointer-events-none absolute top-3 right-3 z-20 select-none rounded-full border border-border/70 bg-popover/95 px-2.5 py-1 text-xs font-medium text-foreground shadow-md/10 backdrop-blur transition-all duration-200 ease-out`,
        f,
      )),
      (t[5] = f),
      (t[6] = p));
  let m;
  return (
    t[7] !== u || t[8] !== d || t[9] !== p
      ? ((m = (0, $.jsx)(`div`, { "aria-hidden": d, className: p, children: u })),
        (t[7] = u),
        (t[8] = d),
        (t[9] = p),
        (t[10] = m))
      : (m = t[10]),
    m
  );
}
function nn(e) {
  let t = (0, Nt.c)(51),
    { tabId: n, focusRequestId: r, onClose: i } = e,
    a = (0, Q.useRef)(null),
    [o, s] = (0, Q.useState)(``),
    [u, d] = (0, Q.useState)(null),
    f;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = () => {
        (a.current?.focus(), a.current?.select());
      }),
      (t[0] = f))
    : (f = t[0]);
  let p;
  (t[1] === r ? (p = t[2]) : ((p = [r]), (t[1] = r), (t[2] = p)), (0, Q.useEffect)(f, p));
  let m, h;
  (t[3] === n
    ? ((m = t[4]), (h = t[5]))
    : ((m = () => {
        if (!Z) return;
        let e = Z.onFindResult((e) => {
          e.tabId === n &&
            d((t) => ({
              active: e.activeMatchOrdinal >= 0 ? e.activeMatchOrdinal : (t?.active ?? 0),
              matches: e.matches >= 0 ? e.matches : (t?.matches ?? 0),
            }));
        });
        return () => {
          (e(), Z?.stopFindInPage(n).catch(on));
        };
      }),
      (h = [n]),
      (t[3] = n),
      (t[4] = m),
      (t[5] = h)),
    (0, Q.useEffect)(m, h));
  let g;
  t[6] === n
    ? (g = t[7])
    : ((g = (e, t) => {
        Z && Z.findInPage(n, e, t).catch(an);
      }),
      (t[6] = n),
      (t[7] = g));
  let v = g,
    y;
  t[8] !== v || t[9] !== n
    ? ((y = (e) => {
        (s(e),
          e.length === 0
            ? (d(null), Z?.stopFindInPage(n).catch(rn))
            : v(e, { forward: !0, newSession: !0 }));
      }),
      (t[8] = v),
      (t[9] = n),
      (t[10] = y))
    : (y = t[10]);
  let b = y,
    x;
  t[11] !== o || t[12] !== v
    ? ((x = (e) => {
        o.length !== 0 && v(o, { forward: e, newSession: !1 });
      }),
      (t[11] = o),
      (t[12] = v),
      (t[13] = x))
    : (x = t[13]);
  let S = x,
    C;
  t[14] !== i || t[15] !== S
    ? ((C = (e) => {
        e.nativeEvent.isComposing ||
          e.nativeEvent.keyCode === 229 ||
          (e.key === `Enter`
            ? (e.preventDefault(), e.stopPropagation(), S(!e.shiftKey))
            : e.key === `Escape` && (e.preventDefault(), e.stopPropagation(), i()));
      }),
      (t[14] = i),
      (t[15] = S),
      (t[16] = C))
    : (C = t[16]);
  let ee = C,
    w = o.length > 0,
    te = w && u !== null && u.matches === 0,
    T = w && u ? `${u.matches === 0 ? 0 : u.active}/${u.matches}` : ``,
    E = !u || u.matches === 0,
    D;
  t[17] === b ? (D = t[18]) : ((D = (e) => b(e.target.value)), (t[17] = b), (t[18] = D));
  let O;
  t[19] !== ee || t[20] !== o || t[21] !== D
    ? ((O = (0, $.jsx)(ot, {
        ref: a,
        type: `search`,
        size: `sm`,
        value: o,
        "aria-label": `Find in page`,
        placeholder: `Find in page`,
        maxLength: 200,
        spellCheck: !1,
        autoComplete: `off`,
        onChange: D,
        onKeyDown: ee,
      })),
      (t[19] = ee),
      (t[20] = o),
      (t[21] = D),
      (t[22] = O))
    : (O = t[22]);
  let ne = te ? `text-destructive` : `text-muted-foreground`,
    A;
  t[23] === ne
    ? (A = t[24])
    : ((A = z(`min-w-10 text-center text-xs tabular-nums`, ne)), (t[23] = ne), (t[24] = A));
  let j;
  t[25] !== T || t[26] !== A
    ? ((j = (0, $.jsx)(`span`, { "aria-live": `polite`, className: A, children: T })),
      (t[25] = T),
      (t[26] = A),
      (t[27] = j))
    : (j = t[27]);
  let re;
  t[28] === S ? (re = t[29]) : ((re = () => S(!1)), (t[28] = S), (t[29] = re));
  let ie;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ie = (0, $.jsx)(l, {})), (t[30] = ie))
    : (ie = t[30]);
  let ae;
  t[31] !== E || t[32] !== re
    ? ((ae = (0, $.jsx)(k, {
        size: `icon-xs`,
        variant: `ghost`,
        "aria-label": `Previous match`,
        disabled: E,
        onClick: re,
        children: ie,
      })),
      (t[31] = E),
      (t[32] = re),
      (t[33] = ae))
    : (ae = t[33]);
  let M;
  t[34] === S ? (M = t[35]) : ((M = () => S(!0)), (t[34] = S), (t[35] = M));
  let oe;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((oe = (0, $.jsx)(c, {})), (t[36] = oe))
    : (oe = t[36]);
  let N;
  t[37] !== E || t[38] !== M
    ? ((N = (0, $.jsx)(k, {
        size: `icon-xs`,
        variant: `ghost`,
        "aria-label": `Next match`,
        disabled: E,
        onClick: M,
        children: oe,
      })),
      (t[37] = E),
      (t[38] = M),
      (t[39] = N))
    : (N = t[39]);
  let P;
  t[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, $.jsx)(_, {})), (t[40] = P))
    : (P = t[40]);
  let F;
  t[41] === i
    ? (F = t[42])
    : ((F = (0, $.jsx)(k, {
        size: `icon-xs`,
        variant: `ghost`,
        "aria-label": `Close find`,
        onClick: i,
        children: P,
      })),
      (t[41] = i),
      (t[42] = F));
  let I;
  t[43] !== j || t[44] !== ae || t[45] !== N || t[46] !== F
    ? ((I = (0, $.jsxs)(at, { align: `inline-end`, inset: `pill`, children: [j, ae, N, F] })),
      (t[43] = j),
      (t[44] = ae),
      (t[45] = N),
      (t[46] = F),
      (t[47] = I))
    : (I = t[47]);
  let L;
  return (
    t[48] !== O || t[49] !== I
      ? ((L = (0, $.jsx)(`div`, {
          className: `absolute top-3 right-3 z-40 w-[min(22rem,calc(100%-1.5rem))]`,
          children: (0, $.jsxs)(st, {
            variant: `popover`,
            size: `lg`,
            role: `search`,
            "aria-label": `Find in page`,
            className: `w-full`,
            children: [O, I],
          }),
        })),
        (t[48] = O),
        (t[49] = I),
        (t[50] = L))
      : (L = t[50]),
    L
  );
}
function rn() {}
function an() {}
function on() {}
function sn(e, t) {
  return e.find((e) => e.id === t)?.name ?? `Removed profile`;
}
var cn = typeof window > `u` ? null : de();
function ln(e) {
  let t = (0, Nt.c)(12),
    n = Mt(e.threadRef.environmentId),
    r;
  t[0] !== n || t[1] !== e.download.id || t[2] !== e.tabId || t[3] !== e.threadRef.threadId
    ? ((r = n
        ? Tt({ access: n, threadId: e.threadRef.threadId, tabId: e.tabId }, e.download.id)
        : null),
      (t[0] = n),
      (t[1] = e.download.id),
      (t[2] = e.tabId),
      (t[3] = e.threadRef.threadId),
      (t[4] = r))
    : (r = t[4]);
  let i;
  t[5] === e.url
    ? (i = t[6])
    : ((i = () => void cn?.shell.openExternal(e.url).catch(un)), (t[5] = e.url), (t[6] = i));
  let a;
  return (
    t[7] !== e.download.fileName || t[8] !== e.url || t[9] !== r || t[10] !== i
      ? ((a = (0, $.jsx)(Ct, {
          url: e.url,
          fileName: e.download.fileName,
          downloadUrl: r,
          onOpen: i,
        })),
        (t[7] = e.download.fileName),
        (t[8] = e.url),
        (t[9] = r),
        (t[10] = i),
        (t[11] = a))
      : (a = t[11]),
    a
  );
}
function un() {}
function dn(e) {
  document.querySelector(`[data-preview-viewport="${CSS.escape(e)}"] webview`)?.focus();
}
function fn(e) {
  let t = document.activeElement;
  (!t || t === document.body || t.closest(`[data-preview-panel-mode]`)) && dn(e);
}
function pn(e) {
  let t = (0, Nt.c)(192),
    { threadRef: n, tabId: r, configuredUrls: i, visible: a, onSendAnnotation: o } = e,
    s = (0, Q.useRef)(null),
    [c, l] = (0, Q.useState)(null),
    [u, d] = (0, Q.useState)(!1),
    f = fe(n.environmentId, `orchestration:operate`) && !!o,
    p = lt(),
    m = (0, Q.useRef)(null),
    [h, g] = (0, Q.useState)(null),
    _ = b(le),
    x = y(n),
    S = Ke(n, 50),
    C;
  t[0] === n ? (C = t[1]) : ((C = (e) => tt(e.byThreadKey, n)), (t[0] = n), (t[1] = C));
  let E = et(C),
    D = w(Mn),
    ne = w(jn),
    k = Ce(n.environmentId),
    ie = me(Ye.open),
    M = me(Ye.close, `preview close`),
    oe = Te(n.environmentId)?.label ?? `the environment`,
    P = we(),
    I = ue(n.environmentId),
    R = me(Ye.adjust, `preview appearance or zoom`);
  gt(n);
  let B = r ?? x.activeTabId,
    V = B ? mt(n, x.serverEpoch, B) : null;
  c !== null && c.tabId !== V && l(null);
  let se = B && V ? (p.has(V) ? V : ct(n, B)) : null,
    U = B ? (x.sessions[B] ?? null) : null,
    W = Je(n.environmentId, U),
    G = U?.runtime === `server` && !W,
    K = U?.runtime === `server`,
    q = (0, Q.useRef)(null),
    de = (0, Q.useRef)(null),
    [ge, _e] = (0, Q.useState)(!1),
    [ve, ye] = (0, Q.useState)(0),
    xe = U?.runtime === `server` && (U.viewport ?? L)._tag !== `fill`,
    Se = (0, Q.useRef)(null),
    De,
    Oe;
  (t[2] === xe
    ? ((De = t[3]), (Oe = t[4]))
    : ((De = () => {
        let e = Se.current;
        if (e && xe)
          return Ae(e, (e) => {
            let [t] = e;
            return ye(Math.max(1, Math.round(t?.contentRect.width ?? 0)));
          });
      }),
      (Oe = [xe]),
      (t[2] = xe),
      (t[3] = De),
      (t[4] = Oe)),
    (0, Q.useEffect)(De, Oe));
  let [ke, Re] = (0, Q.useState)(null),
    Ve = G && ke !== V,
    [Ge, Ze] = (0, Q.useState)(null),
    Y = B && !G ? (x.desktopByTabId[B] ?? null) : null,
    Qe = ht(Y?.zoomFactor ?? 1),
    $e = !K && Y?.navStatus._tag !== `Idle` ? Y?.navStatus : void 0,
    rt;
  t[5] !== $e || t[6] !== U?.navStatus
    ? ((rt = $e ?? U?.navStatus ?? { _tag: `Idle` }),
      (t[5] = $e),
      (t[6] = U?.navStatus),
      (t[7] = rt))
    : (rt = t[7]);
  let X = rt,
    it = X._tag === `Idle` ? `` : X.url,
    at = Y?.loading ?? X._tag === `Loading`,
    ot = Y?.canGoBack ?? U?.canGoBack ?? !1,
    st = Y?.canGoForward ?? U?.canGoForward ?? !1,
    dt = X._tag === `Idle`,
    pt = X._tag === `LoadFailed`,
    xt = X._tag === `Idle`,
    Ct = G && !xt && !pt && Ge !== V,
    Tt = Y?.controller ?? `none`,
    jt = U?.viewport ?? L,
    Mt = He(),
    Pt = U?.profileId ?? `default`,
    Lt;
  t[8] !== Pt || t[9] !== Mt.profiles
    ? ((Lt = sn(Mt.profiles, Pt)), (t[8] = Pt), (t[9] = Mt.profiles), (t[10] = Lt))
    : (Lt = t[10]);
  let zt = Lt,
    Bt = bt((e) => (V ? (e.byTabId[V]?.rect ?? null) : null)),
    Vt = async (e) => {
      if (G && q.current) return Ve ? null : (q.current.navigate(e), ee(n, e), Pt);
      if (V && Z) return (await Z.navigate(V, e), ee(n, e), fn(V), Pt);
      let t = await St({ openPreview: ie, threadRef: n, url: e });
      if (t._tag === `Failure` && !re(t)) {
        let e = O(t);
        Xe(e) && J.add({ type: `error`, title: `Unable to open browser`, description: e.message });
      }
      return t._tag === `Success` ? (t.value.profileId ?? `default`) : null;
    },
    Ht = An,
    Ut = async (e) => {
      try {
        let t = Ie(e, Le(Ee()));
        Ht(await Vt(t)) && qe(n, t);
      } catch (e) {
        let t = e;
        J.add({
          type: `error`,
          title: `Could not open this address`,
          description: Fe(t)
            ? `Enter an http or https URL.`
            : t instanceof Error
              ? t.message
              : `An error occurred.`,
        });
      }
    },
    Wt = async (e) => {
      try {
        let t = G || !Z ? Pe(e) : Be(n.environmentId, e);
        Ht(await Vt(t)) && qe(n, e);
      } catch (e) {
        let t = e;
        J.add({
          type: `error`,
          title: `Could not open this address`,
          description: Fe(t)
            ? `Enter an http or https URL.`
            : t instanceof Error
              ? t.message
              : `An error occurred.`,
        });
      }
    },
    Gt = () => {
      G ? q.current?.reload() : Z && V && Z.refresh(V);
    },
    qt = () => {
      G ? q.current?.stopLoading() : Z && V && Z.stopLoading(V);
    },
    Jt;
  t[11] !== R || t[12] !== B || t[13] !== n
    ? ((Jt = async (e) => {
        if (!B) return;
        let t = await R({
          environmentId: n.environmentId,
          input: { threadId: n.threadId, tabId: B, ...e },
        });
        if (t._tag === `Failure`) {
          let e = O(t);
          J.add({
            type: `error`,
            title: `Unable to change the browser tab`,
            description: e instanceof Error ? e.message : `An error occurred.`,
          });
        } else T(n, t.value);
      }),
      (t[11] = R),
      (t[12] = B),
      (t[13] = n),
      (t[14] = Jt))
    : (Jt = t[14]);
  let Yt = Jt,
    Zt = U?.zoomFactor ?? 1,
    Qt;
  t[15] !== Yt || t[16] !== Zt
    ? ((Qt = (e) => {
        let t = N.indexOf(Zt),
          n = e === 0 ? 1 : N[Math.min(Math.max((t < 0 ? 7 : t) + e, 0), N.length - 1)];
        n !== Zt && Yt({ zoomFactor: n });
      }),
      (t[15] = Yt),
      (t[16] = Zt),
      (t[17] = Qt))
    : (Qt = t[17]);
  let $t = Qt,
    en = Z !== null && V !== null && Y !== null && !G && !xt && !pt,
    rn = () => {
      en
        ? l((e) => ({ tabId: V, requestId: (e?.requestId ?? 0) + 1 }))
        : J.add({ type: `info`, title: `Find on page isn't available for this page` });
    },
    an = () => {
      (l(null), V && fn(V));
    },
    on = () => {
      K ? $t(1) : Z && V && Z.zoomIn(V);
    },
    un = () => {
      K ? $t(-1) : Z && V && Z.zoomOut(V);
    },
    pn = () => {
      K ? $t(0) : Z && V && Z.resetZoom(V);
    },
    Nn = () => {
      if (!V || !B) return;
      let e = { threadRef: n, tabId: B, runtimeTabId: V };
      jt._tag === `fill`
        ? ft(
            e,
            We({
              defaults: Mt,
              panelRect: G ? (de.current?.getBoundingClientRect() ?? null) : Bt,
              zoomFactor: G ? Zt : Qe,
            }),
          ).catch(On)
        : ft(e, L).catch(kn);
    },
    Pn = () => {
      G ? q.current?.history(-1) : Z && V && Z.goBack(V);
    },
    Fn = () => {
      G ? q.current?.history(1) : Z && V && Z.goForward(V);
    },
    In;
  t[18] === it
    ? (In = t[19])
    : ((In = () => {
        cn && it && cn.shell.openExternal(it).catch(Dn);
      }),
      (t[18] = it),
      (t[19] = In));
  let Ln = In,
    Rn;
  t[20] !== P || t[21] !== I || t[22] !== U || t[23] !== n.environmentId
    ? ((Rn = Ue(n.environmentId, P, I, U)),
      (t[20] = P),
      (t[21] = I),
      (t[22] = U),
      (t[23] = n.environmentId),
      (t[24] = Rn))
    : (Rn = t[24]);
  let zn = Rn,
    Bn = zn === `server` ? `Open in ${oe}'s browser` : `Open on this computer`,
    Vn;
  t[25] !== M ||
  t[26] !== zn ||
  t[27] !== ie ||
  t[28] !== U ||
  t[29] !== B ||
  t[30] !== n ||
  t[31] !== it ||
  t[32] !== jt
    ? ((Vn = async () => {
        if (!zn || !B || !U) return;
        let e = await St({
          openPreview: ie,
          threadRef: n,
          ...(it ? { url: zn === `desktop` ? Be(n.environmentId, it) : it } : {}),
          viewport: jt,
          ...(U.profileId === void 0 ? {} : { profileId: U.profileId }),
          runtime: zn,
        });
        if (e._tag === `Failure`) {
          if (re(e)) return;
          let t = O(e);
          J.add({
            type: `error`,
            title: `Unable to move the browser tab`,
            description: t instanceof Error ? t.message : `An error occurred.`,
          });
        } else
          (he.getState().openBrowser(n, e.value.tabId),
            await Dt({ closePreview: M, snapshot: U, tabId: B, threadRef: n }));
      }),
      (t[25] = M),
      (t[26] = zn),
      (t[27] = ie),
      (t[28] = U),
      (t[29] = B),
      (t[30] = n),
      (t[31] = it),
      (t[32] = jt),
      (t[33] = Vn))
    : (Vn = t[33]);
  let Hn = Vn,
    Un;
  t[34] !== E || t[35] !== B || t[36] !== n
    ? ((Un = () => {
        B &&
          (E === B
            ? et.getState().close(n)
            : (et.getState().open(n, nt(B)), he.getState().close(n)));
      }),
      (t[34] = E),
      (t[35] = B),
      (t[36] = n),
      (t[37] = Un))
    : (Un = t[37]);
  let Wn = Un,
    Gn = (e) => () => {
      e && V && e(V).catch(En);
    },
    Kn = K
      ? {
          hardReload: () => void Yt({ hardReload: !0 }),
          setColorScheme: (e) => void Yt({ colorScheme: e }),
          zoomIn: on,
          zoomOut: un,
          resetZoom: pn,
          clearCookies: () => void Yt({ clear: `cookies` }),
          clearCache: () => void Yt({ clear: `cache` }),
          ...(W && Z
            ? {
                openDevTools: Gn(Z.openDevTools),
                toggleNativePictureInPicture: () => qn(),
                ...(en ? { find: rn } : {}),
              }
            : {}),
        }
      : Z
        ? {
            hardReload: Gn(Z.hardReload),
            setColorScheme: (e) => {
              V && Z?.setColorScheme(V, e).catch(Tn);
            },
            zoomIn: on,
            zoomOut: un,
            resetZoom: pn,
            clearCookies: () => void Z?.clearCookies(n.environmentId, Pt).catch(wn),
            clearCache: () => void Z?.clearCache(n.environmentId, Pt).catch(Cn),
            openDevTools: Gn(Z.openDevTools),
            toggleNativePictureInPicture: () => qn(),
            ...(en ? { find: rn } : {}),
          }
        : null,
    qn = () => {
      Z &&
        V &&
        (Y?.pictureInPicture ? Z.pictureInPicture.close : Z.pictureInPicture.open)(V).catch(Sn);
    },
    Jn;
  t[38] !== se || t[39] !== V || t[40] !== B || t[41] !== n
    ? ((Jn = (e) => {
        Z &&
          V &&
          B &&
          (se
            ? ut(se).then(xn, bn)
            : e
              ? vt(V, n, B).catch(yn)
              : Z.captureScreenshot(V).then(vn, _n));
      }),
      (t[38] = se),
      (t[39] = V),
      (t[40] = B),
      (t[41] = n),
      (t[42] = Jn))
    : (Jn = t[42]);
  let Yn = Jn,
    Xn;
  t[43] !== ne || t[44] !== D || t[45] !== _ || t[46] !== o || t[47] !== V || t[48] !== n
    ? ((Xn = () => {
        if (!Z || !V) return;
        if (m.current) {
          ((m.current.cancelled = !0), Z.cancelPickElement(V).catch(gn));
          return;
        }
        let e = typeof document < `u` ? document.activeElement : null,
          t = { cancelled: !1 },
          r = !1;
        ((m.current = t), d(!0));
        let i = {
          sessionId: F(),
          shortcuts: Me(_, `composer.dictation`, {
            context: { previewFocus: !0, previewOpen: !0, editableFocus: !0 },
          }),
        };
        (g(i),
          H(async () => {
            if (
              (await Z.setAnnotationSendEnabled(
                V,
                !!o && pe(n.environmentId, `orchestration:operate`),
              ),
              t.cancelled)
            )
              return;
            dn(V);
            let e = await Z.pickElement(V, i);
            if (!e || t.cancelled) return;
            m.current === t && ((m.current = null), d(!1), g(null), (r = !0));
            let { annotation: a, submission: s, screenshotFailed: c } = e,
              l = c !== void 0 && c,
              u = Ft(a),
              f = l || u.status === `failed`,
              p = u.status === `failed` ? { ...a, screenshot: null } : a;
            (u.status === `captured` && (await te(u.file)),
              D(n, p),
              f &&
                J.add(
                  be({
                    type: `error`,
                    title: `Could not capture the picked element`,
                    description: `The annotation was kept without the screenshot.`,
                  }),
                ));
            let h = u.status === `captured` ? u.file : null,
              _ =
                h && p.screenshot
                  ? {
                      type: `image`,
                      id: p.id,
                      name: h.name,
                      mimeType: h.type,
                      sizeBytes: h.size,
                      previewUrl: p.screenshot.dataUrl,
                      file: h,
                    }
                  : null;
            (_ && ne(n, _),
              s === `send` && pe(n.environmentId, `orchestration:operate`) && o?.(p, _));
          }).then(() => {
            let n = m.current === t;
            if (
              (n && ((m.current = null), d(!1), g(null)),
              (n || r) && e && e.isConnected && typeof e.focus == `function`)
            )
              try {
                e.focus({ preventScroll: !0 });
              } catch {}
          }));
      }),
      (t[43] = ne),
      (t[44] = D),
      (t[45] = _),
      (t[46] = o),
      (t[47] = V),
      (t[48] = n),
      (t[49] = Xn))
    : (Xn = t[49]);
  let Zn = Xn,
    Qn,
    $n;
  (t[50] !== f || t[51] !== u || t[52] !== V
    ? ((Qn = () => {
        u && Z && V && Z.setAnnotationSendEnabled(V, f).catch(hn);
      }),
      ($n = [f, u, V]),
      (t[50] = f),
      (t[51] = u),
      (t[52] = V),
      (t[53] = Qn),
      (t[54] = $n))
    : ((Qn = t[53]), ($n = t[54])),
    (0, Q.useEffect)(Qn, $n));
  let er, tr;
  (t[55] === V
    ? ((er = t[56]), (tr = t[57]))
    : ((er = () => () => {
        m.current &&
          ((m.current.cancelled = !0),
          (m.current = null),
          Z && V && Z.cancelPickElement(V).catch(mn),
          d(!1),
          g(null));
      }),
      (tr = [V]),
      (t[55] = V),
      (t[56] = er),
      (t[57] = tr)),
    (0, Q.useEffect)(er, tr));
  let nr;
  t[58] !== Pn ||
  t[59] !== rn ||
  t[60] !== Fn ||
  t[61] !== Gt ||
  t[62] !== pn ||
  t[63] !== on ||
  t[64] !== un
    ? ((nr = (e) => {
        switch (e) {
          case `refresh`:
            Gt();
            return;
          case `back`:
            Pn();
            return;
          case `forward`:
            Fn();
            return;
          case `focus-url`:
            s.current?.focus();
            return;
          case `zoom-in`:
            on();
            return;
          case `zoom-out`:
            un();
            return;
          case `reset-zoom`:
            pn();
            return;
          case `find`:
            rn();
            return;
          case `toggle-panel`:
            return;
        }
      }),
      (t[58] = Pn),
      (t[59] = rn),
      (t[60] = Fn),
      (t[61] = Gt),
      (t[62] = pn),
      (t[63] = on),
      (t[64] = un),
      (t[65] = nr))
    : (nr = t[65]);
  let rr = (0, Q.useEffectEvent)(nr),
    ir;
  t[66] !== rr || t[67] !== a
    ? ((ir = () => {
        if (!a) return;
        let e = yt((e) => rr(e)),
          t = window.desktopBridge?.onMenuAction((e) => {
            (e === `preview.focusUrl` && rr(`focus-url`),
              e === `preview.zoomIn` && rr(`zoom-in`),
              e === `preview.zoomOut` && rr(`zoom-out`),
              e === `preview.resetZoom` && rr(`reset-zoom`),
              e === `preview.find` && rr(`find`));
          });
        return () => {
          (e(), t?.());
        };
      }),
      (t[66] = rr),
      (t[67] = a),
      (t[68] = ir))
    : (ir = t[68]);
  let ar;
  (t[69] === a ? (ar = t[70]) : ((ar = [a]), (t[69] = a), (t[70] = ar)), (0, Q.useEffect)(ir, ar));
  let or;
  t[71] === n ? (or = t[72]) : ((or = ce(n)), (t[71] = n), (t[72] = or));
  let sr;
  t[73] !== h || t[74] !== _ || t[75] !== u || t[76] !== V || t[77] !== n
    ? ((sr =
        u && V && h
          ? (0, $.jsx)(It, { threadRef: n, tabId: V, config: h, keybindings: _ }, h.sessionId)
          : null),
      (t[73] = h),
      (t[74] = _),
      (t[75] = u),
      (t[76] = V),
      (t[77] = n),
      (t[78] = sr))
    : (sr = t[78]);
  let cr = at || Ct,
    lr = ot && !Ve,
    ur = st && !Ve,
    dr = dt || Ve,
    fr;
  t[79] === Ut ? (fr = t[80]) : ((fr = (e) => void Ut(e)), (t[79] = Ut), (t[80] = fr));
  let pr = B ? Ln : void 0,
    mr = Z && B && !G ? Yn : void 0,
    hr = !Y || pt,
    gr = se !== null,
    _r = B && (G || Z) ? Wn : void 0,
    vr = E === B,
    yr = pt || (!G && !Y?.hasWebContents),
    br = Z && B && !G ? Zn : void 0,
    xr = !B || pt,
    Sr = pt ? `Page didn't load. Pick is unavailable until the page renders` : void 0,
    Cr;
  t[81] !== Pt || t[82] !== zt || t[83] !== Mt.profileId
    ? ((Cr =
        Pt === Mt.profileId
          ? null
          : (0, $.jsxs)(j, {
              children: [
                (0, $.jsx)(v, {
                  render: (0, $.jsx)(ae, { variant: `outline`, className: `max-w-28 shrink-0` }),
                  children: (0, $.jsx)(`span`, { className: `truncate`, children: zt }),
                }),
                (0, $.jsx)(A, { side: `top`, children: zt }),
              ],
            })),
      (t[81] = Pt),
      (t[82] = zt),
      (t[83] = Mt.profileId),
      (t[84] = Cr))
    : (Cr = t[84]);
  let wr;
  t[85] !== zt ||
  t[86] !== Y?.colorScheme ||
  t[87] !== Y?.hasWebContents ||
  t[88] !== Y?.pictureInPicture ||
  t[89] !== Y?.zoomFactor ||
  t[90] !== Hn ||
  t[91] !== Nn ||
  t[92] !== _ ||
  t[93] !== Kn ||
  t[94] !== Bn ||
  t[95] !== zn ||
  t[96] !== V ||
  t[97] !== K ||
  t[98] !== Zt ||
  t[99] !== U?.colorScheme ||
  t[100] !== jt
    ? ((wr = Kn
        ? (0, $.jsx)(Xt, {
            enabled: V !== null && (K || (Y?.hasWebContents ?? !1)),
            actions: Kn,
            ...(zn ? { move: { label: Bn, onMove: () => void Hn() } } : {}),
            profileName: zt,
            findShortcutLabel: je(_, `preview.find`, { context: { previewFocus: !0 } }),
            zoomFactor: K ? Zt : (Y?.zoomFactor ?? 1),
            colorScheme: K ? (U?.colorScheme ?? `system`) : (Y?.colorScheme ?? `system`),
            deviceToolbarVisible: jt._tag !== `fill`,
            onToggleDeviceToolbar: Nn,
            nativePictureInPicture: Y?.pictureInPicture ?? !1,
          })
        : null),
      (t[85] = zt),
      (t[86] = Y?.colorScheme),
      (t[87] = Y?.hasWebContents),
      (t[88] = Y?.pictureInPicture),
      (t[89] = Y?.zoomFactor),
      (t[90] = Hn),
      (t[91] = Nn),
      (t[92] = _),
      (t[93] = Kn),
      (t[94] = Bn),
      (t[95] = zn),
      (t[96] = V),
      (t[97] = K),
      (t[98] = Zt),
      (t[99] = U?.colorScheme),
      (t[100] = jt),
      (t[101] = wr))
    : (wr = t[101]);
  let Tr;
  t[102] !== Pn ||
  t[103] !== Fn ||
  t[104] !== Gt ||
  t[105] !== qt ||
  t[106] !== u ||
  t[107] !== Ve ||
  t[108] !== cr ||
  t[109] !== lr ||
  t[110] !== ur ||
  t[111] !== dr ||
  t[112] !== fr ||
  t[113] !== pr ||
  t[114] !== mr ||
  t[115] !== hr ||
  t[116] !== gr ||
  t[117] !== _r ||
  t[118] !== vr ||
  t[119] !== yr ||
  t[120] !== br ||
  t[121] !== xr ||
  t[122] !== Sr ||
  t[123] !== Cr ||
  t[124] !== wr ||
  t[125] !== it
    ? ((Tr = (0, $.jsx)(Rt, {
        url: it,
        loading: cr,
        canGoBack: lr,
        canGoForward: ur,
        refreshDisabled: dr,
        inputDisabled: Ve,
        urlInputRef: s,
        onBack: Pn,
        onForward: Fn,
        onRefresh: Gt,
        onStopLoading: qt,
        onSubmit: fr,
        onOpenInBrowser: pr,
        onCapture: mr,
        captureDisabled: hr,
        recording: gr,
        onPictureInPicture: _r,
        pictureInPicture: vr,
        pictureInPictureDisabled: yr,
        onPickElement: br,
        pickActive: u,
        pickDisabled: xr,
        pickDisabledReason: Sr,
        leadingActions: Cr,
        trailingActions: wr,
      })),
      (t[102] = Pn),
      (t[103] = Fn),
      (t[104] = Gt),
      (t[105] = qt),
      (t[106] = u),
      (t[107] = Ve),
      (t[108] = cr),
      (t[109] = lr),
      (t[110] = ur),
      (t[111] = dr),
      (t[112] = fr),
      (t[113] = pr),
      (t[114] = mr),
      (t[115] = hr),
      (t[116] = gr),
      (t[117] = _r),
      (t[118] = vr),
      (t[119] = yr),
      (t[120] = br),
      (t[121] = xr),
      (t[122] = Sr),
      (t[123] = Cr),
      (t[124] = wr),
      (t[125] = it),
      (t[126] = Tr))
    : (Tr = t[126]);
  let Er;
  t[127] !== k ||
  t[128] !== G ||
  t[129] !== pt ||
  t[130] !== X._tag ||
  t[131] !== V ||
  t[132] !== ge ||
  t[133] !== de ||
  t[134] !== q ||
  t[135] !== ve ||
  t[136] !== _e ||
  t[137] !== Re ||
  t[138] !== Ze ||
  t[139] !== xt ||
  t[140] !== U ||
  t[141] !== n ||
  t[142] !== it ||
  t[143] !== jt ||
  t[144] !== a
    ? ((Er =
        V && U && G
          ? (0, $.jsxs)($.Fragment, {
              children: [
                jt._tag !== `fill` && !xt && !pt
                  ? (0, $.jsx)(`div`, {
                      className: `absolute inset-x-0 top-0 z-10`,
                      children: (0, $.jsx)(_t, {
                        setting: jt,
                        width: ve,
                        aspectRatio: ge ? jt.width / jt.height : null,
                        onAspectRatioChange: (e) => _e(e !== null),
                        onChange: (e) => ft({ threadRef: n, tabId: U.tabId, runtimeTabId: V }, e),
                      }),
                    })
                  : null,
                (0, $.jsx)(`div`, {
                  ref: de,
                  className: z(`absolute inset-x-0 bottom-0`, (xt || pt) && `invisible`),
                  style: { top: jt._tag === `fill` ? 0 : 38 },
                  children: (0, $.jsx)(
                    Ot,
                    {
                      ref: q,
                      environmentId: n.environmentId,
                      threadId: n.threadId,
                      tabId: U.tabId,
                      pdfUrl: X._tag === `Success` ? Ne(it, k) : null,
                      visible: a,
                      onFirstFrame: () => Ze(V),
                      onControl: (e) => Re(e?.controller === `you` ? V : null),
                      onPopup: (e) => wt(n, e, `panel`),
                      className: `absolute inset-0 h-full w-full`,
                    },
                    V,
                  ),
                }),
              ],
            })
          : V && U && !xt
            ? Z
              ? (0, $.jsx)(
                  Et,
                  { tabId: V, visible: a && !pt, className: `absolute inset-0 h-full w-full` },
                  V,
                )
              : (0, $.jsx)(`div`, {
                  className: `flex h-full items-center justify-center p-8 text-center`,
                  children: (0, $.jsx)(`p`, {
                    className: `max-w-sm text-sm text-muted-foreground`,
                    children: `This tab is open in the T3 Code desktop app.`,
                  }),
                })
            : null),
      (t[127] = k),
      (t[128] = G),
      (t[129] = pt),
      (t[130] = X._tag),
      (t[131] = V),
      (t[132] = ge),
      (t[133] = de),
      (t[134] = q),
      (t[135] = ve),
      (t[136] = _e),
      (t[137] = Re),
      (t[138] = Ze),
      (t[139] = xt),
      (t[140] = U),
      (t[141] = n),
      (t[142] = it),
      (t[143] = jt),
      (t[144] = a),
      (t[145] = Er))
    : (Er = t[145]);
  let Dr;
  t[146] !== i || t[147] !== Wt || t[148] !== S || t[149] !== xt || t[150] !== n
    ? ((Dr = xt
        ? (0, $.jsx)(Kt, {
            threadRef: n,
            environmentId: n.environmentId,
            configuredUrls: i,
            recentEntries: S,
            onRemoveRecent: (e) => ze(n, e),
            onOpenUrl: (e) => void Wt(e),
          })
        : null),
      (t[146] = i),
      (t[147] = Wt),
      (t[148] = S),
      (t[149] = xt),
      (t[150] = n),
      (t[151] = Dr))
    : (Dr = t[151]);
  let Or;
  t[152] !== Y || t[153] !== U
    ? ((Or = U && Y ? (0, $.jsx)(tn, { zoomFactor: Y.zoomFactor }) : null),
      (t[152] = Y),
      (t[153] = U),
      (t[154] = Or))
    : (Or = t[154]);
  let kr;
  t[155] !== p ||
  t[156] !== Tt ||
  t[157] !== Y ||
  t[158] !== pt ||
  t[159] !== Qe ||
  t[160] !== V ||
  t[161] !== xt
    ? ((kr =
        V && Y && !xt && !pt && !p.has(V)
          ? (0, $.jsx)(At, { tabId: V, zoomFactor: Qe, controller: Tt })
          : null),
      (t[155] = p),
      (t[156] = Tt),
      (t[157] = Y),
      (t[158] = pt),
      (t[159] = Qe),
      (t[160] = V),
      (t[161] = xt),
      (t[162] = kr))
    : (kr = t[162]);
  let Ar;
  t[163] !== en || t[164] !== an || t[165] !== c || t[166] !== V
    ? ((Ar =
        c && en && c.tabId === V
          ? (0, $.jsx)(nn, { tabId: c.tabId, focusRequestId: c.requestId, onClose: an }, c.tabId)
          : null),
      (t[163] = en),
      (t[164] = an),
      (t[165] = c),
      (t[166] = V),
      (t[167] = Ar))
    : (Ar = t[167]);
  let jr;
  t[168] !== Hn ||
  t[169] !== Gt ||
  t[170] !== Bn ||
  t[171] !== zn ||
  t[172] !== X._tag ||
  t[173] !== X.code ||
  t[174] !== X.description ||
  t[175] !== X.download ||
  t[176] !== X.url ||
  t[177] !== U?.tabId ||
  t[178] !== n
    ? ((jr =
        X._tag === `LoadFailed` && X.download
          ? (0, $.jsx)(`div`, {
              className: `absolute inset-0 z-10 bg-background`,
              children: (0, $.jsx)(ln, {
                threadRef: n,
                tabId: U?.tabId ?? ``,
                url: X.url,
                download: X.download,
              }),
            })
          : X._tag === `LoadFailed`
            ? (0, $.jsx)(`div`, {
                className: `absolute inset-0 z-10 bg-background`,
                children: (0, $.jsx)(kt, {
                  url: X.url,
                  code: X.code,
                  description: X.description,
                  onReload: Gt,
                  ...(zn === `server` ? { move: { label: Bn, onMove: () => void Hn() } } : {}),
                }),
              })
            : null),
      (t[168] = Hn),
      (t[169] = Gt),
      (t[170] = Bn),
      (t[171] = zn),
      (t[172] = X._tag),
      (t[173] = X.code),
      (t[174] = X.description),
      (t[175] = X.download),
      (t[176] = X.url),
      (t[177] = U?.tabId),
      (t[178] = n),
      (t[179] = jr))
    : (jr = t[179]);
  let Mr;
  t[180] !== Er || t[181] !== Dr || t[182] !== Or || t[183] !== kr || t[184] !== Ar || t[185] !== jr
    ? ((Mr = (0, $.jsxs)(`div`, {
        ref: Se,
        className: `relative min-h-0 flex-1 overflow-hidden`,
        children: [Er, Dr, Or, kr, Ar, jr],
      })),
      (t[180] = Er),
      (t[181] = Dr),
      (t[182] = Or),
      (t[183] = kr),
      (t[184] = Ar),
      (t[185] = jr),
      (t[186] = Mr))
    : (Mr = t[186]);
  let Nr;
  return (
    t[187] !== or || t[188] !== sr || t[189] !== Tr || t[190] !== Mr
      ? ((Nr = (0, $.jsxs)(`div`, {
          className: `flex min-h-0 flex-1 flex-col bg-background`,
          "data-thread-key": or,
          children: [sr, Tr, Mr],
        })),
        (t[187] = or),
        (t[188] = sr),
        (t[189] = Tr),
        (t[190] = Mr),
        (t[191] = Nr))
      : (Nr = t[191]),
    Nr
  );
}
function mn() {}
function hn() {}
function gn() {}
function _n(e) {
  J.add({
    type: `error`,
    title: `Unable to capture screenshot`,
    description: e instanceof Error ? e.message : `An error occurred.`,
  });
}
function vn(e) {
  let t = { children: ge(navigator.platform), onClick: () => void Z.revealArtifact(e.path) },
    n = !1,
    r = !1,
    i,
    a = (e, a, c) => {
      let l = e === void 0 ? `success` : e,
        u = a === void 0 ? `Screenshot saved` : a;
      J.update(
        i,
        be({
          type: l,
          title: u,
          description: c,
          actionProps: { children: r ? `Copied!` : `Copy image`, disabled: r, onClick: s },
          data: {
            additionalActions: [
              {
                id: `copy-path`,
                props: { children: n ? `Copied!` : `Copy path`, disabled: n, onClick: o },
              },
            ],
            secondaryActionProps: { ...t },
            secondaryActionVariant: `outline`,
          },
        }),
      );
    },
    o = () => {
      navigator.clipboard?.writeText
        ? navigator.clipboard.writeText(e.path).then(
            () => {
              ((n = !0),
                a(),
                window.setTimeout(() => {
                  ((n = !1), a());
                }, 2e3));
            },
            (e) => {
              a(
                `error`,
                `Unable to copy screenshot path`,
                e instanceof Error ? e.message : `An error occurred.`,
              );
            },
          )
        : a(`error`, `Unable to copy screenshot path`, `Clipboard API unavailable.`);
    },
    s = () => {
      Z.copyArtifactToClipboard(e.path).then(
        () => {
          ((r = !0),
            a(),
            window.setTimeout(() => {
              ((r = !1), a());
            }, 2e3));
        },
        (e) => {
          a(
            `error`,
            `Unable to copy screenshot`,
            e instanceof Error ? e.message : `An error occurred.`,
          );
        },
      );
    };
  i = J.add(
    be({
      type: `success`,
      title: `Screenshot saved`,
      actionProps: { children: `Copy image`, onClick: s },
      data: {
        additionalActions: [{ id: `copy-path`, props: { children: `Copy path`, onClick: o } }],
        secondaryActionProps: { ...t },
        secondaryActionVariant: `outline`,
      },
    }),
  );
}
function yn(e) {
  let t = e instanceof Error ? e.message : `An error occurred.`;
  xt(e) || J.add({ type: `error`, title: `Unable to start recording`, description: t });
}
function bn(e) {
  J.add({
    type: `error`,
    title: `Unable to stop recording`,
    description: e instanceof Error ? e.message : `An error occurred.`,
  });
}
function xn(e) {
  if (!e) return;
  let t = !1,
    n,
    r = () => {
      navigator.clipboard?.writeText
        ? navigator.clipboard.writeText(e.path).then(
            () => {
              ((t = !0),
                a(),
                window.setTimeout(() => {
                  ((t = !1), a());
                }, 2e3));
            },
            (e) => {
              J.update(
                n,
                be({
                  type: `error`,
                  title: `Unable to copy recording path`,
                  description: e instanceof Error ? e.message : `An error occurred.`,
                  actionProps: i,
                }),
              );
            },
          )
        : J.update(
            n,
            be({
              type: `error`,
              title: `Unable to copy recording path`,
              description: `Clipboard API unavailable.`,
              actionProps: i,
            }),
          );
    },
    i = { children: ge(navigator.platform), onClick: () => void Z.revealArtifact(e.path) },
    a = () => {
      J.update(
        n,
        be({
          type: `success`,
          title: `Recording saved`,
          actionProps: i,
          data: {
            secondaryActionProps: {
              children: t ? `Copied!` : `Copy path`,
              disabled: t,
              onClick: r,
            },
            secondaryActionVariant: `outline`,
          },
        }),
      );
    };
  n = J.add(
    be({
      type: `success`,
      title: `Recording saved`,
      actionProps: i,
      data: {
        secondaryActionProps: { children: `Copy path`, onClick: r },
        secondaryActionVariant: `outline`,
      },
    }),
  );
}
function Sn(e) {
  J.add({
    type: `error`,
    title: `Unable to update popped-out preview`,
    description: e instanceof Error ? e.message : `An error occurred.`,
  });
}
function Cn() {}
function wn() {}
function Tn() {}
function En() {}
function Dn() {}
function On() {}
function kn() {}
function An(e) {
  return e !== null && e !== `incognito`;
}
function jn(e) {
  return e.addImage;
}
function Mn(e) {
  return e.addPreviewAnnotation;
}
function Nn(e) {
  let t = (0, Nt.c)(18),
    { mode: n, threadRef: r, tabId: i, configuredUrls: a, visible: o, onSendAnnotation: s } = e,
    c = Ge(r.environmentId),
    l = fe(r.environmentId, E);
  if (!l || !c) {
    let e = l
        ? `Preview is only available in the T3 Code desktop app.`
        : `Pair this client again with preview access to control browser previews.`,
      r;
    t[0] === e
      ? (r = t[1])
      : ((r = (0, $.jsx)(`div`, {
          className: `flex min-h-0 flex-1 flex-col items-center justify-center gap-3 p-8 text-center`,
          children: (0, $.jsx)(`p`, {
            className: `max-w-sm text-sm text-muted-foreground`,
            children: e,
          }),
        })),
        (t[0] = e),
        (t[1] = r));
    let i;
    return (
      t[2] !== n || t[3] !== r
        ? ((i = (0, $.jsx)(xe, { mode: n, children: r })), (t[2] = n), (t[3] = r), (t[4] = i))
        : (i = t[4]),
      i
    );
  }
  let u;
  t[5] === i ? (u = t[6]) : ((u = i === void 0 ? {} : { tabId: i }), (t[5] = i), (t[6] = u));
  let d;
  t[7] === s ? (d = t[8]) : ((d = s ? { onSendAnnotation: s } : {}), (t[7] = s), (t[8] = d));
  let f;
  t[9] !== a || t[10] !== u || t[11] !== d || t[12] !== r || t[13] !== o
    ? ((f = (0, $.jsx)(pn, { threadRef: r, ...u, configuredUrls: a, visible: o, ...d })),
      (t[9] = a),
      (t[10] = u),
      (t[11] = d),
      (t[12] = r),
      (t[13] = o),
      (t[14] = f))
    : (f = t[14]);
  let p;
  return (
    t[15] !== n || t[16] !== f
      ? ((p = (0, $.jsx)(xe, { mode: n, children: f })), (t[15] = n), (t[16] = f), (t[17] = p))
      : (p = t[17]),
    p
  );
}
export { Nn as PreviewPanel };
