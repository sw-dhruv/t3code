import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { a as i } from "./search-CTfj9FjD.js";
import { t as a } from "./circle-alert-Cpl6PhKx.js";
import { t as o } from "./mic-DFyh9irX.js";
import { t as s } from "./refresh-cw-CPM2yYHi.js";
import { t as c } from "./x-CyvehhUj.js";
import {
  $C as l,
  $r as u,
  B_ as d,
  Di as f,
  FC as p,
  GT as m,
  IC as h,
  Ju as g,
  Jw as _,
  LC as v,
  MC as y,
  Nh as b,
  Nu as x,
  Rp as S,
  SC as C,
  Ui as w,
  Uu as T,
  Uw as E,
  VT as D,
  WC as O,
  Wu as k,
  Xb as A,
  Xr as j,
  Xw as M,
  YC as N,
  Yr as P,
  Yu as F,
  _C as I,
  _b as L,
  bb as R,
  dC as z,
  dT as B,
  eO as ee,
  ew as te,
  fb as V,
  ip as H,
  jT as ne,
  kC as re,
  l as ie,
  lb as ae,
  mC as oe,
  nx as se,
  oC as ce,
  oT as le,
  qp as ue,
  qu as de,
  rE as fe,
  sC as pe,
  t as U,
  uC as me,
  uT as he,
  ub as ge,
  vC as _e,
  xb as ve,
  yC as ye,
  yT as be,
  yb as xe,
} from "./utils-1Y4QGQo8.js";
import { tn as Se } from "./themePalette-9POlM2pJ.js";
import { t as Ce } from "./runtime-Ds8xo4oH.js";
import { a as W, c as G, o as we, s as Te, t as K } from "./select-DGxPfvFj.js";
import { i as Ee } from "./toast-C60W5nmw.js";
import { l as De, o as Oe } from "./session-Ccn5ptHQ.js";
import { t as q } from "./useStableCallback-B86gD7bj.js";
import { n as ke } from "./useNavigate-2eWU8JWM.js";
import {
  a as Ae,
  f as je,
  j as Me,
  m as Ne,
  p as Pe,
  r as Fe,
  v as Ie,
} from "./useSettings-DgNTOQW4.js";
import { t as Le } from "./useMediaQuery-B902WzSS.js";
import { n as Re } from "./dialog-UTxTeI0_.js";
import { i as ze, n as Be, r as Ve, t as He } from "./wizard-BmHHpnWy.js";
var J = e(t(), 1),
  Y = n();
function Ue(e) {
  let t = Math.max(e.lastIndexOf(`/`), e.lastIndexOf(`\\`));
  return t >= 0 ? e.slice(t + 1) : e;
}
function We(e) {
  return e.replace(/[\\[\]*_]/g, `\\$&`);
}
function Ge(e) {
  return encodeURI(e)
    .replaceAll(`(`, `%28`)
    .replaceAll(`)`, `%29`)
    .replaceAll(`#`, `%23`)
    .replaceAll(`?`, `%3F`)
    .replaceAll(`\\`, `%5C`);
}
function Ke(e) {
  return `[${We(Ue(e))}](${Ge(e)})`;
}
function qe(e, t, n, r) {
  let i = n;
  for (; i < e.length && !r(e[i] ?? ``);) i += 1;
  return /[/\\]/.test(e.slice(t + 1, i));
}
function Je(e) {
  return /^\.?[0-9][0-9,._]*(?:[kKmMbBtT]|[eE][0-9]+)?[.,;:!?)]*$/.test(e);
}
function Ye(e, t, n, r) {
  let i = Math.max(0, Math.min(e.length, t)),
    a = Math.max(i, Math.min(e.length, n));
  return { text: `${e.slice(0, i)}${r}${e.slice(a)}`, cursor: i + r.length };
}
function Xe(e) {
  return /^\/clear\s*$/i.test(e.trim());
}
function Ze(e) {
  let t = /^\/(?:side|btw)(?:\s+([\s\S]*))?$/i.exec(e.trim());
  return t ? { prompt: t[1]?.trim() ?? `` } : null;
}
var Qe = z([
    `unavailable`,
    `unsupported-locale`,
    `preparation-failed`,
    `transcription-failed`,
    `cancelled`,
  ]),
  X = class extends ye()(`VoiceTranscriptionError`, { code: Qe, message: I, cause: O(pe()) }) {};
function $e(e) {
  if (e.aborted) throw new X({ code: `cancelled`, message: `Voice transcription was cancelled.` });
}
var et = v(X),
  tt = `Microphone access is required for voice input. Allow access in your browser or system settings and try again.`;
function nt(e) {
  return typeof e == `object` && !!e && `name` in e && e.name === `NotAllowedError`;
}
function rt(e) {
  return (
    e.phase === `preparing` ||
    e.phase === `recording` ||
    e.phase === `transcribing` ||
    e.phase === `post-processing`
  );
}
var it = new Set([`ja`, `zh`, `yue`, `th`, `lo`, `km`, `my`]),
  at = (e) => e >= 55296 && e <= 56319,
  ot = (e) => e >= 56320 && e <= 57343;
