import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { n as t, o as n, r } from "./documentRoot-C5TBBqEL.js";
import { t as i } from "./react-BP46yLMB.js";
import { n as a, t as o } from "./jsx-runtime-BQExFN_X.js";
import { t as s } from "./plus-J29_EOwO.js";
import { n as c, t as l } from "./square-split-vertical-BA8Bamj8.js";
import { t as u } from "./square-terminal-BMrUqm_i.js";
import { t as d } from "./square-BOIY9ipo.js";
import { t as f } from "./trash-2-CZPBkVZ1.js";
import {
  Bu as p,
  Gb as m,
  Iu as h,
  Ju as g,
  Nu as _,
  Rh as ee,
  Tf as te,
  Ui as ne,
  Xb as re,
  Yh as v,
  _C as y,
  _f as b,
  a_ as ie,
  ax as ae,
  eg as x,
  gf as oe,
  gu as se,
  ig as S,
  oC as ce,
  sC as C,
  t as w,
  yC as le,
} from "./utils-1Y4QGQo8.js";
import { Mt as ue } from "./themePalette-9POlM2pJ.js";
import { i as T, o as E, t as de } from "./popover-4uUk3PUf.js";
import { D, _ as fe, h as O, i as k, y as pe } from "./toast-C60W5nmw.js";
import { o as me, r as he } from "./session-Ccn5ptHQ.js";
import { t as A } from "./use-atom-command-BASHMMfv.js";
import { n as ge } from "./editorPreferences-NXUe2znz.js";
import { d as _e } from "./rightPanelStore-BaKlQ8Wn.js";
import { t as ve } from "./toastHelpers-CSQRKo4F.js";
import { p as ye } from "./useSettings-DgNTOQW4.js";
import { t as be } from "./observeResize-CTGknFBf.js";
import { l as xe } from "./workspaceFocus-CYHn1rwo.js";
import {
  C as Se,
  S as Ce,
  c as we,
  d as Te,
  f as Ee,
  i as De,
  l as j,
  m as M,
  p as Oe,
  u as N,
} from "./keybindings-B7FGES7l.js";
import { a as ke, s as Ae, t as je, u as Me } from "./terminalFocus-Cm9Z8TIq.js";
import { g as Ne, h as P, r as F, x as Pe } from "./browserDefaults-DLyKBVAi.js";
import { t as Fe } from "./preview-D_o_Yf4y.js";
import { n as I } from "./browserLinkTarget-fqrTr5R_.js";
import { a as Ie, c as Le, l as Re, o as L, r as ze, t as Be } from "./useFileMetadata-Bs4xTs8i.js";
import { c as Ve, d as He, f as Ue, r as We } from "./appearanceFonts-Di1VL_M2.js";
import { n as Ge, t as R } from "./panel-tab-close-button-pXEG3Mn4.js";
import { W as Ke } from "./Sidebar.logic-BjlsfGgi.js";
import { Si as qe, _i as Je, bi as Ye, xi as Xe } from "./workbench-B-DMPZT0.js";
var z = e(i(), 1),
  Ze = a(),
  Qe = new Map(
    `Unidentified.Backquote.Backslash.BracketLeft.BracketRight.Comma.Digit0.Digit1.Digit2.Digit3.Digit4.Digit5.Digit6.Digit7.Digit8.Digit9.Equal.IntlBackslash.IntlRo.IntlYen.KeyA.KeyB.KeyC.KeyD.KeyE.KeyF.KeyG.KeyH.KeyI.KeyJ.KeyK.KeyL.KeyM.KeyN.KeyO.KeyP.KeyQ.KeyR.KeyS.KeyT.KeyU.KeyV.KeyW.KeyX.KeyY.KeyZ.Minus.Period.Quote.Semicolon.Slash.AltLeft.AltRight.Backspace.CapsLock.ContextMenu.ControlLeft.ControlRight.Enter.MetaLeft.MetaRight.ShiftLeft.ShiftRight.Space.Tab.Convert.KanaMode.NonConvert.Delete.End.Help.Home.Insert.PageDown.PageUp.ArrowDown.ArrowLeft.ArrowRight.ArrowUp.NumLock.Numpad0.Numpad1.Numpad2.Numpad3.Numpad4.Numpad5.Numpad6.Numpad7.Numpad8.Numpad9.NumpadAdd.NumpadBackspace.NumpadClear.NumpadClearEntry.NumpadComma.NumpadDecimal.NumpadDivide.NumpadEnter.NumpadEqual.NumpadMemoryAdd.NumpadMemoryClear.NumpadMemoryRecall.NumpadMemoryStore.NumpadMemorySubtract.NumpadMultiply.NumpadParenLeft.NumpadParenRight.NumpadSubtract.NumpadSeparator.NumpadArrowUp.NumpadArrowDown.NumpadArrowRight.NumpadArrowLeft.NumpadBegin.NumpadHome.NumpadEnd.NumpadInsert.NumpadDelete.NumpadPageUp.NumpadPageDown.Escape.F1.F2.F3.F4.F5.F6.F7.F8.F9.F10.F11.F12.F13.F14.F15.F16.F17.F18.F19.F20.F21.F22.F23.F24.F25.Fn.FnLock.PrintScreen.ScrollLock.Pause.BrowserBack.BrowserFavorites.BrowserForward.BrowserHome.BrowserRefresh.BrowserSearch.BrowserStop.Eject.LaunchApp1.LaunchApp2.LaunchMail.MediaPlayPause.MediaSelect.MediaStop.MediaTrackNext.MediaTrackPrevious.Power.Sleep.AudioVolumeDown.AudioVolumeMute.AudioVolumeUp.WakeUp.Copy.Cut.Paste`
      .split(`.`)
      .map((e, t) => [e, t]),
  );
function $e(e) {
  return Qe.get(e) ?? 0;
}
var et = new Map(
  [
    [`ArrowDown`, `NumpadArrowDown`],
    [`ArrowLeft`, `NumpadArrowLeft`],
    [`ArrowRight`, `NumpadArrowRight`],
    [`ArrowUp`, `NumpadArrowUp`],
    [`Clear`, `NumpadBegin`],
    [`Delete`, `NumpadDelete`],
    [`End`, `NumpadEnd`],
    [`Home`, `NumpadHome`],
    [`Insert`, `NumpadInsert`],
    [`PageDown`, `NumpadPageDown`],
    [`PageUp`, `NumpadPageUp`],
  ].map(([e, t]) => [e, $e(t)]),
);
function tt(e) {
  return (e.code.startsWith(`Numpad`) && et.get(e.key)) || $e(e.code) || $e(e.key);
}
var B;
function nt() {
  if (B) return B;
  let e =
    globalThis.navigator?.keyboard?.getLayoutMap().catch(() => void 0) ?? Promise.resolve(void 0);
  return ((B = e), e);
}
function rt(e, t = navigator.platform) {
  return e.ctrlKey || e.metaKey || [...e.key].length !== 1 || (e.altKey && !x(t))
    ? 0
    : +!!e.shiftKey | (e.altKey ? 4 : 0);
}
function it(e, t) {
  if ([...e.key].length !== 1) return 0;
  let n = t?.get(e.code);
  if (n && [...n].length === 1) return n.codePointAt(0) ?? 0;
  if (/^[A-Z]$/u.test(e.key)) return e.key.charCodeAt(0) + 32;
  if (e.shiftKey) {
    let t = v.get(e.key);
    if (t) return t.codePointAt(0) ?? 0;
    let n = e.key.toLowerCase();
    return n !== e.key && [...n].length === 1 ? (n.codePointAt(0) ?? 0) : 0;
  }
  return e.key.codePointAt(0) ?? 0;
}
var at = new URL(`ghostty-vt-BgJlR3I5.wasm`, import.meta.url).href,
  ot = new URL(`ghostty-write-pty-hgyAvVbe.wasm`, import.meta.url).href,
  st = new TextDecoder(),
  ct = class e {
    memory;
    layouts;
    exports;
    memoryView;
    memoryU8;
    ptyWriters = new Map();
    nextPtyWriterId = 1;
    writePtyFunctionIndex = 0;
    constructor(e) {
      this.exports = e.exports;
      let t = e.exports.memory;
      if (!(t instanceof WebAssembly.Memory))
        throw Error(`libghostty-vt did not export WebAssembly memory`);
      ((this.memory = t),
        (this.memoryView = new DataView(t.buffer)),
        (this.memoryU8 = new Uint8Array(t.buffer)));
      let n = this.call(`ghostty_type_json`),
        r = new Uint8Array(t.buffer),
        i = n;
      for (; i < r.length && r[i] !== 0;) i += 1;
      this.layouts = JSON.parse(st.decode(r.subarray(n, i)));
    }
    static async load() {
      let t = await fetch(at);
      if (!t.ok) throw Error(`Unable to load libghostty-vt (${t.status})`);
      let n,
        r = await WebAssembly.instantiate(await t.arrayBuffer(), {
          env: {
            log: (e, t) => {
              if (!n) return;
              let r = n.exports.memory;
              if (!(r instanceof WebAssembly.Memory)) return;
              let i = st.decode(new Uint8Array(r.buffer, e, t));
              console.debug(`[libghostty-vt]`, i);
            },
          },
        });
      n = r.instance;
      let i = new e(r.instance);
      return (await i.installWritePtyTrampoline(), i);
    }
    call(e, ...t) {
      return this.fn(e)(...t);
    }
    fn(e) {
      let t = this.exports[e];
      if (typeof t != `function`) throw Error(`libghostty-vt export is unavailable: ${e}`);
      return t;
    }
    layout(e) {
      let t = this.layouts[e];
      if (!t) throw Error(`libghostty-vt type layout is unavailable: ${e}`);
      return t;
    }
    alloc(e) {
      let t = this.call(`ghostty_wasm_alloc_u8_array`, e);
      if (t === 0) throw Error(`libghostty-vt failed to allocate ${e} bytes`);
      return (new Uint8Array(this.memory.buffer, t, e).fill(0), t);
    }
    free(e, t) {
      e !== 0 && this.call(`ghostty_wasm_free_u8_array`, e, t);
    }
    allocOpaque() {
      let e = this.call(`ghostty_wasm_alloc_opaque`);
      if (e === 0) throw Error(`libghostty-vt failed to allocate an opaque pointer`);
      return (new DataView(this.memory.buffer).setUint32(e, 0, !0), e);
    }
    freeOpaque(e) {
      e !== 0 && this.call(`ghostty_wasm_free_opaque`, e);
    }
    readPointer(e) {
      return this.memoryDataView().getUint32(e, !0);
    }
    attachPtyWriter(e, t) {
      if (this.writePtyFunctionIndex === 0)
        throw Error(`libghostty-vt PTY callback trampoline is unavailable`);
      let n = this.nextPtyWriterId++;
      return (
        this.ptyWriters.set(n, t),
        this.call(`ghostty_terminal_set`, e, 0, n),
        this.call(`ghostty_terminal_set`, e, 1, this.writePtyFunctionIndex),
        n
      );
    }
    detachPtyWriter(e, t) {
      (this.call(`ghostty_terminal_set`, e, 1, 0),
        this.call(`ghostty_terminal_set`, e, 0, 0),
        this.ptyWriters.delete(t));
    }
    view(e, t) {
      return new DataView(this.memoryDataView().buffer, e, t);
    }
    bytes(e, t) {
      return new Uint8Array(this.memoryDataView().buffer, e, t);
    }
    memoryDataView() {
      return (this.refreshMemoryViews(), this.memoryView);
    }
    memoryBytes() {
      return (this.refreshMemoryViews(), this.memoryU8);
    }
    refreshMemoryViews() {
      this.memoryU8.byteLength === 0 &&
        ((this.memoryView = new DataView(this.memory.buffer)),
        (this.memoryU8 = new Uint8Array(this.memory.buffer)));
    }
    setField(e, t, n, r) {
      let i = this.layout(t).fields[n];
      if (!i) throw Error(`libghostty-vt field is unavailable: ${t}.${n}`);
      let a = this.memoryDataView(),
        o = e + i.offset;
      switch (i.type) {
        case `bool`:
        case `u8`:
          a.setUint8(o, r);
          return;
        case `u16`:
          a.setUint16(o, r, !0);
          return;
        case `i32`:
          a.setInt32(o, r, !0);
          return;
        case `u32`:
        case `enum`:
          a.setUint32(o, r, !0);
          return;
        case `u64`:
          a.setBigUint64(o, BigInt(r), !0);
          return;
        default:
          throw Error(`Unsupported libghostty-vt field type: ${i.type}`);
      }
    }
    readField(e, t, n) {
      let r = this.layout(t).fields[n];
      if (!r) throw Error(`libghostty-vt field is unavailable: ${t}.${n}`);
      let i = this.memoryDataView(),
        a = e + r.offset;
      switch (r.type) {
        case `bool`:
        case `u8`:
          return i.getUint8(a);
        case `u16`:
          return i.getUint16(a, !0);
        case `i32`:
          return i.getInt32(a, !0);
        case `u32`:
        case `enum`:
          return i.getUint32(a, !0);
        case `u64`:
          return Number(i.getBigUint64(a, !0));
        default:
          throw Error(`Unsupported libghostty-vt field type: ${r.type}`);
      }
    }
    async installWritePtyTrampoline() {
      let e = await fetch(ot);
      if (!e.ok) throw Error(`Unable to load the libghostty-vt PTY trampoline (${e.status})`);
      let t = (
          await WebAssembly.instantiate(await e.arrayBuffer(), {
            env: {
              t3_write_pty: (e, t, n, r) => {
                let i = this.ptyWriters.get(t);
                i && r !== 0 && i(st.decode(new Uint8Array(this.memory.buffer, n, r)));
              },
            },
          })
        ).instance.exports.ghostty_write_pty,
        n = this.exports.__indirect_function_table;
      if (typeof t != `function` || !(n instanceof WebAssembly.Table))
        throw Error(`libghostty-vt did not expose its callback table`);
      let r = n.length;
      (n.grow(1), n.set(r, t), (this.writePtyFunctionIndex = r));
    }
  },
  V = null;
