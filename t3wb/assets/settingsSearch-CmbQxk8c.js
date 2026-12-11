import {
  Dv as e,
  Jh as t,
  Qh as n,
  Tl as r,
  Yh as i,
  Yu as a,
  Zh as o,
  ag as s,
  ai as c,
  c as l,
  eg as u,
  oC as d,
  oi as f,
  qh as p,
  r as m,
} from "./utils-1Y4QGQo8.js";
import { _ as h } from "./runtime-Ds8xo4oH.js";
import { y as g } from "./keybindings-B7FGES7l.js";
import { r as _ } from "./appearanceFonts-Di1VL_M2.js";
import { n as v, t as y } from "./usageShortcuts-DiD2pCwl.js";
function b(e) {
  let t = e.trim();
  return t ? (/[.!?)]$/.test(t) ? t : `${t}.`) : ``;
}
function x(e) {
  let t = e.trim(),
    n = t.length;
  for (; n > 0;) {
    let e = t[n - 1];
    if (e !== `.` && e !== `!` && e !== `?`) break;
    --n;
  }
  return t.slice(0, n);
}
function ee(e) {
  if (!e) return ``;
  let t = Array.isArray(e) ? e.join(`, `) : e;
  return t.trim() ? b(`Details: ${t}`) : ``;
}
function te(e) {
  if (e != null) return String(e);
}
function S({
  source: e,
  severity: t,
  whatHappened: n,
  reassurance: r,
  why: i,
  fix: a,
  wayOut: o,
  details: s,
  docsUrl: c,
}) {
  let l = e ? (t ? `${e} ${t}:` : `${e}:`) : t ? `${t}:` : ``,
    u = i ? `${x(n)} because ${x(i)}` : n,
    d = !!a && !!o && /^[a-z]/.test(x(o)),
    f = [u, r, d ? `${x(a)}, or ${x(o)}` : a, d ? void 0 : o, ee(s)].filter((e) => !!e).map(b);
  c && f.push(`Learn more: ${c}`);
  let p = f.join(` `);
  return l ? `${l} ${p}` : p;
}
var ne = (e) => (e / 2 ** 32) | 0,
  re = (e) => e >>> 0;
function ie(e, t, n, r) {
  let i = ne(n),
    a = re(n);
  (e.setUint32(t, r ? a : i, r), e.setUint32(t + 4, r ? i : a, r));
}
function C(e) {
  return (
    e instanceof Uint8Array ||
    (ArrayBuffer.isView(e) &&
      e.constructor.name === `Uint8Array` &&
      `BYTES_PER_ELEMENT` in e &&
      e.BYTES_PER_ELEMENT === 1)
  );
}
var w = (e) => (e ? `"${e}" ` : ``);
function ae(e, t = ``) {
  if (typeof e != `number`) throw TypeError(w(t) + `expected number, got ` + typeof e);
  if (!Number.isSafeInteger(e) || e < 0) throw RangeError(w(t) + `expected integer >= 0, got ` + e);
  return e;
}
function T(e, t, n = ``) {
  if (C(e) && (t === void 0 || e.length === t)) return e;
  t !== void 0 && ae(t, `length`);
  let r = C(e),
    i = t === void 0 ? `` : ` of length ${t}`,
    a = r ? `length=${e.length}` : `type=${typeof e}`,
    o = w(n) + `expected Uint8Array` + i + `, got ` + a;
  throw r ? RangeError(o) : TypeError(o);
}
var oe = (e, t) => {
    if (typeof e != `object` || !e || Array.isArray(e))
      throw TypeError((t === `object` ? `` : `"${t}" `) + `expected object, got type=` + typeof e);
  },
  se = (e, t) => {
    oe(e, t);
    let n = Object.getPrototypeOf(e);
    if (n !== Object.prototype && n !== null) throw TypeError(`"${t}" expected plain object`);
    if (Object.hasOwn(e, `__proto__`)) throw TypeError(`"${t}.__proto__" is not allowed`);
  };
function ce(e, t = !0) {
  if (e.destroyed) throw Error(`hash was destroyed`);
  if (t && e.finished) throw Error(`digest() was already called`);
}
function le(e, t) {
  T(e, void 0, `output`);
  let n = t.outputLen;
  if (!(e.length >= n)) throw RangeError(`"output" expected length >= ` + n);
}
function ue(...e) {
  for (let t = 0; t < e.length; t++) e[t].fill(0);
}
function de(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function E(e, t) {
  return (e << (32 - t)) | (e >>> t);
}
var fe = typeof Uint8Array.from([]).toHex == `function` && typeof Uint8Array.fromHex == `function`,
  pe = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, `0`));
function me(e) {
  if ((T(e), fe)) return e.toHex();
  let t = ``;
  for (let n = 0; n < e.length; n++) t += pe[e[n]];
  return t;
}
function he(e) {
  if (typeof e != `string`) throw TypeError(`string expected`);
  let t = new TextEncoder().encode(e);
  try {
    return new Uint8Array(t);
  } finally {
    ue(t);
  }
}
function ge(e, t, n = `opts`) {
  return (se(e, `defaults`), t !== void 0 && se(t, n), Object.assign(Object.create(null), e, t));
}
function _e(e, t = {}) {
  if (typeof e != `function`) throw TypeError(`"hashCons" expected function, got type=` + typeof e);
  t = ge({}, t, `info`);
  let n = (t, n) => e(n).update(t).digest(),
    r = e(void 0);
  return (
    (n.outputLen = r.outputLen),
    (n.blockLen = r.blockLen),
    (n.canXOF = r.canXOF),
    (n.create = (t) => e(t)),
    Object.assign(n, t),
    Object.freeze(n)
  );
}
var ve = (e) => ({ oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, e]) });
function ye(e, t, n) {
  return (e & t) ^ (~e & n);
}
function be(e, t, n) {
  return (e & t) ^ (e & n) ^ (t & n);
}
var xe = class {
    blockLen;
    outputLen;
    canXOF = !1;
    padOffset;
    isLE;
    buffer;
    view;
    finished = !1;
    length = 0;
    pos = 0;
    destroyed = !1;
    constructor(e, t, n, r) {
      ((this.blockLen = e),
        (this.outputLen = t),
        (this.padOffset = n),
        (this.isLE = r),
        (this.buffer = new Uint8Array(e)),
        (this.view = de(this.buffer)));
    }
    update(e) {
      (ce(this), T(e));
      let { view: t, buffer: n, blockLen: r } = this,
        i = e.length,
        a = !1;
      for (let o = 0; o < i;) {
        let s = Math.min(r - this.pos, i - o);
        if (s === r) {
          let t = de(e);
          for (; r <= i - o; o += r) this.process(t, o);
          a = !0;
        } else
          (n.set(o === 0 && s === i ? e : e.subarray(o, o + s), this.pos),
            (this.pos += s),
            (o += s),
            this.pos === r && (this.process(t, 0), (this.pos = 0), (a = !0)));
      }
      return ((this.length += e.length), a && this.roundClean(), this);
    }
    digestInto(e) {
      (ce(this), le(e, this), (this.finished = !0));
      let { buffer: t, view: n, blockLen: r, isLE: i } = this,
        { pos: a } = this;
      ((t[a++] = 128),
        t.fill(0, a),
        this.padOffset > r - a && (this.process(n, 0), t.fill(0)),
        ie(n, r - 8, this.length * 8, i),
        this.process(n, 0),
        this.roundClean());
      let o = e === t ? n : de(e),
        s = this.outputLen,
        c = s / 4,
        l = this.get();
      if (s % 4 || c > l.length) throw Error(`invalid outputLen`);
      for (let e = 0; e < c; e++) o.setUint32(4 * e, l[e], i);
    }
    digest() {
      let { buffer: e, outputLen: t } = this;
      this.digestInto(e);
      let n = e.slice(0, t);
      return (this.destroy(), n);
    }
    _cloneIntoMeta(e) {
      let { buffer: t, length: n, finished: r, destroyed: i, pos: a } = this;
      return (
        (e.destroyed = i), (e.finished = r), (e.length = n), (e.pos = a), a && e.buffer.set(t), e
      );
    }
    clone() {
      return this._cloneInto();
    }
  },
  Se = Uint32Array.from([
    1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225,
  ]),
  Ce = Uint32Array.from([
    1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221,
    3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580,
    3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986,
    2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895,
    666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037,
    2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344,
    430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779,
    1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298,
  ]),
  D = new Uint32Array(64),
  we = class extends xe {
    A = 0;
    B = 0;
    C = 0;
    D = 0;
    E = 0;
    F = 0;
    G = 0;
    H = 0;
    constructor(e, t) {
      (super(64, e, 8, !1),
        (this.A = t[0] | 0),
        (this.B = t[1] | 0),
        (this.C = t[2] | 0),
        (this.D = t[3] | 0),
        (this.E = t[4] | 0),
        (this.F = t[5] | 0),
        (this.G = t[6] | 0),
        (this.H = t[7] | 0));
    }
    get() {
      let { A: e, B: t, C: n, D: r, E: i, F: a, G: o, H: s } = this;
      return [e, t, n, r, i, a, o, s];
    }
    set(e, t, n, r, i, a, o, s) {
      ((this.A = e | 0),
        (this.B = t | 0),
        (this.C = n | 0),
        (this.D = r | 0),
        (this.E = i | 0),
        (this.F = a | 0),
        (this.G = o | 0),
        (this.H = s | 0));
    }
    _cloneInto(e) {
      return ((e ||= new this.constructor()).set(...this.get()), this._cloneIntoMeta(e));
    }
    process(e, t) {
      for (let n = 0; n < 16; n++, t += 4) D[n] = e.getUint32(t, !1);
      for (let e = 16; e < 64; e++) {
        let t = D[e - 15],
          n = D[e - 2],
          r = E(t, 7) ^ E(t, 18) ^ (t >>> 3),
          i = E(n, 17) ^ E(n, 19) ^ (n >>> 10);
        D[e] = (i + D[e - 7] + r + D[e - 16]) | 0;
      }
      let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
      for (let e = 0; e < 64; e++) {
        let t = E(o, 6) ^ E(o, 11) ^ E(o, 25),
          u = (l + t + ye(o, s, c) + Ce[e] + D[e]) | 0,
          d = ((E(n, 2) ^ E(n, 13) ^ E(n, 22)) + be(n, r, i)) | 0;
        ((l = c),
          (c = s),
          (s = o),
          (o = (a + u) | 0),
          (a = i),
          (i = r),
          (r = n),
          (n = (u + d) | 0));
      }
      ((n = (n + this.A) | 0),
        (r = (r + this.B) | 0),
        (i = (i + this.C) | 0),
        (a = (a + this.D) | 0),
        (o = (o + this.E) | 0),
        (s = (s + this.F) | 0),
        (c = (c + this.G) | 0),
        (l = (l + this.H) | 0),
        this.set(n, r, i, a, o, s, c, l));
    }
    roundClean() {
      ue(D);
    }
    destroy() {
      ((this.destroyed = !0), this.set(0, 0, 0, 0, 0, 0, 0, 0), ue(this.buffer));
    }
  },
  Te = class extends we {
    constructor() {
      super(32, Se);
    }
  },
  Ee = _e(() => new Te(), ve(1));
function De(e) {
  if (e === void 0) return;
  if (e === null) return `null`;
  if (typeof e == `number`) return isFinite(e) ? `` + e : `null`;
  if (typeof e != `object`) return JSON.stringify(e);
  if (Array.isArray(e)) {
    let t = `[`;
    for (let n = 0; n < e.length; n++) (n && (t += `,`), (t += De(e[n]) || `null`));
    return t + `]`;
  }
  let t = Object.keys(e).sort(),
    n = ``;
  for (let r of t) {
    let t = De(e[r]);
    t && (n && (n += `,`), (n += JSON.stringify(r) + `:` + t));
  }
  return `{` + n + `}`;
}
function Oe(e) {
  return De(e) ?? ``;
}
function ke(e) {
  let t = e;
  if (t && typeof t == `object` && typeof t.k == `string`) {
    let e = Object.keys(t);
    if (
      e.length === 1 ||
      (e.length === 2 && (typeof t.i == `number` || typeof t.v == `string`)) ||
      (e.length === 3 && typeof t.v == `string` && typeof t.i == `number`)
    )
      return !0;
  }
  return !1;
}
function Ae(e) {
  return me(Ee(he(e))).slice(0, 16);
}
function je(
  { source: e, context: t, id: n, maxChars: r, requiresReview: i, dataFormat: a, fileFormat: o },
  s = Ae,
) {
  let c;
  return (
    (c = a === `JSX` ? Ne(e) : e),
    s(
      Oe({
        source: c,
        ...(n && { id: n }),
        ...(t && { context: t }),
        ...(r != null && { maxChars: Math.abs(r) }),
        ...(i === !0 && { requiresReview: !0 }),
        ...(a && { dataFormat: a }),
        ...(o && { fileFormat: o }),
      }),
    )
  );
}
var Me = (e) => {
  if (e && typeof e == `object`) {
    let t = {};
    if ((`c` in e && e.c && (t.c = Ne(e.c)), `d` in e)) {
      let n = e?.d;
      (n?.b && (t.b = Object.fromEntries(Object.entries(n.b).map(([e, t]) => [e, Ne(t)]))),
        n?.t && (t.t = n.t));
    }
    return ke(e) ? { k: e.k, ...(e.v && { v: e.v }) } : t;
  }
  return e;
};
function Ne(e) {
  return Array.isArray(e) ? e.map(Me) : Me(e);
}
var Pe = (e) =>
    e.client.post({
      security: [
        { scheme: `bearer`, type: `http` },
        { scheme: `bearer`, type: `http` },
      ],
      url: `/v2/translate`,
      ...e,
      headers: { "Content-Type": `application/json`, ...e.headers },
    }),
  Fe = 3,
  Ie = 500,
  Le = 6e4,
  Re = new Set([`GET`, `HEAD`, `OPTIONS`, `PUT`, `DELETE`]),
  ze = 6e4;
function Be({ fetch: e = globalThis.fetch, timeoutMs: t = ze } = {}) {
  return async (n, r) => {
    if (t === !1) return e(n, r);
    let i = new Request(n, r),
      a = new AbortController(),
      o = () => a.abort(i.signal.reason);
    i.signal.aborted ? o() : i.signal.addEventListener(`abort`, o, { once: !0 });
    let s = Error(`Request timed out after ${t}ms`),
      c = setTimeout(() => a.abort(s), t);
    try {
      return await e(new Request(i, { signal: a.signal }), { signal: a.signal });
    } finally {
      (clearTimeout(c), i.signal.removeEventListener(`abort`, o));
    }
  };
}
var Ve = (e) => new Promise((t) => setTimeout(t, e));
function He(e) {
  if (!e) return;
  let t = Number(e.split(`,`)[0].split(`;`)[0].trim());
  return Number.isFinite(t) && t >= 0 ? t * 1e3 : void 0;
}
function Ue(e) {
  let t = He(e);
  if (t !== void 0) return t;
  if (!e) return;
  let n = Date.parse(e);
  return Number.isNaN(n) ? void 0 : Math.max(n - Date.now(), 0);
}
function We(e, t, n) {
  return e?.status === 429
    ? (Ue(e.headers.get(`Retry-After`)) ?? He(e.headers.get(`RateLimit-Reset`)) ?? Le)
    : Ie * (n === `linear` ? t + 1 : 2 ** t);
}
function Ge({ fetch: e = globalThis.fetch, retryPolicy: t = `exponential` } = {}) {
  return async (n, r) => {
    let i = new Request(n, r),
      a = t === `none` ? 0 : Fe,
      o = Re.has(i.method);
    for (let n = 0; n <= a; n++) {
      let r;
      try {
        r = await e(i.clone());
      } catch (e) {
        if (i.signal.aborted || n === a || !o) throw e;
      }
      if ((r && r.status !== 429 && (r.status < 500 || !o)) || (r && n === a)) return r;
      if (i.signal.aborted) {
        if (r) return r;
        throw i.signal.reason;
      }
      (r?.body?.cancel(), await Ve(We(r, n, t)));
    }
    throw Error(`Max retries exceeded`);
  };
}
var Ke = {
    bodySerializer: (e) => JSON.stringify(e, (e, t) => (typeof t == `bigint` ? t.toString() : t)),
  },
  qe = ({
    onRequest: e,
    onSseError: t,
    onSseEvent: n,
    responseTransformer: r,
    responseValidator: i,
    sseDefaultRetryDelay: a,
    sseMaxRetryAttempts: o,
    sseMaxRetryDelay: s,
    sseSleepFn: c,
    url: l,
    ...u
  }) => {
    let d,
      f = c ?? ((e) => new Promise((t) => setTimeout(t, e)));
    return {
      stream: (async function* () {
        let c = a ?? 3e3,
          p = 0,
          m = u.signal ?? new AbortController().signal;
        for (; !m.aborted;) {
          p++;
          let a = u.headers instanceof Headers ? u.headers : new Headers(u.headers);
          d !== void 0 && a.set(`Last-Event-ID`, d);
          try {
            let t = { redirect: `follow`, ...u, body: u.serializedBody, headers: a, signal: m },
              o = new Request(l, t);
            e && (o = await e(l, t));
            let s = await (u.fetch ?? globalThis.fetch)(o);
            if (!s.ok) throw Error(`SSE failed: ${s.status} ${s.statusText}`);
            if (!s.body) throw Error(`No body in SSE response`);
            let f = s.body.pipeThrough(new TextDecoderStream()).getReader(),
              p = ``,
              h = () => {
                try {
                  f.cancel();
                } catch {}
              };
            m.addEventListener(`abort`, h);
            try {
              for (;;) {
                let { done: e, value: t } = await f.read();
                if (e) break;
                p += t;
                let a = p.split(`

`);
                p = a.pop() ?? ``;
                for (let e of a) {
                  let t = e.split(`
`),
                    a = [],
                    o;
                  for (let e of t)
                    if (e.startsWith(`data:`)) a.push(e.replace(/^data:\s*/, ``));
                    else if (e.startsWith(`event:`)) o = e.replace(/^event:\s*/, ``);
                    else if (e.startsWith(`id:`)) d = e.replace(/^id:\s*/, ``);
                    else if (e.startsWith(`retry:`)) {
                      let t = Number.parseInt(e.replace(/^retry:\s*/, ``), 10);
                      Number.isNaN(t) || (c = t);
                    }
                  let s,
                    l = !1;
                  if (a.length) {
                    let e = a.join(`
`);
                    try {
                      ((s = JSON.parse(e)), (l = !0));
                    } catch {
                      s = e;
                    }
                  }
                  (l && (i && (await i(s)), r && (s = await r(s))),
                    n?.({ data: s, event: o, id: d, retry: c }),
                    a.length && (yield s));
                }
              }
            } finally {
              (m.removeEventListener(`abort`, h), f.releaseLock());
            }
            break;
          } catch (e) {
            if ((t?.(e), o !== void 0 && p >= o)) break;
            await f(Math.min(c * 2 ** (p - 1), s ?? 3e4));
          }
        }
      })(),
    };
  },
  Je = (e) => {
    switch (e) {
      case `label`:
        return `.`;
      case `matrix`:
        return `;`;
      case `simple`:
        return `,`;
      default:
        return `&`;
    }
  },
  Ye = (e) => {
    switch (e) {
      case `form`:
        return `,`;
      case `pipeDelimited`:
        return `|`;
      case `spaceDelimited`:
        return `%20`;
      default:
        return `,`;
    }
  },
  Xe = (e) => {
    switch (e) {
      case `label`:
        return `.`;
      case `matrix`:
        return `;`;
      case `simple`:
        return `,`;
      default:
        return `&`;
    }
  },
  Ze = ({ allowReserved: e, explode: t, name: n, style: r, value: i }) => {
    if (!t) {
      let t = (e ? i : i.map((e) => encodeURIComponent(e))).join(Ye(r));
      switch (r) {
        case `label`:
          return `.${t}`;
        case `matrix`:
          return `;${n}=${t}`;
        case `simple`:
          return t;
        default:
          return `${n}=${t}`;
      }
    }
    let a = Je(r),
      o = i
        .map((t) =>
          r === `label` || r === `simple`
            ? e
              ? t
              : encodeURIComponent(t)
            : O({ allowReserved: e, name: n, value: t }),
        )
        .join(a);
    return r === `label` || r === `matrix` ? a + o : o;
  },
  O = ({ allowReserved: e, name: t, value: n }) => {
    if (n == null) return ``;
    if (typeof n == `object`)
      throw Error(
        "Deeply-nested arrays/objects aren’t supported. Provide your own `querySerializer()` to handle these.",
      );
    return `${t}=${e ? n : encodeURIComponent(n)}`;
  },
  Qe = ({ allowReserved: e, explode: t, name: n, style: r, value: i, valueOnly: a }) => {
    if (i instanceof Date) return a ? i.toISOString() : `${n}=${i.toISOString()}`;
    if (r !== `deepObject` && !t) {
      let t = [];
      Object.entries(i).forEach(([n, r]) => {
        t = [...t, n, e ? r : encodeURIComponent(r)];
      });
      let a = t.join(`,`);
      switch (r) {
        case `form`:
          return `${n}=${a}`;
        case `label`:
          return `.${a}`;
        case `matrix`:
          return `;${n}=${a}`;
        default:
          return a;
      }
    }
    let o = Xe(r),
      s = Object.entries(i)
        .map(([t, i]) =>
          O({ allowReserved: e, name: r === `deepObject` ? `${n}[${t}]` : t, value: i }),
        )
        .join(o);
    return r === `label` || r === `matrix` ? o + s : s;
  },
  $e = /\{[^{}]+\}/g,
  et = ({ path: e, url: t }) => {
    let n = t,
      r = t.match($e);
    if (r)
      for (let t of r) {
        let r = !1,
          i = t.substring(1, t.length - 1),
          a = `simple`;
        (i.endsWith(`*`) && ((r = !0), (i = i.substring(0, i.length - 1))),
          i.startsWith(`.`)
            ? ((i = i.substring(1)), (a = `label`))
            : i.startsWith(`;`) && ((i = i.substring(1)), (a = `matrix`)));
        let o = e[i];
        if (o == null) continue;
        if (Array.isArray(o)) {
          n = n.replace(t, Ze({ explode: r, name: i, style: a, value: o }));
          continue;
        }
        if (typeof o == `object`) {
          n = n.replace(t, Qe({ explode: r, name: i, style: a, value: o, valueOnly: !0 }));
          continue;
        }
        if (a === `matrix`) {
          n = n.replace(t, `;${O({ name: i, value: o })}`);
          continue;
        }
        let s = encodeURIComponent(a === `label` ? `.${o}` : o);
        n = n.replace(t, s);
      }
    return n;
  },
  tt = ({ baseUrl: e, path: t, query: n, querySerializer: r, url: i }) => {
    let a = i.startsWith(`/`) ? i : `/${i}`,
      o = (e ?? ``) + a;
    t && (o = et({ path: t, url: o }));
    let s = n ? r(n) : ``;
    return (s.startsWith(`?`) && (s = s.substring(1)), s && (o += `?${s}`), o);
  };
