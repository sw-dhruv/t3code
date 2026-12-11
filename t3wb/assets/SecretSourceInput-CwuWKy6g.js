import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { a as i } from "./search-CTfj9FjD.js";
import { t as a } from "./triangle-alert-DdVHj3Ls.js";
import { n as o, t as s } from "./type-Bi8SnLGp.js";
import { t as c } from "./refresh-cw-CPM2yYHi.js";
import {
  $r as l,
  AD as u,
  BC as d,
  Bu as f,
  DC as p,
  DD as m,
  Di as h,
  M_ as g,
  N_ as _,
  OC as v,
  SS as y,
  UC as b,
  Ui as x,
  Xr as S,
  Yr as C,
  _C as w,
  eO as T,
  jC as E,
  kD as D,
  ki as O,
  oi as k,
  rO as A,
  vC as j,
  wC as ee,
  wD as M,
  xS as te,
} from "./utils-1Y4QGQo8.js";
import { Mt as N } from "./themePalette-9POlM2pJ.js";
import { a as P, c as ne, o as re, s as ie, t as ae } from "./select-DGxPfvFj.js";
import { t as oe } from "./use-atom-command-BASHMMfv.js";
import { v as se } from "./useSettings-DgNTOQW4.js";
import { _ as F } from "./Icons-CpTuGkO8.js";
var I = n(),
  L = e(t(), 1);
function ce(e, t, n) {
  let r = (0, I.c)(15),
    [i, a] = (0, L.useState)(null),
    o = (0, L.useRef)(e),
    s = i ?? e,
    c;
  r[0] !== i || r[1] !== n || r[2] !== e
    ? ((c = (t) => {
        let r = t.target.value;
        a(n ? n(i ?? e, r) : r);
      }),
      (r[0] = i),
      (r[1] = n),
      (r[2] = e),
      (r[3] = c))
    : (c = r[3]);
  let l;
  r[4] === e
    ? (l = r[5])
    : ((l = () => {
        ((o.current = e), a(e));
      }),
      (r[4] = e),
      (r[5] = l));
  let u;
  r[6] !== i || r[7] !== t || r[8] !== e
    ? ((u = () => {
        let n = i ?? e;
        (a(null), n !== o.current && n !== e && t(n));
      }),
      (r[6] = i),
      (r[7] = t),
      (r[8] = e),
      (r[9] = u))
    : (u = r[9]);
  let d;
  return (
    r[10] !== s || r[11] !== c || r[12] !== l || r[13] !== u
      ? ((d = { value: s, onChange: c, onFocus: l, onBlur: u, onKeyDown: le }),
        (r[10] = s),
        (r[11] = c),
        (r[12] = l),
        (r[13] = u),
        (r[14] = d))
      : (d = r[14]),
    d
  );
}
function le(e) {
  e.nativeEvent.isComposing ||
    e.keyCode === 229 ||
    (e.key === `Enter` && (e.preventDefault(), e.target.blur()));
}
var R = e(r(), 1);
function z(e) {
  let t = (0, I.c)(8),
    n,
    r,
    i,
    a;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]))
    : (({ value: a, onCommit: r, normalizeDraft: n, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a));
  let o = ce(a, r, n),
    s;
  return (
    t[5] !== o || t[6] !== i
      ? ((s = (0, R.jsx)(O, { ...i, ...o })), (t[5] = o), (t[6] = i), (t[7] = s))
      : (s = t[7]),
    s
  );
}
var B = (e) => e;
function V(e) {
  let t = new Map();
  for (let n of e) {
    if (t.has(n.kind)) throw Error(`Secret provider '${n.kind}' is defined more than once.`);
    t.set(n.kind, n);
  }
  return { definitions: e, find: (e) => t.get(e) };
}
var H = /^[A-Za-z0-9][A-Za-z0-9._-]*$/,
  U = w
    .check(
      d(253),
      b((e) =>
        H.test(e)
          ? !0
          : `1Password account must be a shorthand, sign-in address, or ID with no spaces.`,
      ),
    )
    .pipe(ee(`OnePasswordAccount`)),
  W = j({ account: U }),
  G = String.raw`[A-Za-z0-9._-](?:[A-Za-z0-9 ._-]*[A-Za-z0-9._-])?`,
  ue = new RegExp(String.raw`^op://${G}(?:/${G}){2,3}(?:\?[a-z-]+=[A-Za-z0-9_-]+)?$`),
  de = 1024,
  K = V([
    B({
      kind: g.make(`one_password`),
      label: `1Password`,
      configSchema: W,
      isReference: (e) => e.length <= de && ue.test(e),
      referencePlaceholder: `op://vault/item/field`,
      invalidReferenceMessage: `Use a 1Password reference like op://vault/item/field.`,
    }),
  ]);