function lt() {
  return (
    (V ??= ct.load().catch((e) => {
      throw ((V = null), e);
    })),
    V
  );
}
var H = 0,
  U = -3,
  ut = 1e7,
  W = 16,
  dt = 768,
  G = {
    cols: 1,
    rows: 2,
    dirty: 3,
    rowIterator: 4,
    background: 5,
    foreground: 6,
    cursor: 7,
    cursorHasValue: 8,
    cursorStyle: 10,
    cursorVisible: 11,
    cursorBlinking: 12,
    cursorInViewport: 14,
    cursorX: 15,
    cursorY: 16,
  },
  K = { dirty: 1, raw: 2, cells: 3 },
  q = {
    raw: 1,
    style: 2,
    graphemesLength: 3,
    graphemes: 4,
    background: 5,
    foreground: 6,
    selected: 7,
  },
  J = {
    keys: 0,
    values: 20,
    graphemesLength: 40,
    selected: 44,
    background: 48,
    foreground: 52,
    written: 56,
    size: 60,
  },
  Y = { wide: 3 },
  ft = { narrow: 0, wide: 1, spacerTail: 2, spacerHead: 3 },
  pt = /^\x1b\[13;(\d+)~$/,
  mt = new TextDecoder(`utf-8`, { ignoreBOM: !0 }),
  X = new TextDecoder(`utf-8`, { fatal: !0, ignoreBOM: !0 }),
  ht = new TextEncoder();
function gt(e) {
  try {
    return { data: X.decode(e), binary: !1 };
  } catch {
    return { data: String.fromCharCode(...e), binary: !0 };
  }
}
function _t(e, t, n, r, i, a) {
  let o = Math.max(1, Math.round(n));
  if (a) return { position: e, screen: t, cell: o, paddingStart: r, paddingEnd: i };
  let s = o / n,
    c = Math.round(r),
    l = Math.round(i);
  return {
    position: Math.max(0, c + (e - r) * s),
    screen: c + l + Math.floor((t - r - i) / n) * o,
    cell: o,
    paddingStart: c,
    paddingEnd: l,
  };
}
function vt(e, t) {
  let n = (e, t) => Math.floor((e * 155 + t * 100) / 255);
  return { r: n(e.r, t.r), g: n(e.g, t.g), b: n(e.b, t.b) };
}
function yt(e, t) {
  return e.r === t.r && e.g === t.g && e.b === t.b;
}
function bt(e, t, n = 0) {
  if (t === 1) return String.fromCodePoint(e.getUint32(n, !0));
  let r = 4096,
    i = ``;
  for (let a = 0; a < t; a += r) {
    let o = Math.min(r, t - a),
      s = Array(o);
    for (let t = 0; t < o; t += 1) s[t] = e.getUint32(n + (a + t) * 4, !0);
    i += String.fromCodePoint(...s);
  }
  return i;
}
var xt = class e {
  runtime;
  terminalSlot = 0;
  terminal = 0;
  renderStateSlot = 0;
  renderState = 0;
  rowIteratorSlot = 0;
  rowCellsSlot = 0;
  keyEncoderSlot = 0;
  keyEncoder = 0;
  keyEventSlot = 0;
  keyEvent = 0;
  mouseEncoderSlot = 0;
  mouseEncoder = 0;
  mouseEventSlot = 0;
  mouseEvent = 0;
  ptyWriterId = 0;
  ptyWriter = null;
  scratch = 0;
  graphemes = 0;
  graphemeCapacity = 0;
  style = 0;
  cellQuery = 0;
  scrollbar = 0;
  rows = [];
  rowColors = null;
  disposed = !1;
  keyboardLayoutMap;
  constructor(e) {
    ((this.runtime = e),
      nt().then((e) => {
        this.disposed || (this.keyboardLayoutMap = e);
      }));
  }
  static async create(t, n, r, i, a, o) {
    let s = new e(await lt());
    try {
      return (s.initialize(t, n, r, i, a, o), s);
    } catch (e) {
      throw (s.dispose(), e);
    }
  }
  initialize(e, t, n, r, i, a) {
    let o = this.runtime.layout(`GhosttyTerminalOptions`).size,
      s = this.runtime.alloc(o);
    (this.runtime.setField(s, `GhosttyTerminalOptions`, `cols`, e),
      this.runtime.setField(s, `GhosttyTerminalOptions`, `rows`, t),
      this.runtime.setField(s, `GhosttyTerminalOptions`, `max_scrollback`, ut),
      (this.terminalSlot = this.runtime.allocOpaque()));
    let c = this.runtime.call(`ghostty_terminal_new`, 0, this.terminalSlot, s);
    (this.runtime.free(s, o),
      this.assertSuccess(`ghostty_terminal_new`, c),
      (this.terminal = this.runtime.readPointer(this.terminalSlot)),
      this.applyDefaultCursorBlink(),
      (this.ptyWriter = a),
      (this.ptyWriterId = this.runtime.attachPtyWriter(this.terminal, a)),
      (this.renderStateSlot = this.runtime.allocOpaque()),
      this.assertSuccess(
        `ghostty_render_state_new`,
        this.runtime.call(`ghostty_render_state_new`, 0, this.renderStateSlot),
      ),
      (this.renderState = this.runtime.readPointer(this.renderStateSlot)),
      (this.rowIteratorSlot = this.runtime.allocOpaque()),
      this.assertSuccess(
        `ghostty_render_state_row_iterator_new`,
        this.runtime.call(`ghostty_render_state_row_iterator_new`, 0, this.rowIteratorSlot),
      ),
      (this.rowCellsSlot = this.runtime.allocOpaque()),
      this.assertSuccess(
        `ghostty_render_state_row_cells_new`,
        this.runtime.call(`ghostty_render_state_row_cells_new`, 0, this.rowCellsSlot),
      ),
      (this.keyEncoderSlot = this.runtime.allocOpaque()),
      this.assertSuccess(
        `ghostty_key_encoder_new`,
        this.runtime.call(`ghostty_key_encoder_new`, 0, this.keyEncoderSlot),
      ),
      (this.keyEncoder = this.runtime.readPointer(this.keyEncoderSlot)),
      (this.keyEventSlot = this.runtime.allocOpaque()),
      this.assertSuccess(
        `ghostty_key_event_new`,
        this.runtime.call(`ghostty_key_event_new`, 0, this.keyEventSlot),
      ),
      (this.keyEvent = this.runtime.readPointer(this.keyEventSlot)),
      (this.mouseEncoderSlot = this.runtime.allocOpaque()),
      this.assertSuccess(
        `ghostty_mouse_encoder_new`,
        this.runtime.call(`ghostty_mouse_encoder_new`, 0, this.mouseEncoderSlot),
      ),
      (this.mouseEncoder = this.runtime.readPointer(this.mouseEncoderSlot)),
      (this.mouseEventSlot = this.runtime.allocOpaque()),
      this.assertSuccess(
        `ghostty_mouse_event_new`,
        this.runtime.call(`ghostty_mouse_event_new`, 0, this.mouseEventSlot),
      ),
      (this.mouseEvent = this.runtime.readPointer(this.mouseEventSlot)),
      (this.scratch = this.runtime.alloc(16)));
    let l = this.runtime.layout(`GhosttyStyle`).size;
    ((this.style = this.runtime.alloc(l)),
      this.runtime.setField(this.style, `GhosttyStyle`, `size`, l),
      (this.cellQuery = this.runtime.alloc(J.size)));
    let u = this.runtime.memoryDataView(),
      d = [
        [q.style, this.style],
        [q.graphemesLength, this.cellQuery + J.graphemesLength],
        [q.selected, this.cellQuery + J.selected],
        [q.background, this.cellQuery + J.background],
        [q.foreground, this.cellQuery + J.foreground],
      ];
    for (let [e, [t, n]] of d.entries())
      (u.setUint32(this.cellQuery + J.keys + e * 4, t, !0),
        u.setUint32(this.cellQuery + J.values + e * 4, n, !0));
    ((this.scrollbar = this.runtime.alloc(this.runtime.layout(`GhosttyTerminalScrollbar`).size)),
      this.setTheme(i),
      this.resize(e, t, n, r));
  }
  write(e, t) {
    this.ensureActive();
    let n = typeof e == `string` ? ht.encode(e) : e;
    if (n.length === 0) return;
    let r = this.runtime.alloc(n.length);
    this.runtime.bytes(r, n.length).set(n);
    let i = t !== void 0 && this.isSynchronizedOutput();
    try {
      for (let e = 0; e < n.length;) {
        let a = i ? n.indexOf(27, e + 1) : -1,
          o = a === -1 ? n.length : a;
        (this.runtime.call(`ghostty_terminal_vt_write`, this.terminal, r + e, o - e),
          (e = o),
          i && !this.isSynchronizedOutput() && ((i = !1), t?.()));
      }
    } finally {
      this.runtime.free(r, n.length);
    }
  }
  resetAndWrite(e) {
    if (
      (this.ensureActive(),
      this.runtime.call(`ghostty_terminal_reset`, this.terminal),
      this.applyDefaultCursorBlink(),
      (this.rows = []),
      e.length === 0)
    )
      return;
    let t = this.ptyWriter;
    this.ptyWriterId !== 0 &&
      (this.runtime.detachPtyWriter(this.terminal, this.ptyWriterId), (this.ptyWriterId = 0));
    try {
      this.write(e);
    } finally {
      t !== null &&
        !this.disposed &&
        (this.ptyWriterId = this.runtime.attachPtyWriter(this.terminal, t));
    }
  }
  resize(e, t, n, r) {
    (this.ensureActive(),
      this.assertSuccess(
        `ghostty_terminal_resize`,
        this.runtime.call(
          `ghostty_terminal_resize`,
          this.terminal,
          Math.max(1, Math.min(65535, e)),
          Math.max(1, Math.min(65535, t)),
          Math.max(1, Math.round(n)),
          Math.max(1, Math.round(r)),
        ),
      ));
  }
  applyDefaultCursorBlink() {
    let e = this.runtime.alloc(1);
    ((this.runtime.bytes(e, 1)[0] = 1),
      this.runtime.call(`ghostty_terminal_set`, this.terminal, 23, e),
      this.runtime.free(e, 1));
  }
  setTheme(e) {
    this.ensureActive();
    let t = this.runtime.alloc(3);
    for (let [n, r] of [
      [11, e.foreground],
      [12, e.background],
      [13, e.cursor],
    ])
      (this.runtime.bytes(t, 3).set([r.r, r.g, r.b]),
        this.runtime.call(`ghostty_terminal_set`, this.terminal, n, t));
    (this.runtime.free(t, 3), e.palette && this.setPalette(e.palette));
  }
  setPalette(e) {
    let t = this.runtime.alloc(dt);
    this.runtime.call(`ghostty_terminal_get`, this.terminal, 25, t);
    let n = this.runtime.bytes(t, dt);
    (e.slice(0, 16).forEach((e, t) => {
      n.set([e.r, e.g, e.b], t * 3);
    }),
      this.runtime.call(`ghostty_terminal_set`, this.terminal, 14, t),
      this.runtime.free(t, dt));
  }
  scroll(e) {
    this.ensureActive();
    let t = this.runtime.layout(`GhosttyTerminalScrollViewport`),
      n = this.runtime.alloc(t.size);
    this.runtime.setField(n, `GhosttyTerminalScrollViewport`, `tag`, 2);
    let r = t.fields.value;
    (this.runtime.view(n + r.offset, r.size).setInt32(0, e, !0),
      this.runtime.call(`ghostty_terminal_scroll_viewport`, this.terminal, n),
      this.runtime.free(n, t.size));
  }
  scrollToBottom() {
    this.ensureActive();
    let e = this.runtime.layout(`GhosttyTerminalScrollViewport`),
      t = this.runtime.alloc(e.size);
    (this.runtime.setField(t, `GhosttyTerminalScrollViewport`, `tag`, 1),
      this.runtime.call(`ghostty_terminal_scroll_viewport`, this.terminal, t),
      this.runtime.free(t, e.size));
  }
  isViewportActive() {
    return (
      this.ensureActive(),
      (this.runtime.bytes(this.scratch, 1)[0] = 0),
      this.runtime.call(`ghostty_terminal_get`, this.terminal, 32, this.scratch) === H &&
        this.runtime.bytes(this.scratch, 1)[0] !== 0
    );
  }
  scrollbarState() {
    this.ensureActive();
    let e = this.runtime.layout(`GhosttyTerminalScrollbar`);
    return (
      this.runtime.bytes(this.scrollbar, e.size).fill(0),
      this.runtime.call(`ghostty_terminal_get`, this.terminal, 9, this.scrollbar) === H
        ? {
            total: this.runtime.readField(this.scrollbar, `GhosttyTerminalScrollbar`, `total`),
            offset: this.runtime.readField(this.scrollbar, `GhosttyTerminalScrollbar`, `offset`),
            len: this.runtime.readField(this.scrollbar, `GhosttyTerminalScrollbar`, `len`),
          }
        : null
    );
  }
  isMouseTracking() {
    return (
      this.ensureActive(),
      (this.runtime.bytes(this.scratch, 1)[0] = 0),
      this.runtime.call(`ghostty_terminal_get`, this.terminal, 11, this.scratch) === H &&
        this.runtime.bytes(this.scratch, 1)[0] !== 0
    );
  }
  isMouseAnyEventTracking() {
    return (this.ensureActive(), this.modeEnabled(1003));
  }
  isSynchronizedOutput() {
    return (this.ensureActive(), this.modeEnabled(2026));
  }
  endSynchronizedOutput() {
    (this.ensureActive(),
      this.assertSuccess(
        `ghostty_terminal_mode_set`,
        this.runtime.call(`ghostty_terminal_mode_set`, this.terminal, 2026, 0),
      ));
  }
  isAlternateScreen() {
    return (
      this.ensureActive(),
      this.runtime.bytes(this.scratch, 4).fill(0),
      this.runtime.call(`ghostty_terminal_get`, this.terminal, 6, this.scratch) === H &&
        this.runtime.view(this.scratch, 4).getUint32(0, !0) === 1
    );
  }
  isApplicationCursorKeys() {
    return (this.ensureActive(), this.modeEnabled(1));
  }
  encodeKey(e, t = `press`) {
    (this.ensureActive(),
      this.runtime.call(`ghostty_key_encoder_setopt_from_terminal`, this.keyEncoder, this.terminal),
      this.runtime.call(
        `ghostty_key_event_set_action`,
        this.keyEvent,
        t === `release` ? 0 : e.repeat ? 2 : 1,
      ),
      this.runtime.call(`ghostty_key_event_set_key`, this.keyEvent, tt(e)));
    let n =
      +!!e.shiftKey |
      (e.ctrlKey ? 2 : 0) |
      (e.altKey ? 4 : 0) |
      (e.metaKey ? 8 : 0) |
      (e.getModifierState(`CapsLock`) ? 16 : 0) |
      (e.getModifierState(`NumLock`) ? 32 : 0);
    (this.runtime.call(`ghostty_key_event_set_mods`, this.keyEvent, n),
      this.runtime.call(`ghostty_key_event_set_consumed_mods`, this.keyEvent, rt(e)),
      this.runtime.call(`ghostty_key_event_set_composing`, this.keyEvent, +!!e.isComposing),
      this.runtime.call(
        `ghostty_key_event_set_unshifted_codepoint`,
        this.keyEvent,
        it(e, this.keyboardLayoutMap),
      ));
    let r = e.key.length === 1 ? e.key : ``,
      i = ht.encode(r),
      a = i.length === 0 ? 0 : this.runtime.alloc(i.length);
    (a !== 0 && this.runtime.bytes(a, i.length).set(i),
      this.runtime.call(`ghostty_key_event_set_utf8`, this.keyEvent, a, i.length));
    let o = this.runtime.call(`ghostty_wasm_alloc_usize`),
      s = mt.decode(
        this.encodeOutput(o, (e, t) =>
          this.runtime.call(`ghostty_key_encoder_encode`, this.keyEncoder, this.keyEvent, e, t, o),
        ),
      );
    return (
      this.runtime.call(`ghostty_wasm_free_usize`, o),
      a !== 0 && this.runtime.free(a, i.length),
      pt.test(s) && this.modeEnabled(66) && this.kittyKeyboardFlags() === 0
        ? s.replace(pt, `\x1B[1;$1R`)
        : s
    );
  }
  encodePaste(e) {
    this.ensureActive();
    let t = ht.encode(e);
    if (t.length === 0) return ``;
    let n = this.runtime.alloc(t.length);
    this.runtime.bytes(n, t.length).set(t);
    let r = this.modeEnabled(2004),
      i = this.runtime.call(`ghostty_wasm_alloc_usize`),
      a = ``,
      o = this.runtime.call(`ghostty_paste_encode`, n, t.length, +!!r, 0, 0, i),
      s = this.runtime.view(i, 4).getUint32(0, !0);
    if (o === U && s > 0) {
      let e = this.runtime.alloc(s),
        o = this.runtime.call(`ghostty_paste_encode`, n, t.length, +!!r, e, s, i),
        c = this.runtime.view(i, 4).getUint32(0, !0);
      ((a = o === H ? mt.decode(this.runtime.bytes(e, c)) : ``), this.runtime.free(e, s));
    }
    return (this.runtime.call(`ghostty_wasm_free_usize`, i), this.runtime.free(n, t.length), a);
  }
  encodeFocus(e) {
    if ((this.ensureActive(), !this.modeEnabled(1004))) return ``;
    let t = this.runtime.call(`ghostty_wasm_alloc_usize`),
      n = mt.decode(
        this.encodeOutput(t, (n, r) => this.runtime.call(`ghostty_focus_encode`, +!e, n, r, t)),
      );
    return (this.runtime.call(`ghostty_wasm_free_usize`, t), n);
  }
  encodeMouse(e) {
    (this.ensureActive(),
      this.runtime.call(
        `ghostty_mouse_encoder_setopt_from_terminal`,
        this.mouseEncoder,
        this.terminal,
      ));
    let t = this.modeEnabled(1016),
      n = _t(e.x, e.screenWidth, e.cellWidth, e.paddingLeft, e.paddingRight, t),
      r = _t(e.y, e.screenHeight, e.cellHeight, e.paddingTop, e.paddingBottom, t),
      i = this.runtime.layout(`GhosttyMouseEncoderSize`),
      a = this.runtime.alloc(i.size);
    for (let [e, t] of [
      [`size`, i.size],
      [`screen_width`, n.screen],
      [`screen_height`, r.screen],
      [`cell_width`, n.cell],
      [`cell_height`, r.cell],
      [`padding_top`, r.paddingStart],
      [`padding_bottom`, r.paddingEnd],
      [`padding_right`, n.paddingEnd],
      [`padding_left`, n.paddingStart],
    ])
      this.runtime.setField(a, `GhosttyMouseEncoderSize`, e, Math.max(0, Math.round(t)));
    (this.runtime.call(`ghostty_mouse_encoder_setopt`, this.mouseEncoder, 2, a),
      this.runtime.free(a, i.size),
      (this.runtime.bytes(this.scratch, 1)[0] = +!!e.anyButtonPressed),
      this.runtime.call(`ghostty_mouse_encoder_setopt`, this.mouseEncoder, 3, this.scratch),
      (this.runtime.bytes(this.scratch, 1)[0] = 1),
      this.runtime.call(`ghostty_mouse_encoder_setopt`, this.mouseEncoder, 4, this.scratch),
      this.runtime.call(
        `ghostty_mouse_event_set_action`,
        this.mouseEvent,
        e.action === `press` ? 0 : e.action === `release` ? 1 : 2,
      ),
      e.button === null
        ? this.runtime.call(`ghostty_mouse_event_clear_button`, this.mouseEvent)
        : this.runtime.call(`ghostty_mouse_event_set_button`, this.mouseEvent, e.button),
      this.runtime.call(`ghostty_mouse_event_set_mods`, this.mouseEvent, e.mods));
    let o = this.runtime.layout(`GhosttyMousePosition`),
      s = this.runtime.alloc(o.size),
      c = this.runtime.view(s, o.size);
    (c.setFloat32(o.fields.x.offset, n.position, !0),
      c.setFloat32(o.fields.y.offset, r.position, !0),
      this.runtime.call(`ghostty_mouse_event_set_position`, this.mouseEvent, s),
      this.runtime.free(s, o.size));
    let l = this.runtime.call(`ghostty_wasm_alloc_usize`),
      u = this.encodeOutput(l, (e, t) =>
        this.runtime.call(
          `ghostty_mouse_encoder_encode`,
          this.mouseEncoder,
          this.mouseEvent,
          e,
          t,
          l,
        ),
      );
    return (this.runtime.call(`ghostty_wasm_free_usize`, l), gt(u));
  }
  setSelection(e, t) {
    this.ensureActive();
    let n = this.runtime.layout(`GhosttySelection`),
      r = this.runtime.layout(`GhosttyGridRef`).size,
      i = this.runtime.alloc(n.size),
      a = 0,
      o = 0;
    try {
      (this.runtime.setField(i, `GhosttySelection`, `size`, n.size),
        (a = this.gridRef(e.x, e.y, e.tag ?? 1)),
        (o = this.gridRef(t.x, t.y, t.tag ?? 1)));
      let r = n.fields.start,
        s = n.fields.end;
      (this.runtime.bytes(i + r.offset, r.size).set(this.runtime.bytes(a, r.size)),
        this.runtime.bytes(i + s.offset, s.size).set(this.runtime.bytes(o, s.size)),
        this.runtime.call(`ghostty_terminal_set`, this.terminal, 21, i));
    } finally {
      (this.runtime.free(a, r), this.runtime.free(o, r), this.runtime.free(i, n.size));
    }
  }
  selectAll() {
    this.ensureActive();
    let e = this.runtime.layout(`GhosttySelection`),
      t = this.runtime.alloc(e.size);
    try {
      if (
        (this.runtime.setField(t, `GhosttySelection`, `size`, e.size),
        this.runtime.call(`ghostty_terminal_select_all`, this.terminal, t) !== H)
      )
        return null;
      let n = this.pointFromGridRef(t + e.fields.start.offset, 2),
        r = this.pointFromGridRef(t + e.fields.end.offset, 2);
      return !n || !r
        ? null
        : (this.runtime.call(`ghostty_terminal_set`, this.terminal, 21, t), { start: n, end: r });
    } finally {
      this.runtime.free(t, e.size);
    }
  }
  selectionRange() {
    this.ensureActive();
    let e = this.runtime.layout(`GhosttySelection`),
      t = this.runtime.alloc(e.size);
    try {
      if (
        (this.runtime.setField(t, `GhosttySelection`, `size`, e.size),
        this.runtime.call(`ghostty_terminal_get`, this.terminal, 31, t) !== H)
      )
        return null;
      let n = this.pointFromGridRef(t + e.fields.start.offset, 2),
        r = this.pointFromGridRef(t + e.fields.end.offset, 2);
      return n && r ? { start: n, end: r } : null;
    } finally {
      this.runtime.free(t, e.size);
    }
  }
  selectWord(e, t) {
    return this.selectAt(`GhosttyTerminalSelectWordOptions`, `ghostty_terminal_select_word`, e, t);
  }
  selectLine(e, t) {
    return this.selectAt(`GhosttyTerminalSelectLineOptions`, `ghostty_terminal_select_line`, e, t);
  }
  hyperlinkAt(e, t) {
    this.ensureActive();
    let n = this.gridRef(e, t),
      r = this.runtime.call(`ghostty_wasm_alloc_usize`),
      i = this.runtime.call(`ghostty_grid_ref_hyperlink_uri`, n, 0, 0, r),
      a = this.runtime.view(r, 4).getUint32(0, !0),
      o = null;
    if (i === U && a > 0) {
      let e = this.runtime.alloc(a),
        t = this.runtime.call(`ghostty_grid_ref_hyperlink_uri`, n, e, a, r),
        i = this.runtime.view(r, 4).getUint32(0, !0);
      (t === H && i > 0 && (o = mt.decode(this.runtime.bytes(e, i))), this.runtime.free(e, a));
    }
    return (
      this.runtime.call(`ghostty_wasm_free_usize`, r),
      this.runtime.free(n, this.runtime.layout(`GhosttyGridRef`).size),
      o
    );
  }
  clearSelection() {
    (this.ensureActive(), this.runtime.call(`ghostty_terminal_set`, this.terminal, 21, 0));
  }
  snapshot() {
    (this.ensureActive(),
      this.assertSuccess(
        `ghostty_render_state_update`,
        this.runtime.call(`ghostty_render_state_update`, this.renderState, this.terminal),
      ));
    let e = this.getU16(G.cols),
      t = this.getU16(G.rows),
      n = this.getColor(G.foreground, { r: 229, g: 231, b: 235 }),
      r = this.getColor(G.background, { r: 0, g: 0, b: 0 }),
      i =
        this.rowColors !== null &&
        (!yt(this.rowColors.foreground, n) || !yt(this.rowColors.background, r));
    this.rowColors = { foreground: n, background: r };
    let a = i ? 2 : this.getU32(G.dirty),
      o = this.getBool(G.cursorHasValue) ? this.getColor(G.cursor, n) : n,
      s = this.getBool(G.cursorInViewport),
      c = this.getBool(G.cursorVisible) && s,
      l = s ? this.getU16(G.cursorX) : -1,
      u = s ? this.getU16(G.cursorY) : -1;
    (this.rows.length !== t || this.rows.some((t) => t.cells.length !== e)) &&
      (this.rows = Array.from({ length: t }, () => ({
        cells: Array.from({ length: e }, () => this.emptyCell(n, r)),
        text: ``,
        isWrapContinuation: !1,
        wrapsToNext: !1,
      })));
    let d = new Set();
    if (a !== 0) {
      this.assertSuccess(
        `ghostty_render_state_get(row iterator)`,
        this.runtime.call(
          `ghostty_render_state_get`,
          this.renderState,
          G.rowIterator,
          this.rowIteratorSlot,
        ),
      );
      let i = this.runtime.readPointer(this.rowIteratorSlot),
        o = 0;
      for (; o < t && this.runtime.call(`ghostty_render_state_row_iterator_next`, i) !== 0;)
        ((a === 2 || this.getRowBool(i, K.dirty)) &&
          ((this.rows[o] = this.readRow(i, e, n, r)),
          d.add(o),
          (this.runtime.memoryBytes()[this.scratch] = 0),
          this.runtime.call(`ghostty_render_state_row_set`, i, 0, this.scratch)),
          (o += 1));
      (this.runtime.memoryDataView().setUint32(this.scratch, 0, !0),
        this.runtime.call(`ghostty_render_state_set`, this.renderState, 0, this.scratch));
    }
    return {
      cols: e,
      rows: t,
      foreground: n,
      background: r,
      cursor: o,
      cursorX: l,
      cursorY: u,
      cursorVisible: c,
      cursorBlinking: this.getBool(G.cursorBlinking),
      cursorStyle: this.getU32(G.cursorStyle),
      dirtyRows: d,
      rowData: this.rows,
    };
  }
  selectionText() {
    this.ensureActive();
    let e = this.runtime.alloc(W),
      t = this.runtime.view(e, W);
    (t.setUint32(0, W, !0),
      t.setUint32(4, 0, !0),
      t.setUint8(8, 1),
      t.setUint8(9, 1),
      t.setUint32(12, 0, !0));
    let n = this.runtime.call(`ghostty_wasm_alloc_usize`),
      r = this.runtime.call(`ghostty_terminal_selection_format_buf`, this.terminal, e, 0, 0, n),
      i = this.runtime.view(n, 4).getUint32(0, !0),
      a = ``;
    if (r === U && i > 0) {
      let t = this.runtime.alloc(i),
        r = this.runtime.call(`ghostty_terminal_selection_format_buf`, this.terminal, e, t, i, n),
        o = this.runtime.view(n, 4).getUint32(0, !0);
      (r === H && (a = mt.decode(this.runtime.bytes(t, o))), this.runtime.free(t, i));
    }
    return (this.runtime.call(`ghostty_wasm_free_usize`, n), this.runtime.free(e, W), a);
  }
  viewportPointToScreen(e, t) {
    return this.convertPoint(e, t, 1, 2);
  }
  screenPointToViewport(e, t) {
    return this.convertPoint(e, t, 2, 1);
  }
  convertPoint(e, t, n, r) {
    this.ensureActive();
    let i = this.gridRef(e, t, n),
      a = this.pointFromGridRef(i, r);
    return (this.runtime.free(i, this.runtime.layout(`GhosttyGridRef`).size), a);
  }
  dispose() {
    if (!this.disposed) {
      if (
        ((this.disposed = !0),
        this.mouseEvent && this.runtime.call(`ghostty_mouse_event_free`, this.mouseEvent),
        this.mouseEncoder && this.runtime.call(`ghostty_mouse_encoder_free`, this.mouseEncoder),
        this.keyEvent && this.runtime.call(`ghostty_key_event_free`, this.keyEvent),
        this.keyEncoder && this.runtime.call(`ghostty_key_encoder_free`, this.keyEncoder),
        this.rowCellsSlot)
      ) {
        let e = this.runtime.readPointer(this.rowCellsSlot);
        e && this.runtime.call(`ghostty_render_state_row_cells_free`, e);
      }
      if (this.rowIteratorSlot) {
        let e = this.runtime.readPointer(this.rowIteratorSlot);
        e && this.runtime.call(`ghostty_render_state_row_iterator_free`, e);
      }
      (this.renderState && this.runtime.call(`ghostty_render_state_free`, this.renderState),
        this.terminal &&
          (this.ptyWriterId && this.runtime.detachPtyWriter(this.terminal, this.ptyWriterId),
          this.runtime.call(`ghostty_terminal_free`, this.terminal)),
        this.style && this.runtime.free(this.style, this.runtime.layout(`GhosttyStyle`).size),
        this.cellQuery && this.runtime.free(this.cellQuery, J.size),
        this.scrollbar &&
          this.runtime.free(this.scrollbar, this.runtime.layout(`GhosttyTerminalScrollbar`).size),
        this.scratch && this.runtime.free(this.scratch, 16),
        this.graphemes && this.runtime.free(this.graphemes, this.graphemeCapacity));
      for (let e of [
        this.mouseEventSlot,
        this.mouseEncoderSlot,
        this.keyEventSlot,
        this.keyEncoderSlot,
        this.rowCellsSlot,
        this.rowIteratorSlot,
        this.renderStateSlot,
        this.terminalSlot,
      ])
        this.runtime.freeOpaque(e);
    }
  }
  kittyKeyboardFlags() {
    return (
      (this.runtime.bytes(this.scratch, 1)[0] = 0),
      this.runtime.call(`ghostty_terminal_get`, this.terminal, 8, this.scratch),
      this.runtime.bytes(this.scratch, 1)[0]
    );
  }
  modeEnabled(e) {
    return (
      (this.runtime.bytes(this.scratch, 1)[0] = 0),
      this.runtime.call(`ghostty_terminal_mode_get`, this.terminal, e, this.scratch) === H &&
        this.runtime.bytes(this.scratch, 1)[0] !== 0
    );
  }
  encodeOutput(e, t) {
    let n = t(0, 0),
      r = this.runtime.view(e, 4).getUint32(0, !0);
    if ((n === H && r === 0) || n !== U || r === 0) return new Uint8Array();
    let i = this.runtime.alloc(r),
      a = t(i, r),
      o = this.runtime.view(e, 4).getUint32(0, !0),
      s = a === H ? this.runtime.bytes(i, o).slice() : new Uint8Array();
    return (this.runtime.free(i, r), s);
  }
  readRow(e, t, n, r) {
    this.assertSuccess(
      `ghostty_render_state_row_get(raw)`,
      this.runtime.call(`ghostty_render_state_row_get`, e, K.raw, this.scratch),
    );
    let i = this.runtime.memoryDataView().getBigUint64(this.scratch, !0);
    ((this.runtime.memoryBytes()[this.scratch + 8] = 0),
      this.assertSuccess(
        `ghostty_row_get(wrap continuation)`,
        this.runtime.call(`ghostty_row_get`, i, 2, this.scratch + 8),
      ));
    let a = this.runtime.memoryBytes()[this.scratch + 8] !== 0;
    ((this.runtime.memoryBytes()[this.scratch + 8] = 0),
      this.assertSuccess(
        `ghostty_row_get(wrap)`,
        this.runtime.call(`ghostty_row_get`, i, 1, this.scratch + 8),
      ));
    let o = this.runtime.memoryBytes()[this.scratch + 8] !== 0;
    this.assertSuccess(
      `ghostty_render_state_row_get(cells)`,
      this.runtime.call(`ghostty_render_state_row_get`, e, K.cells, this.rowCellsSlot),
    );
    let s = this.runtime.readPointer(this.rowCellsSlot),
      { size: c, fields: l } = this.runtime.layout(`GhosttyStyle`),
      u = this.runtime.fn(`ghostty_render_state_row_cells_next`),
      d = this.runtime.fn(`ghostty_render_state_row_cells_get_multi`),
      f = [];
    for (; f.length < t && u(s) !== 0;) {
      (this.runtime.memoryBytes().fill(0, this.style, this.style + c),
        this.runtime.setField(this.style, `GhosttyStyle`, `size`, c));
      let e = d(
          s,
          5,
          this.cellQuery + J.keys,
          this.cellQuery + J.values,
          this.cellQuery + J.written,
        ),
        i = this.runtime.memoryDataView(),
        a = i.getUint32(this.cellQuery + J.written, !0);
      a < 3 && this.assertSuccess(`ghostty_render_state_row_cells_get_multi`, e);
      let o = i.getUint32(this.cellQuery + J.graphemesLength, !0),
        u = i.getUint8(this.cellQuery + J.selected) !== 0,
        p = a >= 4 ? this.readColor(this.cellQuery + J.background) : r,
        m =
          a === 5
            ? this.readColor(this.cellQuery + J.foreground)
            : a === 3
              ? this.getCellColor(s, q.foreground, n)
              : n,
        h = ``;
      if (o > 0) {
        let e = o * 4;
        if (e > this.graphemeCapacity) {
          let t = Math.max(e, this.graphemeCapacity * 2),
            n = this.runtime.alloc(t);
          (this.runtime.free(this.graphemes, this.graphemeCapacity),
            (this.graphemes = n),
            (this.graphemeCapacity = t));
        }
        this.runtime.call(`ghostty_render_state_row_cells_get`, s, q.graphemes, this.graphemes) ===
          H && (h = bt(this.runtime.memoryDataView(), o, this.graphemes));
      }
      let g = 0;
      if (h.length === 0 && (f.at(-1)?.text.length || f.length === t - 1)) {
        this.assertSuccess(
          `ghostty_render_state_row_cells_get(raw)`,
          this.runtime.call(`ghostty_render_state_row_cells_get`, s, q.raw, this.scratch),
        );
        let e = this.runtime.memoryDataView().getBigUint64(this.scratch, !0);
        (this.runtime.memoryDataView().setUint32(this.scratch + 8, 0, !0),
          this.assertSuccess(
            `ghostty_cell_get(wide)`,
            this.runtime.call(`ghostty_cell_get`, e, Y.wide, this.scratch + 8),
          ),
          (g = this.runtime.memoryDataView().getUint32(this.scratch + 8, !0)));
      }
      let _ = this.runtime.memoryDataView();
      (_.getUint8(this.style + l.inverse.offset) !== 0 && ([m, p] = [p, m]),
        _.getUint8(this.style + l.faint.offset) !== 0 && (m = vt(m, p)),
        f.push({
          text: h,
          wide: g,
          foreground: m,
          background: p,
          bold: _.getUint8(this.style + l.bold.offset) !== 0,
          italic: _.getUint8(this.style + l.italic.offset) !== 0,
          invisible: _.getUint8(this.style + l.invisible.offset) !== 0,
          strikethrough: _.getUint8(this.style + l.strikethrough.offset) !== 0,
          overline: _.getUint8(this.style + l.overline.offset) !== 0,
          underline: _.getInt32(this.style + l.underline.offset, !0) !== 0,
          selected: u,
        }));
    }
    for (; f.length < t;) f.push(this.emptyCell(n, r));
    return {
      cells: f,
      text: f
        .map((e) => e.text || ` `)
        .join(``)
        .trimEnd(),
      isWrapContinuation: a,
      wrapsToNext: o,
    };
  }
  gridRef(e, t, n = 1) {
    let r = this.runtime.layout(`GhosttyPoint`),
      i = this.runtime.alloc(r.size);
    this.runtime.setField(i, `GhosttyPoint`, `tag`, n);
    let a = r.fields.value,
      o = a.offset,
      s = this.runtime.view(i + o, a.size);
    (s.setUint16(0, Math.max(0, e), !0), s.setUint32(4, Math.max(0, t), !0));
    let c = this.runtime.layout(`GhosttyGridRef`).size,
      l = this.runtime.alloc(c);
    this.runtime.setField(l, `GhosttyGridRef`, `size`, c);
    let u = this.runtime.call(`ghostty_terminal_grid_ref`, this.terminal, i, l);
    return (
      this.runtime.free(i, r.size),
      u !== H && (this.runtime.free(l, c), this.assertSuccess(`ghostty_terminal_grid_ref`, u)),
      l
    );
  }
  selectAt(e, t, n, r) {
    this.ensureActive();
    let i = this.runtime.layout(e),
      a = this.runtime.layout(`GhosttySelection`),
      o = this.runtime.alloc(i.size),
      s = 0,
      c = 0,
      l = null;
    try {
      (this.runtime.setField(o, e, `size`, i.size), (s = this.gridRef(n, r)));
      let u = i.fields.ref;
      if (
        (this.runtime.bytes(o + u.offset, u.size).set(this.runtime.bytes(s, u.size)),
        (c = this.runtime.alloc(a.size)),
        this.runtime.setField(c, `GhosttySelection`, `size`, a.size),
        this.runtime.call(t, this.terminal, o, c) === H)
      ) {
        let e = c + a.fields.start.offset,
          t = c + a.fields.end.offset,
          n = this.pointFromGridRef(e, 1),
          r = this.pointFromGridRef(t, 1),
          i = this.pointFromGridRef(e, 2),
          o = this.pointFromGridRef(t, 2);
        (n && r && i && o && (l = { viewport: { start: n, end: r }, screen: { start: i, end: o } }),
          this.runtime.call(`ghostty_terminal_set`, this.terminal, 21, c));
      }
    } finally {
      (this.runtime.free(c, a.size),
        this.runtime.free(s, this.runtime.layout(`GhosttyGridRef`).size),
        this.runtime.free(o, i.size));
    }
    return l;
  }
  pointFromGridRef(e, t) {
    let n = this.runtime.layout(`GhosttyPointCoordinate`),
      r = this.runtime.alloc(n.size),
      i =
        this.runtime.call(`ghostty_terminal_point_from_grid_ref`, this.terminal, e, t, r) === H
          ? {
              x: this.runtime.readField(r, `GhosttyPointCoordinate`, `x`),
              y: this.runtime.readField(r, `GhosttyPointCoordinate`, `y`),
            }
          : null;
    return (this.runtime.free(r, n.size), i);
  }
  getU16(e) {
    return (
      this.runtime.memoryDataView().setUint16(this.scratch, 0, !0),
      this.assertSuccess(
        `ghostty_render_state_get`,
        this.runtime.call(`ghostty_render_state_get`, this.renderState, e, this.scratch),
      ),
      this.runtime.memoryDataView().getUint16(this.scratch, !0)
    );
  }
  getU32(e) {
    return (
      this.runtime.memoryDataView().setUint32(this.scratch, 0, !0),
      this.assertSuccess(
        `ghostty_render_state_get`,
        this.runtime.call(`ghostty_render_state_get`, this.renderState, e, this.scratch),
      ),
      this.runtime.memoryDataView().getUint32(this.scratch, !0)
    );
  }
  getBool(e) {
    return (
      (this.runtime.memoryBytes()[this.scratch] = 0),
      this.assertSuccess(
        `ghostty_render_state_get`,
        this.runtime.call(`ghostty_render_state_get`, this.renderState, e, this.scratch),
      ),
      this.runtime.memoryBytes()[this.scratch] !== 0
    );
  }
  getColor(e, t) {
    return (
      this.runtime.memoryBytes().fill(0, this.scratch, this.scratch + 3),
      this.runtime.call(`ghostty_render_state_get`, this.renderState, e, this.scratch) === H
        ? this.readColor(this.scratch)
        : t
    );
  }
  getRowBool(e, t) {
    return (
      (this.runtime.memoryBytes()[this.scratch] = 0),
      this.runtime.call(`ghostty_render_state_row_get`, e, t, this.scratch) === H &&
        this.runtime.memoryBytes()[this.scratch] !== 0
    );
  }
  getCellColor(e, t, n) {
    return (
      this.runtime.memoryBytes().fill(0, this.scratch, this.scratch + 3),
      this.runtime.call(`ghostty_render_state_row_cells_get`, e, t, this.scratch) === H
        ? this.readColor(this.scratch)
        : n
    );
  }
  readColor(e) {
    let t = this.runtime.memoryDataView();
    return { r: t.getUint8(e), g: t.getUint8(e + 1), b: t.getUint8(e + 2) };
  }
  emptyCell(e, t) {
    return {
      text: ``,
      wide: 0,
      foreground: e,
      background: t,
      bold: !1,
      italic: !1,
      invisible: !1,
      strikethrough: !1,
      overline: !1,
      underline: !1,
      selected: !1,
    };
  }
  assertSuccess(e, t) {
    if (t !== H) throw Error(`${e} failed with result ${t}`);
  }
  ensureActive() {
    if (this.disposed) throw Error(`libghostty-vt terminal has been disposed`);
  }
};
function St(e, t) {
  return yt(e, t);
}
var Ct = `rgba(72, 122, 191, 0.35)`,
  wt = ``,
  Tt = ``,
  Et = ``,
  Dt = ``;
function Z(e) {
  return `rgb(${e.r}, ${e.g}, ${e.b})`;
}
function Ot(e, t) {
  return (
    St(e.foreground, t.foreground) &&
    e.bold === t.bold &&
    e.italic === t.italic &&
    e.invisible === t.invisible
  );
}
function kt(e) {
  return e === wt || e === Tt || e === Et || e === Dt;
}
function At(e, t, n, r, i, a, o) {
  let s = n + i,
    c = r + a / 2;
  if (t === Et || t === Dt) {
    let [l, u, d] = t === Et ? [n, -Math.PI / 2, -1] : [s, Math.PI / 2, 1];
    (e.beginPath(),
      e.ellipse(l, c, i, a / 2, 0, u, u + Math.PI),
      e.closePath(),
      e.rect(Math.min(l, l + d * o), r, o, a),
      e.fill());
    return;
  }
  let [l, u] = t === wt ? [n, s] : [s, n];
  (e.beginPath(), e.moveTo(l, r), e.lineTo(u, c), e.lineTo(l, r + a), e.closePath(), e.fill());
}
function jt(e, t, n) {
  let r = t + 1;
  for (; r < e.length;) {
    let t = e[r];
    if (!t) break;
    if (t.wide === ft.spacerTail) r += 1;
    else {
      if (t.text.length === 0 || kt(t.text) || !n(t)) break;
      r += 1;
    }
  }
  return r;
}
function Mt(e, t) {
  return e[t + 1]?.wide === ft.spacerTail;
}
function Nt(e, t, n, r, i, a, o, s) {
  let c = n;
  for (; c < r;) {
    let l = c;
    for (; l < r && !Mt(t, l);) l += 1;
    if (l > c) {
      let u =
        c === n && l === r
          ? i
          : t
              .slice(c, l)
              .map((e) => e.text)
              .join(``);
      e.fillText(u, a + (c - n) * s, o, (l - c) * s);
    }
    if (l === r) break;
    ((e.textAlign = `center`),
      e.fillText(t[l]?.text ?? ``, a + (l - n + 1) * s, o, s * 2),
      (e.textAlign = `start`),
      (c = l + 2));
  }
}
function Pt(e, t, n, r, i, a, o) {
  (n && e.fillRect(r, i + o.height - 2, a, 1),
    t.strikethrough && e.fillRect(r, i + Math.floor(o.height * 0.55), a, 1),
    t.overline && e.fillRect(r, i + 1, a, 1));
}
function Ft(e, t, n) {
  return `${e.italic ? `italic` : `normal`} ${e.bold ? `700` : `400`} ${t}px ${n}`;
}
function It(e, t, n) {
  e.font = `normal 400 ${t}px ${n}`;
  let r = e.measureText(`M`),
    i = e.measureText(`Mg`),
    a = i.actualBoundingBoxAscent || t,
    o = a + i.actualBoundingBoxDescent,
    s = Math.max(1, Math.round(t * 1.35), Math.ceil(o));
  return { width: Math.max(1, r.width), height: s, baseline: Math.round((s - o) / 2 + a) };
}
function Lt(e, t, n, r) {
  return {
    cols: Math.max(1, Math.floor((e - r * 2) / n.width)),
    rows: Math.max(1, Math.floor((t - r * 2) / n.height)),
  };
}
function Rt(e) {
  let {
      context: t,
      snapshot: n,
      metrics: r,
      fontSize: i,
      fontFamily: a,
      padding: o,
      forceFull: s,
      cursorOn: c,
      previousCursorY: l,
    } = e,
    u = e.focused ?? !0,
    d = e.selectionBackground ?? Ct,
    f = e.hoveredLinkRange ?? null,
    p = e.originY ?? o,
    m = t.getTransform(),
    h = (e) => Math.round((p + e * r.height) * m.d) / m.d,
    g = t.canvas.width / m.a,
    _ = s ? Array.from({ length: n.rows }, (e, t) => t) : [...n.dirtyRows];
  (l != null && l >= 0 && !_.includes(l) && _.push(l),
    n.cursorVisible && n.cursorY >= 0 && !_.includes(n.cursorY) && _.push(n.cursorY),
    s &&
      (t.save(),
      t.resetTransform(),
      (t.fillStyle = Z(n.background)),
      t.fillRect(0, 0, t.canvas.width, t.canvas.height),
      t.restore()),
    (t.textBaseline = `alphabetic`));
  for (let e of _) {
    let s = n.rowData[e];
    if (!s) continue;
    let c = h(e),
      l = h(e + 1) - c;
    ((t.fillStyle = Z(n.background)), t.fillRect(0, c, g, l));
    let u = 0;
    for (; u < s.cells.length;) {
      let e = s.cells[u];
      if (!e) break;
      let i = u + 1;
      for (; i < s.cells.length;) {
        let t = s.cells[i];
        if (!t || t.selected !== e.selected || !St(t.background, e.background)) break;
        i += 1;
      }
      if (e.selected || !St(e.background, n.background)) {
        let a = o + u * r.width,
          s = (i - u) * r.width;
        (St(e.background, n.background) ||
          ((t.fillStyle = Z(e.background)), t.fillRect(a, c, s, l)),
          e.selected && ((t.fillStyle = d), t.fillRect(a, c, s, l)));
      }
      u = i;
    }
    let p = 0;
    for (; p < s.cells.length;) {
      let e = s.cells[p];
      if (!e) break;
      if (e.text.length === 0) {
        p += 1;
        continue;
      }
      if (kt(e.text)) {
        (e.invisible ||
          ((t.fillStyle = Z(e.foreground)), At(t, e.text, o + p * r.width, c, r.width, l, 1)),
          (p += 1));
        continue;
      }
      let n = jt(s.cells, p, (t) => Ot(t, e)),
        u = s.cells
          .slice(p, n)
          .map((e) => e.text)
          .join(``);
      (!e.invisible &&
        u.trim().length > 0 &&
        (t.save(),
        t.beginPath(),
        t.rect(o + p * r.width, c, (n - p) * r.width, l),
        t.clip(),
        (t.font = Ft(e, i, a)),
        (t.fillStyle = Z(e.foreground)),
        Nt(t, s.cells, p, n, u, o + p * r.width, c + r.baseline, r.width),
        t.restore()),
        (p = n));
    }
    for (let n = 0; n < s.cells.length; n += 1) {
      let i = s.cells[n];
      if (!i || i.invisible) continue;
      let a =
        f !== null &&
        e >= f.start.y &&
        e <= f.end.y &&
        (e > f.start.y || n >= f.start.x) &&
        (e < f.end.y || n <= f.end.x);
      if (!i.underline && !i.strikethrough && !i.overline && !a) continue;
      t.fillStyle = Z(i.foreground);
      let l = o + n * r.width;
      Pt(t, i, i.underline || a, l, c, r.width, r);
    }
  }
  if (c && n.cursorVisible && n.cursorX >= 0 && n.cursorY >= 0) {
    let e = o + n.cursorX * r.width,
      s = h(n.cursorY),
      c = h(n.cursorY + 1) - s,
      l = n.rowData[n.cursorY]?.cells ?? [],
      d = Mt(l, n.cursorX),
      f = d ? r.width * 2 : r.width;
    if (((t.fillStyle = Z(n.cursor)), !u || n.cursorStyle === 3))
      ((t.strokeStyle = Z(n.cursor)), t.strokeRect(e + 0.5, s + 0.5, f - 1, c - 1));
    else if (n.cursorStyle === 0) t.fillRect(e, s, 2, c);
    else if (n.cursorStyle === 2) t.fillRect(e, s + c - 2, f, 2);
    else {
      let o = l[n.cursorX];
      (t.fillRect(e, s, f, c),
        (t.fillStyle = Z(n.background)),
        o?.text &&
          !o.invisible &&
          (kt(o.text)
            ? At(t, o.text, e, s, r.width, c, 0)
            : ((t.font = Ft(o, i, a)),
              (t.textAlign = d ? `center` : `start`),
              t.fillText(o.text, d ? e + r.width : e, s + r.baseline, f),
              (t.textAlign = `start`))),
        o && !o.invisible && Pt(t, o, o.underline, e, s, f, r));
    }
  }
}
var zt = new URL(`SymbolsNerdFontMono-Regular-aK5vsLov.woff2`, import.meta.url).href,
  Bt = 12,
  Vt = 6,
  Ht = 32,
  Ut = `"Symbols Nerd Font Mono", "Symbols Nerd Font", "JetBrainsMono Nerd Font", "JetBrainsMono NF", "FiraCode Nerd Font", "Hack Nerd Font", "MesloLGS NF", "CaskaydiaCove Nerd Font", "PowerlineSymbols", monospace`,
  Wt = `"SF Mono", "SFMono-Regular", Menlo, Consolas, "Liberation Mono", ` + Ut,
  Q = 4,
  Gt = 18,
  Kt = 500,
  qt = 250,
  Jt = 500,
  Yt = `iMW0@# .`,
  Xt = [`normal 400`, `normal 700`, `italic 400`, `italic 700`],
  Zt = null;
function Qt() {
  return (
    Zt === null &&
      (Zt = (async () => {
        try {
          let e = new FontFace(`Symbols Nerd Font Mono`, `url(${zt})`);
          document.fonts.add(await e.load());
        } catch {}
      })()),
    Zt
  );
}
function $t(e) {
  return e
    .split(`,`)
    .map((e) => {
      let t = e.trim();
      return t.length === 0
        ? ``
        : /^(['"]).*\1$/.test(t) || /^[a-zA-Z][a-zA-Z0-9-]*$/.test(t)
          ? t
          : `"${t.replaceAll(`"`, ``)}"`;
    })
    .filter((e) => e.length > 0)
    .join(`, `);
}
function en(e) {
  let t = e === void 0 ? `` : $t(e);
  return t.length === 0 ? Wt : `${t}, ${Ut}`;
}
function tn(e) {
  let t = e === void 0 ? `` : $t(e);
  return t.length === 0 || !Ve(t) ? Wt : en(t);
}
async function nn(e, t, n) {
  let r = en(e),
    i = n?.load ?? ((e, t) => document.fonts.load(e, t));
  try {
    await Promise.all(Xt.map((e) => i(`${e} ${t}px ${r}`, Yt)));
  } catch {}
  return (n?.resolve ?? tn)(e);
}
function rn(e) {
  return e === void 0 || !Number.isFinite(e) ? Bt : Math.max(Vt, Math.min(Ht, Math.round(e)));
}
function an(e) {
  return e.focused && e.cursorBlinking && e.cursorVisible && !e.reducedMotion;
}
function on(e, t, n, r, i) {
  if (!i) return t;
  let a = e - t * 2 - n * r;
  return t + Math.max(0, a);
}
function sn(e, t) {
  let n = Math.max(0, e.total),
    r = Math.max(0, Math.min(e.len, n)),
    i = Math.max(0, n - r);
  if (t <= 0 || r <= 0 || i === 0) return null;
  let a = Math.min(t, Math.max(Gt, (t * r) / n));
  return {
    thumbHeight: a,
    thumbTop: Math.max(0, t - a) * (Math.max(0, Math.min(e.offset, i)) / i),
    maxOffset: i,
  };
}
function cn(e, t, n, r) {
  let i = sn(e, t);
  if (i === null) return 0;
  let a = Math.max(0, t - i.thumbHeight);
  if (a === 0) return 0;
  let o = Math.max(0, Math.min(n - r, a));
  return Math.round((o / a) * i.maxOffset);
}
function ln(e) {
  let {
      bounds: t,
      clientX: n,
      clientY: r,
      cols: i,
      rows: a,
      metrics: o,
      padding: s,
      originY: c,
    } = e,
    l = n - t.left - s,
    u = r - t.top - c;
  return l < 0 || u < 0 || l >= i * o.width || u >= a * o.height
    ? null
    : { x: Math.floor(l / o.width), y: Math.floor(u / o.height) };
}
function un(e) {
  return e.wide === ft.spacerTail || e.wide === ft.spacerHead ? `` : e.text || ` `;
}
function dn(e, t) {
  let n = e.cells.map(un).join(``);
  return t ? n.trimEnd() : n;
}
function fn(e, t) {
  let n = 0;
  for (let r = 0; r < t; r += 1) {
    let t = e.cells[r];
    n += t ? un(t).length : 1;
  }
  return n;
}
function pn(e, t) {
  return (
    t?.text === e.text &&
    t.range.start.x === e.range.start.x &&
    t.range.start.y === e.range.start.y &&
    t.range.end.x === e.range.end.x &&
    t.range.end.y === e.range.end.y
  );
}
function mn(e, t) {
  for (let n = 0; n < e.cells.length; n += 1) if (t < fn(e, n + 1)) return n;
  return Math.max(0, e.cells.length - 1);
}
function hn(e, t, n) {
  let r = Ie(t + 1, (t) => {
    let n = e[t];
    return n ? { isWrapped: n.isWrapContinuation, translateToString: (e = !1) => dn(n, e) } : null;
  });
  if (!r) return null;
  let i = r.segments[0];
  if (i && e[i.bufferLineNumber - 1]?.isWrapContinuation) return null;
  let a = r.segments.find((e) => e.bufferLineNumber === t + 1),
    o = e[t];
  if (!a || !o) return null;
  let s = r.segments.at(-1),
    c = s ? e[s.bufferLineNumber - 1] : void 0,
    l = c !== void 0 && c.wrapsToNext,
    u = o.cells[n]?.wide === ft.spacerTail ? n - 1 : n,
    d = a.startIndex + fn(o, u);
  for (let t of L(r.text))
    if (d >= t.start && d < t.end) {
      if (t.end === r.text.length && l) return null;
      let n = r.segments.find((e) => t.start >= e.startIndex && t.start < e.endIndex),
        i = r.segments.find((e) => t.end - 1 >= e.startIndex && t.end - 1 < e.endIndex),
        a = n ? e[n.bufferLineNumber - 1] : void 0,
        o = i ? e[i.bufferLineNumber - 1] : void 0;
      if (!n || !i || !a || !o) return null;
      let s = mn(o, t.end - 1 - i.startIndex);
      return {
        text: t.text,
        range: {
          start: { x: mn(a, t.start - n.startIndex), y: n.bufferLineNumber - 1 },
          end: { x: o.cells[s + 1]?.wide === ft.spacerTail ? s + 1 : s, y: i.bufferLineNumber - 1 },
        },
      };
    }
  return null;
}
function gn(e, t = navigator.platform) {
  let n = S(e);
  return n.has(`insert`) && !x(t)
    ? e.ctrlKey && !e.shiftKey && !e.metaKey
    : n.has(`c`)
      ? x(t)
        ? e.metaKey
        : e.ctrlKey
      : !1;
}
function _n(e, t) {
  ((e.value = t), t.length !== 0 && e.select());
}
function vn(e, t) {
  t.length !== 0 && e.value === t && (e.value = ``);
}
function yn(e, t) {
  return e.length === 0 || !t
    ? { preventDefault: !1, claimWriteFallback: !1 }
    : (t.setData(`text/plain`, e), { preventDefault: !0, claimWriteFallback: !0 });
}
function bn(e, t = navigator.platform) {
  let n = S(e);
  return n.has(`insert`) && !x(t)
    ? e.shiftKey && !e.ctrlKey && !e.metaKey
    : n.has(`v`)
      ? x(t)
        ? e.metaKey
        : e.ctrlKey && e.shiftKey
      : !1;
}
function xn() {
  return /linux|bsd/i.test(navigator.platform);
}
function Sn(e) {
  return (
    e.inputType === `` ||
    e.inputType === `insertCompositionText` ||
    e.inputType === `insertFromComposition`
  );
}
function Cn(e, t) {
  return e.isComposing || t || e.key === `Process` || e.keyCode === 229;
}
function wn(e) {
  return e.getModifierState(`AltGraph`) && [...e.key].length === 1;
}
function Tn(e, t) {
  return e && !t.shiftKey && !t.ctrlKey && !t.metaKey;
}
function En(e, t, n) {
  let r = e === `motion` ? t : null;
  return {
    send: t.data.length > 0 && (e !== `motion` || t.data !== n?.data || t.binary !== n?.binary),
    nextMotionData: r,
  };
}
function Dn(e, t, n) {
  return { tracking: t, motionData: e === t ? n : null };
}
function On(e, t, n, r) {
  let i =
      r + (e.deltaMode === 1 ? e.deltaY * t : e.deltaMode === 2 ? e.deltaY * n * t : e.deltaY) / t,
    a = Math.trunc(i);
  return { rows: a, remainder: i - a };
}
var kn = 50;
function An(e, t, n) {
  let r = e < t ? e - t : e > n ? e - n : 0;
  if (r === 0) return 0;
  let i = Math.max(-1, Math.min(1, r / kn));
  return Math.sign(i) + Math.round(i * 14);
}
function jn(e, t) {
  return e === 0
    ? ``
    : (e < 0 ? (t ? `\x1BOA` : `\x1B[A`) : t ? `\x1BOB` : `\x1B[B`).repeat(Math.abs(e));
}
function Mn(e) {
  switch (e) {
    case 0:
      return 1;
    case 1:
      return 3;
    case 2:
      return 2;
    case 3:
      return 4;
    case 4:
      return 5;
    default:
      return null;
  }
}
var Nn = 4;
function Pn(e, t) {
  return {
    count:
      e !== null &&
      t.timeStamp - e.time <= 500 &&
      Math.hypot(t.clientX - e.x, t.clientY - e.y) <= Nn
        ? e.count >= 3
          ? 1
          : e.count + 1
        : 1,
    time: t.timeStamp,
    x: t.clientX,
    y: t.clientY,
  };
}
var Fn = class e {
    canvas;
    input;
    scrollbar;
    cols = 1;
    rows = 1;
    mount;
    measuredCols = 1;
    measuredRows = 1;
    sharedGrid = null;
    context;
    core;
    options;
    visible;
    hasSize = !1;
    metrics;
    fontFamily;
    requestedFontFamily;
    fontSize;
    fontEpoch = 0;
    pendingFontEpoch = null;
    stopObservingResize;
    scrollbarThumb;
    snapshot = null;
    frame = 0;
    synchronizedRenderTimer = null;
    cursorTimer = null;
    compositionInputToSuppress = null;
    compositionSuppressionTimer = null;
    cursorOn = !0;
    renderedCursorY = null;
    forceFullRender = !0;
    scrollbarDirty = !0;
    scrollbarState = null;
    scrollbarPointerId = null;
    scrollbarPointerOffset = 0;
    disposed = !1;
    resizeNotifyTimer = null;
    originY = Q;
    mountHeight = 0;
    selectionEnd = null;
    selectionAnchorScreen = null;
    selectionMode = `cell`;
    selectionBase = null;
    selectionScrollTimer = null;
    selectionScrollDelta = 0;
    selectionPointer = null;
    mouseReportingPointerId = null;
    mouseReportingButton = null;
    linkActivationPointerId = null;
    linkActivationLink = null;
    linkActivationValidation;
    linkActivationRequestId = 0;
    linkActivationOrigin = null;
    hoveredLink = null;
    hoverPointer = null;
    linkHoverCandidate = null;
    linkHoverTimer = null;
    linkRowStability = [];
    selectionClickSequence = null;
    selectionMoved = !1;
    composing = !1;
    focused = !1;
    resizeNotified = !1;
    canvasConfigured = !1;
    canvasDevicePixelRatio = 0;
    pendingCanvasConfiguration = null;
    theme;
    encodedKeyCodes = new Set();
    pasteShortcutToken = 0;
    pasteShortcutGesture = null;
    copyShortcutToken = 0;
    clearSelectionAfterCopy = !1;
    primedCopySelection = ``;
    wheelRemainder = 0;
    touchScroll = null;
    lastMouseMotionData = null;
    mouseAnyEventTracking = !1;
    dprMedia = null;
    reducedMotionMedia = window.matchMedia?.(`(prefers-reduced-motion: reduce)`);
    inputLeft = -1;
    inputTop = -1;
    constructor(e, t, n, r, i, a, o, s, c, l) {
      ((this.mount = e),
        (this.canvas = t),
        (this.input = n),
        (this.scrollbar = r),
        (this.scrollbarThumb = i),
        (this.context = a),
        (this.core = o),
        (this.mouseAnyEventTracking = o.isMouseAnyEventTracking()),
        (this.metrics = s),
        (this.options = l),
        (this.visible = l.visible ?? !0),
        (this.theme = l.theme),
        (this.fontFamily = c),
        (this.requestedFontFamily = l.font?.family),
        (this.fontSize = rn(l.font?.size)),
        this.installEvents(),
        (this.focused = document.activeElement === n),
        this.watchDevicePixelRatio(),
        this.reducedMotionMedia?.addEventListener(`change`, this.onReducedMotionChange),
        document.fonts.addEventListener(`loadingdone`, this.onFontsLoaded),
        (this.stopObservingResize = be(e, () => this.fit())));
    }
    static async create(t, n) {
      let r = document.createElement(`canvas`);
      ((r.className = `block size-full cursor-text`),
        (r.style.touchAction = `pan-x pinch-zoom`),
        r.setAttribute(`aria-hidden`, `true`));
      let i = document.createElement(`textarea`);
      ((i.className = `t3-ghostty-input`),
        i.setAttribute(`aria-label`, `Terminal input`),
        (i.autocapitalize = `off`),
        (i.autocomplete = `off`),
        (i.spellcheck = !1),
        (i.style.cssText = `position:absolute;left:4px;top:4px;width:1px;height:1px;opacity:0;padding:0;border:0;resize:none;pointer-events:none;`));
      let a = document.createElement(`div`);
      ((a.className = `group absolute top-1 right-px bottom-1 z-1 w-[var(--app-scrollbar-width)] cursor-default touch-none`),
        a.setAttribute(`role`, `scrollbar`),
        a.setAttribute(`aria-label`, `Terminal scrollback`),
        a.setAttribute(`aria-orientation`, `vertical`),
        (a.tabIndex = 0),
        (a.hidden = !0));
      let o = document.createElement(`div`);
      ((o.className = `absolute inset-x-px top-0 rounded-[3px] bg-[var(--app-scrollbar-thumb)] transition-[background-color] duration-[120ms] ease-[ease-out] group-hover:bg-[var(--app-scrollbar-thumb-hover)] group-focus-visible:bg-[var(--app-scrollbar-thumb-hover)]`),
        a.append(o),
        t.replaceChildren(r, i, a));
      let s = r.getContext(`2d`, { alpha: !1 });
      if (!s) throw Error(`Canvas 2D is unavailable`);
      ((s.fillStyle = `rgb(${n.theme.background.r}, ${n.theme.background.g}, ${n.theme.background.b})`),
        s.fillRect(0, 0, r.width, r.height));
      let c = rn(n.font?.size);
      try {
        await Qt();
      } catch {}
      let l = await nn(n.font?.family, c),
        u = It(s, c, l),
        d = Lt(t.clientWidth, t.clientHeight, u, Q),
        f = await xt.create(d.cols, d.rows, u.width, u.height, n.theme, n.onReply),
        p = new e(t, r, i, a, o, s, f, u, l, n);
      return (p.fit(), p);
    }
    setVisible(e) {
      this.disposed ||
        this.visible === e ||
        ((this.visible = e),
        (this.cursorOn = !0),
        (this.forceFullRender = !0),
        (this.scrollbarDirty = !0),
        e
          ? this.fit()
          : ((this.linkActivationRequestId += 1),
            this.clearHoveredLink(),
            (this.linkRowStability = []),
            this.cancelRender(),
            this.setSelectionAutoscroll(0)));
    }
    write(e) {
      this.disposed ||
        (this.core.write(
          e,
          this.synchronizedRenderTimer === null
            ? void 0
            : () => this.cancelSynchronizedRenderTimer(),
        ),
        this.synchronizeMouseTrackingState(),
        (this.cursorOn = !0),
        (this.scrollbarDirty = !0),
        this.requestRender());
    }
    resetAndWrite(e) {
      this.disposed ||
        (this.cancelSynchronizedRenderTimer(),
        (this.lastMouseMotionData = null),
        this.core.resetAndWrite(e),
        this.synchronizeMouseTrackingState(),
        (this.cursorOn = !0),
        (this.forceFullRender = !0),
        (this.scrollbarDirty = !0),
        this.requestRender());
    }
    setTheme(e) {
      this.disposed ||
        ((this.theme = e),
        this.core.setTheme(e),
        (this.forceFullRender = !0),
        this.requestRender());
    }
    refreshLinkActivation() {
      this.disposed || this.refreshHoveredLink();
    }
    heightForRows(e) {
      return Math.ceil(e * this.metrics.height + 8);
    }
    async setFont(e) {
      if (this.disposed) return;
      let t = rn(e.size),
        n = ++this.fontEpoch;
      this.pendingFontEpoch = n;
      let r = await nn(e.family, t);
      this.disposed ||
        n !== this.fontEpoch ||
        ((this.pendingFontEpoch = null),
        (this.fontFamily = r),
        (this.requestedFontFamily = e.family),
        (this.fontSize = t),
        this.applyFontMetrics());
    }
    applyFontMetrics() {
      ((this.metrics = It(this.context, this.fontSize, this.fontFamily)),
        this.core.resize(this.cols, this.rows, this.metrics.width, this.metrics.height),
        (this.inputLeft = -1),
        (this.inputTop = -1),
        (this.forceFullRender = !0),
        (this.scrollbarDirty = !0),
        this.fit(),
        this.requestRender());
    }
    onReducedMotionChange = () => {
      this.disposed || ((this.cursorOn = !0), this.requestRender());
    };
    onFontsLoaded = () => {
      if (this.disposed || this.pendingFontEpoch !== null) return;
      let e = tn(this.requestedFontFamily);
      if (e !== this.fontFamily) {
        ((this.fontFamily = e), this.applyFontMetrics());
        return;
      }
      let t = It(this.context, this.fontSize, this.fontFamily);
      (t.width !== this.metrics.width ||
        t.height !== this.metrics.height ||
        t.baseline !== this.metrics.baseline) &&
        this.applyFontMetrics();
    };
    resendSize() {
      ((this.resizeNotified = !1), this.fit());
    }
    fit() {
      if (this.disposed || !this.visible) return !1;
      let e = this.mount.clientWidth,
        t = this.mount.clientHeight;
      if (e <= 0 || t <= 0)
        return ((this.hasSize = !1), (this.forceFullRender = !0), this.cancelRender(), !1);
      this.hasSize = !0;
      let n = window.devicePixelRatio || 1,
        r = Math.max(1, Math.round(e * n)),
        i = Math.max(1, Math.round(t * n)),
        a = !1;
      this.canvas.width !== r ||
      this.canvas.height !== i ||
      !this.canvasConfigured ||
      this.canvasDevicePixelRatio !== n
        ? ((this.pendingCanvasConfiguration = { width: r, height: i, ratio: n }),
          (this.forceFullRender = !0),
          (this.scrollbarDirty = !0),
          (a = !0))
        : (this.pendingCanvasConfiguration = null);
      let o = Lt(e, t, this.metrics, Q);
      return (
        (this.mountHeight = t),
        (o.cols === this.measuredCols && o.rows === this.measuredRows && this.resizeNotified) ||
          ((this.measuredCols = o.cols), (this.measuredRows = o.rows), this.notifyResize()),
        this.applyGrid() && (a = !0),
        (a || this.forceFullRender) && this.renderFrame(),
        !0
      );
    }
    setSharedGrid(e) {
      this.disposed ||
        ((this.sharedGrid?.cols !== e?.cols || this.sharedGrid?.rows !== e?.rows) &&
          ((this.sharedGrid = e), this.hasSize && this.applyGrid() && this.requestRender()));
    }
    applyGrid() {
      let e = Math.min(this.sharedGrid?.cols ?? this.measuredCols, this.measuredCols),
        t = Math.min(this.sharedGrid?.rows ?? this.measuredRows, this.measuredRows);
      return e === this.cols && t === this.rows
        ? !1
        : ((this.cols = e),
          (this.rows = t),
          this.core.resize(e, t, this.metrics.width, this.metrics.height),
          (this.forceFullRender = !0),
          (this.scrollbarDirty = !0),
          !0);
    }
    notifyResize() {
      ((this.resizeNotified = !0),
        this.resizeNotifyTimer !== null && window.clearTimeout(this.resizeNotifyTimer),
        (this.resizeNotifyTimer = window.setTimeout(() => {
          ((this.resizeNotifyTimer = null),
            this.disposed || this.options.onResize(this.measuredCols, this.measuredRows));
        }, 150)));
    }
    onWindowPointerRelease = () => {
      this.disposed ||
        this.resizeNotifyTimer === null ||
        (this.fit(),
        this.resizeNotifyTimer !== null &&
          (window.clearTimeout(this.resizeNotifyTimer),
          (this.resizeNotifyTimer = null),
          this.options.onResize(this.measuredCols, this.measuredRows)));
    };
    focus() {
      !this.disposed && this.visible && this.input.focus({ preventScroll: !0 });
    }
    async pasteFromClipboard(e, t = () => !0) {
      let n = ++this.pasteShortcutToken,
        r = await e();
      if (
        this.disposed ||
        this.pasteShortcutToken !== n ||
        !t() ||
        ((this.pasteShortcutToken += 1), r.length === 0)
      )
        return;
      let i = this.core.encodePaste(r);
      i.length > 0 && this.options.onData(i);
    }
    pasteTerminalSelection() {
      let e = this.getSelection();
      e.length !== 0 && this.pasteFromClipboard(() => Promise.resolve(e));
    }
    hasSelection() {
      return this.core.selectionText().length > 0;
    }
    getSelection() {
      return this.core.selectionText();
    }
    getSelectionCellCount() {
      let e = this.core.selectionRange();
      return e ? (Math.abs(e.end.y - e.start.y) + 1) * this.cols : 0;
    }
    selectAll() {
      ((this.linkActivationRequestId += 1), this.clearPrimedCopy());
      let e = this.core.selectAll();
      ((this.selectionAnchorScreen = e?.start ?? null),
        (this.selectionEnd = e ? this.core.screenPointToViewport(e.end.x, e.end.y) : null),
        (this.selectionMode = `cell`),
        (this.selectionBase = null),
        this.setSelectionAutoscroll(0),
        this.options.onSelectionChange(),
        (this.forceFullRender = !0),
        this.requestRender());
    }
    getSelectionPosition() {
      let e = this.hasSelection() ? this.core.selectionRange() : null;
      if (!e) return null;
      let { start: t, end: n } = e;
      return t.y < n.y || (t.y === n.y && t.x <= n.x) ? { start: t, end: n } : { start: n, end: t };
    }
    clearSelection({ source: e = `user` } = {}) {
      (e === `user` && (this.linkActivationRequestId += 1),
        this.clearPrimedCopy(),
        this.core.clearSelection(),
        (this.selectionEnd = null),
        (this.selectionAnchorScreen = null),
        (this.selectionMode = `cell`),
        (this.selectionBase = null),
        this.setSelectionAutoscroll(0),
        this.options.onSelectionChange(),
        (this.forceFullRender = !0),
        this.requestRender());
    }
    scrollToBottom() {
      (this.core.scrollToBottom(),
        (this.forceFullRender = !0),
        (this.scrollbarDirty = !0),
        this.requestRender());
    }
    isAtBottom() {
      return this.core.isViewportActive();
    }
    dispose() {
      this.disposed ||
        ((this.disposed = !0),
        this.clearHoveredLink(),
        this.stopObservingResize(),
        document.fonts.removeEventListener(`loadingdone`, this.onFontsLoaded),
        this.dprMedia?.removeEventListener(`change`, this.onDevicePixelRatioChange),
        (this.dprMedia = null),
        this.reducedMotionMedia?.removeEventListener(`change`, this.onReducedMotionChange),
        this.selectionScrollTimer !== null && window.clearInterval(this.selectionScrollTimer),
        this.resizeNotifyTimer !== null &&
          (window.clearTimeout(this.resizeNotifyTimer),
          (this.resizeNotifyTimer = null),
          this.options.onResize(this.measuredCols, this.measuredRows)),
        this.cancelRender(),
        this.compositionSuppressionTimer !== null &&
          window.clearTimeout(this.compositionSuppressionTimer),
        this.removeEvents(),
        this.core.dispose(),
        (this.canvas.parentElement === this.mount ||
          this.input.parentElement === this.mount ||
          this.scrollbar.parentElement === this.mount) &&
          (this.canvas.remove(), this.input.remove(), this.scrollbar.remove()));
    }
    onKeyDown = (e) => {
      if (
        (e.repeat || this.encodedKeyCodes.delete(e.code),
        wn(e) || !this.options.beforeKey(e) || Cn(e, this.composing))
      )
        return;
      let t = x(navigator.platform),
        n = t ? e.metaKey && !e.ctrlKey : e.ctrlKey && !e.metaKey;
      if (S(e).has(`a`) && n && !e.altKey && (t ? !e.shiftKey : e.shiftKey)) {
        (e.preventDefault(), e.stopPropagation(), this.selectAll());
        return;
      }
      let r =
          e.shiftKey &&
          !e.altKey &&
          !e.ctrlKey &&
          !e.metaKey &&
          (e.key === `PageUp` || e.key === `PageDown`),
        i = e.shiftKey && !e.altKey && n && (e.key === `Home` || e.key === `End`);
      if ((r || i) && !this.core.isAlternateScreen()) {
        let t = this.readScrollbarState();
        if (t !== null) {
          (e.preventDefault(), e.stopPropagation());
          let n =
            e.key === `Home`
              ? -t.offset
              : e.key === `End`
                ? t.total - t.len - t.offset
                : Math.max(1, t.len) * (e.key === `PageUp` ? -1 : 1);
          this.scrollViewport(n);
          return;
        }
      }
      if (gn(e) && this.hasSelection()) {
        let t = this.getSelection();
        if ((this.primeCopy(t), e.shiftKey || e.key.toLowerCase() === `insert`))
          (e.preventDefault(), document.execCommand(`copy`));
        else {
          this.clearSelectionAfterCopy = !e.shiftKey && !x(navigator.platform);
          let n = navigator.clipboard;
          if (typeof n?.writeText == `function`) {
            let e = ++this.copyShortcutToken;
            Promise.resolve().then(() => {
              this.disposed ||
                this.copyShortcutToken !== e ||
                n.writeText(t).then(
                  () => {
                    this.disposed ||
                      this.copyShortcutToken !== e ||
                      (this.clearSelectionAfterCopy &&
                        ((this.clearSelectionAfterCopy = !1), this.clearSelection()));
                  },
                  () => {
                    this.copyShortcutToken === e && (this.clearSelectionAfterCopy = !1);
                  },
                );
            });
          }
        }
        return;
      }
      if (bn(e)) {
        let t = { code: e.code, readText: `` };
        this.pasteShortcutGesture = t;
        let n = navigator.clipboard;
        if (typeof n?.readText == `function`) {
          let e = ++this.pasteShortcutToken;
          n.readText().then(
            (n) => {
              this.disposed ||
                this.pasteShortcutToken !== e ||
                ((this.pasteShortcutToken += 1),
                n.length !== 0 &&
                  (this.pasteShortcutGesture === t && (t.readText = n),
                  this.options.onData(this.core.encodePaste(n))));
            },
            () => {},
          );
        }
        return;
      }
      this.clearPrimedCopy();
      let a = this.core.encodeKey(e);
      a.length !== 0 &&
        (this.encodedKeyCodes.add(e.code),
        e.preventDefault(),
        e.stopPropagation(),
        this.options.onData(a));
    };
    onKeyUp = (e) => {
      if (
        ((e.code === this.pasteShortcutGesture?.code ||
          e.key === `Meta` ||
          e.key === `Control` ||
          e.key === `Shift`) &&
          (this.pasteShortcutGesture = null),
        !this.encodedKeyCodes.delete(e.code) || Cn(e, this.composing))
      )
        return;
      let t = this.core.encodeKey(e, `release`);
      t.length !== 0 && (e.preventDefault(), e.stopPropagation(), this.options.onData(t));
    };
    onWindowKeyUp = (e) => {
      e.composedPath().includes(this.input) || this.encodedKeyCodes.delete(e.code);
    };
    onWindowKeyDown = (e) => {
      e.repeat || this.encodedKeyCodes.delete(e.code);
    };
    onFocus = () => {
      (this.setFocused(!0), (this.cursorOn = !0), this.requestRender());
    };
    onBlur = () => {
      (this.setFocused(!1),
        (this.pasteShortcutGesture = null),
        this.refreshHoveredLink(),
        (this.cursorOn = !0),
        this.requestRender());
    };
    setFocused(e) {
      if (this.focused === e) return;
      this.focused = e;
      let t = this.core.encodeFocus(e);
      t.length > 0 && this.options.onData(t);
    }
    onDevicePixelRatioChange = () => {
      (this.watchDevicePixelRatio(), this.fit());
    };
    watchDevicePixelRatio() {
      (this.dprMedia?.removeEventListener(`change`, this.onDevicePixelRatioChange),
        (this.dprMedia = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)),
        this.dprMedia.addEventListener(`change`, this.onDevicePixelRatioChange));
    }
    primeCopy(e) {
      ((this.primedCopySelection = e), _n(this.input, e));
    }
    clearPrimedCopy() {
      (vn(this.input, this.primedCopySelection), (this.primedCopySelection = ``));
    }
    onCopyEvent = (e) => {
      let t = this.hasSelection() ? this.getSelection() : this.input.value;
      this.primeCopy(t);
      let n = yn(t, e.clipboardData);
      (n.preventDefault && e.preventDefault(),
        n.claimWriteFallback &&
          ((this.copyShortcutToken += 1),
          this.clearSelectionAfterCopy &&
            ((this.clearSelectionAfterCopy = !1), this.clearSelection())));
    };
    onPaste = (e) => {
      e.preventDefault();
      let t = e.clipboardData?.getData(`text/plain`) ?? ``;
      t.length !== 0 &&
        (t === this.pasteShortcutGesture?.readText
          ? (this.pasteShortcutGesture = null)
          : ((this.pasteShortcutToken += 1), this.options.onData(this.core.encodePaste(t))));
    };
    onCompositionStart = () => {
      (this.clearPrimedCopy(), this.clearCompositionInputSuppression(), (this.composing = !0));
    };
    onCompositionEnd = (e) => {
      this.composing = !1;
      let t = this.input.value || e.data;
      (t.length > 0 && this.options.onData(t),
        (this.input.value = ``),
        (this.compositionInputToSuppress = t),
        (this.compositionSuppressionTimer = window.setTimeout(() => {
          ((this.compositionInputToSuppress = null), (this.compositionSuppressionTimer = null));
        }, 100)));
    };
    onInput = (e) => {
      let t = e;
      if (this.composing || t.isComposing) return;
      let n = this.input.value || t.data || ``;
      n === this.compositionInputToSuppress && Sn(t)
        ? (this.clearCompositionInputSuppression(), (this.input.value = ``))
        : (this.clearCompositionInputSuppression(),
          n.length > 0 && this.options.onData(n),
          (this.input.value = ``));
    };
    clearCompositionInputSuppression() {
      (this.compositionSuppressionTimer !== null &&
        (window.clearTimeout(this.compositionSuppressionTimer),
        (this.compositionSuppressionTimer = null)),
        (this.compositionInputToSuppress = null));
    }
    onPointerDown = (e) => {
      if (((this.linkActivationRequestId += 1), e.pointerType === `touch`)) {
        if ((e.preventDefault(), !e.isPrimary || this.touchScroll !== null)) return;
        ((this.touchScroll = {
          pointerId: e.pointerId,
          startX: e.clientX,
          startY: e.clientY,
          lastY: e.clientY,
          remainder: 0,
          moved: !1,
        }),
          this.clearHoveredLink(),
          this.canvas.setPointerCapture(e.pointerId));
        return;
      }
      if ((this.focus(), Tn(this.core.isMouseTracking(), e))) {
        let t = Mn(e.button);
        if (t === null) return;
        (e.preventDefault(),
          e.stopPropagation(),
          this.clearHoveredLink(`default`),
          (this.mouseReportingPointerId = e.pointerId),
          (this.mouseReportingButton = t),
          this.sendMouse(`press`, t, e),
          this.canvas.setPointerCapture(e.pointerId));
        return;
      }
      if (e.button === 1 && xn()) {
        window.desktopBridge?.getPrimaryPasteEnabled?.() !== !1 && this.pasteTerminalSelection();
        return;
      }
      if (e.button !== 0) return;
      let t = this.recordSelectionClick(e),
        n = this.linkAt(e.clientX, e.clientY, !0);
      n && !e.shiftKey && t === 1
        ? (e.preventDefault(),
          e.stopPropagation(),
          (this.linkActivationPointerId = e.pointerId),
          (this.linkActivationLink = n),
          (this.linkActivationValidation = this.validateLink(n.text)),
          (this.linkActivationOrigin = { x: e.clientX, y: e.clientY, clickCount: t }),
          this.canvas.setPointerCapture(e.pointerId))
        : (this.clearHoveredLink(),
          this.beginSelection(e, t),
          this.canvas.setPointerCapture(e.pointerId));
    };
    recordSelectionClick(e) {
      return (
        (this.selectionClickSequence = Pn(this.selectionClickSequence, e)),
        this.selectionClickSequence.count
      );
    }
    beginSelection(e, t) {
      let n = this.cellAt(e.clientX, e.clientY);
      ((this.selectionMoved = !1),
        (this.selectionMode = t >= 3 ? `line` : t === 2 ? `word` : `cell`));
      let r =
        this.selectionMode === `line`
          ? this.core.selectLine(n.x, n.y)
          : this.selectionMode === `word`
            ? this.core.selectWord(n.x, n.y)
            : null;
      if (r)
        ((this.selectionBase = r.screen),
          (this.selectionEnd = r.viewport.end),
          (this.selectionAnchorScreen = r.screen.start),
          this.options.onSelectionChange());
      else {
        ((this.selectionMode = `cell`), (this.selectionBase = null), (this.selectionEnd = n));
        let e = this.core.viewportPointToScreen(n.x, n.y);
        ((this.selectionAnchorScreen = e),
          e
            ? this.core.setSelection({ ...e, tag: 2 }, { ...e, tag: 2 })
            : this.core.setSelection(n, n));
      }
      ((this.forceFullRender = !0), this.requestRender());
    }
    onPointerMove = (e) => {
      if (e.pointerType === `touch`) {
        let t = this.touchScroll;
        if (
          t?.pointerId !== e.pointerId ||
          (e.preventDefault(),
          (t.moved ||= Math.hypot(e.clientX - t.startX, e.clientY - t.startY) > Nn),
          !t.moved)
        )
          return;
        let n = On(
          { deltaY: t.lastY - e.clientY, deltaMode: 0 },
          this.metrics.height,
          this.rows,
          t.remainder,
        );
        ((t.lastY = e.clientY), (t.remainder = n.remainder), this.scrollRows(n.rows, e));
        return;
      }
      if (this.linkActivationPointerId === e.pointerId) {
        let t = this.linkActivationOrigin;
        if (t === null || Math.hypot(e.clientX - t.x, e.clientY - t.y) <= Nn) return;
        ((this.linkActivationPointerId = null),
          (this.linkActivationLink = null),
          (this.linkActivationValidation = void 0),
          (this.linkActivationOrigin = null),
          this.clearHoveredLink(),
          this.beginSelection({ clientX: t.x, clientY: t.y }, t.clickCount));
      }
      let t = this.synchronizeMouseTrackingState();
      if (this.mouseReportingPointerId === e.pointerId || Tn(t, e)) {
        (e.preventDefault(),
          (this.hoverPointer = { x: e.clientX, y: e.clientY }),
          this.setHoveredLink(null),
          (this.canvas.style.cursor = `default`),
          this.sendMouse(`motion`, this.buttonFromButtons(e.buttons), e));
        return;
      }
      if (
        ((this.lastMouseMotionData = null),
        !this.selectionAnchorScreen || !this.canvas.hasPointerCapture(e.pointerId))
      ) {
        this.updateHoverCursor(e);
        return;
      }
      (this.clearHoveredLink(), (this.selectionPointer = { x: e.clientX, y: e.clientY }));
      let n = this.canvas.getBoundingClientRect(),
        r = Math.max(n.top, 0) + Q,
        i = Math.min(n.bottom, window.innerHeight) - Q;
      this.setSelectionAutoscroll(An(e.clientY, r, i));
      let a = this.cellAt(e.clientX, e.clientY);
      (a.x !== this.selectionEnd?.x || a.y !== this.selectionEnd.y) &&
        this.extendSelectionTo(e.clientX, e.clientY);
    };
    extendSelectionTo(e, t) {
      if (this.selectionAnchorScreen === null) return;
      let n = this.core.selectionRange()?.start;
      if (!n) return;
      let r = n.y - this.selectionAnchorScreen.y;
      if (this.selectionBase && r !== 0) {
        let { start: e, end: t } = this.selectionBase;
        this.selectionBase = { start: { x: e.x, y: e.y + r }, end: { x: t.x, y: t.y + r } };
      }
      let i = this.cellAt(e, t);
      ((this.selectionMoved = !0), (this.selectionEnd = i));
      let a =
          this.selectionMode === `line`
            ? this.core.selectLine(i.x, i.y)
            : this.selectionMode === `word`
              ? this.core.selectWord(i.x, i.y)
              : null,
        o = this.core.viewportPointToScreen(i.x, i.y);
      if (o === null) return;
      let s = this.selectionBase,
        c = s !== null && (o.y < s.start.y || (o.y === s.start.y && o.x < s.start.x)),
        l = s === null ? n : c ? s.end : s.start,
        u = a === null ? o : c ? a.screen.start : a.screen.end;
      ((this.selectionAnchorScreen = l),
        this.core.setSelection({ ...l, tag: 2 }, { ...u, tag: 2 }),
        this.options.onSelectionChange(),
        (this.forceFullRender = !0),
        this.requestRender());
    }
    setSelectionAutoscroll(e) {
      ((this.selectionScrollDelta = e),
        e === 0
          ? this.selectionScrollTimer !== null &&
            (window.clearInterval(this.selectionScrollTimer), (this.selectionScrollTimer = null))
          : this.selectionScrollTimer === null &&
            (this.selectionScrollTimer = window.setInterval(() => {
              if (this.disposed || this.selectionScrollDelta === 0) return;
              this.scrollViewport(this.selectionScrollDelta);
              let e = this.selectionPointer;
              e && this.extendSelectionTo(e.x, e.y);
            }, 80)));
    }
    updateHoverCursor(e) {
      ((this.hoverPointer = { x: e.clientX, y: e.clientY }), this.refreshHoveredLink());
    }
    onPointerLeave = () => {
      ((this.lastMouseMotionData = null), this.clearHoveredLink());
    };
    clearHoveredLink(e = ``) {
      ((this.hoverPointer = null),
        this.updateLinkHover(null),
        this.setHoveredLink(null),
        (this.canvas.style.cursor = e));
    }
    refreshHoveredLink() {
      let e = this.hoverPointer,
        t = e ? this.findLinkAt(e.x, e.y) : null;
      (this.updateLinkHover(t),
        this.setHoveredLink(t && this.options.canActivateLink?.(t.text) !== !1 ? t : null));
    }
    updateLinkHover(e) {
      if (
        this.options.onLinkHover &&
        !(e ? pn(e, this.linkHoverCandidate) : this.linkHoverCandidate === null) &&
        ((this.linkHoverCandidate = e),
        this.linkHoverTimer !== null &&
          (window.clearTimeout(this.linkHoverTimer), (this.linkHoverTimer = null)),
        this.options.onLinkHover(null),
        e !== null)
      ) {
        let t = performance.now(),
          n = 0;
        for (let r = e.range.start.y; r <= e.range.end.y; r++)
          n = Math.max(n, this.linkRowStability[r]?.changedAt ?? t);
        let r = Math.max(0, qt - (t - n));
        if (r === 0) {
          this.options.onLinkHover(e.text);
          return;
        }
        this.linkHoverTimer = window.setTimeout(() => {
          ((this.linkHoverTimer = null), this.options.onLinkHover?.(e.text));
        }, r);
      }
    }
    updateLinkRowStability(e) {
      if (!this.options.onLinkHover || !this.snapshot) return;
      e && (this.updateLinkHover(null), (this.linkRowStability = []));
      let t = performance.now();
      (this.snapshot.rowData.forEach((e, n) => {
        let r = this.linkRowStability[n]?.row;
        (r &&
          r.text === e.text &&
          r.cells.length === e.cells.length &&
          r.isWrapContinuation === e.isWrapContinuation &&
          r.wrapsToNext === e.wrapsToNext) ||
          (this.linkRowStability[n] = { row: e, changedAt: t });
      }),
        (this.linkRowStability.length = this.snapshot.rows));
    }
    setHoveredLink(e) {
      let t = this.hoveredLink,
        n =
          t?.text === e?.text &&
          t?.range.start.x === e?.range.start.x &&
          t?.range.start.y === e?.range.start.y &&
          t?.range.end.x === e?.range.end.x &&
          t?.range.end.y === e?.range.end.y;
      ((this.canvas.style.cursor = e ? `pointer` : ``),
        !n && ((this.hoveredLink = e), (this.forceFullRender = !0), this.requestRender()));
    }
    onPointerUp = (e) => {
      if (e.pointerType === `touch`) {
        let t = this.touchScroll;
        if (
          t?.pointerId !== e.pointerId ||
          ((this.touchScroll = null),
          e.preventDefault(),
          this.canvas.hasPointerCapture(e.pointerId) &&
            this.canvas.releasePointerCapture(e.pointerId),
          e.type === `pointercancel` || t.moved)
        )
          return;
        if ((this.focus(), Tn(this.core.isMouseTracking(), e)))
          (this.sendMouse(`press`, Mn(0), e), this.sendMouse(`release`, Mn(0), e));
        else {
          let t = this.linkAt(e.clientX, e.clientY, !0);
          t ? this.activateLink(t, e) : this.clearSelection();
        }
      } else if ((this.setSelectionAutoscroll(0), this.linkActivationPointerId === e.pointerId)) {
        (e.preventDefault(), e.stopPropagation());
        let t = this.linkActivationLink,
          n = this.linkActivationValidation;
        ((this.linkActivationPointerId = null),
          (this.linkActivationLink = null),
          (this.linkActivationValidation = void 0),
          (this.linkActivationOrigin = null),
          this.canvas.hasPointerCapture(e.pointerId) &&
            this.canvas.releasePointerCapture(e.pointerId),
          e.type !== `pointercancel` &&
            t &&
            pn(t, this.linkAt(e.clientX, e.clientY, !0)) &&
            this.activateLink(t, e, n));
      } else
        this.mouseReportingPointerId === e.pointerId
          ? (e.preventDefault(),
            e.stopPropagation(),
            this.sendMouse(`release`, this.mouseReportingButton, e),
            (this.mouseReportingPointerId = null),
            (this.mouseReportingButton = null),
            this.canvas.hasPointerCapture(e.pointerId) &&
              this.canvas.releasePointerCapture(e.pointerId),
            e.type === `pointercancel`
              ? this.clearHoveredLink()
              : ((this.hoverPointer = { x: e.clientX, y: e.clientY }), this.refreshHoveredLink()))
          : (this.canvas.hasPointerCapture(e.pointerId) &&
              this.canvas.releasePointerCapture(e.pointerId),
            e.button === 1 && xn()
              ? e.preventDefault()
              : e.button === 0 &&
                (!this.selectionMoved && this.selectionMode === `cell` && this.clearSelection(),
                this.options.onSelectionChange()));
    };
    onWheel = (e) => {
      if (e.deltaY === 0) return;
      e.preventDefault();
      let t = On(e, this.metrics.height, this.rows, this.wheelRemainder);
      ((this.wheelRemainder = t.remainder), this.scrollRows(t.rows, e));
    };
    scrollRows(e, t) {
      if (e === 0) return;
      let n = Math.abs(e);
      if (Tn(this.core.isMouseTracking(), t)) {
        let r = e < 0 ? 4 : 5;
        for (let e = 0; e < n; e += 1) this.sendMouse(`press`, r, t);
      } else
        this.core.isAlternateScreen()
          ? this.options.onData(jn(e, this.core.isApplicationCursorKeys()))
          : this.scrollViewport(e);
    }
    onMouseDown = (e) => {
      ((e.button === 0 || (e.button === 1 && xn())) && e.preventDefault(), this.focus());
    };
    onMouseUp = (e) => {
      e.button === 1 && xn() && e.preventDefault();
    };
    onContextMenu = (e) => {
      Tn(this.core.isMouseTracking(), e) ? e.preventDefault() : this.options.onContextMenu?.(e);
    };
    onScrollbarPointerDown = (e) => {
      if (e.button !== 0) return;
      let t = this.readScrollbarState();
      if (t === null) return;
      let n = this.scrollbar.getBoundingClientRect(),
        r = sn(t, n.height);
      r !== null &&
        (e.preventDefault(),
        e.stopPropagation(),
        (this.scrollbarPointerId = e.pointerId),
        (this.scrollbarPointerOffset =
          e.target === this.scrollbarThumb ? e.clientY - n.top - r.thumbTop : r.thumbHeight / 2),
        this.scrollbar.setPointerCapture(e.pointerId),
        this.scrollbarToPointer(e.clientY, n));
    };
    onScrollbarPointerMove = (e) => {
      e.pointerId === this.scrollbarPointerId &&
        this.scrollbarState !== null &&
        (e.preventDefault(),
        this.scrollbarToPointer(e.clientY, this.scrollbar.getBoundingClientRect()));
    };
    onScrollbarPointerUp = (e) => {
      e.pointerId === this.scrollbarPointerId &&
        (e.preventDefault(),
        (this.scrollbarPointerId = null),
        this.scrollbar.hasPointerCapture(e.pointerId) &&
          this.scrollbar.releasePointerCapture(e.pointerId));
    };
    onScrollbarKeyDown = (e) => {
      let t = this.readScrollbarState();
      if (t === null) return;
      let n = 0;
      switch (e.key) {
        case `ArrowUp`:
          n = -1;
          break;
        case `ArrowDown`:
          n = 1;
          break;
        case `PageUp`:
          n = -Math.max(1, t.len);
          break;
        case `PageDown`:
          n = Math.max(1, t.len);
          break;
        case `Home`:
          n = -t.offset;
          break;
        case `End`:
          n = t.total - t.len - t.offset;
          break;
        default:
          return;
      }
      (e.preventDefault(), e.stopPropagation(), this.scrollViewport(n));
    };
    installEvents() {
      (this.input.addEventListener(`keydown`, this.onKeyDown),
        this.input.addEventListener(`keyup`, this.onKeyUp),
        window.addEventListener(`keyup`, this.onWindowKeyUp, { capture: !0 }),
        window.addEventListener(`keydown`, this.onWindowKeyDown, { capture: !0 }),
        this.input.addEventListener(`focus`, this.onFocus),
        this.input.addEventListener(`blur`, this.onBlur),
        this.input.addEventListener(`input`, this.onInput),
        this.input.addEventListener(`paste`, this.onPaste),
        this.input.addEventListener(`copy`, this.onCopyEvent),
        this.input.addEventListener(`compositionstart`, this.onCompositionStart),
        this.input.addEventListener(`compositionend`, this.onCompositionEnd),
        this.canvas.addEventListener(`pointerdown`, this.onPointerDown),
        this.canvas.addEventListener(`pointermove`, this.onPointerMove),
        this.canvas.addEventListener(`pointerleave`, this.onPointerLeave),
        this.canvas.addEventListener(`pointerup`, this.onPointerUp),
        this.canvas.addEventListener(`pointercancel`, this.onPointerUp),
        this.canvas.addEventListener(`wheel`, this.onWheel, { passive: !1 }),
        this.canvas.addEventListener(`mousedown`, this.onMouseDown),
        this.canvas.addEventListener(`mouseup`, this.onMouseUp),
        this.canvas.addEventListener(`contextmenu`, this.onContextMenu),
        this.scrollbar.addEventListener(`pointerdown`, this.onScrollbarPointerDown),
        this.scrollbar.addEventListener(`pointermove`, this.onScrollbarPointerMove),
        this.scrollbar.addEventListener(`pointerup`, this.onScrollbarPointerUp),
        this.scrollbar.addEventListener(`pointercancel`, this.onScrollbarPointerUp),
        this.scrollbar.addEventListener(`keydown`, this.onScrollbarKeyDown),
        window.addEventListener(`pointerup`, this.onWindowPointerRelease),
        window.addEventListener(`pointercancel`, this.onWindowPointerRelease));
    }
    removeEvents() {
      (this.input.removeEventListener(`keydown`, this.onKeyDown),
        this.input.removeEventListener(`keyup`, this.onKeyUp),
        window.removeEventListener(`keyup`, this.onWindowKeyUp, { capture: !0 }),
        window.removeEventListener(`keydown`, this.onWindowKeyDown, { capture: !0 }),
        this.input.removeEventListener(`focus`, this.onFocus),
        this.input.removeEventListener(`blur`, this.onBlur),
        this.input.removeEventListener(`input`, this.onInput),
        this.input.removeEventListener(`paste`, this.onPaste),
        this.input.removeEventListener(`copy`, this.onCopyEvent),
        this.input.removeEventListener(`compositionstart`, this.onCompositionStart),
        this.input.removeEventListener(`compositionend`, this.onCompositionEnd),
        this.canvas.removeEventListener(`pointerdown`, this.onPointerDown),
        this.canvas.removeEventListener(`pointermove`, this.onPointerMove),
        this.canvas.removeEventListener(`pointerleave`, this.onPointerLeave),
        this.canvas.removeEventListener(`pointerup`, this.onPointerUp),
        this.canvas.removeEventListener(`pointercancel`, this.onPointerUp),
        this.canvas.removeEventListener(`wheel`, this.onWheel),
        this.canvas.removeEventListener(`mousedown`, this.onMouseDown),
        this.canvas.removeEventListener(`mouseup`, this.onMouseUp),
        this.canvas.removeEventListener(`contextmenu`, this.onContextMenu),
        this.scrollbar.removeEventListener(`pointerdown`, this.onScrollbarPointerDown),
        this.scrollbar.removeEventListener(`pointermove`, this.onScrollbarPointerMove),
        this.scrollbar.removeEventListener(`pointerup`, this.onScrollbarPointerUp),
        this.scrollbar.removeEventListener(`pointercancel`, this.onScrollbarPointerUp),
        this.scrollbar.removeEventListener(`keydown`, this.onScrollbarKeyDown),
        window.removeEventListener(`pointerup`, this.onWindowPointerRelease),
        window.removeEventListener(`pointercancel`, this.onWindowPointerRelease));
    }
    scrollViewport(e) {
      let t = Math.trunc(e),
        n = this.readScrollbarState();
      if (n !== null) {
        let e = Math.max(0, n.total - n.len),
          r = Math.max(0, Math.min(n.offset + t, e));
        ((t = r - n.offset), (this.scrollbarState = { ...n, offset: r }));
      }
      t !== 0 &&
        (this.core.scroll(t),
        (this.forceFullRender = !0),
        (this.scrollbarDirty = !0),
        this.requestRender());
    }
    scrollbarToPointer(e, t) {
      let n = this.scrollbarState;
      if (n === null) return;
      let r = cn(n, t.height, e - t.top, this.scrollbarPointerOffset);
      this.scrollViewport(r - n.offset);
    }
    updateScrollbar() {
      let e = this.readScrollbarState(),
        t = e === null ? null : sn(e, Math.max(0, this.mount.clientHeight - 8));
      ((this.scrollbar.hidden = t === null),
        e !== null &&
          t !== null &&
          (this.scrollbar.setAttribute(`aria-valuemin`, `0`),
          this.scrollbar.setAttribute(`aria-valuemax`, String(t.maxOffset)),
          this.scrollbar.setAttribute(
            `aria-valuenow`,
            String(Math.max(0, Math.min(e.offset, t.maxOffset))),
          ),
          (this.scrollbarThumb.style.height = `${t.thumbHeight}px`),
          (this.scrollbarThumb.style.transform = `translateY(${t.thumbTop}px)`)));
    }
    readScrollbarState() {
      let e = this.core.scrollbarState();
      return ((this.scrollbarState = e), e);
    }
    requestRender() {
      !this.disposed &&
        this.visible &&
        this.hasSize &&
        (this.deferSynchronizedRender() ||
          this.frame !== 0 ||
          (this.frame = window.requestAnimationFrame(() => {
            ((this.frame = 0), this.renderFrame());
          })));
    }
    cancelRender() {
      (this.cancelSynchronizedRenderTimer(),
        this.frame !== 0 && (window.cancelAnimationFrame(this.frame), (this.frame = 0)),
        this.cursorTimer !== null &&
          (window.clearTimeout(this.cursorTimer), (this.cursorTimer = null)));
    }
    cancelSynchronizedRenderTimer() {
      this.synchronizedRenderTimer !== null &&
        (window.clearTimeout(this.synchronizedRenderTimer), (this.synchronizedRenderTimer = null));
    }
    deferSynchronizedRender() {
      return this.core.isSynchronizedOutput()
        ? (this.frame !== 0 && (window.cancelAnimationFrame(this.frame), (this.frame = 0)),
          this.cursorTimer !== null &&
            (window.clearTimeout(this.cursorTimer), (this.cursorTimer = null)),
          this.synchronizedRenderTimer === null &&
            (this.synchronizedRenderTimer = window.setTimeout(() => {
              ((this.synchronizedRenderTimer = null),
                this.core.endSynchronizedOutput(),
                this.renderFrame());
            }, Jt)),
          !0)
        : (this.cancelSynchronizedRenderTimer(), !1);
    }
    renderFrame() {
      if (this.disposed || !this.visible) return;
      if (
        (this.frame !== 0 && (window.cancelAnimationFrame(this.frame), (this.frame = 0)),
        this.mount.clientWidth === 0 || this.mount.clientHeight === 0)
      ) {
        ((this.hasSize = !1), (this.forceFullRender = !0), this.cancelRender());
        return;
      }
      if (this.deferSynchronizedRender()) return;
      let e = this.pendingCanvasConfiguration;
      e !== null &&
        ((this.pendingCanvasConfiguration = null),
        (this.canvas.width = e.width),
        (this.canvas.height = e.height),
        this.context.setTransform(e.ratio, 0, 0, e.ratio, 0, 0),
        (this.canvasConfigured = !0),
        (this.canvasDevicePixelRatio = e.ratio));
      let t = this.snapshot?.background;
      ((this.snapshot = this.core.snapshot()),
        t && !St(t, this.snapshot.background) && (this.forceFullRender = !0),
        this.blinkEnabled() || (this.cursorOn = !0));
      let n = this.readScrollbarState(),
        r = n !== null && n.total > n.len,
        i = on(this.mountHeight, Q, this.rows, this.metrics.height, r),
        a = e !== null || i !== this.originY;
      (i !== this.originY && ((this.originY = i), (this.forceFullRender = !0)),
        this.updateLinkRowStability(a),
        this.refreshHoveredLink(),
        Rt({
          context: this.context,
          snapshot: this.snapshot,
          metrics: this.metrics,
          fontSize: this.fontSize,
          fontFamily: this.fontFamily,
          padding: Q,
          originY: this.originY,
          forceFull: this.forceFullRender,
          cursorOn: this.cursorOn,
          previousCursorY: this.renderedCursorY,
          focused: this.focused,
          hoveredLinkRange: this.hoveredLink?.range ?? null,
          ...(this.theme.selectionBackground === void 0
            ? {}
            : { selectionBackground: this.theme.selectionBackground }),
        }),
        this.positionInput(),
        (this.renderedCursorY =
          this.cursorOn && this.snapshot.cursorVisible && this.snapshot.cursorY >= 0
            ? this.snapshot.cursorY
            : null),
        this.scrollbarDirty && ((this.scrollbarDirty = !1), this.updateScrollbar()),
        (this.forceFullRender = !1),
        this.scheduleCursorBlink());
    }
    scheduleCursorBlink() {
      (this.cursorTimer !== null && window.clearTimeout(this.cursorTimer),
        (this.cursorTimer = null),
        this.blinkEnabled() &&
          (this.cursorTimer = window.setTimeout(() => {
            ((this.cursorTimer = null), (this.cursorOn = !this.cursorOn), this.requestRender());
          }, Kt)));
    }
    blinkEnabled() {
      let e = this.snapshot;
      return !e || !this.visible || !this.hasSize
        ? !1
        : an({
            focused: this.focused,
            cursorBlinking: e.cursorBlinking,
            cursorVisible: e.cursorVisible,
            reducedMotion: this.reducedMotionMedia?.matches ?? !1,
          });
    }
    positionInput() {
      let e = this.snapshot;
      if (!e || !e.cursorVisible || e.cursorX < 0 || e.cursorY < 0) return;
      let t = Q + e.cursorX * this.metrics.width,
        n = this.originY + e.cursorY * this.metrics.height;
      (t !== this.inputLeft || n !== this.inputTop) &&
        ((this.inputLeft = t),
        (this.inputTop = n),
        (this.input.style.left = `${t}px`),
        (this.input.style.top = `${n}px`),
        (this.input.style.height = `${this.metrics.height}px`));
    }
    cellAt(e, t) {
      let n = this.canvas.getBoundingClientRect();
      return {
        x: Math.max(0, Math.min(this.cols - 1, Math.floor((e - n.left - Q) / this.metrics.width))),
        y: Math.max(
          0,
          Math.min(this.rows - 1, Math.floor((t - n.top - this.originY) / this.metrics.height)),
        ),
      };
    }
    validateLink(e) {
      if (this.options.canActivateLink?.(e) !== !1) return;
      let t = this.options.validateLink?.(e);
      return (t?.catch(() => {}), t);
    }
    activateLink(e, t, n = this.validateLink(e.text)) {
      if (!n) {
        this.options.onLinkActivate(e.text, t);
        return;
      }
      let r = this.linkActivationRequestId;
      n.then(
        (n) => {
          !this.disposed &&
            this.visible &&
            r === this.linkActivationRequestId &&
            pn(e, this.findLinkAt(t.clientX, t.clientY)) &&
            (n ? this.options.onLinkActivate(e.text, t) : this.clearSelection());
        },
        () => {},
      );
    }
    linkAt(e, t, n = !1) {
      let r = this.findLinkAt(e, t);
      return r &&
        ((n && this.options.validateLink) || this.options.canActivateLink?.(r.text) !== !1)
        ? r
        : null;
    }
    findLinkAt(e, t) {
      if (!this.snapshot) return null;
      let n = ln({
        bounds: this.canvas.getBoundingClientRect(),
        clientX: e,
        clientY: t,
        cols: this.cols,
        rows: this.rows,
        metrics: this.metrics,
        padding: Q,
        originY: this.originY,
      });
      if (!n) return null;
      let r = this.core.hyperlinkAt(n.x, n.y);
      if (r) {
        let e = { ...n },
          t = { ...n };
        for (;;) {
          let t =
            e.x > 0
              ? { x: e.x - 1, y: e.y }
              : e.y > 0 && this.snapshot.rowData[e.y]?.isWrapContinuation
                ? { x: this.cols - 1, y: e.y - 1 }
                : null;
          if (!t || this.core.hyperlinkAt(t.x, t.y) !== r) break;
          ((e.x = t.x), (e.y = t.y));
        }
        for (;;) {
          let e =
            t.x + 1 < this.cols
              ? { x: t.x + 1, y: t.y }
              : t.y + 1 < this.rows && this.snapshot.rowData[t.y]?.wrapsToNext
                ? { x: 0, y: t.y + 1 }
                : null;
          if (!e || this.core.hyperlinkAt(e.x, e.y) !== r) break;
          ((t.x = e.x), (t.y = e.y));
        }
        return { text: r, range: { start: e, end: t } };
      }
      return hn(this.snapshot.rowData, n.y, n.x);
    }
    sendMouse(e, t, n) {
      let r = this.canvas.getBoundingClientRect(),
        i = this.core.encodeMouse({
          action: e,
          button: t,
          mods: +!!n.shiftKey | (n.ctrlKey ? 2 : 0) | (n.altKey ? 4 : 0) | (n.metaKey ? 8 : 0),
          x: Math.max(0, n.clientX - r.left),
          y: Math.max(0, n.clientY - r.top),
          screenWidth: r.width,
          screenHeight: r.height,
          cellWidth: this.metrics.width,
          cellHeight: this.metrics.height,
          paddingLeft: Q,
          paddingRight: Q,
          paddingTop: this.originY,
          paddingBottom: Math.max(0, r.height - this.originY - this.rows * this.metrics.height),
          anyButtonPressed: n.buttons !== 0,
        }),
        a = En(e, i, this.lastMouseMotionData);
      ((this.lastMouseMotionData = a.nextMotionData),
        a.send && (i.binary ? this.options.onBinary(i.data) : this.options.onData(i.data)));
    }
    synchronizeMouseTrackingState() {
      let e = this.core.isMouseAnyEventTracking(),
        t = Dn(this.mouseAnyEventTracking, e, this.lastMouseMotionData);
      return (
        (this.mouseAnyEventTracking = t.tracking), (this.lastMouseMotionData = t.motionData), e
      );
    }
    buttonFromButtons(e) {
      return e & 1 ? 1 : e & 4 ? 3 : e & 2 ? 2 : e & 8 ? 4 : e & 16 ? 5 : null;
    }
  },
  In = 0;
function Ln() {
  return In > 0;
}
async function Rn(e) {
  let t = pe();
  if (!t) return !0;
  In += 1;
  try {
    return await t.dialogs.confirm(
      e.length === 1
        ? [`Close terminal "${e[0]}"?`, `This stops the running process and clears its history.`]
            .join(`
`)
        : [
            `Close ${e.length} terminals?`,
            `This stops their running processes and clears their histories: ${e.map((e) => `"${e}"`).join(`, `)}.`,
          ].join(`
`),
      { variant: `destructive` },
    );
  } catch {
    return !1;
  } finally {
    --In;
  }
}
var zn = { environmentId: y, threadId: y, targetOrigin: y, cause: C() },
  Bn = class extends le()(`TerminalLinkPreviewOpenError`, zn) {
    get message() {
      return `Failed to open terminal link ${this.targetOrigin} in preview for thread ${this.threadId}.`;
    }
  };
async function Vn(e) {
  if (
    !(
      !e.forceBrowser &&
      D(e.url) &&
      P(e.threadRef.environmentId) &&
      e.threadRef.threadId.length > 0 &&
      (await I()) === `app`
    )
  ) {
    e.fallbackToBrowser();
    return;
  }
  let t = {
      environmentId: e.threadRef.environmentId,
      threadId: e.threadRef.threadId,
      targetOrigin: new URL(e.url).origin,
    },
    n = await F(),
    r = Ne(e.threadRef.environmentId),
    i = await e.openPreview({
      environmentId: e.threadRef.environmentId,
      input: {
        threadId: e.threadRef.threadId,
        url: e.url,
        viewport: n.viewport,
        profileId: n.profileId,
        ...(r === void 0
          ? {}
          : { runtime: r, zoomFactor: n.zoomFactor, colorScheme: n.appearance }),
      },
    });
  if (i._tag === `Failure`) {
    if (b(i)) return;
    (console.error(new Bn({ ...t, cause: i.cause })), e.fallbackToBrowser());
  } else
    (Pe(e.threadRef, e.url),
      se(e.threadRef, i.value),
      _e.getState().openBrowser(e.threadRef, i.value.tabId));
}
function Hn(e = () => {}) {
  let t = null,
    n = new Set(),
    r = null,
    i = async () => (r === null ? !0 : (await r()) ? ((r = null), !0) : !1),
    a = async (e, t, n, a, o) => {
      if (r !== null && !(await i())) {
        o();
        return;
      }
      let s = t.length > 1 && e.startsWith(`\x1B[200~`) && e.endsWith(`\x1B[201~`),
        c = !1;
      try {
        for (let e of t) {
          let r = await n(e);
          if (r !== !0) {
            (r !== `not-dispatched` && (c = s), t.length > 1 && o());
            return;
          }
          c = s;
        }
        c = !1;
      } finally {
        c && ((r = a), await i());
      }
    };
  return (i, o, s = async () => (await o(`\x1B[201~`)) === !0, c = () => {}) => {
    let l = () => {
        t === null && n.size === 0 && r === null && e();
      },
      u = ie(i),
      d = () => a(i, u, o, s, c);
    if (t === null && r === null && u.length === 1) {
      let e = d();
      return (
        n.add(e),
        e.then(
          () => {
            (n.delete(e), l());
          },
          () => {
            (n.delete(e), l());
          },
        ),
        e
      );
    }
    let f = t ?? (n.size > 0 ? Promise.allSettled(n) : null),
      p = f === null ? d() : f.then(d, d);
    t = p;
    let m = () => {
      (t === p && (t = null), l());
    };
    return (p.then(m, m), p);
  };
}
var Un = new Map();
function Wn(e, t) {
  let n = Un.get(e);
  if (n) return n;
  let r = t(),
    i = Hn(() => {
      (Un.get(e) === i && Un.delete(e), r());
    });
  return (Un.set(e, i), i);
}
function Gn(e) {
  return {
    ...(e === void 0 ? {} : { platform: e }),
    context: { terminalFocus: !0, terminalOpen: !0 },
  };
}
function Kn(e, t, n) {
  return j(e, t, Gn(n)) ? (e.preventDefault(), !0) : !1;
}
function qn(e, t, n) {
  return e.repeat ? Kn(e, t, n) : !1;
}
var $ = e(o(), 1),
  Jn = 180,
  Yn = 0.75;
function Xn(e) {
  let t = Math.max(Jn, Math.floor(e.viewportHeight * Yn));
  return e.chatColumnHeight === void 0
    ? t
    : Math.min(
        t,
        Math.max(0, e.chatColumnHeight - (e.headerHeight ?? 0) - (e.composerHeight ?? 0)),
      );
}
var Zn = `--terminal-drawer-drag-height`;
function Qn(e, t) {
  return Math.min(Math.max(Math.round(Number.isFinite(e) ? e : 280), Jn), t);
}
function $n(e) {
  return e?.closest(`[data-chat-column]`) ?? null;
}
function er(e) {
  let t = typeof window > `u` ? 0 : window.innerHeight;
  return e
    ? {
        viewportHeight: t,
        chatColumnHeight: e.clientHeight,
        headerHeight: e.querySelector(`[data-chat-header]`)?.offsetHeight ?? 0,
      }
    : { viewportHeight: t };
}
function tr(e, t) {
  e.write(`\r\n[terminal] ${t}\r\n`);
}
function nr(e, t) {
  t.type === `reset` ? e.resetAndWrite(t.data) : t.type === `append` && e.write(t.data);
}
var rr = 3e3;
function ir(e, t, n) {
  if (t.version === 0) return n;
  let r = qe(t.output, n);
  if (r.type === `none`) return r.cursor;
  let i = e.getSelectionCellCount(),
    a = i <= rr,
    o = i > 0 && a ? e.getSelection() : ``;
  return (
    nr(e, r),
    (!a || (i > 0 && e.getSelection() !== o)) && e.clearSelection({ source: `output` }),
    r.cursor
  );
}
function ar(e, t, n, r) {
  let i = n.version === t.version && n.output === t.output ? r : ir(e, n, r);
  return (
    n.error !== null &&
      (n.error !== t.error || i.generation !== r.generation || i.resetVersion !== r.resetVersion) &&
      tr(e, n.error),
    i
  );
}
function or(e, t) {
  if (typeof document > `u`) return t;
  let n = document.createElement(`canvas`);
  ((n.width = 1), (n.height = 1));
  let r = n.getContext(`2d`, { willReadFrequently: !0 });
  if (!r) return t;
  (r.clearRect(0, 0, 1, 1), (r.fillStyle = e), r.fillRect(0, 0, 1, 1));
  let [i, a, o, s] = r.getImageData(0, 0, 1, 1).data;
  return s === 0 ? t : { r: i ?? t.r, g: a ?? t.g, b: o ?? t.b };
}
function sr(e) {
  let t = Number.parseInt(e.slice(1), 16);
  return { r: (t >> 16) & 255, g: (t >> 8) & 255, b: t & 255 };
}
var cr = {
  light: [
    `#000000`,
    `#cd3131`,
    `#107c10`,
    `#949800`,
    `#0451a5`,
    `#bc05bc`,
    `#0598bc`,
    `#555555`,
    `#666666`,
    `#cd3131`,
    `#14ce14`,
    `#b5ba00`,
    `#0451a5`,
    `#bc05bc`,
    `#0598bc`,
    `#a5a5a5`,
  ].map(sr),
  dark: [
    `#000000`,
    `#cd3131`,
    `#0dbc79`,
    `#e5e510`,
    `#2472c8`,
    `#bc3fbc`,
    `#11a8cd`,
    `#e5e5e5`,
    `#666666`,
    `#f14c4c`,
    `#23d18b`,
    `#f5f543`,
    `#3b8eea`,
    `#d670d6`,
    `#29b8db`,
    `#e5e5e5`,
  ].map(sr),
};
function lr(e, t) {
  return {
    ...t,
    get visible() {
      return e.current;
    },
  };
}
function ur(e) {
  return e
    ? JSON.stringify(
        Object.entries(e)
          .filter(([e, t]) => e.length > 0 && typeof t == `string`)
          .sort(([e], [t]) => e.localeCompare(t)),
      )
    : ``;
}
function dr(e, t) {
  let n = e?.trim().toLowerCase();
  return !n || n === `transparent` || n === `rgba(0, 0, 0, 0)` || n === `rgba(0 0 0 / 0)`
    ? t
    : (e ?? t);
}
function fr(e, t, n) {
  return dr(e.getPropertyValue(t), n);
}
function pr(e, t) {
  let n = e.trim();
  return n.length > 0 ? { family: n, size: t } : { size: t };
}
function mr(e) {
  let i =
      e?.closest(`[data-thread-terminal-drawer]`) ??
      document.querySelector(`[data-thread-terminal-drawer]`) ??
      document.body,
    a = getComputedStyle(i),
    o = e ? getComputedStyle(e) : a,
    s = o.colorScheme,
    c = s === `dark` || (s !== `light` && t().classList.contains(n(`dark`))),
    l = c ? `rgb(14, 18, 24)` : `rgb(255, 255, 255)`,
    u = c ? `rgb(237, 241, 247)` : `rgb(28, 33, 41)`,
    d = getComputedStyle(r()),
    f = getComputedStyle(t()),
    p = dr(a.backgroundColor, dr(d.backgroundColor, l)),
    m = dr(a.color, dr(d.color, u)),
    h = fr(o, `--terminal-background`, fr(f, `--terminal-background`, p)),
    g = fr(o, `--terminal-foreground`, fr(f, `--terminal-foreground`, m)),
    _ = fr(o, `--terminal-cursor`, c ? `rgb(180, 203, 255)` : `rgb(38, 56, 78)`),
    ee = fr(
      o,
      `--terminal-selection-background`,
      c ? `rgba(180, 203, 255, 0.25)` : `rgba(37, 63, 99, 0.2)`,
    );
  return {
    background: or(h, c ? { r: 14, g: 18, b: 24 } : { r: 255, g: 255, b: 255 }),
    foreground: or(g, c ? { r: 237, g: 241, b: 247 } : { r: 28, g: 33, b: 41 }),
    cursor: or(_, c ? { r: 180, g: 203, b: 255 } : { r: 38, g: 56, b: 78 }),
    palette: cr[c ? `dark` : `light`],
    selectionBackground: ee,
  };
}
function hr(e) {
  let t = e.start.y + 1;
  return { lineStart: t, lineEnd: Math.max(t, e.end.y + 1) };
}
function gr(e) {
  return [
    ...(e?.canAddToChat === !1 ? [] : [{ id: `add-to-chat`, label: `Add to chat` }]),
    { id: `copy`, label: `Copy` },
  ];
}
function _r(e) {
  let { hasSelection: t, canAddToChat: n = !0 } = e;
  return [
    ...gr({ canAddToChat: n }).map((e) => ({ ...e, disabled: !t })),
    { id: `paste`, label: `Paste`, ...(e.readOnly ? { disabled: !0 } : {}) },
    { id: `select-all`, label: `Select all` },
    { id: `scroll-to-bottom`, label: `Jump to latest` },
  ];
}
function vr(e, t) {
  return t && e.version > 0 && e.status === `running` ? e.output.generation : null;
}
function yr(e, t, n, r) {
  return r > 0 && (e === `closed` || e === `exited`) && e !== t && !n;
}
function br(e) {
  let t = (0, Ze.c)(10),
    n;
  t[0] !== e.cwd ||
  t[1] !== e.runtimeEnv ||
  t[2] !== e.terminalId ||
  t[3] !== e.threadId ||
  t[4] !== e.threadRef.environmentId ||
  t[5] !== e.worktreePath
    ? ((n = JSON.stringify([
        e.threadRef.environmentId,
        e.threadId,
        e.terminalId,
        e.cwd,
        e.worktreePath ?? null,
        ur(e.runtimeEnv),
      ])),
      (t[0] = e.cwd),
      (t[1] = e.runtimeEnv),
      (t[2] = e.terminalId),
      (t[3] = e.threadId),
      (t[4] = e.threadRef.environmentId),
      (t[5] = e.worktreePath),
      (t[6] = n))
    : (n = t[6]);
  let r = n,
    i;
  return (
    t[7] !== e || t[8] !== r
      ? ((i = (0, $.jsx)(xr, { ...e }, r)), (t[7] = e), (t[8] = r), (t[9] = i))
      : (i = t[9]),
    i
  );
}
function xr(e) {
  let n = (0, Ze.c)(123),
    {
      advancedTypography: r,
      threadRef: i,
      threadId: a,
      terminalId: o,
      terminalLabel: s,
      cwd: c,
      worktreePath: l,
      runtimeEnv: u,
      providerInstanceId: d,
      onSessionExited: f,
      onAddTerminalContext: g,
      autoFocus: ne,
      visible: v,
      keybindings: y,
    } = e,
    ie = ne !== void 0 && ne,
    x = (0, z.useRef)(null),
    se = (0, z.useRef)(!1),
    S = (0, z.useRef)(null),
    ce = (0, z.useRef)(v),
    C = i.environmentId,
    w = me(C, ae),
    le;
  n[0] === C ? (le = n[1]) : ((le = () => he(C, ae)), (n[0] = C), (n[1] = le));
  let T = (0, z.useEffectEvent)(le),
    E = me(C, re),
    de = me(C, m),
    [D, O] = (0, z.useState)(null),
    k = (0, z.useContext)(ze),
    _e;
  n[2] === C ? (_e = n[3]) : ((_e = ue.configValueAtom(C)), (n[2] = C), (n[3] = _e));
  let ve = p(_e),
    be = ve?.hostname,
    xe;
  n[4] === be ? (xe = n[5]) : ((xe = () => be), (n[4] = be), (n[5] = xe));
  let j = (0, z.useEffectEvent)(xe),
    Ne;
  n[6] !== E ||
  n[7] !== de ||
  n[8] !== c ||
  n[9] !== C ||
  n[10] !== be ||
  n[11] !== D ||
  n[12] !== k
    ? ((Ne = D !== null && E && de ? Be(C, Re(D, c, be), c, k) : null),
      (n[6] = E),
      (n[7] = de),
      (n[8] = c),
      (n[9] = C),
      (n[10] = be),
      (n[11] = D),
      (n[12] = k),
      (n[13] = Ne))
    : (Ne = n[13]);
  let P = Ne,
    F;
  n[14] !== C || n[15] !== P || n[16] !== D
    ? ((F = (e) => {
        if (Le(e)) return !0;
        if (!he(C, `orchestration:operate`) || e !== D || !P) return !1;
        let t = ee(_.get(P), Tr);
        return t?.kind === `file` || t?.kind === `directory`;
      }),
      (n[14] = C),
      (n[15] = P),
      (n[16] = D),
      (n[17] = F))
    : (F = n[17]);
  let Pe = (0, z.useEffectEvent)(F),
    I;
  n[18] !== c || n[19] !== C || n[20] !== be || n[21] !== k
    ? ((I = async (e) => {
        if (Le(e)) return !0;
        if (!he(C, `orchestration:operate`) || !he(C, `filesystem:read`)) return !1;
        let t = Be(C, Re(e, c, be), c, k);
        if (!t) return !1;
        let n = await oe(_, t, { reportFailure: !1 });
        return n._tag === `Success` && (n.value?.kind === `file` || n.value?.kind === `directory`);
      }),
      (n[18] = c),
      (n[19] = C),
      (n[20] = be),
      (n[21] = k),
      (n[22] = I))
    : (I = n[22]);
  let Ie = (0, z.useEffectEvent)(I),
    L;
  n[23] === ve?.availableEditors
    ? (L = n[24])
    : ((L = ve?.availableEditors ?? []), (n[23] = ve?.availableEditors), (n[24] = L));
  let Ve = ge(C, L, l ?? c),
    We;
  n[25] === Ve ? (We = n[26]) : ((We = (e) => Ve(e)), (n[25] = Ve), (n[26] = We));
  let Ge = (0, z.useEffectEvent)(We),
    R;
  n[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = { reportFailure: !1 }), (n[27] = R))
    : (R = n[27]);
  let Qe = A(Fe.open, R),
    $e;
  n[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? (($e = { reportFailure: !1 }), (n[28] = $e))
    : ($e = n[28]);
  let et = A(Ye.write, $e),
    tt = (0, z.useRef)(et),
    B;
  n[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = { reportFailure: !1 }), (n[29] = B))
    : (B = n[29]);
  let nt = A(Ye.resize, B),
    rt = (0, z.useRef)(!1),
    it = (0, z.useRef)(0),
    at;
  n[30] === y ? (at = n[31]) : ((at = () => y), (n[30] = y), (n[31] = at));
  let ot = (0, z.useEffectEvent)(at),
    st;
  n[32] === i ? (st = n[33]) : ((st = () => Ke(i)), (n[32] = i), (n[33] = st));
  let ct = (0, z.useEffectEvent)(st),
    V;
  n[34] !== T || n[35] !== f
    ? ((V = () => {
        T() && f();
      }),
      (n[34] = T),
      (n[35] = f),
      (n[36] = V))
    : (V = n[36]);
  let lt = (0, z.useEffectEvent)(V),
    H;
  n[37] === g
    ? (H = n[38])
    : ((H = (e) => {
        g?.(e);
      }),
      (n[37] = g),
      (n[38] = H));
  let U = (0, z.useEffectEvent)(H),
    ut;
  n[39] === g ? (ut = n[40]) : ((ut = () => g !== void 0), (n[39] = g), (n[40] = ut));
  let W = (0, z.useEffectEvent)(ut),
    dt;
  n[41] === s ? (dt = n[42]) : ((dt = () => s), (n[41] = s), (n[42] = dt));
  let G = (0, z.useEffectEvent)(dt),
    K;
  n[43] === r
    ? (K = n[44])
    : ((K = (e) => He({ advanced: r, code: e.fontFamilyCode, terminal: e.fontFamilyTerminal })),
      (n[43] = r),
      (n[44] = K));
  let q = ye(K),
    J;
  n[45] === r
    ? (J = n[46])
    : ((J = (e) => Ue({ advanced: r, code: e.fontSizeCode, terminal: e.fontSizeTerminal })),
      (n[45] = r),
      (n[46] = J));
  let Y = ye(J),
    ft;
  n[47] !== q || n[48] !== Y
    ? ((ft = { family: q, size: Y }), (n[47] = q), (n[48] = Y), (n[49] = ft))
    : (ft = n[49]);
  let pt = (0, z.useRef)(ft),
    mt;
  n[50] !== c ||
  n[51] !== C ||
  n[52] !== d ||
  n[53] !== u ||
  n[54] !== o ||
  n[55] !== a ||
  n[56] !== l
    ? ((mt = Je(C, {
        threadId: a,
        terminalId: o,
        cwd: c,
        ...(l === void 0 ? {} : { worktreePath: l }),
        ...(u ? { env: u } : {}),
        ...(d ? { providerInstanceId: d } : {}),
      })),
      (n[50] = c),
      (n[51] = C),
      (n[52] = d),
      (n[53] = u),
      (n[54] = o),
      (n[55] = a),
      (n[56] = l),
      (n[57] = mt))
    : (mt = n[57]);
  let X = mt;
  h(X);
  let ht;
  n[58] === X ? (ht = n[59]) : ((ht = () => _.get(X)), (n[58] = X), (n[59] = ht));
  let gt = (0, z.useEffectEvent)(ht),
    _t;
  n[60] === X ? (_t = n[61]) : ((_t = (e) => _.subscribe(X, e)), (n[60] = X), (n[61] = _t));
  let vt = (0, z.useEffectEvent)(_t),
    yt = (0, z.useRef)(null),
    bt;
  n[62] !== C || n[63] !== T || n[64] !== gt || n[65] !== nt || n[66] !== o || n[67] !== a
    ? ((bt = async (e, t) => {
        let n = vr(gt(), T()),
          r = n !== null && n === yt.current;
        if (((yt.current = null), n === null)) return;
        let i = await nt({
          environmentId: C,
          input: { threadId: a, terminalId: o, cols: e, rows: t },
        });
        !r && i._tag === `Failure` && !b(i) && ((yt.current = n), S.current?.resendSize());
      }),
      (n[62] = C),
      (n[63] = T),
      (n[64] = gt),
      (n[65] = nt),
      (n[66] = o),
      (n[67] = a),
      (n[68] = bt))
    : (bt = n[68]);
  let xt = (0, z.useEffectEvent)(bt),
    St = (0, z.useRef)(Xe),
    Ct = (0, z.useRef)(`closed`),
    wt;
  n[69] === lt
    ? (wt = n[70])
    : ((wt = (e, t, n) => {
        let r = Ct.current;
        (n > 0 && t === `running`
          ? (rt.current = !1)
          : yr(t, r, rt.current, n) &&
            ((rt.current = !0),
            tr(e, t === `closed` ? `Terminal closed` : `Process exited`),
            window.setTimeout(() => {
              rt.current && lt();
            }, 0)),
          n > 0 && (Ct.current = t));
      }),
      (n[69] = lt),
      (n[70] = wt));
  let Tt = (0, z.useEffectEvent)(wt),
    Et;
  n[71] !== Qe || n[72] !== i
    ? ((Et = (e, t, n) =>
        Vn({ url: e, threadRef: i, openPreview: Qe, fallbackToBrowser: n, forceBrowser: t })),
      (n[71] = Qe),
      (n[72] = i),
      (n[73] = Et))
    : (Et = n[73]);
  let Dt = (0, z.useEffectEvent)(Et),
    Z,
    Ot;
  (n[74] !== w || n[75] !== o || n[76] !== i
    ? ((Z = () => {
        (S.current && (S.current.input.readOnly = !w), w && ce.current && je(i, o));
      }),
      (Ot = [w, o, i]),
      (n[74] = w),
      (n[75] = o),
      (n[76] = i),
      (n[77] = Z),
      (n[78] = Ot))
    : ((Z = n[77]), (Ot = n[78])),
    (0, z.useLayoutEffect)(Z, Ot));
  let kt, At;
  (n[79] === P
    ? ((kt = n[80]), (At = n[81]))
    : ((kt = () => {
        if (!P) S.current?.refreshLinkActivation();
        else return _.subscribe(P, () => S.current?.refreshLinkActivation(), { immediate: !0 });
      }),
      (At = [P]),
      (n[79] = P),
      (n[80] = kt),
      (n[81] = At)),
    (0, z.useEffect)(kt, At));
  let jt, Mt;
  (n[82] !== o || n[83] !== i || n[84] !== v
    ? ((jt = () => {
        ((ce.current = v), S.current?.setVisible(v), v && je(i, o));
      }),
      (Mt = [o, i, v]),
      (n[82] = o),
      (n[83] = i),
      (n[84] = v),
      (n[85] = jt),
      (n[86] = Mt))
    : ((jt = n[85]), (Mt = n[86])),
    (0, z.useLayoutEffect)(jt, Mt));
  let Nt, Pt;
  (n[87] !== q || n[88] !== Y
    ? ((Nt = () => {
        let e = pt.current;
        (e.family !== q || e.size !== Y) &&
          ((pt.current = { family: q, size: Y }), S.current?.setFont(pr(q, Y)));
      }),
      (Pt = [q, Y]),
      (n[87] = q),
      (n[88] = Y),
      (n[89] = Nt),
      (n[90] = Pt))
    : ((Nt = n[89]), (Pt = n[90])),
    (0, z.useEffect)(Nt, Pt));
  let Ft;
  n[91] !== Pe ||
  n[92] !== W ||
  n[93] !== c ||
  n[94] !== C ||
  n[95] !== U ||
  n[96] !== T ||
  n[97] !== Dt ||
  n[98] !== Ge ||
  n[99] !== j ||
  n[100] !== ot ||
  n[101] !== G ||
  n[102] !== gt ||
  n[103] !== ct ||
  n[104] !== xt ||
  n[105] !== vt ||
  n[106] !== Tt ||
  n[107] !== o ||
  n[108] !== X ||
  n[109] !== a ||
  n[110] !== Ie
    ? ((Ft = () => {
        let e = x.current;
        if (!e) return;
        let n = pe(),
          r = !1,
          i = null,
          s = null,
          l = [];
        return (
          (async () => {
            let i = pt.current,
              u = lr(ce, {
                theme: mr(e),
                font: pr(i.family, i.size),
                onData: (e) => k(e),
                onBinary: (e) => void E(e, `Terminal write failed`, `binary`),
                onReply: (e) => void E(e, `Terminal write failed`, `reply`),
                onResize: (e, t) => void xt(e, t),
                onSelectionChange: wr,
                beforeKey: (e) => de(e),
                onLinkActivate: (e, t) => D(e, t),
                canActivateLink: (e) => Pe(e),
                validateLink: (e) => Ie(e),
                onLinkHover: (e) => O(e !== null && !Le(e) ? e : null),
                onContextMenu: (e) => {
                  S.current && se(e);
                },
              }),
              d = await Fn.create(e, u);
            if (r) return (d.dispose(), null);
            (d.setVisible(ce.current),
              d.setTheme(mr(e)),
              (s = d),
              (S.current = d),
              d.input.setAttribute(`data-workspace-focus-default`, ``),
              (d.input.readOnly = !T()));
            let f = pt.current;
            (f.family !== i.family || f.size !== i.size) && d.setFont(pr(f.family, f.size));
            let p = gt();
            d.setSharedGrid(p.grid);
            let m = qe(p.output, Xe);
            (m.type === `reset` && m.data.length > 0 && nr(d, m),
              (St.current = m.cursor),
              p.error !== null && tr(d, p.error),
              (Ct.current = `closed`),
              Tt(d, p.status, p.version));
            let h = p,
              g = vr(p, T());
            (l.push(
              vt((e) => {
                let t = vr(e, T());
                t !== g && ((g = t), t !== null && d.resendSize());
                let n = h;
                ((h = e),
                  d.setSharedGrid(e.grid),
                  Tt(d, e.status, e.version),
                  (St.current = ar(d, n, e, St.current)));
              }),
            ),
              T() && ce.current && e.contains(document.activeElement) && d.focus());
            let ee = () => {
              it.current += 1;
            };
            l.push(ee);
            let ne = () => {
                let e = S.current;
                if (!e || !e.hasSelection()) return null;
                let t = e.getSelection(),
                  n = e.getSelectionPosition(),
                  r = t
                    .replace(
                      /\r\n/g,
                      `
`,
                    )
                    .replace(/^\n+|\n+$/g, ``);
                if (!n || r.length === 0) return null;
                let { lineStart: i, lineEnd: a } = hr(n);
                return {
                  clipboardText: t,
                  selection: {
                    terminalId: o,
                    terminalLabel: G(),
                    lineStart: i,
                    lineEnd: a,
                    text: r,
                  },
                };
              },
              re = (e) => {
                let t = ne();
                t?.clipboardText === e &&
                  (U(t.selection), S.current?.clearSelection(), S.current?.focus());
              },
              v = (e, t, n) => {
                if (e !== it.current) return;
                let r = S.current;
                r && tr(r, t instanceof Error ? t.message : n);
              },
              y = (e) => {
                e === it.current && S.current?.focus();
              },
              ie = async (e, t) => {
                try {
                  await fe(e, `terminal selection`);
                } catch (e) {
                  v(t, e, `Unable to copy terminal selection`);
                }
                y(t);
              },
              oe = async (e) => {
                if (!T()) return;
                let t = S.current;
                if (t) {
                  try {
                    await t.pasteFromClipboard(Cr, () => e === it.current);
                  } catch (t) {
                    v(e, t, `Unable to read the clipboard`);
                    return;
                  }
                  y(e);
                }
              },
              se = async (e) => {
                if (!n || !S.current) return;
                (e.preventDefault(), ee());
                let t = ne(),
                  r = it.current,
                  i;
                try {
                  i = await n.contextMenu.show(
                    _r({ hasSelection: t !== null, canAddToChat: W(), readOnly: !T() }),
                    { x: e.clientX, y: e.clientY },
                  );
                } catch (e) {
                  (v(r, e, `Unable to open the terminal context menu`), y(r));
                  return;
                }
                if (r === it.current && i !== null)
                  switch (i) {
                    case `add-to-chat`:
                      t && W() && re(t.clipboardText);
                      return;
                    case `copy`:
                      t && (await ie(t.clipboardText, r));
                      return;
                    case `paste`:
                      await oe(r);
                      return;
                    case `select-all`:
                      (S.current?.selectAll(), y(r));
                      return;
                    case `scroll-to-bottom`:
                      (S.current?.scrollToBottom(), y(r));
                      return;
                  }
              },
              w = () => _.get(X),
              le = () => he(C, ae),
              ue = (e, t) =>
                tt.current({
                  environmentId: C,
                  input: t
                    ? { threadId: a, terminalId: o, data: e, [t]: !0 }
                    : { threadId: a, terminalId: o, data: e },
                }),
              E = (e, t, n) => {
                let r = gt(),
                  i = vr(r, T()),
                  s = r.lifecycleVersion;
                if (i === null) return;
                let c = Wn(JSON.stringify([C, a, o]), () => _.mount(X)),
                  l = !1,
                  u = (e) => {
                    l || S.current !== d || ((l = !0), tr(d, e));
                  };
                return c(
                  e,
                  async (e) => {
                    let r = w();
                    if (S.current !== d || r.lifecycleVersion !== s || vr(r, le()) !== i)
                      return `not-dispatched`;
                    let a = await ue(e, n);
                    if (a._tag === `Success`) return !0;
                    if (S.current === d && !b(a)) {
                      let e = te(a);
                      u(e instanceof Error ? e.message : t);
                    }
                    return !1;
                  },
                  async () => {
                    let e = r.summary?.pid ?? null,
                      t = w(),
                      n = t.summary?.pid ?? null;
                    if (n === null) return !1;
                    if (e !== null && n !== e) return !0;
                    if (vr(t, le()) === null) return !1;
                    let i = await ue(`\x1B[201~`);
                    if (i._tag === `Success`) return !0;
                    if (!b(i)) {
                      let e = te(i);
                      u(e instanceof Error ? e.message : `Failed to close interrupted paste`);
                    }
                    return !1;
                  },
                  () => u(`Terminal paste interrupted. Paste again when the terminal is ready.`),
                );
              };
            function de(e) {
              let t = ot(),
                n = { context: { terminalFocus: !0, terminalOpen: !0 } };
              if (
                Kn(e, t) ||
                Oe(e, t, n) ||
                Te(e, t, n) ||
                Ee(e, t, n) ||
                N(e, t, n) ||
                De(e, t, n) ||
                M(e, t, { context: { ...ct(), terminalFocus: !0 } })
              )
                return !1;
              let r = Se(e);
              if (r !== null)
                return (e.preventDefault(), e.stopPropagation(), E(r, `Failed to move cursor`), !1);
              let i = Ce(e);
              return i === null
                ? !we(e) ||
                    (e.preventDefault(),
                    e.stopPropagation(),
                    E(`\f`, `Failed to clear terminal`),
                    !1)
                : (e.preventDefault(),
                  e.stopPropagation(),
                  E(i, `Failed to delete terminal input`),
                  !1);
            }
            function D(e, t) {
              if (!Le(e) && !he(C, `orchestration:operate`)) return;
              let r = S.current;
              if (!r) return;
              if (Le(e)) {
                if (!n) {
                  tr(r, `Opening links is unavailable in this browser.`);
                  return;
                }
                let i = () => {
                  n.shell.openExternal(e).catch((e) => {
                    tr(r, e instanceof Error ? e.message : `Unable to open link`);
                  });
                };
                if (!he(C, `preview:operate`)) {
                  i();
                  return;
                }
                Dt(e, t.metaKey || t.ctrlKey, i).catch(Sr);
                return;
              }
              let i = Re(e, c, j());
              (async () => {
                let e = await Ge(i);
                if (e._tag === `Success` || b(e)) return;
                let t = te(e);
                tr(r, t instanceof Error ? t.message : `Unable to open path`);
              })();
            }
            function k(e) {
              E(e, `Terminal write failed`);
            }
            let pe = new MutationObserver(() => {
              let e = S.current;
              e && e.setTheme(mr(x.current));
            });
            (pe.observe(t(), { attributes: !0, attributeFilter: [`class`, `style`] }),
              l.push(() => pe.disconnect()));
            let me = window.setTimeout(() => {
              let e = S.current;
              if (!e) return;
              let t = e.isAtBottom();
              (e.fit(), t && e.scrollToBottom());
            }, 30);
            l.push(() => window.clearTimeout(me));
            let A = l;
            return (
              (l = []),
              (s = null),
              () => {
                for (let e of A.toReversed()) e();
                (S.current === d && (S.current = null), d.dispose());
              }
            );
          })()
            .then((e) => {
              r ? e?.() : (i = e);
            })
            .catch((t) => {
              for (let e of l.toReversed()) e();
              if (((l = []), S.current === s && (S.current = null), s?.dispose(), (s = null), r))
                return;
              let n = t instanceof Error ? t.message : `Unable to initialize libghostty-vt`;
              e.textContent = `${n}. Close and reopen the terminal to retry.`;
            }),
          () => {
            r = !0;
            let t = e.contains(document.activeElement);
            (i?.(), T() && t && e.isConnected && e.focus({ preventScroll: !0 }));
          }
        );
      }),
      (n[91] = Pe),
      (n[92] = W),
      (n[93] = c),
      (n[94] = C),
      (n[95] = U),
      (n[96] = T),
      (n[97] = Dt),
      (n[98] = Ge),
      (n[99] = j),
      (n[100] = ot),
      (n[101] = G),
      (n[102] = gt),
      (n[103] = ct),
      (n[104] = xt),
      (n[105] = vt),
      (n[106] = Tt),
      (n[107] = o),
      (n[108] = X),
      (n[109] = a),
      (n[110] = Ie),
      (n[111] = Ft))
    : (Ft = n[111]);
  let It;
  (n[112] !== c || n[113] !== C || n[114] !== o || n[115] !== X || n[116] !== a
    ? ((It = [c, C, o, X, a]),
      (n[112] = c),
      (n[113] = C),
      (n[114] = o),
      (n[115] = X),
      (n[116] = a),
      (n[117] = It))
    : (It = n[117]),
    (0, z.useEffect)(Ft, It));
  let Lt;
  return (
    n[118] !== ie || n[119] !== C || n[120] !== o || n[121] !== i
      ? ((Lt = (0, $.jsx)(`div`, {
          ref: (e) => {
            x.current = e;
            let t = () =>
              Ae({ mount: e, surface: S.current, canOperate: he(C, ae), visible: ce.current });
            ie && !se.current && ((se.current = !0), ke(i, o));
            let n = Me({ threadRef: i, terminalId: o, element: e, focus: t });
            return () => {
              (n(), (x.current = null));
            };
          },
          tabIndex: -1,
          className: `relative h-full w-full overflow-hidden bg-(--terminal-background)`,
        })),
        (n[118] = ie),
        (n[119] = C),
        (n[120] = o),
        (n[121] = i),
        (n[122] = Lt))
      : (Lt = n[122]),
    Lt
  );
}
function Sr(e) {
  k.add(
    ve({
      type: `error`,
      title: `Unable to open link`,
      description: e instanceof Error ? e.message : `An error occurred.`,
    }),
  );
}
function Cr() {
  return O(`terminal input`);
}
function wr() {}
function Tr() {
  return null;
}
function Er(e) {
  let t = (0, Ze.c)(16),
    { label: n, className: r, onClick: i, children: a, disabled: o } = e,
    s = o && `opacity-64 cursor-not-allowed`,
    c;
  t[0] !== r || t[1] !== s ? ((c = w(r, s)), (t[0] = r), (t[1] = s), (t[2] = c)) : (c = t[2]);
  let l = o ? void 0 : i,
    u;
  t[3] !== o || t[4] !== n || t[5] !== c || t[6] !== l
    ? ((u = (0, $.jsx)(`button`, {
        type: `button`,
        className: c,
        onClick: l,
        "aria-label": n,
        "aria-disabled": o,
      })),
      (t[3] = o),
      (t[4] = n),
      (t[5] = c),
      (t[6] = l),
      (t[7] = u))
    : (u = t[7]);
  let d;
  t[8] !== a || t[9] !== u
    ? ((d = (0, $.jsx)(E, { openOnHover: !0, render: u, children: a })),
      (t[8] = a),
      (t[9] = u),
      (t[10] = d))
    : (d = t[10]);
  let f;
  t[11] === n
    ? (f = t[12])
    : ((f = (0, $.jsx)(T, {
        tooltipStyle: !0,
        side: `bottom`,
        sideOffset: 6,
        align: `center`,
        className: `pointer-events-none select-none`,
        children: n,
      })),
      (t[11] = n),
      (t[12] = f));
  let p;
  return (
    t[13] !== d || t[14] !== f
      ? ((p = (0, $.jsxs)(de, { children: [d, f] })), (t[13] = d), (t[14] = f), (t[15] = p))
      : (p = t[15]),
    p
  );
}
function Dr(e) {
  let t = (0, Ze.c)(33),
    {
      terminalIds: n,
      splitDirection: r,
      activeTerminalId: i,
      terminalLabelById: a,
      resolveLaunchLocation: o,
      onActiveTerminalChange: s,
      onCloseTerminal: c,
      advancedTypography: l,
      threadRef: u,
      threadId: d,
      onAddTerminalContext: f,
      visible: p,
      keybindings: m,
    } = e,
    h;
  t[0] !== r || t[1] !== n.length
    ? ((h =
        r === `vertical`
          ? { gridTemplateRows: `repeat(${n.length}, minmax(0, 1fr))` }
          : { gridTemplateColumns: `repeat(${n.length}, minmax(0, 1fr))` }),
      (t[0] = r),
      (t[1] = n.length),
      (t[2] = h))
    : (h = t[2]);
  let g;
  if (
    t[3] !== i ||
    t[4] !== l ||
    t[5] !== m ||
    t[6] !== s ||
    t[7] !== f ||
    t[8] !== c ||
    t[9] !== o ||
    t[10] !== r ||
    t[11] !== n ||
    t[12] !== a ||
    t[13] !== d ||
    t[14] !== u ||
    t[15] !== p
  ) {
    let e;
    (t[17] !== i ||
    t[18] !== l ||
    t[19] !== m ||
    t[20] !== s ||
    t[21] !== f ||
    t[22] !== c ||
    t[23] !== o ||
    t[24] !== r ||
    t[25] !== a ||
    t[26] !== d ||
    t[27] !== u ||
    t[28] !== p
      ? ((e = (e) => {
          let t = o(e);
          return (0, $.jsx)(
            `div`,
            {
              className: `min-h-0 min-w-0 ${r === `vertical` ? `border-t first:border-t-0` : `border-l first:border-l-0`} ${e === i ? `border-border` : `border-border/70`}`,
              onPointerDown: () => {
                e !== i && s(e);
              },
              children: (0, $.jsx)(`div`, {
                className: `h-full`,
                children: (0, $.jsx)(br, {
                  advancedTypography: l,
                  threadRef: u,
                  threadId: d,
                  terminalId: e,
                  terminalLabel: a.get(e) ?? `Terminal`,
                  cwd: t.cwd,
                  ...(t.worktreePath === void 0 ? {} : { worktreePath: t.worktreePath }),
                  ...(t.runtimeEnv ? { runtimeEnv: t.runtimeEnv } : {}),
                  onSessionExited: () => c(e, u),
                  onAddTerminalContext: f,
                  visible: p,
                  keybindings: m,
                }),
              }),
            },
            e,
          );
        }),
        (t[17] = i),
        (t[18] = l),
        (t[19] = m),
        (t[20] = s),
        (t[21] = f),
        (t[22] = c),
        (t[23] = o),
        (t[24] = r),
        (t[25] = a),
        (t[26] = d),
        (t[27] = u),
        (t[28] = p),
        (t[29] = e))
      : (e = t[29]),
      (g = n.map(e)),
      (t[3] = i),
      (t[4] = l),
      (t[5] = m),
      (t[6] = s),
      (t[7] = f),
      (t[8] = c),
      (t[9] = o),
      (t[10] = r),
      (t[11] = n),
      (t[12] = a),
      (t[13] = d),
      (t[14] = u),
      (t[15] = p),
      (t[16] = g));
  } else g = t[16];
  let _;
  return (
    t[30] !== h || t[31] !== g
      ? ((_ = (0, $.jsx)(`div`, {
          className: `grid h-full w-full min-w-0 gap-0 overflow-hidden`,
          style: h,
          children: g,
        })),
        (t[30] = h),
        (t[31] = g),
        (t[32] = _))
      : (_ = t[32]),
    _
  );
}
function Or(e) {
  let t = (0, Ze.c)(31),
    {
      terminalGroup: n,
      activeTerminalId: r,
      showHeader: i,
      terminalLabelById: a,
      closeShortcutLabel: o,
      canOperateTerminal: s,
      onActiveTerminalChange: f,
      onCloseTerminal: p,
    } = e,
    m;
  t[0] !== r || t[1] !== n.terminalIds
    ? ((m = n.terminalIds.includes(r)), (t[0] = r), (t[1] = n.terminalIds), (t[2] = m))
    : (m = t[2]);
  let h = m,
    g = h ? r : (n.terminalIds[0] ?? r),
    _ = n.terminalIds.length,
    ee = _ > 1,
    te = ee ? (n.splitDirection === `vertical` ? `Stacked` : `Side by side`) : `Single`,
    ne = ee ? (n.splitDirection === `vertical` ? l : c) : d,
    re;
  t[3] !== ne || t[4] !== g || t[5] !== te || t[6] !== h || t[7] !== f || t[8] !== i || t[9] !== _
    ? ((re =
        i &&
        (0, $.jsxs)(`button`, {
          type: `button`,
          className: `flex h-[22px] w-full cursor-pointer items-center gap-1 rounded px-1.5 text-2xs ${h ? `bg-accent/50 text-foreground` : `text-muted-foreground hover:bg-accent/40 hover:text-foreground`}`,
          onClick: () => f(g),
          children: [
            (0, $.jsx)(ne, { className: `size-3 shrink-0` }),
            (0, $.jsx)(`span`, { className: `min-w-0 flex-1 truncate text-left`, children: te }),
            (0, $.jsx)(`span`, {
              className: `text-muted-foreground/70 text-3xs tabular-nums`,
              children: _,
            }),
          ],
        })),
      (t[3] = ne),
      (t[4] = g),
      (t[5] = te),
      (t[6] = h),
      (t[7] = f),
      (t[8] = i),
      (t[9] = _),
      (t[10] = re))
    : (re = t[10]);
  let v;
  if (
    t[11] !== r ||
    t[12] !== s ||
    t[13] !== o ||
    t[14] !== f ||
    t[15] !== p ||
    t[16] !== n.terminalIds ||
    t[17] !== a
  ) {
    let e;
    (t[19] !== r || t[20] !== s || t[21] !== o || t[22] !== f || t[23] !== p || t[24] !== a
      ? ((e = (e) => {
          let t = e === r,
            n = a.get(e) ?? `Terminal`,
            i = `Close ${n}${t && o ? ` (${o})` : ``}`;
          return (0, $.jsxs)(
            `div`,
            {
              className: w(
                `group/tab flex h-6 w-full items-center gap-0.5 rounded-md pr-2 pl-1.5 text-xs`,
                t
                  ? `bg-accent text-foreground`
                  : `text-muted-foreground hover:bg-accent/60 hover:text-foreground`,
              ),
              children: [
                s
                  ? (0, $.jsx)(R, {
                      label: i,
                      onClick: () => p(e),
                      tooltip: i,
                      children: (0, $.jsx)(u, { className: `size-3 shrink-0` }),
                    })
                  : (0, $.jsx)(u, { className: `size-3 shrink-0` }),
                (0, $.jsx)(`button`, {
                  type: `button`,
                  className: `flex min-w-0 flex-1 cursor-pointer items-center gap-1 text-left`,
                  onClick: () => f(e),
                  children: (0, $.jsx)(`span`, { className: `truncate`, children: n }),
                }),
              ],
            },
            e,
          );
        }),
        (t[19] = r),
        (t[20] = s),
        (t[21] = o),
        (t[22] = f),
        (t[23] = p),
        (t[24] = a),
        (t[25] = e))
      : (e = t[25]),
      (v = n.terminalIds.map(e)),
      (t[11] = r),
      (t[12] = s),
      (t[13] = o),
      (t[14] = f),
      (t[15] = p),
      (t[16] = n.terminalIds),
      (t[17] = a),
      (t[18] = v));
  } else v = t[18];
  let y;
  t[26] === v
    ? (y = t[27])
    : ((y = (0, $.jsx)(`div`, { className: `flex flex-col gap-0.5`, children: v })),
      (t[26] = v),
      (t[27] = y));
  let b;
  return (
    t[28] !== re || t[29] !== y
      ? ((b = (0, $.jsxs)(`div`, { className: `pb-0.5`, children: [re, y] })),
        (t[28] = re),
        (t[29] = y),
        (t[30] = b))
      : (b = t[30]),
    b
  );
}
function kr(e) {
  let t = (0, Ze.c)(153),
    {
      mode: n,
      threadRef: r,
      threadId: i,
      cwd: a,
      worktreePath: o,
      runtimeEnv: u,
      visible: d,
      height: p,
      composerHeight: m,
      terminalIds: h,
      activeTerminalId: _,
      terminalGroups: ee,
      activeTerminalGroupId: te,
      onSplitTerminal: re,
      onSplitTerminalVertical: v,
      onNewTerminal: y,
      splitShortcutLabel: b,
      splitVerticalShortcutLabel: ie,
      newShortcutLabel: x,
      closeShortcutLabel: oe,
      onActiveTerminalChange: se,
      onCloseTerminal: S,
      onHeightChange: C,
      onAddTerminalContext: le,
      keybindings: ue,
      terminalLabelsById: T,
      terminalLaunchLocationsById: E,
    } = e,
    de = n === void 0 ? `drawer` : n,
    D = d === void 0 || d,
    fe = m === void 0 ? 0 : m,
    O = me(r.environmentId, ae),
    k;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = xe(`terminal`, 5, `Terminal`)), (t[0] = k))
    : (k = t[0]);
  let pe = k,
    A = de === `panel`,
    [ge] = g(We, !1, ce),
    _e = (0, z.useRef)(null),
    [ve, ye] = (0, z.useState)(Mr),
    Se,
    Ce;
  t[1] !== fe || t[2] !== ve || t[3] !== p
    ? ((Se = Xn({ ...ve, composerHeight: fe })),
      (Ce = Qn(p, Se)),
      (t[1] = fe),
      (t[2] = ve),
      (t[3] = p),
      (t[4] = Se),
      (t[5] = Ce))
    : ((Se = t[4]), (Ce = t[5]));
  let we = Ce,
    Te = (0, z.useRef)(null),
    Ee,
    De,
    j,
    M;
  if (t[6] !== ee || t[7] !== h || t[8] !== T) {
    let e = [],
      n = new Set();
    for (let t of h) {
      let r = t.trim();
      r.length === 0 || n.has(r) || (n.add(r), e.push(r));
    }
    j = e;
    let r;
    bb0: {
      if (j.length === 0) {
        r = [];
        break bb0;
      }
      let e = new Set(j),
        t = new Set(),
        n = new Set(),
        i = [],
        a = (e) => {
          if (!n.has(e)) return (n.add(e), e);
          let t = 2;
          for (; n.has(`${e}-${t}`);) t += 1;
          let r = `${e}-${t}`;
          return (n.add(r), r);
        };
      for (let n of ee) {
        let r = [],
          o = new Set();
        for (let i of n.terminalIds) {
          let n = i.trim();
          n.length !== 0 && (o.has(n) || (o.add(n), e.has(n) && (t.has(n) || r.push(n))));
        }
        if (r.length === 0) continue;
        for (let e of r) t.add(e);
        let s = n.id.trim().length > 0 ? n.id.trim() : `group-${r[0] ?? j[0] ?? ``}`;
        i.push({
          id: a(s),
          terminalIds: r,
          ...(n.splitDirection === `vertical` ? { splitDirection: `vertical` } : {}),
        });
      }
      for (let e of j) t.has(e) || i.push({ id: a(`group-${e}`), terminalIds: [e] });
      let o = new Map(j.map(jr));
      (i.sort((e, t) => {
        let n = (e) => Math.min(...e.map((e) => o.get(e) ?? 1 / 0));
        return n(e.terminalIds) - n(t.terminalIds);
      }),
        (r = i));
    }
    M = r;
    let i = new Map();
    for (let [e, t] of M.entries()) for (let n of t.terminalIds) i.set(n, e);
    ((Ee = i), (De = new Map()));
    for (let e of j) De.set(e, T?.get(e) ?? Ge(e));
    ((t[6] = ee), (t[7] = h), (t[8] = T), (t[9] = Ee), (t[10] = De), (t[11] = j), (t[12] = M));
  } else ((Ee = t[9]), (De = t[10]), (j = t[11]), (M = t[12]));
  let Oe = De,
    N = j.length === 0 ? `` : j.includes(_) ? _ : (j[0] ?? ``),
    ke = M.findIndex((e) => e.id === te),
    Ae;
  t[13] !== ke || t[14] !== Ee || t[15] !== N
    ? ((Ae = ke >= 0 ? ke : (Ee.get(N) ?? 0)),
      (t[13] = ke),
      (t[14] = Ee),
      (t[15] = N),
      (t[16] = Ae))
    : (Ae = t[16]);
  let je = Ae,
    Me;
  t[17] !== j.length || t[18] !== je || t[19] !== N || t[20] !== M
    ? ((Me = M[je]?.terminalIds ?? (j.length > 0 ? [N] : [])),
      (t[17] = j.length),
      (t[18] = je),
      (t[19] = N),
      (t[20] = M),
      (t[21] = Me))
    : (Me = t[21]);
  let Ne = Me,
    P = M[je]?.splitDirection ?? `horizontal`,
    F = j.length > 1,
    Pe;
  t[22] === M ? (Pe = t[23]) : ((Pe = M.length > 1 || M.some(Ar)), (t[22] = M), (t[23] = Pe));
  let Fe = Pe,
    I = Ne.length >= 4,
    Ie;
  t[24] !== a || t[25] !== u || t[26] !== E || t[27] !== o
    ? ((Ie = (e) =>
        E?.get(e) ?? {
          cwd: a,
          ...(o === void 0 ? {} : { worktreePath: o }),
          ...(u ? { runtimeEnv: u } : {}),
        }),
      (t[24] = a),
      (t[25] = u),
      (t[26] = E),
      (t[27] = o),
      (t[28] = Ie))
    : (Ie = t[28]);
  let Le = Ie,
    Re = I
      ? `Split Terminal Horizontally (max 4 per group)`
      : b
        ? `Split Terminal Horizontally (${b})`
        : `Split Terminal Horizontally`,
    L = I
      ? `Split Terminal Vertically (max 4 per group)`
      : ie
        ? `Split Terminal Vertically (${ie})`
        : `Split Terminal Vertically`,
    ze = x ? `New Terminal (${x})` : `New Terminal`,
    Be = oe ? `Close Terminal (${oe})` : `Close Terminal`,
    Ve;
  t[29] !== O || t[30] !== I || t[31] !== re
    ? ((Ve = () => {
        O && !I && re();
      }),
      (t[29] = O),
      (t[30] = I),
      (t[31] = re),
      (t[32] = Ve))
    : (Ve = t[32]);
  let He = Ve,
    Ue;
  t[33] !== O || t[34] !== I || t[35] !== v
    ? ((Ue = () => {
        O && !I && v();
      }),
      (t[33] = O),
      (t[34] = I),
      (t[35] = v),
      (t[36] = Ue))
    : (Ue = t[36]);
  let R = Ue,
    Ke;
  t[37] !== O || t[38] !== y
    ? ((Ke = () => {
        O && y();
      }),
      (t[37] = O),
      (t[38] = y),
      (t[39] = Ke))
    : (Ke = t[39]);
  let qe = Ke,
    Je;
  t[40] !== O || t[41] !== S || t[42] !== Oe || t[43] !== r
    ? ((Je = (e) => {
        O &&
          Rn([Oe.get(e) ?? Ge(e)]).then((t) => {
            t && he(r.environmentId, `terminal:operate`) && S(e, r);
          });
      }),
      (t[40] = O),
      (t[41] = S),
      (t[42] = Oe),
      (t[43] = r),
      (t[44] = Je))
    : (Je = t[44]);
  let Ye = Je,
    Xe;
  t[45] === we
    ? (Xe = t[46])
    : ((Xe = (e) => {
        e.button === 0 &&
          (e.preventDefault(),
          e.currentTarget.setPointerCapture(e.pointerId),
          (Te.current = {
            pointerId: e.pointerId,
            startY: e.clientY,
            startHeight: we,
            height: we,
            drawer: e.currentTarget.parentElement,
          }));
      }),
      (t[45] = we),
      (t[46] = Xe));
  let Qe = Xe,
    $e;
  t[47] === Se
    ? ($e = t[48])
    : (($e = (e) => {
        let t = Te.current;
        if (!t || t.pointerId !== e.pointerId) return;
        e.preventDefault();
        let n = Qn(t.startHeight + (t.startY - e.clientY), Se);
        n !== t.height && ((t.height = n), t.drawer?.style.setProperty(Zn, `${n}px`));
      }),
      (t[47] = Se),
      (t[48] = $e));
  let et = $e,
    tt;
  t[49] !== p || t[50] !== C
    ? ((tt = (e) => {
        let t = Te.current;
        t &&
          t.pointerId === e.pointerId &&
          ((Te.current = null),
          e.currentTarget.hasPointerCapture(e.pointerId) &&
            e.currentTarget.releasePointerCapture(e.pointerId),
          t.drawer?.style.removeProperty(Zn),
          t.height !== t.startHeight && t.height !== p && C(t.height));
      }),
      (t[49] = p),
      (t[50] = C),
      (t[51] = tt))
    : (tt = t[51]);
  let B = tt,
    nt = (0, z.useRef)(ve),
    rt;
  t[52] === fe
    ? (rt = t[53])
    : ((rt = (e, t) => {
        let n = er(e),
          r = nt.current,
          i =
            n.viewportHeight !== r.viewportHeight ||
            n.chatColumnHeight !== r.chatColumnHeight ||
            n.headerHeight !== r.headerHeight;
        if (!i && t === `column`) return;
        nt.current = n;
        let a = Te.current;
        if (a) {
          let e = Qn(a.height, Xn({ ...n, composerHeight: fe }));
          e !== a.height && ((a.height = e), a.drawer?.style.setProperty(Zn, `${e}px`));
        }
        i && ye(n);
      }),
      (t[52] = fe),
      (t[53] = rt));
  let it = (0, z.useEffectEvent)(rt),
    at;
  t[54] !== A || t[55] !== it || t[56] !== D
    ? ((at = () => {
        if (!D) return;
        let e = A ? null : $n(_e.current),
          t = () => it(e, `window`);
        t();
        let n = e?.querySelector(`[data-chat-header]`),
          r = e ? be(n ? [e, n] : e, () => it(e, `column`)) : void 0;
        return (
          window.addEventListener(`resize`, t),
          () => {
            (r?.(), window.removeEventListener(`resize`, t));
          }
        );
      }),
      (t[54] = A),
      (t[55] = it),
      (t[56] = D),
      (t[57] = at))
    : (at = t[57]);
  let ot;
  (t[58] !== A || t[59] !== D
    ? ((ot = [A, D]), (t[58] = A), (t[59] = D), (t[60] = ot))
    : (ot = t[60]),
    (0, z.useLayoutEffect)(at, ot));
  let st;
  t[61] !== Qe || t[62] !== B || t[63] !== et || t[64] !== A
    ? ((st = A
        ? null
        : (0, $.jsx)(`div`, {
            className: `absolute inset-x-0 top-0 z-20 h-1.5 cursor-row-resize touch-none any-pointer-coarse:h-4`,
            onPointerDown: Qe,
            onPointerMove: et,
            onPointerUp: B,
            onPointerCancel: B,
            onLostPointerCapture: B,
          })),
      (t[61] = Qe),
      (t[62] = B),
      (t[63] = et),
      (t[64] = A),
      (t[65] = st))
    : (st = t[65]);
  let ct = st;
  if (j.length === 0) {
    let e;
    t[66] !== A || t[67] !== D
      ? ((e = !A && D ? pe : {}), (t[66] = A), (t[67] = D), (t[68] = e))
      : (e = t[68]);
    let n = A ? `right-panel` : `drawer`,
      r = A ? `h-full flex-1` : `z-45 shrink-0 border-t border-border/80`,
      i;
    t[69] === r
      ? (i = t[70])
      : ((i = w(`relative flex min-w-0 flex-col overflow-hidden bg-background`, r)),
        (t[69] = r),
        (t[70] = i));
    let a;
    t[71] !== we || t[72] !== A
      ? ((a = A ? void 0 : { height: `var(${Zn}, ${we}px)` }),
        (t[71] = we),
        (t[72] = A),
        (t[73] = a))
      : (a = t[73]);
    let o;
    t[74] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((o = (0, $.jsx)(`p`, { children: `No terminal sessions for this thread yet.` })),
        (t[74] = o))
      : (o = t[74]);
    let s = !O,
      c;
    t[75] !== ze || t[76] !== qe || t[77] !== s
      ? ((c = (0, $.jsxs)(`div`, {
          className: `flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-4 py-6 text-center text-sm text-muted-foreground`,
          children: [
            o,
            (0, $.jsx)(ne, {
              size: `xs`,
              variant: `outline`,
              onClick: qe,
              disabled: s,
              children: ze,
            }),
          ],
        })),
        (t[75] = ze),
        (t[76] = qe),
        (t[77] = s),
        (t[78] = c))
      : (c = t[78]);
    let l;
    return (
      t[79] !== ct || t[80] !== e || t[81] !== n || t[82] !== i || t[83] !== a || t[84] !== c
        ? ((l = (0, $.jsxs)(`aside`, {
            ref: _e,
            ...e,
            "data-thread-terminal-drawer": !0,
            "data-terminal-owner": n,
            className: i,
            style: a,
            children: [ct, c],
          })),
          (t[79] = ct),
          (t[80] = e),
          (t[81] = n),
          (t[82] = i),
          (t[83] = a),
          (t[84] = c),
          (t[85] = l))
        : (l = t[85]),
      l
    );
  }
  let V;
  t[86] !== A || t[87] !== D
    ? ((V = !A && D ? pe : {}), (t[86] = A), (t[87] = D), (t[88] = V))
    : (V = t[88]);
  let lt = A ? `right-panel` : `drawer`,
    H = A ? `h-full flex-1` : `z-45 shrink-0 border-t border-border/80`,
    U;
  t[89] === H
    ? (U = t[90])
    : ((U = w(`relative flex min-w-0 flex-col overflow-hidden bg-background`, H)),
      (t[89] = H),
      (t[90] = U));
  let ut;
  t[91] !== we || t[92] !== A
    ? ((ut = A ? void 0 : { height: `var(${Zn}, ${we}px)` }),
      (t[91] = we),
      (t[92] = A),
      (t[93] = ut))
    : (ut = t[93]);
  let W;
  t[94] !== O ||
  t[95] !== Be ||
  t[96] !== Ye ||
  t[97] !== I ||
  t[98] !== F ||
  t[99] !== ze ||
  t[100] !== qe ||
  t[101] !== He ||
  t[102] !== R ||
  t[103] !== N ||
  t[104] !== Re ||
  t[105] !== L
    ? ((W =
        !F &&
        (0, $.jsx)(`div`, {
          className: `pointer-events-none absolute right-2 top-2 z-20`,
          children: (0, $.jsxs)(`div`, {
            className: `pointer-events-auto inline-flex items-center overflow-hidden rounded-md border border-border/80 bg-background shadow-xs`,
            children: [
              (0, $.jsx)(Er, {
                disabled: !O,
                className: `p-1 text-foreground/90 transition-colors ${I ? `cursor-not-allowed opacity-64 hover:bg-transparent` : `hover:bg-accent`}`,
                onClick: He,
                label: Re,
                children: (0, $.jsx)(c, { className: `size-3.25` }),
              }),
              (0, $.jsx)(`div`, { className: `h-4 w-px bg-border/80` }),
              (0, $.jsx)(Er, {
                disabled: !O,
                className: `p-1 text-foreground/90 transition-colors ${I ? `cursor-not-allowed opacity-64 hover:bg-transparent` : `hover:bg-accent`}`,
                onClick: R,
                label: L,
                children: (0, $.jsx)(l, { className: `size-3.25` }),
              }),
              (0, $.jsx)(`div`, { className: `h-4 w-px bg-border/80` }),
              (0, $.jsx)(Er, {
                disabled: !O,
                className: `p-1 text-foreground/90 transition-colors hover:bg-accent`,
                onClick: qe,
                label: ze,
                children: (0, $.jsx)(s, { className: `size-3.25` }),
              }),
              (0, $.jsx)(`div`, { className: `h-4 w-px bg-border/80` }),
              (0, $.jsx)(Er, {
                disabled: !O,
                className: `p-1 text-foreground/90 transition-colors hover:bg-accent`,
                onClick: () => Ye(N),
                label: Be,
                children: (0, $.jsx)(f, { className: `size-3.25` }),
              }),
            ],
          }),
        })),
      (t[94] = O),
      (t[95] = Be),
      (t[96] = Ye),
      (t[97] = I),
      (t[98] = F),
      (t[99] = ze),
      (t[100] = qe),
      (t[101] = He),
      (t[102] = R),
      (t[103] = N),
      (t[104] = Re),
      (t[105] = L),
      (t[106] = W))
    : (W = t[106]);
  let dt = F && `gap-1.5`,
    G;
  t[107] === dt
    ? (G = t[108])
    : ((G = w(`flex h-full min-h-0 bg-(--terminal-background)`, dt)), (t[107] = dt), (t[108] = G));
  let K;
  t[109] !== ge ||
  t[110] !== ue ||
  t[111] !== se ||
  t[112] !== le ||
  t[113] !== S ||
  t[114] !== Le ||
  t[115] !== N ||
  t[116] !== P ||
  t[117] !== Oe ||
  t[118] !== i ||
  t[119] !== r ||
  t[120] !== D ||
  t[121] !== Ne
    ? ((K = (0, $.jsx)(`div`, {
        className: `min-w-0 flex-1`,
        children: (0, $.jsx)(Dr, {
          terminalIds: Ne,
          splitDirection: P,
          activeTerminalId: N,
          terminalLabelById: Oe,
          resolveLaunchLocation: Le,
          onActiveTerminalChange: se,
          onCloseTerminal: S,
          advancedTypography: ge,
          threadRef: r,
          threadId: i,
          onAddTerminalContext: le,
          visible: D,
          keybindings: ue,
        }),
      })),
      (t[109] = ge),
      (t[110] = ue),
      (t[111] = se),
      (t[112] = le),
      (t[113] = S),
      (t[114] = Le),
      (t[115] = N),
      (t[116] = P),
      (t[117] = Oe),
      (t[118] = i),
      (t[119] = r),
      (t[120] = D),
      (t[121] = Ne),
      (t[122] = K))
    : (K = t[122]);
  let q;
  t[123] !== O ||
  t[124] !== oe ||
  t[125] !== Be ||
  t[126] !== Ye ||
  t[127] !== I ||
  t[128] !== F ||
  t[129] !== ze ||
  t[130] !== se ||
  t[131] !== qe ||
  t[132] !== He ||
  t[133] !== R ||
  t[134] !== N ||
  t[135] !== M ||
  t[136] !== Fe ||
  t[137] !== Re ||
  t[138] !== L ||
  t[139] !== Oe
    ? ((q =
        F &&
        (0, $.jsxs)(`aside`, {
          className: `flex w-36 min-w-36 flex-col border border-border/70 bg-muted/10`,
          children: [
            (0, $.jsx)(`div`, {
              className: `flex h-[22px] items-stretch justify-end border-b border-border/70`,
              children: (0, $.jsxs)(`div`, {
                className: `inline-flex h-full items-stretch any-pointer-coarse:relative any-pointer-coarse:z-30`,
                children: [
                  (0, $.jsx)(Er, {
                    disabled: !O,
                    className: `inline-flex h-full items-center px-1 text-foreground/90 transition-colors ${I ? `cursor-not-allowed opacity-64 hover:bg-transparent` : `hover:bg-accent/70`}`,
                    onClick: He,
                    label: Re,
                    children: (0, $.jsx)(c, { className: `size-3.25` }),
                  }),
                  (0, $.jsx)(Er, {
                    disabled: !O,
                    className: `inline-flex h-full items-center border-l border-border/70 px-1 text-foreground/90 transition-colors ${I ? `cursor-not-allowed opacity-64 hover:bg-transparent` : `hover:bg-accent/70`}`,
                    onClick: R,
                    label: L,
                    children: (0, $.jsx)(l, { className: `size-3.25` }),
                  }),
                  (0, $.jsx)(Er, {
                    disabled: !O,
                    className: `inline-flex h-full items-center border-l border-border/70 px-1 text-foreground/90 transition-colors hover:bg-accent/70`,
                    onClick: qe,
                    label: ze,
                    children: (0, $.jsx)(s, { className: `size-3.25` }),
                  }),
                  (0, $.jsx)(Er, {
                    disabled: !O,
                    className: `inline-flex h-full items-center border-l border-border/70 px-1 text-foreground/90 transition-colors hover:bg-accent/70`,
                    onClick: () => Ye(N),
                    label: Be,
                    children: (0, $.jsx)(f, { className: `size-3.25` }),
                  }),
                ],
              }),
            }),
            (0, $.jsx)(`div`, {
              className: `min-h-0 flex-1 overflow-y-auto px-1 py-1`,
              children: M.map((e) =>
                (0, $.jsx)(
                  Or,
                  {
                    terminalGroup: e,
                    activeTerminalId: N,
                    showHeader: Fe,
                    terminalLabelById: Oe,
                    closeShortcutLabel: oe,
                    canOperateTerminal: O,
                    onActiveTerminalChange: se,
                    onCloseTerminal: Ye,
                  },
                  e.id,
                ),
              ),
            }),
          ],
        })),
      (t[123] = O),
      (t[124] = oe),
      (t[125] = Be),
      (t[126] = Ye),
      (t[127] = I),
      (t[128] = F),
      (t[129] = ze),
      (t[130] = se),
      (t[131] = qe),
      (t[132] = He),
      (t[133] = R),
      (t[134] = N),
      (t[135] = M),
      (t[136] = Fe),
      (t[137] = Re),
      (t[138] = L),
      (t[139] = Oe),
      (t[140] = q))
    : (q = t[140]);
  let J;
  t[141] !== G || t[142] !== K || t[143] !== q
    ? ((J = (0, $.jsx)(`div`, {
        className: `min-h-0 w-full flex-1`,
        children: (0, $.jsxs)(`div`, { className: G, children: [K, q] }),
      })),
      (t[141] = G),
      (t[142] = K),
      (t[143] = q),
      (t[144] = J))
    : (J = t[144]);
  let Y;
  return (
    t[145] !== ct ||
    t[146] !== V ||
    t[147] !== lt ||
    t[148] !== U ||
    t[149] !== ut ||
    t[150] !== W ||
    t[151] !== J
      ? ((Y = (0, $.jsxs)(`aside`, {
          ref: _e,
          ...V,
          "data-thread-terminal-drawer": !0,
          "data-terminal-owner": lt,
          className: U,
          style: ut,
          children: [ct, W, J],
        })),
        (t[145] = ct),
        (t[146] = V),
        (t[147] = lt),
        (t[148] = U),
        (t[149] = ut),
        (t[150] = W),
        (t[151] = J),
        (t[152] = Y))
      : (Y = t[152]),
    Y
  );
}
function Ar(e) {
  return e.terminalIds.length > 1;
}
function jr(e, t) {
  return [e, t];
}
function Mr() {
  return er(null);
}
export { Kn as a, Fn as c, qn as i, kr as n, Rn as o, mr as r, Ln as s, br as t };
