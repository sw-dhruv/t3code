import { Ll as e, Rl as t, Ul as n, Vl as r, Xl as i, Zl as a } from "./utils-1Y4QGQo8.js";
var o = /:(\d+)(?::(\d+)|-(\d+))?$/,
  s = /^#L(\d+)(?:C(\d+)|-L?(\d+))?$/i;
function c(e, t) {
  if (!e.trim().toLowerCase().startsWith(`file:`)) return null;
  try {
    let n = new URL(e);
    if (n.protocol.toLowerCase() !== `file:`) return null;
    let r = n.hostname.toLowerCase(),
      a = ``;
    if (r && t)
      try {
        a = new URL(`file://${encodeURIComponent(t)}/`).hostname;
      } catch {}
    let o = r === `localhost` || r === a ? `` : n.hostname,
      s = o ? `\\\\${o}${n.pathname.replaceAll(`/`, `\\`)}` : n.pathname;
    return s.length === 0 ? null : { path: i(s), hash: n.hash };
  } catch {
    return null;
  }
}
function l(e, t = ``) {
  let n = e.match(o),
    r = n ?? t.match(s);
  if (!r?.[1]) return { path: e };
  let i = Number.parseInt(r[1], 10),
    a = r[2] === void 0 ? void 0 : Number.parseInt(r[2], 10),
    c = r[3] === void 0 ? void 0 : Number.parseInt(r[3], 10);
  return {
    path: n ? e.slice(0, -n[0].length) : e,
    ...(i > 0 ? { line: i } : {}),
    ...(a !== void 0 && a > 0 ? { column: a } : {}),
    ...(i > 0 && c !== void 0 && c > i ? { endLine: c } : {}),
  };
}
function u(e) {
  return e.line ? `${e.path}:${e.line}${e.column ? `:${e.column}` : ``}` : e.path;
}
function d(e) {
  return n(e) || /[A-Za-z]:\\/.test(e);
}
function f(e, t, n) {
  let r = e.replace(/[\\/]+$/, ``);
  return n === `\\` ? `${r}\\${t.replaceAll(`/`, `\\`)}` : `${r}/${t.replace(/^\/+/, ``)}`;
}
function p(e) {
  let t = e.match(/^\/Users\/([^/]+)/);
  if (t?.[1]) return `/Users/${t[1]}`;
  let n = e.match(/^\/home\/([^/]+)/);
  if (n?.[1]) return `/home/${n[1]}`;
  let r = e.match(/^([A-Za-z]:[\\/]Users[\\/][^\\/]+)/i);
  if (r?.[1]) return r[1];
}
function m(e, n) {
  let r = l(e),
    { path: i } = r,
    a = i;
  if (i.startsWith(`~/`) || (d(n) && i.startsWith(`~\\`))) {
    let e = p(n);
    if (e) {
      let t = d(e) ? `\\` : `/`;
      a = f(e, i.slice(2), t);
    }
  } else if (!t(i)) {
    let e = d(n) ? `\\` : `/`;
    a = f(n, i.replace(/^(?:\.\/)+/, ``), e);
  }
  return u({ ...r, path: a });
}
function h(e) {
  return e
    .replaceAll(`\\`, `/`)
    .split(`/`)
    .filter((e) => e.length > 0)
    .slice(0, -1);
}
function g(e) {
  let t = new Map();
  for (let n of e) {
    let e = n.replaceAll(`\\`, `/`),
      r = e.split(`/`).filter((e) => e.length > 0),
      i = r[r.length - 1];
    if (!i) continue;
    let a = t.get(i) ?? new Set();
    (a.add(e), t.set(i, a));
  }
  let n = new Map();
  for (let e of t.values()) {
    let t = [...e];
    if (t.length < 2) continue;
    let r = new Map(t.map((e) => [e, h(e)])),
      i = new Map();
    for (let e of r.values())
      for (let t = 1; t <= e.length; t += 1) {
        let n = e.slice(-t).join(`/`);
        i.set(n, (i.get(n) ?? 0) + 1);
      }
    for (let e of t) {
      let t = r.get(e) ?? [],
        a = t.length;
      for (let e = 1; e <= t.length; e += 1) {
        let n = t.slice(-e).join(`/`);
        if (i.get(n) === 1) {
          a = e;
          break;
        }
      }
      if (t.length === 0) continue;
      let o = Math.min(t.length, Math.max(a, 2));
      n.set(e, t.slice(-o).join(`/`));
    }
  }
  return n;
}
function _(t, n) {
  let r = n.get(t.path.replaceAll(`\\`, `/`));
  return [
    e(t.path),
    r,
    t.line ? `L${t.line}${t.endLine ? `–${t.endLine}` : t.column ? `:C${t.column}` : ``}` : void 0,
  ]
    .filter(Boolean)
    .join(` · `);
}
var v = /^(~\/|\.{1,2}\/)/,
  y =
    /^(?:[\p{L}\p{M}\p{N}._$+@()[\]-]+(?: +[\p{L}\p{M}\p{N}._$+@()[\]-]+)*\/)+(?:[\p{L}\p{M}\p{N}._$+@()[\]-]+(?: +[\p{L}\p{M}\p{N}._$+@()[\]-]+)*(?::\d+(?::\d+|-\d+)?)?)?$/u,
  b =
    /^[\p{L}\p{M}\p{N}._$+()[\]-]+(?: +[\p{L}\p{M}\p{N}._$+()[\]-]+)*\.[\p{L}\p{M}\p{N}_-]+(?::\d+(?::\d+|-\d+)?)?$/u,
  x = /^([A-Za-z][A-Za-z0-9+.-]*):(.*)$/,
  S = /:\d+(?::\d+|-\d+)?$/,
  C = /^\d+(?::\d+|-\d+)?$/,
  w = /[\s`]/,
  T = /[\\/]/,
  E = /(?:^|[\\/])(?:\.{3,}|…)(?:[\\/]|$)/,
  D = /\.[A-Za-z0-9_-]+$/,
  O = /\.[^./\\]+$/,
  k = /\d\.\d[^.]*$/,
  ee = /^\d+(?:\.\d+)+$/,
  A = [
    `/Users/`,
    `/home/`,
    `/tmp/`,
    `/var/`,
    `/etc/`,
    `/opt/`,
    `/mnt/`,
    `/Volumes/`,
    `/private/`,
    `/root/`,
    `/usr/`,
    `/bin/`,
    `/sbin/`,
    `/lib/`,
    `/lib64/`,
    `/srv/`,
    `/dev/`,
    `/proc/`,
    `/sys/`,
    `/run/`,
    `/boot/`,
    `/media/`,
    `/workspace/`,
    `/workspaces/`,
  ],
  j = new Set(
    `Makefile.makefile.GNUmakefile.Dockerfile.Containerfile.Justfile.justfile.Rakefile.Gemfile.Procfile.Brewfile.Caddyfile.Vagrantfile.Jenkinsfile.Podfile.Fastfile.BUILD.WORKSPACE.LICENSE.LICENCE.COPYING.NOTICE.AUTHORS.CONTRIBUTORS.CHANGELOG.README.CODEOWNERS`.split(
      `.`,
    ),
  ),
  M = new Set([`localhost`]),
  N = new Set([
    `com`,
    `net`,
    `org`,
    `io`,
    `dev`,
    `app`,
    `ai`,
    `co`,
    `edu`,
    `gov`,
    `mil`,
    `info`,
    `biz`,
    `xyz`,
    `me`,
    `tv`,
    `gg`,
    `chat`,
    `cloud`,
    `site`,
    `online`,
    `tech`,
    `store`,
    `link`,
  ]),
  P = new Set(
    `uk.de.fr.nl.se.no.fi.dk.pl.ch.at.be.es.it.pt.eu.us.ca.au.nz.jp.kr.cn.br.ru.mx.ie.cz.tr.sg.hk.cc`.split(
      `.`,
    ),
  );
function F(e, t) {
  if (e.startsWith(`.`)) return !1;
  let n = e.toLowerCase();
  if (M.has(n) || ee.test(e)) return !0;
  let r = n.split(`.`),
    i = r.at(-1);
  return r.length < 2 || i === void 0 ? !1 : N.has(i) ? !0 : !t && P.has(i);
}
function I(e) {
  let t = e.trim();
  if (t.length === 0 || w.test(t)) return null;
  let r = n(t) ? t : t.replaceAll(`\\`, `/`),
    i = S.test(r);
  if ((!i && !T.test(r)) || E.test(r.replace(S, ``))) return null;
  if (!(v.test(r) || r.startsWith(`/`) || n(r))) {
    let e = r.replace(S, ``);
    if (e.endsWith(`/`) || F(e.split(`/`)[0] ?? e, i)) return null;
    let t =
      e
        .replace(/[/\\]+$/, ``)
        .split(/[\\/]/)
        .at(-1) ?? ``;
    if (k.test(t)) return null;
    if (!D.test(t)) {
      if (!i) return j.has(t) ? r : null;
      if (e.includes(`/`) && !O.test(t) && !j.has(t)) return null;
    }
  }
  return r;
}
function L(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function R(e) {
  let t = e.trim();
  return t.startsWith(`<`) && t.endsWith(`>`) ? t.slice(1, -1) : t;
}
function z(e) {
  let t = e.indexOf(`#`),
    n = t >= 0 ? e.slice(0, t) : e,
    r = t >= 0 ? e.slice(t) : ``,
    i = n.indexOf(`?`);
  return { path: i >= 0 ? n.slice(0, i) : n, hash: r };
}
function B(e) {
  if (/^file:/i.test(e)) {
    let t = c(e);
    return t === null ? null : i(L(t.path));
  }
  return i(L(z(e).path));
}
function V(e, t) {
  let r = G(t);
  if (!r) return !1;
  let i = (e) => e.replaceAll(`\\`, `/`).replace(/^\.\//, ``).replace(/\/+$/, ``),
    a = l(e.trim());
  if (
    (a.line !== void 0 && a.line !== r.line) ||
    (a.column !== void 0 && a.column !== r.column) ||
    (a.endLine !== void 0 && a.endLine !== r.endLine)
  )
    return !1;
  let o = i(a.path),
    s = i(r.path);
  return (
    o.length === 0 ||
    (n(r.path) && ((o = o.toLowerCase()), (s = s.toLowerCase())), s === o || s.endsWith(`/${o}`))
  );
}
function H(e) {
  return v.test(e) || (!e.startsWith(`/`) && !n(e));
}
function U(e) {
  if (!e.startsWith(`/`)) return !1;
  if (A.some((t) => e.startsWith(t)) || S.test(e)) return !0;
  let t = e.slice(e.lastIndexOf(`/`) + 1);
  return j.has(t) || D.test(t);
}
function W(e, t) {
  return n(e) || v.test(e) ? !0 : e.startsWith(`/`) ? U(t) : j.has(e) ? !0 : y.test(t) || b.test(e);
}
function te(e) {
  if (n(e)) return !1;
  let t = e.match(x);
  if (!t) return !1;
  let r = t[2] ?? ``;
  return r.startsWith(`//`) ? !0 : !C.test(r);
}
function G(e) {
  let t = R(e);
  if (t.length === 0 || t.startsWith(`#`) || t.startsWith(`//`)) return null;
  let r = (t.toLowerCase().startsWith(`file:`) ? c(t) : null) ?? z(t),
    a = i(L(r.path.trim())),
    o = L(r.hash.trim());
  if (a.length === 0 || te(a)) return null;
  let s = K(a, o);
  return s || /^[\\/]/.test(a) || n(a)
    ? s
    : a.includes(`\\`)
      ? K(a.replaceAll(`\\`, `/`), o)
      : null;
}
function K(e, t) {
  let n = l(e, t);
  return !E.test(n.path) && W(n.path, e) ? n : null;
}
var q = /(```[\s\S]*?(?:```|$))/,
  J = /`([^`\n]+)`/g;
function Y(e) {
  let t = [],
    n = e.split(q);
  for (let e = 0; e < n.length; e += 2)
    for (let r of (n[e] ?? ``).matchAll(J)) {
      let e = r[1]?.trim();
      e && t.push(e);
    }
  return t;
}
function X(e, t) {
  let n = -1,
    r = -1;
  return (i) => (
    (i >= n && i <= r) || ((t.lastIndex = i), (n = i), (r = t.exec(e)?.index ?? e.length)),
    r
  );
}
function Z(e) {
  let t = X(e, /\S/g),
    n = X(e, /["']/g),
    r = X(e, /\S/g);
  return (i) => {
    let a = t(i);
    if (e[a] === `)`) return a + 1;
    if (a === i || (e[a] !== `"` && e[a] !== `'`)) return null;
    let o = n(a + 1);
    if (o === e.length) return null;
    let s = r(o + 1);
    return e[s] === `)` ? s + 1 : null;
  };
}
var Q = 32;
function ne(e, t) {
  let n = /[\s()\\]/g;
  n.lastIndex = t;
  let r = 0;
  for (;;) {
    let t = n.exec(e)?.index ?? e.length,
      i = e[t];
    if (i === `\\`) /[()\\]/.test(e[t + 1] ?? ``) && (n.lastIndex = t + 2);
    else if (i === `(`) {
      if (r === Q) return null;
      r += 1;
    } else if (i === `)` && r > 0) --r;
    else return r === 0 ? t : null;
  }
}
function re(e) {
  let t = X(e, /\S/g),
    n = X(e, /[>\n]/g),
    r = Z(e),
    i = Z(e);
  return (a) => {
    if (e[a] !== `(`) return null;
    let o = t(a + 1);
    if (e[o] === `<`) {
      let t = n(o + 1);
      if (t > o + 1 && e[t] === `>`) {
        let e = r(t + 1);
        if (e !== null) return { hrefStart: o + 1, hrefEnd: t, end: e };
      }
    }
    let s = ne(e, o);
    if (s === null || s === o) return null;
    let c = i(s);
    return c === null ? null : { hrefStart: o, hrefEnd: s, end: c };
  };
}
function ie(e, t) {
  let n = e.indexOf(`]`, t);
  for (; n !== -1;) {
    let r = 0;
    for (; n - r > t && e[n - r - 1] === `\\`;) r += 1;
    if (r % 2 == 0) return n;
    n = e.indexOf(`]`, n + 1);
  }
  return -1;
}
function ae(e) {
  let t = [],
    n = re(e),
    r = 0;
  for (; r < e.length;) {
    let i = e.indexOf(`[`, r);
    if (i === -1) break;
    let a = ie(e, i + 1);
    if (a === -1) break;
    r = a + 1;
    let o = n(r);
    if (!o) continue;
    r = o.end;
    let s = e.slice(o.hrefStart, o.hrefEnd).trim();
    s && t.push(s);
  }
  return t;
}
function oe(e, t, n = t) {
  if (!e) return null;
  let i = G(e);
  if (!i) return null;
  let o = u(i);
  return H(o) ? (n ? m(o, n) : null) : r(i.path) && a(i.path, t) === null ? null : o;
}
function se(e) {
  return /^[A-Za-z]:[\\/]/.test(L(e));
}
function ce(e) {
  let t = [];
  for (let n of e.matchAll(/(^|[\s(["'])(\/[^\s<>"'`]+)/g)) {
    let e = n[2],
      r = 0,
      i = 0;
    for (let t of e)
      (t === `(` && (r += 1), t === `)` && --r, t === `[` && (i += 1), t === `]` && --i);
    let a = e.length;
    for (; a > 0;) {
      let t = e[a - 1];
      if (t === `)` && r < 0) r += 1;
      else if (t === `]` && i < 0) i += 1;
      else if (!`.,;!?:`.includes(t)) break;
      --a;
    }
    let o = e.slice(0, a);
    if (
      (o.endsWith(`/`) && e.startsWith(`...`, a)) ||
      (!A.some((e) => o.startsWith(e)) && !S.test(o))
    )
      continue;
    let s = o.slice(o.lastIndexOf(`/`) + 1);
    (S.test(o) || D.test(s) || j.has(s)) &&
      G(o) &&
      t.push({ index: n.index + n[1].length, path: o });
  }
  return t;
}
function $(e) {
  let t = n(e) || e.startsWith(`//`),
    r = t ? e.replaceAll(`\\`, `/`) : e,
    i = t
      ? /^(?:[a-z]:\/|\/\/[^/]+\/[^/]+(?:\/|$))/i.exec(r)?.[0]
      : r.startsWith(`/`)
        ? `/`
        : void 0;
  if (!i) return;
  let a = [];
  for (let e of r.slice(i.length).split(`/`)) e && e !== `.` && (e === `..` ? a.pop() : a.push(e));
  let o = i.replace(/\/$/, ``);
  return { root: t ? o.toLowerCase() : o, segments: a, windows: t };
}
function le(e, t) {
  let n = $(e),
    r = t ? $(t) : void 0;
  return !n ||
    !r ||
    n.windows !== r.windows ||
    n.root !== r.root ||
    n.segments.length <= r.segments.length ||
    !r.segments.every((e, t) =>
      r.windows ? e.toLowerCase() === n.segments[t]?.toLowerCase() : e === n.segments[t],
    )
    ? { kind: `file`, path: e }
    : { kind: `file`, path: e, relativePath: n.segments.slice(r.segments.length).join(`/`) };
}
function ue(e) {
  if (/^(?:https?:\/\/|\/\/)/i.test(e))
    try {
      let t = new URL(e.startsWith(`//`) ? `https:${e}` : e);
      return t.protocol === `http:` || t.protocol === `https:` ? { kind: `url`, url: e } : void 0;
    } catch {
      return;
    }
}
function de(e) {
  if (e.kind === `file`) {
    let t = n(e.path) || e.path.startsWith(`//`);
    return e.path.split(t ? /[\\/]/ : `/`).at(-1) || void 0;
  }
  let t;
  try {
    let n = e.url;
    t = new URL(n.startsWith(`//`) ? `https:${n}` : n).pathname.split(`/`).at(-1);
  } catch {
    return;
  }
  return t ? L(t) : void 0;
}
export {
  l as S,
  g as _,
  Y as a,
  c as b,
  V as c,
  B as d,
  R as f,
  z as g,
  L as h,
  ce as i,
  H as l,
  oe as m,
  de as n,
  ae as o,
  G as p,
  ue as r,
  I as s,
  le as t,
  se as u,
  _ as v,
  m as x,
  u as y,
};
