import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { r as i } from "./pin-BmrwcTcS.js";
import { t as a } from "./flask-conical-6r63Im5N.js";
import { t as o } from "./hammer-zI1IdQlT.js";
import { t as s } from "./list-checks-Cuw1VodA.js";
import { t as c } from "./play-Bnl2Pyal.js";
import { t as l } from "./wrench-3BY2326P.js";
import {
  Tf as u,
  Ui as d,
  Xb as f,
  _f as ee,
  _g as p,
  jC as te,
  ki as m,
  nx as h,
  wv as g,
  zr as ne,
} from "./utils-1Y4QGQo8.js";
import { i as _, o as re, t as ie } from "./popover-4uUk3PUf.js";
import { o as ae, r as oe } from "./session-Ccn5ptHQ.js";
import { t as v } from "./textarea-CKNJBEVU.js";
import { c as se, d as ce, l as le, n as y, o as b, s as x, u as ue } from "./dialog-UTxTeI0_.js";
import { O as S, k as C } from "./keybindings-B7FGES7l.js";
import { d as w } from "./projectFilesQueryState-DpmZKvbB.js";
import { w as T } from "./settingsSearch-CmbQxk8c.js";
import { t as E } from "./t3ProjectFile-blok1mJm.js";
import {
  _n as D,
  fn as de,
  gn as fe,
  hn as O,
  ma as k,
  mn as A,
  pn as pe,
  vn as j,
  wr as M,
} from "./workbench-B-DMPZT0.js";
var me = n(),
  N = [];
function P(e, t) {
  let n = (0, me.c)(8),
    r = w(e, t ?? ``, p, t !== null),
    i = r.data && !r.data.truncated ? r.data.contents : null,
    a = r.isPending;
  if (i === null) {
    let e = a ? `loading` : `missing`,
      t;
    return (
      n[0] === e
        ? (t = n[1])
        : ((t = { status: e, file: null, scripts: N }), (n[0] = e), (n[1] = t)),
      t
    );
  }
  let o;
  n[2] === i ? (o = n[3]) : ((o = E(i)), (n[2] = i), (n[3] = o));
  let s = o;
  if (s === null) {
    let e;
    return (
      n[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = { status: `invalid`, file: null, scripts: N }), (n[4] = e))
        : (e = n[4]),
      e
    );
  }
  let c = s.scripts ?? N,
    l;
  return (
    n[5] !== s || n[6] !== c
      ? ((l = { status: `valid`, file: s, scripts: c }), (n[5] = s), (n[6] = c), (n[7] = l))
      : (l = n[7]),
    l
  );
}
function F(e, t) {
  return P(e, t).scripts;
}
var I = e(t(), 1),
  L = `Invalid keybinding.`,
  R = te(g);
function z(e) {
  let t = e?.trim() ?? ``;
  return t.length > 0 ? t : null;
}
function he(e) {
  let t = z(e.keybinding);
  if (!t) return null;
  if (e.command === null) throw Error(L);
  let n = R({ key: t, command: e.command });
  if (n._tag === `None`) throw Error(L);
  return n.value;
}
function ge(e, t) {
  if (t === null) return null;
  for (let n = e.length - 1; n >= 0; --n) {
    let r = e[n];
    if (!r || r.command !== t) continue;
    let i = [];
    (r.shortcut.modKey && i.push(`mod`),
      r.shortcut.ctrlKey && i.push(`ctrl`),
      r.shortcut.metaKey && i.push(`meta`),
      r.shortcut.altKey && i.push(`alt`),
      r.shortcut.shiftKey && i.push(`shift`));
    let a = r.shortcut.key === ` ` ? `space` : r.shortcut.key === `escape` ? `esc` : r.shortcut.key;
    return (i.push(a), i.join(`+`));
  }
  return null;
}
var B = e(r(), 1),
  _e = [
    { id: `play`, label: `Play` },
    { id: `test`, label: `Test` },
    { id: `lint`, label: `Lint` },
    { id: `configure`, label: `Configure` },
    { id: `build`, label: `Build` },
    { id: `debug`, label: `Debug` },
  ];
