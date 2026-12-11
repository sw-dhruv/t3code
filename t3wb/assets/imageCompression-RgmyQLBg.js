import { n as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./preload-helper-CRzLMJPS.js";
var n = 2e3;
function r(e) {
  let t = e.toLowerCase();
  return t === `image/png`
    ? `image/png`
    : t === `image/jpeg` || t === `image/jpg`
      ? `image/jpeg`
      : null;
}
function i(e) {
  let t = Math.max(e.width, e.height);
  if (t <= 2e3) return null;
  let r = n / t;
  return {
    width: Math.max(1, Math.min(n, Math.round(e.width * r))),
    height: Math.max(1, Math.min(n, Math.round(e.height * r))),
  };
}
var a = 262144;
function o(e) {
  let t = c(e) ?? l(e) ?? u(e) ?? d(e);
  return t && t.width > 0 && t.height > 0 ? t : null;
}
var s = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength);
function c(e) {
  if (
    e.length < 24 ||
    e[0] !== 137 ||
    e[1] !== 80 ||
    e[2] !== 78 ||
    e[3] !== 71 ||
    e[12] !== 73 ||
    e[13] !== 72 ||
    e[14] !== 68 ||
    e[15] !== 82
  )
    return null;
  let t = s(e);
  return { width: t.getUint32(16), height: t.getUint32(20) };
}
function l(e) {
  if (e.length < 10 || e[0] !== 71 || e[1] !== 73 || e[2] !== 70 || e[3] !== 56) return null;
  let t = s(e);
  return { width: t.getUint16(6, !0), height: t.getUint16(8, !0) };
}
function u(e) {
  if (
    e.length < 16 ||
    e[0] !== 82 ||
    e[1] !== 73 ||
    e[2] !== 70 ||
    e[3] !== 70 ||
    e[8] !== 87 ||
    e[9] !== 69 ||
    e[10] !== 66 ||
    e[11] !== 80
  )
    return null;
  let t = s(e);
  switch (String.fromCharCode(e[12], e[13], e[14], e[15])) {
    case `VP8 `:
      return e.length < 30
        ? null
        : { width: t.getUint16(26, !0) & 16383, height: t.getUint16(28, !0) & 16383 };
    case `VP8L`: {
      if (e.length < 25) return null;
      let n = t.getUint32(21, !0);
      return { width: (n & 16383) + 1, height: ((n >>> 14) & 16383) + 1 };
    }
    case `VP8X`:
      return e.length < 30
        ? null
        : {
            width: (e[24] | (e[25] << 8) | (e[26] << 16)) + 1,
            height: (e[27] | (e[28] << 8) | (e[29] << 16)) + 1,
          };
    default:
      return null;
  }
}
function d(e) {
  if (e.length < 4 || e[0] !== 255 || e[1] !== 216) return null;
  let t = s(e),
    n = 2,
    r = !1;
  for (; n + 9 <= e.length;) {
    if (e[n] !== 255) return null;
    let i = e[n + 1];
    if (i === 255) {
      n += 1;
      continue;
    }
    if (i >= 192 && i <= 207 && i !== 196 && i !== 200 && i !== 204) {
      let e = t.getUint16(n + 5),
        i = t.getUint16(n + 7);
      return r ? { width: e, height: i } : { width: i, height: e };
    }
    if (i === 217 || i === 218) return null;
    if (i === 1 || (i >= 208 && i <= 215)) {
      n += 2;
      continue;
    }
    let a = t.getUint16(n + 2);
    (i === 225 && !r && (r = f(e, n + 4, n + 2 + a)), (n += 2 + a));
  }
  return null;
}
function f(e, t, n) {
  if (
    ((n = Math.min(n, e.length)),
    n - t < 14 || String.fromCharCode(...e.subarray(t, t + 4)) !== `Exif`)
  )
    return !1;
  let r = t + 6,
    i = s(e),
    a = e[r] === 73 && e[r + 1] === 73;
  if (!a && (e[r] !== 77 || e[r + 1] !== 77)) return !1;
  let o = r + i.getUint32(r + 4, a);
  if (o + 2 > n) return !1;
  let c = i.getUint16(o, a);
  for (let e = 0; e < c; e += 1) {
    let t = o + 2 + e * 12;
    if (t + 12 > n) return !1;
    if (i.getUint16(t, a) === 274) {
      let e = i.getUint16(t + 8, a);
      return e >= 5 && e <= 8;
    }
  }
  return !1;
}
var p = e({
    MAX_COMPRESSIBLE_SOURCE_BYTES: () => g,
    MAX_STASH_IMAGE_DATA_URL_CHARS: () => h,
    compressImageForStash: () => U,
    compressImageToByteLimit: () => G,
    createComposerImageThumbnail: () => L,
    dataUrlToFile: () => O,
    inheritComposerImageThumbnail: () => R,
    isHeicImageFile: () => C,
    prepareImageForAttachment: () => X,
    readComposerImageThumbnail: () => I,
    readFileAsDataUrl: () => E,
  }),
  m = n,
  h = 13e5,
  g = 52428800,
  _ = 64e6,
  v = 1048576,
  y = [0.92, 0.85, 0.78, 0.68],
  b = [0.75, 0.55],
  x = /^image\/hei(?:c|f)$/i,
  S = /\.(?:heic|heif)$/i;