function q(e) {
  let t = (0, I.c)(16),
    n,
    r,
    i,
    a;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]))
    : (({ configured: a, placeholder: r, onCommit: n, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a));
  let o = a !== void 0 && a,
    s = o ? `Stored secret, enter a new value to replace` : (r ?? `Not set`),
    c;
  t[5] !== i || t[6] !== s
    ? ((c = { ...i, type: `password`, autoComplete: `off`, spellCheck: !1, placeholder: s }),
      (t[5] = i),
      (t[6] = s),
      (t[7] = c))
    : (c = t[7]);
  let l = c;
  if (n) {
    let e;
    t[8] !== o || t[9] !== n
      ? ((e = (e) => {
          (o && e === ``) || n(e);
        }),
        (t[8] = o),
        (t[9] = n),
        (t[10] = e))
      : (e = t[10]);
    let r;
    return (
      t[11] !== l || t[12] !== e
        ? ((r = (0, R.jsx)(z, { ...l, onCommit: e })), (t[11] = l), (t[12] = e), (t[13] = r))
        : (r = t[13]),
      r
    );
  }
  let u;
  return (t[14] === l ? (u = t[15]) : ((u = (0, R.jsx)(O, { ...l })), (t[14] = l), (t[15] = u)), u);
}
var fe = p(te),
  pe = E(W);
function J(e) {
  if (e.kind !== `one_password`) return { kind: `unsupported` };
  let t = pe(e.config);
  return t._tag === `Some`
    ? { kind: `one_password`, account: t.value.account }
    : { kind: `unsupported` };
}
function me(e) {
  let t = e
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, `-`)
    .replace(/^-|-$/g, ``)
    .slice(0, 64)
    .replace(/-$/, ``);
  return T(fe(t));
}
function he(e) {
  let t = J(e);
  return { name: e.label, account: t.kind === `one_password` ? t.account : `` };
}
function Y(e, t, n) {
  let r = t.trim();
  return r.length === 0 ? M(n) : D(v(e)(r), (e) => e.message);
}
function ge(e, t, n) {
  let r = Y(_, e.name, `Enter a name.`),
    i = Y(W.fields.account, e.account, `Enter the 1Password account.`),
    a = null,
    o;
  return (
    m(r)
      ? (o = r.failure)
      : ((a = n.mode === `edit` ? n.id : me(r.success)),
        a === null
          ? (o = `The name needs at least one letter or digit.`)
          : n.mode === `add` && t.has(a) && (o = `A secret provider with this name exists.`)),
    a === null || o !== void 0 || m(r) || m(i)
      ? M({ ...(o === void 0 ? {} : { name: o }), ...(m(i) ? { account: i.failure } : {}) })
      : u({
          id: a,
          config: {
            kind: g.make(`one_password`),
            label: r.success,
            config: { account: i.success },
          },
        })
  );
}
var _e = [],
  X = `__stored__`,
  ve = E(y);