function nt(e) {
  let t = e.body !== void 0;
  if (t && e.bodySerializer)
    return `serializedBody` in e
      ? e.serializedBody !== void 0 && e.serializedBody !== ``
        ? e.serializedBody
        : null
      : e.body === ``
        ? null
        : e.body;
  if (t) return e.body;
}
var rt = async (e, t) => {
    let n = typeof t == `function` ? await t(e) : t;
    if (n)
      return e.scheme === `bearer` ? `Bearer ${n}` : e.scheme === `basic` ? `Basic ${btoa(n)}` : n;
  },
  it =
    ({ parameters: e = {}, ...t } = {}) =>
    (n) => {
      let r = [];
      if (n && typeof n == `object`)
        for (let i in n) {
          let a = n[i];
          if (a == null) continue;
          let o = e[i] || t;
          if (Array.isArray(a)) {
            let e = Ze({
              allowReserved: o.allowReserved,
              explode: !0,
              name: i,
              style: `form`,
              value: a,
              ...o.array,
            });
            e && r.push(e);
          } else if (typeof a == `object`) {
            let e = Qe({
              allowReserved: o.allowReserved,
              explode: !0,
              name: i,
              style: `deepObject`,
              value: a,
              ...o.object,
            });
            e && r.push(e);
          } else {
            let e = O({ allowReserved: o.allowReserved, name: i, value: a });
            e && r.push(e);
          }
        }
      return r.join(`&`);
    },
  at = (e) => {
    if (!e) return `stream`;
    let t = e.split(`;`)[0]?.trim();
    if (t) {
      if (t.startsWith(`application/json`) || t.endsWith(`+json`)) return `json`;
      if (t === `multipart/form-data`) return `formData`;
      if ([`application/`, `audio/`, `image/`, `video/`].some((e) => t.startsWith(e)))
        return `blob`;
      if (t.startsWith(`text/`)) return `text`;
    }
  },
  ot = (e, t) =>
    t ? !!(e.headers.has(t) || e.query?.[t] || e.headers.get(`Cookie`)?.includes(`${t}=`)) : !1,
  st = async ({ security: e, ...t }) => {
    for (let n of e) {
      if (ot(t, n.name)) continue;
      let e = await rt(n, t.auth);
      if (!e) continue;
      let r = n.name ?? `Authorization`;
      switch (n.in) {
        case `query`:
          ((t.query ||= {}), (t.query[r] = e));
          break;
        case `cookie`:
          t.headers.append(`Cookie`, `${r}=${e}`);
          break;
        default:
          t.headers.set(r, e);
      }
    }
  },
  ct = (e) =>
    tt({
      baseUrl: e.baseUrl,
      path: e.path,
      query: e.query,
      querySerializer:
        typeof e.querySerializer == `function` ? e.querySerializer : it(e.querySerializer),
      url: e.url,
    }),
  lt = (e, t) => {
    let n = { ...e, ...t };
    return (
      n.baseUrl?.endsWith(`/`) && (n.baseUrl = n.baseUrl.substring(0, n.baseUrl.length - 1)),
      (n.headers = dt(e.headers, t.headers)),
      n
    );
  },
  ut = (e) => {
    let t = [];
    return (
      e.forEach((e, n) => {
        t.push([n, e]);
      }),
      t
    );
  },
  dt = (...e) => {
    let t = new Headers();
    for (let n of e) {
      if (!n) continue;
      let e = n instanceof Headers ? ut(n) : Object.entries(n);
      for (let [n, r] of e)
        if (r === null) t.delete(n);
        else if (Array.isArray(r)) for (let e of r) t.append(n, e);
        else r !== void 0 && t.set(n, typeof r == `object` ? JSON.stringify(r) : r);
    }
    return t;
  },
  ft = class {
    fns = [];
    clear() {
      this.fns = [];
    }
    eject(e) {
      let t = this.getInterceptorIndex(e);
      this.fns[t] && (this.fns[t] = null);
    }
    exists(e) {
      let t = this.getInterceptorIndex(e);
      return !!this.fns[t];
    }
    getInterceptorIndex(e) {
      return typeof e == `number` ? (this.fns[e] ? e : -1) : this.fns.indexOf(e);
    }
    update(e, t) {
      let n = this.getInterceptorIndex(e);
      return this.fns[n] ? ((this.fns[n] = t), e) : !1;
    }
    use(e) {
      return (this.fns.push(e), this.fns.length - 1);
    }
  },
  pt = () => ({ error: new ft(), request: new ft(), response: new ft() }),
  mt = it({
    allowReserved: !1,
    array: { explode: !0, style: `form` },
    object: { explode: !0, style: `deepObject` },
  }),
  ht = { "Content-Type": `application/json` },
  gt = (e = {}) => ({ ...Ke, headers: ht, parseAs: `auto`, querySerializer: mt, ...e }),
  _t = (e = {}) => {
    let t = lt(gt(), e),
      n = () => ({ ...t }),
      r = (e) => ((t = lt(t, e)), n()),
      i = pt(),
      a = async (e) => {
        let n = {
          ...t,
          ...e,
          fetch: e.fetch ?? t.fetch ?? globalThis.fetch,
          headers: dt(t.headers, e.headers),
          serializedBody: void 0,
        };
        return (
          n.security && (await st({ ...n, security: n.security })),
          n.requestValidator && (await n.requestValidator(n)),
          n.body !== void 0 && n.bodySerializer && (n.serializedBody = n.bodySerializer(n.body)),
          (n.body === void 0 || n.serializedBody === ``) && n.headers.delete(`Content-Type`),
          { opts: n, url: ct(n) }
        );
      },
      o = async (e) => {
        let { opts: t, url: n } = await a(e),
          r = { redirect: `follow`, ...t, body: nt(t) },
          o = new Request(n, r);
        for (let e of i.request.fns) e && (o = await e(o, t));
        let s = t.fetch,
          c;
        try {
          c = await s(o);
        } catch (e) {
          let n = e;
          for (let r of i.error.fns) r && (n = await r(e, void 0, o, t));
          if (((n ||= {}), t.throwOnError)) throw n;
          return t.responseStyle === `data` ? void 0 : { error: n, request: o, response: void 0 };
        }
        for (let e of i.response.fns) e && (c = await e(c, o, t));
        let l = { request: o, response: c };
        if (c.ok) {
          let e = (t.parseAs === `auto` ? at(c.headers.get(`Content-Type`)) : t.parseAs) ?? `json`;
          if (c.status === 204 || c.headers.get(`Content-Length`) === `0`) {
            let n;
            switch (e) {
              case `arrayBuffer`:
              case `blob`:
              case `text`:
                n = await c[e]();
                break;
              case `formData`:
                n = new FormData();
                break;
              case `stream`:
                n = c.body;
                break;
              default:
                n = {};
            }
            return t.responseStyle === `data` ? n : { data: n, ...l };
          }
          let n;
          switch (e) {
            case `arrayBuffer`:
            case `blob`:
            case `formData`:
            case `json`:
            case `text`:
              n = await c[e]();
              break;
            case `stream`:
              return t.responseStyle === `data` ? c.body : { data: c.body, ...l };
          }
          return (
            e === `json` &&
              (t.responseValidator && (await t.responseValidator(n)),
              t.responseTransformer && (n = await t.responseTransformer(n))),
            t.responseStyle === `data` ? n : { data: n, ...l }
          );
        }
        let u = await c.text(),
          d;
        try {
          d = JSON.parse(u);
        } catch {}
        let f = d ?? u,
          p = f;
        for (let e of i.error.fns) e && (p = await e(f, c, o, t));
        if (((p ||= {}), t.throwOnError)) throw p;
        return t.responseStyle === `data` ? void 0 : { error: p, ...l };
      },
      s = (e) => (t) => o({ ...t, method: e }),
      c = (e) => async (t) => {
        let { opts: n, url: r } = await a(t);
        return qe({
          ...n,
          body: n.body,
          headers: n.headers,
          method: e,
          onRequest: async (e, t) => {
            let r = new Request(e, t);
            for (let e of i.request.fns) e && (r = await e(r, n));
            return r;
          },
          url: r,
        });
      };
    return {
      buildUrl: ct,
      connect: s(`CONNECT`),
      delete: s(`DELETE`),
      get: s(`GET`),
      getConfig: n,
      head: s(`HEAD`),
      interceptors: i,
      options: s(`OPTIONS`),
      patch: s(`PATCH`),
      post: s(`POST`),
      put: s(`PUT`),
      request: o,
      setConfig: r,
      sse: {
        connect: c(`CONNECT`),
        delete: c(`DELETE`),
        get: c(`GET`),
        head: c(`HEAD`),
        options: c(`OPTIONS`),
        patch: c(`PATCH`),
        post: c(`POST`),
        put: c(`PUT`),
        trace: c(`TRACE`),
      },
      trace: s(`TRACE`),
    };
  },
  vt = {
    "2025_01_01_V0": `2025-01-01.v0`,
    "2025_11_03_V1": `2025-11-03.v1`,
    "2026_02_18_V1": `2026-02-18.v1`,
    "2026_03_06_V1": `2026-03-06.v1`,
  },
  yt = {
    ANTHROPIC: `ANTHROPIC`,
    OPENAI: `OPENAI`,
    XAI: `XAI`,
    GOOGLE: `GOOGLE`,
    HYPERCLOVA: `HYPERCLOVA`,
  },
  bt = class e extends Error {
    code;
    message;
    constructor(e, t, n) {
      (super(e), (this.name = `ApiError`), (this.code = t), (this.message = n));
    }
    static fromResponse(t, n) {
      let r = xt(t, n) || n.statusText || `HTTP ${n.status}`;
      return new e(r, n.status, r);
    }
  };
