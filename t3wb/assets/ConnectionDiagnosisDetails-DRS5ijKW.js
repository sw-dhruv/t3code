import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { n as t, t as n } from "./jsx-runtime-BQExFN_X.js";
import { i as r } from "./search-CTfj9FjD.js";
import {
  Bu as i,
  Om as a,
  Rh as o,
  Ui as s,
  cO as c,
  eO as l,
  im as u,
  rm as d,
  t as f,
} from "./utils-1Y4QGQo8.js";
import { in as p } from "./themePalette-9POlM2pJ.js";
import { Gt as m, Kt as h, h as g } from "./runtime-Ds8xo4oH.js";
import { g as _, i as v } from "./toast-C60W5nmw.js";
import { t as y } from "./toastHelpers-CSQRKo4F.js";
import { B as b } from "./useSettings-DgNTOQW4.js";
import { t as x } from "./useDeadline-BdDGTD3f.js";
import { r as S } from "./peerPairingCode-C4ziql-n.js";
var C = t(),
  w = e(n(), 1);
function T(e) {
  let t = (0, C.c)(11),
    n = e.environmentId,
    r;
  t[0] === n ? (r = t[1]) : ((r = p.stateAtom(n)), (t[0] = n), (t[1] = r));
  let a = o(i(r), E),
    s = b().environments.get(n)?.status,
    f;
  t[2] === e.entry ? (f = t[3]) : ((f = d(e.entry)), (t[2] = e.entry), (t[3] = f));
  let m = f,
    _;
  t[4] !== e.entry || t[5] !== m.length
    ? ((_ = m.length === 1 && u(e.entry)), (t[4] = e.entry), (t[5] = m.length), (t[6] = _))
    : (_ = t[6]);
  let v = _,
    y = e.connection.phase,
    x =
      e.entry.enabled && y !== `connected` && y !== `unsupported`
        ? h({
            hostLabel: e.label,
            state: a,
            via: v ? `relay` : `direct`,
            relayStatus: v ? l(s ?? c()) : null,
            clientVersion: g,
            serverVersion: e.serverConfig?.environment.serverVersion,
          })
        : null,
    S;
  return (
    t[7] !== x || t[8] !== v || t[9] !== a
      ? ((S = { diagnosis: x, state: a, relayOnly: v }),
        (t[7] = x),
        (t[8] = v),
        (t[9] = a),
        (t[10] = S))
      : (S = t[10]),
    S
  );
}
function E() {
  return a;
}
function D(e) {
  let { environment: t } = e;
  return T(t).diagnosis?.headline ?? null;
}
var O = { ok: `✓`, failed: `✕`, unchecked: `–` },
  k = { ok: ``, failed: `Failed`, unchecked: `Not checked` };
