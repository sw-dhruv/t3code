import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import {
  Bu as i,
  Gb as a,
  Kl as o,
  Rl as s,
  Vl as c,
  Yl as l,
  bh as u,
  eg as d,
} from "./utils-1Y4QGQo8.js";
import { Y as f } from "./entities-rSoMGcP1.js";
import { o as p } from "./session-Ccn5ptHQ.js";
import { n as m } from "./query-DMRAeGKJ.js";
import { S as h, b as g, h as _, x as v } from "./mediaReference-B01TaCs4.js";
import { t as y } from "./use-atom-command-BASHMMfv.js";
var b = /https?:\/\/[^\s"'`<>]+/giu,
  x = /^PS ((?:[A-Za-z]:[\\/]|\\\\|\/)[^>\r\n]*)>/u,
  S =
    /(?:~[\\/]|\.{1,2}[\\/]|\/|[A-Za-z]:[\\/]|\\\\)[^\s"'`<>]+|(?<![\p{L}\p{M}\p{N}._$+@-])[\p{L}\p{M}\p{N}._$+@-]+(?:(?:[\\/](?:[\p{L}\p{M}\p{N}._$+@-]|\[{1,2}[\p{L}\p{M}\p{N}._-]+\]{1,2}|\([\p{L}\p{M}\p{N}._-]+\)(?=[\\/]))+)+|\.\p{L}[\p{L}\p{M}\p{N}_-]*(?=:\d+:\d|\(\d+,\d+\):\s+(?:error|warning) TS\d+:))(?:(?::\d+){1,2}|\(\d+,\d+\)(?=:\s+(?:error|warning) TS\d+:))?/gu,
  C =
    /(["'`])(?<path>(?:~[\\/]|\.{1,2}[\\/]|\/|[A-Za-z]:[\\/]|\\\\|[\p{L}\p{M}\p{N}._ -]+[\\/])[^\r\n]*?|[\p{L}\p{M}\p{N}._ -]+\.[\p{L}\p{M}\p{N}_-]+(?::\d+){0,2})\1(?<position>(?::\d+){0,2})/gu,
  w = /[.,;!?]+$/,
  T = /[.,;:!?]+$/,
  E =
    /(?:^|[\s"'`])(?:GET|HEAD|POST|PUT|PATCH|DELETE|OPTIONS|CONNECT|TRACE|proxying)\s+["'`]?(?:\/|[A-Za-z0-9_-]+\/)[^\s?]*\?\S*/g,
  D = /(?<![A-Za-z\d+.-])[+-]?[A-Za-z][A-Za-z\d+.-]+:\/\/[^\s"'`<>]+/gu,
  O = /(?<![\w.@-])[\w.-]+@[\w.-]+:[^\s"'`<>]+/gu;
function k(e, t) {
  let n = e.replace(t === `path` ? T : w, ``);
  if (n.length === 0) return n;
  let r = n.length,
    i = (e, t) => {
      if (n[r - 1] !== t) return;
      let i = n.split(t).length - n.split(e).length;
      for (; i > 0 && n[r - 1] === t;) (--r, --i);
    };
  return (i(`(`, `)`), i(`[`, `]`), i(`{`, `}`), n.slice(0, r));
}
function A(e, t) {
  return e.start < t.end && t.start < e.end;
}
function j(e, t, n, r) {
  let i = [];
  n.lastIndex = 0;
  for (let a of e.matchAll(n)) {
    let n = a.groups?.path,
      o = n === void 0 ? a[0] : n + (a.groups?.position ?? ``),
      s = a.index + (n === void 0 ? 0 : 1);
    if (s < 0 || o.length === 0) continue;
    let c = n === void 0 ? k(o, t) : o;
    if (c.length === 0 || (t === `path` && N(c))) continue;
    let l = {
      kind: t,
      text:
        t === `path` && /^:\s+(?:error|warning) TS\d+:/u.test(e.slice(s + c.length))
          ? c.replace(/\((\d+),(\d+)\)$/, `:$1:$2`)
          : c,
      start: s,
      end: s + c.length + +!!a.groups?.position,
    };
    [...r, ...i].some((e) => A(l, e)) || i.push(l);
  }
  return i;
}
function M(e) {
  let t = x.exec(e)?.[1],
    n = t ? [{ kind: `path`, text: t, start: 3, end: 3 + t.length }] : [],
    r = Array.from([...e.matchAll(E), ...e.matchAll(D)], (e) => ({
      start: e.index,
      end: e.index + e[0].length,
    })),
    i = Array.from(e.matchAll(O), (e) => ({
      start: e.index + e[0].indexOf(`:`) + 1,
      end: e.index + e[0].length,
    })),
    a = j(e, `url`, b, n),
    o = j(e, `path`, C, [...n, ...a]),
    s = j(e, `path`, S, [...n, ...a, ...o]);
  return [...n, ...a, ...o, ...s]
    .filter(
      (e) =>
        e.kind === `url` ||
        (!r.some((t) => A(e, t)) && !i.some((t) => e.start >= t.start && e.end <= t.end)),
    )
    .toSorted((e, t) => e.start - t.start);
}
function N(e) {
  return /^https?:\/\//iu.test(e);
}
function P(e, t, n) {
  let r = /^file:\/\//iu.test(e) ? g(e, n) : null;
  if (!r) return v(e, t);
  let i = new URL(e);
  return (r.path.startsWith(`\\`) || (i.hostname = ``), i.href);
}
function F(e, t) {
  let n = t(e - 1);
  if (!n) return null;
  let r = e,
    i = n;
  for (; r > 1 && i.isWrapped;) {
    let e = t(r - 2);
    if (!e) return null;
    (--r, (i = e));
  }
  let a = [],
    o = 0,
    s = r;
  for (;;) {
    let e = t(s - 1);
    if (!e) break;
    let n = t(s)?.isWrapped === !0,
      r = e.translateToString(!n);
    if (
      (a.push({ bufferLineNumber: s, text: r, startIndex: o, endIndex: o + r.length }),
      (o += r.length),
      !n)
    )
      break;
    s += 1;
  }
  return { text: a.map((e) => e.text).join(``), segments: a };
}
function I(e, t = typeof navigator > `u` ? `` : navigator.platform) {
  return t.length === 0 ? !1 : d(t) ? e.metaKey && !e.ctrlKey : e.ctrlKey && !e.metaKey;
}
var L = n(),
  R = e(t(), 1),
  z = e(r(), 1),
  B = (0, R.createContext)(null),
  V = u(void 0);
function H(e) {
  let t = (0, L.c)(12),
    { threadRef: n, cwd: r, checkpoints: a, children: o } = e,
    s;
  (t[0] === n ? (s = t[1]) : ((s = n ? f.fileMetadataThread(n) : V), (t[0] = n), (t[1] = s)), i(s));
  let c;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = { reportFailure: !1 }), (t[2] = c))
    : (c = t[2]);
  let u = y(f.invalidateFileMetadata, c),
    d = (0, R.useRef)(null),
    p,
    m;
  (t[3] !== a || t[4] !== r || t[5] !== u || t[6] !== n
    ? ((p = () => {
        if (!n || !r || !a) {
          d.current = null;
          return;
        }
        let e = d.current;
        if (
          ((d.current = { ...n, cwd: r, checkpoints: a }),
          !e || e.environmentId !== n.environmentId || e.threadId !== n.threadId || e.cwd !== r)
        )
          return;
        let t = new Map(e.checkpoints.map(U)),
          i = new Set();
        for (let e of a) {
          let n = t.get(e.id);
          if ((t.delete(e.id), n?.files !== e.files || n?.status !== e.status)) {
            for (let t of e.files) i.add(l(t.path, r));
            for (let e of n?.files ?? []) i.add(l(e.path, r));
          }
        }
        for (let e of t.values()) for (let t of e.files) i.add(l(t.path, r));
        i.size > 0 && u({ environmentId: n.environmentId, input: { paths: [...i] } });
      }),
      (m = [n, r, a, u]),
      (t[3] = a),
      (t[4] = r),
      (t[5] = u),
      (t[6] = n),
      (t[7] = p),
      (t[8] = m))
    : ((p = t[7]), (m = t[8])),
    (0, R.useEffect)(p, m));
  let h;
  return (
    t[9] !== o || t[10] !== n
      ? ((h = (0, z.jsx)(B, { value: n, children: o })), (t[9] = o), (t[10] = n), (t[11] = h))
      : (h = t[11]),
    h
  );
}
function U(e) {
  return [e.id, e];
}
function W(e, t, n, r) {
  let i = /^file:\/\//iu.test(t) ? g(t) : null,
    a = h(t).path,
    l = o(i ? _(i.path) : a.startsWith(`~/`) || !n ? a : v(a, n));
  return (s(l) || l.startsWith(`~/`)) && !c(l) && l.length <= 512
    ? f.fileMetadata({
        environmentId: e,
        input: { path: l, ...(r?.environmentId === e ? { threadId: r.threadId } : {}) },
      })
    : null;
}
function G(e, t, n) {
  let r = (0, L.c)(6),
    i = p(e ?? null, a),
    o = (0, R.useContext)(B),
    s;
  return (
    r[0] !== i || r[1] !== n || r[2] !== e || r[3] !== t || r[4] !== o
      ? ((s = e && i ? W(e, t, n, o) : null),
        (r[0] = i),
        (r[1] = n),
        (r[2] = e),
        (r[3] = t),
        (r[4] = o),
        (r[5] = s))
      : (s = r[5]),
    m(s).data
  );
}
export { F as a, N as c, H as i, P as l, G as n, M as o, B as r, I as s, W as t };