function C(e) {
  return x.test(e.type)
    ? !0
    : (e.type === `` || e.type.toLowerCase() === `application/octet-stream`) && S.test(e.name);
}
function w(e, t, n, r) {
  let i = t;
  for (; i + 8 <= n;) {
    let t = e.getUint32(i),
      a = 8;
    if (t === 1) {
      if (i + 16 > n) return null;
      let r = e.getBigUint64(i + 8);
      if (r > BigInt(2 ** 53 - 1)) return null;
      ((t = Number(r)), (a = 16));
    } else t === 0 && (t = n - i);
    if (t < a || t > n - i) return null;
    let o = i + t;
    if (e.getUint32(i + 4) === r) return { payloadOffset: i + a, endOffset: o };
    i = o;
  }
  return null;
}
async function T(e) {
  let t = await e.slice(0, v).arrayBuffer(),
    n = new DataView(t),
    r = w(n, 0, n.byteLength, 1835365473);
  if (!r || r.payloadOffset + 4 > r.endOffset) return `unreadable`;
  let i = w(n, r.payloadOffset + 4, r.endOffset, 1768977008);
  if (!i) return `unreadable`;
  let a = w(n, i.payloadOffset, i.endOffset, 1768973167);
  if (!a) return `unreadable`;
  let o = a.payloadOffset,
    s = !1;
  for (; o < a.endOffset;) {
    let e = w(n, o, a.endOffset, 1769173093);
    if (!e) break;
    if (e.payloadOffset + 12 > e.endOffset) return `unreadable`;
    let t = n.getUint32(e.payloadOffset + 4),
      r = n.getUint32(e.payloadOffset + 8);
    if (t === 0 || r === 0) return `unreadable`;
    if (t > _ / r) return `too-large`;
    ((s = !0), (o = e.endOffset));
  }
  return s ? null : `unreadable`;
}
function E(e) {
  return new Promise((t, n) => {
    let r = new FileReader();
    (r.addEventListener(`load`, () => {
      typeof r.result == `string` ? t(r.result) : n(Error(`Could not read image data.`));
    }),
      r.addEventListener(`error`, () => {
        n(r.error ?? Error(`Failed to read image.`));
      }),
      r.readAsDataURL(e));
  });
}
function D(e) {
  return `data:${e.type || `application/octet-stream`};base64,`.length + 4 * Math.ceil(e.size / 3);
}
function O(e, t, n) {
  let r = e.slice(e.indexOf(`,`) + 1),
    i = atob(r),
    a = new Uint8Array(i.length);
  for (let e = 0; e < i.length; e += 1) a[e] = i.charCodeAt(e);
  return new File([a], t, { type: n });
}
function k(e, t) {
  let n = t === `image/webp` ? `.webp` : `.jpg`,
    r = e.lastIndexOf(`.`);
  return `${r > 0 ? e.slice(0, r) : e}${n}`;
}
function A() {
  return (
    typeof createImageBitmap == `function` &&
    (typeof OffscreenCanvas == `function` || typeof document < `u`)
  );
}
function j(e, t) {
  if (typeof OffscreenCanvas == `function`) {
    let n = new OffscreenCanvas(e, t),
      r = n.getContext(`2d`);
    return r ? { canvas: n, context: r } : null;
  }
  if (typeof document > `u`) return null;
  let n = document.createElement(`canvas`);
  ((n.width = e), (n.height = t));
  let r = n.getContext(`2d`);
  return r ? { canvas: n, context: r } : null;
}
async function M(e, t, n) {
  let r;
  return (
    (r =
      typeof HTMLCanvasElement < `u` && e instanceof HTMLCanvasElement
        ? await new Promise((r) => e.toBlob(r, n, t))
        : await e.convertToBlob({ type: n, quality: t })),
    r?.type === n ? r : null
  );
}
var N = new WeakMap(),
  P = new WeakMap();