function xt(e, t) {
  if (typeof e == `string`) {
    let n = t.headers.get(`content-type`) ?? ``;
    return /^text\/html/i.test(n) ? void 0 : e;
  }
  if (typeof e == `object` && e && `error` in e)
    return typeof e.error == `string` ? e.error : void 0;
}
var St = Object.values(vt).pop();
function Ct(e, t) {
  return async (n, r) => {
    let i = new Request(n, r);
    if (i.headers.has(`Authorization`)) return e(i);
    i.headers.set(`Authorization`, `Bearer ${await t.getAccessToken()}`);
    let a = await e(i.clone());
    if (a.status !== 401) return a;
    let o = await t.refreshAccessToken();
    return o ? (await a.body?.cancel(), i.headers.set(`Authorization`, `Bearer ${o}`), e(i)) : a;
  };
}
function wt(e) {
  let t = new Headers({ "gt-api-version": e.apiVersion ?? St });
  (e.apiKey && t.set(`Authorization`, `Bearer ${e.apiKey}`),
    e.projectId && t.set(`gt-project-id`, e.projectId));
  let n = Ge({ fetch: Be({ fetch: e.fetch, timeoutMs: e.timeoutMs }), retryPolicy: e.retryPolicy }),
    r = _t({
      baseUrl: e.baseUrl,
      fetch: e.apiKey || !e.userTokenProvider ? n : Ct(n, e.userTokenProvider),
      headers: t,
    });
  return (
    r.interceptors.error.use((e, t, n, r) => (r.throwOnError && t ? bt.fromResponse(e, t) : e)), r
  );
}
var Tt = (e) => `generaltranslation Formatting Error: Invalid cutoff style: ${e}.`,
  Et = `DEFAULT_TERMINATOR_KEY`,
  Dt = {
    ellipsis: {
      fr: { terminator: `…`, separator: ` ` },
      zh: { terminator: `……`, separator: void 0 },
      ja: { terminator: `……`, separator: void 0 },
      [Et]: { terminator: `…`, separator: void 0 },
    },
    none: { [Et]: { terminator: void 0, separator: void 0 } },
  },
  Ot = class e {
    static resolveLocale(e) {
      try {
        let t = e ? (Array.isArray(e) ? e.map(String) : [String(e)]) : [`en`],
          [n] = Intl.getCanonicalLocales(t);
        return n ?? `en`;
      } catch {
        return `en`;
      }
    }
    constructor(t, n = {}) {
      this.locale = e.resolveLocale(t);
      let r = n.style ?? `ellipsis`;
      if (!Dt[r]) throw Error(Tt(r));
      let i =
          n.maxChars === void 0
            ? void 0
            : Dt[r][new Intl.Locale(this.locale).language] || Dt[r].DEFAULT_TERMINATOR_KEY,
        a = n.terminator ?? i?.terminator,
        o = a == null ? void 0 : (n.separator ?? i?.separator);
      ((this.additionLength = (a?.length ?? 0) + (o?.length ?? 0)),
        n.maxChars !== void 0 &&
          Math.abs(n.maxChars) < this.additionLength &&
          ((a = void 0), (o = void 0)),
        (this.options = {
          maxChars: n.maxChars,
          style: n.maxChars === void 0 ? void 0 : r,
          terminator: a,
          separator: o,
        }));
    }
    format(e) {
      return this.formatToParts(e).join(``);
    }
    formatToParts(e) {
      let { maxChars: t, terminator: n, separator: r } = this.options,
        i =
          t === void 0 || Math.abs(t) >= e.length
            ? t
            : t >= 0
              ? Math.max(0, t - this.additionLength)
              : Math.min(0, t + this.additionLength),
        a = i !== void 0 && i > -1 ? e.slice(0, i) : e.slice(i);
      return t == null || i == null || i === 0 || n == null || e.length <= Math.abs(t)
        ? [a]
        : i > 0
          ? r == null
            ? [a, n]
            : [a, r, n]
          : r == null
            ? [n, a]
            : [n, r, a];
    }
    resolvedOptions() {
      return this.options;
    }
  },
  kt = {
    Collator: Intl.Collator,
    DateTimeFormat: Intl.DateTimeFormat,
    DisplayNames: Intl.DisplayNames,
    ListFormat: Intl.ListFormat,
    Locale: Intl.Locale,
    NumberFormat: Intl.NumberFormat,
    PluralRules: Intl.PluralRules,
    RelativeTimeFormat: Intl.RelativeTimeFormat,
    Segmenter: Intl.Segmenter,
    CutoffFormat: Ot,
  },
  k = new (class {
    constructor() {
      this.cache = {};
    }
    generateKey(e, t = {}) {
      return `${e ? (Array.isArray(e) ? e.map((e) => String(e)).join(`,`) : String(e)) : `undefined`}:${t ? JSON.stringify(t, Object.keys(t).sort()) : `{}`}`;
    }
    get(e, ...t) {
      let [n = `en`, r = {}] = t,
        i = this.generateKey(n, r),
        a = this.cache[e];
      a === void 0 && ((a = {}), (this.cache[e] = a));
      let o = a[i];
      return (o === void 0 && ((o = new kt[e](...t)), (a[i] = o)), o);
    }
  })(),
  A = {
    literal: 0,
    argument: 1,
    number: 2,
    date: 3,
    time: 4,
    select: 5,
    plural: 6,
    pound: 7,
    tag: 8,
  },
  j = { number: 0, dateTime: 1 },
  At = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/,
  jt = /^@+(\+|#+)?[rs]?$/,
  Mt = /^(?:(?:\+|#+)[rs]?|[rs])$/,
  Nt = /(\*)(0+)|(#+)(0+)|(0+)/g,
  Pt = /[\t-\r \x85\u200E\u200F\u2028\u2029]+/u,
  Ft =
    /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F|[abB]{1,5}|[hHkK]{1,2}|w{1,2}|W|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g,
  It = {
    floor: `floor`,
    ceiling: `ceil`,
    down: `trunc`,
    up: `expand`,
    "half-even": `halfEven`,
    "half-down": `halfTrunc`,
    "half-up": `halfExpand`,
  },
  Lt = { h: `h12`, H: `h23`, K: `h11`, k: `h24` };
function Rt(e) {
  let t = e.split(Pt).filter(Boolean);
  if (t.length === 0) throw SyntaxError(`Number skeleton cannot be empty.`);
  return t.map((e) => {
    let [t, ...n] = e.split(`/`);
    if (n.some((e) => e.length === 0)) throw SyntaxError(`Invalid number skeleton token: ${e}.`);
    return { stem: t, options: n };
  });
}
function zt(e) {
  let t = {};
  for (let n of e) {
    if (!n.stem) throw SyntaxError(`Number skeleton token stem cannot be empty.`);
    let e = n.options[0];
    switch (n.stem) {
      case `percent`:
      case `%`:
        t.style = `percent`;
        continue;
      case `%x100`:
        ((t.style = `percent`), (t.scale = 100));
        continue;
      case `currency`:
        ((t.style = `currency`), (t.currency = e));
        continue;
      case `group-off`:
      case `,_`:
        t.useGrouping = !1;
        continue;
      case `group-auto`:
      case `group-min2`:
      case `group-on-aligned`:
      case `,!`:
        continue;
      case `precision-integer`:
      case `.`:
        t.maximumFractionDigits = 0;
        continue;
      case `measure-unit`:
      case `unit`:
        (Bt(n), (t.style = `unit`), (t.unit = e.replace(/^(.*?)-/, ``)));
        continue;
      case `compact-short`:
      case `K`:
        ((t.notation = `compact`), (t.compactDisplay = `short`));
        continue;
      case `compact-long`:
      case `KK`:
        ((t.notation = `compact`), (t.compactDisplay = `long`));
        continue;
      case `scientific`:
      case `engineering`:
        t.notation = n.stem;
        for (let e of n.options) Vt(t, e);
        continue;
      case `notation-simple`:
        t.notation = `standard`;
        continue;
      case `unit-width-narrow`:
        ((t.currencyDisplay = `narrowSymbol`), (t.unitDisplay = `narrow`));
        continue;
      case `unit-width-short`:
        ((t.currencyDisplay = `code`), (t.unitDisplay = `short`));
        continue;
      case `unit-width-full-name`:
        ((t.currencyDisplay = `name`), (t.unitDisplay = `long`));
        continue;
      case `unit-width-iso-code`:
        t.currencyDisplay = `symbol`;
        continue;
      case `scale`:
        t.scale = parseFloat(e ?? ``);
        continue;
      case `integer-width`:
        if ((Bt(n), n.options.length > 1))
          throw RangeError(`integer-width stems only accept a single optional option`);
        Ut(t, e);
        continue;
    }
    if (n.stem.slice(0, 14) === `rounding-mode-`) {
      let e = It[n.stem.slice(14)];
      typeof e == `string` && (t.roundingMode = e);
    } else if (/^0+$/u.test(n.stem)) t.minimumIntegerDigits = n.stem.length;
    else if (!Wt(t, n)) {
      if (jt.test(n.stem)) Object.assign(t, Gt(n.stem));
      else {
        if (Mt.test(n.stem)) throw SyntaxError(`Significant precision must start with @.`);
        Vt(t, n.stem) || Ht(t, n.stem);
      }
    }
  }
  return t;
}
function Bt(e) {
  if (!e.options[0]) throw SyntaxError(`${e.stem} requires an option.`);
}
function Vt(e, t) {
  switch (t) {
    case `sign-auto`:
      return ((e.signDisplay = `auto`), !0);
    case `sign-accounting`:
    case `()`:
      return ((e.currencySign = `accounting`), !0);
    case `sign-always`:
    case `+!`:
      return ((e.signDisplay = `always`), !0);
    case `sign-accounting-always`:
    case `()!`:
      return ((e.signDisplay = `always`), (e.currencySign = `accounting`), !0);
    case `sign-except-zero`:
    case `+?`:
      return ((e.signDisplay = `exceptZero`), !0);
    case `sign-accounting-except-zero`:
    case `()?`:
      return ((e.signDisplay = `exceptZero`), (e.currencySign = `accounting`), !0);
    case `sign-never`:
    case `+_`:
      return ((e.signDisplay = `never`), !0);
    default:
      return !1;
  }
}
function Ht(e, t) {
  if (t[0] !== `E`) return !1;
  let n = /^(E{1,2})(\+!|\+\?)?(0+)$/u.exec(t);
  if (!n) throw SyntaxError(`Malformed concise eng/scientific notation`);
  return (
    (e.notation = n[1] === `EE` ? `engineering` : `scientific`),
    n[2] && Vt(e, n[2]),
    (e.minimumIntegerDigits = n[3].length),
    !0
  );
}
function Ut(e, t) {
  t.replace(Nt, (t, n, r, i, a, o) => {
    if (n && r) e.minimumIntegerDigits = r.length;
    else if (i && a) throw Error(`We currently do not support maximum integer digits`);
    else if (o) throw Error(`We currently do not support exact integer digits`);
    return ``;
  });
}
function Wt(e, t) {
  let n = At.exec(t.stem);
  if (!n) return !1;
  if (t.options.length > 1) throw SyntaxError(`Fraction precision accepts at most one option.`);
  let [, r, i, a, o, s] = n;
  return (
    i === `*`
      ? (e.minimumFractionDigits = r.length)
      : a
        ? (e.maximumFractionDigits = a.length)
        : o && s
          ? ((e.minimumFractionDigits = o.length), (e.maximumFractionDigits = o.length + s.length))
          : ((e.minimumFractionDigits = r.length), (e.maximumFractionDigits = r.length)),
    t.options[0] === `w`
      ? (e.trailingZeroDisplay = `stripIfInteger`)
      : t.options[0] && Object.assign(e, Gt(t.options[0])),
    !0
  );
}
function Gt(e) {
  let t = {};
  if (
    (e.endsWith(`r`) && (t.roundingPriority = `morePrecision`),
    e.endsWith(`s`) && (t.roundingPriority = `lessPrecision`),
    Mt.test(e))
  )
    throw SyntaxError(`Significant precision must start with @.`);
  if (!jt.test(e)) return t;
  let n = e.replace(/[rs]$/u, ``),
    r = n.match(/^@+/u)?.[0] ?? ``,
    i = n.slice(r.length);
  return (
    r && (t.minimumSignificantDigits = r.length),
    i === `+` ||
      (i[0] === `#`
        ? (t.maximumSignificantDigits = r.length + i.length)
        : r && (t.maximumSignificantDigits = r.length)),
    t
  );
}
function Kt(e) {
  let t = {};
  for (let [n] of e.matchAll(Ft)) {
    let e = n.length;
    switch (n[0]) {
      case `G`:
        t.era = e === 4 ? `long` : e === 5 ? `narrow` : `short`;
        break;
      case `y`:
        t.year = e === 2 ? `2-digit` : `numeric`;
        break;
      case `M`:
      case `L`:
        t.month = [`numeric`, `2-digit`, `short`, `long`, `narrow`][e - 1];
        break;
      case `d`:
        t.day = e === 2 ? `2-digit` : `numeric`;
        break;
      case `E`:
        t.weekday = e === 4 ? `long` : e === 5 ? `narrow` : `short`;
        break;
      case `e`:
      case `c`:
        if (e < 4) throw Yt(n, `weekday`);
        t.weekday = [`short`, `long`, `narrow`, `short`][e - 4];
        break;
      case `a`:
        t.hour12 = !0;
        break;
      case `h`:
      case `H`:
      case `K`:
      case `k`:
        ((t.hourCycle = Lt[n[0]]), (t.hour = e === 2 ? `2-digit` : `numeric`));
        break;
      case `m`:
        t.minute = e === 2 ? `2-digit` : `numeric`;
        break;
      case `s`:
        t.second = e === 2 ? `2-digit` : `numeric`;
        break;
      case `z`:
        t.timeZoneName = e < 4 ? `short` : `long`;
        break;
      default:
        throw Yt(n, `date/time`);
    }
  }
  return t;
}
function qt(e, t) {
  if (!t || !/[jJ]/u.test(e)) return e;
  let n = Jt(t),
    r = ``;
  for (let t = 0; t < e.length; t += 1) {
    let i = e[t];
    if (i === `j`) {
      let a = 0;
      for (; e[t + 1] === i;) ((a += 1), (t += 1));
      let o = 1 + (a & 1),
        s = n === `H` || n === `k` ? 0 : a < 2 ? 1 : 3 + (a >> 1);
      r = n.repeat(o) + r + `a`.repeat(s);
    } else r += i === `J` ? `H` : i;
  }
  return r;
}
function Jt(e) {
  let t = e;
  switch (
    t.hourCycle ??
    t.hourCycles?.[0] ??
    new Intl.DateTimeFormat(e.toString(), { hour: `numeric` }).resolvedOptions().hourCycle
  ) {
    case `h11`:
      return `K`;
    case `h12`:
      return `h`;
    case `h24`:
      return `k`;
    default:
      return `H`;
  }
}
function Yt(e, t) {
  return RangeError(`Unsupported ${t} skeleton field: ${e}.`);
}
var Xt = /^[A-Za-z]$/u,
  Zt =
    /^[-.0-9_A-Za-z\u00B7\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u037D\u037F-\u1FFF\u200C-\u200D\u203F-\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u{10000}-\u{EFFFF}]$/u;
function M(e) {
  return Xt.test(e ?? ``);
}
function Qt(e) {
  return Zt.test(e);
}
var $t = /[\t-\r \x85\u200E\u200F\u2028\u2029]/u,
  en =
    /[\t-\r \x85\xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\x21-\x2F\x3A-\x40\x5B-\x5E\x60\x7B-\x7E\xA1-\xA7\xA9\xAB\xAC\xAE\xB0\xB1\xB6\xBB\xBF\xD7\xF7\u2010-\u2027\u2030-\u203E\u2041-\u2053\u2055-\u205E\u2190-\u245F\u2500-\u2775\u2794-\u2BFF\u2E00-\u2E7F\u3001-\u3003\u3008-\u3020\u3030\uFD3E-\uFD3F\uFE45-\uFE46]/u,
  tn = class {
    constructor(e, t) {
      ((this.message = e), (this.options = t), (this.index = 0));
    }
    parse() {
      return this.parseMessage(!1, !1, !1);
    }
    parseMessage(e, t, n) {
      let r = [];
      for (; !this.atEnd();) {
        let i = this.current();
        if (i === `{`) r.push(this.parseArgument(n));
        else if (i === `}` && e) break;
        else if (i === `#` && t) {
          let e = this.index;
          ((this.index += 1), r.push(this.withLocation({ type: A.pound }, e, this.index)));
        } else if (i === `<` && !this.options.ignoreTag && this.peek() === `/`) {
          if (n) break;
          this.fail(`UNMATCHED_CLOSING_TAG`);
        } else
          i === `<` && !this.options.ignoreTag && M(this.peek())
            ? r.push(this.parseTag(t))
            : r.push(this.parseLiteral(e, t));
      }
      return r;
    }
    parseLiteral(e, t) {
      let n = this.index,
        r = ``;
      for (; !this.atEnd();) {
        let n = this.tryParseQuote(t);
        if (n !== null) {
          r += n;
          continue;
        }
        let i = this.current();
        if (
          i === `{` ||
          (i === `}` && e) ||
          (i === `#` && t) ||
          (i === `<` && !this.options.ignoreTag && (M(this.peek()) || this.peek() === `/`))
        )
          break;
        ((r += i), (this.index += i.length));
      }
      return this.withLocation({ type: A.literal, value: r }, n, this.index);
    }
    tryParseQuote(e) {
      if (this.current() !== `'`) return null;
      let t = this.peek();
      if (t === `'`) return ((this.index += 2), `'`);
      if (!`{}<>`.includes(t) && (t !== `#` || !e)) return null;
      this.index += 1;
      let n = ``;
      for (; !this.atEnd();) {
        let e = this.current();
        if (e === `'`) {
          if (this.peek() === `'`) {
            ((n += `'`), (this.index += 2));
            continue;
          }
          this.index += 1;
          break;
        }
        ((n += e), (this.index += e.length));
      }
      return n;
    }
    parseTag(e) {
      let t = this.index;
      this.index += 1;
      let n = this.readTagName();
      if ((this.skipSpace(), this.consume(`/>`)))
        return this.withLocation({ type: A.literal, value: `<${n}/>` }, t, this.index);
      this.consume(`>`) || this.fail(`INVALID_TAG`, t);
      let r = this.parseMessage(!0, e, !0),
        i = this.index;
      this.consume(`</`) || this.fail(`UNCLOSED_TAG`, t);
      let a = this.index;
      return (
        M(this.current()) || this.failAt(`INVALID_TAG`, i, this.index),
        this.readTagName() !== n && this.fail(`UNMATCHED_CLOSING_TAG`, a),
        this.skipSpace(),
        this.consume(`>`) || this.failAt(`INVALID_TAG`, i, this.index),
        this.withLocation({ type: A.tag, value: n, children: r }, t, this.index)
      );
    }
    readTagName() {
      let e = this.index;
      for (
        M(this.current()) || this.fail(`INVALID_TAG`, e), this.index += 1;
        !this.atEnd() && Qt(this.current());
      )
        this.index += this.current().length;
      return this.message.slice(e, this.index);
    }
    parseArgument(e) {
      let t = this.index;
      ((this.index += 1),
        this.skipSpace(),
        this.atEnd() && this.fail(`EXPECT_ARGUMENT_CLOSING_BRACE`, t),
        this.current() === `}` && ((this.index += 1), this.fail(`EMPTY_ARGUMENT`, t)));
      let n = this.readIdentifier();
      if ((n || this.fail(`MALFORMED_ARGUMENT`, t), this.skipSpace(), this.consume(`}`)))
        return this.withLocation({ type: A.argument, value: n }, t, this.index);
      (this.atEnd() && this.fail(`EXPECT_ARGUMENT_CLOSING_BRACE`, t),
        this.consume(`,`) || this.fail(`MALFORMED_ARGUMENT`, t),
        this.skipSpace(),
        this.atEnd() && this.fail(`EXPECT_ARGUMENT_CLOSING_BRACE`, t));
      let r = this.index,
        i = this.readIdentifier(),
        a = this.index;
      switch ((i || this.fail(`EXPECT_ARGUMENT_TYPE`, r), i)) {
        case `number`:
        case `date`:
        case `time`:
          return this.parseSimpleArgument(t, n, i);
        case `plural`:
        case `selectordinal`:
        case `select`:
          return this.parseChoiceArgument(t, n, i, a, e);
        default:
          this.fail(`INVALID_ARGUMENT_TYPE`, r);
      }
    }
    parseSimpleArgument(e, t, n) {
      this.skipSpace();
      let r = null,
        i,
        a = 0,
        o = 0;
      if (
        (this.consume(`,`) &&
          (this.skipSpace(),
          (a = this.index),
          (i = this.readSimpleStyle().replace(/\s+$/u, ``)),
          i || this.fail(`EXPECT_ARGUMENT_STYLE`),
          (o = this.index)),
        this.consume(`}`) || this.fail(`EXPECT_ARGUMENT_CLOSING_BRACE`, e),
        i)
      ) {
        if (i.slice(0, 2) === `::`) {
          let t = i.slice(2).replace(/^\s+/u, ``),
            s = this.location(a, o);
          if (n === `number`) {
            let e;
            try {
              e = Rt(t);
            } catch {
              this.failAt(`INVALID_NUMBER_SKELETON`, a, o);
            }
            r = {
              type: j.number,
              tokens: e,
              ...(s ? { location: s } : {}),
              parsedOptions: this.options.shouldParseSkeletons ? zt(e) : {},
            };
          } else {
            t || this.failAt(`EXPECT_DATE_TIME_SKELETON`, e, this.index);
            let n = qt(t, this.options.locale);
            r = {
              type: j.dateTime,
              pattern: n,
              ...(s ? { location: s } : {}),
              parsedOptions: this.options.shouldParseSkeletons ? Kt(n) : {},
            };
          }
        } else r = i;
      }
      let s = n === `number` ? A.number : n === `date` ? A.date : A.time;
      return this.withLocation({ type: s, value: t, style: r }, e, this.index);
    }
    readSimpleStyle() {
      let e = this.index;
      for (; !this.atEnd();) {
        let e = this.current();
        if (e === `'`) {
          this.index += 1;
          let e = this.index;
          for (; !this.atEnd() && this.current() !== `'`;) this.index += this.current().length;
          (this.atEnd() && this.fail(`UNCLOSED_QUOTE_IN_ARGUMENT_STYLE`, e), (this.index += 1));
        } else if (e === `}`) break;
        else this.index += e.length;
      }
      return this.message.slice(e, this.index);
    }
    parseChoiceArgument(e, t, n, r, i) {
      (this.skipSpace(),
        this.consume(`,`) || this.failAt(`EXPECT_SELECT_ARGUMENT_OPTIONS`, r, r),
        this.skipSpace());
      let a = 0,
        o = this.index,
        s = this.readIdentifier();
      n !== `select` &&
        s === `offset` &&
        (this.consume(`:`) || this.fail(`EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE`),
        this.skipSpace(),
        (a = Number(
          this.readIntegerToken(
            `EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE`,
            `INVALID_PLURAL_ARGUMENT_OFFSET_VALUE`,
          ),
        )),
        this.skipSpace(),
        (s = this.readIdentifier()));
      let c = Object.create(null),
        l = !1,
        u = o;
      for (; s || (n !== `select` && this.current() === `=`);) {
        (!s &&
          this.consume(`=`) &&
          (s = `=${this.readIntegerToken(`EXPECT_PLURAL_ARGUMENT_SELECTOR`, `INVALID_PLURAL_ARGUMENT_SELECTOR`)}`),
          s in c &&
            this.failAt(
              n === `select`
                ? `DUPLICATE_SELECT_ARGUMENT_SELECTOR`
                : `DUPLICATE_PLURAL_ARGUMENT_SELECTOR`,
              u,
              this.index,
            ),
          this.skipSpace());
        let e = this.index;
        this.consume(`{`) ||
          this.fail(
            n === `select`
              ? `EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT`
              : `EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT`,
          );
        let t = this.parseMessage(!0, n !== `select`, i);
        this.consume(`}`) || this.fail(`EXPECT_ARGUMENT_CLOSING_BRACE`, e);
        let r = this.location(e, this.index);
        ((c[s] = { value: t, ...(r ? { location: r } : {}) }),
          (l = !0),
          this.skipSpace(),
          (u = this.index),
          (s = this.readIdentifier()));
      }
      return (
        l ||
          this.fail(
            n === `select` ? `EXPECT_SELECT_ARGUMENT_SELECTOR` : `EXPECT_PLURAL_ARGUMENT_SELECTOR`,
          ),
        this.options.requiresOtherClause && !(`other` in c) && this.fail(`MISSING_OTHER_CLAUSE`, u),
        this.consume(`}`) || this.fail(`EXPECT_ARGUMENT_CLOSING_BRACE`, e),
        Object.setPrototypeOf(c, Object.prototype),
        n === `select`
          ? this.withLocation({ type: A.select, value: t, options: c }, e, this.index)
          : this.withLocation(
              {
                type: A.plural,
                value: t,
                options: c,
                offset: a,
                pluralType: n === `plural` ? `cardinal` : `ordinal`,
              },
              e,
              this.index,
            )
      );
    }
    readIntegerToken(e, t) {
      let n = this.index;
      (this.current() === `+` || this.current() === `-`) && (this.index += 1);
      let r = this.index;
      for (; /\d/u.test(this.current());) this.index += 1;
      r === this.index && this.fail(e, n);
      let i = this.message.slice(n, this.index);
      return (Math.abs(Number(i)) > 9007199254740991 && this.fail(t, n), i);
    }
    readIdentifier() {
      let e = this.index;
      for (; !this.atEnd() && !en.test(this.current());) this.index += this.current().length;
      return this.message.slice(e, this.index);
    }
    skipSpace() {
      for (; !this.atEnd() && $t.test(this.current());) this.index += this.current().length;
    }
    consume(e) {
      return (
        this.message.slice(this.index, this.index + e.length) === e &&
        ((this.index += e.length), !0)
      );
    }
    current() {
      return rn(this.message, this.index);
    }
    peek() {
      let e = this.current();
      return rn(this.message, this.index + e.length);
    }
    atEnd() {
      return this.index >= this.message.length;
    }
    withLocation(e, t, n) {
      let r = this.location(t, n);
      return r ? { ...e, location: r } : e;
    }
    location(e, t) {
      if (this.options.captureLocation) return { start: this.position(e), end: this.position(t) };
    }
    position(e) {
      let t = (this.positions ??= nn(this.message));
      return { offset: e, line: t[0][e], column: t[1][e] };
    }
    fail(e, t = this.index) {
      return this.failAt(e, t, Math.max(t, this.index));
    }
    failAt(e, t, n) {
      let r = SyntaxError(e);
      throw (
        (r.location = { start: this.position(t), end: this.position(n) }),
        (r.originalMessage = this.message),
        r
      );
    }
  };
function nn(e) {
  let t = new Uint32Array(e.length + 1),
    n = new Uint32Array(e.length + 1),
    r = 0,
    i = 1,
    a = 1;
  for (; r < e.length;) {
    let o = rn(e, r);
    ((t[r] = i),
      (n[r] = a),
      o.length === 2 && ((t[r + 1] = i), (n[r + 1] = a + 1)),
      (r += o.length),
      o ===
      `
`
        ? ((i += 1), (a = 1))
        : (a += 1));
  }
  return ((t[r] = i), (n[r] = a), [t, n]);
}
function rn(e, t) {
  if (t >= e.length) return `\0`;
  let n = e.charCodeAt(t);
  if (n < 55296 || n > 56319 || t + 1 >= e.length) return e.charAt(t);
  let r = e.charCodeAt(t + 1);
  return r >= 56320 && r <= 57343 ? e.slice(t, t + 2) : e.charAt(t);
}
function an(e, t = {}) {
  return new tn(e, { shouldParseSkeletons: !0, requiresOtherClause: !0, ...t }).parse();
}
var on = {
    integer: { maximumFractionDigits: 0 },
    currency: { style: `currency` },
    percent: { style: `percent` },
  },
  sn = {
    short: { month: `numeric`, day: `numeric`, year: `2-digit` },
    medium: { month: `short`, day: `numeric`, year: `numeric` },
    long: { month: `long`, day: `numeric`, year: `numeric` },
    full: { weekday: `long`, month: `long`, day: `numeric`, year: `numeric` },
  },
  cn = { hour: `numeric`, minute: `numeric`, second: `numeric`, timeZoneName: `short` },
  ln = {
    short: { hour: `numeric`, minute: `numeric` },
    medium: { hour: `numeric`, minute: `numeric`, second: `numeric` },
    long: cn,
    full: cn,
  };
function un(e, t = `en`, n = {}) {
  let r = N(an(e, { locale: bn(t) }), { message: e, locales: t, variables: n });
  return r.length === 1 ? r[0] : r.length ? r : ``;
}
function N(e, t, n) {
  let r = [],
    i = (e) => {
      let t = r[r.length - 1];
      typeof t == `string` && typeof e == `string` ? (r[r.length - 1] = t + e) : r.push(e);
    };
  for (let r of e)
    switch (r.type) {
      case A.literal:
        i(r.value);
        break;
      case A.pound:
        n !== void 0 && i(fn(t).format(n));
        break;
      case A.argument: {
        let e = P(t.variables, r.value);
        i(typeof e == `string` || typeof e == `number` ? String(e) : e || ``);
        break;
      }
      case A.number: {
        let e = P(t.variables, r.value),
          { scale: n, ...a } =
            typeof r.style == `string`
              ? (on[r.style] ?? {})
              : r.style?.type === j.number
                ? r.style.parsedOptions
                : {},
          o = dn(e, n);
        i(fn(t, a).format(o));
        break;
      }
      case A.date:
      case A.time: {
        let e = P(t.variables, r.value),
          n = r.type === A.date ? sn : ln;
        i(
          pn(
            t,
            typeof r.style == `string`
              ? n[r.style]
              : r.style?.type === j.dateTime
                ? r.style.parsedOptions
                : r.type === A.time
                  ? ln.medium
                  : void 0,
          ).format(e),
        );
        break;
      }
      case A.select: {
        let e = String(P(t.variables, r.value)),
          n = vn(r.options, e) ?? r.options.other;
        if (!n) throw yn(r.value, e, r.options);
        N(n.value, t).forEach(i);
        break;
      }
      case A.plural: {
        let e = P(t.variables, r.value),
          n = `=${String(e)}`,
          a = vn(r.options, n),
          o = typeof e == `bigint` ? e : Number(e),
          s = typeof o == `bigint` ? o - BigInt(r.offset) : o - r.offset;
        if (!a && _n(r.options)) {
          let e = mn(t, r.pluralType ?? `cardinal`).select(gn(s));
          a = vn(r.options, e);
        }
        if (((a ??= r.options.other), !a)) throw yn(r.value, e, r.options);
        N(a.value, t, s).forEach(i);
        break;
      }
      case A.tag: {
        let e = P(t.variables, r.value);
        if (typeof e != `function`)
          throw TypeError(`The ICU tag variable "${r.value}" must be a function.`);
        let a = e(N(r.children, t, n));
        Array.isArray(a) ? a.forEach(i) : i(a);
        break;
      }
    }
  return r;
}
function P(e, t) {
  if (!(t in e)) throw Error(`The ICU message variable "${t}" was not provided.`);
  return e[t];
}
function dn(e, t) {
  if (!t) return e;
  if (typeof e == `bigint`) {
    if (!Number.isInteger(t))
      throw RangeError(`Cannot apply fractional scale ${t} to a bigint value.`);
    return e * BigInt(t);
  }
  return Number(e) * t;
}
function fn(e, t = {}) {
  return hn(
    (e.numberFormats ??= new Map()),
    JSON.stringify(t),
    () => new Intl.NumberFormat(e.locales, t),
  );
}
function pn(e, t) {
  return hn(
    (e.dateTimeFormats ??= new Map()),
    t ? JSON.stringify(t) : ``,
    () => new Intl.DateTimeFormat(e.locales, t),
  );
}
function mn(e, t) {
  if (typeof Intl.PluralRules != `function`) {
    let t = Error(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`);
    throw ((t.code = `MISSING_INTL_API`), (t.originalMessage = e.message), t);
  }
  return hn((e.pluralRules ??= new Map()), t, () => new Intl.PluralRules(e.locales, { type: t }));
}
function hn(e, t, n) {
  let r = e.get(t);
  if (r) return r;
  let i = n();
  return (e.set(t, i), i);
}
function gn(e) {
  let t = Number(e);
  if (typeof e == `bigint` && Math.abs(t) > 9007199254740991)
    throw RangeError(
      `Cannot select a plural category for bigint ${e} outside the safe integer range.`,
    );
  return t;
}
function _n(e) {
  return Object.keys(e).some((e) => e !== `other` && e[0] !== `=`);
}
function vn(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t) ? e[t] : void 0;
}
function yn(e, t, n) {
  return RangeError(
    `The ICU variable "${e}" value ${JSON.stringify(String(t))} did not match any of: ${Object.keys(n).join(`, `)}.`,
  );
}
function bn(e) {
  if (Intl.Locale === void 0) return;
  let t = Intl.NumberFormat.supportedLocalesOf(e)[0],
    n = typeof e == `string` ? e : e[0];
  return new Intl.Locale(t ?? n);
}
function xn(e) {
  return Sn(e, !1, !1);
}
function Sn(e, t, n) {
  return e
    .map((r, i) => {
      switch (r.type) {
        case A.literal:
          return Tn(r, t, i > 0, i < e.length - 1 || n);
        case A.argument:
          return `{${r.value}}`;
        case A.date:
        case A.time:
        case A.number:
          return Dn(r);
        case A.select:
          return `{${r.value},select,${kn(r.options, !1)}}`;
        case A.plural: {
          let e = r.pluralType === `cardinal` ? `plural` : `selectordinal`,
            t = r.offset ? `offset:${r.offset} ` : ``;
          return `{${r.value},${e},${t}${kn(r.options, !0)}}`;
        }
        case A.pound:
          return `#`;
        case A.tag:
          return `<${r.value}>${Sn(r.children, t, !0)}</${r.value}>`;
      }
    })
    .join(``);
}
function Cn(e, t, n, r, i) {
  let a = ``,
    o = 0;
  for (; o < e.length;) {
    if (e[o] !== `'`) {
      ((a += e[o]), (o += 1));
      continue;
    }
    let s = o;
    for (; e[o] === `'`;) o += 1;
    let c = o - s,
      l = e[o],
      u = `{}<>`.includes(l) || (t && l === `#`),
      d = (s === 0 && n) || (o === e.length && i) || u,
      f = s === 0 && r;
    a += c === 1 && !d && !f ? `'` : `'`.repeat(d ? c * 2 : c === 1 && f ? 2 : c * 2 - 1);
  }
  return a;
}
function wn(e, t, n, r) {
  let i = [];
  function a(t, n) {
    let r = i[i.length - 1];
    r && (t === r[1] || /^'+$/u.test(e.slice(r[1], t))) ? (r[1] = n) : i.push([t, n]);
  }
  for (let n = 0; n < e.length; n += 1) {
    let r = e[n];
    if (r === `{`) {
      let t = Math.max(e.lastIndexOf(`{`), e.lastIndexOf(`}`), n) + 1;
      (a(n, t), (n = t - 1));
    } else if (r === `}`) a(n, n + 1);
    else if (r === `<` && (e[n + 1] === `/` || M(e[n + 1]))) {
      let t = e.indexOf(`>`, n + 1),
        r = t === -1 ? e.length : t + 1;
      (a(n, r), (n = r - 1));
    } else t && r === `#` && a(n, n + 1);
  }
  let o = ``,
    s = 0;
  for (let [r, a] of i)
    ((o += Cn(e.slice(s, r), t, s !== 0, s === 0 && n, !0)),
      (o += `'${e.slice(r, a).replace(/'/g, `''`)}'`),
      (s = a));
  return ((o += Cn(e.slice(s), t, s !== 0, s === 0 && n, r)), o);
}
function Tn({ value: e }, t, n, r) {
  return En(e) ? e : wn(e, t, n, r);
}
function En(e) {
  if (e[0] !== `<` || e.slice(-2) !== `/>`) return !1;
  let t = e.slice(1, -2);
  if (!M(t[0])) return !1;
  for (let e of t.slice(1)) if (!Qt(e)) return !1;
  return !0;
}
function Dn(e) {
  let t = e.type === A.number ? `number` : e.type === A.date ? `date` : `time`;
  return `{${e.value}, ${t}${e.style ? `, ${On(e.style)}` : ``}}`;
}
function On(e) {
  return typeof e == `string`
    ? e
    : e.type === j.dateTime
      ? `::${e.pattern}`
      : `::${e.tokens.map(({ stem: e, options: t }) => e + t.map((e) => `/${e}`).join(``)).join(` `)}`;
}
function kn(e, t) {
  return Object.entries(e)
    .map(([e, n]) => `${e}{${Sn(n.value, t, !0)}}`)
    .join(` `);
}
function An(e, t = `en`, n = {}) {
  return un(e, t, n)?.toString() ?? ``;
}
function jn({ value: e, locales: t = [`en`], options: n = {} }) {
  return k.get(`NumberFormat`, t, { numberingSystem: `latn`, ...n }).format(e);
}
function Mn({ value: e, locales: t = [`en`], options: n = {} }) {
  return k
    .get(`DateTimeFormat`, t, { calendar: `gregory`, numberingSystem: `latn`, ...n })
    .format(e);
}
function Nn({ value: e, locales: t = [`en`], currency: n = `USD`, options: r = {} }) {
  return k
    .get(`NumberFormat`, t, { style: `currency`, currency: n, numberingSystem: `latn`, ...r })
    .format(e);
}
function Pn({ value: e, locales: t = [`en`], options: n = {} }) {
  return k.get(`ListFormat`, t, { type: `conjunction`, style: `long`, ...n }).format(e.map(String));
}
function Fn({ value: e, locales: t = [`en`], options: n = {} }) {
  let r = k
      .get(`ListFormat`, t, { type: `conjunction`, style: `long`, ...n })
      .formatToParts(e.map(() => `1`)),
    i = 0;
  return r.map((t) => (t.type === `element` ? e[i++] : t.value));
}
function In(e, t) {
  let n = t.getTime(),
    r = e.getTime() - n,
    i = Math.abs(r),
    a = r < 0 ? -1 : 1,
    o = Math.floor(i / 1e3),
    s = Math.floor(i / 6e4),
    c = Math.floor(i / 36e5),
    l = Math.floor(i / 864e5),
    u = Math.floor(i / 6048e5),
    d = Math.floor(i / 2592e6),
    f = Math.floor(i / 31536e6);
  return o < 60
    ? { value: a * o, unit: `second` }
    : s < 60
      ? { value: a * s, unit: `minute` }
      : c < 24
        ? { value: a * c, unit: `hour` }
        : l < 7
          ? { value: a * l, unit: `day` }
          : l < 28 || d < 1
            ? { value: a * u, unit: `week` }
            : d < 12 || f < 1
              ? { value: a * d, unit: `month` }
              : { value: a * f, unit: `year` };
}
function Ln({ value: e, unit: t, locales: n = [`en`], options: r = {} }) {
  return k.get(`RelativeTimeFormat`, n, { style: `long`, numeric: `auto`, ...r }).format(e, t);
}
function Rn(e) {
  try {
    return k.get(`Locale`, e).language;
  } catch {
    return;
  }
}
function zn(...e) {
  try {
    let t = e.flat().map((e) => k.get(`Locale`, e).language);
    return t.every((e) => e === t[0]);
  } catch (e) {
    return (console.error(e), !1);
  }
}
function Bn(e) {
  return typeof e == `object` && !!e;
}
var Vn = (e, t, n) => {
    let r = e?.[t];
    if (r) return typeof r == `string` ? (n === `name` ? r : void 0) : r[n];
  },
  F = (e, t) => {
    let n = e?.[t];
    return Bn(n) && typeof n.code == `string` ? n.code : void 0;
  },
  Hn = new Set([`Cham`, `Jamo`, `Kawi`, `Lisu`, `Toto`, `Thai`]),
  Un = (e) => e >= `qaa` && e <= `qtz`,
  I = (e, t) => {
    e = F(t, e) || e;
    try {
      let t = k.get(`Locale`, e),
        { language: n, region: r, script: i } = t,
        a = 1 + Number(!!r) + Number(!!i);
      return !(
        (e.split(`-`).length !== a && t.toString().split(`-`).length !== a) ||
        (k.get(`DisplayNames`, [`en`], { type: `language` }).of(n) === n && !Un(n)) ||
        (r && k.get(`DisplayNames`, [`en`], { type: `region` }).of(r) === r) ||
        (i && k.get(`DisplayNames`, [`en`], { type: `script` }).of(i) === i && !Hn.has(i))
      );
    } catch {
      return !1;
    }
  },
  L = (e) => {
    try {
      return Intl.getCanonicalLocales(e)[0];
    } catch {
      return e;
    }
  };
function Wn(e, t) {
  let n = !0,
    r = new Set(),
    i = new Map();
  for (let a of e) {
    if (!I(a, t)) {
      n = !1;
      continue;
    }
    let e = Rn(a);
    if (e === void 0) continue;
    r.add(e);
    let o = i.get(e);
    (o === void 0 && ((o = new Set()), i.set(e, o)), o.add(L(a)));
  }
  return { allValid: n, languages: r, byLanguage: i };
}
function Gn(...e) {
  try {
    let t = e.flat().map((e) => k.get(`Locale`, L(e))),
      [n] = t,
      r = new Set(t.map(({ region: e }) => e).filter(Boolean)),
      i = new Set(t.map(({ script: e }) => e).filter(Boolean));
    return t.every(({ language: e }) => e === n?.language) && r.size <= 1 && i.size <= 1;
  } catch (e) {
    return (console.error(e), !1);
  }
}
function Kn(e, t, n, r) {
  if ((n && !n.allValid) || !I(e, r) || !I(t, r) || Gn(e, t)) return !1;
  if (!n) return !0;
  let i = Rn(t);
  return i !== void 0 && n.languages.has(i);
}
function qn(e, t, n, r) {
  return Kn(e, t, n ? Wn(n, r) : void 0, r);
}
function Jn(e) {
  try {
    let t = k.get(`Locale`, e),
      n = t.language,
      r = t.region || ``,
      i = t.script || ``;
    if (!r || !i) {
      let e = t.maximize();
      ((r ||= e.region || ``), (i ||= e.script || ``));
    }
    return {
      languageCode: n,
      regionCode: r,
      scriptCode: i,
      minimizedCode: t.minimize().toString(),
    };
  } catch {
    let t = I(e) ? L(e) : e,
      n = t.split(`-`);
    return {
      languageCode: n[0] || t,
      regionCode: n.length > 2 ? n[2] : n[1] || ``,
      scriptCode: n[3] || ``,
      minimizedCode: t,
    };
  }
}
function Yn(e, t) {
  if (t.has(e)) return e;
  let { languageCode: n, regionCode: r, scriptCode: i, minimizedCode: a } = Jn(e),
    o = `${n}-${r}`;
  if (t.has(o)) return o;
  let s = `${n}-${i}`;
  if (t.has(s)) return s;
  if (t.has(a)) return a;
}
function Xn(e, t, n) {
  let r = Array.isArray(e) ? e : [e];
  for (let e of r) {
    if (!I(e, n)) continue;
    let r = L(e),
      i = Rn(r);
    if (i === void 0) continue;
    let a = t.byLanguage.get(i);
    if (a === void 0) continue;
    let o = Yn(r, a) || Yn(i, a);
    if (o) return o;
  }
}
function R(e, t) {
  let n = F(t, e);
  return n && I(n) ? n : e;
}
function Zn(e, t) {
  let n = e;
  e = R(e, t);
  try {
    let r = L(e),
      i = k.get(`Locale`, r),
      { language: a, region: o } = i;
    if (t)
      for (let i of [n, e, r, a]) {
        let e = Vn(t, i, `emoji`);
        if (e) return e;
      }
    let s = o && ar(o);
    if (s) return s;
    let c = i.maximize();
    return er[c.language] || ir(c.region || ``);
  } catch {
    return $n;
  }
}
var z = `🌍`,
  Qn = `🌏`,
  $n = z,
  er = { ca: z, eu: z, ku: z, bo: Qn, ug: Qn, gd: `🏴󠁧󠁢󠁳󠁣󠁴󠁿`, cy: `🏴󠁧󠁢󠁷󠁬󠁳󠁿`, gv: `🇮🇲`, grc: `🏺` },
  tr = { EU: `🇪🇺`, 419: `🌎` },
  nr = new Set(
    `AF.AX.AL.DZ.AS.AD.AO.AI.AQ.AG.AR.AM.AW.AU.AT.AZ.BS.BH.BD.BB.BY.BE.BZ.BJ.BM.BT.BO.BQ.BA.BW.BV.BR.IO.BN.BG.BF.BI.CV.KH.CM.CA.KY.CF.TD.CL.CN.CX.CC.CO.KM.CD.CG.CK.CR.CI.HR.CU.CW.CY.CZ.DK.DJ.DM.DO.EC.EG.SV.GQ.ER.EE.SZ.ET.FK.FO.FJ.FI.FR.GF.PF.TF.GA.GM.GE.DE.GH.GI.GR.GL.GD.GP.GU.GT.GG.GN.GW.GY.HT.HM.VA.HN.HK.HU.IS.IN.ID.IR.IQ.IE.IM.IL.IT.JM.JP.JE.JO.KZ.KE.KI.KP.KR.KW.KG.LA.LV.LB.LS.LR.LY.LI.LT.LU.MO.MG.MW.MY.MV.ML.MT.MH.MQ.MR.MU.YT.MX.FM.MD.MC.MN.ME.MS.MA.MZ.MM.NA.NR.NP.NL.NC.NZ.NI.NE.NG.NU.NF.MK.MP.NO.OM.PK.PW.PS.PA.PG.PY.PE.PH.PN.PL.PT.PR.QA.RE.RO.RU.RW.BL.SH.KN.LC.MF.PM.VC.WS.SM.ST.SA.SN.RS.SC.SL.SG.SX.SK.SI.SB.SO.ZA.GS.SS.ES.LK.SD.SR.SJ.SE.CH.SY.TW.TJ.TZ.TH.TL.TG.TK.TO.TT.TN.TR.TM.TC.TV.UG.UA.AE.GB.US.UM.UY.UZ.VU.VE.VN.VG.VI.WF.EH.YE.ZM.ZW`.split(
      `.`,
    ),
  ),
  rr = 127397;
function ir(e) {
  return ar(e) || `🌍`;
}
function ar(e) {
  let t = e.toUpperCase(),
    n = tr[t];
  if (n) return n;
  if (nr.has(t)) return String.fromCodePoint(t.charCodeAt(0) + rr, t.charCodeAt(1) + rr);
}
function or(e, t) {
  if (!t) return;
  let n = {};
  for (let r of e) {
    let e = t[r];
    e && (typeof e == `string` ? (n.name ||= e) : (n = { ...e, ...n }));
  }
  return n;
}
function sr(e, t = `en`, n) {
  let r = e;
  ((e = R(e, n)), (t ||= `en`));
  try {
    let i = L(e),
      a = k.get(`Locale`, e),
      o = a.language,
      s = or([r, e, i, o], n),
      c = a.region,
      l = a.maximize(),
      u = l.toString(),
      d = a.region || s?.regionCode || l.region || ``,
      f = a.script || s?.scriptCode || l.script || ``,
      p = a.minimize().toString(),
      m = [t, e, `en`],
      h = [e, t, `en`],
      g = k.get(`DisplayNames`, m, { type: `language` }),
      _ = k.get(`DisplayNames`, h, { type: `language` }),
      v = s?.name,
      y = s?.nativeName || s?.name,
      b = v || g.of(e) || e,
      x = y || _.of(e) || e,
      ee = s?.maximizedName || v || g.of(u) || e,
      te = s?.nativeMaximizedName || y || _.of(u) || e,
      S = s?.minimizedName || v || g.of(p) || e,
      ne = s?.nativeMinimizedName || y || _.of(p) || e,
      re = s?.languageName || v || g.of(o) || e,
      ie = s?.nativeLanguageName || y || _.of(o) || e,
      C = s?.nameWithRegionCode || (c ? `${re} (${c})` : b),
      w = s?.nativeNameWithRegionCode || (c ? `${ie} (${c})` : x) || C,
      ae = k.get(`DisplayNames`, m, { type: `region` }),
      T = k.get(`DisplayNames`, h, { type: `region` }),
      oe = s?.regionName || (d ? ae.of(d) : ``) || ``,
      se = s?.nativeRegionName || (d ? T.of(d) : ``) || ``,
      ce = k.get(`DisplayNames`, m, { type: `script` }),
      le = k.get(`DisplayNames`, h, { type: `script` });
    return {
      code: i,
      name: b,
      nativeName: x,
      maximizedCode: u,
      maximizedName: ee,
      nativeMaximizedName: te,
      minimizedCode: p,
      minimizedName: S,
      nativeMinimizedName: ne,
      languageCode: o,
      languageName: re,
      nativeLanguageName: ie,
      nameWithRegionCode: C,
      nativeNameWithRegionCode: w,
      regionCode: d,
      regionName: oe,
      nativeRegionName: se,
      scriptCode: f,
      scriptName: s?.scriptName || (f ? ce.of(f) : ``) || ``,
      nativeScriptName: s?.nativeScriptName || (f ? le.of(f) : ``) || ``,
      emoji: s?.emoji || Zn(i, n),
    };
  } catch {
    let t = I(e) ? L(e) : e,
      r = t.split(`-`),
      i = r[0] || t,
      a = r.length > 2 ? r[2] : r[1] || ``,
      o = r[3] || ``,
      s = or([t, i], n);
    t = s?.code || t;
    let c = s?.name || t,
      l = s?.nativeName || c,
      u = s?.maximizedCode || t,
      d = s?.maximizedName || c,
      f = s?.nativeMaximizedName || l,
      p = s?.minimizedCode || t,
      m = s?.minimizedName || c,
      h = s?.nativeMinimizedName || l;
    i = s?.languageCode || i;
    let g = s?.languageName || c,
      _ = s?.nativeLanguageName || l;
    a = s?.regionCode || a;
    let v = s?.regionName || ``,
      y = s?.nativeRegionName || ``;
    o = s?.scriptCode || o;
    let b = s?.scriptName || ``,
      x = s?.nativeScriptName || ``,
      ee = s?.nameWithRegionCode || (v ? `${g} (${v})` : c),
      te = s?.nativeNameWithRegionCode || (y ? `${_} (${y})` : l),
      S = s?.emoji || `🌍`;
    return {
      code: t,
      name: c,
      nativeName: l,
      maximizedCode: u,
      maximizedName: d,
      nativeMaximizedName: f,
      minimizedCode: p,
      minimizedName: m,
      nativeMinimizedName: h,
      languageCode: i,
      languageName: g,
      nativeLanguageName: _,
      nameWithRegionCode: ee,
      nativeNameWithRegionCode: te,
      regionCode: a,
      regionName: v,
      nativeRegionName: y,
      scriptCode: o,
      scriptName: b,
      nativeScriptName: x,
      emoji: S,
    };
  }
}
function cr(e, t = `en`, n) {
  let r = e;
  ((e = R(e, n)), (t ||= `en`));
  try {
    let i = L(e);
    if (n)
      for (let t of [r, e, i, k.get(`Locale`, i).language]) {
        let e = Vn(n, t, `name`);
        if (e) return e;
      }
    return k.get(`DisplayNames`, [t, i, `en`], { type: `language` }).of(i) || ``;
  } catch {
    return ``;
  }
}
function lr(e) {
  try {
    let t = fr(k.get(`Locale`, e));
    if (t) return t;
  } catch {}
  let { scriptCode: t, languageCode: n } = sr(e);
  return t
    ? ur.has(t.toLowerCase())
      ? `rtl`
      : `ltr`
    : n && dr.has(n.toLowerCase())
      ? `rtl`
      : `ltr`;
}
var ur = new Set([`arab`, `adlm`, `hebr`, `nkoo`, `rohg`, `samr`, `syrc`, `thaa`, `yezi`]),
  dr = new Set([
    `ar`,
    `arc`,
    `ckb`,
    `dv`,
    `fa`,
    `he`,
    `iw`,
    `ku`,
    `lrc`,
    `nqo`,
    `ps`,
    `pnb`,
    `sd`,
    `syr`,
    `ug`,
    `ur`,
    `yi`,
  ]);
function fr(e) {
  let t =
    `textInfo` in e &&
    typeof e.textInfo == `object` &&
    e.textInfo !== null &&
    `direction` in e.textInfo
      ? e.textInfo.direction
      : void 0;
  return t === `rtl` || t === `ltr` ? t : void 0;
}
function pr(e, t) {
  try {
    let { language: n, region: r, script: i } = k.get(`Locale`, L(e)),
      { language: a, region: o, script: s } = k.get(`Locale`, L(t));
    return !(n !== a || (r && r !== o) || (i && i !== s));
  } catch (e) {
    return (console.error(e), !1);
  }
}
function mr(e, t) {
  return t ? (Object.keys(t).find((n) => F(t, n) === e) ?? e) : e;
}
var B = class {
  getResolutionScope() {
    if (this.resolutionScope && this.isResolutionScopeCurrent(this.resolutionScope))
      return this.resolutionScope;
    let e = this.buildResolutionScope(this.locales);
    return (
      Object.defineProperty(this, "resolutionScope", { configurable: !0, value: e, writable: !0 }),
      e
    );
  }
  isResolutionScopeCurrent(e) {
    if (e.approvedLocalePairs.length !== this.locales.length) return !1;
    for (let t = 0; t < this.locales.length; t++) {
      let n = this.locales[t],
        r = e.approvedLocalePairs[t];
      if (
        r.locale !== n ||
        r.canonicalLocale !== this.resolveCanonicalLocale(n) ||
        e.canonicalMappingCodes[t] !== F(this.customMapping, r.canonicalLocale)
      )
        return !1;
    }
    return !0;
  }
  buildResolutionScope(e) {
    let t = e.map((e) => {
        let t = this.resolveCanonicalLocale(e);
        return { locale: e, canonicalLocale: t, standardizedLocale: L(t) };
      }),
      n = Wn(
        t.map(({ canonicalLocale: e }) => e),
        this.customMapping,
      ),
      r = new Set(Array.from(n.byLanguage.values()).flatMap((e) => Array.from(e)));
    return {
      configuredLocales: new Set(
        t.filter(({ standardizedLocale: e }) => r.has(e)).map(({ locale: e }) => e),
      ),
      approvedLocalePairs: t,
      canonicalMappingCodes: t.map(({ canonicalLocale: e }) => F(this.customMapping, e)),
      approved: n,
    };
  }
  constructor({ defaultLocale: e = `en`, locales: t = [], customMapping: n } = {}) {
    ((this.defaultLocale = e), (this.locales = t), (this.customMapping = n));
  }
  getFormattingLocales(e, t) {
    return (t === void 0 ? [e, this.defaultLocale, `en`] : Array.isArray(t) ? t : [t])
      .filter((e) => !!e)
      .map((e) => this.resolveCanonicalLocale(e));
  }
  formatNum(e, t, n = {}) {
    let { locales: r, ...i } = n;
    return jn({ value: e, locales: this.getFormattingLocales(t, r), options: i });
  }
  formatDateTime(e, t, n = {}) {
    let { locales: r, ...i } = n;
    return Mn({ value: e, locales: this.getFormattingLocales(t, r), options: i });
  }
  formatCurrency(e, t, n, r = {}) {
    let { locales: i, ...a } = r;
    return Nn({ value: e, currency: t, locales: this.getFormattingLocales(n, i), options: a });
  }
  formatRelativeTime(e, t, n, r = {}) {
    let { locales: i, ...a } = r;
    return Ln({ value: e, unit: t, locales: this.getFormattingLocales(n, i), options: a });
  }
  formatRelativeTimeFromDate(e, t, n = {}) {
    let { locales: r, baseDate: i, ...a } = n,
      { value: o, unit: s } = In(e, i ?? new Date());
    return Ln({ value: o, unit: s, locales: this.getFormattingLocales(t, r), options: a });
  }
  formatCutoff(e, t, n = {}) {
    let { locales: r, ...i } = n;
    return k.get(`CutoffFormat`, this.getFormattingLocales(t, r), i).format(e);
  }
  formatMessage(e, t, n = {}) {
    let { locales: r, variables: i, dataFormat: a } = n;
    return a === `STRING` ? e : An(e, this.getFormattingLocales(t, r), i);
  }
  formatList(e, t, n = {}) {
    let { locales: r, ...i } = n;
    return Pn({ value: e, locales: this.getFormattingLocales(t, r), options: i });
  }
  formatListToParts(e, t, n = {}) {
    let { locales: r, ...i } = n;
    return Fn({ value: e, locales: this.getFormattingLocales(t, r), options: i });
  }
  getLocaleName(e) {
    return cr(e, this.defaultLocale, this.customMapping);
  }
  getLocaleEmoji(e) {
    return Zn(e, this.customMapping);
  }
  getLocaleProperties(e) {
    return sr(e, this.defaultLocale, this.customMapping);
  }
  requiresTranslation(e, t = this.defaultLocale, n = this.locales.length ? this.locales : void 0) {
    let r = n
      ? n === this.locales
        ? this.getResolutionScope().approved
        : Wn(
            n.map((e) => this.resolveCanonicalLocale(e)),
            this.customMapping,
          )
      : void 0;
    return Kn(
      this.resolveCanonicalLocale(t),
      this.resolveCanonicalLocale(e),
      r,
      this.customMapping,
    );
  }
  determineLocale(e, t = this.locales) {
    let {
      configuredLocales: n,
      approvedLocalePairs: r,
      approved: i,
    } = t === this.locales ? this.getResolutionScope() : this.buildResolutionScope(t);
    for (let t of Array.isArray(e) ? e : [e]) {
      if (n.has(t)) return t;
      let e = Xn(this.resolveCanonicalLocale(t), i, this.customMapping);
      if (e)
        return (
          (
            r.find(({ canonicalLocale: t }) => t === e) ??
            r.find(({ standardizedLocale: t }) => t === e)
          )?.locale ?? this.resolveAliasLocale(e)
        );
    }
  }
  getLocaleDirection(e) {
    return lr(this.resolveCanonicalLocale(e));
  }
  isValidLocale(e) {
    return I(e, this.customMapping);
  }
  resolveCanonicalLocale(e) {
    return R(e, this.customMapping);
  }
  resolveAliasLocale(e) {
    return mr(e, this.customMapping);
  }
  standardizeLocale(e) {
    return L(e);
  }
  isSameDialect(...e) {
    return Gn(
      ...e.map((e) =>
        Array.isArray(e)
          ? e.map((e) => this.resolveCanonicalLocale(e))
          : this.resolveCanonicalLocale(e),
      ),
    );
  }
  isSameLanguage(...e) {
    return zn(
      ...e.map((e) =>
        Array.isArray(e)
          ? e.map((e) => this.resolveCanonicalLocale(e))
          : this.resolveCanonicalLocale(e),
      ),
    );
  }
  isSupersetLocale(e, t) {
    return pr(this.resolveCanonicalLocale(e), this.resolveCanonicalLocale(t));
  }
};
function hr(e, t = `en`, n) {
  t ||= `en`;
  let r = e,
    i = $n;
  try {
    ((r = k.get(`DisplayNames`, [t, `en`], { type: `region` }).of(e) || e), (i = ir(e)));
  } catch {}
  return { code: e, name: r, emoji: i, ...n?.[e] };
}
function gr(e, t) {
  let { locales: n, ...r } = t ?? {};
  return k.get(`CutoffFormat`, n, r).format(e);
}
function _r(e, t) {
  return t?.dataFormat === `STRING` ? e : An(e, t?.locales, t?.variables);
}
function V(e, t) {
  return I(e, t);
}
function vr(e, t) {
  return R(e, t);
}
function yr(e) {
  return L(e);
}
function br(e, t, n, r) {
  return qn(e, t, n, r);
}
function xr(e, t) {
  return mr(e, t);
}
var Sr = 6e4,
  Cr = `https://cdn.gtx.dev`,
  wr = `https://api.gtx.dev`,
  H = `GT`,
  Tr = (e) =>
    S({
      source: H,
      severity: `Error`,
      whatHappened: `Translation request timed out after ${e}ms`,
      fix: `Try again, or increase the request timeout if the source content is large`,
    }),
  U = (e) =>
    S({
      source: H,
      severity: `Error`,
      whatHappened: `Cannot call \`${e}\` without a specified locale`,
      fix: `Pass a locale to \`${e}\` or specify targetLocale in the GT constructor`,
    }),
  Er = (e) =>
    S({
      source: H,
      severity: `Error`,
      whatHappened: `Cannot call \`${e}\` without a specified locale`,
      fix: `Pass a locale to \`${e}\` or specify sourceLocale in the GT constructor`,
    }),
  Dr = (e) =>
    S({
      source: H,
      severity: `Error`,
      whatHappened: `Cannot call \`${e}\` without a specified project ID`,
      fix: `Pass a project ID to \`${e}\` or specify projectId in the GT constructor`,
    }),
  Or = (e) =>
    S({
      source: H,
      severity: `Error`,
      whatHappened: `Cannot call \`${e}\` without a specified API key`,
      fix: `Pass an API key to \`${e}\` or specify apiKey in the GT constructor`,
    }),
  kr = (e) =>
    S({
      source: H,
      severity: `Error`,
      whatHappened: `Locale "${e}" is not valid`,
      fix: `Use a valid BCP 47 locale code or add a custom mapping`,
    }),
  Ar = (e) =>
    S({
      source: H,
      severity: `Error`,
      whatHappened: `These locales are not valid: ${e.join(`, `)}`,
      fix: `Use valid BCP 47 locale codes or add custom mappings`,
    }),
  jr = { debug: 0, info: 1, warn: 2, error: 3, off: 4 },
  Mr = { debug: `\x1B[36m`, info: `\x1B[32m`, warn: `\x1B[33m`, error: `\x1B[31m`, off: `` },
  Nr = `\x1B[0m`;
function Pr() {
  if (typeof process < `u` && {}._GT_LOG_LEVEL) {
    let e = {}._GT_LOG_LEVEL.toLowerCase();
    if (e in jr) return e;
  }
  return `warn`;
}
var Fr = class {
    constructor(e) {
      this.config = e;
    }
    handle(e) {
      let t = [];
      this.config.includeTimestamp && t.push(`[${e.timestamp.toISOString()}]`);
      let n = Mr[e.level],
        r = `[${e.level.toUpperCase()}]`;
      (t.push(`${n}${r}${Nr}`),
        this.config.prefix && t.push(`[${this.config.prefix}]`),
        this.config.includeContext && e.context && t.push(`[${e.context}]`),
        t.push(e.message),
        e.metadata &&
          Object.keys(e.metadata).length > 0 &&
          t.push(`\n  Metadata: ${JSON.stringify(e.metadata, null, 2)}`));
      let i = t.join(` `);
      switch (e.level) {
        case `debug`:
          console.debug(i);
          break;
        case `info`:
          console.info(i);
          break;
        case `warn`:
          console.warn(i);
          break;
        case `error`:
          console.error(i);
      }
    }
  },
  Ir = class {
    constructor(e = {}) {
      ((this.config = {
        level: Pr(),
        includeTimestamp: !0,
        includeContext: !0,
        enableConsole: !0,
        handlers: [],
        ...e,
      }),
        (this.handlers = [...(this.config.handlers || [])]),
        this.config.enableConsole && this.handlers.push(new Fr(this.config)));
    }
    addHandler(e) {
      this.handlers.push(e);
    }
    removeHandler(e) {
      let t = this.handlers.indexOf(e);
      t > -1 && this.handlers.splice(t, 1);
    }
    configure(e) {
      this.config = { ...this.config, ...e };
    }
    shouldLog(e) {
      return jr[e] >= jr[this.config.level];
    }
    log(e, t, n, r) {
      if (!this.shouldLog(e)) return;
      let i = { level: e, message: t, timestamp: new Date(), context: n, metadata: r };
      this.handlers.forEach((e) => {
        try {
          e.handle(i);
        } catch (e) {
          console.error(`Error in log handler:`, e);
        }
      });
    }
    debug(e, t, n) {
      this.log(`debug`, e, t, n);
    }
    info(e, t, n) {
      this.log(`info`, e, t, n);
    }
    warn(e, t, n) {
      this.log(`warn`, e, t, n);
    }
    error(e, t, n) {
      this.log(`error`, e, t, n);
    }
    child(e) {
      return new Lr(this, e);
    }
    getConfig() {
      return { ...this.config };
    }
  },
  Lr = class e {
    constructor(e, t) {
      ((this.logger = e), (this.context = t));
    }
    debug(e, t) {
      this.logger.debug(e, this.context, t);
    }
    info(e, t) {
      this.logger.info(e, this.context, t);
    }
    warn(e, t) {
      this.logger.warn(e, this.context, t);
    }
    error(e, t) {
      this.logger.error(e, this.context, t);
    }
    child(t) {
      return new e(this.logger, `${this.context}:${t}`);
    }
  },
  Rr = new Ir({ level: Pr(), includeTimestamp: !0, includeContext: !0, prefix: `GT` }).child(
    `GT instance`,
  ),
  zr = Object.values(yt);
function Br(e) {
  return zr.includes(e);
}
async function Vr(e, t, n = Sr, r = globalThis.fetch) {
  let i = new AbortController(),
    a = [i.signal];
  (t.signal && a.push(t.signal), e instanceof Request && a.push(e.signal));
  let o = AbortSignal.any(a),
    s = !1,
    c =
      n === !1
        ? null
        : setTimeout(() => {
            ((s = !o.aborted), i.abort());
          }, n);
  try {
    return await r(e, { ...t, signal: o });
  } catch (e) {
    throw s && n !== !1 && e === i.signal.reason ? Tr(n) : e;
  } finally {
    c && clearTimeout(c);
  }
}
function Hr(e) {
  if (e.data !== void 0) return e.data;
  throw e.response ? bt.fromResponse(e.error, e.response) : e.error;
}
function Ur(e, t) {
  let n = [];
  if ((!t.apiKey && !t.userTokenProvider && n.push(Or(e)), t.projectId || n.push(Dr(e)), n.length))
    throw Error(
      n.join(`
`),
    );
}
function Wr(e, t, n, r = {}) {
  (typeof t == `string` && (t = { targetLocale: t }), Ur(e, n));
  let i = t?.targetLocale || r.targetLocale;
  if (!i) {
    let t = U(e);
    throw (Rr.error(t), Error(t));
  }
  let { customMapping: a, ...o } = n,
    s = (e) => yr(vr(e, a));
  return {
    options: {
      ...t,
      targetLocale: s(i),
      sourceLocale: s(t?.sourceLocale || r.sourceLocale || `en`),
    },
    config: o,
  };
}
async function Gr(e, t, n, r) {
  let i = Wr(`translate`, t, n, r);
  return (await $r([e], i.options, i.config))[0];
}
async function Kr(e, t, n, r) {
  let i = Wr(`translateMany`, t, n, r);
  return await $r(e, i.options, i.config);
}
function qr(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
function Jr(e) {
  return !qr(e) ||
    (e.t !== void 0 && e.t !== `p` && e.t !== `b`) ||
    [`pl`, `ti`, `alt`, `arl`, `arb`, `ard`].some((t) => e[t] !== void 0 && typeof e[t] != `string`)
    ? !1
    : e.b === void 0 || (qr(e.b) && Object.values(e.b).every(Zr));
}
function Yr(e) {
  return qr(e)
    ? (e.t === void 0 || typeof e.t == `string`) &&
        (e.i === void 0 || typeof e.i == `number`) &&
        (e.d === void 0 || Jr(e.d)) &&
        (e.c === void 0 || Zr(e.c))
    : !1;
}
function Xr(e) {
  return typeof e == `string` || Yr(e);
}
function Zr(e) {
  return e === null || typeof e == `boolean` || Xr(e) || (Array.isArray(e) && e.every(Xr));
}
function Qr(e) {
  return e.success
    ? (e.dataFormat === `JSX` && Zr(e.translation)) ||
      (e.dataFormat !== `JSX` && typeof e.translation == `string`)
      ? { success: !0, translation: e.translation, dataFormat: e.dataFormat, locale: e.locale }
      : { success: !1, error: `Invalid translation returned`, code: 500 }
    : e;
}
async function $r(e, t, n) {
  let r = Array.isArray(e),
    i = r ? [] : void 0,
    a = {},
    o = r ? e.map((e) => [void 0, e]) : Object.entries(e);
  for (let [e, t] of o) {
    let { source: n, metadata: r } = typeof t == `string` ? { source: t } : t,
      o =
        e ??
        r?.hash ??
        je({
          source: n,
          ...(r?.context && { context: r.context }),
          ...(r?.maxChars != null && { maxChars: r.maxChars }),
          ...(r?.fileFormat && { fileFormat: r.fileFormat }),
          dataFormat: r?.dataFormat ?? `STRING`,
        });
    (i?.push(o), (a[o] = { source: n, metadata: r }));
  }
  if (t.modelProvider !== void 0 && !Br(t.modelProvider))
    throw Error(
      S({
        source: `generaltranslation`,
        severity: `Error`,
        whatHappened: `The configured model provider is not supported`,
        details: String(t.modelProvider),
        fix: `Use one of: ${zr.join(`, `)}`,
      }),
    );
  let s = wt({
      apiKey: n.apiKey,
      apiVersion: n.apiVersion,
      userTokenProvider: n.userTokenProvider,
      baseUrl: n.baseUrl || `https://api.gtx.dev`,
      fetch: (e, t) => Vr(e, t ?? {}, n.timeoutMs, n.fetch),
      projectId: n.projectId,
      retryPolicy: `none`,
      timeoutMs: !1,
    }),
    c = Hr(
      await Pe({
        body: {
          requests: a,
          targetLocale: t.targetLocale,
          sourceLocale: t.sourceLocale,
          metadata: { ...t, modelProvider: t.modelProvider },
        },
        client: s,
      }),
    ),
    l = Object.fromEntries(Object.entries(c).map(([e, t]) => [e, Qr(t)]));
  return i ? i.map((e) => l[e] ?? { success: !1, error: `No translation returned`, code: 500 }) : l;
}
function ei(e) {
  if (typeof Buffer < `u`) return Buffer.from(e, `utf8`).toString(`base64`);
  let t = new TextEncoder().encode(e),
    n = ``;
  for (let e = 0; e < t.length; e++) n += String.fromCharCode(t[e]);
  return btoa(n);
}
function ti(e) {
  if (typeof Buffer < `u`) return Buffer.from(e, `base64`).toString(`utf8`);
  let t = atob(e),
    n = new Uint8Array(t.length);
  for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
  return new TextDecoder().decode(n);
}
function ni({
  icuString: e,
  shouldVisit: t,
  visitor: n,
  options: { recurseIntoVisited: r = !0, ...i },
}) {
  let a = an(e, i);
  return (o(a), a);
  function o(e) {
    e.map(s);
  }
  function s(e) {
    let i = !1;
    (t(e) && (n(e), (i = !0)),
      (!i || r) &&
        (e.type === A.select || e.type === A.plural
          ? Object.values(e.options)
              .map((e) => e.value)
              .map(o)
          : e.type === A.tag && o(e.children)));
  }
}
var W = `_gt_`,
  ri = RegExp(`^${W}\\d+$`),
  ii = RegExp(`^${W}$`);
function ai(e) {
  return (
    e.type === A.select &&
    ri.test(e.value) &&
    !!e.options.other &&
    (e.options.other.value.length === 0 ||
      (e.options.other.value.length > 0 && e.options.other.value[0]?.type === A.literal))
  );
}
function oi(e) {
  return (
    e.type === A.select &&
    ii.test(e.value) &&
    !!e.options.other &&
    (e.options.other.value.length === 0 ||
      (e.options.other.value.length > 0 && e.options.other.value[0]?.type === A.literal))
  );
}
function si(e) {
  return k.get(`PluralRules`, e);
}
var ci = [`singular`, `plural`, `dual`, `zero`, `one`, `two`, `few`, `many`, `other`];
function li(e) {
  return ci.includes(e);
}
function ui(e, t = ci, n = [`en`]) {
  let r = si(n).select(e),
    i = Math.abs(e);
  if (i === 0 && t.includes(`zero`)) return `zero`;
  if (i === 1) {
    if (t.includes(`singular`)) return `singular`;
    if (t.includes(`one`)) return `one`;
  }
  if (r === `one` && t.includes(`singular`)) return `singular`;
  if (i === 2) {
    if (t.includes(`dual`)) return `dual`;
    if (t.includes(`two`)) return `two`;
  }
  return r === `two` && t.includes(`dual`)
    ? `dual`
    : t.includes(r)
      ? r
      : t.includes(`plural`)
        ? `plural`
        : t.includes(`other`)
          ? `other`
          : ``;
}
var di = { variable: `v`, number: `n`, datetime: `d`, currency: `c`, relativetime: `rt` };
function fi(e) {
  return di[e];
}
function pi(e) {
  if (!e.includes(`_gt_`)) return e;
  let t = [];
  function n(e) {
    t.push({
      start: e.location?.start.offset ?? 0,
      end: e.location?.end.offset ?? 0,
      otherStart: e.options.other.location?.start.offset ?? 0,
      otherEnd: e.options.other.location?.end.offset ?? 0,
    });
  }
  ni({
    icuString: e,
    shouldVisit: oi,
    visitor: n,
    options: { recurseIntoVisited: !1, captureLocation: !0 },
  });
  let r = [],
    i = 0;
  for (let n = 0; n < t.length; n++) {
    let { start: a, end: o, otherStart: s, otherEnd: c } = t[n];
    (r.push(e.slice(i, a)),
      r.push(e.slice(a, a + W.length + 1)),
      r.push(String(n + 1)),
      r.push(e.slice(a + W.length + 1, s)),
      r.push(`{}`),
      r.push(e.slice(c, o)),
      (i = o));
  }
  return (r.push(e.slice(i, e.length)), r.join(``));
}
function mi(e) {
  if (!e.includes(`_gt_`)) return {};
  let t = 1,
    n = {};
  function r(e) {
    ((n[e.value + t] = e.options.other.value.length ? e.options.other.value[0]?.value : ``),
      (t += 1));
  }
  return (
    ni({ icuString: e, shouldVisit: oi, visitor: r, options: { recurseIntoVisited: !1 } }), n
  );
}
var hi = RegExp(`${W}\\d+`);
function gi(e) {
  if (!hi.test(e)) return e;
  function t(e) {
    ((e.type = A.argument), Reflect.deleteProperty(e, `options`));
  }
  return xn(ni({ icuString: e, shouldVisit: ai, visitor: t, options: { recurseIntoVisited: !1 } }));
}
var _i = class {
    get localeConfig() {
      return this._localeConfig;
    }
    constructor(e = {}) {
      (typeof process < `u` &&
        ((this.apiKey ||= {}.GT_API_KEY),
        (this.devApiKey ||= {}.GT_DEV_API_KEY),
        (this.projectId ||= {}.GT_PROJECT_ID)),
        this.setConfig(e));
    }
    setConfig({
      apiKey: e,
      devApiKey: t,
      sourceLocale: n,
      targetLocale: r,
      locales: i,
      projectId: a,
      customMapping: o,
      baseUrl: s,
      userTokenProvider: c,
    }) {
      let l = o ?? this.customMapping;
      if (
        (e && (this.apiKey = e),
        t && (this.devApiKey = t),
        a && (this.projectId = a),
        c && (this.userTokenProvider = c),
        n && ((this.sourceLocale = n), !V(this.sourceLocale, l)))
      )
        throw Error(kr(this.sourceLocale));
      if (r && ((this.targetLocale = r), !V(this.targetLocale, l)))
        throw Error(kr(this.targetLocale));
      if (i) {
        let e = [],
          t = [];
        if (
          (i.forEach((n) => {
            V(n, l) ? e.push(n) : t.push(n);
          }),
          t.length > 0)
        )
          throw Error(Ar(t));
        this.locales = e;
      }
      (s && (this.baseUrl = s),
        o &&
          ((this.customMapping = o),
          (this.reverseCustomMapping = Object.fromEntries(
            Object.entries(o)
              .filter(([, e]) => e && typeof e == `object` && `code` in e)
              .map(([e, t]) => [t.code, e]),
          ))),
        (this._localeConfig = new B({
          defaultLocale: this.sourceLocale,
          locales: this.locales ?? [],
          customMapping: this.customMapping,
        })));
    }
    resolveServiceLocale(e) {
      return this.standardizeLocale(this.resolveCanonicalLocale(e));
    }
    resolveServiceResponseLocale(e) {
      let t = this.standardizeLocale(e);
      return (
        [
          ...(this.locales ?? []),
          this.sourceLocale,
          this.targetLocale,
          ...Object.keys(this.customMapping ?? {}),
        ].find((e) => e && this.resolveServiceLocale(e) === t) ?? e
      );
    }
    _getTranslationConfig() {
      return {
        baseUrl: this.baseUrl,
        apiKey: this.apiKey || this.devApiKey,
        projectId: this.projectId || ``,
        userTokenProvider: this.userTokenProvider,
      };
    }
    async translate(e, t, n) {
      return Gr(
        e,
        t,
        {
          ...this._getTranslationConfig(),
          customMapping: this.customMapping,
          timeoutMs: n || void 0,
        },
        this,
      );
    }
    async translateMany(e, t, n) {
      return Kr(
        e,
        t,
        {
          ...this._getTranslationConfig(),
          customMapping: this.customMapping,
          timeoutMs: n || void 0,
        },
        this,
      );
    }
    formatCutoff(e, t) {
      return this.localeConfig.formatCutoff(e, this.targetLocale, t);
    }
    formatMessage(e, t) {
      return this.localeConfig.formatMessage(e, this.targetLocale, t);
    }
    formatNum(e, t) {
      return this.localeConfig.formatNum(e, this.targetLocale, t);
    }
    formatDateTime(e, t) {
      return this.localeConfig.formatDateTime(e, this.targetLocale, t);
    }
    formatCurrency(e, t, n) {
      return this.localeConfig.formatCurrency(e, t, this.targetLocale, n);
    }
    formatList(e, t) {
      return this.localeConfig.formatList(e, this.targetLocale, t);
    }
    formatListToParts(e, t) {
      return this.localeConfig.formatListToParts(e, this.targetLocale, t);
    }
    formatRelativeTime(e, t, n) {
      return this.localeConfig.formatRelativeTime(e, t, this.targetLocale, n);
    }
    formatRelativeTimeFromDate(e, t) {
      return this.localeConfig.formatRelativeTimeFromDate(e, this.targetLocale, t);
    }
    getLocaleName(e = this.targetLocale) {
      if (!e) throw Error(U(`getLocaleName`));
      return this.localeConfig.getLocaleName(e);
    }
    getLocaleEmoji(e = this.targetLocale) {
      if (!e) throw Error(U(`getLocaleEmoji`));
      return this.localeConfig.getLocaleEmoji(e);
    }
    getLocaleProperties(e = this.targetLocale) {
      if (!e) throw Error(U(`getLocaleProperties`));
      return this.localeConfig.getLocaleProperties(e);
    }
    getRegionProperties(e = this.getLocaleProperties().regionCode, t) {
      if (!t) {
        if (this.customMapping && !this.customRegionMapping) {
          let e = {};
          for (let [t, n] of Object.entries(this.customMapping))
            if (n && typeof n == `object` && n.regionCode && !e[n.regionCode]) {
              let { regionName: r, emoji: i } = n;
              e[n.regionCode] = { locale: t, ...(r && { name: r }), ...(i && { emoji: i }) };
            }
          this.customRegionMapping = e;
        }
        t = this.customRegionMapping;
      }
      return hr(e, this.targetLocale, t);
    }
    requiresTranslation(
      e = this.sourceLocale,
      t = this.targetLocale,
      n = this.locales,
      r = this.customMapping,
    ) {
      if (!e) throw Error(Er(`requiresTranslation`));
      if (!t) throw Error(U(`requiresTranslation`));
      return r === this.customMapping
        ? this.localeConfig.requiresTranslation(t, e, n)
        : br(e, t, n, r);
    }
    determineLocale(e, t = this.locales || [], n = this.customMapping) {
      return n === this.customMapping
        ? this.localeConfig.determineLocale(e, t ?? [])
        : new B({ customMapping: n }).determineLocale(e, t ?? []);
    }
    getLocaleDirection(e = this.targetLocale) {
      if (!e) throw Error(U(`getLocaleDirection`));
      return this.localeConfig.getLocaleDirection(e);
    }
    isValidLocale(e = this.targetLocale, t = this.customMapping) {
      if (!e) throw Error(U(`isValidLocale`));
      return t === this.customMapping ? this.localeConfig.isValidLocale(e) : V(e, t);
    }
    resolveCanonicalLocale(e = this.targetLocale, t = this.customMapping) {
      if (!e) throw Error(U(`resolveCanonicalLocale`));
      return t === this.customMapping ? this.localeConfig.resolveCanonicalLocale(e) : vr(e, t);
    }
    resolveAliasLocale(e, t = this.customMapping) {
      if (!e) throw Error(U(`resolveAliasLocale`));
      return t === this.customMapping ? this.localeConfig.resolveAliasLocale(e) : xr(e, t);
    }
    standardizeLocale(e = this.targetLocale) {
      if (!e) throw Error(U(`standardizeLocale`));
      return this.localeConfig.standardizeLocale(e);
    }
    isSameDialect(...e) {
      return this.localeConfig.isSameDialect(...e);
    }
    isSameLanguage(...e) {
      return this.localeConfig.isSameLanguage(...e);
    }
    isSupersetLocale(e, t) {
      return this.localeConfig.isSupersetLocale(e, t);
    }
  },
  vi = `DEBUG`;
function yi() {
  let e = xi();
  return e === void 0 ? Si(() => void 0) : e;
}
function bi(e) {
  return e?.toUpperCase() === vi;
}
function xi() {
  if (typeof process == `object`) return {}._GENERALTRANSLATION_LOG_LEVEL;
}
function Si(e) {
  try {
    return e();
  } catch {
    return;
  }
}
function Ci(e) {
  let t = globalThis;
  return (
    (t.__generaltranslation ??= {}), (t.__generaltranslation[e] ??= {}), t.__generaltranslation[e]
  );
}
function wi(e) {
  return globalThis.__generaltranslation?.[e];
}
function G({ namespace: e, key: t, source: n, notInitialized: r }) {
  function i() {
    let n = Ci(e)[t];
    if (n == null) {
      let e = r();
      throw typeof e == `string` ? Error(e) : e;
    }
    return n;
  }
  function a(r) {
    let i = Ci(e);
    i[t] !== void 0 && i[t] !== r
      ? Ti() &&
        console.warn(
          S({
            source: n,
            severity: `Warning`,
            whatHappened: `Global ${t} singleton instance was already initialized`,
          }),
        )
      : (i[t] = r);
  }
  function o() {
    return Ci(e)[t] != null;
  }
  return { get: i, set: a, isInitialized: o };
}
function Ti() {
  let e = wi(`i18n`)?.i18nConfig;
  return Ei(e) ? e.isDebugLoggingEnabled() : bi(yi());
}
function Ei(e) {
  return typeof e == `object` && !!e && typeof e.isDebugLoggingEnabled == `function`;
}
var Di = G({
  namespace: `i18n`,
  key: `i18nCache`,
  source: `gt-i18n`,
  notInitialized: () =>
    S({
      source: `gt-i18n`,
      severity: `Error`,
      whatHappened: `Cannot read I18nCache before it has been initialized`,
      why: `the internal I18nCache singleton is unavailable`,
      fix: `Initialize GT before accessing I18nCache (call initializeGT() from your GT framework package).`,
    }),
});
function Oi() {
  return Di.get();
}
function ki(e) {
  Di.set(e);
}
function Ai(e) {
  return e.loadTranslations
    ? `custom`
    : (e.cacheUrl === void 0 || e.cacheUrl === `https://cdn.gtx.dev`) && e.projectId
      ? `gt-remote`
      : e.cacheUrl
        ? `remote`
        : `disabled`;
}
function ji(e) {
  let t = e.runtimeUrl === void 0 || e.runtimeUrl === `https://api.gtx.dev`;
  return t && e.projectId && (e.devApiKey || e.apiKey)
    ? `gt`
    : e.runtimeUrl && !t
      ? `custom`
      : `disabled`;
}
function Mi() {
  let e = Ni(() => `production`);
  return e
    ? e === `development`
      ? `development`
      : `production`
    : Ni(() => !1) === !0
      ? `development`
      : `production`;
}
function Ni(e) {
  try {
    return e();
  } catch {
    return;
  }
}
var K = {
  warn(e) {
    console.warn(e);
  },
  error(e) {
    console.error(e);
  },
  info(e) {
    console.info(e);
  },
  debug(e) {
    console.debug(e);
  },
};
function Pi(e, t) {
  if (!t) return;
  let n = Fi(e),
    r = Ii(e),
    i = [...n, ...r];
  if (
    (i.forEach((e) => {
      K.error(`I18nConfig: ${Li(e)}`);
    }),
    i.length > 0)
  )
    throw Error(
      S({
        source: `gt-i18n`,
        severity: `Error`,
        whatHappened: `Invalid I18nConfig locale configuration`,
        details: i.map((e) => `Invalid locale: ${e}`),
        fix: `Use valid BCP 47 locale codes or add custom mappings.`,
      }),
    );
}
function Fi({ defaultLocale: e, locales: t, customMapping: n }) {
  let r = new Set([...(e ? [e] : []), ...(t || [])]);
  return Array.from(r).filter((e) => !V(e, n));
}
function Ii({ customMapping: e }) {
  return Object.values(e || {}).flatMap((e) => {
    let t = typeof e == `string` ? e : e.code;
    return t && !V(t) ? [t] : [];
  });
}
function Li(e) {
  return S({
    whatHappened: `Locale "${e}" is not valid`,
    fix: `Use a valid BCP 47 locale code or add a custom mapping`,
  });
}
var Ri = class extends B {
  constructor(e = {}) {
    let t = Hi(e);
    (super(zi(e, t)),
      (this.runtimeConfig = {
        projectId: e.projectId,
        devApiKey: e.devApiKey,
        apiKey: e.apiKey,
        runtimeUrl: e.runtimeUrl,
        _disableDevHotReload: e._disableDevHotReload,
        _tagIds: e._tagIds,
      }),
      (this.gtServicesEnabled = t),
      (this.logLevel = yi()));
  }
  getDefaultLocale() {
    return this.defaultLocale;
  }
  getLocales() {
    return this.locales;
  }
  getCustomMapping() {
    return this.customMapping || {};
  }
  getProjectId() {
    return this.runtimeConfig.projectId;
  }
  getGTClass(e) {
    return this.getGTClassClean(e ? this.resolveLocale(e) : void 0);
  }
  determineLocale(e, t = this.locales) {
    if (!(e == null || (Array.isArray(e) && e.length === 0))) return super.determineLocale(e, t);
  }
  determineSupportedLocale(e, t) {
    return this.determineSupportedLocaleWithConfig(e, this.getLocaleConfig(t));
  }
  resolveSupportedLocale(e, t) {
    let n = this.getLocaleConfig(t);
    return this.determineSupportedLocaleWithConfig(e, n) || n.defaultLocale;
  }
  resolveLocale(e) {
    let t = this.determineSupportedLocale(e);
    if (!this.isValidLocale(e) || !t)
      throw Error(
        `Locale "${e}" is not valid. Use a valid BCP 47 locale code or add a custom mapping.`,
      );
    return t;
  }
  isDevHotReloadEnabled() {
    return (
      !this.runtimeConfig._disableDevHotReload &&
      !!this.runtimeConfig.devApiKey &&
      !!this.runtimeConfig.projectId &&
      this.runtimeConfig.runtimeUrl !== null &&
      this.runtimeConfig.runtimeUrl !== `` &&
      Mi() === `development`
    );
  }
  isGTServicesEnabled() {
    return this.gtServicesEnabled;
  }
  isDebugLoggingEnabled() {
    return bi(this.logLevel);
  }
  getGTClassClean(e) {
    return new _i({
      sourceLocale: this.getDefaultLocale(),
      targetLocale: e,
      locales: this.getLocales(),
      customMapping: this.getCustomMapping(),
      projectId: this.runtimeConfig.projectId,
      baseUrl: this.runtimeConfig.runtimeUrl || void 0,
      apiKey: this.runtimeConfig.apiKey,
      devApiKey: this.runtimeConfig.devApiKey,
    });
  }
  getLocaleConfig(e) {
    return !e || !Vi(e) ? this : new B(Bi(e));
  }
  determineSupportedLocaleWithConfig(e, t) {
    if (!(e == null || (Array.isArray(e) && e.length === 0))) return t.determineLocale(e);
  }
};
function zi(e, t) {
  let { defaultLocale: n = `en`, locales: r = [], customMapping: i } = e;
  return (
    Pi({ ...e, defaultLocale: n, locales: r, customMapping: i }, t),
    { defaultLocale: n, locales: Array.from(new Set([n, ...r])), customMapping: i || {} }
  );
}
function Bi({ defaultLocale: e = `en`, locales: t = [], customMapping: n } = {}) {
  return { defaultLocale: e, locales: t?.length ? t : [e], customMapping: n || {} };
}
function Vi(e) {
  return e.defaultLocale !== void 0 || e.locales !== void 0 || e.customMapping !== void 0;
}
function Hi(e) {
  return Ai(e) === `gt-remote` || ji(e) === `gt`;
}
var Ui = G({
    namespace: `i18n`,
    key: `i18nConfig`,
    source: `gt-i18n`,
    notInitialized: () =>
      S({
        source: `gt-i18n`,
        severity: `Error`,
        whatHappened: `Cannot read I18nConfig before it has been initialized`,
        why: `the internal I18nConfig singleton is unavailable`,
        fix: `Initialize GT before reading locale config (call initializeGT() from your GT framework package).`,
      }),
  }),
  Wi = Ui.get,
  Gi = Ui.set,
  Ki = Ui.isInitialized;
function qi(e) {
  return Object.fromEntries(
    Object.entries(e).filter(
      ([e]) =>
        e !== `$id` &&
        e !== `$context` &&
        e !== `$maxChars` &&
        e !== `$hash` &&
        e !== `$_hash` &&
        e !== `$_source` &&
        e !== `$_fallback` &&
        e !== `$format` &&
        e !== `$locale` &&
        e !== `$requiresReview`,
    ),
  );
}
var Ji = (e) => `String interpolation failed for message: "${e}".`;
function Yi(e, t, n, r) {
  try {
    return Ki()
      ? Wi().formatMessage(e, void 0, { variables: t, locales: n, dataFormat: r })
      : _r(e, { variables: t, locales: n, dataFormat: r });
  } catch {
    return (K.warn(Ji(e)), e);
  }
}
function Xi(e, t) {
  if (!e) return e;
  let n = t.$_fallback,
    r = qi(t);
  try {
    let i = mi(n || ``);
    return gr(
      Yi(Object.keys(i).length ? gi(e) : e, { ...r, ...i, [W]: `other` }, t.$locale, t.$format),
      { maxChars: t.$maxChars },
    );
  } catch {
    return (
      K.warn(Ji(e)),
      t.$_fallback == null
        ? gr(e, { maxChars: t.$maxChars })
        : Xi(t.$_fallback, { ...t, $_fallback: void 0 })
    );
  }
}
function Zi(e, t) {
  return gr(e, { locales: t.$locale, maxChars: t.$maxChars });
}
function Qi({ source: e, target: t, options: n, sourceLocale: r }) {
  return t == null ? $i(e, ea(n, r)) : $i(t, { $_fallback: e, ...n });
}
function $i(e, t) {
  switch (t.$format ?? `STRING`) {
    case `ICU`:
      return Xi(e, t);
    case `I18NEXT`:
    case `STRING`:
      return Zi(e, t);
    default:
      return e;
  }
}
function ea(e, t) {
  return t ? { ...e, $locale: t } : e;
}
function ta(e, t, n) {
  return { ...t, $format: t.$format ?? n, $locale: e };
}
function na(e) {
  let t = G({
    namespace: `i18n`,
    key: `conditionStore`,
    source: `gt-i18n`,
    notInitialized: () => e,
  });
  return {
    getConditionStore: t.get,
    setConditionStore: t.set,
    isConditionStoreInitialized: t.isInitialized,
  };
}
var { getConditionStore: ra, setConditionStore: ia } = na(
  S({
    source: `gt-i18n`,
    severity: `Error`,
    whatHappened: `Cannot read the locale before GT has been initialized`,
    why: `the internal ConditionStore singleton is unavailable`,
    fix: `Initialize GT before calling translation functions (e.g. call initializeGT() from your GT framework package).`,
  }),
);
function aa(e, t) {
  let n = t;
  return n.$_hash == null
    ? je({
        source: t.$format === `ICU` ? pi(e) : e,
        ...(n.$context && { context: n.$context }),
        ...(n.$maxChars != null && { maxChars: Math.abs(n.$maxChars) }),
        ...(n.$requiresReview === !0 && { requiresReview: !0 }),
        dataFormat: t.$format,
      })
    : n.$_hash;
}
function oa(e, t) {
  return `${e}:${ei(JSON.stringify(t))}`;
}
function sa(e, t = {}) {
  return t.$_hash == null
    ? je({
        context: t.$context,
        dataFormat: `STRING`,
        maxChars: t.$maxChars,
        requiresReview: t.$requiresReview,
        source: e,
      })
    : t.$_hash;
}
function ca(e, t) {
  if (typeof e != `string`)
    return t ? e.map((e, n) => ca(e, { ...t, ...(t.$id && { $id: `${t.$id}.${n}` }) })) : e;
  if (!t) return e;
  let n = { ...t, $format: `STRING` },
    r = sa(e, n);
  return oa(e, { ...n, $_hash: r, $_source: e });
}
function q(e, t) {
  if (t?.$format === `STRING`) return ca(e, t);
  if (typeof e != `string`)
    return t ? e.map((e, n) => q(e, { ...t, ...(t.$id && { $id: `${t.$id}.${n}` }) })) : e;
  if (!t) return e;
  let n = qi(t),
    r;
  try {
    r = _r(e, { locales: [`en`], variables: { ...n, [W]: `other` } });
  } catch {
    return (K.warn(Ji(e)), e);
  }
  let i = e,
    a = t.$_hash || aa(e, { $format: `ICU`, ...t }),
    o = { ...t, $_source: i, $_hash: a };
  return oa(r, o);
}
var la = new Map([`usage.open`, ...[...y, ...v].map((e) => e.command)].map((e, t) => [e, t])),
  ua = y[0].command;
function da(e, t, n) {
  let r = la.get(e),
    i = la.get(t);
  return r !== void 0 && i !== void 0
    ? r - i
    : n(r === void 0 ? e : ua).localeCompare(n(i === void 0 ? t : ua));
}
var fa = [`terminalFocus`, `terminalOpen`, `previewOpen`, `isWeb`, `isDesktop`, `true`, `false`],
  pa = new Set(fa);
for (let e of t) Z(e.whenAst, pa);
var ma = [...pa].find((e) => e !== `true` && e !== `false`) ?? `terminalFocus`,
  ha = new Set(pa);
function J(e) {
  let t = [];
  return (
    e.modKey && t.push(`mod`),
    e.metaKey && t.push(`meta`),
    e.ctrlKey && t.push(`ctrl`),
    e.altKey && t.push(`alt`),
    e.shiftKey && t.push(`shift`),
    t.push(e.key === ` ` ? `space` : e.key === `escape` ? `esc` : e.key),
    t.join(`+`)
  );
}
function Y(e) {
  if (!e) return ``;
  switch (e.type) {
    case `identifier`:
      return e.name;
    case `not`:
      return `!${X(e.node)}`;
    case `and`:
      return `${X(e.left)} && ${X(e.right)}`;
    case `or`:
      return `${X(e.left)} || ${X(e.right)}`;
  }
}
function ga(e, t) {
  return t === 0
    ? `Clear all conditions`
    : e.type === `identifier` || (e.type === `not` && e.node.type === `identifier`)
      ? `Remove condition`
      : `Remove group and its conditions`;
}
function X(e) {
  return e.type === `identifier` || e.type === `not` ? Y(e) : `(${Y(e)})`;
}
function _a(e) {
  let t = e.trim();
  if (t.length === 0) return { ok: !0, value: void 0 };
  let r = n(t);
  return r
    ? { ok: !0, value: r }
    : { ok: !1, message: `Use variables with !, &&, ||, and parentheses.` };
}
function va(e) {
  if (String(e.command).startsWith(`script.`)) return `Project`;
  let n = J(e.shortcut),
    r = Y(e.whenAst);
  return t.some((t) => t.command === e.command && J(t.shortcut) === n && Y(t.whenAst) === r)
    ? `Default`
    : `Custom`;
}
function ya(e) {
  let n = J(e.shortcut),
    r = Y(e.whenAst);
  return (
    t.find((t) => t.command === e.command && J(t.shortcut) === n && Y(t.whenAst) === r) ??
    t.find((t) => t.command === e.command && Y(t.whenAst) === r) ??
    t.find((t) => t.command === e.command)
  );
}
function ba(e, t, n) {
  return `${e}\u0000${t}\u0000${n}`;
}
function xa(e, t) {
  return e.length === 0 || t.length === 0 || e === t;
}
function Sa(e, t, n = navigator.platform) {
  if (t.key.trim().length === 0) return [];
  let r = o(t.key);
  if (!r) return [];
  let i = g(r, n),
    a = [];
  for (let r of e)
    r.id !== t.rowId &&
      g(r.binding.shortcut, n) === i &&
      xa(r.when, t.when) &&
      a.push(Q(r.command));
  return [...new Set(a)].toSorted();
}
var Ca = [
    {
      id: `navigation`,
      title: `Navigation`,
      prefixes: [
        `sidebar`,
        `rightPanel`,
        `commandPalette`,
        `filePicker`,
        `projectSearch`,
        `editor`,
      ],
    },
    { id: `threads`, title: `Threads`, prefixes: [`thread`, `chat`, `pullRequest`] },
    { id: `composer`, title: `Composer`, prefixes: [`composer`, `modelPicker`] },
    { id: `terminal`, title: `Terminal`, prefixes: [`terminal`] },
    { id: `preview`, title: `Preview & diff`, prefixes: [`preview`, `diff`] },
    { id: `appearance`, title: `Appearance`, prefixes: [`theme`, `appearance`, `themeEditor`] },
    { id: `scripts`, title: `Project scripts`, prefixes: [`script`] },
  ],
  wa = { id: `other`, title: `Other` };
function Ta(e) {
  let t = String(e).split(`.`)[0] ?? ``;
  return Ca.find((e) => e.prefixes.includes(t)) ?? wa;
}
function Ea(e) {
  let t = new Map();
  for (let n of e) {
    let e = Ta(n.command),
      r = t.get(e.id);
    r ? r.push(n) : t.set(e.id, [n]);
  }
  return [...Ca, wa].flatMap((e) => {
    let n = t.get(e.id);
    return n ? [{ id: e.id, title: e.title, rows: n }] : [];
  });
}
function Da(e, t = navigator.platform) {
  let n = new Map();
  for (let t of e) {
    let e = ya(t),
      r = J(t.shortcut),
      i = Y(t.whenAst),
      a = ba(t.command, r, i);
    n.set(a, {
      id: a,
      command: t.command,
      key: r,
      when: i,
      source: va(t),
      defaultKey: e ? J(e.shortcut) : null,
      defaultWhen: Y(e?.whenAst),
      binding: t,
      conflicts: [],
    });
  }
  let r = [...n.values()],
    i = r.map((e) => {
      let n = Sa(r, { rowId: e.id, key: e.key, when: e.when }, t);
      return n.length > 0 ? Object.assign({}, e, { conflicts: [...new Set(n)].toSorted() }) : e;
    });
  return (
    i.sort((e, t) => {
      let n = da(e.command, t.command, (e) => e);
      return n === 0 ? e.key.localeCompare(t.key) : n;
    }),
    i
  );
}
function Oa(e, t) {
  let n = t.trim().toLowerCase();
  return n.length === 0
    ? e
    : e.filter(
        (e) =>
          e.command.toLowerCase().includes(n) ||
          Q(e.command).toLowerCase().includes(n) ||
          e.key.toLowerCase().includes(n) ||
          e.when.toLowerCase().includes(n) ||
          e.source.toLowerCase().includes(n),
      );
}
function Z(e, t) {
  if (e)
    switch (e.type) {
      case `identifier`:
        t.add(e.name);
        return;
      case `not`:
        Z(e.node, t);
        return;
      case `and`:
      case `or`:
        (Z(e.left, t), Z(e.right, t));
        return;
    }
}
function ka(e) {
  return ha.has(e);
}
function Aa(e) {
  let t = new Set();
  return (Z(e, t), [...t].filter((e) => !ka(e)).toSorted());
}
function ja() {
  return [...ha].toSorted((e, t) => {
    let n = fa.indexOf(e),
      r = fa.indexOf(t);
    return n !== -1 || r !== -1
      ? (n === -1 ? 2 ** 53 - 1 : n) - (r === -1 ? 2 ** 53 - 1 : r)
      : e.localeCompare(t);
  });
}
function Ma(t) {
  let n = new Set(e);
  for (let e of t) n.add(e.command);
  return [...n].toSorted((e, t) => da(e, t, Q));
}
function Q(e) {
  if (e === `workspace.focusNext`) return `Focus Next Workspace Area`;
  if (e === `workspace.focusPrevious`) return `Focus Previous Workspace Area`;
  if (e === `composer.sendAlternate`) return `Composer: Opposite Queue or Steer Action`;
  if (e === `composer.sendBackground`) return `Composer: Start in Background`;
  if (e === `composer.sendAndNewThread`) return `Composer: Send and Start New Thread`;
  if (e === `composer.dictation`) return `Composer: Start or Finish Dictation`;
  if (e === `thread.steerQueuedMessage`) return `Queue: Send First Queued Message`;
  if (e === `thread.editQueuedMessage`) return `Queue: Edit Last Queued Message`;
  if (e === `thread.copyReference`) return `Pull Request: Copy Link or Thread`;
  let t = y.find((t) => t.command === e);
  if (t) return `Usage: ${t.label}`;
  let n = v.find((t) => t.command === e);
  if (n) return `Usage: Period: ${n.label}`;
  if (e === `view.reopenClosed`) return `Reopen Closed Tab`;
  if (e === `preview.focusUrl`) return `Preview: Focus URL`;
  if (e === `preview.find`) return `Preview: Find on Page`;
  let r = String(e);
  return r.startsWith(`script.`) && r.endsWith(`.run`)
    ? `Run Script: ${Na(r.slice(7, -4))}`
    : r.split(`.`).map(Na).join(`: `);
}
function Na(e) {
  let t = [];
  for (let n of e.replace(/([a-z0-9])([A-Z])/g, `$1 $2`).split(/[-_\s]+/))
    n.length > 0 && t.push(n.slice(0, 1).toUpperCase() + n.slice(1));
  return t.join(` `);
}
function Pa(e) {
  let t = s(e),
    n = e.key.toLowerCase();
  return e.altKey || n.length !== 1 || (e.shiftKey ? i.get(n) : void 0) === t ? t : n;
}
function Fa(e) {
  let t = e.toLowerCase();
  return t === `meta` ||
    t === `control` ||
    t === `ctrl` ||
    t === `shift` ||
    t === `alt` ||
    t === `option`
    ? null
    : t === ` `
      ? `space`
      : t === `escape`
        ? `esc`
        : t === `arrowup`
          ? `arrowup`
          : t === `arrowdown`
            ? `arrowdown`
            : t === `arrowleft`
              ? `arrowleft`
              : t === `arrowright`
                ? `arrowright`
                : t.length === 1 ||
                    /^f\d{1,2}$/.test(t) ||
                    t === `enter` ||
                    t === `tab` ||
                    t === `backspace` ||
                    t === `delete` ||
                    t === `home` ||
                    t === `end` ||
                    t === `pageup` ||
                    t === `pagedown`
                  ? t
                  : null;
}
function Ia(e, t, n) {
  let r = Fa(n?.layoutCharacter ? Pa(e) : s(e));
  if (!r) return null;
  let i = [];
  return (
    u(t)
      ? (e.metaKey && i.push(`mod`), e.ctrlKey && i.push(`ctrl`))
      : (e.ctrlKey && i.push(`mod`), e.metaKey && i.push(`meta`)),
    e.altKey && i.push(`alt`),
    e.shiftKey && i.push(`shift`),
    i.push(r),
    i.join(`+`)
  );
}
var La = {
    "/settings/diagnostics": q(`Diagnostics`),
    "/settings/projects": q(`Projects`),
    "/settings/general": q(`General`),
    "/settings/appearance": q(`Appearance`),
    "/settings/chat": q(`Chat`),
    "/settings/diffs": q(`Diffs & pull requests`),
    "/settings/keybindings": q(`Keybindings`),
    "/settings/snap-shot": q(`SnapShots`),
    "/settings/providers": q(`Providers`),
    "/settings/threads": q(`Threads`),
    "/settings/browser": q(`Browser`),
    "/settings/devices": q(`Devices`),
    "/settings/scheduled-tasks": q(`Scheduled tasks`),
    "/settings/source-control": q(`Source control`),
    "/settings/worktrees": q(`Worktrees`),
    "/settings/connections": q(`Environments`),
    "/settings/access": q(`Sharing & access`),
    "/settings/secrets": q(`Secrets`),
    "/settings/maintenance": q(`Maintenance`),
    "/settings/labs": q(`Labs`),
    "/settings/about": q(`About`),
    "/settings/voice": q(`Voice`),
    "/settings/archived": q(`Archive`),
  },
  Ra = [
    {
      heading: q(`Preferences`),
      headingHidden: !0,
      paths: [
        `/settings/general`,
        `/settings/appearance`,
        `/settings/chat`,
        `/settings/diffs`,
        `/settings/keybindings`,
        `/settings/voice`,
        `/settings/snap-shot`,
      ],
    },
    {
      heading: q(`Agents`),
      paths: [
        `/settings/providers`,
        `/settings/threads`,
        `/settings/browser`,
        `/settings/devices`,
        `/settings/scheduled-tasks`,
      ],
    },
    {
      heading: q(`Code`),
      paths: [`/settings/projects`, `/settings/source-control`, `/settings/worktrees`],
    },
    {
      heading: q(`Connections`),
      paths: [`/settings/connections`, `/settings/access`, ...(f ? [`/settings/secrets`] : [])],
    },
    {
      heading: q(`More`),
      headingHidden: !0,
      paths: [`/settings/maintenance`, `/settings/labs`, `/settings/about`, `/settings/archived`],
    },
  ];
function za(e) {
  return `keybinding-${e}`;
}
var Ba = e
  .toSorted((e, t) => Q(e).localeCompare(Q(t)))
  .map((e) => {
    let t = p.filter((t) => t.command === e).map((e) => e.key);
    return {
      id: za(e),
      title: Q(e),
      to: `/settings/keybindings`,
      searchTerms: [e, ...t],
      secondary: !0,
      ...(t.length === 0 ? { targetId: `keybindings` } : {}),
    };
  });
function Va(e) {
  return `source-control-host-${e}`;
}
function Ha(e) {
  return e.flatMap((e) => {
    if (!e.settings) return [];
    let t = [e.label, ...(e.searchKeywords ?? [])].join(` `),
      { credentials: n } = e;
    return [
      {
        id: Va(e.kind),
        title: n ? `${e.label} accounts and token` : `${e.label} credentials`,
        to: `/settings/source-control`,
        searchTerms: [
          n
            ? `${t} ${n.cliName} account login user host switch multiple accounts disable sign in token personal access token pat api key credential`
            : `${t} ${Object.keys(e.settings.fields).join(` `)} token credentials sign in`,
        ],
        environmentOnly: !0,
        scope: `environment-defaults`,
      },
    ];
  });
}
var Ua = r.definitions.map((e) => e.label).join(` `),
  Wa = r.definitions.flatMap((e) => [e.label, ...(e.searchKeywords ?? [])]).join(` `),
  $ = [
    {
      id: `storage-worktree-keep-when`,
      targetId: `storage-worktrees`,
      title: `Keep worktrees with local changes`,
      to: `/settings/worktrees`,
      scope: `project-defaults`,
      searchTerms: [
        `any local files uncommitted changes edited tracked files ignored env build output cleanup`,
      ],
    },
    {
      id: `storage-delete-now`,
      title: `Delete now`,
      to: `/settings/maintenance`,
      scope: `environment-defaults`,
      searchTerms: [`storage cleanup run now results report removed kept failed`],
    },
    {
      id: `storage-worktrees`,
      title: `Worktree cleanup`,
      to: `/settings/worktrees`,
      scope: `project-defaults`,
      searchTerms: [
        `disk storage automatic delete deleted archived threads old inactive merged settled unchanged worktrees retention days project inherit off custom`,
      ],
    },
    {
      id: `storage-worktrees-location`,
      title: `Worktree location`,
      to: `/settings/worktrees`,
      scope: `environment-defaults`,
      searchTerms: [`worktree location folder directory path drive external disk`],
    },
    {
      id: `storage-artifacts`,
      title: `Artifacts and logs`,
      to: `/settings/maintenance`,
      scope: `environment-defaults`,
      searchTerms: [
        `disk storage delete old browser artifacts screenshots captures rotated logs cleanup retention`,
      ],
    },
    {
      id: `project-defaults`,
      title: `Project defaults and overrides`,
      to: `/settings/threads`,
      scope: `project-defaults`,
      searchTerms: [`model workspace environments projects inheritance checkout`],
    },
    {
      id: `project-overview`,
      title: `Project overview`,
      to: `/settings/projects`,
      searchTerms: [`name icon emoji image checkout remove delete`],
    },
    {
      id: `default-model`,
      title: `Default model`,
      to: `/settings/threads`,
      scope: `project-defaults`,
      searchTerms: [`new thread project provider reasoning effort`],
    },
    {
      id: `fallback-model`,
      title: `Fallback model`,
      to: `/settings/threads`,
      scope: `environment-defaults`,
      searchTerms: [`fallback agent provider out of usage new threads`],
      environmentOnly: !0,
    },
    {
      id: `default-permissions`,
      title: `Permissions`,
      to: `/settings/threads`,
      scope: `project-defaults`,
      searchTerms: [
        `new thread default runtime mode supervised approvals auto accept edits full access`,
      ],
    },
    {
      id: `color-scheme`,
      title: `Color scheme`,
      to: `/settings/appearance`,
      searchTerms: [`appearance light dark system mode`],
      targetId: `appearance`,
    },
    {
      id: `theme`,
      title: `Themes`,
      to: `/settings/appearance`,
      searchTerms: [`appearance colors palette custom import`],
      targetId: `appearance`,
    },
    {
      id: `setting-appearance-contrast`,
      title: `Contrast`,
      to: `/settings/appearance`,
      searchTerms: [`colors borders interface`],
    },
    {
      id: `setting-glass-opacity`,
      title: `Glass opacity`,
      to: `/settings/appearance`,
      searchTerms: [`transparent transparency solid menus dialogs composer`],
    },
    {
      id: `diff-color-scheme`,
      title: `Diff colors`,
      to: `/settings/diffs`,
      searchTerms: [`red green blue orange additions deletions changes counts palette colorblind`],
    },
    {
      id: `chat-width`,
      title: `Chat width`,
      to: `/settings/appearance`,
      searchTerms: [`wide full width column layout messages composer monitor`],
    },
    {
      id: `thread-details-items`,
      title: `Thread details`,
      to: `/settings/appearance`,
      searchTerms: [
        `customize show hide panel card environment editor scripts branch pull request git changes servers automations lineage usage limits 5 hour weekly quota tokens context window`,
      ],
    },
    {
      id: `effort-display`,
      title: `Effort display`,
      to: `/settings/appearance`,
      searchTerms: [`reasoning effort thinking bars graph word label level composer`],
    },
    {
      id: `math-rendering`,
      title: `Render math`,
      to: `/settings/appearance`,
      searchTerms: [`latex tex katex equations formulas markdown`],
    },
    { id: `panel-animations`, title: `Panel animations`, to: `/settings/appearance` },
    {
      id: `environment-identification`,
      title: `Environment identification`,
      to: `/settings/appearance`,
      searchTerms: [`dev nightly latest channel artwork pill label hide none`],
      targetId: `appearance-interface`,
    },
    {
      id: `interface-font`,
      title: `Interface font`,
      to: `/settings/appearance`,
      searchTerms: [`typography family size system sans`],
    },
    {
      id: `prompt-font`,
      title: `Prompt font`,
      to: `/settings/appearance`,
      searchTerms: [`typography family size composer input`],
    },
    {
      id: `code-font`,
      title: `Code font`,
      to: `/settings/appearance`,
      searchTerms: [`typography family size monospace code blocks diffs file previews`],
    },
    {
      id: `terminal-font`,
      title: `Terminal font`,
      to: `/settings/appearance`,
      searchTerms: [`typography family size monospace output`],
    },
    {
      id: `separate-fonts`,
      title: `Separate fonts`,
      to: `/settings/appearance`,
      searchTerms: [`typography advanced prompt code terminal font family size individually`],
    },
    {
      id: `font-smoothing`,
      title: `Font smoothing`,
      to: `/settings/appearance`,
      searchTerms: [`typography text grayscale anti aliasing macos thin`],
      macOnly: !0,
    },
    {
      id: `word-wrap`,
      title: `Word wrap`,
      to: `/settings/appearance`,
      searchTerms: [`long lines code blocks diffs file previews`],
    },
    { id: `composer-context`, title: `Composer context`, to: `/settings/appearance` },
    {
      id: `project-grouping`,
      title: q(`Project grouping`),
      to: `/settings/general`,
      searchTerms: [`combine matching repositories environments sidebar`],
    },
    {
      id: `project-order`,
      title: q(`Project order`),
      to: `/settings/general`,
      searchTerms: [`sort projects sidebar manual created recent`],
    },
    {
      id: `snooze-options`,
      title: `Snooze options`,
      to: `/settings/threads`,
      searchTerms: [`snooze presets times later tonight tomorrow next week remind`],
      environmentOnly: !0,
      scope: `environment-defaults`,
    },
    {
      id: `snooze-limited-threads`,
      title: `Snooze until limits reset`,
      to: `/settings/threads`,
      searchTerms: [`usage quota rate limit reset wake recover continue`],
    },
    {
      id: `auto-resume-limited-threads`,
      title: `Resume after usage limits`,
      to: `/settings/threads`,
      searchTerms: [`usage quota rate limit reset recover continue`],
    },
    {
      id: `working-shelf`,
      title: q(`Working section`),
      to: `/settings/general`,
      searchTerms: [`hide fold running monitoring threads inbox sidebar shelf`],
    },
    {
      id: `boring-sidebar`,
      title: `Boring sidebar (group by project)`,
      to: `/settings/labs`,
      searchTerms: [`beta folders project tree classic sidebar`],
    },
    {
      id: `boring-sidebar-multiline`,
      title: `Two-line folder rows`,
      to: `/settings/labs`,
      targetId: `boring-sidebar`,
      searchTerms: [`beta boring sidebar folder rows multiline branch pull request details`],
    },
    {
      id: `tool-call-visibility`,
      title: `Tool calls in chat`,
      to: `/settings/chat`,
      searchTerms: [
        `hide tool calls commands edits searches work log activity quiet chat zen final answers only`,
      ],
    },
    {
      id: `screen-reader-announcements`,
      title: `Screen reader announcements`,
      to: `/settings/chat`,
      searchTerms: [
        `accessibility a11y screen reader nvda jaws voiceover orca narrator speech announce read aloud messages activity steps`,
      ],
    },
    {
      id: `screen-reader-window-title`,
      title: `Screen reader window title`,
      to: `/settings/chat`,
      searchTerms: [
        `accessibility a11y screen reader nvda jaws voiceover orca narrator window title tab title alt tab taskbar thread status order working approval`,
      ],
    },
    {
      id: `guest-links`,
      title: `Guest links`,
      to: `/settings/labs`,
      scope: `environment`,
      searchTerms: [`beta share guest invite link teammate watch t3 connect tunnel`],
    },
    {
      id: `linked-environments-beta`,
      title: `Linked environments`,
      to: `/settings/labs`,
      scope: `environment`,
      searchTerms: [`beta link another machine vps peer agents work there delegate`],
    },
    {
      id: `prompt-suggestions-beta`,
      title: `Suggest next prompt`,
      to: `/settings/labs`,
      scope: `environment`,
      searchTerms: [`beta tab autocomplete predict next message claude codex ghost text`],
    },
    {
      id: `simlock-hosts`,
      title: `Simlock device hosts (alpha)`,
      to: `/settings/labs`,
      scope: `environment`,
      searchTerms: [
        `beta alpha simlock callstack simulator emulator ios android pool lease gateway`,
      ],
    },
    {
      id: `worktree-fast-checkout`,
      title: `Fast worktree checkout`,
      to: `/settings/labs`,
      scope: `environment`,
      fastWorktreeCheckoutOnly: !0,
      searchTerms: [`beta fast worktree checkout clone apfs copy-on-write cache macos speed`],
    },
    {
      id: `voice-transcription-destination`,
      title: `Transcribe with`,
      to: `/settings/voice`,
      searchTerms: [
        `send microphone audio dictation destination speech voice stt transcription environment machine consent privacy cloud OpenAI Grok OpenRouter`,
      ],
    },
    {
      id: `voice-microphone`,
      title: `Microphone`,
      to: `/settings/voice`,
      searchTerms: [`mic input audio device order priority preferred`],
    },
    {
      id: `dictation-shortcut-mode`,
      title: `Dictation shortcut`,
      to: `/settings/voice`,
      searchTerms: [`speech voice keyboard hotkey hold toggle auto`],
    },
    {
      id: `speech-language`,
      title: `Transcription language`,
      to: `/settings/voice`,
      searchTerms: [`speech voice translate english auto detect`],
    },
    {
      id: `speech-dictionary`,
      title: `Dictionary`,
      to: `/settings/voice`,
      searchTerms: [`speech voice transcription vocabulary names glossary alias`],
    },
    {
      id: `speech-project-dictionary`,
      title: `Project dictionary`,
      to: `/settings/voice`,
      scope: `project-defaults`,
      searchTerms: [
        `speech voice transcription vocabulary shared dictionary team environment glossary`,
      ],
    },
    {
      id: `speech-post-processing-model`,
      title: `Cleanup model`,
      to: `/settings/voice`,
      scope: `environment`,
      searchTerms: [`speech voice transcript cleanup provider model post-processing`],
    },
    {
      id: `speech-correction-word`,
      title: `Correction cue`,
      to: `/settings/voice`,
      searchTerms: [`speech voice cleanup sorry scratch that fix mistake`],
    },
    {
      id: `speech-silence-filtering`,
      title: `Silence filtering`,
      to: `/settings/voice`,
      searchTerms: [`voice speech vad silero pauses noise`],
    },
    {
      id: `remove-filler-words`,
      title: `Remove filler words`,
      to: `/settings/voice`,
      searchTerms: [`voice speech transcription hesitation um uh cleanup`],
    },
    {
      id: `speech-post-processing`,
      title: `Clean up transcripts`,
      to: `/settings/voice`,
      searchTerms: [`speech transcription polish clean provider prompt post-processing`],
    },
    {
      id: `speech-models`,
      title: `Transcription models`,
      to: `/settings/voice`,
      searchTerms: [
        `speech voice stt download whisper parakeet canary moonshine accuracy speed benchmark languages`,
      ],
    },
    {
      id: `speech-hardware`,
      title: `Transcription hardware and model unloading`,
      to: `/settings/voice`,
      searchTerms: [`speech voice stt advanced gpu cpu acceleration memory unload idle`],
    },
    {
      id: `speech-streaming`,
      title: `Streaming transcription`,
      to: `/settings/voice`,
      searchTerms: [`speech voice stt advanced native live preview batch after stopping slow lag`],
    },
    {
      id: `microphone-test`,
      title: `Test microphone`,
      to: `/settings/voice`,
      searchTerms: [`test mic audio playback loopback record input level`],
    },
    {
      id: `transcription-test`,
      title: `Test model`,
      to: `/settings/voice`,
      searchTerms: [`test voice speech model transcription recognition`],
    },
    {
      id: `auto-settle-inactive-threads`,
      title: `Auto-settle inactive threads`,
      to: `/settings/threads`,
      searchTerms: [`sidebar inactivity days no activity automatically`],
      requiresThreadAutoSettlement: !0,
      scope: `project-defaults`,
    },
    {
      id: `compact-idle-threads`,
      title: `Compact idle threads`,
      to: `/settings/providers`,
      scope: `environment-defaults`,
      searchTerms: [`claude context compaction idle cache tokens usage summary resume`],
    },
    {
      id: `auto-settle-merged-threads`,
      title: `Auto-settle merged threads`,
      to: `/settings/threads`,
      searchTerms: [`pull request merge closed automatically sidebar`],
      requiresThreadAutoSettlement: !0,
      scope: `project-defaults`,
    },
    {
      id: `keep-threads-with-pull-requests`,
      title: `Keep threads with a PR`,
      to: `/settings/threads`,
      targetId: `auto-settle-inactive-threads`,
      searchTerms: [`pull request inactivity auto-settle merge close sidebar`],
      requiresThreadAutoSettlement: !0,
      scope: `project-defaults`,
    },
    {
      id: `days-before-auto-settle`,
      title: `Days of inactivity before auto-settle`,
      to: `/settings/threads`,
      targetId: `auto-settle-inactive-threads`,
      searchTerms: [`thread timeout activity sidebar`],
      requiresThreadAutoSettlement: !0,
      scope: `project-defaults`,
    },
    {
      id: `thread-notifications`,
      title: `Thread notifications`,
      to: `/settings/general`,
      searchTerms: [`notification sound alert completion input approval desktop`],
    },
    {
      id: `in-app-notifications`,
      title: q(`In-app notifications`),
      to: `/settings/general`,
      searchTerms: [`notification toast popup completion input approval failure`],
    },
    {
      id: `language`,
      title: q(`Language`),
      to: `/settings/general`,
      searchTerms: [
        `locale translation english deutsch german español spanish français french português portuguese brasil brazilian chinese 中文 japanese 日本語 korean 한국어 russian русский sprache idioma langue 语言 言語 언어 язык`,
      ],
    },
    {
      id: `time-format`,
      title: q(`Time format`),
      to: `/settings/general`,
      searchTerms: [`timestamp clock locale system browser os 12 hour 24 hour`],
    },
    {
      id: `response-streaming`,
      title: `Response streaming`,
      to: `/settings/threads`,
      scope: `project-defaults`,
      searchTerms: [`output token paragraph buffered wait turn legacy`],
    },
    {
      id: `hide-whitespace-changes`,
      title: `Hide whitespace changes`,
      to: `/settings/diffs`,
      searchTerms: [`diff ignore spaces edits default`],
    },
    {
      id: `default-diff-file-state`,
      title: `Default diff file state`,
      to: `/settings/diffs`,
      searchTerms: [`collapsed expanded collapse expand files pull request pr code tab`],
    },
    {
      id: `diff-layout`,
      title: `Diff layout`,
      to: `/settings/diffs`,
      searchTerms: [`stacked split side by side unified inline view`],
    },
    {
      id: `proactive-panels`,
      title: `Open pull requests and changes panels proactively`,
      to: `/settings/diffs`,
      searchTerms: [
        `proactive automatically open diff pull request pr right panel agent completion`,
      ],
    },
    {
      id: `skills-in-slash-menu`,
      title: `Show skills in slash menu`,
      to: `/settings/chat`,
      searchTerms: [`command menu dollar $ slash /`],
    },
    {
      id: `composer-rich-text`,
      title: `Rich text composer`,
      to: `/settings/chat`,
      searchTerms: [`composer rich text tiptap bold italic markdown styled wysiwyg`],
    },
    {
      id: `send-shortcut`,
      title: `Send shortcut`,
      to: `/settings/chat`,
      searchTerms: [`enter return command ctrl multiline prompt new line composer`],
    },
    {
      id: `follow-up-behavior`,
      title: `Follow-up behavior`,
      to: `/settings/chat`,
      searchTerms: [`queue steer running turn send default behavior composer`],
    },
    {
      id: `provider-update-checks`,
      title: `Provider update checks`,
      to: `/settings/maintenance`,
      searchTerms: [
        `installed cli versions newer available codex claude cursor grok fx kiro opencode`,
      ],
      scope: `environment-defaults`,
    },
    {
      id: `continue-threads-after-server-update`,
      title: `Continue threads after restarts`,
      to: `/settings/maintenance`,
      scope: `project-defaults`,
      searchTerms: [
        `resume running active interrupted work restart reboot machine crash desktop update automatically`,
      ],
    },
    {
      id: `keep-awake-while-agents-work`,
      title: `Keep awake while agents work`,
      to: `/settings/maintenance`,
      scope: `environment-defaults`,
      searchTerms: [`caffeinate sleep prevent stay awake power laptop lid inhibit`],
    },
    {
      id: `background-activity`,
      title: `Background activity`,
      to: `/settings/maintenance`,
      scope: `environment-defaults`,
      searchTerms: [
        `balanced performance battery saver advanced git fetch provider health refresh host power monitor idle policy`,
      ],
    },
    {
      id: `new-threads`,
      title: `New threads`,
      to: `/settings/threads`,
      scope: `project-defaults`,
      searchTerms: [`default workspace mode draft local worktree`],
    },
    {
      id: `worktree-submodules`,
      title: `Submodules`,
      to: `/settings/worktrees`,
      scope: `project-defaults`,
      searchTerms: [`git submodule init recursive top-level none worktree t3.json`],
    },
    {
      id: `start-from-origin`,
      title: `Start from remote`,
      to: `/settings/worktrees`,
      scope: `project-defaults`,
      searchTerms: [`new worktrees start remote origin latest fetched branch local`],
    },
    {
      id: `add-project-starts-in`,
      title: `Add project starts in`,
      to: `/settings/threads`,
      scope: `environment-defaults`,
      searchTerms: [`base directory folder browser path home`],
    },
    {
      id: `ghq-clone-layout`,
      title: `Clone into host folders`,
      to: `/settings/threads`,
      scope: `environment-defaults`,
      searchTerms: [`ghq clone destination host owner repository root layout`],
    },
    {
      id: `unpin-confirmation`,
      title: q(`Unpin confirmation`),
      to: `/settings/general`,
      searchTerms: [`ask before thread pinned section`],
    },
    {
      id: `archive-confirmation`,
      title: q(`Archive confirmation`),
      to: `/settings/general`,
      searchTerms: [`ask before thread second click inline action`],
    },
    {
      id: `delete-confirmation`,
      title: q(`Delete confirmation`),
      to: `/settings/general`,
      searchTerms: [`ask before thread chat history`],
    },
    {
      id: `quit-confirmation`,
      title: q(`Quit shortcut`),
      to: `/settings/general`,
      searchTerms: [`confirmation desktop app exit direct hold double click press twice`],
      desktopOnly: !0,
    },
    {
      id: `text-generation-model`,
      title: `Text generation model`,
      to: `/settings/threads`,
      scope: `project-defaults`,
      searchTerms: [`generated thread titles source control content default provider`],
    },
    {
      id: `thread-title-instructions`,
      title: `Thread title instructions`,
      to: `/settings/threads`,
      scope: `project-defaults`,
      searchTerms: [`generated thread titles prompt custom style naming rename regenerate`],
    },
    {
      id: `app-version`,
      title: `Version`,
      to: `/settings/about`,
      searchTerms: [`about check for updates download install upgrade release`],
    },
    {
      id: `update-track`,
      title: `Update track`,
      to: `/settings/about`,
      searchTerms: [`release channel stable latest nightly prerelease`],
      releaseChannelOnly: !0,
    },
    {
      id: `cli-command`,
      title: `t3 command`,
      to: `/settings/about`,
      searchTerms: [`cli terminal shell path install command line`],
      desktopOnly: !0,
    },
    {
      id: `mobile-app`,
      title: `Mobile app`,
      to: `/settings/about`,
      searchTerms: [`phone tablet iPhone iPad iOS Android App Store Google Play QR`],
    },
    {
      id: `welcome-page`,
      title: `Welcome page`,
      to: `/settings/about`,
      primaryEnvironmentOnly: !0,
      searchTerms: [`onboarding setup first run getting started agents import projects`],
    },
    {
      id: `privacy-policy`,
      title: `Privacy policy`,
      to: `/settings/about`,
      searchTerms: [`telemetry analytics usage data tracking legal opt out`],
    },
    {
      id: `telemetry-export`,
      title: `OpenTelemetry export`,
      to: `/settings/diagnostics`,
      targetId: `telemetry-export`,
      scope: `environment`,
      searchTerms: [`OTel OTLP telemetry export endpoints logs traces metrics Grafana`],
    },
    {
      id: `diagnostics`,
      title: `Diagnostics`,
      to: `/settings/maintenance`,
      searchTerms: [`logs traces processes resource history failures spans cpu memory`],
    },
    { id: `open-source-licenses`, title: `Open source licenses`, to: `/settings/about` },
    {
      id: `keybindings`,
      title: `Keybindings`,
      to: `/settings/keybindings`,
      searchTerms: [`keyboard shortcuts hotkeys commands bindings json`],
    },
    ...Ba,
    {
      id: `snap-shot-enabled`,
      title: `SnapShots`,
      searchTerms: [`window capture screenshot`],
      to: `/settings/snap-shot`,
    },
    {
      id: `snap-shot-accessibility`,
      title: `Include app text`,
      to: `/settings/snap-shot`,
      targetId: `snap-shot-enabled`,
      searchTerms: [
        `capture accessibility data text UI structure elements privacy omit agent context`,
      ],
    },
    {
      id: `snap-shot-shortcut`,
      title: `Capture shortcut`,
      to: `/settings/snap-shot`,
      targetId: `snap-shot-enabled`,
    },
    {
      id: `snap-shot-sound`,
      title: `Capture sound`,
      to: `/settings/snap-shot`,
      targetId: `snap-shot-enabled`,
    },
    {
      id: `snap-shot-flash`,
      title: `Capture flash`,
      to: `/settings/snap-shot`,
      targetId: `snap-shot-enabled`,
    },
    {
      id: `snap-shot-animations`,
      title: `Capture animations`,
      to: `/settings/snap-shot`,
      targetId: `snap-shot-enabled`,
    },
    {
      id: `providers`,
      title: `Providers`,
      to: `/settings/providers`,
      searchTerms: [
        `agents cli codex claude cursor grok fx kiro opencode antigravity google sign in sign out install subscription instances authentication api key models configuration binary path config directory codex_home shadow home endpoint arguments environment variables display name accent color custom favorite hidden auto compact native sessions import resume`,
      ],
    },
    {
      id: `usage-providers`,
      title: `Usage providers`,
      to: `/settings/providers`,
      searchTerms: [
        `usage sources CLIProxyAPI CLI proxy hub quota subscription limits management key add remove`,
      ],
      providerSettingsOnly: !0,
    },
    {
      id: `text-generators`,
      title: `Text generators`,
      to: `/settings/providers`,
      searchTerms: [
        `model api api key openai openrouter anthropic ollama lm studio custom endpoint base url thread titles commit messages`,
      ],
      providerSettingsOnly: !0,
      textGeneratorsOnly: !0,
    },
    {
      id: `provider-health-check-interval`,
      title: `Health check interval`,
      to: `/settings/providers`,
      searchTerms: [
        `refresh availability versions auth state models background probes seconds off`,
      ],
      providerSettingsOnly: !0,
    },
    { id: `scheduled-tasks`, title: `Scheduled tasks`, to: `/settings/scheduled-tasks` },
    {
      id: `agent-browser-access`,
      title: `Agent browser access`,
      to: `/settings/browser`,
      scope: `project-defaults`,
      searchTerms: [`allow disable enable open drive preview tools sessions project override`],
    },
    {
      id: `device-sources`,
      title: `Device sources`,
      to: `/settings/devices`,
      searchTerms: [
        `device hosts ssh remote mac mini identity key connection eas expo cloud simlock pool gateway local simulators`,
      ],
    },
    {
      id: `agent-device-access`,
      title: `Agents can use devices`,
      to: `/settings/devices`,
      targetId: `devices`,
      searchTerms: [`allow simulator emulator ios android drive tools sessions`],
    },
    {
      id: `device-hub`,
      title: `Use devices`,
      to: `/settings/devices`,
      targetId: `devices`,
      searchTerms: [`device hub simulator emulator ios android install start version`],
    },
    {
      id: `device-platform-support`,
      title: `Local simulators`,
      to: `/settings/devices`,
      targetId: `device-sources`,
      searchTerms: [`simulator support xcode android studio sdk avd runtime`],
    },
    {
      id: `browser-profiles`,
      title: `Browser profiles`,
      to: `/settings/browser`,
      targetId: `browser`,
    },
    {
      id: `browser-default-profile`,
      title: `Default browser profile`,
      to: `/settings/browser`,
      targetId: `browser-profiles`,
    },
    {
      id: `browser-default-viewport`,
      title: `Default browser viewport`,
      to: `/settings/browser`,
      searchTerms: [`preview size width height device desktop mobile rotate`],
    },
    {
      id: `browser-default-zoom`,
      title: `Default browser zoom`,
      to: `/settings/browser`,
      searchTerms: [`preview page scale tabs percent`],
    },
    {
      id: `browser-default-appearance`,
      title: `Default browser appearance`,
      to: `/settings/browser`,
      searchTerms: [`preview color scheme light dark system os`],
    },
    {
      id: `browser-recording-frame-rate`,
      title: `Browser recording frame rate`,
      to: `/settings/browser`,
    },
    {
      id: `browser-recording-key-presses`,
      title: `Show key presses in recordings`,
      to: `/settings/browser`,
      searchTerms: [`browser preview keyboard shortcuts keystrokes overlay capture`],
    },
    {
      id: `browser-recording-mouse-presses`,
      title: `Show mouse presses in recordings`,
      to: `/settings/browser`,
      searchTerms: [`browser preview clicks buttons drag overlay capture`],
    },
    {
      id: `browser-link-target`,
      title: `Open links in`,
      to: `/settings/browser`,
      searchTerms: [`links default browser in-app browser external open`],
    },
    {
      id: `browser-search-engine`,
      title: `Search engine`,
      to: `/settings/browser`,
      searchTerms: [`address bar duckduckgo google bing brave kagi ecosia custom url`],
    },
    {
      id: `pull-request-links-open-in-app`,
      title: `Open pull requests in T3 Code`,
      to: `/settings/diffs`,
      searchTerms: [`pr commit links ${Ua} browser external click default pull request view panel`],
    },
    {
      id: `browser-auto-show-floating-preview`,
      title: `Auto-show floating preview`,
      to: `/settings/browser`,
      searchTerms: [`agent opens browser device simulator pop into view hide`],
    },
    {
      id: `automatic-pull`,
      title: `Automatically pull`,
      to: `/settings/source-control`,
      scope: `project-defaults`,
      searchTerms: [`auto pull default branch current checkout fast forward upstream`],
    },
    {
      id: `remove-agent-credits-on-merge`,
      title: `Remove agent credits when merging`,
      to: `/settings/source-control`,
      scope: `project-defaults`,
      searchTerms: [`pull request ${Ua} squash co-authored-by attribution claude codex generated`],
    },
    {
      id: `pull-request-merge-method`,
      title: `Default merge method`,
      to: `/settings/source-control`,
      scope: `project-defaults`,
      searchTerms: [`pull request merge squash rebase last selected`],
    },
    {
      id: `source-control`,
      title: `Source control`,
      to: `/settings/source-control`,
      scope: `environment-defaults`,
      searchTerms: [
        `version control git ${Wa} hosting integrations credentials scan server environment`,
      ],
    },
    {
      id: `git-fetch-interval`,
      title: `Git fetch interval`,
      to: `/settings/maintenance`,
      targetId: `background-activity`,
      searchTerms: [
        `automatic remote branch refresh background credentials security keys seconds off`,
      ],
      environmentOnly: !0,
      scope: `environment-defaults`,
    },
    {
      id: `worktree-branch-naming`,
      title: `Worktree branch naming`,
      to: `/settings/worktrees`,
      searchTerms: [`static semantic prefix custom prompt instructions feat fix refactor chore`],
      environmentOnly: !0,
      scope: `project-defaults`,
    },
    ...Ha(r.definitions),
    {
      id: `source-control-writing-style`,
      title: `Commit and pull request writing`,
      to: `/settings/source-control`,
      searchTerms: [
        `repository conventions conventional commits custom instructions commit messages change pr pull request merge request titles descriptions body style prompt write my own`,
      ],
      environmentOnly: !0,
    },
    {
      id: `follow-change-request-templates`,
      title: `Follow pull request templates`,
      to: `/settings/source-control`,
      searchTerms: [
        `repository pr pull request merge request change request description structure`,
      ],
      environmentOnly: !0,
    },
    {
      id: `source-control-writer-model`,
      title: `Source control writer model`,
      to: `/settings/source-control`,
      searchTerms: [
        `override generated commit change request pr titles descriptions branch bookmark`,
      ],
      environmentOnly: !0,
      scope: `project-defaults`,
    },
    {
      id: `review-guides`,
      title: `Review guides (beta)`,
      to: `/settings/source-control`,
      searchTerms: [`pull request pr guided review guide tour beta experimental`],
      environmentOnly: !0,
    },
    {
      id: `review-guide-model`,
      title: `Review guide model`,
      to: `/settings/source-control`,
      targetId: `review-guides`,
      searchTerms: [`pull request pr guided review guide brief maintainer`],
      environmentOnly: !0,
      scope: `project-defaults`,
    },
    {
      id: `review-guide-instructions`,
      title: `Review guide instructions`,
      to: `/settings/source-control`,
      targetId: `review-guides`,
      searchTerms: [`pull request pr guided review guide preferences taste prompt custom`],
      environmentOnly: !0,
      scope: `project-defaults`,
    },
    {
      id: `project-actions`,
      title: `Actions`,
      to: `/settings/projects`,
      searchTerms: [`commands scripts setup run dev server checkout worktree t3.json import`],
    },
    {
      id: `environment-icon`,
      title: `Environment icon`,
      to: `/settings/access`,
      targetId: `connections-environment`,
      searchTerms: [`machine glyph sidebar mac mini studio laptop desktop server cloud vm`],
    },
    {
      id: `local-environment`,
      title: `Local environment`,
      to: `/settings/connections`,
      searchTerms: [`turn off on disable enable local server agents remote only restart`],
      desktopOnly: !0,
    },
    {
      id: `network-access`,
      title: `Network access`,
      to: `/settings/access`,
      targetId: `connections-environment`,
      searchTerms: [`expose backend remote pairing local machine interfaces host restart`],
      localBackendManagementOnly: !0,
    },
    {
      id: `tailscale-https`,
      title: `Tailscale HTTPS`,
      to: `/settings/access`,
      targetId: `connections-environment`,
      searchTerms: [`serve magicdns endpoint remote secure network`],
      desktopOnly: !0,
      localBackendManagementOnly: !0,
    },
    {
      id: `wsl-backend`,
      title: `WSL backend`,
      to: `/settings/access`,
      searchTerms: [
        `windows subsystem linux distro second server projects stop windows backend restart wsl only`,
      ],
      desktopOnly: !0,
      windowsOnly: !0,
      localBackendManagementOnly: !0,
      wslAvailableOnly: !0,
    },
    {
      id: `t3-connect`,
      localEnvironmentOnly: !0,
      title: `T3 Connect`,
      to: `/settings/access`,
      targetId: `connections-environment`,
      searchTerms: [`managed tunnel cloud other devices remote tunnels limit t3 chat`],
      desktopOnly: !0,
      cloudOnly: !0,
    },
    {
      id: `connect-device-approval`,
      title: `Require approval for new devices`,
      to: `/settings/access`,
      targetId: `connections-environment`,
      searchTerms: [`t3 connect devices approve deny trust revoke pairing code security account`],
      cloudOnly: !0,
      managedTunnelOnly: !0,
    },
    {
      id: `hold-webhooks-while-offline`,
      localEnvironmentOnly: !0,
      title: `Hold webhooks while offline`,
      to: `/settings/access`,
      targetId: `connections-environment`,
      searchTerms: [`webhook automations offline queue mailbox t3 connect`],
      cloudOnly: !0,
      managedTunnelOnly: !0,
    },
    {
      id: `publish-agent-activity`,
      localEnvironmentOnly: !0,
      title: `Publish agent activity`,
      to: `/settings/access`,
      targetId: `connections-environment`,
      searchTerms: [`mobile push notifications live activities cloud tunnel`],
      cloudOnly: !0,
    },
    {
      id: `connections-environment`,
      title: `This machine`,
      to: `/settings/access`,
      searchTerms: [
        `connections server backend local remote access administrative permissions scope pairing links qr code authorized clients sessions revoke endpoint`,
      ],
    },
    {
      id: `linked-environments`,
      peerLinksOnly: !0,
      title: `Linked environments`,
      to: `/settings/connections`,
      targetId: `linked-environments`,
      searchTerms: [`link peer another machine vps agents work there handoff pairing code`],
    },
    {
      id: `remote-environments`,
      title: `Environments`,
      to: `/settings/connections`,
      searchTerms: [`add pair backend host code ssh config agent tunnel saved t3 connect`],
    },
    {
      id: `load-balancing`,
      title: `Load balancing`,
      to: `/settings/connections`,
      searchTerms: [
        `automatic machine environment resources cpu memory capacity preference weight shared projects`,
      ],
    },
    {
      id: `pull-request-routing`,
      title: `Pull request sharing`,
      to: `/settings/connections`,
      searchTerms: [
        `pull request routing trusted environments shared credentials permissions read actions source control ${Ua}`,
      ],
    },
    {
      id: `secret-providers`,
      title: `Secret providers`,
      to: `/settings/secrets`,
      searchTerms: [`1password vault credentials api key`],
      secretsFeatureOnly: !0,
    },
    {
      id: `secret-providers-add`,
      title: `Add secret provider`,
      to: `/settings/secrets`,
      targetId: `secret-providers`,
      searchTerms: [`new 1password vault op cli account`],
      secretsFeatureOnly: !0,
    },
    {
      id: `archive`,
      title: `Archived threads`,
      to: `/settings/archived`,
      searchTerms: [`restore reopen deleted history projects`],
    },
  ],
  Ga = new Map($.map((e) => [e.id, e])),
  Ka = {
    "/settings/diagnostics": `environment`,
    "/settings/projects": `project`,
    "/settings/general": null,
    "/settings/voice": null,
    "/settings/appearance": null,
    "/settings/chat": null,
    "/settings/diffs": null,
    "/settings/snap-shot": null,
    "/settings/keybindings": null,
    "/settings/providers": null,
    "/settings/threads": null,
    "/settings/browser": null,
    "/settings/devices": null,
    "/settings/source-control": `environment-defaults`,
    "/settings/worktrees": `project-defaults`,
    "/settings/connections": `connections`,
    "/settings/access": `connections`,
    "/settings/secrets": null,
    "/settings/scheduled-tasks": null,
    "/settings/maintenance": null,
    "/settings/labs": null,
    "/settings/about": null,
    "/settings/archived": `project-defaults`,
  },
  qa = {
    "/settings/integrations": `/settings/browser`,
    "/settings/storage": `/settings/maintenance`,
    "/settings/beta": `/settings/labs`,
  },
  Ja = new Set([
    `/settings/general`,
    `/settings/appearance`,
    `/settings/source-control`,
    `/settings/connections`,
    ...Object.keys(qa),
  ]),
  Ya = {
    "authorized-clients": `/settings/access`,
    "text-generation": `/settings/threads`,
    about: `/settings/about`,
  };
function Xa(e, t) {
  if (!Ja.has(e)) return null;
  let n = $,
    r =
      (t ? (n.find((e) => e.id === t) ?? n.find((e) => e.targetId === t)) : void 0)?.to ??
      Ya[t] ??
      qa[e] ??
      null;
  return r === e ? null : r;
}
function Za(e) {
  let t = $,
    n = t.find((t) => t.id === e) ?? t.find((t) => t.targetId === e);
  return n
    ? {
        title: n.title,
        scope: n.scope ?? Ka[n.to],
        ...(n.requiresThreadAutoSettlement ? { requiresThreadAutoSettlement: !0 } : {}),
      }
    : null;
}
function Qa(e, t) {
  let n = e.filter((e) => e.connection.phase === `connected` && e.serverConfig !== null),
    r = n.map((e) => e.environmentId),
    i = n.filter((e) => t?.environmentIds.includes(e.environmentId));
  return {
    eligibleEnvironmentIds: r,
    isTargetAvailable:
      t !== void 0 &&
      t.kind !== `unavailable` &&
      i.length > 0 &&
      i.every((e) => r.includes(e.environmentId)),
  };
}
function $a(e, t) {
  switch (e) {
    case null:
    case `connections`:
      return !0;
    case `environment`:
    case `checkout`:
      return e === t;
    case `project`:
      return t === `project` || t === `checkout`;
    case `environment-defaults`:
      return t === `environment` || t === `all`;
    case `project-defaults`:
      return t === `environment` || t === `all` || t === `project` || t === `checkout`;
  }
}
function eo(e) {
  let { id: t, title: n } = Ga.get(e);
  return { id: t, title: n };
}
function to(e) {
  return $.filter(
    (t) =>
      (!t.cloudOnly || e.hasCloudPublicConfig) &&
      (!t.environmentOnly || e.hasEnvironment) &&
      (!t.providerSettingsOnly || e.hasProviderSettingsEnvironment) &&
      (!t.localBackendManagementOnly || e.canManageLocalBackend) &&
      (!t.localEnvironmentOnly || !e.localEnvironmentDisabled) &&
      (!t.primaryEnvironmentOnly || e.hasPrimaryEnvironment === !0) &&
      (!t.wslAvailableOnly || e.isWslSettingsRowVisible) &&
      (!t.requiresThreadAutoSettlement || e.hasThreadAutoSettlement) &&
      (!t.managedTunnelOnly || e.managedTunnelActive === !0) &&
      (!t.peerLinksOnly || e.hasPeerLinkHost === !0) &&
      (!t.fastWorktreeCheckoutOnly || e.hasFastWorktreeCheckoutEnvironment === !0) &&
      (!t.textGeneratorsOnly || e.hasTextGeneratorsEnvironment === !0),
  );
}
function no(e) {
  let t = typeof navigator > `u` ? `` : navigator.platform;
  return e.filter(
    (e) =>
      (c || e.desktopOnly !== !0) &&
      (!e.releaseChannelOnly || c || h !== null) &&
      (!e.secretsFeatureOnly || f) &&
      (!e.macOnly || u(t)) &&
      (!e.windowsOnly || m(t)),
  );
}
function ro(e, t = $, n = (e) => e) {
  let r = l(e);
  if (r.length === 0) return [];
  let i = r.split(` `);
  return no(t)
    .flatMap((e, t) => {
      let a = l(e.title),
        o = [a, l(La[e.to]), l(n(e.title)), l(n(La[e.to])), ...(e.searchTerms ?? []).map(l)];
      if (!i.every((e) => o.some((t) => t.includes(e)))) return [];
      let s = o.findIndex((e) => e.includes(r));
      return [
        {
          item: e,
          index: t,
          rank:
            a === r
              ? 5
              : a.startsWith(r)
                ? 4
                : a.includes(r)
                  ? 3
                  : i.every((e) => a.includes(e))
                    ? 2
                    : +(s >= 0),
        },
      ];
    })
    .toSorted(
      (e, t) =>
        Number(e.item.secondary ?? !1) - Number(t.item.secondary ?? !1) ||
        t.rank - e.rank ||
        e.index - t.index,
    )
    .map(({ item: e }) => e);
}
var io = new Set([`prompt-font`, `terminal-font`]);
function ao(e) {
  return io.has(e);
}
function oo(e) {
  ao(e) && a(_, !0, !1, d);
}
export {
  S as $,
  q as A,
  Qi as B,
  Sa as C,
  Aa as D,
  J as E,
  Oi as F,
  li as G,
  ki as H,
  Wi as I,
  Cr as J,
  fi as K,
  Ai as L,
  na as M,
  G as N,
  Y as O,
  ta as P,
  ke as Q,
  Mi as R,
  ka as S,
  _a as T,
  Gi as U,
  K as V,
  ui as W,
  vr as X,
  wr as Y,
  yr as Z,
  Da as _,
  Qa as a,
  Oa as b,
  za as c,
  ro as d,
  te as et,
  eo as f,
  Ma as g,
  ma as h,
  Za as i,
  Ri as j,
  ga as k,
  Xa as l,
  Va as m,
  La as n,
  ao as o,
  no as p,
  ti as q,
  to as r,
  $a as s,
  Ra as t,
  oo as u,
  ja as v,
  Ia as w,
  Ea as x,
  Q as y,
  aa as z,
};
