import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import {
  $s as i,
  Bi as a,
  Fi as o,
  Go as s,
  Ho as c,
  Io as l,
  Mi as u,
  Ni as d,
  Ns as f,
  Oo as p,
  Pi as m,
  Ri as h,
  Ta as g,
  Vi as _,
  Xs as v,
  Yi as ee,
  Yo as te,
  Zo as ne,
  ac as re,
  as as ie,
  ea as ae,
  gs as y,
  ic as b,
  ji as x,
  ko as oe,
  ls as S,
  os as se,
  rc as C,
  sc as w,
  t as T,
  us as E,
} from "./utils-1Y4QGQo8.js";
import { t as ce } from "./serializeValue-B_EucO5O.js";
import { t as le } from "./useAriaLabelledBy-DSMpMrV_.js";
import { t as ue } from "./FieldItemContext-C1RKL6Bw.js";
import { n as de, t as fe } from "./CompositeRoot-CZfxJtCs.js";
var D = e(r(), 1),
  O = e(t(), 1),
  k = O.createContext(void 0);
function pe(e = !1) {
  let t = O.useContext(k);
  if (!t && !e) throw Error(w(86));
  return t;
}
Object.keys(a);
function A(e, t) {
  return e.matches(`:disabled`)
    ? !1
    : !t || e.form === t || (e.form === null && !e.hasAttribute(`form`));
}
var j = `data-checked`,
  M = `data-unchecked`,
  N = {
    checked(e) {
      return e ? { [j]: `` } : { [M]: `` };
    },
    ...v,
    ..._,
  },
  P = O.createContext(void 0);
