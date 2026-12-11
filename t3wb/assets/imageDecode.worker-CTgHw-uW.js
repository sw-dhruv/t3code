function e(e) {
  let t = new DataView(e);
  if (e.byteLength < 8) throw Error(`Invalid TIFF metadata.`);
  let n = t.getUint16(0),
    r = n === 18761;
  if (![18761, 19789].includes(n) || t.getUint16(2, r) !== 42)
    throw Error(`Invalid TIFF metadata.`);
  let i = /* @__PURE__ */ new Set(),
    a = 0,
    o = 0,
    s = (n, c) => {
      if (c > 8 || i.has(n) || n < 8 || n + 2 > e.byteLength) throw Error(`Invalid TIFF metadata.`);
      i.add(n);
      let l = t.getUint16(n, r);
      if (((a += l), a > 2048 || n + 2 + l * 12 + 4 > e.byteLength))
        throw Error(`This TIFF has too much or truncated metadata.`);
      for (let i = 0; i < l; i++) {
        let a = n + 2 + i * 12,
          l = t.getUint16(a, r),
          u = t.getUint16(a + 2, r),
          d = t.getUint32(a + 4, r),
          f = [0, 1, 1, 2, 4, 8, 1, 1, 2, 4, 8, 4, 8][u];
        if (!f) throw Error(`Unsupported TIFF metadata type.`);
        let p = d * f,
          m = p > 4 ? t.getUint32(a + 8, r) : a + 8;
        if (((o += d * Math.max(16, f)), m + p > e.byteLength || o > 8388608))
          throw Error(`This TIFF has too much or truncated metadata.`);
        if (l === 34665 || l === 34853) {
          if (u !== 4 || d !== 1) throw Error(`Invalid TIFF metadata pointer.`);
          s(t.getUint32(a + 8, r), c + 1);
        }
      }
    };
  s(t.getUint32(4, r), 0);
}
function t(e, t) {
  if (!(e > 0 && t > 0) || e > 16384 || t > 16384 || e > 32e6 / t)
    throw Error(`Image previews are limited to 32 megapixels and 16,384 pixels per side.`);
}
function n(e) {
  let n = new DataView(e),
    r = !1,
    i = 0,
    a = (o, s, c) => {
      if (c > 4) return;
      let l = o;
      for (; l + 8 <= s;) {
        if (++i > 2048) throw Error(`This image has too much metadata.`);
        let o = n.getUint32(l),
          u = 8;
        if (o === 1) {
          if (l + 16 > s) throw Error(`Invalid HEIF metadata.`);
          let t = n.getBigUint64(l + 8);
          if (t > BigInt(e.byteLength)) throw Error(`Invalid HEIF metadata.`);
          ((o = Number(t)), (u = 16));
        } else o === 0 && (o = s - l);
        if (o < u || l + o > s) throw Error(`Invalid HEIF metadata.`);
        let d = n.getUint32(l + 4);
        if (d === 1769173093) {
          if (o < u + 12) throw Error(`Invalid HEIF dimensions.`);
          (t(n.getUint32(l + u + 4), n.getUint32(l + u + 8)), (r = !0));
        } else
          (d === 1835365473 || d === 1768977008 || d === 1768973167) &&
            a(l + u + (d === 1835365473 ? 4 : 0), l + o, c + 1);
        l += o;
      }
    };
  if ((a(0, e.byteLength, 0), !r)) throw Error(`This HEIF image has no readable dimensions.`);
}
function r(e, t) {
  let n = /* @__PURE__ */ new Uint16Array(4096).fill(1, 0, 256),
    r = 9,
    i = 0,
    a = 258,
    o = 0,
    s = 0;
  for (; i + r <= e.length * 8;) {
    let c = 0;
    for (let t = 0; t < r; t++, i++) c = (c << 1) | ((e[i >> 3] >> (7 - (i & 7))) & 1);
    if (c === 257) return;
    if (c === 256) {
      ((r = 9), (a = 258), (o = 0));
      continue;
    }
    let l = c < a ? n[c] : c === a && o ? o + 1 : 0;
    if (!l || (s += l) > t) throw Error(`Invalid or oversized TIFF strip.`);
    if (o) {
      if (a >= 4096) throw Error(`Invalid TIFF LZW dictionary.`);
      ((n[a++] = o + 1), a === (1 << r) - 1 && r < 12 && r++);
    }
    o = l;
  }
  throw Error(`Truncated TIFF strip.`);
}
async function i(e, n) {
  let i = n.tiled ? n.tileOffsets : n.stripOffsets,
    a = n.tiled ? n.tileByteCounts : n.stripByteCounts,
    o = n.tiled ? n.tileWidth : n.width,
    s = n.tiled ? n.tileHeight : Math.min(n.rowsPerStrip, n.height);
  t(o, s);
  let c = o * s * n.components * (n.bitsPerSample / 8);
  if (!i?.length || i.length > 2048 || a?.length !== i.length)
    throw Error(`Unsupported TIFF strip layout.`);
  let l = 0;
  for (let t = 0; t < i.length; t++) {
    let o = i[t],
      s = a[t];
    if (o < 0 || s < 1 || o + s > e.byteLength) throw Error(`Invalid TIFF strip.`);
    let u = new Uint8Array(e, o, s);
    if (n.compression === 5) r(u, c);
    else if (n.compression === 8 || n.compression === 32946) {
      let e = new Blob([u]).stream().pipeThrough(new DecompressionStream(`deflate`)).getReader(),
        t = 0;
      try {
        for (;;) {
          let { value: n, done: r } = await e.read();
          if (r) break;
          if ((t += n.length) > c) throw Error(`Oversized TIFF strip.`);
        }
      } finally {
        await e.cancel();
      }
    } else if (n.compression !== 1) throw Error(`This TIFF compression is not supported.`);
    if (((l += c), l > 268435456)) throw Error(`This TIFF has too much image data.`);
  }
}
async function a(r, a) {
  if (r.byteLength > 52428800) throw Error(`Preview limited to files under 50 MB.`);
  if (a) {
    n(r);
    let { heicTo: e } = await import(`./heic-to-VOBAXtBH.js`);
    return await e({ blob: new Blob([r]), type: `image/png` });
  }
  let { decode: o } = await import(`./lib-Bj54mP6r.js`);
  e(r);
  let s = o(r, { ignoreImageData: !0, pages: [0] })[0];
  if (!s) throw Error(`This TIFF has no readable image.`);
  if ((t(s.width, s.height), s.orientation && s.orientation !== 1))
    throw Error(`This TIFF orientation is not supported.`);
  if (
    (s.tiled && s.components > 1) ||
    ![1, 2, 3, 4].includes(s.components) ||
    ![8, 16].includes(s.bitsPerSample) ||
    ![0, 1, 2, 3].includes(s.type)
  )
    throw Error(`This TIFF color format is not supported.`);
  await i(r, s);
  let c = o(r, { pages: [0] })[0],
    l = new Uint8ClampedArray(c.width * c.height * 4),
    u = c.bitsPerSample === 16 ? 257 : 1,
    d = c.palette;
  for (let e = 0; e < c.width * c.height; e++) {
    let t = e * c.components;
    if (d) {
      let n = d[c.data[t]] ?? [0, 0, 0];
      for (let t = 0; t < 3; t++) l[e * 4 + t] = n[t] / 257;
    } else if (c.type === 2) for (let n = 0; n < 3; n++) l[e * 4 + n] = c.data[t + n] / u;
    else {
      let n = c.data[t] / u;
      l.fill(n, e * 4, e * 4 + 3);
    }
    l[e * 4 + 3] = c.alpha ? c.data[t + c.components - 1] / u : 255;
  }
  let f = new OffscreenCanvas(c.width, c.height),
    p = f.getContext(`2d`);
  if (!p) throw Error(`Image decoding is unavailable.`);
  return (
    p.putImageData(new ImageData(l, c.width, c.height), 0, 0),
    await f.convertToBlob({ type: `image/png` })
  );
}
self.addEventListener(`message`, (e) => {
  a(e.data.bytes, e.data.heif).then(
    (e) => self.postMessage({ blob: e }, { transfer: [] }),
    (e) =>
      self.postMessage(
        { error: e instanceof Error ? e.message : `Could not decode this image.` },
        { transfer: [] },
      ),
  );
});