function st(e, t, n, r) {
  let i = Math.min(e.length, t.length),
    a = (n) => e[e.length - 1 - n] === t[t.length - 1 - n],
    o = 0,
    s = 0,
    c = (t) => {
      for (; s < t && a(s);) s += 1;
      s > 0 && ot(e.charCodeAt(e.length - s)) && --s;
    };
  for (r && c(i); o < i - s && e[o] === t[o];) o += 1;
  return (
    o > 0 && at(e.charCodeAt(o - 1)) && --o,
    r || c(i - o),
    n < o ? n : n >= e.length - s ? n + t.length - e.length : t.length - s
  );
}
function ct(e, t, n, r) {
  if (!t || t.ownerKey !== e.ownerKey) return { kind: `stale` };
  let i = n.trim();
  if (i.length === 0) return { kind: `empty` };
  let { text: a } = t,
    o = a === e.text,
    s = o
      ? e.selection.end
      : Math.max(st(e.text, a, e.selection.end, !1), st(e.text, a, e.selection.end, !0)),
    c = o ? e.selection.start : s,
    l = c === s,
    u = r.split(/[-_]/)[0].toLowerCase(),
    d = i;
  if (l && !it.has(u)) {
    let e = u === `auto`,
      t = a.slice(Math.max(0, c - 2), c),
      n = a.slice(c, c + 2),
      r = e ? /[A-Za-z0-9.!?,:;)\]}'"]$/ : /(?:\p{L}|\p{M}|\p{N}|[.!?,:;)\]}'"])$/u,
      o = e ? /^[A-Za-z0-9([{'"]/ : /^[\p{L}\p{M}\p{N}([{'"]/u,
      s = (!e || /^[\p{Script=Latin}\p{N}]/u.test(i)) && r.test(t) && (!n || /^\s/.test(n)),
      l = (!e || /(?:\p{Script=Latin}|\p{N})$/u.test(i)) && o.test(n) && (!t || /\s$/.test(t));
    d = `${s ? ` ` : ``}${i}${l ? ` ` : ``}`;
  }
  let f = Ye(a, c, s, d);
  return { kind: `commit`, text: f.text, selection: { start: f.cursor, end: f.cursor } };
}
var lt = null,
  ut = null;
function dt() {
  if (lt) return null;
  let e,
    t = {
      abandoned: !1,
      released: new Promise((t) => {
        e = t;
      }),
      release: e,
    };
  return ((lt = t), t);
}
function ft(e) {
  e && lt === e && ((lt = null), e.release());
}
async function pt(e) {
  if (ut) throw Error(`voice-operation-busy`);
  let t = e();
  ut = t;
  try {
    return await t;
  } finally {
    ut === t && (ut = null);
  }
}
function mt(e) {
  return typeof e != `object` || !e || !(`code` in e)
    ? null
    : typeof e.code == `string`
      ? e.code
      : null;
}
function ht(e) {
  return e instanceof Error && e.message === `voice-operation-busy`
    ? `Voice transcription is still finishing. Try again shortly.`
    : mt(e) === `unsupported-locale`
      ? `Voice transcription is not available for this language.`
      : et(e) && e.message.trim()
        ? e.message
        : `Could not prepare voice transcription.`;
}
function gt(e) {
  return e instanceof Error && e.message === `voice-operation-busy`
    ? `Voice transcription is still finishing. Try again shortly.`
    : et(e)
      ? e.message
      : `Could not transcribe this recording.`;
}
var _t = { phase: `idle`, error: null, errorAction: null },
  vt = class {
    dependencies;
    state = _t;
    operationToken = 0;
    sessionToken = null;
    transcription = null;
    liveTranscription = null;
    transcriptionAbortController = null;
    postProcessingAbortController = null;
    skipPostProcessingRequested = !1;
    capturedDraft = null;
    recordingUri = null;
    ownedRecordingUris = new Set();
    recordingConfigured = !1;
    finishing = !1;
    retryRecording = null;
    constructor(e) {
      this.dependencies = e;
    }
    get currentState() {
      return this.state;
    }
    async start() {
      if (this.state.phase !== `idle` && this.state.phase !== `error`) return;
      let e = this.dependencies.readDraft();
      if (!e) {
        this.setError(`This draft is no longer available.`, `retry`);
        return;
      }
      let t = null,
        n = ++this.operationToken;
      this.setState({ phase: `preparing`, error: null, errorAction: null });
      try {
        for (let e = lt; e?.abandoned; e = lt) if ((await e.released, !this.isCurrent(n))) return;
        if (((t = dt()), !t)) {
          this.setError(`Another voice recording is already active.`, `retry`);
          return;
        }
        this.sessionToken = t;
        let r = new AbortController();
        if (
          ((this.transcriptionAbortController = r),
          this.retryRecording &&
            this.retryRecording.ownerKey !== e.ownerKey &&
            ((this.retryRecording = null), this.deleteOwnedRecordings()),
          this.retryRecording)
        ) {
          ((this.recordingUri = this.retryRecording.uri),
            (this.capturedDraft = e),
            (this.transcription = this.retryRecording.transcription),
            (this.retryRecording = null),
            await this.finishRecording(!0, this.recordingUri));
          return;
        }
        let i = this.dependencies.getTranscriber();
        if (!i) {
          this.setError(`Voice transcription is not available.`, null);
          return;
        }
        let a = await this.dependencies.requestPermission();
        if (!this.isCurrent(n)) return;
        if (!a.granted) {
          this.setError(
            `Microphone access is required for voice input.`,
            a.canAskAgain ? `retry` : `settings`,
          );
          return;
        }
        try {
          this.transcription = await pt(() => i.prepare({ signal: r.signal }));
        } catch (e) {
          this.isCurrent(n) && this.setError(ht(e), `retry`);
          return;
        }
        if (
          !this.isCurrent(n) ||
          (await this.dependencies.configureRecording(),
          (this.recordingConfigured = !0),
          !this.isCurrent(n)) ||
          (await this.dependencies.recorder.prepareToRecordAsync(r.signal), !this.isCurrent(n))
        )
          return;
        ((this.recordingUri = this.dependencies.recorder.uri),
          this.rememberRecordingUri(this.recordingUri));
        let o = this.dependencies.readDraft();
        if (!o || o.ownerKey !== e.ownerKey) {
          this.setError(`This draft is no longer available.`, `retry`);
          return;
        }
        if (((this.capturedDraft = o), this.transcription.start && this.recordingUri)) {
          let e = this.transcription.start,
            t = this.recordingUri;
          this.liveTranscription = pt(() => e(t, { signal: r.signal })).then(
            (e) => ({ text: e }),
            (e) => (
              this.isCurrent(n) && this.state.phase === `recording` && this.discardRecording(gt(e)),
              { error: e }
            ),
          );
        }
        (this.dependencies.recorder.record({ forDuration: 300 }),
          this.setState({ phase: `recording`, error: null, errorAction: null }));
      } catch (e) {
        this.isCurrent(n) &&
          this.setError(nt(e) ? tt : `Could not start voice recording.`, `retry`);
      } finally {
        t &&
          this.sessionToken === t &&
          ((this.isCurrent(n) && this.state.phase === `error`) ||
            (!this.isCurrent(n) && !this.finishing)) &&
          (await this.releaseResources());
      }
    }
    stop() {
      return this.state.phase === `recording` ? this.finishRecording(!1, null) : Promise.resolve();
    }
    cancel() {
      switch (this.state.phase) {
        case `idle`:
          return;
        case `error`:
          ((this.retryRecording = null), this.deleteOwnedRecordings(), this.setState(_t));
          return;
        case `preparing`:
          (this.invalidateOperation(), this.setState(_t));
          return;
        case `recording`:
          this.discardRecording(null);
          return;
        case `transcribing`:
        case `post-processing`:
          (this.invalidateOperation(), this.setState(_t));
          return;
      }
    }
    skipPostProcessing() {
      this.state.phase === `post-processing` &&
        ((this.skipPostProcessingRequested = !0), this.postProcessingAbortController?.abort());
    }
    interruptRecording(e = `Voice recording was interrupted.`, t = null) {
      if (this.state.phase === `preparing`) (this.invalidateOperation(), this.setError(e, `retry`));
      else if (this.state.phase === `recording`)
        return (
          this.rememberRecordingUri(t),
          (this.recordingUri = t ?? this.recordingUri),
          this.discardRecording(e)
        );
    }
    appMovedToBackground() {
      return this.interruptRecording(
        this.state.phase === `preparing`
          ? `Voice input stopped when the app moved to the background.`
          : void 0,
      );
    }
    handleRecorderStatus(e) {
      if (
        this.state.phase === `recording` &&
        !(e.url && this.recordingUri && e.url !== this.recordingUri)
      ) {
        if (e.hasError)
          return this.interruptRecording(e.error ?? `Voice recording was interrupted.`, e.url);
        if (e.isFinished)
          return e.url ? this.finishRecording(!0, e.url) : this.interruptRecording();
      }
    }
    ownerChanged() {
      this.state.phase !== `idle` && this.cancel();
    }
    dispose() {
      switch (this.state.phase) {
        case `idle`:
          return;
        case `error`:
          this.cancel();
          return;
        case `recording`:
          this.discardRecording(null);
          return;
        default:
          (this.invalidateOperation(), this.setState(_t));
      }
    }
    async finishRecording(e, t) {
      if (this.finishing || (this.state.phase !== `recording` && this.state.phase !== `preparing`))
        return;
      this.finishing = !0;
      let n = this.operationToken;
      this.setState({ phase: `transcribing`, error: null, errorAction: null });
      try {
        if (
          (e || (await this.dependencies.recorder.stop()),
          await this.releaseAudioSession(),
          (this.recordingUri = t ?? this.dependencies.recorder.uri ?? this.recordingUri),
          this.rememberRecordingUri(this.recordingUri),
          !this.isCurrent(n))
        )
          return;
        let r = this.transcription,
          i = this.recordingUri;
        if (
          !r ||
          (!r.streaming && !i) ||
          !this.transcriptionAbortController ||
          !this.capturedDraft
        ) {
          this.setError(`Could not finish voice recording.`, `retry`);
          return;
        }
        let a = this.transcriptionAbortController.signal,
          o = this.capturedDraft,
          s;
        try {
          let e = this.liveTranscription ? await this.liveTranscription : null;
          if (e && `error` in e) throw e.error;
          s =
            e?.text ??
            (await pt(() =>
              r.streaming ? r.streaming.finish({ signal: a }) : r.transcribe(i, { signal: a }),
            ));
        } catch (e) {
          this.isCurrent(n) &&
            (this.dependencies.retryFailedRecording &&
              !this.liveTranscription &&
              !r.streaming &&
              i &&
              (this.retryRecording = { uri: i, ownerKey: o.ownerKey, transcription: r }),
            this.setError(gt(e), `retry`));
          return;
        }
        if (!this.isCurrent(n)) return;
        let c = new AbortController(),
          l =
            s.trim().length > 0
              ? this.dependencies.postProcess?.(s, { signal: c.signal, draft: o })
              : null;
        if (l) {
          (this.setState({ phase: `post-processing`, error: null, errorAction: null }),
            (this.postProcessingAbortController = c),
            (this.skipPostProcessingRequested = !1));
          let e = s;
          try {
            s = await Promise.race([
              l,
              new Promise((t) => c.signal.addEventListener(`abort`, () => t(e), { once: !0 })),
            ]);
          } catch (e) {
            this.skipPostProcessingRequested || this.dependencies.onPostProcessingError?.(e);
          }
          if (!this.isCurrent(n)) return;
        }
        let u = ct(o, this.dependencies.readDraft(), s, r.locale);
        if (u.kind === `stale`) {
          this.setError(
            `The draft changed while voice input was running. The transcript was not added.`,
            `retry`,
          );
          return;
        }
        if (u.kind === `empty`) {
          this.setError(`No speech was detected.`, `retry`);
          return;
        }
        (this.dependencies.commitDraft(u.text, u.selection), this.setState(_t));
      } catch {
        this.isCurrent(n) && this.setError(`Could not finish voice recording.`, `retry`);
      } finally {
        ((this.finishing = !1), await this.releaseResources());
      }
    }
    async discardRecording(e) {
      (this.invalidateOperation(),
        this.setState(
          e
            ? { phase: `error`, error: e, errorAction: `retry` }
            : { phase: `idle`, error: null, errorAction: null },
        ),
        await this.releaseResources());
    }
    async releaseResources() {
      (this.transcriptionAbortController?.abort(),
        this.postProcessingAbortController?.abort(),
        this.rememberRecordingUri(this.recordingUri));
      try {
        this.rememberRecordingUri(this.dependencies.recorder.uri);
      } catch {}
      if (this.recordingConfigured)
        try {
          await this.dependencies.recorder.stop();
        } catch {}
      (await this.liveTranscription,
        (this.liveTranscription = null),
        (this.recordingUri = null),
        this.deleteOwnedRecordings(),
        await this.releaseAudioSession(),
        ft(this.sessionToken),
        (this.sessionToken = null),
        (this.capturedDraft = null),
        (this.transcription = null),
        (this.transcriptionAbortController = null),
        (this.postProcessingAbortController = null),
        (this.skipPostProcessingRequested = !1));
    }
    deleteOwnedRecordings() {
      for (let e of this.ownedRecordingUris)
        if (e !== this.retryRecording?.uri)
          try {
            this.dependencies.deleteRecording(e);
          } catch {}
      (this.ownedRecordingUris.clear(),
        this.retryRecording && this.ownedRecordingUris.add(this.retryRecording.uri));
    }
    rememberRecordingUri(e) {
      e && this.ownedRecordingUris.add(e);
    }
    async releaseAudioSession() {
      if (this.recordingConfigured)
        try {
          (await this.dependencies.releaseRecording(), (this.recordingConfigured = !1));
        } catch {}
    }
    invalidateOperation() {
      ((this.operationToken += 1),
        this.sessionToken && (this.sessionToken.abandoned = !0),
        this.transcriptionAbortController?.abort(),
        this.postProcessingAbortController?.abort());
    }
    isCurrent(e) {
      return e === this.operationToken;
    }
    setError(e, t) {
      this.setState({ phase: `error`, error: e, errorAction: t });
    }
    setState(e) {
      ((this.state = e), this.dependencies.onStateChange(e));
    }
  };
y(h(ve));
var yt = p(h(ve));
function bt(e, t) {
  return e === `openrouter`
    ? `After you stop, ${t} sends the recording to OpenRouter. OpenRouter chooses who runs your model. T3 requests zero data retention; your OpenRouter account may allow safety retention.`
    : `After you stop, ${t} sends your recording and vocabulary hints, including project names, to ${ge[e]}.`;
}
var xt = {
  supportsLanguageDetection: !0,
  languages:
    `ar bg ca cs da de el en es fa fi fr hi hr hu id it ja ko mk ms nl pl pt ro ru sk sv th tr uk ur vi zh`.split(
      ` `,
    ),
};
function St(e, t) {
  return e.languages.length === 1
    ? e.languages[0]
    : t !== `auto` && e.languages.includes(t)
      ? t
      : e.supportsLanguageDetection
        ? `auto`
        : (e.languages.find((e) => e === `en`) ?? e.languages[0] ?? `auto`);
}
function Ct(e, t) {
  if (t.intent === `auto` && t.preferred.length === 0) {
    let n = e.find(({ id: e }) => e === t.selectedModelId);
    return n && { model: n, language: null };
  }
  for (let n of t.intent === `auto` ? t.preferred : [t.intent]) {
    let r = e.filter((e) => {
        let r = St(e, t.intent);
        return r === n || (r === `auto` && e.languages.includes(n));
      }),
      i =
        r.find(({ id: e }) => e === t.selectedModelId) ?? r.find(({ recommended: e }) => e) ?? r[0];
    if (i) return { model: i, language: n };
  }
}
var wt = (e) => e.trim().normalize(`NFC`).toLocaleLowerCase();
function Tt(e) {
  let t = new Set(
      [...e.project, ...e.personal].flatMap(({ term: e, aliases: t }) => [e, ...t].map(wt)),
    ),
    n = (e.hints ?? []).flatMap((e) => {
      let n = e.replace(/\s+/g, ` `).trim();
      return n.length > 0 && n.length <= 50 && !t.has(wt(n)) ? [{ term: n, aliases: [] }] : [];
    }),
    r = new Set();
  return [...n, ...e.project, ...e.personal]
    .flatMap(({ term: e, aliases: t }) =>
      r.has(wt(e))
        ? []
        : (r.add(wt(e)),
          [{ term: e, aliases: t.filter((e) => !r.has(wt(e)) && (r.add(wt(e)), !0)) }]),
    )
    .slice(0, 100);
}
function Et(e, t) {
  let n = new TextEncoder().encode(yt(t));
  if (n.byteLength > 128e3) throw Error(`Speech options are too large.`);
  let r = new Uint8Array(4 + n.byteLength + e.byteLength);
  return (
    new DataView(r.buffer).setUint32(0, n.byteLength, !0),
    r.set(n, 4),
    r.set(e, 4 + n.byteLength),
    r
  );
}
var Dt = 18e5,
  Ot = v(V),
  Z = M(`clientRuntime.voiceInput.environmentRequest`)(function* (e) {
    return yield* H({
      group: e.group,
      prepared: e.prepared,
      signer: yield* D(ue),
      remoteAuthorization: yield* D(S),
      method: e.method,
      url: e.path,
      timeoutMs: e.timeoutMs ?? 3e4,
      requestInit: { redirect: `error` },
      request: (t) => m(() => (e.canSend?.() === !1 ? le : e.run(t))),
    });
  }),
  kt = (e) =>
    Z({
      group: `voice`,
      prepared: e,
      method: `GET`,
      path: (e) => e.status(),
      run: ({ client: e, headers: t }) => e.status({ headers: t }),
    }),
  At = (e) =>
    Z({
      group: `voice`,
      prepared: e,
      method: `GET`,
      path: (e) => e.cloudKeys(),
      run: ({ client: e, headers: t }) => e.cloudKeys({ headers: t }),
    }),
  jt = (e) =>
    Z({
      group: `voice`,
      prepared: e,
      method: `GET`,
      path: (e) => e.cloudModels(),
      run: ({ client: e, headers: t }) => e.cloudModels({ headers: t }),
    }),
  Mt = (e, t) =>
    At(e).pipe(
      _((e) =>
        e[t]
          ? fe
          : E(
              new X({
                code: `unavailable`,
                message: new V({ provider: t, reason: `missing-key` }).message,
              }),
            ),
      ),
    ),
  Nt = (e, t, n) =>
    Z({
      group: `voice`,
      prepared: e,
      method: `POST`,
      path: (e) => e.setCloudKey({ params: { provider: t } }),
      run: ({ client: e, headers: r }) =>
        e.setCloudKey({
          headers: r,
          params: { provider: t },
          payload: { key: typeof n == `string` ? l(n) : n },
        }),
    }),
  Pt = (e, t, n, r, i, a) => {
    let o = a === void 0 ? {} : { model: a };
    return Z({
      group: `voice`,
      prepared: e,
      method: `POST`,
      canSend: i,
      timeoutMs: 13e4,
      path: (e) => e.transcribeCloud({ params: { provider: t }, query: o }),
      run: ({ client: e, headers: i }) =>
        e.transcribeCloud({ headers: i, params: { provider: t }, query: o, payload: Et(n, r) }),
    }).pipe(
      B((e) =>
        e._tag === `RemoteEnvironmentAuthFetchError` && Ot(e.cause)
          ? new X({ code: `transcription-failed`, message: e.cause.message })
          : e,
      ),
    );
  },
  Ft = (e) => {
    let t = e.httpBaseUrl;
    return Z({
      group: `auth`,
      prepared: e,
      method: `POST`,
      path: (e) => ((t = e.webSocketTicketFor({ params: { use: `media` } })), t),
      run: ({ client: e, headers: t }) =>
        e.webSocketTicketFor({ headers: t, params: { use: `media` } }),
    }).pipe(
      he(({ ticket: e }) => {
        let n = new URL(xe, t);
        return (
          (n.protocol = n.protocol === `https:` ? `wss:` : `ws:`),
          n.searchParams.set(`wsTicket`, te(e)),
          n.toString()
        );
      }),
    );
  },
  It = (e, t = !1) => {
    let n = t ? { benchmarks: `1` } : {};
    return Z({
      group: `voice`,
      prepared: e,
      method: `GET`,
      path: (e) => e.models({ query: n }),
      run: ({ client: e, headers: t }) => e.models({ headers: t, query: n }),
    });
  },
  Lt = (e, t) =>
    Z({
      group: `voice`,
      prepared: e,
      method: `POST`,
      path: (e) => e.downloadModel(),
      timeoutMs: Dt,
      run: ({ client: e, headers: n }) => e.downloadModel({ headers: n, payload: { modelId: t } }),
    }),
  Rt = (e, t) =>
    Z({
      group: `voice`,
      prepared: e,
      method: `POST`,
      path: (e) => e.selectModel(),
      run: ({ client: e, headers: n }) => e.selectModel({ headers: n, payload: { modelId: t } }),
    }),
  zt = (e, t) =>
    Z({
      group: `voice`,
      prepared: e,
      method: `POST`,
      path: (e) => e.cancelModelDownload(),
      run: ({ client: e, headers: n }) =>
        e.cancelModelDownload({ headers: n, payload: { modelId: t } }),
    }),
  Bt = (e, t, n, r) =>
    Z({
      group: `voice`,
      prepared: e,
      method: `POST`,
      path: (e) => e.transcribe(),
      canSend: r,
      timeoutMs: Dt,
      run: ({ client: e, headers: r }) => e.transcribe({ headers: r, payload: Et(t, n) }),
    }),
  Vt = (e, t, n, r, i) =>
    Z({
      group: `voice`,
      prepared: e,
      method: `POST`,
      path: (e) => e.postProcess(),
      canSend: i,
      timeoutMs: Dt,
      run: ({ client: e, headers: i }) =>
        e.postProcess({ headers: i, payload: { transcript: t, draft: n, options: r } }),
    }),
  Ht = (e, t) =>
    Z({
      group: `voice`,
      prepared: e,
      method: `POST`,
      path: (e) => e.updateAcceleration(),
      run: ({ client: e, headers: n }) =>
        e.updateAcceleration({ headers: n, payload: { acceleration: t } }),
    }),
  Ut = (e, t) =>
    Z({
      group: `voice`,
      prepared: e,
      method: `POST`,
      path: (e) => e.updateModelUnloadTimeout(),
      run: ({ client: e, headers: n }) =>
        e.updateModelUnloadTimeout({ headers: n, payload: { timeout: t } }),
    }),
  Wt = (e, t) =>
    Z({
      group: `voice`,
      prepared: e,
      method: `POST`,
      path: (e) => e.linkModels(),
      timeoutMs: Dt,
      run: ({ client: e, headers: n }) => e.linkModels({ headers: n, payload: { path: t } }),
    }),
  Gt = (e, t) =>
    Z({
      group: `voice`,
      prepared: e,
      method: `POST`,
      path: (e) => e.removeModel(),
      run: ({ client: e, headers: n }) => e.removeModel({ headers: n, payload: { modelId: t } }),
    }),
  Kt = y(h(R));
function qt(e) {
  e.signal.throwIfAborted();
  let t = (e.createSocket ?? ((e) => new WebSocket(e)))(e.url),
    n,
    r,
    i = new Promise((e, t) => {
      ((n = e), (r = t));
    });
  i.catch(() => void 0);
  let a = [],
    o = 0,
    s = [],
    c = 0,
    l = !1,
    u = !1,
    d = !1,
    f = !1,
    p = -1,
    m,
    h = () => {
      (clearTimeout(m), e.signal.removeEventListener(`abort`, v), (a = []), (o = 0));
    },
    g = (n, i = !0) => {
      d || ((d = !0), h(), r(n), t.close(), i && e.onError(n));
    },
    _ = () => {
      (clearTimeout(m),
        (m = setTimeout(() => g(Error(`Live transcription stopped responding.`)), 12e4)));
    },
    v = () => g(Error(`Voice transcription was cancelled.`), !1),
    y = () => {
      if (!(!f || d || u)) {
        if (!e.canSend()) return g(Error(`Voice consent was revoked.`));
        for (; s.length < 2 && a.length;) {
          let e = a.shift();
          (s.push(e.byteLength), (c += e.byteLength), (o -= e.byteLength), t.send(e), _());
        }
        l && !a.length && !s.length && ((u = !0), t.send(JSON.stringify({ type: `finish` })), _());
      }
    };
  return (
    t.addEventListener(`open`, () => {
      if (!e.canSend()) return g(Error(`Voice consent was revoked.`));
      d || t.send(JSON.stringify({ type: `start`, options: e.options }));
    }),
    t.addEventListener(`message`, (r) => {
      if (!d) {
        if (!e.canSend()) return g(Error(`Voice consent was revoked.`));
        try {
          let i = Kt(r.data);
          switch (i.type) {
            case `ready`:
              if (f) throw Error(`Unexpected speech stream response.`);
              ((f = !0), clearTimeout(m), y());
              break;
            case `update`:
              if (!s.length || i.revision < p) throw Error(`Unexpected speech stream response.`);
              ((p = i.revision),
                (c -= s.shift()),
                clearTimeout(m),
                i.text && e.onText(i.text),
                y(),
                s.length && _());
              break;
            case `finished`:
              if (!u) throw Error(`Unexpected speech stream response.`);
              ((d = !0), h(), n(i.text), t.close());
              break;
            case `error`:
              g(Error(i.message));
          }
        } catch (e) {
          g(e instanceof Error ? e : Error(`Invalid speech stream response.`));
        }
      }
    }),
    t.addEventListener(`close`, () =>
      g(Error(`The voice connection closed. Please record again.`)),
    ),
    t.addEventListener(`error`, () => g(Error(`Could not connect to live transcription.`))),
    e.signal.addEventListener(`abort`, v, { once: !0 }),
    _(),
    e.signal.aborted && v(),
    {
      feed: (e) => {
        if (d || l) return;
        let t = new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
        if (o + c + t.byteLength > 192e5) {
          g(Error(`Voice recordings are limited to five minutes.`));
          return;
        }
        let n = 0;
        for (; n < t.length;) {
          let e = a.at(-1),
            r = e ? L - e.byteLength : 0;
          if (e && r > 0) {
            let i = Math.min(r, t.length - n),
              s = new Uint8Array(e.byteLength + i);
            (s.set(e),
              s.set(t.subarray(n, n + i), e.byteLength),
              (a[a.length - 1] = s),
              (o += i),
              (n += i));
            continue;
          }
          let i = t.slice(n, n + L);
          (a.push(i), (o += i.byteLength), (n += i.byteLength));
        }
        try {
          y();
        } catch {
          g(Error(`Could not send microphone audio.`));
        }
      },
      finish: () => {
        l = !0;
        try {
          y();
        } catch {
          g(Error(`Could not finish live transcription.`));
        }
        return i;
      },
      cancel: v,
    }
  );
}
var Q = e(r(), 1),
  Jt = 24,
  Yt = Array.from({ length: Jt }, (e, t) => String(t)),
  Xt = 0.2,
  Zt = (0, J.memo)(function (e) {
    let t = (0, Y.c)(10),
      n = Le(`(prefers-reduced-motion: reduce)`),
      r;
    t[0] === Symbol.for(`react.memo_cache_sentinel`) ? ((r = []), (t[0] = r)) : (r = t[0]);
    let i = (0, J.useRef)(r),
      a;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = Array(Jt).fill(0)), (t[1] = a))
      : (a = t[1]);
    let o = (0, J.useRef)(a),
      s,
      c;
    (t[2] !== n || t[3] !== e.level
      ? ((s = () => {
          let t = o.current;
          (t.copyWithin(0, 1),
            (t[t.length - 1] = e.level),
            i.current.forEach((e, r) => {
              if (!e) return;
              let i = t[r] ?? 0;
              ((e.style.opacity = String(0.3 + i * 0.55)),
                (e.style.transform = `scaleY(${n ? 0.4 : Math.max(Xt, i)})`));
            }));
        }),
        (c = [n, e.level]),
        (t[2] = n),
        (t[3] = e.level),
        (t[4] = s),
        (t[5] = c))
      : ((s = t[4]), (c = t[5])),
      (0, J.useEffect)(s, c));
    let l;
    t[6] === n
      ? (l = t[7])
      : ((l = Yt.map((e, t) =>
          (0, Q.jsx)(
            `span`,
            {
              ref: (e) => {
                i.current[t] = e;
              },
              className: `h-full w-0.5 shrink-0 origin-center rounded-full bg-foreground opacity-35 transition-[transform,opacity] duration-100 ease-out motion-reduce:transition-none`,
              style: { transform: `scaleY(${n ? 0.4 : Xt})` },
            },
            e,
          ),
        )),
        (t[6] = n),
        (t[7] = l));
    let u;
    return (
      t[8] === l
        ? (u = t[9])
        : ((u = (0, Q.jsx)(`div`, {
            "aria-hidden": !0,
            className: `flex h-4 min-w-0 flex-1 items-center justify-end gap-0.5 overflow-hidden`,
            children: l,
          })),
          (t[8] = l),
          (t[9] = u)),
      u
    );
  });