function F() {
  return O.useContext(P);
}
var I = O.createContext(void 0);
function L() {
  let e = O.useContext(I);
  if (e === void 0) throw Error(w(52));
  return e;
}
var R = O.forwardRef(function (e, t) {
    let {
        render: n,
        className: r,
        disabled: a = !1,
        readOnly: o = !1,
        required: s = !1,
        "aria-labelledby": c,
        value: l,
        inputRef: g,
        nativeButton: _ = !1,
        id: v,
        style: ae,
        ...y
      } = e,
      x = F(),
      {
        disabled: w,
        readOnly: T,
        required: E,
        form: fe,
        checkedValue: k,
        touched: pe = !1,
        validation: A,
        name: j,
        setCheckedValue: M = b,
        setTouched: P = b,
        registerInputRef: L = b,
      } = x ?? {},
      { setTouched: R, setFilled: z, state: B, disabled: V } = h(),
      H = ue(),
      { labelId: U, getDescriptionProps: W } = m(),
      G = V || H.disabled || w || a,
      K = T || o,
      q = E || s,
      J = fe,
      Y = x ? k === l : l === ``,
      X = O.useRef(null),
      Z = u(G, X),
      Q = O.useRef(null),
      $ = A?.registerInput,
      me = O.useCallback((e) => $?.(e, { controlRef: X, value: void 0 }), [$]),
      he = re(g, Q, L, me);
    (S(() => {
      Q.current?.checked && z(!0);
    }, [z]),
      S(() => {
        Q.current && L(G && Y ? null : Q.current);
      }, [Y, G, L]));
    let ge = ne(),
      _e = d({ id: v }),
      ve = _ ? void 0 : _e,
      ye = {
        role: `radio`,
        "aria-checked": Y,
        "aria-labelledby": le(c, U, Q, !_, ve, y[`aria-label`]),
        [de]: Y ? `` : void 0,
        id: _ ? _e : ge,
        onKeyDown(e) {
          e.key === `Enter` && e.preventDefault();
        },
        onClick(e) {
          if (e.defaultPrevented || G || K) return;
          e.preventDefault();
          let t = Q.current;
          t && se(t, e);
        },
        onFocus(e) {
          (Z(!0), !(e.defaultPrevented || G || K || !pe) && (Q.current?.click(), P(!1)));
        },
        onBlur() {
          x || Z(!1);
        },
      },
      { getButtonProps: be, buttonRef: xe } = ie({ disabled: G, native: _, composite: !1 }),
      Se = {
        type: `radio`,
        ref: he,
        form: J,
        id: ve,
        name: j,
        tabIndex: -1,
        style: j ? oe : p,
        "aria-hidden": !0,
        ...(l === void 0 ? C : { value: ce(l) }),
        disabled: G,
        checked: Y,
        required: q,
        readOnly: K,
        onChange(e) {
          if (e.nativeEvent.defaultPrevented || G || K || l === void 0) return;
          let t = te(f, e.nativeEvent);
          (M(l, t), !t.isCanceled && R(!0));
        },
        onClick(e) {
          e.stopPropagation();
        },
        onFocus() {
          X.current?.focus();
        },
      },
      Ce = O.useMemo(
        () => ({ ...B, required: q, disabled: G, readOnly: K, checked: Y }),
        [B, G, K, Y, q],
      ),
      we = Ce,
      Te = x !== void 0,
      Ee = [t, X, xe],
      De = [ye, y, be, W, A ? (e) => A.getValidationProps(G, e) : C],
      Oe = i(`span`, e, { enabled: !Te, state: Ce, ref: Ee, props: De, stateAttributesMapping: N });
    return (0, D.jsxs)(I.Provider, {
      value: we,
      children: [
        Te
          ? (0, D.jsx)(ee, {
              tag: `span`,
              render: n,
              className: r,
              style: ae,
              state: Ce,
              refs: Ee,
              props: De,
              stateAttributesMapping: N,
            })
          : Oe,
        (0, D.jsx)(`input`, { ...Se, suppressHydrationWarning: !0 }),
      ],
    });
  }),
  z = O.forwardRef(function (e, t) {
    let { render: n, className: r, style: a, keepMounted: o = !1, ...l } = e,
      u = L(),
      d = u.checked,
      { mounted: f, transitionStatus: p, setMounted: m } = s(d),
      h = { ...u, transitionStatus: p },
      g = O.useRef(null),
      _ = o || f,
      v = i(`span`, e, { ref: [t, g], state: h, props: l, stateAttributesMapping: N });
    return (
      c({
        batch: !0,
        enabled: !d,
        open: d,
        ref: g,
        onComplete() {
          d || m(!1);
        },
      }),
      _ ? v : null
    );
  }),
  B = [g],
  V = O.forwardRef(function (e, t) {
    let {
        render: n,
        className: r,
        disabled: i,
        readOnly: a,
        required: s,
        onValueChange: c,
        value: u,
        defaultValue: d,
        form: f,
        name: p,
        inputRef: g,
        id: v,
        style: ee,
        ...te
      } = e,
      {
        setTouched: ie,
        setFocused: b,
        validationMode: oe,
        name: se,
        disabled: C,
        state: w,
        validation: T,
        setDirty: ce,
        setFilled: le,
        validityData: ue,
      } = h(),
      { labelId: de } = m(),
      { clearErrors: k, elementRef: j } = o(),
      M = pe(!0),
      N = C || i,
      F = se ?? p,
      I = ne(v),
      [L, R] = y({ controlled: u, default: d, name: `RadioGroup`, state: `value` }),
      [z, V] = O.useState(!1),
      H = E((e, t) => {
        (c?.(e, t), !t.isCanceled && R(e));
      }),
      U = T.getInputControl,
      W = O.useMemo(
        () => ({
          get current() {
            return U();
          },
        }),
        [U],
      ),
      G = O.useRef(null),
      K = O.useRef(null),
      q = re(G, g),
      J = O.useRef(q),
      Y = E((e) => {
        (G.current !== e || J.current !== q) && ((J.current = q), q?.(e));
      });
    S(() => {
      Y(G.current);
    }, [q, Y]);
    let X = E((e) => {
        if (e) {
          if (!e.disabled) {
            K.current ||= e;
            let t = G.current;
            (e.checked || t == null || t.disabled) && Y(e);
          }
          return () => {
            (K.current === e && (K.current = null), G.current === e && Y(null));
          };
        }
      }),
      Z = E(() => {
        let e = j.current;
        if (!e) return L ?? null;
        for (let t of T.registeredInputs.keys()) if (t.checked && A(t, e)) return L ?? null;
        return null;
      });
    (x(W, I, L ?? null, Z, !N, p),
      ae(L, () => {
        (k(F), ce(L !== ue.initialValue), le(L != null), T.change(L));
        let e = K.current;
        L == null && e && !e.disabled && Y(e);
      }));
    let Q = de ?? M?.legendId,
      $ = { ...w, disabled: N ?? !1, required: s ?? !1, readOnly: a ?? !1 },
      me = O.useMemo(
        () => ({
          checkedValue: L,
          disabled: N,
          form: f,
          validation: T,
          name: F,
          readOnly: a,
          registerInputRef: X,
          required: s,
          setCheckedValue: H,
          setTouched: V,
          touched: z,
        }),
        [L, N, f, T, F, a, X, s, H, V, z],
      ),
      he = {
        id: v,
        role: `radiogroup`,
        "aria-required": s || void 0,
        "aria-disabled": N || void 0,
        "aria-readonly": a || void 0,
        "aria-labelledby": Q,
        onBlur(e) {
          l(e.currentTarget, e.relatedTarget) ||
            (V(!1), ie(!0), b(!1), oe === `onBlur` && T.commit(L));
        },
        onKeyDownCapture(e) {
          e.key.startsWith(`Arrow`) && V(!0);
        },
      };
    return (0, D.jsx)(P.Provider, {
      value: me,
      children: (0, D.jsx)(fe, {
        render: n,
        className: r,
        style: ee,
        state: $,
        props: [he, te, (e) => T.getValidationProps(N ?? !1, e)],
        refs: [t],
        stateAttributesMapping: _,
        enableHomeAndEndKeys: !1,
        modifierKeys: B,
      }),
    });
  }),
  H = n();
