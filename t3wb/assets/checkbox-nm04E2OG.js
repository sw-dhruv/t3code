import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import {
  $s as i,
  Fi as a,
  Go as o,
  Ho as s,
  Mi as c,
  Ni as l,
  Ns as u,
  Oo as d,
  Pi as f,
  Ri as p,
  Vi as m,
  Xs as h,
  Yo as g,
  Zo as ee,
  ac as te,
  as as ne,
  ea as _,
  ec as re,
  gs as ie,
  ji as ae,
  ko as oe,
  ls as v,
  os as se,
  ps as ce,
  rc as le,
  sc as y,
  t as b,
} from "./utils-1Y4QGQo8.js";
import { t as ue } from "./useAriaLabelledBy-DSMpMrV_.js";
import { t as de } from "./FieldItemContext-C1RKL6Bw.js";
var x = e(t(), 1);
function fe(e) {
  if (!e) return null;
  for (let t of e.elements) {
    let e = t.tagName;
    if (e === `BUTTON` || e === `INPUT`) {
      let e = t;
      if (e.type === `submit`) return e;
    }
  }
  return null;
}
var pe = `data-checked`,
  S = `data-unchecked`;
function me(e) {
  return {
    checked(t) {
      return e.indeterminate ? {} : t ? { [pe]: `` } : { [S]: `` };
    },
    ...m,
  };
}
var he = x.createContext(void 0);
function ge() {
  return x.useContext(he);
}
var _e = x.createContext(void 0);
function C() {
  let e = x.useContext(_e);
  if (e === void 0) throw Error(y(14));
  return e;
}
var w = e(r(), 1),
  ve = `data-parent`,
  T = x.forwardRef(function (e, t) {
    let {
        checked: n,
        className: r,
        defaultChecked: o = !1,
        "aria-labelledby": s,
        disabled: m = !1,
        form: h,
        id: y,
        indeterminate: b = !1,
        inputRef: pe,
        name: S,
        onCheckedChange: he,
        parent: C = !1,
        readOnly: T = !1,
        render: ye,
        required: E = !1,
        uncheckedValue: D,
        value: O,
        nativeButton: k = !1,
        style: be,
        ...A
      } = e,
      { clearErrors: j } = a(),
      {
        disabled: xe,
        name: Se,
        setDirty: Ce,
        setFilled: M,
        setTouched: we,
        state: N,
        validationMode: Te,
        validityData: Ee,
        validation: De,
      } = p(),
      Oe = de(),
      { labelId: ke, registerControlId: Ae, getDescriptionProps: P } = f(),
      F = ge(),
      I = F?.allValues === void 0 ? void 0 : F.parent,
      L = I !== void 0,
      R = xe || Oe.disabled || F?.disabled || m,
      z = Se ?? S,
      B = O ?? z,
      V = ee(),
      je = F?.registerControlId !== Ae,
      H = l({ id: y || void 0, enabled: je }),
      Me = k ? H : V,
      U = {};
    L && (C ? (U = I.getParentProps()) : B !== void 0 && (U = I.getChildProps(B)));
    let { checked: Ne = n, indeterminate: Pe = b, onCheckedChange: Fe, ...Ie } = U,
      W = F?.value,
      G = x.useRef(null),
      Le = c(R, G),
      { getButtonProps: Re, buttonRef: ze } = ne({ disabled: R, native: k }),
      K = F?.validation ?? De,
      [q, Be] = ie({
        controlled: B !== void 0 && W !== void 0 && !C ? W.includes(B) : Ne,
        default: o,
        name: `Checkbox`,
        state: `checked`,
      }),
      J = L ? !!Ne : q,
      Y = (L && Pe) || b;
    ae(G, V, q, void 0, !F && !R, S);
    let X = I?.registerChildId,
      Z = x.useRef(null),
      Ve = K.registerInput,
      He = F ? B : void 0,
      Ue = x.useCallback((e) => Ve(e, { controlRef: G, value: He }), [Ve, He]),
      We = te(pe, Z, C ? void 0 : Ue),
      Ge = ue(s, ke, Z, !k, H, A[`aria-label`]);
    (v(() => {
      (Z.current && (Z.current.indeterminate = Y), F || M(q));
    }, [q, Y, F, M]),
      _(q, () => {
        F || (j(z), Ce(q !== Ee.initialValue), K.change(q));
      }));
    let Ke = re(
      {
        checked: q,
        disabled: R,
        form: h,
        name: C ? void 0 : z,
        id: k ? void 0 : H,
        required: E,
        ref: We,
        style: z ? oe : d,
        tabIndex: -1,
        type: `checkbox`,
        "aria-hidden": !0,
        onChange(e) {
          if (e.nativeEvent.defaultPrevented) return;
          if (T) {
            e.preventDefault();
            return;
          }
          let t = e.currentTarget.checked,
            n = g(u, e.nativeEvent);
          if (
            (he?.(t, n),
            !n.isCanceled &&
              (Fe?.(t, n), !n.isCanceled && (Be(t), B !== void 0 && F !== void 0 && !C && !L)))
          ) {
            let e = t ? [...F.value, B] : F.value.filter((e) => e !== B);
            F.setValue(e, n);
          }
        },
        onClick(e) {
          e.stopPropagation();
        },
        onFocus() {
          G.current?.focus();
        },
      },
      O === void 0 ? le : { value: (F ? q && O : O) || `` },
      P,
      (e) => K.getValidationProps(R, e),
    );
    x.useEffect(() => {
      if (!I || B === void 0) return;
      let e = I.disabledStatesRef.current;
      return (
        e.set(B, R),
        () => {
          e.delete(B);
        }
      );
    }, [I, R, B]);
    let Q = x.useMemo(
        () => ({ ...N, checked: J, disabled: R, readOnly: T, required: E, indeterminate: Y }),
        [N, J, R, T, E, Y],
      ),
      qe = me(Q),
      Je = i(`span`, e, {
        state: Q,
        ref: [ze, G, t],
        props: [
          {
            id: Me,
            role: `checkbox`,
            "aria-checked": Y ? `mixed` : J,
            "aria-readonly": T || void 0,
            "aria-required": E || void 0,
            "aria-labelledby": Ge,
            [ve]: C ? `` : void 0,
            onFocus() {
              Le(!0);
            },
            onBlur() {
              let e = Z.current;
              e && (we(!0), Le(!1), Te === `onBlur` && K.commit(F ? W : e.checked));
            },
            onKeyDown(e) {
              if (e.key !== `Enter` || (e.preventBaseUIHandler(), e.defaultPrevented)) return;
              let t = Z.current?.form ?? null,
                n = e.currentTarget,
                r = e.nativeEvent,
                i = e.preventDefault,
                a = r.preventDefault,
                o = !1;
              ((e.preventDefault = () => {
                ((o = !0), i.call(e));
              }),
                (r.preventDefault = () => {
                  ((o = !0), a.call(r));
                }),
                a.call(r),
                ce(n).queueMicrotask(() => {
                  ((e.preventDefault = i), (r.preventDefault = a), o || fe(t)?.click());
                }));
            },
            onClick(e) {
              if (T || R) return;
              e.preventDefault();
              let t = Z.current;
              t && se(t, e);
            },
          },
          A,
          Ie,
          Re,
          P,
          (e) => K.getValidationProps(R, e),
        ],
        stateAttributesMapping: qe,
      }),
      $ = Je.props.id;
    return (
      v(() => {
        if (X && !C && B !== void 0 && $ !== void 0) return X(B, $);
      }, [X, C, B, $]),
      (0, w.jsxs)(_e.Provider, {
        value: Q,
        children: [
          Je,
          !q &&
            !F &&
            z &&
            !C &&
            D !== void 0 &&
            (0, w.jsx)(`input`, { type: `hidden`, form: h, name: z, value: D, disabled: R }),
          (0, w.jsx)(`input`, { ...Ke, suppressHydrationWarning: !0 }),
        ],
      })
    );
  }),
  ye = x.forwardRef(function (e, t) {
    let { render: n, className: r, style: a, keepMounted: c = !1, ...l } = e,
      u = C(),
      d = u.checked || u.indeterminate,
      { mounted: f, transitionStatus: p, setMounted: m } = o(d),
      g = x.useRef(null),
      ee = { ...u, transitionStatus: p };
    s({
      batch: !0,
      enabled: !d,
      open: d,
      ref: g,
      onComplete() {
        d || m(!1);
      },
    });
    let te = { ...me(u), ...h },
      ne = c || f,
      _ = i(`span`, e, { ref: [t, g], state: ee, stateAttributesMapping: te, props: l });
    return ne ? _ : null;
  }),
  E = n(),
  D = `relative inline-flex size-4.5 shrink-0 items-center justify-center rounded-[.25rem] border border-input bg-background not-dark:bg-clip-padding shadow-xs/5 outline-none transition-shadow before:pointer-events-none before:absolute before:inset-0 before:rounded-[3px] not-data-disabled:not-data-checked:not-aria-invalid:before:shadow-[0_1px_--theme(--color-black/4%)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-ring aria-invalid:border-destructive/36 focus-visible:aria-invalid:border-destructive/64 focus-visible:aria-invalid:outline-destructive/48 data-disabled:opacity-64 sm:size-4 dark:not-data-checked:bg-input/32 dark:focus-visible:aria-invalid:outline-destructive/24 dark:not-data-disabled:not-data-checked:not-aria-invalid:before:shadow-[0_-1px_--theme(--color-white/6%)] [[data-disabled],[data-checked],[aria-invalid]]:shadow-none`,
  O = `-inset-px absolute flex items-center justify-center rounded-[.25rem] text-primary-foreground data-unchecked:hidden data-checked:bg-primary data-indeterminate:text-foreground in-[[data-slot=checkbox]:focus-visible]:inset-shadow-[0_0_0_3px_var(--background)] in-[[data-slot=checkbox]:focus-visible]:outline-2 in-[[data-slot=checkbox]:focus-visible]:outline-solid in-[[data-slot=checkbox]:focus-visible]:-outline-offset-2 in-[[data-slot=checkbox]:focus-visible]:outline-inherit`,
  k = { default: ``, contrast: `border-foreground/55` };