function ye(e) {
  let t = (0, I.c)(4),
    n = se(e, Z),
    r;
  t[0] === e ? (r = t[1]) : ((r = N.configValueAtom(e)), (t[0] = e), (t[1] = r));
  let i = f(r, Se);
  if (!k || !i) return _e;
  let a;
  return (
    t[2] === n ? (a = t[3]) : ((a = Object.entries(n).filter(xe).map(be)), (t[2] = n), (t[3] = a)),
    a
  );
}
function be(e) {
  let [t, n] = e;
  return { id: t, kind: n.kind, label: n.label };
}
function xe(e) {
  let [, t] = e;
  return J(t).kind !== `unsupported`;
}
function Se(e) {
  return e?.secretReferences === !0;
}
function Z(e) {
  return e.secretProviders;
}
function Ce(e) {
  let t = (0, I.c)(2),
    n;
  return (
    t[0] === e.icon
      ? (n = t[1])
      : ((n = (0, R.jsx)(e.icon, { className: `size-3.5 shrink-0` })), (t[0] = e.icon), (t[1] = n)),
    n
  );
}
function Q(e) {
  let t = (0, I.c)(7),
    n;
  t[0] === e.icon
    ? (n = t[1])
    : ((n = (0, R.jsx)(e.icon, { className: `size-3.5 shrink-0` })), (t[0] = e.icon), (t[1] = n));
  let r;
  t[2] === e.label
    ? (r = t[3])
    : ((r = (0, R.jsx)(`span`, { className: `truncate`, children: e.label })),
      (t[2] = e.label),
      (t[3] = r));
  let i;
  return (
    t[4] !== n || t[5] !== r
      ? ((i = (0, R.jsxs)(`span`, {
          className: `flex min-w-0 items-center gap-1.5`,
          children: [n, r],
        })),
        (t[4] = n),
        (t[5] = r),
        (t[6] = i))
      : (i = t[6]),
    i
  );
}
function $(e) {
  let t = (0, I.c)(31),
    { value: n, sources: r } = e,
    i;
  t[0] !== r || t[1] !== n
    ? ((i = n === null || r.some((e) => e.id === n)), (t[0] = r), (t[1] = n), (t[2] = i))
    : (i = t[2]);
  let a = i,
    c;
  t[3] !== r || t[4] !== n
    ? ((c = n === null ? `Value` : (r.find((e) => e.id === n)?.label ?? n)),
      (t[3] = r),
      (t[4] = n),
      (t[5] = c))
    : (c = t[5]);
  let l = c,
    u = n ?? X,
    d;
  t[6] === e
    ? (d = t[7])
    : ((d = (t) => e.onValueChange(t === X || t === null ? null : t)), (t[6] = e), (t[7] = d));
  let f;
  t[8] === e.disabled
    ? (f = t[9])
    : ((f = e.disabled === void 0 ? {} : { disabled: e.disabled }),
      (t[8] = e.disabled),
      (t[9] = f));
  let p = `${e.label} source`,
    m = n === null ? s : a ? F : o,
    h;
  t[10] === m
    ? (h = t[11])
    : ((h = (0, R.jsx)(ne, { children: (0, R.jsx)(Ce, { icon: m }) })), (t[10] = m), (t[11] = h));
  let g;
  t[12] !== p || t[13] !== h || t[14] !== l
    ? ((g = (0, R.jsx)(ie, {
        size: `sm`,
        className: `w-auto min-w-0 shrink-0`,
        "aria-label": p,
        title: l,
        children: h,
      })),
      (t[12] = p),
      (t[13] = h),
      (t[14] = l),
      (t[15] = g))
    : (g = t[15]);
  let _;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, R.jsx)(P, { value: X, children: (0, R.jsx)(Q, { icon: s, label: `Value` }) })),
      (t[16] = _))
    : (_ = t[16]);
  let v;
  t[17] === r ? (v = t[18]) : ((v = r.map(we)), (t[17] = r), (t[18] = v));
  let y;
  t[19] !== a || t[20] !== n
    ? ((y = a ? null : (0, R.jsx)(P, { value: n, children: (0, R.jsx)(Q, { icon: o, label: n }) })),
      (t[19] = a),
      (t[20] = n),
      (t[21] = y))
    : (y = t[21]);
  let b;
  t[22] !== v || t[23] !== y
    ? ((b = (0, R.jsxs)(re, { align: `start`, alignItemWithTrigger: !1, children: [_, v, y] })),
      (t[22] = v),
      (t[23] = y),
      (t[24] = b))
    : (b = t[24]);
  let x;
  return (
    t[25] !== b || t[26] !== u || t[27] !== d || t[28] !== f || t[29] !== g
      ? ((x = (0, R.jsxs)(ae, { value: u, onValueChange: d, ...f, children: [g, b] })),
        (t[25] = b),
        (t[26] = u),
        (t[27] = d),
        (t[28] = f),
        (t[29] = g),
        (t[30] = x))
      : (x = t[30]),
    x
  );
}
function we(e) {
  return (0, R.jsx)(P, { value: e.id, children: (0, R.jsx)(Q, { icon: F, label: e.label }) }, e.id);
}
function Te(e) {
  let t = (0, I.c)(23),
    { environmentId: n, secret: r } = e,
    o;
  t[0] === n ? (o = t[1]) : ((o = N.configValueAtom(n)), (t[0] = n), (t[1] = o));
  let s = f(o, Ee),
    u;
  t[2] === n ? (u = t[3]) : ((u = N.checkSecretSource.permissionAtom(n)), (t[2] = n), (t[3] = u));
  let d = f(u),
    p = oe(N.checkSecretSource),
    m = `${r.provider}\u0000${r.reference}`,
    [g, _] = (0, L.useState)(null),
    v = g?.secretKey === m ? g.state : void 0,
    y;
  t[4] !== p || t[5] !== n || t[6] !== r || t[7] !== m
    ? ((y = async () => {
        _({ secretKey: m, state: { status: `checking` } });
        let e = await p({ environmentId: n, input: { source: r } }),
          t =
            e._tag === `Success`
              ? e.value._tag === `Resolved`
                ? { status: `resolved` }
                : { status: `failed`, detail: e.value.detail }
              : { status: `failed`, detail: `Could not reach the server` };
        _((e) => (e?.secretKey === m ? { secretKey: m, state: t } : e));
      }),
      (t[4] = p),
      (t[5] = n),
      (t[6] = r),
      (t[7] = m),
      (t[8] = y))
    : (y = t[8]);
  let b = y;
  if (!s) return null;
  let w = d
      ? v === void 0
        ? `Check that the secret resolves`
        : v.status === `checking`
          ? `Checking the secret`
          : v.status === `resolved`
            ? `Secret resolved`
            : v.detail
      : `You cannot check secrets on this environment`,
    T = e.disabled === !0 || !d || v?.status === `checking`,
    E;
  t[9] === b ? (E = t[10]) : ((E = () => void b()), (t[9] = b), (t[10] = E));
  let D =
      v?.status === `failed`
        ? `${e.label} failed: ${v.detail}`
        : v?.status === `resolved`
          ? `${e.label} resolved`
          : e.label,
    O;
  t[11] === v?.status
    ? (O = t[12])
    : ((O =
        v?.status === `checking`
          ? (0, R.jsx)(h, {})
          : v?.status === `resolved`
            ? (0, R.jsx)(i, { className: `text-success-foreground` })
            : v?.status === `failed`
              ? (0, R.jsx)(a, { className: `text-destructive` })
              : (0, R.jsx)(c, {})),
      (t[11] = v?.status),
      (t[12] = O));
  let k;
  t[13] !== T || t[14] !== E || t[15] !== D || t[16] !== O
    ? ((k = (0, R.jsx)(l, {
        render: (0, R.jsx)(`span`, {
          className: `inline-flex`,
          children: (0, R.jsx)(x, {
            type: `button`,
            size: `icon-micro`,
            variant: `ghost-muted`,
            disabled: T,
            onClick: E,
            "aria-label": D,
            children: O,
          }),
        }),
      })),
      (t[13] = T),
      (t[14] = E),
      (t[15] = D),
      (t[16] = O),
      (t[17] = k))
    : (k = t[17]);
  let A;
  t[18] === w
    ? (A = t[19])
    : ((A = (0, R.jsx)(S, { side: `top`, children: w })), (t[18] = w), (t[19] = A));
  let j;
  return (
    t[20] !== k || t[21] !== A
      ? ((j = (0, R.jsxs)(C, { children: [k, A] })), (t[20] = k), (t[21] = A), (t[22] = j))
      : (j = t[22]),
    j
  );
}
function Ee(e) {
  return e?.environment.capabilities.secretSourceCheck === !0;
}
function De(e) {
  let t = (0, I.c)(42),
    n,
    r,
    i,
    a,
    o,
    s,
    c;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]), (s = t[6]), (c = t[7]))
    : (({
        value: c,
        environmentId: r,
        sources: s,
        onSecretChange: i,
        onValidityChange: a,
        children: n,
        ...o
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c));
  let [l, u] = (0, L.useState)(null),
    [d, f] = (0, L.useState)(null),
    p = typeof c == `string` ? void 0 : c,
    m = typeof c == `string` ? c : ``,
    h;
  t[8] !== o || t[9] !== m
    ? ((h = { ...o, value: m }), (t[8] = o), (t[9] = m), (t[10] = h))
    : (h = t[10]);
  let g = h,
    _ = l ?? p?.provider ?? null,
    v = p !== void 0 && p.provider === _ ? p.reference : ``,
    y;
  if (t[11] !== _ || t[12] !== s) {
    let e;
    t[14] === _ ? (e = t[15]) : ((e = (e) => e.id === _), (t[14] = _), (t[15] = e));
    let n = s.find(e);
    ((y = n && K.find(n.kind)), (t[11] = _), (t[12] = s), (t[13] = y));
  } else y = t[13];
  let b = y,
    x = g[`aria-label`] ?? `Secret`,
    S;
  t[16] !== x || t[17] !== i || t[18] !== a || t[19] !== _ || t[20] !== p || t[21] !== s
    ? ((S =
        s.length === 0 && _ === null
          ? null
          : (0, R.jsx)($, {
              value: _,
              sources: s,
              label: x,
              onValueChange: (e) => {
                (f(null),
                  e === null
                    ? (u(null), a?.(!0), p !== void 0 && i(void 0))
                    : (a?.(e === p?.provider), u(e === p?.provider ? null : e)));
              },
            })),
      (t[16] = x),
      (t[17] = i),
      (t[18] = a),
      (t[19] = _),
      (t[20] = p),
      (t[21] = s),
      (t[22] = S))
    : (S = t[22]);
  let C = S,
    w;
  t[23] !== b ||
  t[24] !== r ||
  t[25] !== g ||
  t[26] !== x ||
  t[27] !== i ||
  t[28] !== a ||
  t[29] !== l ||
  t[30] !== _ ||
  t[31] !== v ||
  t[32] !== d ||
  t[33] !== p
    ? ((w =
        _ === null
          ? (0, R.jsx)(q, { ...g })
          : (0, R.jsxs)(`div`, {
              className: `flex min-w-0 flex-1 flex-col gap-1`,
              children: [
                (0, R.jsxs)(`div`, {
                  className: `flex min-w-0 items-center gap-1.5`,
                  children: [
                    (0, R.jsx)(z, {
                      ...(g.id === void 0 ? {} : { id: g.id }),
                      size: `sm`,
                      font: `mono`,
                      className: `min-w-0 flex-1`,
                      value: d ?? v,
                      onCommit: (e) => {
                        if (e.trim().length === 0) {
                          (f(null),
                            a?.(l === null && p !== void 0),
                            l === null && p !== void 0 && i(void 0));
                          return;
                        }
                        let t = ve({ provider: _, reference: e });
                        A(t) || b?.isReference(t.value.reference) === !1
                          ? (f(e), a?.(!1))
                          : (f(null), u(null), a?.(!0), i(t.value));
                      },
                      autoComplete: `off`,
                      placeholder: b?.referencePlaceholder,
                      spellCheck: !1,
                      "aria-label": `${x} reference`,
                      "aria-invalid": d !== null,
                    }),
                    r !== void 0 && p !== void 0 && l === null && d === null
                      ? (0, R.jsx)(Te, {
                          environmentId: r,
                          secret: p,
                          label: `Check ${x}`,
                          disabled: g.disabled,
                        })
                      : null,
                  ],
                }),
                d === null
                  ? null
                  : (0, R.jsx)(`p`, {
                      className: `text-2xs text-destructive`,
                      children: b?.invalidReferenceMessage ?? `Enter a valid secret reference.`,
                    }),
              ],
            })),
      (t[23] = b),
      (t[24] = r),
      (t[25] = g),
      (t[26] = x),
      (t[27] = i),
      (t[28] = a),
      (t[29] = l),
      (t[30] = _),
      (t[31] = v),
      (t[32] = d),
      (t[33] = p),
      (t[34] = w))
    : (w = t[34]);
  let T = w;
  if (n !== void 0) {
    let e;
    return (
      t[35] !== n || t[36] !== C || t[37] !== T
        ? ((e = n({ source: C, value: T })), (t[35] = n), (t[36] = C), (t[37] = T), (t[38] = e))
        : (e = t[38]),
      e
    );
  }
  if (C === null) return T;
  let E;
  return (
    t[39] !== C || t[40] !== T
      ? ((E = (0, R.jsxs)(`div`, {
          className: `flex min-w-0 flex-1 items-start gap-1.5`,
          children: [C, T],
        })),
        (t[39] = C),
        (t[40] = T),
        (t[41] = E))
      : (E = t[41]),
    E
  );
}
export { he as a, K as c, J as i, z as l, $ as n, ge as o, ye as r, q as s, De as t };
