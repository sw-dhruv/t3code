import { SS as e, iO as t, jC as n, vg as r } from "./utils-1Y4QGQo8.js";
import { c as i } from "./SecretSourceInput-CwuWKy6g.js";
var a = (e) =>
    e.delivery === `file`
      ? `Kept out of chat, in a private file this agent's commands can read for 24 hours`
      : `Stored securely, never shown to the agent`,
  o = `Paste the secret`,
  s =
    /`(https?:\/\/[^`\s]+)`|<(https?:\/\/[^>\s]+)>|\]\((https?:\/\/(?:[^()\s]|\([^()\s]*\))+)\)|(https?:\/\/[^\s<>"'`[\]]+)/giu;
function c(e) {
  let t = e.length;
  for (; t > 0 && `.,;:!?)`.includes(e[t - 1]);) {
    let n = e.slice(0, t);
    if (e[t - 1] === `)` && n.split(`(`).length > n.split(`)`).length - 1) break;
    --t;
  }
  return e.slice(0, t);
}
function l(e, t) {
  let n = /(\*{1,3}|_{1,3})$/u.exec(e)?.[1];
  if (n === void 0) return e;
  let r = n.replaceAll(`*`, `\\*`),
    i = [...t.matchAll(RegExp(`(?:^|[\\s(*_])${r}(?=\\S|$)`, `gu`))].at(-1);
  return i === void 0 ||
    RegExp(`\\S${r}(?:[\\s.,;:!?)]|$)`, `u`).test(t.slice(i.index + i[0].length))
    ? e
    : c(e.slice(0, -n.length));
}
function u(e) {
  let t = Array.from(e.matchAll(s), (t) => {
      let [, n, r, i, a] = t;
      if (a === void 0) return n ?? r ?? i ?? ``;
      let o = e.slice(0, t.index),
        s = c(a);
      for (let e = l(s, o); e !== s; e = l(s, o)) s = e;
      return s;
    }),
    n = new Set(t.map((e) => r(e)?.href ?? e));
  return n.size === 1 ? [...n][0] : void 0;
}
function d(e) {
  let t = e.url ?? u(e.reason),
    n = t === void 0 ? null : r(t);
  return n === null ? null : { href: n.href, host: n.host };
}
var f = { kind: `answered`, outcome: `saved`, label: `Saved securely and kept private` },
  p = { kind: `answered`, outcome: `declined`, label: `Declined` },
  m = { kind: `answered`, outcome: `ended`, label: `Request ended` },
  h = { kind: `pending` },
  g = { kind: `pending-elsewhere`, label: `Waiting for an answer in the original thread` };
function _(e, t) {
  switch (e.secretStatus) {
    case `pending`:
      return t === `local` ? h : g;
    case `saved`:
      return f;
    case `declined`:
      return p;
    case `cancelled`:
      return m;
  }
}
var v = [],
  y = new Map(i.definitions.map((e) => [e.kind, n(e.configSchema)]));
function b(e, t) {
  return e?.secretRequestReferences === !0 ? x(t) : v;
}
function x(e) {
  return Object.keys(e).flatMap((t) => {
    let n = e[t],
      r = n === void 0 ? void 0 : i.find(n.kind);
    return n === void 0 || r === void 0 || y.get(r.kind)?.(n.config)._tag !== `Some`
      ? []
      : [
          {
            id: t,
            label: n.label,
            isReference: r.isReference,
            referencePlaceholder: r.referencePlaceholder,
            invalidReferenceMessage: r.invalidReferenceMessage,
          },
        ];
  });
}
var S = n(e);
function C(e, n) {
  let r = S({ provider: e.id, reference: n.trim() });
  return t(r) && e.isReference(r.value.reference) ? r.value : void 0;
}
function w(e, t) {
  if (t.type === `decline`)
    return { threadId: e.threadId, turnItemId: e.id, answer: { type: `decline` } };
  if (t.type === `reference`) {
    let n = C(t.source, t.reference);
    return n === void 0
      ? null
      : { threadId: e.threadId, turnItemId: e.id, answer: { type: `reference`, reference: n } };
  }
  let n = t.secret.trim();
  return n.length === 0
    ? null
    : { threadId: e.threadId, turnItemId: e.id, answer: { type: `save`, secret: n } };
}
var T = new Set([`SecretRequestError`, `EnvironmentAuthorizationError`]);
function E(e) {
  return typeof e == `object` &&
    e &&
    `_tag` in e &&
    typeof e._tag == `string` &&
    T.has(e._tag) &&
    `message` in e &&
    typeof e.message == `string` &&
    e.message.trim().length > 0
    ? e.message
    : `Could not answer the request. Try again.`;
}
export { E as a, C as c, _ as i, b as l, x as n, d as o, w as r, a as s, o as t };