function be(e) {
  let t = (0, E.c)(11),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ className: n, variant: i, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r), (t[3] = i));
  let a = k[i === void 0 ? `default` : i],
    o;
  t[4] !== n || t[5] !== a ? ((o = b(D, a, n)), (t[4] = n), (t[5] = a), (t[6] = o)) : (o = t[6]);
  let s;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, w.jsx)(ye, { className: O, "data-slot": `checkbox-indicator`, render: A })),
      (t[7] = s))
    : (s = t[7]);
  let c;
  return (
    t[8] !== r || t[9] !== o
      ? ((c = (0, w.jsx)(T, { className: o, "data-slot": `checkbox`, ...r, children: s })),
        (t[8] = r),
        (t[9] = o),
        (t[10] = c))
      : (c = t[10]),
    c
  );
}
function A(e, t) {
  return (0, w.jsx)(`span`, {
    ...e,
    children: t.indeterminate
      ? (0, w.jsx)(`svg`, {
          className: `size-3.5 text-current sm:size-3`,
          fill: `none`,
          height: `24`,
          stroke: `currentColor`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          strokeWidth: `3`,
          viewBox: `0 0 24 24`,
          width: `24`,
          xmlns: `http://www.w3.org/2000/svg`,
          children: (0, w.jsx)(`path`, { d: `M5.252 12h13.496` }),
        })
      : (0, w.jsx)(`svg`, {
          className: `size-3.5 text-current sm:size-3`,
          fill: `none`,
          height: `24`,
          stroke: `currentColor`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          strokeWidth: `3`,
          viewBox: `0 0 24 24`,
          width: `24`,
          xmlns: `http://www.w3.org/2000/svg`,
          children: (0, w.jsx)(`path`, { d: `M5.252 12.7 10.2 18.63 18.748 5.37` }),
        }),
  });
}
function j(e) {
  let t = (0, E.c)(11),
    { checked: n, variant: r } = e,
    i = r === void 0 ? `default` : r,
    a;
  t[0] === n
    ? (a = t[1])
    : ((a = n ? { "data-checked": `` } : { "data-unchecked": `` }), (t[0] = n), (t[1] = a));
  let o = a,
    s = k[i],
    c;
  t[2] === s ? (c = t[3]) : ((c = b(D, s)), (t[2] = s), (t[3] = c));
  let l;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, w.jsx)(`svg`, {
        className: `size-3.5 text-current sm:size-3`,
        fill: `none`,
        height: `24`,
        stroke: `currentColor`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        strokeWidth: `3`,
        viewBox: `0 0 24 24`,
        width: `24`,
        xmlns: `http://www.w3.org/2000/svg`,
        children: (0, w.jsx)(`path`, { d: `M5.252 12.7 10.2 18.63 18.748 5.37` }),
      })),
      (t[4] = l))
    : (l = t[4]);
  let u;
  t[5] === o
    ? (u = t[6])
    : ((u = (0, w.jsx)(`span`, {
        className: O,
        "data-slot": `checkbox-indicator`,
        ...o,
        children: l,
      })),
      (t[5] = o),
      (t[6] = u));
  let d;
  return (
    t[7] !== o || t[8] !== c || t[9] !== u
      ? ((d = (0, w.jsx)(`span`, {
          "aria-hidden": !0,
          className: c,
          "data-slot": `checkbox`,
          ...o,
          children: u,
        })),
        (t[7] = o),
        (t[8] = c),
        (t[9] = u),
        (t[10] = d))
      : (d = t[10]),
    d
  );
}
export { j as n, be as t };