function ve(e) {
  let t = (0, me.c)(12),
    { icon: n, className: r } = e,
    u = r === void 0 ? `size-3.5` : r;
  if (n === `test`) {
    let e;
    return (
      t[0] === u ? (e = t[1]) : ((e = (0, B.jsx)(a, { className: u })), (t[0] = u), (t[1] = e)), e
    );
  }
  if (n === `lint`) {
    let e;
    return (
      t[2] === u ? (e = t[3]) : ((e = (0, B.jsx)(s, { className: u })), (t[2] = u), (t[3] = e)), e
    );
  }
  if (n === `configure`) {
    let e;
    return (
      t[4] === u ? (e = t[5]) : ((e = (0, B.jsx)(l, { className: u })), (t[4] = u), (t[5] = e)), e
    );
  }
  if (n === `build`) {
    let e;
    return (
      t[6] === u ? (e = t[7]) : ((e = (0, B.jsx)(o, { className: u })), (t[6] = u), (t[7] = e)), e
    );
  }
  if (n === `debug`) {
    let e;
    return (
      t[8] === u ? (e = t[9]) : ((e = (0, B.jsx)(i, { className: u })), (t[8] = u), (t[9] = e)), e
    );
  }
  let d;
  return (
    t[10] === u ? (d = t[11]) : ((d = (0, B.jsx)(c, { className: u })), (t[10] = u), (t[11] = d)), d
  );
}
var V = {
  name: ``,
  command: ``,
  icon: `play`,
  runOnWorktreeCreate: !1,
  waitForSetup: !1,
  runOnSettle: !1,
  stopOnSettle: !1,
  keybinding: null,
  previewUrl: null,
  autoOpenPreview: !1,
};
function ye(e, t) {
  return {
    scriptId: e.id,
    initial: {
      name: e.name,
      command: e.command,
      icon: e.icon,
      runOnWorktreeCreate: e.runOnWorktreeCreate,
      waitForSetup: e.runOnWorktreeCreate && e.async === !1,
      runOnSettle: e.runOnSettle ?? !1,
      stopOnSettle: e.stopOnSettle ?? !1,
      keybinding: ge(t, S(e.id)),
      previewUrl: e.previewUrl ?? null,
      autoOpenPreview: e.autoOpenPreview ?? !1,
    },
  };
}
function H(e) {
  let t = (0, me.c)(49),
    {
      environmentId: n,
      editScope: r,
      request: i,
      scripts: a,
      onSubmit: o,
      onDelete: s,
      onClose: c,
    } = e,
    l = r === void 0 ? f : r,
    u = ae(n, l),
    [ee, p] = (0, I.useState)(null),
    te = i === null ? null : ee?.request === i ? ee.message : (i.error ?? null),
    m;
  t[0] === i
    ? (m = t[1])
    : ((m = (e) => {
        i !== null && p({ request: i, message: e });
      }),
      (t[0] = i),
      (t[1] = m));
  let h = m,
    g;
  t[2] === i
    ? (g = t[3])
    : ((g = i === null ? null : { request: i, key: 0 }), (t[2] = i), (t[3] = g));
  let [_, re] = (0, I.useState)(g);
  i !== null && i !== _?.request && re({ request: i, key: (_?.key ?? 0) + 1 });
  let [ie, v] = ne(!u),
    [se, ce] = (0, I.useState)(``),
    le = i !== null,
    b;
  t[4] === c
    ? (b = t[5])
    : ((b = (e) => {
        e || c();
      }),
      (t[4] = c),
      (t[5] = b));
  let x;
  t[6] !== l ||
  t[7] !== n ||
  t[8] !== c ||
  t[9] !== o ||
  t[10] !== a ||
  t[11] !== v ||
  t[12] !== h ||
  t[13] !== _ ||
  t[14] !== te
    ? ((x = _
        ? (0, B.jsx)(
            be,
            {
              environmentId: n,
              editScope: l,
              request: _.request,
              scripts: a,
              validationError: te,
              onValidationError: h,
              onSubmit: o,
              onRequestDelete: (e) => {
                (ce(e), v(!0));
              },
              onClose: c,
            },
            _.key,
          )
        : null),
      (t[6] = l),
      (t[7] = n),
      (t[8] = c),
      (t[9] = o),
      (t[10] = a),
      (t[11] = v),
      (t[12] = h),
      (t[13] = _),
      (t[14] = te),
      (t[15] = x))
    : (x = t[15]);
  let S;
  t[16] === x ? (S = t[17]) : ((S = (0, B.jsx)(ue, { children: x })), (t[16] = x), (t[17] = S));
  let C;
  t[18] !== le || t[19] !== b || t[20] !== S
    ? ((C = (0, B.jsx)(y, { open: le, onOpenChange: b, children: S })),
      (t[18] = le),
      (t[19] = b),
      (t[20] = S),
      (t[21] = C))
    : (C = t[21]);
  let w = ie && u,
    T;
  t[22] === se
    ? (T = t[23])
    : ((T = (0, B.jsxs)(j, { children: [`Delete action "`, se, `"?`] })),
      (t[22] = se),
      (t[23] = T));
  let E;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, B.jsx)(A, { children: `This action cannot be undone.` })), (t[24] = E))
    : (E = t[24]);
  let k;
  t[25] === T
    ? (k = t[26])
    : ((k = (0, B.jsxs)(fe, { children: [T, E] })), (t[25] = T), (t[26] = k));
  let M;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, B.jsx)(pe, { render: (0, B.jsx)(d, { variant: `outline` }), children: `Cancel` })),
      (t[27] = M))
    : (M = t[27]);
  let N = !u,
    P;
  t[28] !== l ||
  t[29] !== n ||
  t[30] !== c ||
  t[31] !== s ||
  t[32] !== i ||
  t[33] !== v ||
  t[34] !== h
    ? ((P = () => {
        i?.scriptId &&
          (oe(n, l)
            ? (v(!1), c(), s(i.scriptId))
            : h(`This connection cannot change project actions.`));
      }),
      (t[28] = l),
      (t[29] = n),
      (t[30] = c),
      (t[31] = s),
      (t[32] = i),
      (t[33] = v),
      (t[34] = h),
      (t[35] = P))
    : (P = t[35]);
  let F;
  t[36] !== N || t[37] !== P
    ? ((F = (0, B.jsxs)(O, {
        children: [
          M,
          (0, B.jsx)(d, {
            variant: `destructive`,
            disabled: N,
            onClick: P,
            children: `Delete action`,
          }),
        ],
      })),
      (t[36] = N),
      (t[37] = P),
      (t[38] = F))
    : (F = t[38]);
  let L;
  t[39] !== k || t[40] !== F
    ? ((L = (0, B.jsxs)(D, { children: [k, F] })), (t[39] = k), (t[40] = F), (t[41] = L))
    : (L = t[41]);
  let R;
  t[42] !== v || t[43] !== L || t[44] !== w
    ? ((R = (0, B.jsx)(de, { open: w, onOpenChange: v, children: L })),
      (t[42] = v),
      (t[43] = L),
      (t[44] = w),
      (t[45] = R))
    : (R = t[45]);
  let z;
  return (
    t[46] !== R || t[47] !== C
      ? ((z = (0, B.jsxs)(B.Fragment, { children: [C, R] })), (t[46] = R), (t[47] = C), (t[48] = z))
      : (z = t[48]),
    z
  );
}
function be(e) {
  let t = (0, me.c)(140),
    {
      environmentId: n,
      editScope: r,
      request: i,
      scripts: a,
      validationError: o,
      onValidationError: s,
      onSubmit: c,
      onRequestDelete: l,
      onClose: f,
    } = e,
    p = ae(n, r),
    te = ae(n, h),
    g = I.useId(),
    [y, ue] = (0, I.useState)(i.initial.name),
    [w, E] = (0, I.useState)(i.initial.command),
    [D, de] = (0, I.useState)(i.initial.icon),
    [fe, O] = ne(!p),
    [A, pe] = (0, I.useState)(i.initial.runOnWorktreeCreate),
    [j, N] = (0, I.useState)(i.initial.waitForSetup),
    [P, F] = (0, I.useState)(i.initial.runOnSettle),
    [L, R] = (0, I.useState)(i.initial.stopOnSettle ?? !1),
    [z, ge] = (0, I.useState)(i.initial.keybinding ?? ``),
    [V, ye] = (0, I.useState)(i.initial.previewUrl ?? ``),
    [H, be] = (0, I.useState)(i.initial.autoOpenPreview),
    [U, Se] = (0, I.useState)(!1),
    W = (0, I.useRef)(null),
    Ce,
    we;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ce = () => () => {
        W.current = null;
      }),
      (we = []),
      (t[0] = Ce),
      (t[1] = we))
    : ((Ce = t[0]), (we = t[1])),
    (0, I.useEffect)(Ce, we));
  let Te = i.scriptId != null,
    Ee;
  t[2] !== f || t[3] !== O
    ? ((Ee = () => {
        ((W.current = null), Se(!1), O(!1), f());
      }),
      (t[2] = f),
      (t[3] = O),
      (t[4] = Ee))
    : (Ee = t[4]);
  let G = Ee,
    De;
  t[5] !== r || t[6] !== n
    ? ((De = (e) => {
        if (!oe(n, r) || !oe(n, `settings:write`) || e.key === `Tab`) return;
        if ((e.preventDefault(), e.key === `Backspace` || e.key === `Delete`)) {
          ge(``);
          return;
        }
        let t = T(e, navigator.platform);
        t && ge(t);
      }),
      (t[5] = r),
      (t[6] = n),
      (t[7] = De))
    : (De = t[7]);
  let Oe = De,
    ke;
  t[8] !== H ||
  t[9] !== G ||
  t[10] !== w ||
  t[11] !== r ||
  t[12] !== n ||
  t[13] !== D ||
  t[14] !== z ||
  t[15] !== y ||
  t[16] !== c ||
  t[17] !== V ||
  t[18] !== i.initial.keybinding ||
  t[19] !== i.scriptId ||
  t[20] !== P ||
  t[21] !== A ||
  t[22] !== a ||
  t[23] !== O ||
  t[24] !== s ||
  t[25] !== L ||
  t[26] !== j
    ? ((ke = async (e) => {
        if ((e.preventDefault(), W.current !== null)) return;
        if (!oe(n, r)) {
          s(`This connection cannot change project actions.`);
          return;
        }
        let t = (z.trim() || null) !== (i.initial.keybinding?.trim() || null),
          o = oe(n, h);
        if (t && !o) {
          s(`This connection cannot change keyboard shortcuts.`);
          return;
        }
        let l = y.trim(),
          d = w.trim();
        if (l.length === 0) {
          s(`Name is required.`);
          return;
        }
        if (d.length === 0) {
          s(`Command is required.`);
          return;
        }
        s(null);
        let f;
        try {
          let e = i.scriptId ?? C(l, a.map(xe)),
            n = he({ keybinding: z, command: S(e) }),
            r = V.trim();
          f = {
            name: l,
            command: d,
            icon: D,
            runOnWorktreeCreate: A,
            waitForSetup: A && j,
            runOnSettle: P,
            stopOnSettle: L,
            ...((i.scriptId === null && o) || t ? { keybinding: n?.key ?? null } : {}),
            previewUrl: r.length > 0 ? r : null,
            autoOpenPreview: r.length > 0 && H,
          };
        } catch (e) {
          let t = e;
          s(t instanceof Error ? t.message : `Failed to save action.`);
          return;
        }
        let p = {};
        ((W.current = p), Se(!0), O(!1));
        try {
          let e = await c(i.scriptId, f);
          if (W.current === p) {
            if (e._tag === `Failure`) {
              if (!ee(e)) {
                let t = u(e);
                s(t instanceof Error ? t.message : `Failed to save action.`);
              }
            } else G();
          }
        } catch (e) {
          let t = e;
          W.current === p && s(t instanceof Error ? t.message : `Failed to save action.`);
        }
        W.current === p && ((W.current = null), Se(!1));
      }),
      (t[8] = H),
      (t[9] = G),
      (t[10] = w),
      (t[11] = r),
      (t[12] = n),
      (t[13] = D),
      (t[14] = z),
      (t[15] = y),
      (t[16] = c),
      (t[17] = V),
      (t[18] = i.initial.keybinding),
      (t[19] = i.scriptId),
      (t[20] = P),
      (t[21] = A),
      (t[22] = a),
      (t[23] = O),
      (t[24] = s),
      (t[25] = L),
      (t[26] = j),
      (t[27] = ke))
    : (ke = t[27]);
  let Ae = ke,
    je = Te ? `Edit Action` : `Add Action`,
    K;
  t[28] === je ? (K = t[29]) : ((K = (0, B.jsx)(ce, { children: je })), (t[28] = je), (t[29] = K));
  let Me;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Me = (0, B.jsx)(b, {
        children: `Actions are project-scoped commands you can run from the top bar or keybindings.`,
      })),
      (t[30] = Me))
    : (Me = t[30]);
  let q;
  t[31] === K
    ? (q = t[32])
    : ((q = (0, B.jsxs)(se, { children: [K, Me] })), (t[31] = K), (t[32] = q));
  let Ne = U || !p,
    Pe;
  t[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Pe = (0, B.jsx)(M, { htmlFor: `script-name`, children: `Name` })), (t[33] = Pe))
    : (Pe = t[33]);
  let Fe;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Fe = (0, B.jsx)(d, {
        type: `button`,
        variant: `outline`,
        className: `size-9 shrink-0`,
        "aria-label": `Choose icon`,
      })),
      (t[34] = Fe))
    : (Fe = t[34]);
  let J;
  t[35] === D
    ? (J = t[36])
    : ((J = (0, B.jsx)(re, {
        render: Fe,
        children: (0, B.jsx)(ve, { icon: D, className: `size-4.5` }),
      })),
      (t[35] = D),
      (t[36] = J));
  let Y;
  t[37] !== D || t[38] !== O
    ? ((Y = _e.map((e) => {
        let t = e.id === D;
        return (0, B.jsxs)(
          `button`,
          {
            type: `button`,
            className: `relative flex flex-col items-center gap-2 rounded-md border px-2 py-2 text-xs dark:border-transparent ${t ? `border-primary/70 bg-primary/10 ring-inset dark:ring-1 dark:ring-primary/30` : `border-border/70 hover:bg-accent/60 dark:bg-white/[0.035]`}`,
            onClick: () => {
              (de(e.id), O(!1));
            },
            children: [
              (0, B.jsx)(ve, { icon: e.id, className: `size-4` }),
              (0, B.jsx)(`span`, { children: e.label }),
            ],
          },
          e.id,
        );
      })),
      (t[37] = D),
      (t[38] = O),
      (t[39] = Y))
    : (Y = t[39]);
  let X;
  t[40] === Y
    ? (X = t[41])
    : ((X = (0, B.jsx)(_, {
        align: `start`,
        children: (0, B.jsx)(`div`, { className: `grid grid-cols-3 gap-2`, children: Y }),
      })),
      (t[40] = Y),
      (t[41] = X));
  let Z;
  t[42] !== fe || t[43] !== O || t[44] !== J || t[45] !== X
    ? ((Z = (0, B.jsxs)(ie, { onOpenChange: O, open: fe, children: [J, X] })),
      (t[42] = fe),
      (t[43] = O),
      (t[44] = J),
      (t[45] = X),
      (t[46] = Z))
    : (Z = t[46]);
  let Ie;
  t[47] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ie = (e) => ue(e.target.value)), (t[47] = Ie))
    : (Ie = t[47]);
  let Le;
  t[48] === y
    ? (Le = t[49])
    : ((Le = (0, B.jsx)(m, {
        id: `script-name`,
        autoFocus: !0,
        placeholder: `Test`,
        value: y,
        onChange: Ie,
      })),
      (t[48] = y),
      (t[49] = Le));
  let Re;
  t[50] !== Z || t[51] !== Le
    ? ((Re = (0, B.jsxs)(`div`, {
        className: `space-y-1.5`,
        children: [
          Pe,
          (0, B.jsxs)(`div`, { className: `flex items-center gap-2`, children: [Z, Le] }),
        ],
      })),
      (t[50] = Z),
      (t[51] = Le),
      (t[52] = Re))
    : (Re = t[52]);
  let ze;
  t[53] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ze = (0, B.jsx)(M, { htmlFor: `script-keybinding`, children: `Keybinding` })), (t[53] = ze))
    : (ze = t[53]);
  let Be = !te,
    Ve;
  t[54] !== Oe || t[55] !== z || t[56] !== Be
    ? ((Ve = (0, B.jsx)(m, {
        disabled: Be,
        id: `script-keybinding`,
        placeholder: `Press shortcut`,
        value: z,
        readOnly: !0,
        onKeyDown: Oe,
      })),
      (t[54] = Oe),
      (t[55] = z),
      (t[56] = Be),
      (t[57] = Ve))
    : (Ve = t[57]);
  let He;
  t[58] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((He = (0, B.jsxs)(`p`, {
        className: `text-xs text-muted-foreground`,
        children: [
          `Press a shortcut. Use `,
          (0, B.jsx)(`code`, { children: `Backspace` }),
          ` to clear. Shortcuts are environment-wide. Projects using the same action share its shortcut.`,
        ],
      })),
      (t[58] = He))
    : (He = t[58]);
  let Ue;
  t[59] === Ve
    ? (Ue = t[60])
    : ((Ue = (0, B.jsxs)(`div`, { className: `space-y-1.5`, children: [ze, Ve, He] })),
      (t[59] = Ve),
      (t[60] = Ue));
  let We;
  t[61] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((We = (0, B.jsx)(M, { htmlFor: `script-command`, children: `Command` })), (t[61] = We))
    : (We = t[61]);
  let Ge;
  t[62] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ge = (e) => E(e.target.value)), (t[62] = Ge))
    : (Ge = t[62]);
  let Ke;
  t[63] === w
    ? (Ke = t[64])
    : ((Ke = (0, B.jsxs)(`div`, {
        className: `space-y-1.5`,
        children: [
          We,
          (0, B.jsx)(v, { id: `script-command`, placeholder: `bun test`, value: w, onChange: Ge }),
        ],
      })),
      (t[63] = w),
      (t[64] = Ke));
  let qe;
  t[65] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((qe = (0, B.jsx)(M, { htmlFor: `script-preview-url`, children: `Preview URL (optional)` })),
      (t[65] = qe))
    : (qe = t[65]);
  let Je;
  t[66] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Je = (e) => ye(e.target.value)), (t[66] = Je))
    : (Je = t[66]);
  let Ye;
  t[67] === V
    ? (Ye = t[68])
    : ((Ye = (0, B.jsx)(m, {
        id: `script-preview-url`,
        placeholder: `http://localhost:5173`,
        value: V,
        onChange: Je,
      })),
      (t[67] = V),
      (t[68] = Ye));
  let Xe;
  t[69] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Xe = (0, B.jsx)(`p`, {
        className: `text-xs text-muted-foreground`,
        children: `Open this URL in the in-app preview when this action runs.`,
      })),
      (t[69] = Xe))
    : (Xe = t[69]);
  let Ze;
  t[70] === Ye
    ? (Ze = t[71])
    : ((Ze = (0, B.jsxs)(`div`, { className: `space-y-1.5`, children: [qe, Ye, Xe] })),
      (t[70] = Ye),
      (t[71] = Ze));
  let Qe;
  t[72] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Qe = (0, B.jsx)(`span`, { children: `Run automatically on worktree creation` })),
      (t[72] = Qe))
    : (Qe = t[72]);
  let $e;
  t[73] === Symbol.for(`react.memo_cache_sentinel`)
    ? (($e = (e) => pe(!!e)), (t[73] = $e))
    : ($e = t[73]);
  let et;
  t[74] === A
    ? (et = t[75])
    : ((et = (0, B.jsxs)(`label`, {
        className: `flex items-center justify-between gap-3 rounded-md border border-border/70 px-3 py-2 text-sm dark:border-transparent dark:bg-white/[0.035]`,
        children: [Qe, (0, B.jsx)(k, { checked: A, onCheckedChange: $e })],
      })),
      (t[74] = A),
      (t[75] = et));
  let tt = `flex items-center justify-between gap-3 rounded-md border border-border/70 px-3 py-2 text-sm dark:border-transparent dark:bg-white/[0.035] ${A ? `` : `opacity-60`}`,
    nt;
  t[76] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((nt = (0, B.jsx)(`span`, { children: `Wait for it to finish before the agent starts` })),
      (t[76] = nt))
    : (nt = t[76]);
  let rt = !A,
    it;
  t[77] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((it = (e) => N(!!e)), (t[77] = it))
    : (it = t[77]);
  let at;
  t[78] !== rt || t[79] !== j
    ? ((at = (0, B.jsx)(k, { checked: j, disabled: rt, onCheckedChange: it })),
      (t[78] = rt),
      (t[79] = j),
      (t[80] = at))
    : (at = t[80]);
  let ot;
  t[81] !== tt || t[82] !== at
    ? ((ot = (0, B.jsxs)(`label`, { className: tt, children: [nt, at] })),
      (t[81] = tt),
      (t[82] = at),
      (t[83] = ot))
    : (ot = t[83]);
  let st;
  t[84] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((st = (0, B.jsx)(`span`, {
        children: `Run in the thread's worktree when the thread settles`,
      })),
      (t[84] = st))
    : (st = t[84]);
  let ct;
  t[85] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ct = (e) => F(!!e)), (t[85] = ct))
    : (ct = t[85]);
  let lt;
  t[86] === P
    ? (lt = t[87])
    : ((lt = (0, B.jsxs)(`label`, {
        className: `flex items-center justify-between gap-3 rounded-md border border-border/70 px-3 py-2 text-sm dark:border-transparent dark:bg-white/[0.035]`,
        children: [st, (0, B.jsx)(k, { checked: P, onCheckedChange: ct })],
      })),
      (t[86] = P),
      (t[87] = lt));
  let ut;
  t[88] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ut = (0, B.jsx)(`span`, { children: `Stop this action when the thread settles` })),
      (t[88] = ut))
    : (ut = t[88]);
  let dt;
  t[89] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((dt = (e) => R(!!e)), (t[89] = dt))
    : (dt = t[89]);
  let ft;
  t[90] === L
    ? (ft = t[91])
    : ((ft = (0, B.jsxs)(`label`, {
        className: `flex items-center justify-between gap-3 rounded-md border border-border/70 px-3 py-2 text-sm dark:border-transparent dark:bg-white/[0.035]`,
        children: [ut, (0, B.jsx)(k, { checked: L, onCheckedChange: dt })],
      })),
      (t[90] = L),
      (t[91] = ft));
  let pt = `flex items-center justify-between gap-3 rounded-md border border-border/70 px-3 py-2 text-sm dark:border-transparent dark:bg-white/[0.035] ${V.trim().length === 0 ? `opacity-60` : ``}`,
    mt;
  t[92] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((mt = (0, B.jsx)(`span`, { children: `Open preview automatically when this action runs` })),
      (t[92] = mt))
    : (mt = t[92]);
  let ht;
  t[93] === V ? (ht = t[94]) : ((ht = V.trim()), (t[93] = V), (t[94] = ht));
  let gt = ht.length === 0,
    _t;
  t[95] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_t = (e) => be(!!e)), (t[95] = _t))
    : (_t = t[95]);
  let vt;
  t[96] !== H || t[97] !== gt
    ? ((vt = (0, B.jsx)(k, { checked: H, disabled: gt, onCheckedChange: _t })),
      (t[96] = H),
      (t[97] = gt),
      (t[98] = vt))
    : (vt = t[98]);
  let yt;
  t[99] !== pt || t[100] !== vt
    ? ((yt = (0, B.jsxs)(`label`, { className: pt, children: [mt, vt] })),
      (t[99] = pt),
      (t[100] = vt),
      (t[101] = yt))
    : (yt = t[101]);
  let bt;
  t[102] === o
    ? (bt = t[103])
    : ((bt = o && (0, B.jsx)(`p`, { className: `text-sm text-destructive`, children: o })),
      (t[102] = o),
      (t[103] = bt));
  let Q;
  t[104] !== Ne ||
  t[105] !== Re ||
  t[106] !== Ue ||
  t[107] !== Ke ||
  t[108] !== Ze ||
  t[109] !== et ||
  t[110] !== ot ||
  t[111] !== lt ||
  t[112] !== ft ||
  t[113] !== yt ||
  t[114] !== bt
    ? ((Q = (0, B.jsxs)(`fieldset`, {
        className: `space-y-4`,
        disabled: Ne,
        children: [Re, Ue, Ke, Ze, et, ot, lt, ft, yt, bt],
      })),
      (t[104] = Ne),
      (t[105] = Re),
      (t[106] = Ue),
      (t[107] = Ke),
      (t[108] = Ze),
      (t[109] = et),
      (t[110] = ot),
      (t[111] = lt),
      (t[112] = ft),
      (t[113] = yt),
      (t[114] = bt),
      (t[115] = Q))
    : (Q = t[115]);
  let xt;
  t[116] !== g || t[117] !== Ae || t[118] !== Q
    ? ((xt = (0, B.jsx)(le, {
        children: (0, B.jsx)(`form`, { id: g, onSubmit: Ae, children: Q }),
      })),
      (t[116] = g),
      (t[117] = Ae),
      (t[118] = Q),
      (t[119] = xt))
    : (xt = t[119]);
  let St;
  t[120] !== p || t[121] !== Te || t[122] !== U || t[123] !== y || t[124] !== l
    ? ((St =
        Te &&
        (0, B.jsx)(d, {
          type: `button`,
          variant: `destructive-outline`,
          className: `mr-auto`,
          disabled: U || !p,
          onClick: () => l(y),
          children: `Delete`,
        })),
      (t[120] = p),
      (t[121] = Te),
      (t[122] = U),
      (t[123] = y),
      (t[124] = l),
      (t[125] = St))
    : (St = t[125]);
  let Ct;
  t[126] === G
    ? (Ct = t[127])
    : ((Ct = (0, B.jsx)(d, { type: `button`, variant: `outline`, onClick: G, children: `Cancel` })),
      (t[126] = G),
      (t[127] = Ct));
  let wt = U || !p,
    Tt = U ? `Saving…` : Te ? `Save changes` : `Save action`,
    Et;
  t[128] !== g || t[129] !== wt || t[130] !== Tt
    ? ((Et = (0, B.jsx)(d, { form: g, type: `submit`, disabled: wt, children: Tt })),
      (t[128] = g),
      (t[129] = wt),
      (t[130] = Tt),
      (t[131] = Et))
    : (Et = t[131]);
  let $;
  t[132] !== St || t[133] !== Ct || t[134] !== Et
    ? (($ = (0, B.jsxs)(x, { variant: `bare`, children: [St, Ct, Et] })),
      (t[132] = St),
      (t[133] = Ct),
      (t[134] = Et),
      (t[135] = $))
    : ($ = t[135]);
  let Dt;
  return (
    t[136] !== xt || t[137] !== $ || t[138] !== q
      ? ((Dt = (0, B.jsxs)(B.Fragment, { children: [q, xt, $] })),
        (t[136] = xt),
        (t[137] = $),
        (t[138] = q),
        (t[139] = Dt))
      : (Dt = t[139]),
    Dt
  );
}
function xe(e) {
  return e.id;
}
function U(e, t) {
  let n = e.projectSettingsOverrides[t.id]?.defaultProjectScripts;
  if (n !== void 0) return n;
  if (e.projectSettingsFolded) return e.defaultProjectScripts;
  let r = e.projectScriptOverrides[t.id];
  return r === null
    ? e.defaultProjectScripts
    : (r ?? (t.scripts.length > 0 ? t.scripts : e.defaultProjectScripts));
}
function Se(e) {
  return e.worktreePath ?? e.project.cwd;
}
function W(e) {
  let t = { T3CODE_PROJECT_ROOT: e.project.cwd };
  return (
    e.worktreePath && (t.T3CODE_WORKTREE_PATH = e.worktreePath),
    e.extraEnv ? { ...t, ...e.extraEnv } : t
  );
}
function Ce(e) {
  let t = [...(e.runOnWorktreeCreate ? [`setup`] : []), ...(e.runOnSettle ? [`on settle`] : [])];
  return t.length === 0 ? e.name : `${e.name} (${t.join(`, `)})`;
}
function we(e) {
  return ` ${e}\r`;
}
export {
  U as a,
  ve as c,
  ge as d,
  F as f,
  we as i,
  ye as l,
  Ce as n,
  V as o,
  P as p,
  W as r,
  H as s,
  Se as t,
  he as u,
};