function F(e, t) {
  return (N.set(e, t), t.then((t) => P.set(e, t)), t);
}
function I(e) {
  return P.get(e);
}
function L(e) {
  return N.get(e) ?? F(e, z(e));
}
async function R(e, t) {
  let n = N.get(e);
  if (e === t || !n || N.has(t)) return;
  F(
    t,
    n.then((e) => e ?? z(t)),
  );
  let r = await n;
  r && P.set(t, r);
}
async function z(e) {
  if (C(e)) return J(e).thumbnail;
  if (!A() || e.size > 52428800) return null;
  let t;
  try {
    return ((t = await createImageBitmap(e)), await B(t));
  } catch {
    return null;
  } finally {
    t?.close();
  }
}
async function B(e) {
  try {
    let t = Math.min(e.width, e.height);
    if (t <= 0) return null;
    let n = Math.min(256, t),
      r = j(n, n);
    if (!r) return null;
    r.context.drawImage(e, (e.width - t) / 2, (e.height - t) / 2, t, t, 0, 0, n, n);
    let i = await M(r.canvas, 1, `image/png`);
    return i ? await E(i) : null;
  } catch {
    return null;
  }
}
async function V(e, t, n, r) {
  let i = Math.min(1, t / Math.max(e.width, e.height)),
    a = Math.max(1, Math.round(e.width * i)),
    o = Math.max(1, Math.round(e.height * i)),
    s = j(a, o);
  if (!s) return null;
  let c = r ?? ((await M(s.canvas, y[0], `image/webp`)) ? `image/webp` : `image/jpeg`);
  (c === `image/jpeg` && ((s.context.fillStyle = `#ffffff`), s.context.fillRect(0, 0, a, o)),
    s.context.drawImage(e, 0, 0, a, o));
  for (let e of y) {
    let t = await M(s.canvas, e, c);
    if (!t) break;
    if (D(t) <= n) return { blob: t, mimeType: c, imageSize: { width: a, height: o } };
  }
  return null;
}
async function H(e, t, n) {
  if (!A()) return { ok: !1, reason: `too-large` };
  let r;
  try {
    r = await createImageBitmap(e);
  } catch {
    return { ok: !1, reason: `unreadable` };
  }
  try {
    let e = Math.min(m, Math.max(r.width, r.height)),
      i = !1;
    for (let a of [1, ...b]) {
      let o = Math.max(1, Math.round(e * a)),
        s;
      try {
        s = await V(r, o, t, n);
      } catch {
        i = !0;
        continue;
      }
      if (((i = !1), s))
        return { ok: !0, blob: s.blob, mimeType: s.mimeType, imageSize: s.imageSize };
    }
    return { ok: !1, reason: i ? `unreadable` : `too-large` };
  } finally {
    r.close();
  }
}
async function U(e, t = h) {
  try {
    if (D(e) <= t)
      return {
        ok: !0,
        image: { dataUrl: await E(e), mimeType: e.type, sizeBytes: e.size, recompressed: !1 },
      };
    let n = await H(e, t);
    return n.ok
      ? {
          ok: !0,
          image: {
            dataUrl: await E(n.blob),
            mimeType: n.mimeType,
            sizeBytes: n.blob.size,
            recompressed: !0,
            imageSize: n.imageSize,
          },
        }
      : n;
  } catch {
    return { ok: !1, reason: `unreadable` };
  }
}
async function W(e) {
  let t = r(e.type);
  if (!t || !A() || e.size > 52428800) return null;
  let n;
  try {
    let r = o(new Uint8Array(await e.slice(0, a).arrayBuffer()));
    if (!r || !i(r)) return null;
    n = await createImageBitmap(e, { imageOrientation: `from-image` });
    let s = i(n);
    if (!s) return null;
    let c = j(s.width, s.height);
    if (!c) return null;
    ((c.context.imageSmoothingQuality = `high`), c.context.drawImage(n, 0, 0, s.width, s.height));
    let l = await M(c.canvas, y[0], t);
    return l
      ? { file: new File([l], e.name, { type: t, lastModified: e.lastModified }), imageSize: s }
      : null;
  } catch {
    return null;
  } finally {
    n?.close();
  }
}
async function G(e, t, n) {
  let r = await W(e);
  if (r && r.file.size <= t)
    return { ok: !0, file: r.file, recompressed: !0, imageSize: r.imageSize };
  if (!r && e.size <= t) return { ok: !0, file: e, recompressed: !1 };
  if ((n?.sourceSizeBytes ?? e.size) > 52428800) return { ok: !1, reason: `too-large` };
  let i = Math.floor(t / 3) * 4,
    a = await H(r?.file ?? e, i, n?.preferredMimeType);
  return a.ok
    ? {
        ok: !0,
        file: new File([a.blob], k(e.name || `image`, a.mimeType), { type: a.mimeType }),
        recompressed: !0,
        imageSize: a.imageSize,
      }
    : a;
}
var K = new WeakMap(),
  q = Promise.resolve();