function U(e) {
  let t = (0, H.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n ? (i = t[4]) : ((i = T(`flex flex-col gap-3`, n)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, D.jsx)(V, { className: i, "data-slot": `radio-group`, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function W(e) {
  let t = (0, H.c)(9),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = T(
        `relative inline-flex size-4.5 shrink-0 items-center justify-center rounded-full border border-input bg-background not-dark:bg-clip-padding shadow-xs/5 outline-none transition-shadow before:pointer-events-none before:absolute before:inset-0 before:rounded-full not-data-disabled:not-data-checked:not-aria-invalid:before:shadow-[0_1px_--theme(--color-black/4%)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-ring aria-invalid:border-destructive/36 focus-visible:aria-invalid:border-destructive/64 focus-visible:aria-invalid:outline-destructive/48 data-disabled:opacity-64 sm:size-4 dark:not-data-checked:bg-input/32 dark:focus-visible:aria-invalid:outline-destructive/24 dark:not-data-disabled:not-data-checked:not-aria-invalid:before:shadow-[0_-1px_--theme(--color-white/6%)] [[data-disabled],[data-checked],[aria-invalid]]:shadow-none`,
        n,
      )),
      (t[3] = n),
      (t[4] = i));
  let a;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, D.jsx)(z, {
        className: `-inset-px absolute flex size-4.5 items-center justify-center rounded-full before:size-2 before:rounded-full before:bg-primary-foreground data-unchecked:hidden data-checked:bg-primary sm:size-4 sm:before:size-1.5 in-[[data-slot=radio]:focus-visible]:inset-shadow-[0_0_0_3px_var(--background)] in-[[data-slot=radio]:focus-visible]:outline-2 in-[[data-slot=radio]:focus-visible]:outline-solid in-[[data-slot=radio]:focus-visible]:-outline-offset-2 in-[[data-slot=radio]:focus-visible]:outline-inherit`,
        "data-slot": `radio-indicator`,
      })),
      (t[5] = a))
    : (a = t[5]);
  let o;
  return (
    t[6] !== r || t[7] !== i
      ? ((o = (0, D.jsx)(R, { className: i, "data-slot": `radio`, ...r, children: a })),
        (t[6] = r),
        (t[7] = i),
        (t[8] = o))
      : (o = t[8]),
    o
  );
}
export { R as i, U as n, z as r, W as t };