function Qt(e) {
  let t = (0, Y.c)(6),
    { children: n, tone: r, size: i } = e,
    a = r === void 0 ? `default` : r,
    o =
      (i === void 0 ? `default` : i) === `compact`
        ? `h-7 rounded-md max-sm:order-first max-sm:basis-full sm:h-6`
        : `h-9 max-w-fit grow-[1.5] basis-0 rounded-full p-0.5 sm:h-8`,
    s =
      a === `error`
        ? `bg-destructive/6 text-destructive ring-destructive/24`
        : `bg-muted/48 ring-border`,
    c;
  t[0] !== o || t[1] !== s
    ? ((c = U(`flex min-w-0 items-center gap-1.5 ring-1 ring-inset`, o, s)),
      (t[0] = o),
      (t[1] = s),
      (t[2] = c))
    : (c = t[2]);
  let l;
  return (
    t[3] !== n || t[4] !== c
      ? ((l = (0, Q.jsx)(`div`, { "data-slot": `voice-input-pill`, className: c, children: n })),
        (t[3] = n),
        (t[4] = c),
        (t[5] = l))
      : (l = t[5]),
    l
  );
}
var $t = {
    [tt]: `Mic blocked`,
    "Microphone access is required for voice input.": `Mic blocked`,
    "This draft is no longer available.": `Draft unavailable`,
    "Another voice recording is already active.": `Already recording`,
    "Voice transcription is not available.": `Voice input unavailable`,
    "Voice transcription is still finishing. Try again shortly.": `Still transcribing`,
    "Voice transcription is not available for this language.": `Language unsupported`,
    "Could not prepare voice transcription.": `Couldn’t start`,
    "Could not start voice recording.": `Couldn’t start`,
    "Voice recording was interrupted.": `Recording interrupted`,
    "Could not finish voice recording.": `Couldn’t finish`,
    "Could not transcribe this recording.": `Transcription failed`,
    "Voice transcription on this environment failed.": `Transcription failed`,
    "The draft changed while voice input was running. The transcript was not added.": `Draft changed`,
    "No speech was detected.": `No speech heard`,
    "Microphone processing failed.": `Mic failed`,
    "The microphone disconnected.": `Mic disconnected`,
  },
  en = new Set([
    `Could not transcribe this recording.`,
    `Voice transcription on this environment failed.`,
  ]);