function J(e) {
  let t = K.get(e);
  if (t) return t;
  let n,
    r = new Promise((e) => {
      n = e;
    }),
    i = q.then(() => Y(e, n)).finally(() => n(null));
  q = i.then(
    () => void 0,
    () => void 0,
  );
  let a = { image: i, thumbnail: r };
  return (K.set(e, a), a);
}
async function Y(e, n) {
  if (e.size > 52428800) return { ok: !1, reason: `too-large` };
  let r;
  try {
    let a = await T(e);
    if (a) return { ok: !1, reason: a };
    if (
      ((r =
        typeof createImageBitmap == `function`
          ? await createImageBitmap(e).catch(() => void 0)
          : void 0),
      !r)
    ) {
      let { heicTo: n } = await t(
        async () => {
          let { heicTo: e } = await import(`./heic-to-DeD09f__.js`);
          return { heicTo: e };
        },
        [],
        import.meta.url,
      );
      r = await n({ blob: e, type: `bitmap` });
    }
    let o = i(r) ?? { width: r.width, height: r.height },
      s = j(o.width, o.height);
    if (!s) return { ok: !1, reason: `unreadable` };
    s.context.drawImage(r, 0, 0, o.width, o.height);
    let [c] = await Promise.all([M(s.canvas, y[0], `image/jpeg`), B(r).then(n)]);
    return c
      ? {
          ok: !0,
          file: new File([c], k(e.name || `image`, `image/jpeg`), {
            type: `image/jpeg`,
            lastModified: e.lastModified,
          }),
          recompressed: !0,
          imageSize: o,
        }
      : { ok: !1, reason: `unreadable` };
  } catch {
    return { ok: !1, reason: `unreadable` };
  } finally {
    r?.close();
  }
}
async function X(e, t) {
  if (!C(e)) return G(e, t);
  let n = await J(e).image;
  if (!n.ok || n.file.size <= t) return n;
  let r = await G(n.file, t, { preferredMimeType: `image/jpeg`, sourceSizeBytes: e.size });
  return r.ok ? { ...r, recompressed: !0 } : r;
}
export { p as a, X as c, O as i, I as l, U as n, R as o, L as r, C as s, g as t, E as u };
