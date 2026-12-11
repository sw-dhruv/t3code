import {
  Bl as e,
  CD as t,
  Gl as n,
  Tl as r,
  Wl as i,
  dO as a,
  eO as o,
  fO as s,
  mO as c,
  pO as l,
  uO as u,
  zl as d,
} from "./utils-1Y4QGQo8.js";
import { l as f, r as p, s as m, t as h } from "./projects-DaLiVUd5.js";
var g = /^(?:[^@/\s]+@)?(\[[^\]@/\s]+\]|[^:/\s[\]]+):(?!\/)(.+)$/,
  _ = /^ssh:\/\/(?:[^/\s]*@)?(\[[^\]@/\s]+\]|[^@:/\s]+)(:\d+)?\/(.+)$/,
  v = /^https?:\/\/(?:[^/\s]*@)?(\[[^\]@/\s]+\]|[^@:/\s]+)(:\d+)?\/(.+)$/;
function y(e) {
  let t = e.trim(),
    n = _.exec(t);
  if (n) return { protocol: `ssh`, host: n[1], path: n[3], customPort: !!n[2], scp: !1 };
  let r = v.exec(t);
  if (r) return { protocol: `https`, host: r[1], path: r[3], customPort: !!r[2], scp: !1 };
  let i = g.exec(t);
  return i ? { protocol: `ssh`, host: i[1], path: i[2], customPort: !1, scp: !0 } : null;
}
function b(e) {
  return y(e)?.protocol ?? null;
}
function x(e, t) {
  let n = y(e);
  if (!n) return null;
  if (n.protocol === t) return e.trim();
  if (n.customPort) return null;
  if (n.protocol === `ssh` && n.host.toLowerCase() === `ssh.dev.azure.com`) {
    let e = /^v3\/([^/?#]+)\/([^/?#]+)\/([^/?#]+)$/.exec(n.path);
    return e ? `https://dev.azure.com/${e[1]}/${e[2]}/_git/${e[3]}` : null;
  }
  if (n.protocol === `https` && n.host.toLowerCase() === `dev.azure.com`) {
    let e = /^([^/?#]+)\/([^/?#]+)\/_git\/([^/?#]+)$/.exec(n.path);
    return e ? `git@ssh.dev.azure.com:v3/${e[1]}/${e[2]}/${e[3]}` : null;
  }
  try {
    if (t === `ssh`) return `git@${n.host}:${decodeURIComponent(n.path)}`;
    let e = n.scp ? n.path.split(`/`).map(encodeURIComponent).join(`/`) : n.path;
    return `https://${n.host}/${e}`;
  } catch {
    return null;
  }
}
var S = /^\.{1,2}$|[\\:*?"<>|\p{Cc}]|[ .]$/u,
  C = /^(?:con|prn|aux|nul|conin\$|conout\$|com[0-9¹²³]|lpt[0-9¹²³])(?: *\.| *$)/i;
function w(e) {
  if (i(e.trim())) return null;
  let t = y(e);
  if (!t) return null;
  let n = t.path.split(/[?#]/)[0];
  try {
    t.scp || (n = decodeURIComponent(n));
  } catch {
    return null;
  }
  let r = [t.host, ...n.split(`/`).filter(Boolean)],
    a = r.at(-1);
  return (
    a.endsWith(`.git`) && (r[r.length - 1] = a.slice(0, -4)),
    r.length < 2 || r.some((e) => e === `` || S.test(e) || C.test(e)) ? null : r.join(`/`)
  );
}
function T(e) {
  return e === `connected`;
}
function E(e, t) {
  return T(e) ? (t?.scratchWorkspaceRoot ?? null) : null;
}
var D = r.definitions.map((e) => e.kind);
function O(e) {
  return e === `url` ? `Git URL` : r.get(e).pickerLabel;
}
function k(e) {
  return e === `url` ? `URL` : r.get(e).repositoryPathHint;
}
function A(e) {
  return e === `url` ? null : e;
}
var j = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})\/[A-Za-z0-9._-]+(?:\.git)?$/;
function M(e) {
  let t = r.get(void 0);
  if (t.publicHost === null) return null;
  let n = e.endsWith(`.git`) ? e : `${e}.git`;
  return t.defaultCloneTransport === `https`
    ? `https://${t.publicHost}/${n}`
    : `git@${t.publicHost}:${n}`;
}
var N = /^[A-Za-z0-9](?:[A-Za-z0-9_-]{0,38})\/+$/,
  P = `Enter the full owner/repository name.`;
function F(e, t) {
  return e !== `github` || !N.test(t.trim()) ? null : P;
}
function I(e) {
  let t = e.trim();
  return j.test(t) ? (M(t) ?? t) : (r.repositoryUrlFromPage(t) ?? t);
}
function L(e) {
  return r.get(e.provider).defaultCloneTransport === `https` ? e.url : e.sshUrl;
}
function R(e, t) {
  return e?.[t] ?? t === r.get(void 0).kind;
}
function z(e, n) {
  return t(
    D.filter((e) => R(n, e)),
    c(s({ ready: l(u), label: a }), (t) => ({ ready: e(t).ready, label: O(t) })),
  );
}
var B = { ready: !0, hint: null },
  V = { ready: !1, hint: `Provider status unavailable. Open Source Control settings and rescan.` };
function H(e) {
  let t = new Map((e?.sourceControlProviders ?? []).map((e) => [e.kind, e]));
  return (e) => {
    if (e === `url`) return B;
    let n = t.get(e);
    return n
      ? n.status === `available`
        ? n.auth.status === `unauthenticated`
          ? {
              ready: !1,
              hint:
                o(n.auth.detail) ??
                `${n.label} is not authenticated. Open Source Control settings for setup guidance.`,
            }
          : B
        : { ready: !1, hint: n.installHint }
      : V;
  };
}
function U(t) {
  let n = t?.trim() ?? ``;
  if (n.length === 0) return `~/`;
  let r = n === `~` || e(n) || d(n);
  return p(r ? n : `~/${n}`);
}
function W(e) {
  let t = (e ?? ``).split(/[?#]/)[0]?.trim() ?? ``,
    n = t.indexOf(`://`),
    r = n >= 0 || /^[^/\\:]+@[^/\\:]+:/.test(t),
    i = (n >= 0 ? t.slice(n + 3) : t).split(/[/\\:]+/).filter((e) => e.trim().length > 0);
  if (r && i.length < 2) return ``;
  let a = i.at(-1)?.trim() ?? ``;
  return r && i.length === 2 && /^\d+$/.test(a) ? `` : a.endsWith(`.git`) ? a.slice(0, -4) : a;
}
function G(e, t, n = e) {
  return (t ? w(e) : null) ?? W(n);
}
function K(e, t, n = e) {
  return G(e, t, n).split(`/`).at(-1) ?? ``;
}
function q(e, t) {
  let n = t?.trim() ?? ``;
  if (n.length === 0) return e;
  let r = p(e);
  return `${r}${r.endsWith(`\\`) ? n.replaceAll(`/`, `\\`) : n}`;
}
function J(e, t) {
  return q(e, n(t));
}
function Y(e, t) {
  let n = H(e);
  return r.definitions.flatMap((r) => {
    if (!R(t, r.kind) || !n(r.kind).ready) return [];
    let i = e?.sourceControlProviders.find((e) => e.kind === r.kind),
      a = r.newRepositoryOwner(i ? o(i.auth.account) : null);
    return a === null ? [] : [{ definition: r, owner: a.owner }];
  });
}
function X(e, t) {
  return e.find((e) => e.definition.kind === t) ?? e[0] ?? null;
}
function Z(e, t) {
  let n = t.split(/[\\/]/).filter(Boolean).at(-1) ?? ``;
  return e.owner ? `${e.owner}/${n}` : n;
}
function Q(e) {
  let t = h(e.browseDirectoryPath, e.selectedDirectoryName);
  return (
    e.caseSensitive
      ? e.selectedDirectoryName === e.cloneDirectoryName
      : e.selectedDirectoryName.toLowerCase() === e.cloneDirectoryName.toLowerCase()
  )
    ? t
    : q(t, e.cloneDirectoryName);
}
function $(e) {
  let t = m(e.pickedPath);
  return t === null
    ? q(e.pickedPath, e.cloneDirectoryName)
    : Q({
        browseDirectoryPath: t,
        selectedDirectoryName: f(e.pickedPath),
        cloneDirectoryName: e.cloneDirectoryName,
        caseSensitive: e.caseSensitive,
      });
}
export {
  b as C,
  x as S,
  Z as _,
  H as a,
  I as b,
  Q as c,
  K as d,
  G as f,
  Y as g,
  X as h,
  E as i,
  $ as l,
  J as m,
  k as n,
  T as o,
  L as p,
  A as r,
  U as s,
  O as t,
  q as u,
  F as v,
  z as x,
  R as y,
};