function A(e) {
  let { retryAt: t } = e;
  return x(t) ? `retrying` : (0, w.jsx)(j, { retryAt: t });
}
function j(e) {
  let t = (0, C.c)(2),
    { retryAt: n } = e,
    r = Math.ceil((n - S()) / 1e3),
    i = r > 0 ? `retrying in ${r}s` : `retrying`,
    a;
  return (
    t[0] === i
      ? (a = t[1])
      : ((a = (0, w.jsx)(w.Fragment, { children: i })), (t[0] = i), (t[1] = a)),
    a
  );
}
function M(e) {
  let t = (0, C.c)(29),
    { diagnosis: n, retryAt: i, attempt: a, expanded: o, onToggle: s } = e,
    c;
  t[0] === n.headline
    ? (c = t[1])
    : ((c = (0, w.jsx)(`p`, { className: `text-destructive`, children: n.headline })),
      (t[0] = n.headline),
      (t[1] = c));
  let l;
  t[2] === i
    ? (l = t[3])
    : ((l = i === null ? null : (0, w.jsx)(A, { retryAt: i })), (t[2] = i), (t[3] = l));
  let u;
  t[4] !== a || t[5] !== i
    ? ((u = i !== null && a > 0 ? (0, w.jsx)(`span`, { "aria-hidden": !0, children: `·` }) : null),
      (t[4] = a),
      (t[5] = i),
      (t[6] = u))
    : (u = t[6]);
  let d;
  t[7] === a
    ? (d = t[8])
    : ((d = a > 0 ? (0, w.jsxs)(`span`, { children: [`attempt `, a] }) : null),
      (t[7] = a),
      (t[8] = d));
  let p;
  t[9] !== a || t[10] !== i
    ? ((p = i !== null || a > 0 ? (0, w.jsx)(`span`, { "aria-hidden": !0, children: `·` }) : null),
      (t[9] = a),
      (t[10] = i),
      (t[11] = p))
    : (p = t[11]);
  let m = o && `rotate-90`,
    h;
  t[12] === m
    ? (h = t[13])
    : ((h = f(`size-3 transition-transform duration-150 motion-reduce:transition-none`, m)),
      (t[12] = m),
      (t[13] = h));
  let g;
  t[14] === h
    ? (g = t[15])
    : ((g = (0, w.jsx)(r, { "aria-hidden": !0, className: h })), (t[14] = h), (t[15] = g));
  let _;
  t[16] !== o || t[17] !== s || t[18] !== g
    ? ((_ = (0, w.jsxs)(`button`, {
        type: `button`,
        "aria-expanded": o,
        onClick: s,
        className: `inline-flex items-center gap-0.5 rounded-sm outline-none hover:text-foreground focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ring`,
        children: [`Details`, g],
      })),
      (t[16] = o),
      (t[17] = s),
      (t[18] = g),
      (t[19] = _))
    : (_ = t[19]);
  let v;
  t[20] !== l || t[21] !== u || t[22] !== d || t[23] !== p || t[24] !== _
    ? ((v = (0, w.jsxs)(`p`, {
        className: `flex flex-wrap items-center gap-1 text-muted-foreground`,
        children: [l, u, d, p, _],
      })),
      (t[20] = l),
      (t[21] = u),
      (t[22] = d),
      (t[23] = p),
      (t[24] = _),
      (t[25] = v))
    : (v = t[25]);
  let y;
  return (
    t[26] !== c || t[27] !== v
      ? ((y = (0, w.jsxs)(`div`, { className: `text-xs`, children: [c, v] })),
        (t[26] = c),
        (t[27] = v),
        (t[28] = y))
      : (y = t[28]),
    y
  );
}
function N(e) {
  let t = (0, C.c)(36),
    { hostLabel: n, diagnosis: r, onRetry: i, onAddRoute: a } = e,
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = { target: `connection diagnostics`, onError: L }), (t[0] = o))
    : (o = t[0]);
  let { copyToClipboard: c } = _(o),
    l;
  t[1] === r.hops ? (l = t[2]) : ((l = r.hops.map(I)), (t[1] = r.hops), (t[2] = l));
  let u;
  t[3] === l
    ? (u = t[4])
    : ((u = (0, w.jsx)(`ol`, { className: `grid gap-0.5`, children: l })), (t[3] = l), (t[4] = u));
  let d;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, w.jsx)(`p`, { className: `font-medium text-foreground`, children: `What to try` })),
      (t[5] = d))
    : (d = t[5]);
  let f;
  t[6] === r.steps ? (f = t[7]) : ((f = r.steps.map(F)), (t[6] = r.steps), (t[7] = f));
  let p;
  t[8] === f
    ? (p = t[9])
    : ((p = (0, w.jsx)(`ol`, {
        className: `list-decimal pl-4 text-muted-foreground`,
        children: f,
      })),
      (t[8] = f),
      (t[9] = p));
  let h;
  t[10] === r.moreInfoUrl
    ? (h = t[11])
    : ((h = r.moreInfoUrl
        ? (0, w.jsx)(`a`, {
            href: r.moreInfoUrl,
            target: `_blank`,
            rel: `noreferrer`,
            className: `text-muted-foreground underline underline-offset-2 hover:text-foreground`,
            children: `More info`,
          })
        : null),
      (t[10] = r.moreInfoUrl),
      (t[11] = h));
  let g;
  t[12] !== p || t[13] !== h
    ? ((g = (0, w.jsxs)(`div`, { children: [d, p, h] })), (t[12] = p), (t[13] = h), (t[14] = g))
    : (g = t[14]);
  let v;
  t[15] === r.facts ? (v = t[16]) : ((v = r.facts.map(P)), (t[15] = r.facts), (t[16] = v));
  let y;
  t[17] === v
    ? (y = t[18])
    : ((y = (0, w.jsx)(`dl`, {
        className: `grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 font-mono text-muted-foreground`,
        children: v,
      })),
      (t[17] = v),
      (t[18] = y));
  let b;
  t[19] === i
    ? (b = t[20])
    : ((b = (0, w.jsx)(s, {
        type: `button`,
        size: `xs`,
        variant: `outline`,
        onClick: i,
        children: `Retry now`,
      })),
      (t[19] = i),
      (t[20] = b));
  let x;
  t[21] !== c || t[22] !== r || t[23] !== n
    ? ((x = (0, w.jsx)(s, {
        type: `button`,
        size: `xs`,
        variant: `outline`,
        onClick: () => {
          let e = m(n, r);
          c(e, void 0);
        },
        children: `Copy diagnostics`,
      })),
      (t[21] = c),
      (t[22] = r),
      (t[23] = n),
      (t[24] = x))
    : (x = t[24]);
  let S;
  t[25] === a
    ? (S = t[26])
    : ((S = a
        ? (0, w.jsx)(s, {
            type: `button`,
            size: `xs`,
            variant: `outline`,
            onClick: a,
            children: `Add direct route`,
          })
        : null),
      (t[25] = a),
      (t[26] = S));
  let T;
  t[27] !== b || t[28] !== x || t[29] !== S
    ? ((T = (0, w.jsxs)(`div`, { className: `flex flex-wrap gap-2`, children: [b, x, S] })),
      (t[27] = b),
      (t[28] = x),
      (t[29] = S),
      (t[30] = T))
    : (T = t[30]);
  let E;
  return (
    t[31] !== y || t[32] !== T || t[33] !== u || t[34] !== g
      ? ((E = (0, w.jsxs)(`div`, {
          className: `mt-2 grid gap-3 border-t border-border/50 pt-2 text-xs`,
          children: [u, g, y, T],
        })),
        (t[31] = y),
        (t[32] = T),
        (t[33] = u),
        (t[34] = g),
        (t[35] = E))
      : (E = t[35]),
    E
  );
}
function P(e) {
  let [t, n] = e;
  return (0, w.jsxs)(
    `div`,
    {
      className: `contents`,
      children: [
        (0, w.jsx)(`dt`, { children: t }),
        (0, w.jsx)(`dd`, { className: `break-all text-foreground`, children: n }),
      ],
    },
    t,
  );
}
function F(e) {
  return (0, w.jsx)(`li`, { children: e }, e);
}
function I(e) {
  return (0, w.jsxs)(
    `li`,
    {
      className: f(
        `flex gap-2`,
        e.result === `failed` ? `text-destructive` : `text-muted-foreground`,
      ),
      children: [
        (0, w.jsx)(`span`, {
          "aria-hidden": !0,
          className: `w-3 text-center`,
          children: O[e.result],
        }),
        (0, w.jsx)(`span`, {
          className: f(e.result === `ok` && `text-foreground`),
          children: e.label,
        }),
        (0, w.jsx)(`span`, { children: k[e.result] }),
      ],
    },
    e.hop,
  );
}
function L(e) {
  return v.add(y({ type: `error`, title: `Could not copy diagnostics`, description: e.message }));
}
export { T as i, N as n, M as r, D as t };