function tn(e) {
  let t = (0, Y.c)(36),
    n = ke(),
    r = e.error ?? `Voice input failed`,
    i = e.errorAction === `settings`,
    o = e.size === `compact`,
    s;
  t[0] !== i || t[1] !== e.error
    ? ((s = i
        ? { label: `Open voice settings`, text: `Settings` }
        : e.error && en.has(e.error)
          ? { label: `Retry transcription`, text: `Retry` }
          : { label: `Record again`, text: `Record again` }),
      (t[0] = i),
      (t[1] = e.error),
      (t[2] = s))
    : (s = t[2]);
  let l = s,
    d = o ? `icon-xs` : `icon-sm-pill`,
    f;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Q.jsx)(c, {})), (t[3] = f))
    : (f = t[3]);
  let p;
  t[4] !== e.onDismiss || t[5] !== d
    ? ((p = (0, Q.jsx)(u, {
        render: (0, Q.jsx)(w, {
          type: `button`,
          size: d,
          variant: `ghost`,
          "aria-label": `Dismiss voice input error`,
          onPointerDown: rn,
          onClick: e.onDismiss,
          className: `shrink-0`,
          children: f,
        }),
      })),
      (t[4] = e.onDismiss),
      (t[5] = d),
      (t[6] = p))
    : (p = t[6]);
  let m = e.cancelShortcutLabel ? ` (${e.cancelShortcutLabel})` : ``,
    h;
  t[7] === m
    ? (h = t[8])
    : ((h = (0, Q.jsxs)(j, { side: `top`, children: [`Dismiss`, m] })), (t[7] = m), (t[8] = h));
  let g;
  t[9] !== p || t[10] !== h
    ? ((g = (0, Q.jsxs)(P, { children: [p, h] })), (t[9] = p), (t[10] = h), (t[11] = g))
    : (g = t[11]);
  let _;
  t[12] === r
    ? (_ = t[13])
    : ((_ = (0, Q.jsx)(`span`, {
        tabIndex: 0,
        role: `status`,
        "aria-label": r,
        className: `flex min-w-0 items-center gap-1.5 rounded-sm text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset`,
      })),
      (t[12] = r),
      (t[13] = _));
  let v;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, Q.jsx)(a, { "aria-hidden": !0, className: `size-3.5 shrink-0` })), (t[14] = v))
    : (v = t[14]);
  let y = (e.error && $t[e.error]) || `Voice input failed`,
    b;
  t[15] === y
    ? (b = t[16])
    : ((b = (0, Q.jsx)(`span`, { className: `truncate`, children: y })), (t[15] = y), (t[16] = b));
  let x;
  t[17] !== b || t[18] !== _
    ? ((x = (0, Q.jsxs)(u, { render: _, children: [v, b] })), (t[17] = b), (t[18] = _), (t[19] = x))
    : (x = t[19]);
  let S;
  t[20] === r
    ? (S = t[21])
    : ((S = (0, Q.jsx)(j, { side: `top`, children: r })), (t[20] = r), (t[21] = S));
  let C;
  t[22] !== x || t[23] !== S
    ? ((C = (0, Q.jsxs)(P, { children: [x, S] })), (t[22] = x), (t[23] = S), (t[24] = C))
    : (C = t[24]);
  let T;
  t[25] !== l || t[26] !== o || t[27] !== n || t[28] !== i || t[29] !== e
    ? ((T = e.errorAction
        ? (0, Q.jsx)(w, {
            type: `button`,
            size: o ? `xs` : `sm-pill`,
            variant: `outline`,
            "aria-label": l.label,
            disabled: e.disabled,
            onPointerDown: nn,
            onClick: () => {
              i ? (e.onDismiss(), n({ to: `/settings/voice` })) : e.onRetry();
            },
            className: `ms-auto shrink-0`,
            children: l.text,
          })
        : (0, Q.jsx)(`span`, { "aria-hidden": !0, className: `w-1.5 shrink-0` })),
      (t[25] = l),
      (t[26] = o),
      (t[27] = n),
      (t[28] = i),
      (t[29] = e),
      (t[30] = T))
    : (T = t[30]);
  let E;
  return (
    t[31] !== e.size || t[32] !== C || t[33] !== T || t[34] !== g
      ? ((E = (0, Q.jsxs)(Qt, { tone: `error`, size: e.size, children: [g, C, T] })),
        (t[31] = e.size),
        (t[32] = C),
        (t[33] = T),
        (t[34] = g),
        (t[35] = E))
      : (E = t[35]),
    E
  );
}
function nn(e) {
  return e.preventDefault();
}
function rn(e) {
  return e.preventDefault();
}
var an = (e) => e.preventDefault();
function on(e, t) {
  switch (e.phase) {
    case `idle`:
      return { status: null, active: !1 };
    case `error`:
      return { status: e.error ?? `Voice input failed`, active: !1 };
    case `preparing`:
      return {
        status: t
          ? `Downloading model ${Math.round((t.downloaded / Math.max(1, t.total)) * 100)}%`
          : `Starting…`,
        active: !0,
      };
    case `recording`:
      return { status: `Recording`, active: !0 };
    case `transcribing`:
      return { status: `Transcribing…`, active: !0 };
    case `post-processing`:
      return { status: `Cleaning up…`, active: !0 };
  }
}
function sn(e) {
  return `${Math.floor(e / 60)}:${String(e % 60).padStart(2, `0`)}`;
}
function cn(e) {
  let t = (0, Y.c)(15),
    [n, r] = (0, J.useState)(0),
    i,
    a;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = () => {
        let e = Date.now(),
          t = window.setInterval(() => r(Math.floor((Date.now() - e) / 1e3)), 250);
        return () => window.clearInterval(t);
      }),
      (a = []),
      (t[0] = i),
      (t[1] = a))
    : ((i = t[0]), (a = t[1])),
    (0, J.useEffect)(i, a));
  let o;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Q.jsx)(`span`, {
        "aria-hidden": !0,
        className: `size-2 shrink-0 rounded-full bg-destructive`,
      })),
      (t[2] = o))
    : (o = t[2]);
  let s;
  t[3] === n ? (s = t[4]) : ((s = sn(n)), (t[3] = n), (t[4] = s));
  let c;
  t[5] === e.recordingLimitSeconds
    ? (c = t[6])
    : ((c = e.recordingLimitSeconds === void 0 ? `` : ` / ${sn(e.recordingLimitSeconds)}`),
      (t[5] = e.recordingLimitSeconds),
      (t[6] = c));
  let l;
  t[7] !== s || t[8] !== c
    ? ((l = (0, Q.jsxs)(`span`, {
        className: `shrink-0 text-xs text-muted-foreground tabular-nums`,
        children: [s, c],
      })),
      (t[7] = s),
      (t[8] = c),
      (t[9] = l))
    : (l = t[9]);
  let u;
  t[10] === e.level
    ? (u = t[11])
    : ((u = (0, Q.jsx)(`div`, {
        className: `me-1.5 flex w-16 min-w-0 shrink grow`,
        children: (0, Q.jsx)(Zt, { level: e.level }),
      })),
      (t[10] = e.level),
      (t[11] = u));
  let d;
  return (
    t[12] !== l || t[13] !== u
      ? ((d = (0, Q.jsxs)(Q.Fragment, { children: [o, l, u] })),
        (t[12] = l),
        (t[13] = u),
        (t[14] = d))
      : (d = t[14]),
    d
  );
}
function ln(e) {
  let t = (0, Y.c)(8),
    n;
  t[0] === e.children
    ? (n = t[1])
    : ((n = (0, Q.jsx)(u, { render: e.children })), (t[0] = e.children), (t[1] = n));
  let r = e.shortcut ? ` (${e.shortcut})` : ``,
    i;
  t[2] !== e.label || t[3] !== r
    ? ((i = (0, Q.jsxs)(j, { side: `top`, children: [e.label, r] })),
      (t[2] = e.label),
      (t[3] = r),
      (t[4] = i))
    : (i = t[4]);
  let a;
  return (
    t[5] !== n || t[6] !== i
      ? ((a = (0, Q.jsxs)(P, { children: [n, i] })), (t[5] = n), (t[6] = i), (t[7] = a))
      : (a = t[7]),
    a
  );
}
function un(e) {
  let t = (0, Y.c)(10);
  if (e.state.phase !== `idle`) return null;
  let n = e.size === `compact` ? `icon-xs` : `icon-sm`,
    r;
  t[0] === e
    ? (r = t[1])
    : ((r = () => {
        e.disabled || e.onStart();
      }),
      (t[0] = e),
      (t[1] = r));
  let i;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, Q.jsx)(o, {})), (t[2] = i))
    : (i = t[2]);
  let a;
  t[3] !== e.disabled || t[4] !== n || t[5] !== r
    ? ((a = (0, Q.jsx)(w, {
        type: `button`,
        size: n,
        variant: `ghost`,
        "aria-label": `Start voice input`,
        disabled: e.disabled,
        onPointerDown: an,
        onClick: r,
        className: `shrink-0`,
        children: i,
      })),
      (t[3] = e.disabled),
      (t[4] = n),
      (t[5] = r),
      (t[6] = a))
    : (a = t[6]);
  let s;
  return (
    t[7] !== e.shortcutLabel || t[8] !== a
      ? ((s = (0, Q.jsx)(ln, {
          label: `Start voice input`,
          shortcut: e.shortcutLabel,
          children: a,
        })),
        (t[7] = e.shortcutLabel),
        (t[8] = a),
        (t[9] = s))
      : (s = t[9]),
    s
  );
}
function dn(e) {
  let t = (0, Y.c)(42),
    { phase: n } = e.state,
    r = e.size === `compact`;
  if (n === `error`) {
    let n = e.disabled ?? !1,
      r = e.cancelShortcutLabel ?? null,
      i;
    return (
      t[0] !== e.onCancel ||
      t[1] !== e.onStart ||
      t[2] !== e.size ||
      t[3] !== e.state.error ||
      t[4] !== e.state.errorAction ||
      t[5] !== n ||
      t[6] !== r
        ? ((i = (0, Q.jsx)(tn, {
            size: e.size,
            error: e.state.error,
            errorAction: e.state.errorAction,
            disabled: n,
            cancelShortcutLabel: r,
            onRetry: e.onStart,
            onDismiss: e.onCancel,
          })),
          (t[0] = e.onCancel),
          (t[1] = e.onStart),
          (t[2] = e.size),
          (t[3] = e.state.error),
          (t[4] = e.state.errorAction),
          (t[5] = n),
          (t[6] = r),
          (t[7] = i))
        : (i = t[7]),
      i
    );
  }
  let a;
  t[8] !== e.progress || t[9] !== e.state
    ? ((a = on(e.state, e.progress)), (t[8] = e.progress), (t[9] = e.state), (t[10] = a))
    : (a = t[10]);
  let o = a;
  if (!o.active) return null;
  let s = n === `recording`,
    l = s || n === `post-processing`,
    u = e.size,
    d = r ? `icon-xs` : `icon-sm-pill`,
    p;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, Q.jsx)(c, {})), (t[11] = p))
    : (p = t[11]);
  let m;
  t[12] !== e.onCancel || t[13] !== d
    ? ((m = (0, Q.jsx)(w, {
        type: `button`,
        size: d,
        variant: `ghost`,
        "aria-label": `Cancel voice input`,
        onPointerDown: an,
        onClick: e.onCancel,
        className: `shrink-0`,
        children: p,
      })),
      (t[12] = e.onCancel),
      (t[13] = d),
      (t[14] = m))
    : (m = t[14]);
  let h;
  t[15] !== e.cancelShortcutLabel || t[16] !== m
    ? ((h = (0, Q.jsx)(ln, {
        label: `Cancel voice input`,
        shortcut: e.cancelShortcutLabel,
        children: m,
      })),
      (t[15] = e.cancelShortcutLabel),
      (t[16] = m),
      (t[17] = h))
    : (h = t[17]);
  let g = !l && `pe-2.5`,
    _;
  t[18] === g
    ? (_ = t[19])
    : ((_ = U(`flex min-w-0 flex-1 items-center gap-2 overflow-hidden`, g)),
      (t[18] = g),
      (t[19] = _));
  let v = s ? `off` : `polite`,
    y = o.status ?? void 0,
    b;
  t[20] !== o.status || t[21] !== e.level || t[22] !== e.recordingLimitSeconds || t[23] !== s
    ? ((b = s
        ? (0, Q.jsx)(cn, { level: e.level, recordingLimitSeconds: e.recordingLimitSeconds })
        : (0, Q.jsxs)(Q.Fragment, {
            children: [
              (0, Q.jsx)(f, {
                "aria-hidden": !0,
                size: `sm`,
                tone: `muted`,
                className: `shrink-0`,
              }),
              (0, Q.jsx)(`span`, {
                className: `min-w-0 truncate text-sm text-muted-foreground`,
                children: o.status,
              }),
            ],
          })),
      (t[20] = o.status),
      (t[21] = e.level),
      (t[22] = e.recordingLimitSeconds),
      (t[23] = s),
      (t[24] = b))
    : (b = t[24]);
  let x;
  t[25] !== b || t[26] !== _ || t[27] !== v || t[28] !== y
    ? ((x = (0, Q.jsx)(`div`, {
        className: _,
        role: `status`,
        "aria-live": v,
        "aria-label": y,
        children: b,
      })),
      (t[25] = b),
      (t[26] = _),
      (t[27] = v),
      (t[28] = y),
      (t[29] = x))
    : (x = t[29]);
  let S;
  t[30] !== r ||
  t[31] !== n ||
  t[32] !== e.finishShortcutLabel ||
  t[33] !== e.onSkipPostProcessing ||
  t[34] !== e.onStop ||
  t[35] !== s
    ? ((S =
        n === `post-processing`
          ? (0, Q.jsx)(w, {
              type: `button`,
              size: r ? `xs` : `sm-pill`,
              variant: `ghost`,
              onPointerDown: an,
              onClick: e.onSkipPostProcessing,
              className: `shrink-0`,
              children: `Skip`,
            })
          : s
            ? (0, Q.jsx)(ln, {
                label: `Finish voice input`,
                shortcut: e.finishShortcutLabel,
                children: (0, Q.jsx)(w, {
                  type: `button`,
                  size: r ? `icon-xs` : `icon-sm-pill`,
                  "aria-label": `Finish voice input`,
                  onPointerDown: an,
                  onClick: e.onStop,
                  className: `shrink-0`,
                  children: (0, Q.jsx)(i, {}),
                }),
              })
            : null),
      (t[30] = r),
      (t[31] = n),
      (t[32] = e.finishShortcutLabel),
      (t[33] = e.onSkipPostProcessing),
      (t[34] = e.onStop),
      (t[35] = s),
      (t[36] = S))
    : (S = t[36]);
  let C;
  return (
    t[37] !== e.size || t[38] !== x || t[39] !== S || t[40] !== h
      ? ((C = (0, Q.jsxs)(Qt, { size: u, children: [h, x, S] })),
        (t[37] = e.size),
        (t[38] = x),
        (t[39] = S),
        (t[40] = h),
        (t[41] = C))
      : (C = t[41]),
    C
  );
}
var fn = { kind: `default` },
  pn = new Set([``, `default`, `communications`]);
