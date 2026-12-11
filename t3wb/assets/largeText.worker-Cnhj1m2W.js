new Set(
  /* @__PURE__ */ new Map([
    [`gif`, `image/gif`],
    [`jpeg`, `image/jpeg`],
    [`jpg`, `image/jpeg`],
    [`png`, `image/png`],
    [`webp`, `image/webp`],
  ]).values(),
);
function e(e, n, r = { maxRows: 100, maxColumns: 30, maxCellLength: 2e3 }) {
  n === `,` && r.detectCsv !== !1 && (n = t(e));
  let i = [],
    a = [],
    o = ``,
    s = !1,
    c = !1,
    l = +(e.charCodeAt(0) === 65279),
    u = () => {
      if (o.length > r.maxCellLength) {
        let e = r.maxCellLength,
          t = o.charCodeAt(e - 1),
          n = o.charCodeAt(e);
        (t >= 55296 && t <= 56319 && n >= 56320 && n <= 57343 && e--,
          (o = o.slice(0, e)),
          (c = !0));
      }
      (a.length < r.maxColumns ? a.push(o) : (c = !0), (o = ``));
    };
  for (let t = l; t < e.length; t++) {
    let d = e[t];
    if (d === `"`) {
      if (s && e[t + 1] === `"`) {
        (o.length <= r.maxCellLength ? (o += `"`) : (c = !0), t++);
        continue;
      }
      if (s || o === ``) {
        s = !s;
        continue;
      }
    }
    if (
      !s &&
      (d === n ||
        d ===
          `
` ||
        d === `\r`)
    ) {
      if (
        (u(),
        d !== n &&
          (i.push(a),
          (a = []),
          d === `\r` &&
            e[t + 1] ===
              `
` &&
            t++,
          (l = t + 1),
          i.length === r.maxRows))
      )
        return { rows: i, truncated: c || t < e.length - 1 };
    } else o.length <= r.maxCellLength ? (o += d) : (c = !0);
  }
  return (l < e.length && (u(), i.push(a)), { rows: i, truncated: c || s });
}
function t(e) {
  let t = [0, 0],
    n = [0, 0],
    r = 0,
    i = !1,
    a = !1,
    o = !0;
  for (let s = +(e.charCodeAt(0) === 65279); s < e.length; s++) {
    let c = e[s];
    if (a) {
      if (c !== `"`) continue;
      e[s + 1] === `"` ? s++ : (a = !1);
    } else if (c === `"` && o) a = !0;
    else if (
      c ===
        `
` ||
      c === `\r`
    ) {
      if (r === 1) break;
      (c === `\r` &&
        e[s + 1] ===
          `
` &&
        s++,
        (r = 1),
        (o = !0));
      continue;
    } else c === `,` ? t[r]++ : c === `;` && n[r]++;
    ((i ||= r === 1), (o = c === `,` || c === `;`));
  }
  if (n[0] <= t[0]) return `,`;
  if (!i) return `;`;
  let s = t[0] > 0 && t[1] === t[0];
  return n[1] === n[0] && !s ? `;` : `,`;
}
const n = 1024,
  r = [],
  i = [/* @__PURE__ */ new Uint32Array(65536)];
let a = 1,
  o = 0,
  s = null,
  c = !1,
  l = 1;