function mn(e) {
  return pn.has(e);
}
function hn(e) {
  return e.kind === "default" ? `default` : `device:${e.deviceId}`;
}
function gn(e) {
  if (e.voiceMicrophones.length === 0)
    return e.voiceMicrophone
      ? [{ kind: `device`, deviceId: e.voiceMicrophone, label: `` }, fn]
      : [fn];
  let t = new Set(),
    n = e.voiceMicrophones.filter((e) => {
      let n = hn(e);
      return !t.has(n) && (t.add(n), !0);
    });
  return t.has(`default`) ? n : [...n, fn];
}
function _n(e, t) {
  let n = null,
    r = e.findIndex((e) => e.kind === "default") + 1;
  for (let i of t) {
    if (!i.label || pn.has(i.deviceId)) continue;
    let t = n ?? e,
      a = t.findIndex((e) => e.kind === `device` && e.deviceId === i.deviceId),
      o = t[a];
    if (o?.kind === `device` && o.label === i.label) continue;
    n ??= [...e];
    let s = { kind: `device`, deviceId: i.deviceId, label: i.label };
    a === -1 ? (n.splice(r, 0, s), (r += 1)) : (n[a] = s);
  }
  return n ?? e;
}
function vn(e, t) {
  return t.every((e) => !e.deviceId)
    ? (e[0] ?? fn)
    : (e.find((e) => e.kind === "default" || t.some((t) => t.deviceId === e.deviceId)) ?? fn);
}
function yn(e, t) {
  let n = vn(e, t);
  return n.kind === `device` ? n.deviceId : ``;
}
function bn(e, t, n) {
  let r = e.findIndex((e) => hn(e) === t),
    i = Math.max(0, Math.min(e.length - 1, r + n));
  if (r === -1 || r === i) return e;
  let a = [...e],
    [o] = a.splice(r, 1);
  return o ? (a.splice(i, 0, o), a) : e;
}
function xn(e, t) {
  let n = hn(t);
  return [e.find((e) => hn(e) === n) ?? t, ...e.filter((e) => hn(e) !== n)];
}
function Sn(e, t) {
  return t === "default" ? e : e.filter((e) => hn(e) !== t);
}
async function Cn() {
  return (await navigator.mediaDevices.enumerateDevices())
    .filter((e) => e.kind === `audioinput`)
    .map(({ deviceId: e, label: t }) => ({ deviceId: e, label: t }));
}
async function wn() {
  return (await Cn()).map(({ deviceId: e, label: t }, n) => ({
    deviceId: e,
    label: t || `Microphone ${n + 1}`,
  }));
}
function Tn(e) {
  let t = gn(Fe());
  if (!Ae()) return t;
  let n = e(t);
  return (n !== t && je({ voiceMicrophones: [...n] }), n);
}
async function En() {
  let e = await Cn().catch(() => []);
  return yn(
    Tn((t) => _n(t, e)),
    e,
  );
}
var Dn = new Intl.DisplayNames([`en`], { type: `language` }),
  On = (e) => Dn.of(e) ?? e;