function u(e) {
  self.postMessage(e, { transfer: [] });
}
function d(e) {
  return i[e >>> 16][e & 65535];
}
function f(e, t) {
  ((i[e >>> 16] ??= /* @__PURE__ */ new Uint32Array(65536)), (i[e >>> 16][e & 65535] = t));
}
async function p(e, t) {
  let n = 0,
    i = r.length;
  for (; n + 1 < i;) {
    let t = (n + i) >>> 1;
    r[t].start <= e ? (n = t) : (i = t);
  }
  let a = [];
  for (let i = n; i < r.length; i++) {
    let n = r[i];
    if (n.start >= t) break;
    a.push(n.blob.slice(Math.max(0, e - n.start), t - n.start));
  }
  return new TextDecoder(`utf-8`, { fatal: !0 }).decode(await new Blob(a).arrayBuffer());
}
async function m(t) {
  let r = t * 32,
    i = Math.min(a - 1, r + 32);
  if (r >= i) return;
  let o = await p(d(r), d(i));
  u({
    type: `page`,
    index: t,
    rows: s
      ? e(o, s, { maxRows: 32, maxColumns: n, maxCellLength: 1048576, detectCsv: !1 }).rows
      : o
          .replace(/\r?\n$|\r$/, ``)
          .split(/\r\n|\n|\r/)
          .map((e) => [e]),
  });
}
async function h(e) {
  s = e.delimiter;
  let i =
    e.sizeBytes === 0
      ? new Response(new Blob([]))
      : e.text === void 0
        ? await fetch(e.src, { headers: { Range: `bytes=0-268435456` }, cache: `no-store` })
        : new Response(new Blob([e.text]));
  if (
    (i.status === 416 &&
      i.headers.get(`content-range`) === `bytes */0` &&
      (await i.body?.cancel(), (i = new Response(new Blob([])))),
    !i.ok || !i.body)
  )
    throw Error(`The file could not be loaded. Close it and try again.`);
  let p = Number(i.headers.get(`content-range`)?.split(`/`)[1] ?? i.headers.get(`content-length`));
  if (p > 268435456)
    throw (await i.body.cancel(), Error(`Text previews support files up to 256 MB.`));
  let h = i.body.getReader(),
    g = 0,
    _ = !0,
    v = !1,
    y = 1,
    b = !1;
  try {
    let e;
    if (s === `,`) {
      let n = [],
        r = 0,
        i = !1,
        a = 0,
        o = 0;
      for (; r <= 1048576 && a < 2;) {
        let e = await h.read();
        if (e.done) break;
        (n.push(e.value), (r += e.value.length));
        for (let t of e.value)
          (t === 34 ? (i = !i) : !i && (t === 13 || (t === 10 && o !== 13)) && a++, (o = t));
      }
      ((e = new Uint8Array(await new Blob(n).arrayBuffer())), (s = t(new TextDecoder().decode(e))));
    }
    for (;;) {
      let { value: t, done: i } = e ? { value: e, done: !1 } : await h.read();
      if (((e = void 0), i)) break;
      if (o + t.length > 268435456) throw Error(`Text previews support files up to 256 MB.`);
      r.push({ start: o, blob: new Blob([t]) });
      for (let e = 0; e < t.length; e++) {
        let r = t[e],
          i = o + e;
        if (!((i === 0 && r === 239) || (i === 1 && r === 187) || (i === 2 && r === 191))) {
          if (r === 0) throw Error(`This file contains binary data.`);
          if (i - d(a - 1) > 1048576)
            throw Error(`A line or record exceeds the 1 MB preview limit.`);
          if (v && ((v = !1), r === 10)) f(a - 1, i + 1);
          else {
            if (s) {
              if (g === 1) {
                r === 34 && (g = 2);
                continue;
              }
              if (g === 2) {
                if (r === 34) {
                  g = 1;
                  continue;
                }
                g = 0;
              }
              if (r === 34 && _) {
                ((g = 1), (_ = !1));
                continue;
              }
              if (r === s.charCodeAt(0)) {
                (y++, (_ = !0));
                continue;
              }
            }
            if (r === 10 || r === 13) {
              if (a > 5e6) throw Error(`Text previews support up to 5 million rows.`);
              (f(a++, i + 1), (l = Math.min(n, Math.max(l, y))), (y = 1), (_ = !0), (v = r === 13));
            } else _ = !1;
          }
        }
      }
      ((o += t.length),
        !b &&
          a > 1 &&
          (u({ type: `meta`, count: a - 1, columns: l, complete: !1, sizeBytes: o }),
          await m(0),
          (b = !0)));
    }
    if (p > 0 && o !== p) throw Error(`The file download was incomplete. Close it and try again.`);
    if (o > d(a - 1)) {
      if (a > 5e6) throw Error(`Text previews support up to 5 million rows.`);
      (f(a++, o), (l = Math.min(n, Math.max(l, y))));
    }
    ((c = !0),
      u({ type: `meta`, count: a - 1, columns: l, complete: c, sizeBytes: o }),
      await m(0));
  } finally {
    await h.cancel();
  }
}
self.addEventListener(`message`, (e) => {
  let t = e.data;
  (t.type === `open`
    ? h(t)
    : t.type === `page`
      ? m(t.index)
      : c
        ? p(0, o).then((e) => u({ type: `copy`, text: e }))
        : Promise.reject(
            /* @__PURE__ */ Error(`Wait for the file to finish loading before copying.`),
          )
  ).catch((e) =>
    u({
      type: `error`,
      operation: t.type,
      message: e instanceof Error ? e.message : `Could not read this file.`,
    }),
  );
});