function kn(e) {
  let t = (0, Y.c)(27),
    { model: n } = e,
    r = Pe(Nn),
    i;
  t[0] === n?.languages
    ? (i = t[1])
    : ((i = n?.languages ?? []), (t[0] = n?.languages), (t[1] = i));
  let a = i,
    o;
  t[2] !== a || t[3] !== n || t[4] !== r
    ? ((o = n
        ? St({ languages: a, supportsLanguageDetection: n.supportsLanguageDetection ?? !1 }, r)
        : r),
      (t[2] = a),
      (t[3] = n),
      (t[4] = r),
      (t[5] = o))
    : (o = t[5]);
  let s = o,
    c;
  t[6] === s ? (c = t[7]) : ((c = s === `auto` ? `Auto-detect` : On(s)), (t[6] = s), (t[7] = c));
  let l = c,
    u;
  t[8] !== r || t[9] !== s
    ? ((u = r !== `auto` && r !== s ? `${On(r)} unavailable` : null),
      (t[8] = r),
      (t[9] = s),
      (t[10] = u))
    : (u = t[10]);
  let d = u,
    f = d ? `${l} (${d})` : r === `auto` && s !== `auto` ? `Auto (${l})` : l,
    p = !n,
    m;
  t[11] === f
    ? (m = t[12])
    : ((m = (0, Q.jsx)(Te, {
        size: `sm`,
        "aria-label": `Transcription language`,
        className: `max-w-64`,
        children: (0, Q.jsx)(G, { children: f }),
      })),
      (t[11] = f),
      (t[12] = m));
  let h;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, Q.jsx)(W, { value: `auto`, children: `Auto` })), (t[13] = h))
    : (h = t[13]);
  let g;
  t[14] !== r || t[15] !== d
    ? ((g = d ? (0, Q.jsx)(W, { value: r, disabled: !0, children: d }) : null),
      (t[14] = r),
      (t[15] = d),
      (t[16] = g))
    : (g = t[16]);
  let _;
  t[17] === a ? (_ = t[18]) : ((_ = a.toSorted(jn).map(An)), (t[17] = a), (t[18] = _));
  let v;
  t[19] !== g || t[20] !== _
    ? ((v = (0, Q.jsxs)(we, { align: `end`, alignItemWithTrigger: !1, children: [h, g, _] })),
      (t[19] = g),
      (t[20] = _),
      (t[21] = v))
    : (v = t[21]);
  let y;
  return (
    t[22] !== r || t[23] !== v || t[24] !== p || t[25] !== m
      ? ((y = (0, Q.jsxs)(K, { value: r, disabled: p, onValueChange: Mn, children: [m, v] })),
        (t[22] = r),
        (t[23] = v),
        (t[24] = p),
        (t[25] = m),
        (t[26] = y))
      : (y = t[26]),
    y
  );
}
function An(e) {
  return (0, Q.jsx)(W, { value: e, children: On(e) }, e);
}
function jn(e, t) {
  return On(e).localeCompare(On(t));
}
function Mn(e) {
  e && je({ speechLanguage: e });
}
function Nn(e) {
  return e.speechLanguage;
}
function Pn(e) {
  let t = (0, Y.c)(58),
    n = ke(),
    r = Me(e.environmentId),
    i = Oe(e.environmentId, se),
    c = Pe(gn),
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`) ? ((l = []), (t[0] = l)) : (l = t[0]);
  let [u, d] = (0, J.useState)(l),
    f;
  t[1] !== u || t[2] !== c ? ((f = yn(c, u)), (t[1] = u), (t[2] = c), (t[3] = f)) : (f = t[3]);
  let p = f,
    [m, h] = (0, J.useState)(!1),
    [g, _] = (0, J.useState)(null),
    v;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = async () => {
        if (navigator.mediaDevices?.enumerateDevices) {
          h(!0);
          try {
            (d(await wn()), _(null));
          } catch {
            _(`Couldn’t list microphones. The system default still works.`);
          }
          h(!1);
        }
      }),
      (t[4] = v))
    : (v = t[4]);
  let y = q(v),
    b,
    x;
  (t[5] !== e.open || t[6] !== e.step || t[7] !== y
    ? ((b = () => {
        if (!e.open || e.step !== 1) return;
        queueMicrotask(() => void y());
        let t = navigator.mediaDevices;
        return (
          t?.addEventListener?.(`devicechange`, y),
          () => t?.removeEventListener?.(`devicechange`, y)
        );
      }),
      (x = [e.open, e.step, y]),
      (t[5] = e.open),
      (t[6] = e.step),
      (t[7] = y),
      (t[8] = b),
      (t[9] = x))
    : ((b = t[8]), (x = t[9])),
    (0, J.useEffect)(b, x));
  let S;
  t[10] !== u || t[11] !== p
    ? ((S = p && !u.some((e) => e.deviceId === p)), (t[10] = u), (t[11] = p), (t[12] = S))
    : (S = t[12]);
  let C = !!S,
    T;
  t[13] !== u || t[14] !== p
    ? ((T = p
        ? (u.find((e) => e.deviceId === p)?.label ?? `Selected microphone (Unavailable)`)
        : `System default`),
      (t[13] = u),
      (t[14] = p),
      (t[15] = T))
    : (T = t[15]);
  let E = T,
    D = e.status?.supported ? e.status : null,
    O = e.model,
    k;
  t[16] === O
    ? (k = t[17])
    : ((k = O?.downloaded === void 0 ? null : Math.round((O.downloaded / O.size) * 100)),
      (t[16] = O),
      (t[17] = k));
  let A = k,
    j;
  t[18] !== n || t[19] !== e
    ? ((j = (t) => {
        (e.onOpenChange(!1), n({ to: `/settings/voice`, hash: t }));
      }),
      (t[18] = n),
      (t[19] = e),
      (t[20] = j))
    : (j = t[20]);
  let M = j,
    N = r?.label ?? `your transcription environment`,
    P = e.step === 0 ? `Set up voice input` : `Voice input is ready`,
    F =
      e.step === 0
        ? `Download a speech model once. Your audio is transcribed on ${N}.`
        : `Pick a microphone, then start talking.`,
    I;
  t[21] !== F || t[22] !== P
    ? ((I = (0, Q.jsx)(Be, { title: P, description: F })), (t[21] = F), (t[22] = P), (t[23] = I))
    : (I = t[23]);
  let L;
  t[24] !== m ||
  t[25] !== g ||
  t[26] !== u ||
  t[27] !== O ||
  t[28] !== A ||
  t[29] !== e.downloading ||
  t[30] !== e.error ||
  t[31] !== e.language ||
  t[32] !== e.step ||
  t[33] !== y ||
  t[34] !== C ||
  t[35] !== p ||
  t[36] !== E
    ? ((L = (0, Q.jsx)(Ve, {
        children:
          e.step === 0
            ? (0, Q.jsxs)(`section`, {
                className: `space-y-3 text-sm`,
                children: [
                  O
                    ? (0, Q.jsxs)(`div`, {
                        className: `space-y-3 rounded-lg border border-border/70 bg-card/60 p-3`,
                        children: [
                          (0, Q.jsxs)(`div`, {
                            className: `flex items-baseline justify-between gap-3`,
                            children: [
                              (0, Q.jsx)(`h3`, {
                                className: `min-w-0 truncate font-medium`,
                                children: O.name,
                              }),
                              (0, Q.jsxs)(`span`, {
                                className: `shrink-0 text-xs text-muted-foreground tabular-nums`,
                                children: [Math.round(O.size / 1024 / 1024), ` MB`],
                              }),
                            ],
                          }),
                          (0, Q.jsxs)(`p`, {
                            className: `text-xs text-muted-foreground`,
                            children: [
                              O.recommended && e.language
                                ? `Recommended for ${On(e.language)}. `
                                : ``,
                              `Includes a 1.2 MB silence detector.`,
                            ],
                          }),
                          e.downloading
                            ? (0, Q.jsxs)(`div`, {
                                role: `status`,
                                className: `space-y-1.5`,
                                children: [
                                  (0, Q.jsx)(`div`, {
                                    role: `progressbar`,
                                    "aria-label": `Speech model download progress`,
                                    "aria-valuemin": 0,
                                    "aria-valuemax": 100,
                                    "aria-valuenow": A ?? void 0,
                                    className: `h-1 overflow-hidden rounded-full bg-muted`,
                                    children: (0, Q.jsx)(`div`, {
                                      className: `h-full bg-primary transition-[width] duration-200`,
                                      style: { width: `${A ?? 0}%` },
                                    }),
                                  }),
                                  (0, Q.jsx)(`p`, {
                                    className: `text-xs text-muted-foreground tabular-nums`,
                                    children:
                                      O.state === `verifying`
                                        ? `Verifying…`
                                        : A === null
                                          ? `Starting download…`
                                          : `${A}% downloaded`,
                                  }),
                                ],
                              })
                            : null,
                        ],
                      })
                    : e.error
                      ? null
                      : (0, Q.jsx)(`p`, {
                          role: `status`,
                          className: `text-muted-foreground`,
                          children: `Loading transcription models…`,
                        }),
                  e.error
                    ? (0, Q.jsxs)(`p`, {
                        role: `alert`,
                        className: `flex items-start gap-1.5 text-destructive`,
                        children: [
                          (0, Q.jsx)(a, {
                            "aria-hidden": !0,
                            className: `mt-0.5 size-3.5 shrink-0`,
                          }),
                          e.error,
                        ],
                      })
                    : null,
                ],
              })
            : (0, Q.jsxs)(`section`, {
                className: `space-y-2 text-sm`,
                children: [
                  (0, Q.jsx)(`label`, {
                    className: `sr-only`,
                    htmlFor: `voice-setup-microphone`,
                    children: `Microphone`,
                  }),
                  (0, Q.jsxs)(`div`, {
                    className: `flex items-center gap-2`,
                    children: [
                      (0, Q.jsxs)(K, {
                        value: p ? `device:${p}` : `system-default`,
                        disabled: m,
                        onValueChange: (e) => {
                          if (!e) return;
                          let t = e.slice(7),
                            n = u.find((e) => e.deviceId === t)?.label ?? ``;
                          Tn((r) =>
                            xn(
                              r,
                              e === `system-default` || mn(t)
                                ? { kind: `default` }
                                : { kind: `device`, deviceId: t, label: n },
                            ),
                          );
                        },
                        children: [
                          (0, Q.jsxs)(Te, {
                            id: `voice-setup-microphone`,
                            size: `sm`,
                            "aria-label": `Microphone`,
                            className: `min-w-0 flex-1`,
                            children: [
                              (0, Q.jsx)(o, {
                                "aria-hidden": !0,
                                className: `size-3.5 shrink-0 text-muted-foreground`,
                              }),
                              (0, Q.jsx)(G, { children: E }),
                            ],
                          }),
                          (0, Q.jsxs)(we, {
                            align: `end`,
                            alignItemWithTrigger: !1,
                            children: [
                              (0, Q.jsx)(W, {
                                value: `system-default`,
                                children: `System default`,
                              }),
                              C
                                ? (0, Q.jsx)(W, {
                                    value: `device:${p}`,
                                    children: `Selected microphone (Unavailable)`,
                                  })
                                : null,
                              u.map(Fn),
                            ],
                          }),
                        ],
                      }),
                      (0, Q.jsx)(w, {
                        type: `button`,
                        variant: `ghost`,
                        size: `icon-sm`,
                        disabled: m,
                        "aria-label": `Refresh microphones`,
                        onClick: () => void y(),
                        children: (0, Q.jsx)(s, { className: `size-3.5` }),
                      }),
                    ],
                  }),
                  C
                    ? (0, Q.jsx)(`p`, {
                        className: `text-xs text-destructive`,
                        children: `That microphone is unplugged. Pick another one.`,
                      })
                    : null,
                  g
                    ? (0, Q.jsx)(`p`, {
                        role: `alert`,
                        className: `text-xs text-muted-foreground`,
                        children: g,
                      })
                    : null,
                ],
              }),
      })),
      (t[24] = m),
      (t[25] = g),
      (t[26] = u),
      (t[27] = O),
      (t[28] = A),
      (t[29] = e.downloading),
      (t[30] = e.error),
      (t[31] = e.language),
      (t[32] = e.step),
      (t[33] = y),
      (t[34] = C),
      (t[35] = p),
      (t[36] = E),
      (t[37] = L))
    : (L = t[37]);
  let R;
  t[38] !== i ||
  t[39] !== O ||
  t[40] !== M ||
  t[41] !== e.downloading ||
  t[42] !== e.error ||
  t[43] !== e.onCancelDownload ||
  t[44] !== e.onDownload ||
  t[45] !== e.onRetryCatalog ||
  t[46] !== e.onStartRecording ||
  t[47] !== e.step ||
  t[48] !== D
    ? ((R =
        e.step === 0
          ? (0, Q.jsxs)(He, {
              leading: (0, Q.jsx)(w, {
                variant: `ghost`,
                onClick: () => M(`speech-models`),
                children: O ? `Other models` : `Choose a model`,
              }),
              children: [
                e.onRetryCatalog
                  ? (0, Q.jsx)(w, { onClick: e.onRetryCatalog, children: `Retry loading models` })
                  : null,
                e.downloading
                  ? (0, Q.jsx)(w, {
                      variant: `outline`,
                      disabled: !i,
                      onClick: e.onCancelDownload,
                      children: `Cancel download`,
                    })
                  : null,
                O
                  ? (0, Q.jsx)(w, {
                      disabled: !i || e.downloading || !D,
                      onClick: e.onDownload,
                      children: e.downloading
                        ? `Downloading…`
                        : e.error
                          ? `Try again`
                          : i
                            ? `Download model`
                            : `Needs an admin to download`,
                    })
                  : null,
              ],
            })
          : (0, Q.jsx)(He, {
              leading: (0, Q.jsx)(w, {
                variant: `ghost`,
                onClick: () => M(``),
                children: `Voice settings`,
              }),
              children: (0, Q.jsxs)(w, {
                onClick: e.onStartRecording,
                children: [(0, Q.jsx)(o, {}), `Start dictating`],
              }),
            })),
      (t[38] = i),
      (t[39] = O),
      (t[40] = M),
      (t[41] = e.downloading),
      (t[42] = e.error),
      (t[43] = e.onCancelDownload),
      (t[44] = e.onDownload),
      (t[45] = e.onRetryCatalog),
      (t[46] = e.onStartRecording),
      (t[47] = e.step),
      (t[48] = D),
      (t[49] = R))
    : (R = t[49]);
  let z;
  t[50] !== I || t[51] !== L || t[52] !== R
    ? ((z = (0, Q.jsxs)(ze, { children: [I, L, R] })),
      (t[50] = I),
      (t[51] = L),
      (t[52] = R),
      (t[53] = z))
    : (z = t[53]);
  let B;
  return (
    t[54] !== e.onOpenChange || t[55] !== e.open || t[56] !== z
      ? ((B = (0, Q.jsx)(Re, { open: e.open, onOpenChange: e.onOpenChange, children: z })),
        (t[54] = e.onOpenChange),
        (t[55] = e.open),
        (t[56] = z),
        (t[57] = B))
      : (B = t[57]),
    B
  );
}
function Fn(e) {
  return (0, Q.jsx)(W, { value: `device:${e.deviceId}`, children: e.label }, e.deviceId);
}
async function In(e, t) {
  let n = { audio: !e || { deviceId: { exact: e } } },
    r = async () => {
      let r;
      try {
        r = await navigator.mediaDevices.getUserMedia(n);
      } catch (n) {
        let i = typeof n == `object` && n && `name` in n ? n.name : ``;
        if (!e || (i !== `OverconstrainedError` && i !== `NotFoundError`)) throw n;
        (t?.throwIfAborted(), (r = await navigator.mediaDevices.getUserMedia({ audio: !0 })));
      }
      return (t?.aborted && (r.getTracks().forEach((e) => e.stop()), t.throwIfAborted()), r);
    };
  try {
    return await r();
  } catch (e) {
    let n = window.desktopBridge;
    if (
      t?.aborted ||
      !(e instanceof DOMException) ||
      (e.name !== `NotFoundError` && e.name !== `NotReadableError`) ||
      n?.getClientPlatform() !== `linux` ||
      !(await n.restartAudioService?.().catch(() => !1))
    )
      throw e;
    return (t?.throwIfAborted(), r());
  }
}
var Ln = new URL(`pcmWorklet-gwRS5Z6Y.js`, import.meta.url).href;
function Rn(e, t) {
  let n,
    r = null,
    i = [],
    a,
    o,
    s,
    c,
    l,
    u,
    d = () => {
      (s && clearTimeout(s),
        (s = void 0),
        o?.disconnect(),
        o?.port.close(),
        (o = void 0),
        n?.getTracks().forEach((e) => e.stop()),
        (n = void 0),
        a?.close(),
        (a = void 0),
        u?.resolve(),
        (u = void 0),
        (i = []),
        (l = void 0),
        e.onLevel(0));
    };
  return {
    recorder: {
      get uri() {
        return r;
      },
      prepareToRecordAsync: async () => {
        let t = c;
        if (!t) throw Error(`Voice transcription is not prepared.`);
        (t.throwIfAborted(), r && URL.revokeObjectURL(r), (r = null), (i = []));
        let s = await e.getMicrophoneId();
        t.throwIfAborted();
        let f = await new Promise((e, n) => {
          let r = () => n(t.reason),
            i = In(s, t);
          (t.addEventListener(`abort`, r, { once: !0 }),
            i.then(
              (n) => {
                (t.removeEventListener(`abort`, r),
                  t.aborted ? n.getTracks().forEach((e) => e.stop()) : e(n));
              },
              (e) => {
                (t.removeEventListener(`abort`, r), n(e));
              },
            ));
        });
        (t.aborted && (f.getTracks().forEach((e) => e.stop()), t.throwIfAborted()), (n = f));
        try {
          let n = new AudioContext();
          ((a = n), await n.audioWorklet.addModule(Ln), t.throwIfAborted());
          let r = new AudioWorkletNode(n, `t3-pcm-capture`, { channelCount: 1 });
          ((o = r),
            (r.port.onmessage = ({ data: n }) => {
              t.aborted ||
                (n === `stopped`
                  ? u?.resolve()
                  : n === `limit`
                    ? e.onDurationLimit()
                    : typeof n == `number`
                      ? e.onLevel(n)
                      : l
                        ? l(n)
                        : i.push(n));
            }),
            (r.onprocessorerror = () => {
              (u?.reject(Error(`Microphone processing failed.`)),
                e.onError(`Microphone processing failed.`));
            }));
          for (let t of f.getTracks())
            t.addEventListener(`ended`, () => e.onError(`The microphone disconnected.`), {
              once: !0,
            });
          (n.createMediaStreamSource(f).connect(r),
            r.connect(n.destination),
            await n.resume(),
            t.throwIfAborted());
        } catch (e) {
          throw (d(), e);
        }
      },
      record: ({ forDuration: t }) => {
        (o?.port.postMessage(`start`), (s = setTimeout(e.onDurationLimit, t * 1e3)));
      },
      stop: async () => {
        if (!o) return;
        if (c?.aborted) {
          d();
          return;
        }
        let e = new Promise((e, t) => {
            u = { resolve: e, reject: t };
          }),
          t = setTimeout(() => u?.reject(Error(`Microphone capture did not stop.`)), 5e3);
        o.port.postMessage(`stop`);
        try {
          if ((await e, !l && i.length)) {
            let e = new Blob(i, { type: `application/octet-stream` });
            r = URL.createObjectURL(e);
          }
        } finally {
          (clearTimeout(t), d());
        }
      },
    },
    cancelRecording: d,
    deleteRecording: (e) => {
      (URL.revokeObjectURL(e), r === e && (r = null));
    },
    transcriber: {
      prepare: async (e) => {
        let n = await t(e);
        return (e.signal.throwIfAborted(), (c = e.signal), (l = n.streaming?.feed), n);
      },
    },
  };
}
function zn(e) {
  return b(x, Ce).pipe(_((t) => be(e, t)));
}
function $(e, t) {
  return ne(zn(e), t);
}
var Bn = v(X);
function Vn(e) {
  return Rn(e, async (t) => {
    let n = e.getTranscriptionOptions(),
      r = e.getStreamingEnabled(),
      i = async (t, { signal: r }) => {
        try {
          let i = await fetch(t, { signal: r }),
            a = new Uint8Array(await i.arrayBuffer()),
            o = await $(
              e.cloudProvider
                ? Pt(e.prepared, e.cloudProvider, a, n, e.hasAudioConsent, e.cloudModel)
                : Bt(e.prepared, a, n, e.hasAudioConsent),
              { signal: r },
            );
          return ($e(r), o.text);
        } catch (e) {
          throw (
            $e(r),
            Bn(e)
              ? e
              : new X({
                  code: `transcription-failed`,
                  message: `Voice transcription failed. Check the destination in Settings → Voice.`,
                  cause: e,
                })
          );
        }
      };
    if (e.cloudProvider) {
      if (e.cloudProvider === `openrouter` && !e.cloudModel)
        throw new X({
          code: `unavailable`,
          message: `Choose an OpenRouter model in Settings → Voice.`,
        });
      return (
        await $(Mt(e.prepared, e.cloudProvider), t),
        $e(t.signal),
        { locale: St(xt, n.speechLanguage), transcribe: i }
      );
    }
    let a = await $(kt(e.prepared), t);
    if (($e(t.signal), !a.supported)) throw new X({ code: `unavailable`, message: a.reason });
    let o = a.languages
        ? St(
            {
              languages: a.languages,
              supportsLanguageDetection: a.supportsLanguageDetection ?? !1,
            },
            n.speechLanguage,
          )
        : `auto`,
      s = a.supportsStreaming && r,
      c = !s && a.supportsTranslation && n.speechTranslateToEnglish ? `en` : o;
    return (a.supportsStreaming ? !s : !a.supportsBufferedStreaming)
      ? { locale: c, transcribe: i }
      : {
          locale: c,
          transcribe: i,
          streaming: qt({
            url: await $(Ft(e.prepared), t),
            canSend: e.hasAudioConsent,
            options: n,
            signal: t.signal,
            onText: e.onText,
            onError: (t) => e.onError(t.message),
          }),
        };
  });
}
function Hn() {
  let e = window.desktopBridge,
    t = e?.getPreferredSystemLanguages?.() ?? [];
  if (!t.length) {
    let n = e?.getSystemLocale?.();
    n && (t = [n]);
  }
  return [...t, ...navigator.languages].map((e) => e.toLowerCase().split(/[-_]/)[0]);
}
var Un = `t3code:voice-audio-grant:v1`,
  Wn = `t3code:voice-cleanup-grant:v1`,
  Gn = _e({ id: I, destination: d }),
  Kn = oe(Gn),
  qn = N(Kn),
  Jn = C([Kn, me(`off`)]),
  Yn = C([Jn, _e({ pending: Gn, previous: Jn })]),
  Xn = (e) => `${Un}:saved:${e}`,
  Zn = (e) => (e && e !== `off` && `pending` in e ? e.pending : null),
  Qn = oe(I),
  $n = re(h(Yn)),
  er = () => k(Un, null, Yn);
function tr(e) {
  try {
    return e ? window.localStorage.getItem(Xn(e)) : null;
  } catch {
    return;
  }
}
function nr(e, t) {
  return !e || e === `off` || !(`pending` in e)
    ? e
    : t === null
      ? e.previous
      : t === `true`
        ? e.pending
        : `off`;
}
function rr() {
  let e = (0, Y.c)(8),
    [t] = g(Un, null, Yn),
    n;
  e[0] === t ? (n = e[1]) : ((n = Zn(t)?.id), (e[0] = t), (e[1] = n));
  let r = n,
    i,
    a;
  e[2] === r
    ? ((i = e[3]), (a = e[4]))
    : ((i = (e) => (r ? de(Xn(r), e) : ar)), (a = () => tr(r)), (e[2] = r), (e[3] = i), (e[4] = a));
  let o = (0, J.useSyncExternalStore)(i, a, ir),
    s;
  return (
    e[5] !== t || e[6] !== o ? ((s = nr(t, o)), (e[5] = t), (e[6] = o), (e[7] = s)) : (s = e[7]), s
  );
}
function ir() {}
function ar() {}
function or(e, t = er()) {
  let n = Zn(t);
  (F(Un, e, null, Yn), n && Zn(T(Un, Yn))?.id !== n.id && window.localStorage.removeItem(Xn(n.id)));
}
function sr(e) {
  or(e ? { id: ie(), destination: e } : `off`);
}
function cr(e) {
  let t = er(),
    n = { id: ie(), destination: e };
  return (
    or({ pending: n, previous: nr(t, tr(Zn(t)?.id)) }, t),
    () => {
      Zn(er())?.id === n.id && F(Xn(n.id), !0, !1, ce);
    }
  );
}
function lr(e) {
  try {
    let t = null,
      n = null,
      r = () => {
        let e = window.localStorage.getItem(Un);
        e !== t && ((n = e ? $n(e) : null), (t = e));
        let r = nr(n, tr(Zn(n)?.id));
        return r === `off` ? null : r;
      },
      i = r();
    return i?.id === e
      ? () => {
          try {
            return qn(r(), i);
          } catch {
            return !1;
          }
        }
      : () => !1;
  } catch {
    return () => !1;
  }
}
function ur() {
  return g(Wn, null, Qn)[0];
}
function dr() {
  return k(Wn, null, Qn);
}
function fr(e) {
  F(Wn, e ? ie() : null, null, Qn);
}
var pr = { phase: `idle`, error: null, errorAction: null },
  mr = { phase: `preparing`, error: null, errorAction: null },
  hr = {
    open: !1,
    step: 0,
    model: null,
    language: null,
    downloading: !1,
    catalogFailed: !1,
    error: null,
  },
  gr = new WeakMap();
function _r(e, t = !1) {
  let n = t ? void 0 : gr.get(e);
  if (n) return n;
  let r = $(kt(e));
  return (
    gr.set(e, r),
    r.catch(() => {
      gr.get(e) === r && gr.delete(e);
    }),
    r
  );
}
function vr({ text: e, selection: t }) {
  let n = 1024,
    r = Math.max(0, Math.min(t.start, e.length)),
    i = Math.max(r, Math.min(t.end, e.length)),
    a = e.slice(Math.max(0, r - n), r),
    o = e.slice(r, Math.min(i, r + n));
  return {
    text: a + o + e.slice(i, i + n),
    selection: { start: a.length, end: a.length + o.length },
  };
}
function yr() {
  let e = (0, Y.c)(15),
    t = Ne(),
    n = rr(),
    r = n === `off` ? null : n,
    i = t && r ? r.destination.environmentId : null,
    a = Me(i),
    o = ee(De(i)),
    s = Oe(i, A),
    c = r?.destination.kind === `cloud` ? r.destination : void 0,
    l = c?.provider,
    u = c?.provider === `openrouter` ? c.model : void 0,
    d =
      a?.serverConfig?.environment.capabilities[
        l ? `cloudVoiceTranscription` : `voiceTranscription`
      ] === !0,
    f;
  e[0] !== n || e[1] !== t
    ? ((f = t && n === null ? { offerFirstRunSetup: !0 } : {}), (e[0] = n), (e[1] = t), (e[2] = f))
    : (f = e[2]);
  let p;
  e[3] === l ? (p = e[4]) : ((p = l ? { cloudProvider: l } : {}), (e[3] = l), (e[4] = p));
  let m;
  e[5] === u ? (m = e[6]) : ((m = u ? { cloudModel: u } : {}), (e[5] = u), (e[6] = m));
  let h = r?.id ?? null,
    g = l && a ? `${ae[l]} via ${a.label}` : (a?.label ?? null),
    _ = d && s ? o : null,
    v;
  return (
    e[7] !== i ||
    e[8] !== f ||
    e[9] !== p ||
    e[10] !== m ||
    e[11] !== h ||
    e[12] !== g ||
    e[13] !== _
      ? ((v = { ...f, environmentId: i, ...p, ...m, grantId: h, label: g, prepared: _ }),
        (e[7] = i),
        (e[8] = f),
        (e[9] = p),
        (e[10] = m),
        (e[11] = h),
        (e[12] = g),
        (e[13] = _),
        (e[14] = v))
      : (v = e[14]),
    v
  );
}
function br(e) {
  let t = (0, Y.c)(105),
    n = ke(),
    r = yr(),
    i = r.prepared,
    a = r.grantId,
    o = r.cloudProvider,
    s = r.cloudModel,
    c = Me(e.environmentId)?.serverConfig?.environment.capabilities,
    l = ee(De(e.environmentId)),
    u =
      Oe(e.environmentId, `orchestration:operate`) &&
      (c?.voiceTranscription || c?.cloudVoiceTranscription)
        ? l
        : null,
    d = Pe(),
    f = e.projectId ?? null,
    p;
  t[0] === f
    ? (p = t[1])
    : ((p = (e) => Se(e, f).settings.speechProjectCustomWords), (t[0] = f), (t[1] = p));
  let m = Ie(e.environmentId, p),
    [h, g] = (0, J.useState)(null),
    _;
  t[2] !== a || t[3] !== i
    ? ((_ = { prepared: i, grantId: a, value: pr }), (t[2] = a), (t[3] = i), (t[4] = _))
    : (_ = t[4]);
  let [v, y] = (0, J.useState)(_),
    [b, x] = (0, J.useState)(null),
    [S, C] = (0, J.useState)(0),
    [w, T] = (0, J.useState)(null),
    [E, D] = (0, J.useState)(hr),
    O;
  t[5] !== e.disabled || t[6] !== e.ownerKey
    ? ((O = { key: e.ownerKey, disabled: e.disabled }),
      (t[5] = e.disabled),
      (t[6] = e.ownerKey),
      (t[7] = O))
    : (O = t[7]);
  let [k, A] = (0, J.useState)(O);
  ((v.prepared !== i || v.grantId !== a) &&
    (y({ prepared: i, grantId: a, value: pr }), D(hr), x(null), T(null), C(0)),
    (k.key !== e.ownerKey || k.disabled !== e.disabled) &&
      (A({ key: e.ownerKey, disabled: e.disabled }), x(null), D(hr)));
  let j = b === i && i ? mr : v.prepared === i ? v.value : pr,
    M = (0, J.useRef)(null),
    N = (0, J.useRef)(0),
    P = (0, J.useRef)(null),
    F;
  t[8] !== u || t[9] !== d || t[10] !== e || t[11] !== m
    ? ((F = { input: e, clientSettings: d, cleanupPrepared: u, projectWords: m }),
      (t[8] = u),
      (t[9] = d),
      (t[10] = e),
      (t[11] = m),
      (t[12] = F))
    : (F = t[12]);
  let I = (0, J.useRef)(F),
    L;
  (t[13] !== u || t[14] !== d || t[15] !== e || t[16] !== m
    ? ((L = () => {
        I.current = { input: e, clientSettings: d, cleanupPrepared: u, projectWords: m };
      }),
      (t[13] = u),
      (t[14] = d),
      (t[15] = e),
      (t[16] = m),
      (t[17] = L))
    : (L = t[17]),
    (0, J.useEffect)(L));
  let R, z;
  (t[18] !== s || t[19] !== o || t[20] !== a || t[21] !== i
    ? ((R = () => {
        if (!i || !a || typeof navigator > `u`) return;
        let e = lr(a),
          t = !1,
          n,
          r,
          c = () => {
            let e = I.current.input,
              t = e.readDraft();
            return { ownerKey: e.ownerKey, text: t.text, selection: t.selection };
          },
          l = Vn({
            prepared: i,
            cloudProvider: o,
            cloudModel: s,
            hasAudioConsent: e,
            getStreamingEnabled: () => I.current.clientSettings.speechStreaming,
            getTranscriptionOptions: () => {
              let { clientSettings: e, projectWords: t, input: n } = I.current,
                i = n.cleanup === !1 ? null : dr(),
                a = i !== null,
                o = a && I.current.cleanupPrepared ? e.speechCorrectionWord : ``,
                s = Tt({
                  personal: e.speechCustomWords,
                  project: t,
                  hints: [o, n.projectName ?? ``],
                });
              return (
                (r = {
                  cleanupGrant: i,
                  environmentId: n.environmentId,
                  cleanup: a
                    ? {
                        speechCustomWords: s,
                        speechPostProcessingPrompt: e.speechPostProcessingPrompt,
                        ...(o.trim() ? { speechCorrectionWord: o } : {}),
                      }
                    : null,
                }),
                {
                  speechLanguage: e.speechLanguage,
                  speechTranslateToEnglish: e.speechTranslateToEnglish,
                  speechCustomWords: s,
                  speechRemoveFillerWords: e.speechRemoveFillerWords,
                  ...(o.trim() ? { speechCorrectionWord: o } : {}),
                  speechSilenceFiltering: e.speechSilenceFiltering,
                }
              );
            },
            getMicrophoneId: En,
            onLevel: C,
            onDurationLimit: () => void n.stop(),
            onText: (e) => {
              t || T(e);
            },
            onError: (e) => {
              t || n.interruptRecording(e);
            },
          });
        return (
          (n = new vt({
            retryFailedRecording: !0,
            recorder: l.recorder,
            getTranscriber: () => l.transcriber,
            requestPermission: Ar,
            configureRecording: kr,
            releaseRecording: async () => l.cancelRecording(),
            deleteRecording: l.deleteRecording,
            postProcess: (t, n) => {
              let i = r,
                { input: a, cleanupPrepared: o } = I.current;
              return !i?.cleanup ||
                !e() ||
                i.cleanupGrant !== dr() ||
                a.cleanup === !1 ||
                a.environmentId !== i.environmentId ||
                a.ownerKey !== n.draft.ownerKey
                ? null
                : o
                  ? $(
                      Vt(o, t, vr(n.draft), i.cleanup, () => e() && i.cleanupGrant === dr()),
                      n,
                    ).then(jr)
                  : Promise.reject(
                      Error(`The draft's environment is unavailable for transcript cleanup.`),
                    );
            },
            onPostProcessingError: Or,
            readDraft: c,
            commitDraft: (e, t) => {
              I.current.input.disabled ||
                (I.current.input.commitDraft(e, t), P.current && (P.current.text = e));
            },
            onStateChange: (e) => {
              t ||
                (e.phase === `error` && (P.current = null),
                y({ prepared: i, grantId: a, value: e }),
                e.phase !== `recording` && e.phase !== `transcribing` && T(null));
            },
          })),
          (M.current = n),
          () => {
            ((t = !0),
              (P.current = null),
              (N.current += 1),
              x(null),
              n.dispose(),
              M.current === n && (M.current = null));
          }
        );
      }),
      (z = [i, a, o, s]),
      (t[18] = s),
      (t[19] = o),
      (t[20] = a),
      (t[21] = i),
      (t[22] = R),
      (t[23] = z))
    : ((R = t[22]), (z = t[23])),
    (0, J.useEffect)(R, z));
  let B, te;
  (t[24] !== o || t[25] !== i
    ? ((B = () => {
        if (!i || o) return;
        let e = !1;
        return (
          _r(i)
            .then((t) => {
              e || g({ prepared: i, value: t });
            })
            .catch(() => {
              e || g({ prepared: i, value: null });
            }),
          () => {
            e = !0;
          }
        );
      }),
      (te = [i, o]),
      (t[24] = o),
      (t[25] = i),
      (t[26] = B),
      (t[27] = te))
    : ((B = t[26]), (te = t[27])),
    (0, J.useEffect)(B, te));
  let V = !o && h?.prepared === i ? h.value : null,
    H = E.model?.id,
    ne,
    re;
  (t[28] !== i || t[29] !== E.downloading || t[30] !== E.open || t[31] !== H
    ? ((re = () => {
        if (!E.open || !E.downloading || !i || !H) return;
        let e = !1,
          t = !1,
          n = window.setInterval(() => {
            t ||
              ((t = !0),
              $(It(i))
                .then((t) => {
                  if (e) return;
                  let n = t.models.find((e) => e.id === H) ?? null;
                  n && D((e) => ({ ...e, model: n }));
                })
                .catch(Dr)
                .finally(() => {
                  t = !1;
                }));
          }, 1e3);
        return () => {
          ((e = !0), window.clearInterval(n));
        };
      }),
      (ne = [i, E.downloading, E.open, H]),
      (t[28] = i),
      (t[29] = E.downloading),
      (t[30] = E.open),
      (t[31] = H),
      (t[32] = ne),
      (t[33] = re))
    : ((ne = t[32]), (re = t[33])),
    (0, J.useEffect)(re, ne));
  let ie = (0, J.useRef)(e.ownerKey),
    ae,
    oe;
  (t[34] !== e.disabled || t[35] !== e.ownerKey
    ? ((ae = () => {
        (ie.current !== e.ownerKey || e.disabled) &&
          ((ie.current = e.ownerKey),
          (P.current = null),
          (N.current += 1),
          M.current?.ownerChanged());
      }),
      (oe = [e.ownerKey, e.disabled]),
      (t[34] = e.disabled),
      (t[35] = e.ownerKey),
      (t[36] = ae),
      (t[37] = oe))
    : ((ae = t[36]), (oe = t[37])),
    (0, J.useEffect)(ae, oe));
  let se;
  t[38] !== e.disabled || t[39] !== e.ownerKey || t[40] !== j.phase
    ? ((se = () => {
        let t = P.current;
        j.phase === `idle` &&
          t &&
          ((P.current = null),
          !e.disabled && t.ownerKey === e.ownerKey && t.text !== void 0 && t.submit(t.text));
      }),
      (t[38] = e.disabled),
      (t[39] = e.ownerKey),
      (t[40] = j.phase),
      (t[41] = se))
    : (se = t[41]);
  let ce;
  (t[42] !== e.disabled || t[43] !== e.ownerKey || t[44] !== j
    ? ((ce = [j, e.ownerKey, e.disabled]),
      (t[42] = e.disabled),
      (t[43] = e.ownerKey),
      (t[44] = j),
      (t[45] = ce))
    : (ce = t[45]),
    (0, J.useEffect)(se, ce));
  let le;
  t[46] === j
    ? (le = t[47])
    : ((le = (e) => {
        if (I.current.input.disabled || j.phase === `preparing`) return;
        let t = M.current;
        !t || !rt(j)
          ? e(I.current.input.readDraft().text)
          : P.current ||
            ((P.current = { ownerKey: I.current.input.ownerKey, submit: e }),
            t.currentState.phase === `recording` && t.stop());
      }),
      (t[46] = j),
      (t[47] = le));
  let ue = q(le),
    de;
  t[48] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((de = async (e, t, n) => {
        D({ ...hr, open: !0 });
        let r = await $(It(e)).catch(Er);
        if (n !== N.current) return;
        let i = Ct(r?.models ?? [], {
          selectedModelId: t,
          intent: I.current.clientSettings.speechLanguage,
          preferred: Hn(),
        });
        D((e) => ({
          ...e,
          model: i?.model ?? null,
          language: i?.language ?? null,
          catalogFailed: r === null,
          error: i
            ? null
            : r
              ? `No model matches your language. Choose a model or change the language in Voice settings.`
              : `Could not load transcription models. Check the connection and try again.`,
        }));
      }),
      (t[48] = de))
    : (de = t[48]);
  let fe = q(de),
    pe;
  t[49] !== o ||
  t[50] !== r.offerFirstRunSetup ||
  t[51] !== a ||
  t[52] !== fe ||
  t[53] !== n ||
  t[54] !== i ||
  t[55] !== E.downloading ||
  t[56] !== E.open
    ? ((pe = async () => {
        if (I.current.input.disabled || (E.open && E.downloading)) return;
        if (!a) {
          r.offerFirstRunSetup &&
            I.current.input.offerSetup !== !1 &&
            (await n({ to: `/settings/voice`, hash: `voice-transcription-destination` }));
          return;
        }
        let e = (N.current += 1),
          t = M.current,
          s = I.current.input.ownerKey;
        if (!t || !i) return;
        if (o) {
          (C(0), await t.start());
          return;
        }
        let c = () =>
          e === N.current &&
          M.current === t &&
          I.current.input.ownerKey === s &&
          !I.current.input.disabled;
        (D(hr), x(i));
        let l;
        try {
          l = await _r(i, !0);
        } catch (e) {
          let t = e;
          if (!c()) return;
          (x(null),
            Ee.add({
              type: `error`,
              title: `Could not start voice input`,
              description: t instanceof Error ? t.message : String(t),
            }));
          return;
        }
        if (c()) {
          if ((g({ prepared: i, value: l }), x(null), l.supported && l.state === `missing-model`))
            return fe(i, l.modelId, e);
          l.supported
            ? (C(0), await t.start())
            : Ee.add({
                type: `error`,
                title: `Voice input is not available`,
                description: l.reason,
              });
        }
      }),
      (t[49] = o),
      (t[50] = r.offerFirstRunSetup),
      (t[51] = a),
      (t[52] = fe),
      (t[53] = n),
      (t[54] = i),
      (t[55] = E.downloading),
      (t[56] = E.open),
      (t[57] = pe))
    : (pe = t[57]);
  let U = q(pe),
    me;
  t[58] !== V || t[59] !== i || t[60] !== E.downloading || t[61] !== H
    ? ((me = async () => {
        if (!i || !V?.supported || !H || E.downloading) return;
        let e = H,
          t = (N.current += 1);
        D(Tr);
        try {
          let { models: n } = await $(Lt(i, e));
          if (t !== N.current) return;
          let r = n.some((t) => {
            let { id: n, state: r } = t;
            return n === e && r === `installed`;
          });
          if (r && e !== V.modelId)
            try {
              await $(Rt(i, e));
            } catch {
              if (t !== N.current) return;
              D(wr);
              return;
            }
          if (t !== N.current) return;
          let a = await _r(i, !0);
          if (t !== N.current) return;
          g({ prepared: i, value: a });
          let o = r && a.supported && a.modelId === e && a.state !== `missing-model`;
          D((e) => ({
            ...e,
            downloading: !1,
            step: o ? 1 : e.step,
            error: o ? null : `The model is not ready. Try downloading it again.`,
          }));
        } catch {
          if (t !== N.current) return;
          D(Cr);
        }
      }),
      (t[58] = V),
      (t[59] = i),
      (t[60] = E.downloading),
      (t[61] = H),
      (t[62] = me))
    : (me = t[62]);
  let he = q(me),
    ge;
  t[63] !== i || t[64] !== H
    ? ((ge = async () => {
        if (i && H) {
          ((N.current += 1), D(Sr));
          try {
            await $(zt(i, H));
          } catch (e) {
            let t = e;
            D((e) => ({ ...e, error: t instanceof Error ? t.message : String(t) }));
          }
        }
      }),
      (t[63] = i),
      (t[64] = H),
      (t[65] = ge))
    : (ge = t[65]);
  let _e = q(ge),
    ve =
      (a === null
        ? !!r.offerFirstRunSetup && e.offerSetup !== !1
        : i !== null && (o !== void 0 || (h?.prepared === i && h.value?.supported !== !1))) &&
      typeof navigator < `u` &&
      !!navigator.mediaDevices?.getUserMedia &&
      typeof AudioWorkletNode < `u`,
    ye = r.environmentId,
    be = r.label,
    xe;
  t[66] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((xe = (e) => D((t) => ({ ...t, open: e }))), (t[66] = xe))
    : (xe = t[66]);
  let Ce;
  t[67] !== V || t[68] !== fe || t[69] !== i || t[70] !== E.catalogFailed || t[71] !== E.open
    ? ((Ce =
        E.open && E.catalogFailed && i && V?.supported
          ? () => fe(i, V.modelId, (N.current += 1))
          : null),
      (t[67] = V),
      (t[68] = fe),
      (t[69] = i),
      (t[70] = E.catalogFailed),
      (t[71] = E.open),
      (t[72] = Ce))
    : (Ce = t[72]);
  let W;
  t[73] === U
    ? (W = t[74])
    : ((W = async () => {
        (D(xr), await U());
      }),
      (t[73] = U),
      (t[74] = W));
  let G;
  t[75] !== _e || t[76] !== he || t[77] !== E || t[78] !== Ce || t[79] !== W
    ? ((G = {
        ...E,
        setOpen: xe,
        retryCatalog: Ce,
        download: he,
        cancelDownload: _e,
        startRecording: W,
      }),
      (t[75] = _e),
      (t[76] = he),
      (t[77] = E),
      (t[78] = Ce),
      (t[79] = W),
      (t[80] = G))
    : (G = t[80]);
  let we = j.phase === `recording` || j.phase === `transcribing` ? w : null,
    Te = j.phase === `preparing`,
    K;
  t[81] === j ? (K = t[82]) : ((K = rt(j)), (t[81] = j), (t[82] = K));
  let Ae;
  t[83] === j ? (Ae = t[84]) : ((Ae = rt(j)), (t[83] = j), (t[84] = Ae));
  let je;
  t[85] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((je = () => M.current?.stop() ?? Promise.resolve()), (t[85] = je))
    : (je = t[85]);
  let Ne = q(je),
    Fe;
  t[86] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Fe = () => {
        ((P.current = null), (N.current += 1), x(null), D(hr), M.current?.cancel());
      }),
      (t[86] = Fe))
    : (Fe = t[86]);
  let Le = q(Fe),
    Re;
  t[87] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Re = () => M.current?.skipPostProcessing()), (t[87] = Re))
    : (Re = t[87]);
  let ze = q(Re),
    Be;
  return (
    t[88] !== V ||
    t[89] !== r.environmentId ||
    t[90] !== r.label ||
    t[91] !== S ||
    t[92] !== U ||
    t[93] !== j ||
    t[94] !== ue ||
    t[95] !== ve ||
    t[96] !== G ||
    t[97] !== we ||
    t[98] !== Te ||
    t[99] !== K ||
    t[100] !== Ae ||
    t[101] !== Ne ||
    t[102] !== Le ||
    t[103] !== ze
      ? ((Be = {
          available: ve,
          status: V,
          transcriptionEnvironmentId: ye,
          transcriptionEnvironmentLabel: be,
          setup: G,
          state: j,
          preview: we,
          level: S,
          preparing: Te,
          blocksSubmission: K,
          freezesEditor: Ae,
          start: U,
          submitAfterDictation: ue,
          stop: Ne,
          cancel: Le,
          skipPostProcessing: ze,
        }),
        (t[88] = V),
        (t[89] = r.environmentId),
        (t[90] = r.label),
        (t[91] = S),
        (t[92] = U),
        (t[93] = j),
        (t[94] = ue),
        (t[95] = ve),
        (t[96] = G),
        (t[97] = we),
        (t[98] = Te),
        (t[99] = K),
        (t[100] = Ae),
        (t[101] = Ne),
        (t[102] = Le),
        (t[103] = ze),
        (t[104] = Be))
      : (Be = t[104]),
    Be
  );
}
function xr(e) {
  return { ...e, open: !1 };
}
function Sr(e) {
  return { ...e, open: !1, downloading: !1 };
}
function Cr(e) {
  return {
    ...e,
    downloading: !1,
    error: `Could not download the model. Check this environment's connection and try again.`,
  };
}
function wr(e) {
  return {
    ...e,
    downloading: !1,
    error: `The model downloaded, but this environment could not select it. Try again.`,
  };
}
function Tr(e) {
  return { ...e, downloading: !0, error: null };
}
function Er() {
  return null;
}
function Dr() {}
function Or() {
  return Ee.add({
    type: `warning`,
    title: `Transcript cleanup failed`,
    description: `The original transcript was added.`,
  });
}
async function kr() {}
async function Ar() {
  return { granted: !0, canAskAgain: !0 };
}
function jr(e) {
  return e.text;
}
export {
  Lt as A,
  Ut as B,
  yn as C,
  on as D,
  dn as E,
  Wt as F,
  Je as G,
  xt as H,
  Gt as I,
  Ye as J,
  qe as K,
  Rt as L,
  jt as M,
  It as N,
  Zt as O,
  kt as P,
  Nt as R,
  vn as S,
  un as T,
  tt as U,
  bt as V,
  Xe as W,
  Ke as Y,
  Tn as _,
  cr as a,
  gn as b,
  Hn as c,
  Ln as d,
  In as f,
  Cn as g,
  On as h,
  fr as i,
  At as j,
  zt as k,
  zn as l,
  kn as m,
  yr as n,
  rr as o,
  Pn as p,
  Ze as q,
  sr as r,
  ur as s,
  br as t,
  $ as u,
  Sn as v,
  _n as w,
  bn as x,
  hn as y,
  Ht as z,
};
