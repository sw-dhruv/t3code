const e = (e, t) => {
    switch (t.length) {
      case 0:
        return e;
      case 1:
        return t[0](e);
      case 2:
        return t[1](t[0](e));
      case 3:
        return t[2](t[1](t[0](e)));
      case 4:
        return t[3](t[2](t[1](t[0](e))));
      case 5:
        return t[4](t[3](t[2](t[1](t[0](e)))));
      case 6:
        return t[5](t[4](t[3](t[2](t[1](t[0](e))))));
      case 7:
        return t[6](t[5](t[4](t[3](t[2](t[1](t[0](e)))))));
      case 8:
        return t[7](t[6](t[5](t[4](t[3](t[2](t[1](t[0](e))))))));
      case 9:
        return t[8](t[7](t[6](t[5](t[4](t[3](t[2](t[1](t[0](e)))))))));
      default: {
        let n = e;
        for (let e = 0, r = t.length; e < r; e++) n = t[e](n);
        return n;
      }
    }
  },
  t = {
    pipe() {
      return e(this, arguments);
    },
  },
  n = /*#__PURE__*/ (function () {
    function e() {}
    return ((e.prototype = t), e);
  })(),
  r = function (e, t) {
    if (typeof e == `function`)
      return function () {
        return e(arguments) ? t.apply(this, arguments) : (e) => t(e, ...arguments);
      };
    switch (e) {
      case 0:
      case 1:
        throw RangeError(`Invalid arity ${e}`);
      case 2:
        return function (e, n) {
          return arguments.length >= 2
            ? t(e, n)
            : function (n) {
                return t(n, e);
              };
        };
      case 3:
        return function (e, n, r) {
          return arguments.length >= 3
            ? t(e, n, r)
            : function (r) {
                return t(r, e, n);
              };
        };
      default:
        return function () {
          if (arguments.length >= e) return t.apply(this, arguments);
          let n = arguments;
          return function (e) {
            return t(e, ...n);
          };
        };
    }
  },
  i = (e) => e,
  a = (e) => () => e,
  o = /*#__PURE__*/ a(!0),
  s = /*#__PURE__*/ a(void 0),
  c = s;
function l(e) {
  let t = /* @__PURE__ */ new WeakMap();
  return (n) => {
    let r = t.get(n);
    if (r !== void 0) return r;
    let i = e(n);
    return (t.set(n, i), i);
  };
}
function u(e) {
  let t = /* @__PURE__ */ new WeakMap();
  return (n) => {
    let r = t.get(n);
    if (r !== void 0) return r;
    let i = e(n);
    return (t.set(n, i), i !== n && t.set(i, i), i);
  };
}
const d = [`line`, `column`, `sourceURL`, `originalLine`, `originalColumn`],
  f = (e) => {
    let t = new Set(Reflect.ownKeys(e));
    if (e.constructor === Object) return t;
    if (e instanceof Error) {
      t.delete(`stack`);
      for (let n of d) Object.prototype.propertyIsEnumerable.call(e, n) || t.delete(n);
    }
    let n = Object.getPrototypeOf(e),
      r = n;
    for (; r !== null && r !== Object.prototype;) {
      let e = Reflect.ownKeys(r);
      for (let n = 0; n < e.length; n++) t.add(e[n]);
      r = Object.getPrototypeOf(r);
    }
    return (
      t.has(`constructor`) &&
        typeof e.constructor == `function` &&
        n === e.constructor.prototype &&
        t.delete(`constructor`),
      t
    );
  },
  p = /*#__PURE__*/ new WeakSet(),
  m = (e) => new Uint8Array(e.buffer, e.byteOffset, e.byteLength),
  h = (e) =>
    e instanceof ArrayBuffer || (typeof SharedArrayBuffer < `u` && e instanceof SharedArrayBuffer),
  g = (e) => {
    try {
      return new Uint8Array(e);
    } catch {
      return;
    }
  };
let _ = 0;
const v = () => {
  _++;
};
function y(e) {
  return typeof e == `string`;
}
function b(e) {
  return typeof e == `number`;
}
function ee(e) {
  return typeof e == `boolean`;
}
function te(e) {
  return typeof e == `function`;
}
function x(e) {
  return e != null;
}
function ne(e) {
  return !0;
}
function S(e) {
  return (typeof e == `object` && !!e) || te(e);
}
const C = /*#__PURE__*/ r(2, (e, t) => S(e) && t in e),
  w = `~effect/Hash`,
  T = (e) => {
    switch (typeof e) {
      case `number`:
        return ce(e);
      case `bigint`:
        return D(e.toString(10));
      case `string`:
        return D(e);
      case `function`:
      case `object`:
        if (e === null) break;
        if (e instanceof Date)
          return Number.isNaN(e.getTime()) ? D(`Invalid Date`) : D(e.toISOString());
        if (e instanceof RegExp) return D(e.toString());
        {
          if (p.has(e)) return re(e);
          let t = pe.get(e);
          if (t !== void 0) return t;
          if (me.has(e)) return (v(), D(`[Circular]`));
          me.add(e);
          let n = _,
            r;
          try {
            if (oe(e)) r = e[w]();
            else if (typeof e == `function`) r = re(e);
            else if (h(e)) {
              let t = g(e);
              r = t === void 0 ? re(e) : de(t);
            } else
              r =
                e instanceof DataView
                  ? de(m(e))
                  : Array.isArray(e) || ArrayBuffer.isView(e)
                    ? de(e)
                    : e instanceof Map
                      ? k(e)
                      : e instanceof Set
                        ? j(e)
                        : le(e);
          } finally {
            me.delete(e);
          }
          return (n === _ && pe.set(e, r), r);
        }
    }
    return ae(ie(D(String(e))));
  },
  re = (e) => (fe.has(e) || fe.set(e, ae((Math.random() * 4294967296) | 0)), fe.get(e)),
  ie = (e) => (
    (e ^= e >>> 16),
    (e = Math.imul(e, 2246822507)),
    (e ^= e >>> 13),
    (e = Math.imul(e, 3266489909)),
    e ^ (e >>> 16)
  ),
  E = /*#__PURE__*/ r(2, (e, t) => ie(Math.imul(e, 2654435761) + Math.imul(t, 2246822507))),
  ae = (e) => (e & 3221225471) | ((e >>> 1) & 1073741824),
  oe = (e) => C(e, `~effect/Hash`) && typeof e[`~effect/Hash`] == `function`,
  se = /*#__PURE__*/ new DataView(/*#__PURE__*/ new ArrayBuffer(8)),
  ce = (e) => {
    let t = e | 0;
    return t === e
      ? ae(t)
      : (se.setFloat64(0, e === e ? e : NaN), ae(E(se.getInt32(0), se.getInt32(4))));
  },
  D = (e) => {
    let t = 5381,
      n = e.length;
    for (; n;) t = (t * 33) ^ e.charCodeAt(--n);
    return ae(t);
  },
  O = (e, t) => {
    let n = 12289;
    for (let r of t) n ^= E(T(r), T(e[r]));
    return ae(n);
  },
  le = (e) => O(e, f(e)),
  ue = (e, t) => (n) => {
    let r = e;
    for (let e of n) r ^= t(e);
    return ae(r);
  },
  de = (e) => {
    let t = 6151;
    for (let n of e) t = E(t, T(n));
    return ae(t);
  },
  k = /*#__PURE__*/ ue(/*#__PURE__*/ D(`Map`), ([e, t]) => E(T(e), T(t))),
  A = /*#__PURE__*/ D(`Set`),
  j = /*#__PURE__*/ ue(A, (e) => E(A, T(e))),
  fe = /*#__PURE__*/ new WeakMap(),
  pe = /*#__PURE__*/ new WeakMap(),
  me = /*#__PURE__*/ new WeakSet(),
  M = `~effect/Equal`;
function N() {
  return arguments.length === 1 ? (e) => he(e, arguments[0]) : he(arguments[0], arguments[1]);
}
function he(e, t) {
  if (e === t) return !0;
  if (e == null || t == null) return !1;
  let n = typeof e;
  return n === typeof t
    ? n === `number` && e !== e && t !== t
      ? !0
      : (n !== `object` && n !== `function`) || p.has(e) || p.has(t)
        ? !1
        : ge(e, t)
    : !1;
}
function ge(e, t) {
  let n = ve.length;
  for (let r = n; r-- > 0;) if (ve[r] === e && ye[r] === t) return !0;
  if (n) return _e(e, t);
  let r = be.get(e);
  r || be.set(e, (r = /* @__PURE__ */ new WeakMap()));
  let i = r.get(t);
  return (i === void 0 && r.set(t, (i = _e(e, t))), i);
}
function _e(e, t) {
  (ve.push(e), ye.push(t));
  try {
    return P(e, t);
  } finally {
    (ve.pop(), ye.pop());
  }
}
const ve = [],
  ye = [],
  be = /*#__PURE__*/ new WeakMap();
function P(e, t) {
  if (T(e) !== T(t)) return !1;
  if (e instanceof Date) {
    if (!(t instanceof Date)) return !1;
    let n = e.getTime(),
      r = t.getTime();
    return n === r || (Number.isNaN(n) && Number.isNaN(r));
  }
  if (e instanceof RegExp) return t instanceof RegExp && e.toString() === t.toString();
  let n = Ee(e);
  if (n !== Ee(t) || (typeof e == `function` && !n)) return !1;
  if (n) return e[M](t);
  if (Array.isArray(e)) return !Array.isArray(t) || e.length !== t.length ? !1 : xe(e, t);
  if (h(e)) {
    if (!h(t) || e instanceof ArrayBuffer != t instanceof ArrayBuffer) return !1;
    let n = g(e),
      r = g(t);
    return n !== void 0 && r !== void 0 && F(n, r);
  }
  if (ArrayBuffer.isView(e)) {
    let n = e instanceof DataView;
    return !ArrayBuffer.isView(t) || e.byteLength !== t.byteLength || n !== t instanceof DataView
      ? !1
      : n
        ? F(m(e), m(t))
        : F(e, t);
  }
  return e instanceof Map
    ? !(t instanceof Map) || e.size !== t.size
      ? !1
      : Ce(e, t, we, Te)
    : e instanceof Set
      ? !(t instanceof Set) || e.size !== t.size
        ? !1
        : Ce(e, t, T, he)
      : Se(e, t);
}
function xe(e, t) {
  for (let n = 0; n < e.length; n++) if (!he(e[n], t[n])) return !1;
  return !0;
}
function F(e, t) {
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function Se(e, t) {
  let n = f(e),
    r = f(t);
  if (n.size !== r.size) return !1;
  for (let i of n) if (!r.has(i) || !he(e[i], t[i])) return !1;
  return !0;
}
function Ce(e, t, n, r) {
  let i = /* @__PURE__ */ new Map(),
    a = 0;
  for (let e of t) {
    let t = n(e),
      r = i.get(t);
    (r ? r.push(e) : i.set(t, [e]), a++);
  }
  outer: for (let t of e) {
    let e = i.get(n(t));
    if (e) {
      for (let n = 0; n < e.length; n++)
        if (r(t, e[n])) {
          ((e[n] = e[e.length - 1]), e.pop(), a--);
          continue outer;
        }
    }
    return !1;
  }
  return a === 0;
}
const we = (e) => T(e[0]),
  Te = (e, t) => he(e[0], t[0]) && he(e[1], t[1]),
  Ee = (e) => C(e, `~effect/Equal`) && typeof e[`~effect/Equal`] == `function`,
  De = (e) => e.length > 0;
function Oe(e, t, n) {
  t === `__proto__`
    ? Object.defineProperty(e, t, { value: n, writable: !0, enumerable: !0, configurable: !0 })
    : (e[t] = n);
}
function ke(e, t) {
  if (!Object.hasOwn(t, `__proto__`)) Object.assign(e, t);
  else
    for (let n of Reflect.ownKeys(t))
      Object.prototype.propertyIsEnumerable.call(t, n) && Oe(e, n, t[n]);
}
const Ae = /*#__PURE__*/ Symbol.for(`~effect/Redactable`),
  je = (e) => C(e, Ae);
function Me(e) {
  return je(e) ? Ne(e) : e;
}
function Ne(e) {
  return e[Ae](globalThis[`~effect/Fiber/currentFiber`]?.context ?? Ie);
}
const Pe = `~effect/Fiber/currentFiber`,
  Fe = /*#__PURE__*/ new Map(),
  Ie = {
    "~effect/Context": {},
    base: Fe,
    depth: 0,
    mapUnsafe: Fe,
    pipe() {
      return e(this, arguments);
    },
  };
function Le(e, t) {
  let n = t?.space ?? 0,
    r = /* @__PURE__ */ new WeakSet(),
    i = n ? (typeof n == `number` ? ` `.repeat(n) : n) : ``,
    a = (e) => i.repeat(e),
    o = (e, t) => {
      let n = e?.constructor;
      return n && n !== Object.prototype.constructor && n.name ? `${n.name}(${t})` : t;
    },
    s = (e) => {
      try {
        return Reflect.ownKeys(e);
      } catch {
        return [`[ownKeys threw]`];
      }
    };
  function c(e, t = 0) {
    try {
      return l(e, t);
    } catch {
      return (
        ((typeof e == `object` && e) || typeof e == `function`) && r.delete(e), `[inspection threw]`
      );
    }
  }
  function l(e, n = 0) {
    if (typeof e == `string`) return JSON.stringify(e);
    if (typeof e == `number` || e == null || typeof e == `boolean` || typeof e == `symbol`)
      return String(e);
    if (typeof e == `bigint`) return String(e) + `n`;
    if (typeof e == `object` || typeof e == `function`) {
      if (r.has(e)) return Re;
      r.add(e);
      let l;
      if (Ae in e) l = c(Ne(e), n);
      else if (Array.isArray(e))
        l =
          !i || e.length <= 1
            ? `[${e.map((e) => c(e, n)).join(`,`)}]`
            : `[\n${a(n + 1)}${e
                .map((e) => c(e, n + 1))
                .join(
                  `,
` + a(n + 1),
                )}\n${a(n)}]`;
      else if (e instanceof Date) l = Ve(e);
      else if (
        !t?.ignoreToString &&
        C(e, `toString`) &&
        typeof e.toString == `function` &&
        e.toString !== Object.prototype.toString &&
        e.toString !== Array.prototype.toString
      ) {
        let t = He(e);
        l = e instanceof Error && e.cause !== void 0 ? `${t} (cause: ${c(e.cause, n)})` : t;
      } else if (Symbol.iterator in e) l = `${e.constructor.name}(${c(Array.from(e), n)})`;
      else {
        let t = s(e);
        if (!i || t.length <= 1) {
          let r = `{${t.map((t) => `${ze(t)}:${c(Ue(e, t), n)}`).join(`,`)}}`;
          l = o(e, r);
        } else {
          let r = `{\n${t.map((t) => `${a(n + 1)}${ze(t)}: ${c(Ue(e, t), n + 1)}`).join(`,
`)}\n${a(n)}}`;
          l = o(e, r);
        }
      }
      return (r.delete(e), l);
    }
    return String(e);
  }
  return c(e, 0);
}
const Re = `[Circular]`;
function ze(e) {
  return typeof e == `string` ? JSON.stringify(e) : String(e);
}
function Be(e) {
  return e.map((e) => `[${ze(e)}]`).join(``);
}
function Ve(e) {
  try {
    return e.toISOString();
  } catch {
    return `Invalid Date`;
  }
}
function He(e) {
  try {
    let t = e.toString();
    return typeof t == `string` ? t : String(t);
  } catch {
    return `[toString threw]`;
  }
}
function Ue(e, t) {
  try {
    return e[t];
  } catch {
    return `[property access threw]`;
  }
}
const We = /*#__PURE__*/ Symbol.for(`nodejs.util.inspect.custom`),
  Ge = (e) => {
    try {
      return (
        (e = Me(e)),
        C(e, `toJSON`) && te(e.toJSON) && e.toJSON.length === 0
          ? e.toJSON()
          : Array.isArray(e)
            ? e.map(Ge)
            : e
      );
    } catch {
      return `[toJSON threw]`;
    }
  },
  Ke = {
    toJSON() {
      return Ge(this);
    },
    [We]() {
      return this.toJSON();
    },
    toString() {
      return Le(this.toJSON());
    },
  },
  qe = /*#__PURE__*/ (() => {
    let e = Object.getOwnPropertyDescriptor(Error, `stackTraceLimit`);
    return e === void 0
      ? Object.isExtensible(Error)
      : Object.hasOwn(e, `writable`)
        ? e.writable === !0
        : e.set !== void 0;
  })(),
  Je = () => Error.stackTraceLimit,
  Ye = (e) => {
    qe && (Error.stackTraceLimit = e);
  };
var Xe = class {
  constructor(e) {
    ((this.value = e), (this.done = !1));
  }
  next(e) {
    return this.done
      ? ((this.value = e), this)
      : ((this.done = !0), { value: this.value, done: !1 });
  }
};
const Ze = /*#__PURE__*/ (() => {
    let e = `~effect/Utils/internal`,
      t = { [e]: (e) => e() },
      n = {
        [e]: (e) => {
          try {
            return e();
          } finally {
          }
        },
      },
      r = Je();
    if (r === 0) return n[e];
    Ye(2);
    let i = t[e](() => /* @__PURE__ */ Error());
    return (Ye(r), i.stack?.includes(e) === !0 ? t[e] : n[e]);
  })(),
  Qe = `~effect/Effect`,
  $e = `~effect/Exit`,
  et = { _A: i, _E: i, _R: i },
  tt = `${Qe}/identifier`,
  I = `${Qe}/args`,
  L = `${Qe}/evaluate`,
  R = `${Qe}/successCont`,
  nt = `${Qe}/failureCont`,
  rt = `${Qe}/ensureCont`,
  it = /*#__PURE__*/ Symbol.for(`effect/Effect/Yield`),
  at = {
    pipe() {
      return e(this, arguments);
    },
    toJSON() {
      return { ...this };
    },
    toString() {
      return Le(this.toJSON(), { ignoreToString: !0, space: 2 });
    },
    [We]() {
      return this.toJSON();
    },
  },
  ot = {
    [Qe]: et,
    ...at,
    [Symbol.iterator]() {
      return new Xe(this);
    },
    toJSON() {
      return {
        _id: `Effect`,
        op: this[tt],
        ...(`~effect/Effect/args` in this ? { args: this[I] } : void 0),
      };
    },
  },
  st = (e) => C(e, $e),
  ct = `~effect/Cause`,
  lt = `~effect/Cause/Reason`,
  ut = (e) => C(e, ct);
var dt = class {
  constructor(e) {
    ((this[ct] = ct), (this.reasons = e));
  }
  pipe() {
    return e(this, arguments);
  }
  toJSON() {
    return { _id: `Cause`, reasons: this.reasons.map((e) => e.toJSON()) };
  }
  toString() {
    return `Cause(${Le(this.reasons)})`;
  }
  [We]() {
    return this.toJSON();
  }
  [M](e) {
    return (
      ut(e) &&
      this.reasons.length === e.reasons.length &&
      this.reasons.every((t, n) => N(t, e.reasons[n]))
    );
  }
  [w]() {
    return de(this.reasons);
  }
};
const ft = /*#__PURE__*/ new WeakMap();
var pt = class {
  [lt];
  annotations;
  _tag;
  constructor(e, t, n) {
    if (((this[lt] = lt), (this._tag = e), t !== mt && typeof n == `object` && n && t.size > 0)) {
      let e = ft.get(n);
      (e && (t = new Map([...e, ...t])), ft.set(n, t));
    }
    this.annotations = t;
  }
  annotate(e, t) {
    if (e.mapUnsafe.size === 0) return this;
    let n = new Map(this.annotations);
    if (
      (e.mapUnsafe.forEach((e, r) => {
        (t?.overwrite !== !0 && n.has(r)) || n.set(r, e);
      }),
      t?.overwrite !== !0 && n.size === this.annotations.size)
    )
      return this;
    let r = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    return ((r.annotations = n), r);
  }
  pipe() {
    return e(this, arguments);
  }
  toString() {
    return Le(this);
  }
  [We]() {
    return this.toString();
  }
};
const mt = /*#__PURE__*/ new Map();
var ht = class extends pt {
  constructor(e, t = mt) {
    (super(`Fail`, t, e), (this.error = e));
  }
  toString() {
    return `Fail(${Le(this.error)})`;
  }
  toJSON() {
    return { _tag: `Fail`, error: this.error };
  }
  [M](e) {
    return wt(e) && N(this.error, e.error) && N(this.annotations, e.annotations);
  }
  [w]() {
    return E(D(this._tag))(E(T(this.error))(T(this.annotations)));
  }
};
const gt = (e) => new dt(e),
  _t = (e, t) => {
    let n = /* @__PURE__ */ new Map(),
      r = [];
    for (let i of e.concat(t)) {
      let e = T(i),
        t = n.get(e);
      if (t === void 0) n.set(e, [i]);
      else if (t.some((e) => N(e, i))) continue;
      else t.push(i);
      r.push(i);
    }
    return r;
  },
  vt = /*#__PURE__*/ r(2, (e, t) => {
    if (e.reasons.length === 0) return t;
    if (t.reasons.length === 0) return e;
    let n = new dt(_t(e.reasons, t.reasons));
    return N(e, n) ? e : n;
  }),
  yt = (e, t) => {
    let n = e.reasons.slice();
    for (let e of t.reasons)
      Et(e) &&
        !n.some((t) => Et(t) && t.fiberId === e.fiberId && t.annotations === e.annotations) &&
        n.push(e);
    return n.length === e.reasons.length ? e : new dt(n);
  },
  bt = (e) => new dt([new ht(e)]);
var xt = class extends pt {
  constructor(e, t = mt) {
    (super(`Die`, t, e), (this.defect = e));
  }
  toString() {
    return `Die(${Le(this.defect)})`;
  }
  toJSON() {
    return { _tag: `Die`, defect: this.defect };
  }
  [M](e) {
    return Tt(e) && N(this.defect, e.defect) && N(this.annotations, e.annotations);
  }
  [w]() {
    return E(D(this._tag))(E(T(this.defect))(T(this.annotations)));
  }
};
const St = (e) => new dt([new xt(e)]),
  Ct = /*#__PURE__*/ r(
    (e) => ut(e[0]),
    (e, t, n) => (t.mapUnsafe.size === 0 ? e : new dt(e.reasons.map((e) => e.annotate(t, n)))),
  ),
  wt = (e) => e._tag === `Fail`,
  Tt = (e) => e._tag === `Die`,
  Et = (e) => e._tag === `Interrupt`;
function Dt(e) {
  return It(`Effect.evaluate: Not implemented`);
}
const Ot = (e) => ({
    ...ot,
    [tt]: e.op,
    [L]: e[`~effect/Effect/evaluate`] ?? Dt,
    [R]: e[R],
    [nt]: e[nt],
    [rt]: e[rt],
  }),
  kt = (e) => {
    let t = Ot(e),
      n = function (e) {
        this[I] = e;
      };
    return (
      (n.prototype = t),
      function (e) {
        return new n(e);
      }
    );
  },
  At = (e) => {
    let t = {
        [$e]: $e,
        _tag: e.op,
        get [e.prop]() {
          return this[I];
        },
        ...Ot(e),
        toString() {
          return `${e.op}(${Le(this[I])})`;
        },
        toJSON() {
          return { _id: `Exit`, _tag: e.op, [e.prop]: this[I] };
        },
        [M](e) {
          return (
            st(e) &&
            e._tag === this._tag &&
            N(this[`~effect/Effect/args`], e[`~effect/Effect/args`])
          );
        },
        [w]() {
          return E(D(e.op), T(this[I]));
        },
      },
      n = function (e) {
        this[I] = e;
      };
    return (
      (n.prototype = t),
      function (e) {
        return new n(e);
      }
    );
  },
  jt = /*#__PURE__*/ At({
    op: `Success`,
    prop: `value`,
    [L](e) {
      let t = e.getCont(R);
      return t ? t[R](this[I], e, this) : e.yieldWith(this);
    },
  }),
  Mt = { key: `effect/Cause/StackTrace` },
  Nt = { key: `effect/Cause/InterruptorStackTrace` },
  Pt = /*#__PURE__*/ At({
    op: `Failure`,
    prop: `cause`,
    [L](e) {
      let t = this[I],
        n = !1;
      e.cache.stackFrame &&
        ((t = Ct(t, { mapUnsafe: /* @__PURE__ */ new Map([[Mt.key, e.cache.stackFrame]]) })),
        (n = !0));
      let r = e.getCont(nt),
        i = e._interruptedCause;
      if (i && e.interruptible) {
        let a = !1;
        for (; r && e.interruptible;) ((a ||= tt in r), (r = e.getCont(nt)));
        (a && (t = gt(t.reasons.filter((e) => e._tag !== `Fail`))), (t = yt(t, i)), (n = !0));
      }
      return r ? r[nt](t, e, n ? void 0 : this) : e.yieldWith(n ? Pt(t) : this);
    },
  }),
  Ft = (e) => Pt(bt(e)),
  It = (e) => Pt(St(e)),
  Lt = /*#__PURE__*/ kt({
    op: `WithFiber`,
    [L](e) {
      return this[I](e);
    },
  }),
  Rt = /*#__PURE__*/ (function () {
    class e extends globalThis.Error {}
    let t = /*#__PURE__*/ Ot({
      op: `YieldableError`,
      [L]() {
        return Ft(this);
      },
    });
    return (delete t.toString, Object.assign(e.prototype, t), e);
  })(),
  zt = /*#__PURE__*/ (function () {
    let e = /*#__PURE__*/ Symbol.for(`effect/Data/Error/plainArgs`);
    return class extends Rt {
      constructor(t) {
        (super(t?.message, t?.cause ? { cause: t.cause } : void 0),
          t && (ke(this, t), Object.defineProperty(this, e, { value: t, enumerable: !1 })));
      }
      toJSON() {
        return { ...this[e], ...this };
      }
    };
  })(),
  Bt = (e) => {
    class t extends zt {
      _tag = e;
    }
    return ((t.prototype.name = e), t);
  },
  Vt = (e) => C(e, `~effect/Cause/Done`),
  Ht = `~effect/Option`,
  Ut = {
    [Ht]: { _A: (e) => e },
    ...at,
    [Symbol.iterator]() {
      return new Xe(this);
    },
  },
  Wt = /*#__PURE__*/ Object.defineProperty(
    /*#__PURE__*/ Object.assign(/*#__PURE__*/ Object.create(Ut), {
      _tag: `Some`,
      _op: `Some`,
      [M](e) {
        return qt(e) && Yt(e) && N(this.value, e.value);
      },
      [w]() {
        return E(T(this._tag))(T(this.value));
      },
      toString() {
        return `some(${Le(this.value)})`;
      },
      toJSON() {
        return { _id: `Option`, _tag: this._tag, value: Ge(this.value) };
      },
    }),
    "valueOrUndefined",
    {
      get() {
        return this.value;
      },
    },
  ),
  Gt = /*#__PURE__*/ T(`None`),
  Kt = /*#__PURE__*/ Object.assign(/*#__PURE__*/ Object.create(Ut), {
    _tag: `None`,
    _op: `None`,
    valueOrUndefined: void 0,
    [M](e) {
      return qt(e) && Jt(e);
    },
    [w]() {
      return Gt;
    },
    toString() {
      return `none()`;
    },
    toJSON() {
      return { _id: `Option`, _tag: this._tag };
    },
  }),
  qt = (e) => C(e, Ht),
  Jt = (e) => e._tag === `None`,
  Yt = (e) => e._tag === `Some`,
  Xt = /*#__PURE__*/ Object.create(Kt),
  Zt = function (e) {
    this.value = e;
  };
Zt.prototype = Wt;
const Qt = (e) => new Zt(e);
({ ...at });
function $t(e) {
  return (t, n) => (t === n ? 0 : e(t, n));
}
const en = /*#__PURE__*/ $t((e, t) => (e < t ? -1 : 1)),
  tn = () => Xt,
  nn = Qt,
  rn = globalThis.Array,
  an = /*#__PURE__*/ r(2, (e, t) => [...e, t]);
rn.isArray;
const on = De,
  sn = De,
  cn = () => [],
  ln = /*#__PURE__*/ r(2, (e, t) => e.map(t)),
  un = `~effect/BigDecimal`,
  dn = {
    [un]: un,
    [w]() {
      let e = yn(this);
      return E(D(String(e.value)), ce(e.scale));
    },
    [M](e) {
      return fn(e) && wn(this, e) === 0;
    },
    toString() {
      return `BigDecimal(${En(this)})`;
    },
    toJSON() {
      return { _id: `BigDecimal`, value: String(this.value), scale: this.scale };
    },
    [We]() {
      return this.toJSON();
    },
    pipe() {
      return e(this, arguments);
    },
  },
  fn = (e) => C(e, un),
  pn = (e, t) => {
    if (!Number.isSafeInteger(t)) throw RangeError(`Scale must be a safe integer, got ${t}`);
    let n = Object.create(dn);
    return ((n.value = e), (n.scale = t), n);
  },
  mn = (e, t) => {
    let n = pn(e, t);
    return ((n.normalized = n), n);
  },
  hn = /*#__PURE__*/ BigInt(0),
  gn = /*#__PURE__*/ BigInt(1),
  _n = /*#__PURE__*/ BigInt(10),
  vn = /*#__PURE__*/ mn(hn, 0),
  yn = (e) => {
    if (e.normalized === void 0) {
      if (e.value === hn) e.normalized = vn;
      else {
        let t = `${e.value}`,
          n = bn(t);
        e.normalized = mn(BigInt(t.slice(0, t.length - n)), e.scale - n);
      }
    }
    return e.normalized;
  },
  bn = (e) => {
    let t = e.length;
    for (; e[t - 1] === `0`;) t--;
    return e.length - t;
  },
  xn = [gn],
  Sn = (e, t) => (e === t ? 0 : e < t ? -1 : 1),
  Cn = (e, t) => {
    let n = `${e.value < hn ? -e.value : e.value}`,
      r = `${t.value < hn ? -t.value : t.value}`,
      i = BigInt(n.length - r.length) - BigInt(e.scale) + BigInt(t.scale);
    if (i !== hn) return i < hn ? -1 : 1;
    let a = Math.max(n.length, r.length);
    return en(n.padEnd(a, `0`), r.padEnd(a, `0`));
  },
  wn = (e, t) => {
    if (e.scale === t.scale) return Sn(e.value, t.value);
    let n = Tn(e),
      r = Tn(t);
    if (n !== r) return n < r ? -1 : 1;
    if (n === 0) return 0;
    let i = e.scale - t.scale,
      a = Math.abs(i);
    if (a > 100) return n === -1 ? Cn(t, e) : Cn(e, t);
    let o = (xn[a] ??= _n ** BigInt(a));
    return i > 0 ? Sn(e.value, t.value * o) : Sn(e.value * o, t.value);
  },
  Tn = (e) => (e.value === hn ? 0 : e.value < hn ? -1 : 1),
  En = (e) => {
    let t = yn(e);
    if (Math.abs(t.scale) >= 16) return Dn(t);
    let n = t.value < hn,
      r = `${n ? -t.value : t.value}`,
      i = t.scale > 0 ? r.padStart(t.scale + 1, `0`) : r.padEnd(r.length - t.scale, `0`),
      a = i.length - t.scale,
      o = t.scale > 0 ? `${i.slice(0, a)}.${i.slice(a)}` : i;
    return n ? `-${o}` : o;
  },
  Dn = (e) => {
    if (On(e)) return `0e+0`;
    let t = yn(e),
      n = `${t.value}`,
      r = t.value < hn ? 2 : 1,
      i = n.slice(0, r),
      a = n.slice(r),
      o = a.length - t.scale;
    return `${i}${a === `` ? `` : `.${a}`}e${o >= 0 ? `+` : ``}${o}`;
  },
  On = (e) => e.value === hn,
  kn = (e) => Ot({ op: e.label, [L]: e.evaluate }),
  An = `~effect/Context/Service`,
  jn = function () {
    function e() {}
    let t = e;
    Object.setPrototypeOf(t, Mn);
    let n = (e, n) => (
      (t.key = e),
      n?.defaultValue && ((t[Pn] = Pn), (t.defaultValue = n.defaultValue)),
      n?.make && (t.make = n.make),
      n?.fiberCached && Nn.add(e),
      t
    );
    return arguments.length > 0 ? n(arguments[0], arguments[1]) : n;
  },
  Mn = {
    [An]: An,
    .../*#__PURE__*/ kn({
      label: `Service`,
      evaluate(e) {
        return jt(Qn(e.context, this));
      },
    }),
    toJSON() {
      return { _id: `Service`, key: this.key };
    },
    of(e) {
      return e;
    },
    context(e) {
      return Jn(this, e);
    },
    use(e) {
      return Lt((t) => e(Qn(t.context, this)));
    },
    useSync(e) {
      return Lt((t) => jt(e(Qn(t.context, this))));
    },
  },
  Nn = /*#__PURE__*/ new Set(),
  Pn = `~effect/Context/Reference`,
  Fn = `~effect/Context`,
  In = (e, t, n, r, i) => {
    let a = Object.create(Hn);
    return (
      (a.cacheRoot = e ?? a),
      (a.base = t),
      (a.overlay = n),
      (a.depth = r),
      (a._flat = void 0),
      (a.baseHits = 0),
      (a.maxDepth = i),
      a
    );
  },
  Ln = (e, t) => {
    t && (Ln(e, t.parent), e.set(t.key, t.value));
  },
  Rn = (e) => {
    if (e._flat) return e._flat;
    if (!e.overlay) return (e._flat = e.base);
    let t = new Map(e.base);
    return (Ln(t, e.overlay), (e._flat = t));
  },
  zn = /*#__PURE__*/ Symbol(),
  Bn = (e, t) => {
    let n = e;
    for (let e = n.overlay; e; e = e.parent) if (e.key === t) return e.value;
    let r = n.base.get(t);
    return r === void 0 && !n.base.has(t)
      ? zn
      : (n.overlay &&
          ++n.baseHits >= n.base.size &&
          n.baseHits >= 8 &&
          ((n.base = Rn(n)), (n.overlay = void 0), (n.depth = 0)),
        r);
  },
  Vn = (e, t) => {
    let n = t?.maxDepth;
    return In(void 0, e, void 0, 0, Number.isInteger(n) && n >= 0 ? n : 8);
  },
  Hn = {
    get mapUnsafe() {
      return Rn(this);
    },
    ...at,
    [Fn]: { _Services: (e) => e },
    toJSON() {
      return {
        _id: `Context`,
        services: Array.from(this.mapUnsafe).map(([e, t]) => ({ key: e, value: t })),
      };
    },
    [M](e) {
      if (!Wn(e)) return !1;
      let t = this.mapUnsafe,
        n = e.mapUnsafe;
      if (t.size !== n.size) return !1;
      for (let [e, r] of t) if (!n.has(e) || !N(r, n.get(e))) return !1;
      return !0;
    },
    [w]() {
      return ce(this.mapUnsafe.size);
    },
  },
  Un = (e, t) => e.cacheRoot === t.cacheRoot,
  Wn = (e) => C(e, Fn),
  Gn = (e) => !!e[Pn],
  Kn = () => qn,
  qn = /*#__PURE__*/ Vn(/*#__PURE__*/ new Map()),
  Jn = (e, t) => Vn(/* @__PURE__ */ new Map([[e.key, t]])),
  Yn = /*#__PURE__*/ r(3, (e, t, n) => Xn(e, t.key, n)),
  Xn = (e, t, n) => {
    let r = e,
      i = Nn.has(t) ? void 0 : r.cacheRoot;
    if (r.depth >= r.maxDepth) {
      let e = new Map(r._flat ?? r.base);
      return (r._flat || Ln(e, r.overlay), e.set(t, n), In(i, e, void 0, 0, r.maxDepth));
    }
    return In(i, r.base, { key: t, value: n, parent: r.overlay }, r.depth + 1, r.maxDepth);
  },
  Zn = (e, t) => {
    let n = Bn(e, t);
    return n === zn ? void 0 : n;
  },
  Qn = /* @__PURE__ */ r(2, (e, t) => {
    let n = Bn(e, t.key);
    if (n === zn) {
      if (Gn(t)) return er(t);
      throw tr(t);
    }
    return n;
  }),
  $n = `~effect/Context/defaultValue`,
  er = (e) => ($n in e ? e[$n] : (e[$n] = e.defaultValue())),
  tr = (e) => {
    let t = /* @__PURE__ */ Error(`Service not found${e.key ? `: ${String(e.key)}` : ``}`);
    if (t.stack) {
      let e = t.stack.split(`
`);
      (e.splice(1, 3),
        (t.stack = e.join(`
`)));
    }
    return t;
  },
  nr = jn,
  rr = `~effect/Duration`,
  ir = /*#__PURE__*/ BigInt(0),
  ar = /*#__PURE__*/ BigInt(1),
  or = /*#__PURE__*/ BigInt(2),
  sr = /*#__PURE__*/ BigInt(10),
  cr = /*#__PURE__*/ BigInt(1e3),
  lr = /*#__PURE__*/ BigInt(1e6),
  ur = /*#__PURE__*/ BigInt(1e9),
  dr = /*#__PURE__*/ BigInt(6e10),
  fr = /*#__PURE__*/ BigInt(36e11),
  pr = /*#__PURE__*/ BigInt(864e11),
  mr = /*#__PURE__*/ BigInt(6048e11),
  hr = (e) => BigInt(Math.sign(e) * Math.round(Math.abs(e))),
  gr = (e) => (Number.isInteger(e) ? BigInt(e) * lr : hr(e * 1e6)),
  _r = (e) => z(Number.isFinite(e) ? hr(e) : e),
  vr = (e, t) => {
    let n = e.indexOf(`.`);
    if (n === -1) return BigInt(e) * t;
    let r = e[0] === `-`,
      i = e.slice(n + 1),
      a = sr ** BigInt(i.length),
      o = (BigInt(e.slice(+!!r, n)) * a + BigInt(i)) * t;
    return yr(r ? -o : o, a);
  },
  yr = (e, t) => {
    let n = e < ir ? -e : e,
      r = n / t + ((n % t) * or >= t ? ar : ir);
    return e < ir ? -r : r;
  },
  br = (e, t) => {
    let n = Number(e) * t;
    if (!Number.isFinite(n)) return z(n);
    let r = vr(e, BigInt(t) * lr);
    return z(Number.isInteger(n) && BigInt(n) * lr === r ? n : r);
  },
  xr = /^(-?\d+(?:\.\d+)?)\s+(nanos?|micros?|millis?|seconds?|minutes?|hours?|days?|weeks?)$/,
  Sr = (e) => {
    switch (typeof e) {
      case `number`:
        return Fr(e);
      case `bigint`:
        return Pr(e);
      case `string`: {
        if (e === `Infinity`) return Mr;
        if (e === `-Infinity`) return Nr;
        let t = xr.exec(e);
        if (!t) break;
        let [n, r, i] = t;
        if (i === `nano` || i === `nanos`) return Pr(vr(r, ar));
        if (i === `micro` || i === `micros`) return Pr(vr(r, cr));
        switch (i) {
          case `milli`:
          case `millis`:
            return br(r, 1);
          case `second`:
          case `seconds`:
            return br(r, 1e3);
          case `minute`:
          case `minutes`:
            return br(r, 6e4);
          case `hour`:
          case `hours`:
            return br(r, 36e5);
          case `day`:
          case `days`:
            return br(r, 864e5);
          case `week`:
          case `weeks`:
            return br(r, 6048e5);
        }
        break;
      }
      case `object`: {
        if (e === null) break;
        if (rr in e) return e;
        if (Array.isArray(e)) {
          if (e.length !== 2 || !e.every(b)) return Tr(e);
          if (Number.isNaN(e[0]) || Number.isNaN(e[1])) return jr;
          if (e[0] === -1 / 0 || e[1] === -1 / 0) return Nr;
          if (e[0] === 1 / 0 || e[1] === 1 / 0) return Mr;
          let t = e[0] * 1e9 + e[1];
          return Number.isFinite(t) && Number.isInteger(e[0]) && Number.isInteger(e[1])
            ? z(BigInt(e[0]) * ur + BigInt(e[1]))
            : _r(t);
        }
        let t = e,
          n = 0;
        if (
          (t.weeks && (n += t.weeks * 6048e5),
          t.days && (n += t.days * 864e5),
          t.hours && (n += t.hours * 36e5),
          t.minutes && (n += t.minutes * 6e4),
          t.seconds && (n += t.seconds * 1e3),
          t.milliseconds && (n += t.milliseconds),
          !t.microseconds && !t.nanoseconds)
        ) {
          if (!Number.isFinite(n)) return z(n);
          let e = wr(t);
          return e === void 0 || BigInt(n) * lr === e ? z(n) : z(e);
        }
        let r = n * 1e6 + (t.microseconds ?? 0) * 1e3 + (t.nanoseconds ?? 0),
          i = Number.isFinite(r) ? wr(t) : void 0;
        return i === void 0 ? _r(r) : z(i);
      }
    }
    return Tr(e);
  },
  Cr = (e) => !e || Number.isInteger(e),
  wr = (e) => {
    if (
      !Cr(e.weeks) ||
      !Cr(e.days) ||
      !Cr(e.hours) ||
      !Cr(e.minutes) ||
      !Cr(e.seconds) ||
      !Cr(e.milliseconds) ||
      !Cr(e.microseconds) ||
      !Cr(e.nanoseconds)
    )
      return;
    let t = ir;
    return (
      e.weeks && (t += BigInt(e.weeks) * mr),
      e.days && (t += BigInt(e.days) * pr),
      e.hours && (t += BigInt(e.hours) * fr),
      e.minutes && (t += BigInt(e.minutes) * dr),
      e.seconds && (t += BigInt(e.seconds) * ur),
      e.milliseconds && (t += BigInt(e.milliseconds) * lr),
      e.microseconds && (t += BigInt(e.microseconds) * cr),
      e.nanoseconds && (t += BigInt(e.nanoseconds)),
      t
    );
  },
  Tr = (e) => {
    throw Error(`Invalid Input: ${e}`);
  },
  Er = { _tag: `Millis`, millis: 0 },
  Dr = { _tag: `Infinity` },
  Or = { _tag: `NegativeInfinity` },
  kr = {
    [rr]: rr,
    [w]() {
      switch (this.value._tag) {
        case `Millis`:
          return T(gr(this.value.millis));
        case `Nanos`:
          return T(this.value.nanos);
        default:
          return le(this.value);
      }
    },
    [M](e) {
      return Ar(e) && zr(this, e);
    },
    toString() {
      switch (this.value._tag) {
        case `Infinity`:
          return `Infinity`;
        case `NegativeInfinity`:
          return `-Infinity`;
        case `Nanos`:
          return `${this.value.nanos} nanos`;
        case `Millis`:
          return `${this.value.millis} millis`;
      }
    },
    toJSON() {
      switch (this.value._tag) {
        case `Millis`:
          return { _id: `Duration`, _tag: `Millis`, millis: this.value.millis };
        case `Nanos`:
          return { _id: `Duration`, _tag: `Nanos`, nanos: String(this.value.nanos) };
        case `Infinity`:
          return { _id: `Duration`, _tag: `Infinity` };
        case `NegativeInfinity`:
          return { _id: `Duration`, _tag: `NegativeInfinity` };
      }
    },
    [We]() {
      return this.toJSON();
    },
    pipe() {
      return e(this, arguments);
    },
  },
  z = (e) => {
    let t = Object.create(kr);
    return (
      (t.value =
        typeof e == `number`
          ? isNaN(e) || e === 0 || Object.is(e, -0)
            ? Er
            : Number.isFinite(e)
              ? Number.isInteger(e)
                ? { _tag: `Millis`, millis: e }
                : { _tag: `Nanos`, nanos: gr(e) }
              : e > 0
                ? Dr
                : Or
          : e === ir
            ? Er
            : { _tag: `Nanos`, nanos: e }),
      t
    );
  },
  Ar = (e) => C(e, rr),
  jr = /*#__PURE__*/ z(0),
  Mr = /*#__PURE__*/ z(1 / 0),
  Nr = /*#__PURE__*/ z(-1 / 0),
  Pr = (e) => z(e),
  Fr = (e) => z(e),
  Ir = (e) => {
    let t = Sr(e);
    switch (t.value._tag) {
      case `Infinity`:
      case `NegativeInfinity`:
        throw Error(`Cannot convert infinite duration to nanos`);
      case `Nanos`:
        return t.value.nanos;
      case `Millis`:
        return gr(t.value.millis);
    }
  },
  Lr = /*#__PURE__*/ r(3, (e, t, n) =>
    e.value._tag === `Infinity` ||
    e.value._tag === `NegativeInfinity` ||
    t.value._tag === `Infinity` ||
    t.value._tag === `NegativeInfinity`
      ? n.onInfinity(e, t)
      : e.value._tag === `Millis`
        ? t.value._tag === `Millis`
          ? n.onMillis(e.value.millis, t.value.millis)
          : n.onNanos(Ir(e), t.value.nanos)
        : n.onNanos(e.value.nanos, Ir(t)),
  ),
  Rr = (e, t) =>
    Lr(e, t, {
      onMillis: (e, t) => e === t,
      onNanos: (e, t) => e === t,
      onInfinity: (e, t) => e.value._tag === t.value._tag,
    }),
  zr = /*#__PURE__*/ r(2, (e, t) => Rr(e, t)),
  Br = /*#__PURE__*/ nr(`effect/Scheduler`, { fiberCached: !0, defaultValue: () => new Gr() }),
  Vr = (e) => {
    let t = !1;
    return (
      Promise.resolve().then(() => {
        t || e();
      }),
      () => {
        t = !0;
      }
    );
  },
  Hr =
    `setImmediate` in globalThis
      ? (e) => {
          let t = globalThis.setImmediate(e);
          return () => globalThis.clearImmediate(t);
        }
      : (e) => {
          let t = setTimeout(e, 0);
          return () => clearTimeout(t);
        },
  Ur = (e) => {
    try {
      return Hr(e);
    } catch {
      return Vr(e);
    }
  };
var Wr = class {
    buckets = [];
    scheduleTask(e, t) {
      let n = this.buckets,
        r = n.length,
        i,
        a = 0;
      for (; a < r && !(n[a][0] > t); a++) i = n[a];
      i && i[0] === t ? i[1].push(e) : a === r ? n.push([t, [e]]) : n.splice(a, 0, [t, [e]]);
    }
    drain() {
      let e = this.buckets;
      return ((this.buckets = []), e);
    }
  },
  Gr = class {
    executionMode;
    setImmediate;
    constructor(e = `async`, t) {
      ((this.executionMode = e), (this.setImmediate = t ?? (e === `sync` ? Vr : Ur)));
    }
    shouldYield(e) {
      return e.currentOpCount >= e.cache.maxOpsBeforeYield;
    }
    makeDispatcher() {
      return new Kr(this.setImmediate);
    }
  },
  Kr = class {
    tasks = /*#__PURE__*/ new Wr();
    running = void 0;
    setImmediate;
    constructor(e = Ur) {
      this.setImmediate = e;
    }
    scheduleTask(e, t) {
      (this.tasks.scheduleTask(e, t),
        this.running === void 0 && (this.running = this.setImmediate(this.afterScheduled)));
    }
    afterScheduled = () => {
      ((this.running = void 0), this.runTasks());
    };
    runTasks() {
      let e = this.tasks.drain();
      for (let t = 0; t < e.length; t++) {
        let n = e[t][1];
        for (let e = 0; e < n.length; e++) n[e]();
      }
    }
    flush() {
      for (; this.tasks.buckets.length > 0;)
        (this.running !== void 0 && (this.running(), (this.running = void 0)), this.runTasks());
    }
  };
const qr = /*#__PURE__*/ nr(`effect/Scheduler/MaxOpsBeforeYield`, {
    fiberCached: !0,
    defaultValue: () => 2048,
  }),
  Jr = /*#__PURE__*/ nr(`effect/Scheduler/PreventSchedulerYield`, {
    fiberCached: !0,
    defaultValue: () => !1,
  }),
  Yr = Bt,
  Xr = /*#__PURE__*/ /* @__PURE__ */ new Uint8Array(256).fill(255);
for (let e = 0; e < 16; e++)
  ((Xr[/*#__PURE__*/ `0123456789abcdef`.charCodeAt(e)] = e),
    (Xr[/*#__PURE__*/ `0123456789ABCDEF`.charCodeAt(e)] = e));
const Zr = /*#__PURE__*/ nr(`effect/References/CurrentStackFrame`, {
    fiberCached: !0,
    defaultValue: s,
  }),
  Qr = /*#__PURE__*/ nr(`effect/References/TracerEnabled`, { fiberCached: !0, defaultValue: o }),
  $r = /*#__PURE__*/ nr(`effect/References/CurrentLogLevel`, {
    fiberCached: !0,
    defaultValue: () => `Info`,
  }),
  ei = /*#__PURE__*/ nr(`effect/References/MinimumLogLevel`, {
    fiberCached: !0,
    defaultValue: () => `Info`,
  });
var ti = class extends pt {
  constructor(e, t = mt) {
    (super(`Interrupt`, t, `Interrupted`), (this.fiberId = e));
  }
  toString() {
    return `Interrupt(${this.fiberId})`;
  }
  toJSON() {
    return { _tag: `Interrupt`, fiberId: this.fiberId };
  }
  [M](e) {
    return Et(e) && this.fiberId === e.fiberId && this.annotations === e.annotations;
  }
  [w]() {
    return D(`${this._tag}:${this.fiberId}`);
  }
};
const ni = (e) => new dt([new ti(e)]),
  ri = (e) => e.reasons.some(wt),
  ii = (e) => e.reasons.some(Tt),
  ai = (e) =>
    ii(e) && ri(e)
      ? gt(
          e.reasons.map((e) =>
            e._tag === `Fail` && !Vt(e.error) ? new xt(e.error, e.annotations) : e,
          ),
        )
      : e,
  oi = (e) => e.reasons.some(Et),
  si = /*#__PURE__*/ r(2, (e, t) => {
    let n = !1,
      r = e.reasons.map((e) => (wt(e) ? ((n = !0), new ht(t(e.error), e.annotations)) : e));
    return n ? gt(r) : e;
  }),
  ci = { _A: i, _E: i },
  li = { id: 0 },
  ui = /*#__PURE__*/ (() => {
    try {
      return globalThis.process?.getBuiltinModule?.(`node:async_hooks`)?.AsyncResource;
    } catch {
      return;
    }
  })(),
  di = () => (ui === void 0 ? void 0 : new ui(`effect/Fiber`)),
  fi = () => globalThis[Pe];
var pi = class {
  constructor(e, t = !0) {
    (this.setContext(e),
      (this.id = ++li.id),
      (this.currentOpCount = 0),
      (this.interruptible = t),
      (this._stack = []),
      (this._observers = void 0),
      (this._exit = void 0),
      (this._children = void 0),
      (this._interruptedCause = void 0),
      (this._yielded = void 0),
      (this._autoYielded = !1),
      (this._running = !1),
      (this._deferredInterrupt = !1),
      (this._parent = void 0),
      (this._asyncContext = void 0),
      this.cache.runtimeMetrics?.recordFiberStart(this.context));
  }
  get "~effect/Fiber"() {
    return ci;
  }
  get currentDispatcher() {
    return (this._dispatcher ??= this.cache.scheduler.makeDispatcher());
  }
  getRef(e) {
    return Qn(this.context, e);
  }
  addObserver(e) {
    return this._exit
      ? (e(this._exit), c)
      : (this._observers === void 0 ? (this._observers = [e]) : this._observers.push(e),
        () => this.removeObserver(e));
  }
  removeObserver(e) {
    if (this._exit || this._observers === void 0) return;
    let t = this._observers.indexOf(e);
    t >= 0 && this._observers.splice(t, 1);
  }
  interruptUnsafe(e, t) {
    if (this._exit) return;
    let n = ni(e);
    (this.cache.stackFrame && (n = Ct(n, Jn(Mt, this.cache.stackFrame))),
      t && (n = Ct(n, t)),
      (this._interruptedCause = this._interruptedCause ? yt(this._interruptedCause, n) : n),
      this.interruptible &&
        (this._running
          ? (this._deferredInterrupt = !0)
          : this.evaluate(Si(this._interruptedCause))));
  }
  pollUnsafe() {
    return this._exit;
  }
  evaluate(e) {
    if (this._exit) return;
    if (this._asyncContext !== void 0) {
      let t = this._asyncContext;
      this._asyncContext = void 0;
      try {
        return t.runInAsyncScope(this.evaluate, this, e);
      } finally {
        t.emitDestroy();
      }
    } else if (this._yielded !== void 0) {
      let e = this._yielded;
      ((this._yielded = void 0), e());
    }
    let t = this.runLoop(e);
    if (t === it) {
      this._asyncContext = di();
      return;
    }
    let n = _i.interruptChildren && _i.interruptChildren(this);
    if (n !== void 0) return this.evaluate(Ki(n, () => t));
    if (
      ((this._exit = t),
      this.cache.runtimeMetrics?.recordFiberEnd(this.context, this._exit),
      (this._parent &&= (this._parent._children?.delete(this), void 0)),
      this._observers !== void 0)
    ) {
      let e = this._observers;
      this._observers = void 0;
      for (let n = 0; n < e.length; n++) e[n](t);
    }
    ((this._stack.length = 0), (this._children = void 0), (this.context = Kn()));
    let r = this.cache;
    (r.span !== void 0 || r.stackFrame !== void 0) &&
      (this.cache = { ...r, span: void 0, stackFrame: void 0 });
  }
  runLoop(e) {
    let t = globalThis[Pe];
    globalThis[Pe] = this;
    let n = this._running;
    this._running = !0;
    let r = !1,
      i = this._autoYielded;
    this._autoYielded = !1;
    let a = e;
    this.currentOpCount = +!!i;
    try {
      for (;;)
        try {
          (this._deferredInterrupt &&
            ((this._deferredInterrupt = !1), (a = Si(this._interruptedCause))),
            this.currentOpCount++);
          let e = this.cache;
          if (
            (!i && !r && !e.preventYield && e.scheduler.shouldYield(this)
              ? ((r = !0), (a = this.yieldNow(a, 0, !0)))
              : ((i = !1), (a = e.tracerContext ? e.tracerContext(a, this) : a[L](this))),
            a === it)
          ) {
            let e = this._yielded;
            if (`~effect/Exit` in e)
              return ((this._deferredInterrupt = !1), (this._yielded = void 0), e);
            if (this._deferredInterrupt) {
              ((this._yielded = void 0), e());
              continue;
            }
            return it;
          }
        } catch (e) {
          if (!C(a, `~effect/Effect/evaluate`))
            return It(`Fiber.runLoop: Not a valid effect: ${String(a)}`);
          a = It(e);
        }
    } finally {
      ((this._running = n), (globalThis[Pe] = t));
    }
  }
  getCont(e) {
    if (this._deferredInterrupt) return ((this._deferredInterrupt = !1), hi);
    for (;;) {
      let t = this._stack.pop();
      if (!t) return;
      let n = t[rt];
      if (n !== void 0) {
        let r = n.call(t, this);
        if (r) return ((r[e] = r), r);
      }
      if (t[e]) return t;
    }
  }
  succeedWith(e) {
    if (!(++this.currentOpCount & (gi - 1))) return jt(e);
    let t = this.getCont(R);
    return t ? t[R](e, this) : this.yieldWith(jt(e));
  }
  yieldWith(e) {
    return ((this._yielded = e), it);
  }
  yieldNow(e, t = 0, n = !1) {
    let r = !1;
    return (
      this.currentDispatcher.scheduleTask(() => {
        r || ((this._autoYielded = n), this.evaluate(e));
      }, t),
      this.yieldWith(() => {
        r = !0;
      })
    );
  }
  children() {
    return (this._children ??= /* @__PURE__ */ new Set());
  }
  pipe() {
    return e(this, arguments);
  }
  setContext(e) {
    let t = this.context;
    if (((this.context = e), t !== void 0 && Un(t, e))) return;
    let n = e.cacheRoot,
      r = (n._fiberCache ??= mi(e));
    (this.cache?.scheduler !== r.scheduler && (this._dispatcher = void 0), (this.cache = r));
  }
  get currentSpanLocal() {
    let e = this.cache.span;
    return e?._tag === `Span` ? e : void 0;
  }
};
const mi = (e) => {
    let t = Zn(e, `effect/Tracer`);
    return {
      scheduler: Qn(e, Br),
      tracer: t,
      tracerContext: t ? t.context : void 0,
      tracerEnabled: Qn(e, Qr),
      span: Zn(e, `effect/Tracer/ParentSpan`),
      logLevel: Qn(e, $r),
      minimumLogLevel: Qn(e, ei),
      stackFrame: Qn(e, Zr),
      runtimeMetrics: Zn(e, `effect/Metric/FiberRuntimeMetrics`),
      maxOpsBeforeYield: Qn(e, qr),
      preventYield: Qn(e, Jr),
    };
  },
  hi = {
    [R](e, t) {
      return Si(t._interruptedCause);
    },
    [nt](e, t) {
      return Si(t._interruptedCause);
    },
  },
  gi = 32,
  _i = { interruptChildren: void 0 },
  vi = (e) => {
    if (!e.cache.stackFrame) return;
    let t = /* @__PURE__ */ new Map();
    return (t.set(Nt.key, e.cache.stackFrame), Vn(t));
  },
  yi = (e) =>
    Mi((t) => {
      let n = e[Symbol.iterator](),
        r = [],
        i;
      function a() {
        let e = n.next();
        for (; !e.done;)
          if (e.value._exit) (r.push(e.value._exit), (e = n.next()));
          else {
            i = e.value.addObserver((e) => {
              (r.push(e), a());
            });
            return;
          }
        t(xi(r));
      }
      return (a(), wi(() => i?.()));
    }),
  bi = (e) =>
    Lt((t) => {
      let n = vi(t),
        r = cn();
      for (let i of e) (i.interruptUnsafe(t.id, n), r.push(i));
      return Gi(yi(r));
    }),
  xi = jt,
  Si = Pt,
  Ci = Ft,
  wi = /*#__PURE__*/ kt({
    op: `Sync`,
    [L](e) {
      let t = this[I],
        n = t(),
        r = e.getCont(R);
      return r ? r[R](n, e) : e.yieldWith(jt(n));
    },
  }),
  Ti = /*#__PURE__*/ kt({
    op: `Suspend`,
    [L](e) {
      let t = this[I];
      return t();
    },
  }),
  Ei = (e) => Ti(() => Si(e())),
  Di = (e) => It(e),
  Oi = /*#__PURE__*/ xi(void 0),
  ki = (e) => {
    let t = typeof e == `function` ? e : e.try,
      n = typeof e == `function` ? (e) => new _a(e, `An error occurred in Effect.try`) : e.catch;
    return Ti(() => {
      try {
        return xi(t());
      } catch (e) {
        return Ci(n(e));
      }
    });
  },
  Ai = /*#__PURE__*/ (function () {
    let e = /*#__PURE__*/ Ot({
        op: `Async`,
        [L](e) {
          let t = !1,
            n = !1,
            r = this.withSignal ? new AbortController() : void 0,
            i = this.register.call(
              e.cache.scheduler,
              (r) => {
                t || ((t = !0), n ? e.evaluate(r) : (n = r));
              },
              r?.signal,
            );
          return n === !1
            ? ((n = !0),
              e.yieldWith(() => {
                t = !0;
              }),
              (r === void 0 && i === void 0) ||
                e._stack.push(ji(() => ((t = !0), r?.abort(), i ?? Zi))),
              it)
            : n;
        },
      }),
      t = function (e, t) {
        ((this.register = e), (this.withSignal = t));
      };
    return (
      (t.prototype = e),
      function (e, n) {
        return new t(e, n);
      }
    );
  })(),
  ji = /*#__PURE__*/ kt({
    op: `AsyncFinalizer`,
    [rt](e) {
      e.interruptible && ((e.interruptible = !1), e._stack.push(oa));
    },
    [nt](e, t) {
      return oi(e) ? Ki(ia(Pt(e), this[I]()), () => Si(e)) : Si(e);
    },
  }),
  Mi = (e) => Ai(e, e.length >= 2),
  Ni = (e, t) => (typeof e == `function` ? e : t.shift().bind(e.self)),
  Pi = (e, t) => Object.defineProperty(t, "length", { value: e, configurable: !0 }),
  Fi = (e, ...t) => {
    let n = Ni(e, t);
    return Pi(
      n.length,
      t.length === 0
        ? function () {
            return Ii(() => n.apply(this, arguments));
          }
        : function () {
            let e = Ii(() => n.apply(this, arguments));
            for (let n of t) e = n(e, ...arguments);
            return e;
          },
    );
  },
  Ii = (e) => {
    try {
      let t = e(),
        n;
      for (;;) {
        let r = t.next(n);
        if (r.done) return xi(r.value);
        let i = r.value;
        if (i && i._tag === `Success`) n = i.value;
        else {
          if (i && i._tag === `Failure`) return r.value;
          {
            let n = !0;
            return Ti(() => (n ? ((n = !1), Ki(r.value, (e) => Li(t, e))) : Ti(() => Li(e()))));
          }
        }
      }
    } catch (e) {
      return Di(e);
    }
  },
  Li = /*#__PURE__*/ (function () {
    let e = /*#__PURE__*/ Ot({
        op: `Iterator`,
        [R](e, t) {
          let n = this.iterator;
          for (;;) {
            let r = n.next(e);
            if (r.done) return xi(r.value);
            if (!B(r.value)) return (t._stack.push(this), r.value);
            if (r.value._tag === `Failure`) return r.value;
            e = r.value.value;
          }
        },
        [L](e) {
          return this[R](this.initial, e);
        },
      }),
      t = function (e, t) {
        ((this.iterator = e), (this.initial = t));
      };
    return (
      (t.prototype = e),
      function (e, n) {
        return new t(e, n);
      }
    );
  })(),
  Ri = function (e) {
    return (e._stack.push(this), this[I]);
  },
  zi = /*#__PURE__*/ Ot({ op: `OnSuccess`, [L]: Ri }),
  Bi = function (e, t, n) {
    ((this[I] = e), (this[R] = t), (this.payload = n));
  };
Bi.prototype = zi;
const Vi = function () {
    return this.payload;
  },
  Hi = /*#__PURE__*/ (() => {
    let e = /*#__PURE__*/ Je();
    if (e === 0) return !1;
    let t = `~effect/Effect/stackProbe`,
      n = {
        [t]: function () {
          return /* @__PURE__ */ Error();
        },
      };
    Ye(1);
    let r = /*#__PURE__*/ n[t]();
    return (Ye(e), r.stack?.includes(`[as ` + t + `]`) === !0);
  })(),
  Ui = function (e, t) {
    let n = this.payload;
    return t.succeedWith(Hi ? n(e) : Ze(() => n(e)));
  },
  Wi = function (e) {
    let t = this.payload;
    return t(e);
  },
  Gi = (e) => new Bi(e, Vi, Zi),
  Ki = /*#__PURE__*/ r(2, (e, t) => new Bi(e, Wi, t)),
  B = (e) => e[$e] !== void 0,
  qi = /*#__PURE__*/ r(2, (e, t) => (B(e) ? (e._tag === `Success` ? t(e.value) : e) : Ki(e, t))),
  Ji = /*#__PURE__*/ r(2, (e, t) => new Bi(e, Ui, t)),
  Yi = /*#__PURE__*/ r(2, (e, t) => (B(e) ? Qi(e, t) : Ji(e, t))),
  Xi = (e) => e._tag === `Success`,
  Zi = /*#__PURE__*/ jt(void 0),
  Qi = /*#__PURE__*/ r(2, (e, t) => (e._tag === `Success` ? jt(t(e.value)) : e)),
  $i = /*#__PURE__*/ r(2, (e, t) => new ta(e, t.length === 1 ? t : (e) => t(e))),
  ea = /*#__PURE__*/ Ot({ op: `OnFailure`, [L]: Ri }),
  ta = function (e, t) {
    ((this[I] = e), (this[nt] = t));
  };
ta.prototype = ea;
const na = (e) => (B(e) ? jt(e) : ra(e)),
  ra = /*#__PURE__*/ kt({
    op: `Exit`,
    [L](e) {
      return (e._stack.push(this), this[I]);
    },
    [R](e, t, n) {
      return t.succeedWith(n ?? jt(e));
    },
    [nt](e, t, n) {
      return t.succeedWith(n ?? Pt(e));
    },
  }),
  ia = (e, t) => (Xi(e) ? t : $i(t, (t) => Si(ai(vt(e.cause, t))))),
  aa = (e) => Lt((t) => (t.interruptible && ((t.interruptible = !1), t._stack.push(oa)), e)),
  oa = /*#__PURE__*/ /* @__PURE__ */ kt({
    op: `SetInterruptible`,
    [rt](e) {
      if (((e.interruptible = this[I]), e._interruptedCause && e.interruptible))
        return () => Si(e._interruptedCause);
    },
  })(!0),
  sa = (e) => (e === `unbounded` ? 1 / 0 : Math.max(1, e ?? 1)),
  ca = () => (e) => {
    let t = e.onItem,
      n = e.step,
      r = (e, t, r, a, o) => Ki(na(o), (o) => n(e, t[r], o, r) ?? i(e, t, r + 1, a) ?? Oi),
      i = (e, i, a = 0, o = i.length) => {
        for (; a < o; a++) {
          let s = i[a],
            c = t(e, s, a);
          if (!B(c)) return r(e, i, a, o, c);
          let l = n(e, s, c, a);
          if (l) return l._tag === `Failure` ? l : void 0;
        }
      };
    return i;
  },
  la = (e) => {
    let t = e.onItem,
      n = e.step;
    return (e, r, i) => {
      let a = 0,
        o = i.end ?? r.length,
        s = i.concurrency,
        c = !1,
        l,
        u,
        d,
        f,
        p,
        m = (e) => {
          let t = It(e);
          return ((f = t), (c = !0), u && u.size > 0 ? Ki(aa(bi(Array.from(u))), () => f ?? t) : t);
        },
        h = () => {
          let i = !1;
          for (; !f && a < o; a++) {
            let o = r[a],
              g = p ?? t(e, o, a);
            if (B(g)) {
              if (((f = n(e, o, g, a)), f)) break;
            } else if (l) {
              p = void 0;
              let t = da(l, g, !0, !0, `inherit`);
              if (t._exit) {
                if (((f = n(e, o, t._exit, a)), f)) break;
                continue;
              }
              u.add(t);
              let r = a;
              if (
                (t.addObserver((a) => {
                  u.delete(t);
                  try {
                    if (f) {
                      if (a._tag === `Failure`) {
                        let e = a.cause.reasons.filter((e) => e._tag !== `Interrupt`);
                        if (e.length > 0) {
                          let t = gt(e);
                          f = Pt(f._tag === `Failure` ? ai(vt(f.cause, t)) : t);
                        }
                      }
                    } else {
                      let t = n(e, o, a, r);
                      t && ((f = t), h());
                    }
                    if (i) {
                      let e = h();
                      e && d(e);
                    } else c && u.size === 0 && d(f ?? Oi);
                  } catch (e) {
                    d(m(e));
                  }
                }),
                u.size < s)
              )
                continue;
              ((i = !0), a++);
              return;
            } else
              return Mi((e) => {
                ((l = fi()), (u = /* @__PURE__ */ new Set()), (p = g), (d = e));
                let t;
                try {
                  t = h();
                } catch (t) {
                  return e(m(t));
                }
                return t
                  ? e(t)
                  : Ti(
                      () => (
                        (f ??= Zi),
                        Ki(u ? bi(u) : Oi, () => (f?._tag === `Failure` ? f : Oi))
                      ),
                    );
              });
          }
          if (((c = !0), f)) {
            if (u && u.size > 0) {
              let e = vi(l);
              u.forEach((t) => t.interruptUnsafe(l.id, e));
              return;
            }
            if (d || f._tag === `Failure`) return f;
          } else if (d) {
            if (u) u.size === 0 && d(Oi);
            else return Zi;
          }
        };
      return h();
    };
  },
  ua = () => (e) => la(e),
  da = (e, t, n = !1, r = !1, i = !1) => {
    let a = e,
      o = i === `inherit` ? a.interruptible : !i,
      s = new pi(a.context, o);
    return (
      r || (a.children().add(s), (s._parent = a)),
      n
        ? s.evaluate(t)
        : ((s._asyncContext = di()), a.currentDispatcher.scheduleTask(() => s.evaluate(t), 0)),
      s
    );
  },
  fa = (e) => (t, n) => {
    let r = new pi(n?.scheduler ? Yn(e, Br, n.scheduler) : e, n?.uninterruptible !== !0);
    if ((r.evaluate(t), r._exit)) return r;
    if (n?.signal) {
      if (n.signal.aborted) r.interruptUnsafe();
      else {
        let e = () => r.interruptUnsafe();
        (n.signal.addEventListener(`abort`, e, { once: !0 }),
          r.addObserver(() => n.signal.removeEventListener(`abort`, e)));
      }
    }
    return (n?.onFiberStart && n.onFiberStart(r), r);
  },
  pa = /*#__PURE__*/ ((e) => {
    let t = fa(e);
    return (e) => {
      if (B(e)) return e;
      let n = new Gr(`sync`),
        r = t(e, { scheduler: n });
      return (r._dispatcher?.flush(), r._exit ?? It(new ha(r)));
    };
  })(/*#__PURE__*/ Kn()),
  ma = `~effect/Cause/AsyncFiberError`;
var ha = class extends /*#__PURE__*/ Bt(`AsyncFiberError`) {
  [ma] = ma;
  constructor(e) {
    super({ message: `An asynchronous Effect was executed with Effect.runSync`, fiber: e });
  }
};
const ga = `~effect/Cause/UnknownError`;
var _a = class extends /*#__PURE__*/ Bt(`UnknownError`) {
  [ga] = ga;
  constructor(e, t) {
    super({ message: t, cause: e });
  }
};
const va = {
  bold: `1`,
  red: `31`,
  green: `32`,
  yellow: `33`,
  blue: `34`,
  cyan: `36`,
  white: `37`,
  gray: `90`,
  black: `30`,
  bgBrightRed: `101`,
};
(va.gray, va.blue, va.green, va.yellow, va.red, va.bgBrightRed, va.black);
const ya = wt,
  ba = St,
  xa = si,
  Sa = jt,
  Ca = Pt,
  wa = Ft,
  Ta = Zi,
  Ea = Xi,
  Da = `~effect/DateTime`,
  Oa = `~effect/DateTime/TimeZone`,
  ka = {
    [Da]: Da,
    pipe() {
      return e(this, arguments);
    },
    [We]() {
      return this.toString();
    },
    toJSON() {
      return Ra(this).toJSON();
    },
  },
  Aa = {
    ...ka,
    _tag: `Utc`,
    [w]() {
      return ce(this.epochMilliseconds);
    },
    [M](e) {
      return La(e) && e._tag === `Utc` && this.epochMilliseconds === e.epochMilliseconds;
    },
    toString() {
      return `DateTime.Utc(${Ra(this).toJSON()})`;
    },
  },
  ja = {
    ...ka,
    _tag: `Zoned`,
    [w]() {
      return E(ce(this.epochMilliseconds))(T(this.zone));
    },
    [M](e) {
      return (
        La(e) &&
        e._tag === `Zoned` &&
        this.epochMilliseconds === e.epochMilliseconds &&
        N(this.zone, e.zone)
      );
    },
    toString() {
      return `DateTime.Zoned(${Ga(this)})`;
    },
  },
  Ma = {
    [Oa]: Oa,
    [We]() {
      return this.toString();
    },
  };
({ ...Ma }, { ...Ma });
const Na = { value: void 0, enumerable: !1, writable: !0 },
  Pa = /*#__PURE__*/ new WeakMap(),
  Fa = (e, t) => ({
    get() {
      return Object.isExtensible(this) ? void 0 : Pa.get(this)?.[e];
    },
    set(n) {
      if (Object.isExtensible(this)) {
        for (let e of t) Object.defineProperty(this, e, Na);
        this[e] = n;
      } else {
        let t = Pa.get(this);
        (t === void 0 && ((t = {}), Pa.set(this, t)), (t[e] = n));
      }
    },
  }),
  Ia = [`partsUtc`, `adjustedEpochMilliseconds`, `partsAdjusted`];
(Object.defineProperty(Aa, "partsUtc", Fa(`partsUtc`, [`partsUtc`])),
  Object.defineProperties(ja, {
    partsUtc: Fa(`partsUtc`, Ia),
    adjustedEpochMilliseconds: Fa(`adjustedEpochMilliseconds`, Ia),
    partsAdjusted: Fa(`partsAdjusted`, Ia),
  }));
const La = (e) => C(e, Da),
  Ra = (e) => new Date(e.epochMilliseconds),
  za = (e) => {
    if (e._tag === `Utc`) return new Date(e.epochMilliseconds);
    if (e.zone._tag === `Offset`) return new Date(e.epochMilliseconds + e.zone.offset);
    if (e.adjustedEpochMilliseconds !== void 0) return new Date(e.adjustedEpochMilliseconds);
    let t = !1,
      n = e.zone.format
        .formatToParts(e.epochMilliseconds)
        .filter((e) => (e.type === `era` ? ((t = e.value === `BC`), !1) : e.type !== `literal`)),
      r = Number(n[2].value),
      i = /* @__PURE__ */ new Date(0);
    return (
      i.setUTCFullYear(t ? 1 - r : r, Number(n[0].value) - 1, Number(n[1].value)),
      i.setUTCHours(
        Number(n[3].value),
        Number(n[4].value),
        Number(n[5].value),
        n[6]?.type === `fractionalSecond`
          ? Number(n[6].value)
          : ((e.epochMilliseconds % 1e3) + 1e3) % 1e3,
      ),
      (e.adjustedEpochMilliseconds = i.getTime()),
      i
    );
  },
  Ba = (e) => za(e).getTime() - Ua(e),
  Va = (e) => {
    let t = Math.abs(e),
      n = Math.floor(t / 36e5),
      r = Math.round((t % 36e5) / 6e4);
    return (
      r === 60 && ((n += 1), (r = 0)),
      `${e < 0 ? `-` : `+`}${String(n).padStart(2, `0`)}:${String(r).padStart(2, `0`)}`
    );
  },
  Ha = (e) => Va(Ba(e)),
  Ua = (e) => e.epochMilliseconds,
  Wa = (e) => {
    let t = za(e);
    return e._tag === `Utc` ? t.toISOString() : `${t.toISOString().slice(0, -1)}${Ha(e)}`;
  },
  Ga = (e) => (e.zone._tag === `Offset` ? Wa(e) : `${Wa(e)}[${e.zone.id}]`),
  Ka = xi,
  qa = Ti,
  V = Ci,
  Ja = Ei,
  Ya = Di,
  Xa = ki,
  Za = Ki,
  Qa = na,
  $a = $i,
  eo = pa,
  to = Yi,
  no = qi,
  ro = Fi,
  io = /*#__PURE__*/ /* @__PURE__ */ new Uint8Array(123).fill(255);
for (let e = 0; e < 64; e++)
  io[
    /*#__PURE__*/ `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`.charCodeAt(e)
  ] = e;
((io[61] = 0), { ...Ke }, { ...Ke }, { ...at }, Ke.toString, Ke[We], { ...at });
function ao(e) {
  return e.checks ? e.checks[e.checks.length - 1].annotations : e.annotations;
}
const oo = `~sentinels`,
  so = `~constructor`,
  co = /*#__PURE__*/ l((e) => {
    let t = ao(e)?.identifier;
    return typeof t == `string` ? t : e.getExpected(co);
  }),
  H = /*#__PURE__*/ Symbol.for(`effect/schema/parser/missing`),
  U = Sa,
  lo = /*#__PURE__*/ U(H),
  uo = /*#__PURE__*/ Object.assign(/*#__PURE__*/ U(H), { [H]: !0 }),
  W = (e) => e[H] === !0,
  fo = (e) => (e === H ? tn() : nn(e)),
  po = (e) => (e._tag === `None` ? lo : U(e.value)),
  mo = `~effect/SchemaIssue/Issue`;
function ho(e) {
  return C(e, mo) && e[mo] === mo;
}
function go(e) {
  return Object.hasOwn(e, `input`);
}
var _o = class {
  [mo] = mo;
  constructor(e, t) {
    t?.reportInput === !0 && e !== H && (this.input = e);
  }
};
const vo = class extends _o {
    _tag = `Filter`;
    filter;
    issue;
    constructor(e, t, n, r) {
      (super(n, r), (this.filter = e), (this.issue = t));
    }
  },
  yo = class extends _o {
    _tag = `Encoding`;
    ast;
    issue;
    constructor(e, t, n, r) {
      (super(n, r), (this.ast = e), (this.issue = t));
    }
  },
  bo = class extends _o {
    _tag = `Pointer`;
    path;
    issue;
    constructor(e, t) {
      (super(), (this.path = e), (this.issue = t));
    }
  },
  xo = class extends _o {
    _tag = `MissingKey`;
    annotations;
    constructor(e) {
      (super(), (this.annotations = e));
    }
  },
  So = class extends _o {
    _tag = `UnexpectedKey`;
    ast;
    constructor(e, t, n) {
      (super(t, n), (this.ast = e));
    }
  },
  G = class extends _o {
    _tag = `Composite`;
    ast;
    issues;
    constructor(e, t, n, r) {
      (super(n, r), (this.ast = e), (this.issues = t));
    }
  },
  Co = class extends _o {
    _tag = `InvalidType`;
    ast;
    constructor(e, t, n) {
      (super(t, n), (this.ast = e));
    }
  },
  wo = class extends _o {
    _tag = `InvalidValue`;
    annotations;
    constructor(e, t, n) {
      (super(t, n), (this.annotations = e));
    }
  },
  To = class extends _o {
    _tag = `AnyOf`;
    ast;
    issues;
    constructor(e, t, n, r) {
      (super(n, r), (this.ast = e), (this.issues = t));
    }
  },
  Eo = class extends _o {
    _tag = `OneOf`;
    ast;
    successes;
    constructor(e, t, n, r) {
      (super(n, r), (this.ast = e), (this.successes = t));
    }
  };
function Do(e, t, n) {
  if (ho(e)) return e;
  if (typeof e == `string`) return new wo({ message: e }, t, n);
  let r = typeof e.issue == `string` ? new wo({ message: e.issue }, t, n) : e.issue;
  return new bo(e.path, r);
}
function Oo(e, t, n) {
  if (e !== void 0)
    return typeof e == `boolean` ? (e ? void 0 : new wo(void 0, t, n)) : Do(e, t, n);
}
function ko(e, t, n, r) {
  return Array.isArray(t)
    ? sn(t)
      ? t.length === 1
        ? Do(t[0], n, r)
        : new G(
            e,
            ln(t, (e) => Do(e, n, r)),
            n,
            r,
          )
      : void 0
    : Oo(t, n, r);
}
const Ao = (e) => {
    let t = Bo(e);
    if (t !== void 0) return t;
    switch (e._tag) {
      case `InvalidType`:
        return Po(co(e.ast), e);
      case `InvalidValue`: {
        let t = No(e);
        if (t !== void 0) return Po(t, e);
        let n = Mo(e);
        return n === void 0 ? `Expected a valid value` : `Invalid data ${n}`;
      }
      case `MissingKey`:
        return `Missing key`;
      case `UnexpectedKey`: {
        let t = Mo(e);
        return t === void 0 ? `Expected no excess property` : `Unexpected key with value ${t}`;
      }
      case `Forbidden`:
        return `Forbidden operation`;
      case `OneOf`: {
        let t = Mo(e);
        return t === void 0
          ? `Expected exactly one member to match`
          : `Expected exactly one member to match the input ${t}`;
      }
    }
  },
  jo = (e) => Bo(e) ?? Bo(e.issue);
function Mo(e) {
  return go(e) ? Le(e.input) : void 0;
}
function No(e) {
  let t = e.annotations?.expected;
  return typeof t == `string` ? t : void 0;
}
function Po(e, t) {
  let n = Mo(t);
  return n === void 0 ? `Expected ${e}` : `Expected ${e}, got ${n}`;
}
function Fo(e, t) {
  let n = t(e);
  if (n !== void 0 || e.issue._tag !== `InvalidValue`) return n;
  let r = No(e.issue);
  return r === void 0 ? Po(Io(e.filter), e) : Po(r, e.issue);
}
function Io(e) {
  let t = e.annotations?.expected;
  if (typeof t == `string`) return t;
  switch (e._tag) {
    case `Filter`:
      return `<filter>`;
    case `FilterGroup`:
      return e.checks.map((e) => Io(e)).join(` & `);
  }
}
function Lo() {
  return (e) => zo(e, ``);
}
const Ro = /*#__PURE__*/ Lo();
function zo(e, t, n) {
  let r;
  switch (e._tag) {
    case `Filter`:
      return zo(e.issue, t, n ?? Fo(e, jo));
    case `Encoding`:
      return zo(e.issue, t, n);
    case `Pointer`:
      return zo(e.issue, t + Be(e.path), n);
    case `Composite`:
    case `AnyOf`:
      if (e._tag === `Composite` || e.issues.length > 0)
        return e.issues.map((e) => zo(e, t, n)).join(`
`);
      r = n ?? Bo(e) ?? Po(co(e.ast), e);
      break;
    default:
      r = n ?? Ao(e);
  }
  return t ? `${r}\n  at ${t}` : r;
}
function Bo(e) {
  if (e._tag === `Pointer` || e._tag === `Composite`) return;
  if (e._tag === `Encoding`) return Bo(e.issue);
  let t = (
    e._tag === `Filter`
      ? e.filter.annotations
      : `annotations` in e
        ? e.annotations
        : e.ast.annotations
  )?.[
    e._tag === `MissingKey`
      ? `messageMissingKey`
      : e._tag === `UnexpectedKey`
        ? `messageUnexpectedKey`
        : `message`
  ];
  if (typeof t == `string`) return t;
}
function Vo(e) {
  let t;
  for (let n of e.reasons) {
    if (!ya(n) || !ho(n.error)) return;
    t ??= n.error;
  }
  return t;
}
function Ho(e, t) {
  let n = Vo(e);
  if (n === void 0) throw Error(t, { cause: e });
  return n;
}
const Uo = (e) => Object.assign(Object.create(t), e),
  Wo = /*#__PURE__*/ Uo({ _tag: `Passthrough` });
function Go() {
  return Wo;
}
function Ko(e) {
  return Uo({ _tag: `Transform`, transform: e });
}
function qo(e) {
  return Uo({ _tag: `TransformEffect`, transform: e });
}
function Jo() {
  return Ko(globalThis.String);
}
function Yo() {
  return Ko(globalThis.Number);
}
function Xo(e) {
  return qo((t, n) =>
    Xa({
      try: () => JSON.parse(t, e?.reviver),
      catch: () => new wo({ expected: `a valid JSON string` }, t, n),
    }),
  );
}
function Zo(e) {
  return qo((t, n) =>
    Xa({
      try: () => {
        let n = JSON.stringify(t, e?.replacer, e?.space);
        if (n === void 0) throw TypeError(`Value cannot be represented as JSON`);
        return n;
      },
      catch: () => new wo({ expected: `a JSON-serializable value` }, t, n),
    }),
  );
}
const Qo = /*#__PURE__*/ Symbol.for(`~effect/Schema/content`);
function $o(e, t) {
  return (Object.defineProperty(e, Qo, { value: t }), e);
}
const es = class extends n {
    _tag = `Middleware`;
    decode;
    encode;
    constructor(e, t) {
      (super(), (this.decode = e), (this.encode = t));
    }
    flip() {
      return new es(this.encode, this.decode);
    }
  },
  ts = `~effect/SchemaTransformation/Transformation`,
  ns = class extends n {
    [ts] = ts;
    _tag = `Transformation`;
    decode;
    encode;
    constructor(e, t) {
      (super(), (this.decode = e), (this.encode = t));
    }
    flip() {
      return new ns(this.encode, this.decode);
    }
  };
function rs(e) {
  return C(e, ts) && e[ts] === ts;
}
const is = (e) => (rs(e) ? e : new ns(e.decode, e.encode)),
  as = /*#__PURE__*/ new ns(/*#__PURE__*/ Go(), /*#__PURE__*/ Go());
function os() {
  return as;
}
const ss = /*#__PURE__*/ new ns(/*#__PURE__*/ Yo(), /*#__PURE__*/ Jo());
function cs(e) {
  return new ns(
    Xo(e ?? {}),
    $o(Zo(e), {
      mediaType: `application/json`,
      preserveSchema: e?.reviver === void 0 && e?.replacer === void 0,
    }),
  );
}
function ls(e) {
  return (t) => t._tag === e;
}
const us = /*#__PURE__*/ ls(`Declaration`),
  ds = /*#__PURE__*/ ls(`Never`),
  fs = /*#__PURE__*/ ls(`Literal`),
  ps = /*#__PURE__*/ ls(`UniqueSymbol`),
  ms = /*#__PURE__*/ ls(`Arrays`),
  hs = /*#__PURE__*/ ls(`Objects`),
  gs = /*#__PURE__*/ ls(`Suspend`),
  _s = class {
    to;
    transformation;
    constructor(e, t) {
      ((this.to = e), (this.transformation = t));
    }
  },
  vs = {},
  ys = class {
    isOptional;
    isMutable;
    constructorDefault;
    annotations;
    constructor(e, t, n = void 0, r = void 0) {
      ((this.isOptional = e),
        (this.isMutable = t),
        (this.constructorDefault = n),
        (this.annotations = r));
    }
  },
  bs = `~effect/Schema`;
var xs = class {
  [bs] = bs;
  annotations;
  checks;
  encoding;
  context;
  constructor(e = void 0, t = void 0, n = void 0, r = void 0) {
    ((this.annotations = e), (this.checks = t), (this.encoding = n), (this.context = r));
  }
  toString() {
    return `<${this._tag}>`;
  }
};
const Ss = class extends xs {
    _tag = `Declaration`;
    typeParameters;
    run;
    encodingChecks;
    encodingRun;
    constructor(e, t, n, r, i, a, o, s) {
      (super(n, r, i, a),
        (this.typeParameters = e),
        (this.run = t),
        (this.encodingChecks = o),
        (this.encodingRun = s));
    }
    getParser() {
      let e;
      return (t, n) => {
        if (t === H) return lo;
        e ??= this.run(this.typeParameters);
        try {
          return e(t, this, n);
        } catch (e) {
          return Ya(e);
        }
      };
    }
    _rebuild(e, t, n, r, i) {
      let a = Hc(this.typeParameters, e);
      return a === this.typeParameters &&
        t === this.checks &&
        n === this.encodingChecks &&
        r === this.run &&
        i === this.encodingRun
        ? this
        : new Ss(a, r, this.annotations, t, void 0, this.context, n, i);
    }
    recur(e) {
      return this._rebuild(e, this.checks, this.encodingChecks, this.run, this.encodingRun);
    }
    flip(e) {
      return this._rebuild(
        e,
        this.encodingChecks,
        this.checks,
        this.encodingRun ?? this.run,
        this.run,
      );
    }
    getExpected() {
      let e = this.annotations?.expected;
      return typeof e == `string` ? e : `<Declaration>`;
    }
  },
  Cs = /*#__PURE__*/ new (class extends xs {
    _tag = `Null`;
    getParser() {
      return rl(this, null);
    }
    getExpected() {
      return `null`;
    }
  })(),
  ws = class extends xs {
    _tag = `Undefined`;
    getParser() {
      return rl(this, void 0);
    }
    toCodecJson() {
      return jc(this, [Ts]);
    }
    getExpected() {
      return `undefined`;
    }
  },
  Ts = /*#__PURE__*/ new _s(
    Cs,
    /*#__PURE__*/ new ns(
      /*#__PURE__*/ Ko(() => void 0),
      /*#__PURE__*/ Ko(() => null),
    ),
  ),
  Es = /*#__PURE__*/ new ws(),
  Ds = /*#__PURE__*/ new (class extends xs {
    _tag = `Unknown`;
    getParser() {
      return il(this, ne);
    }
    getExpected() {
      return `unknown`;
    }
  })(),
  Os = class extends xs {
    _tag = `Literal`;
    literal;
    constructor(e, t, n, r, i) {
      if ((super(t, n, r, i), typeof e == `number` && !globalThis.Number.isFinite(e)))
        throw Error(`A numeric literal must be finite, got ${Le(e)}`);
      this.literal = e;
    }
    getParser() {
      return rl(this, this.literal);
    }
    matchPart(e, t) {
      return e === globalThis.String(this.literal) ? this.literal : void 0;
    }
    toCodecJson() {
      return typeof this.literal == `bigint` ? ks(this) : this;
    }
    toCodecStringTree() {
      return typeof this.literal == `string` ? this : ks(this);
    }
    getExpected() {
      return typeof this.literal == `string`
        ? JSON.stringify(this.literal)
        : globalThis.String(this.literal);
    }
  };
function ks(e) {
  let t = globalThis.String(e.literal);
  return jc(e, [
    new _s(
      new Os(t),
      new ns(
        Ko(() => e.literal),
        Ko(() => t),
      ),
    ),
  ]);
}
const As = /*#__PURE__*/ new (class extends xs {
    _tag = `String`;
    getParser() {
      return il(this, y);
    }
    matchPart(e, t) {
      let n = this.checks;
      return n && !t.disableChecks && fl(n, e, void 0, this, t) ? void 0 : e;
    }
    getExpected() {
      return `string`;
    }
  })(),
  js = class extends xs {
    _tag = `Number`;
    getParser() {
      return il(this, b);
    }
    matchKey(e, t) {
      return this._match(sl, e, t);
    }
    matchPart(e, t) {
      return this._match(ol, e, t);
    }
    _match(e, t, n) {
      if (!e.test(t)) return;
      let r = globalThis.Number(t);
      return n.disableChecks || !this.checks ? r : fl(this.checks, r, void 0, this, n) ? void 0 : r;
    }
    toCodecJson() {
      return this.checks &&
        (Ms(this.checks, `effect/schema/isFinite`) || Ms(this.checks, `effect/schema/isInt`))
        ? this
        : jc(this, [Ec]);
    }
    toCodecStringTree() {
      return this.toCodecJson() === this ? jc(this, [ul]) : jc(this, [dl]);
    }
    getExpected() {
      return `number`;
    }
  };
function Ms(e, t) {
  return e.some(
    (e) => e.annotations?.representation?.id === t || (e._tag === `FilterGroup` && Ms(e.checks, t)),
  );
}
const Ns = /*#__PURE__*/ new js(),
  Ps = /*#__PURE__*/ new (class extends xs {
    _tag = `Boolean`;
    getParser() {
      return il(this, ee);
    }
    getExpected() {
      return `boolean`;
    }
  })(),
  Fs = class extends xs {
    _tag = `Arrays`;
    isMutable;
    elements;
    rest;
    encodingChecks;
    constructor(e, t, n, r, i, a, o, s) {
      (super(r, i, a, o),
        (this.isMutable = e),
        (this.elements = t),
        (this.rest = n),
        (this.encodingChecks = s));
      let c = !1;
      for (let e = 0; e < t.length; e++)
        if (Yc(t[e])) c = !0;
        else if (c) throw Error(`A required element cannot follow an optional element. ts(1257)`);
      if (c && n.length > 1)
        throw Error(`A required element cannot follow an optional element. ts(1257)`);
      for (let e = 1; e < n.length; e++)
        if (Yc(n[e])) throw Error(`An optional element cannot follow a rest element. ts(1266)`);
    }
    getParser(e, t = e) {
      let n = this,
        r,
        i,
        a = n.elements.length,
        o = Math.max(0, n.rest.length - 1);
      function s(e, t) {
        return t < a ? r[t] : t >= e ? i[t - e + 1] : i[0];
      }
      let c = (e) => {
          let { input: t, len: r, options: i } = e;
          if (n.rest.length === 0 && r > a)
            for (let o = a; o < r; o++) {
              let r = new So(n, t[o], i),
                a = new bo([o], r);
              if (i.errors === `all`) e.issues ? e.issues.push(a) : (e.issues = [a]);
              else return V(new G(n, [a], t, i));
            }
          return e.issues ? V(new G(n, e.issues, t, i)) : U(e.output);
        },
        l = (e, t) => {
          let r = e.length,
            i = {
              ast: n,
              getParser: s,
              input: e,
              len: r,
              tailThreshold: Math.max(a, r - o),
              output: [],
              issues: void 0,
              options: t,
            },
            u = n.rest.length === 0 ? a : Math.max(r, a + o),
            d = t.concurrency === void 0 ? 1 : sa(t.concurrency),
            f = d === 1 ? Rs(i, e, 0, u) : zs(i, e, { concurrency: d, end: u });
          if (!f) return c(i);
          if (B(f)) return no(f, () => c(i));
          let p = !0;
          return qa(() => (p ? ((p = !1), Za(f, () => c(i))) : l(e, t)));
        };
      return (e, a) => {
        if (e === H) return lo;
        try {
          return Array.isArray(e)
            ? (r ||
                ((r = n.elements.map((e) => ({ ast: e, parser: t(e) }))),
                (i = n.rest.map((e) => ({ ast: e, parser: t(e) })))),
              l(e, a))
            : V(new Co(n, e, a));
        } catch (e) {
          return Ya(e);
        }
      };
    }
    _rebuild(e, t, n) {
      let r = Hc(this.elements, e),
        i = Hc(this.rest, e);
      return r === this.elements &&
        i === this.rest &&
        t === this.checks &&
        n === this.encodingChecks
        ? this
        : new Fs(this.isMutable, r, i, this.annotations, t, void 0, this.context, n);
    }
    recur(e) {
      return this._rebuild(e, this.checks, this.encodingChecks);
    }
    flip(e) {
      return this._rebuild(e, this.encodingChecks, this.checks);
    }
    getExpected() {
      return `array`;
    }
  };
function Is(e, t, n, r) {
  if (n._tag === `Failure`) return Bs(e, e.ast, r, n);
  let i = W(n) ? t : n[I];
  if (i !== H) e.output[r] = i;
  else {
    let t = e.getParser(e.tailThreshold, r);
    if (Yc(t.ast)) return;
    let n = new bo([r], new xo(t.ast.context?.annotations));
    if (e.options.errors === `all`) e.issues ? e.issues.push(n) : (e.issues = [n]);
    else return wa(new G(e.ast, [n], e.input, e.options));
  }
}
const Ls = {
    onItem(e, t, n) {
      let r = n < e.len ? t : H;
      return e.getParser(e.tailThreshold, n).parser(r, e.options);
    },
    step: Is,
  },
  Rs = /*#__PURE__*/ ca()(Ls),
  zs = /*#__PURE__*/ ua()(Ls),
  Bs = (e, t, n, r) => {
    if (r.cause.reasons.length === 0) return r;
    let i = Vo(r.cause);
    if (i === void 0) return Ca(xa(r.cause, (r) => new G(t, [new bo([n], r)], e.input, e.options)));
    let a = new bo([n], i);
    if (e.options.errors === `all`) e.issues ? e.issues.push(a) : (e.issues = [a]);
    else return wa(new G(t, [a], e.input, e.options));
  },
  Vs = `[+-]?(?:\\d+(?:\\.\\d+)?|\\.\\d+)(?:[Ee][+-]?\\d+)?`;
function Hs(e, t, n = vs) {
  let r, i;
  function a(t) {
    switch (t._tag) {
      case `String`:
      case `TemplateLiteral`:
        return (r ??= Object.keys(e)).filter((e) => t.matchPart(e, n) !== void 0);
      case `Number`:
        return (r ??= Object.keys(e)).filter((e) => t.matchKey(e, n) !== void 0);
      case `Symbol`:
        return (i ??= Object.getOwnPropertySymbols(e)).filter(
          (r) => Object.prototype.propertyIsEnumerable.call(e, r) && t.matchKey(r, n) !== void 0,
        );
      case `Union`:
        return [...new Set(t.types.flatMap(a))];
      default:
        return [];
    }
  }
  return a(al(el(t)));
}
const Us = class {
  name;
  type;
  constructor(e, t) {
    ((this.name = e), (this.type = t));
  }
};
function Ws(e) {
  switch (e._tag) {
    case `String`:
    case `Number`:
    case `Symbol`:
    case `TemplateLiteral`:
      return !0;
    case `Union`:
      return e.types.every(Ws);
    default:
      return !1;
  }
}
function Gs(e) {
  let t = Nc(e);
  switch (t._tag) {
    case `String`:
    case `Number`:
    case `Symbol`:
    case `TemplateLiteral`:
      return !0;
    case `Union`:
      return t.types.every(Gs);
    default:
      return !1;
  }
}
function Ks(e) {
  return Ws(e) && Gs(e);
}
const qs = class {
    parameter;
    type;
    constructor(e, t) {
      if (!Ks(e)) throw Error(`Invalid index signature parameter ${e._tag}`);
      if (((this.parameter = e), (this.type = t), Yc(t) || (t.encoding !== void 0 && Yc(el(t)))))
        throw Error(
          "Cannot use `Schema.optionalKey` or `Schema.optional` with index signatures. Index signatures already allow keys to be absent; use `Schema.UndefinedOr` to allow `undefined` values.",
        );
    }
  },
  Js = class extends xs {
    _tag = `Objects`;
    propertySignatures;
    indexSignatures;
    encodingChecks;
    constructor(e, t, n, r, i, a, o) {
      (super(n, r, i, a),
        (this.propertySignatures = e),
        (this.indexSignatures = t),
        (this.encodingChecks = o));
    }
    getParser(e, t = e) {
      let n = this,
        r = n.propertySignatures.length,
        i = n.indexSignatures.length;
      if (!r && !i) return il(n, x);
      let a,
        o,
        s = () => (
          a ||
            ((a = n.propertySignatures.map((e) => ({
              parser: t(e.type),
              name: e.name,
              type: e.type,
              ownOnly: uc(e.name),
            }))),
            (o = i
              ? n.indexSignatures.map((n) => ({
                  is: n,
                  parserKey: e(al(n.parameter)),
                  parserValue: t(n.type),
                }))
              : void 0)),
          a
        ),
        c = () => {
          let e = new Set(
              n.propertySignatures.map((e) =>
                typeof e.name == `number` ? globalThis.String(e.name) : e.name,
              ),
            ),
            t = (t, i, a, o, s) => {
              if (s._tag === `Failure`) return Bs(t, n, i, s) ?? Ta;
              let c = W(s) ? o : s[I];
              if (a !== H && c !== H) {
                if (r && (e.has(i) || e.has(typeof a == `number` ? globalThis.String(a) : a)))
                  return Ta;
                Oe(t.out, a, c);
              }
              return Ta;
            },
            c = (e, r, i, a) => {
              if (!a) {
                let t = i.parserKey(r, e.options);
                if (!B(t)) return Za(Qa(t), (t) => c(e, r, i, t));
                a = t;
              }
              if (a._tag === `Failure`) return Bs(e, n, r, a) ?? Ta;
              let o = W(a) ? r : a[I],
                s = e.input[r],
                l = i.parserValue(s, e.options);
              return B(l) ? t(e, r, o, s, l) : Za(Qa(l), (n) => t(e, r, o, s, n));
            },
            l = (e, n, r) => {
              let i = e.input[n],
                a = r.parserValue(i, e.options);
              return B(a) ? t(e, n, n, i, a) : Za(Qa(a), (r) => t(e, n, n, i, r));
            },
            u = i
              ? ua()({
                  onItem: (e, [t, n]) => (n.is.parameter === As ? l(e, t, n) : c(e, t, n)),
                  step: (e, t, n) => (n._tag === `Failure` ? n : void 0),
                })
              : void 0;
          return ro(function* (t, d) {
            if (t === H) return H;
            if (typeof t != `object` || !t || Array.isArray(t)) return yield* V(new Co(n, t, d));
            s();
            let f = t,
              p = {},
              m = { ast: n, input: f, out: p, issues: void 0, options: d },
              h = d.errors === `all`,
              g = d.onExcessProperty === `error`,
              _ = d.concurrency === void 0 ? 1 : sa(d.concurrency),
              v = i && g ? n.indexSignatures.map((e) => Hs(f, e.parameter, d)) : void 0;
            if (g) {
              let r = v ? new Set(e) : e;
              if (v) for (let e of v) for (let t of e) r.add(t);
              let i = Reflect.ownKeys(f);
              for (let e = 0; e < i.length; e++) {
                let a = i[e];
                if (!r.has(a) && Object.prototype.propertyIsEnumerable.call(f, a)) {
                  let e = new So(n, f[a], d),
                    r = new bo([a], e);
                  if (h) {
                    m.issues ? m.issues.push(r) : (m.issues = [r]);
                    continue;
                  }
                  return yield* V(new G(n, [r], t, d));
                }
              }
            }
            if (r) {
              let e = _ === 1 ? Zs(m, a) : Qs(m, a, { concurrency: _ });
              e && (yield* e);
            }
            if (i && _ === 1)
              for (let e = 0; e < i; e++) {
                let t = o[e],
                  n = t.is.parameter === As ? l : c,
                  r = v?.[e] ?? (t.is.parameter === As ? Object.keys(f) : Hs(f, t.is.parameter, d));
                for (let e = 0; e < r.length; e++) {
                  let i = n(m, r[e], t);
                  if (!B(i)) yield* i;
                  else if (i._tag === `Failure`) return yield* i;
                }
              }
            else if (u) {
              let e = cn();
              for (let t = 0; t < i; t++) {
                let n = o[t],
                  r = v?.[t] ?? (n.is.parameter === As ? Object.keys(f) : Hs(f, n.is.parameter, d));
                for (let t = 0; t < r.length; t++) e.push([r[t], n]);
              }
              let t = u(m, e, { concurrency: _ });
              t && (yield* t);
            }
            return m.issues ? yield* V(new G(n, m.issues, t, d)) : p;
          });
        };
      if (i) return c();
      let l,
        u = (e, t, n) => {
          let r = a[t];
          return Za(Qa(n), (n) => {
            let i = { ...e, out: { ...e.out } },
              o = Ys(i, r, n);
            if (o) return o;
            let s = () => U(i.out),
              c = Zs(i, a.slice(t + 1));
            return c ? no(c, s) : s();
          });
        };
      return (e, t) => {
        if (e === H) return lo;
        if (
          t.errors === `all` ||
          t.onExcessProperty !== void 0 ||
          (t.concurrency !== void 0 && sa(t.concurrency) !== 1)
        )
          return (l ??= c())(e, t);
        if (typeof e != `object` || !e || Array.isArray(e)) return V(new Co(n, e, t));
        let r = s(),
          i = e,
          a = {},
          o = { ast: n, input: i, out: a, issues: void 0, options: t };
        try {
          for (let e = 0; e < r.length; e++) {
            let n = r[e],
              s = n.name,
              c = n.ownOnly ? Object.hasOwn(i, s) : s in i,
              l = c ? i[s] : H,
              d = n.parser(l, t);
            if (!B(d)) return u(o, e, d);
            if (W(d)) {
              c && Oe(a, s, l);
              continue;
            }
            let f = Ys(o, n, d);
            if (f) return f;
          }
        } catch (e) {
          return Ya(e);
        }
        return U(a);
      };
    }
    _rebuild(e, t, n, r) {
      let i = Hc(this.propertySignatures, (t) => {
          let n = e(t.type);
          return n === t.type ? t : new Us(t.name, n);
        }),
        a = Hc(this.indexSignatures, (n) => {
          let r = t(n.parameter),
            i = e(n.type);
          return r === n.parameter && i === n.type ? n : new qs(r, i);
        });
      return i === this.propertySignatures &&
        a === this.indexSignatures &&
        n === this.checks &&
        r === this.encodingChecks
        ? this
        : new Js(i, a, this.annotations, n, void 0, this.context, r);
    }
    flip(e) {
      return this._rebuild(e, e, this.encodingChecks, this.checks);
    }
    recur(e, t = e) {
      return this._rebuild(e, t, this.checks, this.encodingChecks);
    }
    getExpected() {
      return this.propertySignatures.length === 0 && this.indexSignatures.length === 0
        ? `object | array`
        : `object`;
    }
  };
function Ys(e, t, n) {
  if (n._tag === `Failure`) return Bs(e, e.ast, t.name, n);
  if (W(n)) return;
  let r = n[I];
  if (r !== H) Oe(e.out, t.name, r);
  else if ((delete e.out[t.name], !Yc(t.type))) {
    let n = new bo([t.name], new xo(t.type.context?.annotations));
    if (e.options.errors === `all`) {
      e.issues ? e.issues.push(n) : (e.issues = [n]);
      return;
    }
    return wa(new G(e.ast, [n], e.input, e.options));
  }
}
const Xs = {
    onItem(e, t) {
      if (!(t.ownOnly ? Object.hasOwn(e.input, t.name) : t.name in e.input))
        return t.parser(H, e.options);
      let n = e.input[t.name];
      return (Oe(e.out, t.name, n), t.parser(n, e.options));
    },
    step: Ys,
  },
  Zs = /*#__PURE__*/ ca()(Xs),
  Qs = /*#__PURE__*/ ua()(Xs);
function $s(e, t) {
  return e ? (t ? [...e, ...t] : e) : t;
}
function ec(e, t, n) {
  return new Js(
    Reflect.ownKeys(e).map((t) => new Us(t, e[t].ast)),
    [],
    n,
    t,
  );
}
function tc(e) {
  return e.ast;
}
function nc(e, t, n) {
  return new pc(e.map(tc), t, void 0, n);
}
const rc = /*#__PURE__*/ u((e) => {
  for (;;) {
    if (gs(e)) return Ds;
    let t = e.encoding;
    if (!t) return e.recur?.(rc, i) ?? e;
    if (t.some((e) => e.transformation._tag === `Middleware` && e.transformation.decode !== i))
      return Ds;
    e = t[t.length - 1].to;
  }
});
function ic(e) {
  switch (e._tag) {
    case `Null`:
      return [`null`];
    case `Undefined`:
      return [`undefined`];
    case `String`:
    case `TemplateLiteral`:
      return [`string`];
    case `Number`:
      return [`number`];
    case `Boolean`:
      return [`boolean`];
    case `Symbol`:
    case `UniqueSymbol`:
      return [`symbol`];
    case `BigInt`:
      return [`bigint`];
    case `Arrays`:
      return [`array`];
    case `ObjectKeyword`:
      return [`object`, `array`, `function`];
    case `Objects`:
      return e.propertySignatures.length || e.indexSignatures.length
        ? [`object`]
        : [`string`, `number`, `boolean`, `symbol`, `bigint`, `object`, `array`, `function`];
    case `Enum`:
      return Array.from(new Set(e.enums.map(([, e]) => typeof e)));
    case `Literal`:
      return [typeof e.literal];
    case `Union`:
      return Array.from(new Set(e.types.flatMap(ic)));
    default:
      return [
        `null`,
        `undefined`,
        `string`,
        `number`,
        `boolean`,
        `symbol`,
        `bigint`,
        `object`,
        `array`,
        `function`,
      ];
  }
}
function ac(e) {
  switch (e._tag) {
    default:
      return [];
    case `Declaration`: {
      let t = e.annotations?.[oo];
      return Array.isArray(t) ? t : [];
    }
    case `Objects`:
      return e.propertySignatures.flatMap((e) => {
        let t = e.type;
        if (!Yc(t)) {
          if (fs(t)) return [{ key: e.name, literal: t.literal }];
          if (ps(t)) return [{ key: e.name, literal: t.symbol }];
        }
        return [];
      });
    case `Arrays`:
      return e.elements.flatMap((e, t) => {
        if (!Yc(e)) {
          if (fs(e)) return [{ key: t, literal: e.literal }];
          if (ps(e)) return [{ key: t, literal: e.symbol }];
        }
        return [];
      });
    case `Union`: {
      if (e.types.length === 0) return [];
      let t = e.types.map((e) => ac(rc(e)));
      return t[0].filter((e) =>
        t.every((t) => t.some((t) => t.key === e.key && t.literal === e.literal)),
      );
    }
    case `Suspend`:
      return ac(e.thunk());
  }
}
const oc = /*#__PURE__*/ new WeakMap(),
  sc = /*#__PURE__*/ Object.freeze([]),
  cc = (e) => (e === null ? `null` : Array.isArray(e) ? `array` : typeof e),
  lc = /*#__PURE__*/ new Set(Reflect.ownKeys(Object.prototype)).add(`__proto__`),
  uc = (e) => lc.has(typeof e == `number` ? globalThis.String(e) : e),
  dc = (e, t) => Object.hasOwn(e, t) || (t in e && !uc(t));
function fc(e) {
  let t = oc.get(e);
  if (t) return t;
  let n,
    r = 0,
    i,
    a,
    o = !0,
    s = [];
  for (let t = 0; t < e.length; t++) {
    let c = e[t],
      l = rc(c);
    if (ds(l)) continue;
    if (fs(l) || ps(l)) {
      a ??= /* @__PURE__ */ new Map();
      let e = fs(l) ? l.literal : l.symbol;
      s[t] = e;
      let n = a.get(e);
      (n || a.set(e, (n = [])), n.push(t));
    } else o = !1;
    let u = ac(l);
    if (u.length) {
      ((n ??= /* @__PURE__ */ new Map()), r++);
      for (let { key: e, literal: r } of u) {
        let i = n.get(e);
        (i || n.set(e, (i = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Set()])), i[1].add(t));
        let a = i[0].get(r);
        (a || i[0].set(r, (a = /* @__PURE__ */ new Set())), a.add(t));
      }
    } else {
      i ??= {};
      let e = ic(l);
      for (let n of e) (i[n] ??= []).push(t);
    }
  }
  let c = {},
    l = (e) => (c[e] ??= Object.freeze(i?.[e] ?? sc));
  if (o && a) (a.forEach(Object.freeze), (t = (e) => a.get(e) ?? sc));
  else if (n?.size === 1 && !i) {
    let [r, [i]] = n.entries().next().value,
      a = /* @__PURE__ */ new Map();
    for (let [e, t] of i) a.set(e, Object.freeze(Array.from(t)));
    let o = Object.freeze(e.map((e, t) => t));
    t = (e, t) => {
      if (S(e)) {
        let n = dc(e, r) ? e[r] : void 0;
        if (n !== void 0) return a.get(n) ?? sc;
        if (t) return o;
      }
      return sc;
    };
  } else if (n) {
    let e;
    for (let t of n) (!e || t[1][0].size > e[1][0].size) && t[1][1].size === r && (e = t);
    t = (t, r) => {
      let a = cc(t);
      if (!S(t)) return l(a);
      let o = new Set(i?.[a]),
        s;
      if (e) {
        let [n, [i]] = e,
          c = dc(t, n),
          u = c ? t[n] : void 0;
        if (c && (!r || u !== void 0)) {
          let e = i.get(u);
          if (!e) return l(a);
          for (let t of e) o.add(t);
          s = n;
        }
      }
      if (s === void 0)
        for (let [e, [i, a]] of n) {
          let n = dc(t, e),
            s = n ? t[e] : void 0;
          if (n && (!r || s !== void 0)) {
            let e = i.get(s);
            if (e) for (let t of e) o.add(t);
          } else if (r) for (let e of a) o.add(e);
        }
      for (let [e, [i, a]] of n) {
        if (e === s) continue;
        let n = dc(t, e),
          c = n ? t[e] : void 0;
        if (n && (!r || c !== void 0)) {
          let e = i.get(c);
          for (let t of o) a.has(t) && !e?.has(t) && o.delete(t);
        }
      }
      return Array.from(o).sort((e, t) => e - t);
    };
  } else
    t = (e) => {
      let t = l(cc(e));
      return a ? t.filter((t) => s[t] === void 0 || s[t] === e) : t;
    };
  return (oc.set(e, t), t);
}
const pc = class extends xs {
  _tag = `Union`;
  types;
  options;
  encodingChecks;
  constructor(e, t, n, r, i, a, o) {
    (super(n, r, i, a), (this.types = e), (this.options = t), (this.encodingChecks = o));
  }
  getParser(e, t) {
    let n = this,
      r = t !== void 0,
      i = [],
      a = (t) => (i[t] ??= e(n.types[t])),
      o;
    return (e, t) => {
      if (e === H) return lo;
      let i = (o ??= fc(n.types))(e, r);
      if (i.length === 0) return V(new To(n, [], e, t));
      if (i.length === 1) {
        let r = a(i[0])(e, t);
        return r._tag === `Success` ? r : B(r) ? mc(n, r.cause, e, t) : hc(n, r, e, t);
      }
      return gc(n, a, i, e, t);
    };
  }
  _rebuild(e, t, n) {
    let r = Hc(this.types, e);
    return r === this.types && t === this.checks && n === this.encodingChecks
      ? this
      : new pc(r, this.options, this.annotations, t, void 0, this.context, n);
  }
  recur(e) {
    return this._rebuild(e, this.checks, this.encodingChecks);
  }
  flip(e) {
    return this._rebuild(e, this.encodingChecks, this.checks);
  }
  matchPart(e, t) {
    for (let n of this.types) {
      let r = n.matchPart(e, t);
      if (r !== void 0) return r;
    }
  }
  getExpected(e) {
    let t = this.annotations?.expected;
    if (typeof t == `string`) return t;
    if (this.types.length === 0) return `never`;
    let n = this.types.map((t) => {
      let n = el(t);
      switch (n._tag) {
        case `Arrays`: {
          let t = n.elements.filter(fs);
          if (t.length > 0)
            return `${bc(n.isMutable)}[ ${t.map((t) => e(t) + xc(t.context?.isOptional)).join(`, `)}, ... ]`;
          break;
        }
        case `Objects`: {
          let t = n.propertySignatures.filter((e) => fs(e.type));
          if (t.length > 0)
            return `{ ${t.map((t) => `${bc(t.type.context?.isMutable)}${ze(t.name)}${xc(t.type.context?.isOptional)}: ${e(t.type)}`).join(`, `)}, ... }`;
          break;
        }
      }
      return e(n);
    });
    return Array.from(new Set(n)).join(` | `);
  }
};
function mc(e, t, n, r) {
  let i = Vo(t);
  return i ? wa(new To(e, [i], n, r)) : Ca(t);
}
function hc(e, t, n, r) {
  return $a(t, (t) => mc(e, t, n, r));
}
function gc(e, t, n, r, i) {
  let a = {
      ast: e,
      parser: t,
      input: r,
      out: void 0,
      successes: e.options?.mode === `oneOf` ? [] : void 0,
      issues: void 0,
      options: i,
    },
    o = vc(a, n);
  if (!o) return a.out ? a.out : V(new To(e, a.issues ?? [], r, i));
  if (B(o)) return _c(o, a);
  let s = !0;
  return qa(() => (s ? ((s = !1), _c(o, a)) : gc(e, t, n, r, i)));
}
function _c(e, t) {
  return no(e, (e) =>
    t.out ? (W(t.out) ? Ka(t.input) : t.out) : V(new To(t.ast, t.issues ?? [], t.input, t.options)),
  );
}
const vc = /*#__PURE__*/ ca()({
    onItem(e, t) {
      return e.parser(t)(e.input, e.options);
    },
    step(e, t, n) {
      if (n._tag === `Failure`) {
        let t = Vo(n.cause);
        if (t === void 0) return n;
        e.issues ? e.issues.push(t) : (e.issues = [t]);
      } else {
        if (e.out && e.successes)
          return (
            e.successes.push(e.ast.types[t]), wa(new Eo(e.ast, e.successes, e.input, e.options))
          );
        if (((e.out = n), e.successes)) e.successes.push(e.ast.types[t]);
        else return Ta;
      }
    },
  }),
  yc = /*#__PURE__*/ new pc([
    /*#__PURE__*/ new Os(`Infinity`),
    /*#__PURE__*/ new Os(`-Infinity`),
    /*#__PURE__*/ new Os(`NaN`),
  ]);
function bc(e) {
  return e ? `` : `readonly `;
}
function xc(e) {
  return e ? `?` : ``;
}
const Sc = class extends n {
    _tag = `Filter`;
    run;
    annotations;
    aborted;
    constructor(e, t = void 0, n = !1) {
      (super(), (this.run = e), (this.annotations = t), (this.aborted = n));
    }
    annotate(e) {
      return new Sc(this.run, { ...this.annotations, ...e }, this.aborted);
    }
    abort() {
      return new Sc(this.run, this.annotations, !0);
    }
    and(e, t) {
      return new Cc([this, e], t);
    }
  },
  Cc = class extends n {
    _tag = `FilterGroup`;
    checks;
    annotations;
    constructor(e, t = void 0) {
      (super(), (this.checks = e), (this.annotations = t));
    }
    annotate(e) {
      return new Cc(this.checks, { ...this.annotations, ...e });
    }
    and(e, t) {
      return new Cc([this, e], t);
    }
  };
function wc(e, t, n = !1) {
  return new Sc((t, n, r) => ko(n, e(t, n, r), t, r), t, n);
}
function Tc(e) {
  return wc((e) => globalThis.Number.isFinite(e), {
    expected: `a finite number`,
    representation: { id: `effect/schema/isFinite`, payload: null },
    toJsonSchema: () => ({ type: `number` }),
    toCode: () => ({ runtime: `Schema.isFinite()` }),
    arbitraryConstraint: { number: `finite` },
    ...e,
  });
}
const Ec = /*#__PURE__*/ new _s(
  /*#__PURE__*/ new pc([/* @__PURE__ */ Ic(Ns, [/*#__PURE__*/ Tc()]), yc]),
  /*#__PURE__*/ new ns(
    /*#__PURE__*/ Yo(),
    /*#__PURE__*/ Ko((e) => (globalThis.Number.isFinite(e) ? e : globalThis.String(e))),
  ),
);
function Dc(e, t) {
  let n = new globalThis.RegExp(e),
    r = { source: n.source, flags: n.flags };
  return wc((e) => ((n.lastIndex = 0), n.test(e)), {
    expected: `a string matching the RegExp ${r.source}`,
    representation: { id: `effect/schema/isPattern`, payload: r },
    toJsonSchema: () => [{}, !0],
    arbitraryConstraint: { patterns: [r] },
    ...t,
  });
}
const Oc = /*#__PURE__*/ new WeakMap();
function kc(e, t) {
  let n = Object.assign(Object.create(Object.getPrototypeOf(e)), e, t);
  return (
    Reflect.ownKeys(t).every((e) => e === `context` || e === `encoding`) && Oc.set(n, Ac(e)), n
  );
}
function Ac(e) {
  let t = Oc.get(e);
  if (t !== void 0) return t;
  if (e.encoding === void 0) return e;
  let n = Object.assign(Object.create(Object.getPrototypeOf(e)), e, { encoding: void 0 });
  return (Oc.set(e, n), n);
}
function jc(e, t) {
  return e.encoding === t ? e : kc(e, { encoding: t });
}
function Mc(e, t) {
  if (e.context === t) return e;
  let n = Ac(e);
  return n.context === t && n.encoding === e.encoding ? n : kc(e, { context: t });
}
function Nc(e) {
  return e.encoding ? Nc(e.encoding[e.encoding.length - 1].to) : e;
}
function Pc(e, t) {
  if (e.checks) {
    let n = e.checks[e.checks.length - 1];
    return Fc(e, an(e.checks.slice(0, -1), n.annotate(t)));
  }
  return kc(e, { annotations: { ...e.annotations, ...t } });
}
function Fc(e, t) {
  if (e._tag === `Suspend` && t) throw Error(`Cannot add checks to Suspend`);
  return e.checks === t ? e : kc(e, { checks: t });
}
function Ic(e, t) {
  return Fc(e, $s(e.checks, t));
}
function Lc(e, t) {
  let n = t(e.to);
  return n === e.to ? e : new _s(n, e.transformation);
}
function Rc(e, t) {
  let n = e,
    r = n[n.length - 1],
    i = Lc(r, t);
  return i === r ? e : an(e.slice(0, e.length - 1), i);
}
function zc(e) {
  return (t) => (t.encoding ? jc(t, Rc(t.encoding, e)) : t);
}
function Bc(e, t) {
  function n(r) {
    if (r.encoding) {
      let e = r.encoding[r.encoding.length - 1];
      return t?.stopAt?.(e) ? r : jc(r, Rc(r.encoding, n));
    }
    return e(r);
  }
  return u(n);
}
function Vc(e, t, n) {
  let r = new _s(e, t);
  return jc(n, n.encoding ? [...n.encoding, r] : [r]);
}
function Hc(e, t) {
  let n;
  for (let r = 0; r < e.length; r++) {
    let i = e[r],
      a = t(i);
    if (n) n[r] = a;
    else if (a !== i) {
      n = Array(e.length);
      for (let t = 0; t < r; t++) n[t] = e[t];
      n[r] = a;
    }
  }
  return n ?? e;
}
function Uc(e, t) {
  return Mc(
    e,
    e.context
      ? new ys(e.context.isOptional, e.context.isMutable, e.context.constructorDefault, {
          ...e.context.annotations,
          ...t,
        })
      : new ys(!1, !1, void 0, t),
  );
}
const Wc = /*#__PURE__*/ u((e) => {
    let t = e.context
      ? e.context.isOptional === !1
        ? new ys(!0, e.context.isMutable, e.context.constructorDefault, e.context.annotations)
        : e.context
      : new ys(!0, !1);
    return Gc(Mc(e, t));
  }),
  Gc = /*#__PURE__*/ zc(Wc),
  Kc = /*#__PURE__*/ l((e) => Wc(new pc([e, Es])));
function qc(e, t) {
  return Mc(
    e,
    e.context
      ? new ys(e.context.isOptional, e.context.isMutable, t, e.context.annotations)
      : new ys(!1, !1, t),
  );
}
function Jc(e, t, n) {
  return Vc(e, n, t);
}
function Yc(e) {
  return e.context?.isOptional ?? !1;
}
function Xc(e) {
  return e.annotations?.[`~structural`] === !0 || (e._tag === `FilterGroup` && e.checks.every(Xc));
}
function Zc(e) {
  function t(e) {
    return Xc(e) ? [e] : e._tag === `FilterGroup` ? e.checks.flatMap(t) : [];
  }
  let n = e.flatMap(t);
  return on(n) ? n : void 0;
}
function Qc(e) {
  let t = !0;
  function n(e) {
    return ((t = t && !e.encoding && !gs(e)), t && `recur` in e && e.recur(n), e);
  }
  return (`recur` in e && e.recur(n), t);
}
const $c = /*#__PURE__*/ u((e) => {
    let t = Ac(e);
    if (t !== e) {
      let n = $c(t);
      return n === t && e.encoding === void 0 ? e : Mc(n, e.context);
    }
    let n = `recur` in e ? e.recur($c) : e;
    return `encodingChecks` in n && n.encodingChecks
      ? kc(n, {
          encodingChecks: void 0,
          checks: $s(
            Qc(e)
              ? n.encodingChecks
              : ms(n) || hs(n) || (us(n) && n.typeParameters.length > 0)
                ? Zc(n.encodingChecks)
                : void 0,
            n.checks,
          ),
        })
      : n;
  }),
  el = /*#__PURE__*/ u((e) => $c(nl(e)));
function tl(e, t) {
  let n = t,
    r = n.length,
    i = n[r - 1],
    a = [new _s(nl(jc(e, void 0)), n[0].transformation.flip())];
  for (let e = 1; e < r; e++) a.unshift(new _s(nl(n[e - 1].to), n[e].transformation.flip()));
  let o = nl(i.to);
  return o.encoding ? jc(o, [...o.encoding, ...a]) : jc(o, a);
}
const nl = /*#__PURE__*/ l((e) => {
  if (e.encoding) return tl(e, e.encoding);
  let t = Ac(e);
  if (t !== e) {
    let n = nl(t);
    return n === t ? e : Mc(n, e.context);
  }
  return `flip` in e ? e.flip(nl) : `recur` in e ? e.recur(nl) : e;
});
function rl(e, t) {
  let n = t === 0 ? uo : U(t);
  return (r, i) => (r === H ? lo : r === t ? n : V(new Co(e, r, i)));
}
function il(e, t) {
  return (n, r) => (n === H ? lo : t(n) ? uo : V(new Co(e, n, r)));
}
const al = /*#__PURE__*/ Bc((e) => {
    switch (e._tag) {
      default:
        return e;
      case `Number`:
        return e.toCodecStringTree();
      case `Union`:
        return e.recur(al);
    }
  }),
  ol = /*#__PURE__*/ new globalThis.RegExp(`^${Vs}$`),
  sl = /*#__PURE__*/ new globalThis.RegExp(`^(?:${Vs}|Infinity|-Infinity|NaN)$`);
function cl(e) {
  return Dc(ol, {
    expected: `a string representing a finite number`,
    representation: { id: `effect/schema/isStringFinite`, payload: null },
    toJsonSchema: () => ({ pattern: ol.source }),
    ...e,
  });
}
const ll = /*#__PURE__*/ Ic(As, [/*#__PURE__*/ cl()]),
  ul = /*#__PURE__*/ new _s(ll, ss),
  dl = /*#__PURE__*/ new _s(/*#__PURE__*/ new pc([ll, yc]), ss);
function fl(e, t, n, r, i) {
  for (let a = 0; a < e.length; a++) {
    let o = e[a];
    if (o._tag === `FilterGroup`) {
      if (
        ((n = fl(o.checks, t, n, r, i)),
        n && (i.errors !== `all` || n[n.length - 1].filter.aborted))
      )
        return n;
    } else {
      let e = o.run(t, r, i);
      if (e) {
        let r = new vo(o, e, t, i);
        if ((n ? n.push(r) : (n = [r]), i.errors !== `all` || o.aborted)) return n;
      }
    }
  }
  return n;
}
function pl(e) {
  if (!us(e)) return;
  let t = e.annotations?.[so];
  return te(t) ? t(e.typeParameters) : void 0;
}
const ml = (e, t, n) => (W(e) ? n(t) : no(e, n));
function hl(e) {
  let t = gl(e);
  return (e, n, r) => {
    try {
      return t(e, n, r);
    } catch (e) {
      return Ya(e);
    }
  };
}
function gl(e) {
  if (e._tag === `Middleware`)
    return (t, n, r) => {
      let i = W(t) ? e.decode(U(fo(n)), r) : e.decode(to(t, fo), r);
      return _l(i);
    };
  let t = e.decode;
  switch (t._tag) {
    case `Passthrough`:
      return (e, t) => (W(e) ? U(t) : e);
    case `Transform`: {
      let e = (e) => (e === H ? lo : U(t.transform(e)));
      return (t, n) => ml(t, n, e);
    }
    case `TransformOptional`: {
      let e = (e) => po(t.transform(fo(e)));
      return (t, n) => ml(t, n, e);
    }
    case `TransformEffect`:
      return (e, n, r) => ml(e, n, (e) => (e === H ? lo : t.transform(e, r)));
    case `TransformOptionalEffect`:
      return (e, n, r) => ml(e, n, (e) => _l(t.transform(fo(e), r)));
  }
}
const _l = (e) => no(e, po),
  vl = (e, t, n, r) => $a(r, (r) => Ja(() => xa(r, (r) => new yo(e, r, t, n))));
function yl(e, t) {
  let n = hl(e.link.transformation),
    r;
  return (i, a) => {
    if (i === H) return lo;
    if (e.isConstructed(i)) return uo;
    let o = (r ??= t(e.link.to))(i, a);
    return n(o, i, a);
  };
}
function bl(e, t) {
  let n = e.context.constructorDefault;
  return (r, i) => {
    if (r !== H && r !== void 0) return t(r, i);
    let a = n;
    if (B(a) && a._tag === `Success`) {
      let e = t(a[I], i);
      return W(e) ? a : e;
    }
    return no(vl(e, r, i, a), (e) => {
      let n = t(e, i);
      return W(n) ? U(e) : n;
    });
  };
}
function xl(e, t) {
  let n = t(e);
  return e.context?.constructorDefault === void 0 ? n : bl(e, n);
}
function Sl(e, t, n, r, i) {
  if (e._tag === `Declaration`) for (let n of e.typeParameters) t(n);
  let a = n ? pl(e) : void 0,
    o = a ? yl(a, t) : (r ?? e.getParser(t, n)),
    s = e.checks,
    c = e.encoding,
    l = c?.map((e) => hl(e.transformation)),
    u = e.encodingChecks;
  if (!c && !s && !u) return o;
  let d,
    f = (t, n) => {
      let r = o(t, n);
      try {
        if (u && !n.disableChecks) {
          if (B(r)) {
            if (r._tag === `Success`) {
              let i = W(r) ? t : r[I];
              if (t !== H && i !== H) {
                let i = fl(u, t, void 0, e, n);
                i && (r = V(new G(e, i, t, n)));
              }
            }
          } else
            r = Za(r, (r) => {
              if (t !== H && r !== H) {
                let r = fl(u, t, void 0, e, n);
                if (r) return V(new G(e, r, t, n));
              }
              return Ka(r);
            });
        }
        if (s && !n.disableChecks) {
          if (B(r)) {
            if (r._tag === `Success`) {
              let i = W(r) ? t : r[I];
              if (i === H) return r;
              let a = fl(s, i, void 0, e, n);
              a && (r = V(new G(e, a, i, n)));
            }
          } else
            r = Za(r, (t) => {
              if (t !== H) {
                let r = fl(s, t, void 0, e, n);
                if (r) return V(new G(e, r, t, n));
              }
              return Ka(t);
            });
        }
        return r;
      } catch (e) {
        return Ya(e);
      }
    },
    p = i === void 0 ? f : i(f);
  return c
    ? (n, r) => {
        let i = (d ??= c.map((e) => t(e.to))),
          a = n,
          o = i[i.length - 1](n, r);
        for (let e = c.length - 1; e >= 0; e--)
          if (((o = l[e](o, a, r)), e !== 0)) {
            let t = i[e - 1];
            o._tag === `Success`
              ? ((a = o[I]), (o = t(a, r)))
              : (o = no(o, (e) => {
                  let n = t(e, r);
                  return W(n) ? U(e) : n;
                }));
          }
        if (o._tag === `Success`) {
          let e = o[I],
            t = p(e, r);
          return W(t) ? o : t;
        }
        return (
          (o = vl(e, n, r, o)),
          no(o, (e) => {
            let t = p(e, r);
            return W(t) ? U(e) : t;
          })
        );
      }
    : p;
}
const Cl = /*#__PURE__*/ Symbol(),
  wl = /*#__PURE__*/ new WeakMap(),
  Tl = (e) => kl(e).parser,
  El = (e) => kl(e).makeEffect,
  Dl = (e) => xl(e, El);
var Ol = class {
  ast;
  constructor(e) {
    this.ast = e;
  }
  get decodeEffect() {
    return (this.cachedDecodeEffect ??= Sl(this.ast, Tl));
  }
  get parser() {
    return this.decodeEffect;
  }
  get makeEffect() {
    return (this.cachedMakeEffect ??= Sl(this.ast, El, Dl));
  }
};
function kl(e) {
  let t = wl.get(e);
  if (t !== void 0) return t;
  let n = new Ol(e);
  return (wl.set(e, n), n);
}
function Al(e) {
  let t = e.ast,
    n;
  return (e, r) =>
    (n ??= Rl(Kl, $c(t)))(
      e,
      r?.disableChecks
        ? r?.parseOptions
          ? { ...r.parseOptions, disableChecks: !0 }
          : { disableChecks: !0 }
        : r?.parseOptions,
    );
}
function jl(e) {
  let t = Al(e);
  return (e, n) => {
    let r = eo(t(e, n));
    return Ea(r)
      ? nn(r.value)
      : (Ho(r.cause, `Option adapter can only return none for schema issues`), tn());
  };
}
function Ml(e) {
  return Hl($c(e.ast));
}
function Nl(e, t) {
  let n = Il(e.ast);
  return t === void 0 ? n : (e, r) => n(e, Pl(t, r));
}
const Pl = (e, t) => (t ? { ...e, ...t } : e),
  Fl = (e) => (e === H ? V(new wo()) : Ka(e));
function Il(e) {
  return Rl(Gl, e);
}
function Ll(e, t) {
  return W(e) ? Ka(t) : B(e) ? (e[`~effect/Effect/args`] === H ? Fl(H) : e) : no(e, Fl);
}
function Rl(e, t) {
  let n;
  return (r, i) => {
    let a = (n ??= e(t))(r, i ?? vs);
    return W(a) ? Ka(r) : B(a) ? (a[`~effect/Effect/args`] === H ? Fl(H) : a) : no(a, Fl);
  };
}
function zl(e, t) {
  let n = eo(e);
  if (Ea(n)) return n.value;
  let r = Ho(n.cause, t);
  throw Error(`Schema validation failed`, { cause: r });
}
const Bl = `Constructor adapter can only throw schema issues`;
function Vl(e) {
  throw Error(Bl, { cause: ba(e) });
}
function Hl(e) {
  let t;
  return (n, r) => Ul((t ??= kl(e)), n, r);
}
function Ul(e, t, n) {
  let r = n?.disableChecks
      ? n.parseOptions
        ? { ...n.parseOptions, disableChecks: !0 }
        : { disableChecks: !0 }
      : (n?.parseOptions ?? vs),
    i = e.make;
  if (i !== void 0 && t !== H) {
    let e;
    try {
      e = i(t, r);
    } catch (e) {
      Vl(e);
    }
    if (e !== Cl && e !== H) return e;
  }
  return zl(Ll(e.makeEffect(t, r), t), Bl);
}
function Wl(e, t, n, r) {
  let i = kl(e),
    a = pl(e);
  if (a === void 0 || i.make !== void 0 || i.compiledMakeEffect !== void 0) return Ul(i, t, n);
  if (a.isConstructed(t)) return t;
  let o = Ul((i.resolve ?? kl)(a.link.to), t, n);
  try {
    return r(o);
  } catch (e) {
    Vl(e);
  }
}
const Gl = (e) => kl(e).parser,
  Kl = (e) => kl(e).makeEffect,
  ql = `~effect/Schema/Schema`,
  Jl = /*#__PURE__*/ Symbol(),
  Yl = {
    [ql]: ql,
    get make() {
      let e = Ml(this);
      return (Object.defineProperty(this, "make", { value: e, enumerable: !0 }), e);
    },
    get makeEffect() {
      let e = Al(this);
      return (Object.defineProperty(this, "makeEffect", { value: e, enumerable: !0 }), e);
    },
    get makeOption() {
      let e = jl(this);
      return (Object.defineProperty(this, "makeOption", { value: e, enumerable: !0 }), e);
    },
    pipe() {
      return e(this, arguments);
    },
    annotate(e) {
      return this.rebuild(Pc(this.ast, e));
    },
    annotateKey(e) {
      return this.rebuild(Uc(this.ast, e));
    },
    check(...e) {
      return this.rebuild(Ic(this.ast, e));
    },
    rebuild(e) {
      return Xl(e, this[Jl]);
    },
  };
function Xl(e, t) {
  function n() {}
  let r = Object.setPrototypeOf(n, Yl);
  return (
    t && (Object.hasOwn(t, `name`) || Object.hasOwn(t, `length`) || Object.hasOwn(t, `__proto__`))
      ? Object.defineProperties(r, Object.getOwnPropertyDescriptors({ ...t }))
      : Object.assign(r, t),
    (r[Jl] = t),
    (r.ast = e),
    r
  );
}
const Zl = (e) => e,
  Ql = `~effect/Schema/SchemaError`;
function $l(e) {
  return (
    C(e, `~effect/Schema/SchemaError`) &&
    e[`~effect/Schema/SchemaError`] === `~effect/Schema/SchemaError`
  );
}
({ ...Ke }, { ...Ke }, { ...Ke }, { ...Ke }, { ...Ke }, { ...Ke }, { ...Ke }, { ...Ke });
const eu = ql;
var tu = class extends /*#__PURE__*/ Yr(`SchemaError`) {
  [Ql] = Ql;
  constructor(e) {
    let t = Je();
    Ye(0);
    try {
      super({ issue: e });
    } finally {
      Ye(t);
    }
  }
  get message() {
    return Ro(this.issue);
  }
  toJSON() {
    return { _tag: this._tag, message: this.message };
  }
  [We]() {
    return this.toJSON();
  }
  toString() {
    return `SchemaError(${this.message})`;
  }
};
function nu(e) {
  return $l(e);
}
function ru(e) {
  return B(e) ? iu(e) : $a(e, (e) => Ja(() => xa(e, (e) => new tu(e))));
}
function iu(e) {
  return Ea(e) ? e : Ca(xa(e.cause, (e) => new tu(e)));
}
function au(e, t) {
  let n;
  for (let r of e.reasons) {
    if (!ya(r) || !nu(r.error)) throw new globalThis.Error(t, { cause: e });
    n ??= r.error;
  }
  if (n === void 0) throw new globalThis.Error(t, { cause: e });
  return n;
}
function ou(e) {
  let t = eo(e);
  if (Ea(t)) return t.value;
  throw au(t.cause, `Sync adapter can only throw schema errors`);
}
function su(e, t) {
  let n = Nl(e, t);
  return (e, t) => ru(n(e, t));
}
function cu(e, t) {
  let n = su(e, t);
  return (e, t) => ou(n(e, t));
}
const lu = Xl;
function uu(e) {
  return C(e, eu) && e[eu] === eu;
}
const du = /*#__PURE__*/ Zl((e) => {
  let t = Su(e);
  return lu(Kc(e.ast), { schema: t });
});
function fu(e) {
  let t = lu(new Os(e), {
    literal: e,
    transform(n) {
      return t.pipe(Cu(fu(n), { decode: Ko(() => n), encode: Ko(() => e) }));
    },
  });
  return t;
}
const pu = /*#__PURE__*/ lu(Es),
  mu = /*#__PURE__*/ lu(As),
  hu = /*#__PURE__*/ lu(Ps);
function gu(e, t) {
  return lu(e, {
    fields: t,
    mapFields(e, t) {
      let n = e(this.fields);
      return gu(ec(n, t?.unsafePreserveChecks ? this.ast.checks : void 0), n);
    },
  });
}
function _u(e) {
  return gu(ec(e, void 0), e);
}
const vu = /*#__PURE__*/ Zl((e) => lu(new Fs(!1, [], [e.ast]), { value: e }));
function yu(e, t) {
  return lu(e, {
    members: t,
    mapMembers(e, t) {
      let n = e(this.members);
      return yu(nc(n, this.ast.options, t?.unsafePreserveChecks ? this.ast.checks : void 0), n);
    },
  });
}
function bu(e, t) {
  return yu(nc(e, t, void 0), e);
}
function xu(e) {
  let t = e.map(fu);
  return lu(nc(t, void 0, void 0), {
    literals: e,
    members: t,
    mapMembers(e) {
      return bu(e(this.members));
    },
    pick(e) {
      return xu(e);
    },
    transform(e) {
      return bu(t.map((t, n) => t.transform(e[n])));
    },
  });
}
const Su = /*#__PURE__*/ Zl((e) => bu([e, pu]));
function Cu(e, t) {
  return (n) => lu(Jc(n.ast, e.ast, t ? is(t) : os()), { from: n, to: e });
}
function wu(e) {
  return (t) => lu(qc(t.ast, e), { schema: t });
}
function Tu(e) {
  return fu(e).pipe(wu(Ka(e)));
}
function Eu(e, t) {
  return _u({ _tag: Tu(e), ...t });
}
(globalThis.RegExp, globalThis.URL);
const Du = /*#__PURE__*/ mu.annotate({ expected: `a string that will be decoded as JSON` });
function Ou(e, t) {
  return Du.pipe(Cu(e, cs(t)));
}
(globalThis.File, globalThis.URLSearchParams, globalThis.Uint8Array);
const ku = /*#__PURE__*/ globalThis.Symbol.for(`immer-draftable`),
  Au = {};
function ju(t, n, r, i, a) {
  let o = Fu(r, n, i),
    s = Pu(n),
    c = class extends t {
      constructor(...[e, t]) {
        let n = t?.[`~payload`],
          i = n?.token === Au ? n.value : r.make(e ?? {}, t);
        super(i, { ...t, disableChecks: !0, "~payload": { token: Au, value: i } });
      }
      static [eu] = eu;
      get [s]() {
        return s;
      }
      static [ku] = !0;
      static identifier = n;
      static fields = r.fields;
      static get ast() {
        return o(this).ast;
      }
      static pipe() {
        return e(this, arguments);
      }
      static rebuild(e) {
        return o(this).rebuild(e);
      }
      static make(e, t) {
        return Wl($c(o(this).ast), e ?? {}, t, (e) => Mu(this, e));
      }
      static makeOption(e, t) {
        return jl(o(this))(e ?? {}, t);
      }
      static makeEffect(e, t) {
        return o(this).makeEffect(e ?? {}, t);
      }
      static annotate(e) {
        return this.rebuild(Pc(this.ast, e));
      }
      static annotateKey(e) {
        return this.rebuild(Uc(this.ast, e));
      }
      static check(...e) {
        return this.rebuild(Ic(this.ast, e));
      }
      static extend(e) {
        return (t, n) => {
          let i = Iu(t) ? t : _u(t),
            o = { ...r.fields, ...i.fields },
            s = ec(o, r.ast.checks, { identifier: e });
          return ju(this, e, gu(Ic(s, i.ast.checks), o), n, a);
        };
      }
      static mapFields(e, t) {
        return r.mapFields(e, t);
      }
    };
  return (a !== void 0 && Object.assign(c.prototype, a(n)), c);
}
function Mu(e, t) {
  return new e(t, { "~payload": { token: Au, value: t } });
}
function Nu(e) {
  return new ns(
    Ko((t) => Mu(e, t)),
    Go(),
  );
}
function Pu(e) {
  return `~effect/Schema/Class/${e}`;
}
function Fu(e, t, n) {
  let r;
  return (i) => {
    if (r !== void 0) return r;
    let a = Pu(t),
      o = (e) => e instanceof i || C(e, a),
      s = Nu(i);
    return (r = Cu(
      lu(
        new Ss([e.ast], () => (e, t, n) => (o(e) ? Ka(e) : V(new Co(t, e, n))), {
          identifier: t,
          [so]: ([e]) => ({ isConstructed: o, link: new _s(e, s) }),
          toCodec: ([e]) => new _s(e.ast, s),
          toEquivalence: ([e]) => e,
          toFormatter:
            ([e]) =>
            (t) =>
              `${i.identifier}(${e(t)})`,
          [oo]: ac(e.ast),
          ...n,
        }),
      ),
      s,
    )(e));
  };
}
function Iu(e) {
  return uu(e);
}
const Lu = (e) => (t, n) => {
    let r = Iu(t) ? t : _u(t);
    return ju(zt, e, r, n, (e) => ({ name: e }));
  },
  Ru = (e) => (t, n, r) => {
    let i = Iu(n)
      ? n.mapFields((e) => ({ _tag: Tu(t), ...e }), { unsafePreserveChecks: !0 })
      : Eu(t, n);
    return Lu(e ?? t)(i, r);
  };
function zu(e) {
  try {
    return {
      pageCount: e.page_count,
      partial: e.partial,
      provisional: e.provisional,
      notesConverged: e.notes_converged,
      pageSizes: e.page_sizes(),
      layoutShell: e.layout_shell_json(),
    };
  } finally {
    e.free();
  }
}
function Bu(e) {
  let t = JSON.parse(e.layoutShell),
    n = () => {
      throw Error(`the fragments of a worker layout summary live in the worker`);
    };
  for (let e of t.pages)
    Object.defineProperty(e, "fragments", { get: n, enumerable: !0, configurable: !0 });
  return Object.assign(t, { summaryOnly: !0 });
}
function Vu(e) {
  return e?.sections?.at(-1)?.properties ?? e?.finalSectionProperties;
}
function Hu(e, t) {
  let n = e.sections?.map((e, n, r) =>
    n === r.length - 1 ? { ...e, properties: t(e.properties) } : e,
  );
  return {
    ...e,
    ...(n ? { sections: n } : {}),
    finalSectionProperties: t(e.finalSectionProperties ?? {}),
  };
}
var Uu = /* @__PURE__ */ new WeakMap();
function Wu(e) {
  let t = e?.package.document;
  if (!t) return [{ properties: {} }];
  let n = (t.sections ?? []).map((e) => ({
    sectionId: e.id ?? e.properties.sectionId,
    properties: e.properties,
  }));
  return (
    n.push({
      sectionId: n.at(-1)?.sectionId ?? t.finalSectionProperties?.sectionId,
      properties: Vu(t) ?? {},
    }),
    n
  );
}
function Gu(e, t, n) {
  let r = [];
  for (let t of e?.package.footnotes ?? [])
    (t.noteType && t.noteType !== `normal`) ||
      r.push({ id: t.id, noteKind: `footnote`, height: 0 });
  for (let t of e?.package.endnotes ?? [])
    (t.noteType && t.noteType !== `normal`) || r.push({ id: t.id, noteKind: `endnote`, height: 0 });
  return {
    bodyStory: `body`,
    options: { contractVersion: e?.package.contractVersion, pageGap: t },
    regions: {
      sections: Wu(e),
      settings: e?.package.settings,
      watermark: Vu(e?.package.document)?.watermark,
    },
    notes: { contents: r },
    renderEnv: {
      compatibilityFlags: e?.package.settings?.compatibilityFlags,
      ...n,
      ...Ku(e, n),
      tocStyleIds: [
        .../* @__PURE__ */ new Set([
          ...(n.tocStyleIds ?? []),
          ...(e?.package.styles?.styles ?? [])
            .filter(
              (e) =>
                e.type === `paragraph` &&
                typeof e.styleId == `string` &&
                e.styleId &&
                [e.styleId, e.name].some((e) => /^TOC\s*\d+$/i.test(e ?? ``)),
            )
            .map((e) => e.styleId),
        ]),
      ],
    },
  };
}
function Ku(e, t) {
  if (t.defaultParagraphStyleId) return {};
  let n = e?.package.styles?.styles ?? [],
    r = n.find((e) => e.type === `paragraph` && e.default && e.styleId)?.styleId;
  return r
    ? { defaultParagraphStyleId: r }
    : n.some((e) => e.type === `paragraph` && e.styleId === `Normal`)
      ? { defaultParagraphStyleId: `Normal` }
      : {};
}
function qu(e) {
  return Uu.get(e);
}
function Ju(e, t, n) {
  let r =
      typeof e == `string`
        ? JSON.parse(e)
        : {
            layout: Bu(e),
            notesConverged: e.notesConverged,
            headersFooters: JSON.parse(e.headersFooters ?? n ?? `null`) ?? void 0,
          },
    i = () => {
      throw Error(`the measured blocks of a worker-run layout live in the worker`);
    };
  return (
    Uu.set(r.layout, {
      get measured() {
        return i();
      },
      get options() {
        return i();
      },
      ...(r.headersFooters ? { headersFooters: r.headersFooters } : {}),
      ...(t === void 0 ? {} : { layoutRevision: t }),
    }),
    { layout: r.layout, notesConverged: r.notesConverged }
  );
}
var Yu = Object.defineProperty,
  Xu = (e, t, n) =>
    t in e ? Yu(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : (e[t] = n),
  K = (e, t, n) => Xu(e, typeof t == `symbol` ? t : t + ``, n),
  Zu = {},
  Qu;
function $u() {
  return Zu.fonts !== void 0 || Zu.load !== void 0;
}
async function ed() {
  let { baseUrl: e, fonts: t, load: n } = Zu;
  try {
    return (t ?? (await n())).createFontProvider(e === void 0 ? void 0 : { baseUrl: e });
  } catch (e) {
    console.warn(`[configureDefaultFonts] the configured font source failed to load`, e);
    return;
  }
}
function td() {
  if (!$u()) return Promise.resolve(void 0);
  if (Qu === void 0) {
    let e = ed();
    (e.then((t) => {
      t === void 0 && Qu === e && (Qu = void 0);
    }),
      (Qu = e));
  }
  return Qu;
}
function nd(e) {
  return e.trim().toLowerCase();
}
function rd(e, t, n) {
  return `${nd(e)}|${+!!t}|${+!!n}`;
}
function id(e, t, n, r) {
  n.then(
    (i) => {
      r(i) && e.get(t) === n && e.delete(t);
    },
    () => {
      e.get(t) === n && e.delete(t);
    },
  );
}
var ad = class {
  constructor(e, t) {
    (K(this, `sink`),
      K(this, `bundledSource`),
      K(this, `bundledPromise`),
      K(this, `warnedFallback`, !1),
      K(this, `facesByFamily`, /* @__PURE__ */ new Map()),
      K(this, `faceIds`, /* @__PURE__ */ new WeakMap()),
      K(this, `bundledIds`, /* @__PURE__ */ new Map()),
      K(this, `lastResortIds`, /* @__PURE__ */ new Map()),
      K(this, `bufferIds`, /* @__PURE__ */ new WeakMap()),
      K(this, `scriptIds`, /* @__PURE__ */ new Map()),
      K(this, `scriptResults`, /* @__PURE__ */ new Map()),
      K(this, `chains`, /* @__PURE__ */ new Map()),
      K(this, `chainResults`, /* @__PURE__ */ new Map()),
      K(this, `generation`, 0),
      (this.sink = e),
      (this.bundledSource = t?.bundled));
  }
  bundled() {
    if (this.bundledPromise === void 0) {
      let e = this.bundledSource,
        t = Promise.resolve()
          .then(() => (typeof e == `function` ? e() : e))
          .catch(() => {});
      (t.then((e) => {
        e === void 0 && this.bundledPromise === t && (this.bundledPromise = void 0);
      }),
        (this.bundledPromise = t));
    }
    return this.bundledPromise;
  }
  setEmbeddedFaces(e) {
    (this.generation++, (this.facesByFamily = /* @__PURE__ */ new Map()));
    for (let t of e) {
      let e = nd(t.family),
        n = this.facesByFamily.get(e);
      n ? n.push(t) : this.facesByFamily.set(e, [t]);
    }
    ((this.chains = /* @__PURE__ */ new Map()), (this.chainResults = /* @__PURE__ */ new Map()));
  }
  getFontIdChain(e, t, n) {
    let r = rd(e, t, n),
      i = this.chains.get(r);
    if (!i) {
      let a = this.chains,
        o = this.chainResults,
        s = this.generation,
        c = this.resolveChain(e, t, n);
      (c.then(
        (e) => {
          s === this.generation && (o.set(r, e), e.retryable && a.get(r) === c && a.delete(r));
        },
        () => {
          a.get(r) === c && a.delete(r);
        },
      ),
        a.set(r, c),
        (i = c));
    }
    return i.then((e) => e.ids);
  }
  getCachedFontIdChain(e, t, n, r = !0) {
    let i = rd(e, t, n),
      a = this.chainResults.get(i);
    if (r && a?.retryable) {
      let e = this.chainResults;
      queueMicrotask(() => {
        e.get(i) === a && e.delete(i);
      });
    }
    return a?.ids;
  }
  getScriptFallbackIds(e) {
    let t = [...new Set(e)];
    return Promise.all(t.map((e) => this.resolveScript(e))).then((e) => {
      let t = [];
      for (let { id: n } of e) n !== null && !t.includes(n) && t.push(n);
      return t;
    });
  }
  getCachedScriptFallbackIds(e, t = !0) {
    let n = this.scriptResults,
      r = [];
    for (let t of e) {
      let e = n.get(t);
      if (!e) return;
      r.push([t, e]);
    }
    let i = [];
    for (let [e, a] of r) {
      let { id: r } = a;
      (r !== null && !i.includes(r) && i.push(r),
        t &&
          a.retryable &&
          queueMicrotask(() => {
            n.get(e) === a && n.delete(e);
          }));
    }
    return i;
  }
  clear() {
    (this.generation++,
      (this.bundledPromise = void 0),
      (this.faceIds = /* @__PURE__ */ new WeakMap()),
      (this.bundledIds = /* @__PURE__ */ new Map()),
      (this.lastResortIds = /* @__PURE__ */ new Map()),
      (this.bufferIds = /* @__PURE__ */ new WeakMap()),
      (this.scriptIds = /* @__PURE__ */ new Map()),
      (this.scriptResults = /* @__PURE__ */ new Map()),
      (this.chains = /* @__PURE__ */ new Map()),
      (this.chainResults = /* @__PURE__ */ new Map()));
  }
  warnFailure(e) {
    this.warnedFallback || ((this.warnedFallback = !0), console.warn(e));
  }
  async resolveChain(e, t, n) {
    let r = rd(e, t, n),
      i = [],
      a = !1,
      o = this.pickEmbeddedFace(e, t, n);
    if (o) {
      let e = await this.registerFace(o);
      e === null ? (a = !0) : i.push(e);
    }
    let s = await this.bundled();
    s === void 0 && typeof this.bundledSource == `function` && (a = !0);
    let c;
    try {
      c = s?.resolve(e, t, n);
    } catch (t) {
      ((a = !0),
        this.warnFailure(
          `[fontRegistry] bundled face resolver for "${e}" failed; falling back: ${t instanceof Error ? t.message : String(t)}`,
        ));
    }
    let l = !1;
    if (c) {
      let t = await this.registerBundled(r, c, e);
      (t !== null && !i.includes(t) && i.push(t), t === null && (a = !0), (l = t !== null));
    }
    let u;
    try {
      u = s?.resolveLastResort?.(e, t, n, `word`);
    } catch (t) {
      ((a = !0),
        this.warnFailure(
          `[fontRegistry] last-resort resolver for "${e}" failed; falling back: ${t instanceof Error ? t.message : String(t)}`,
        ));
    }
    if (u && !(u.onlyIfPrimaryFails && l)) {
      let t = await this.registerLastResort(r, u, e);
      (t !== null && !i.includes(t) && i.push(t), t === null && (a = !0));
    }
    try {
      let o = s?.resolveGlyphFallback?.(e, t, n, `word`);
      if (o) {
        let t = await this.registerLastResort(`${r}|coverage`, o, e);
        (t !== null && !i.includes(t) && i.push(t), t === null && (a = !0));
      }
    } catch {
      a = !0;
    }
    return (
      i.length === 0 && this.warnFallback(e, s !== void 0, c !== void 0 || u !== void 0),
      { ids: i, retryable: a }
    );
  }
  warnFallback(e, t, n) {
    if (this.warnedFallback) return;
    this.warnedFallback = !0;
    let r = `Text is measured with approximate fallback metrics, so pagination can vary. Reported once per registry.`;
    console.warn(
      n
        ? `[fontRegistry] no font bytes for "${e}": the font provider resolved but every matching face failed to load. ${r} If a bundler inlined @betteroffice/fonts, mark it external so its asset URLs resolve.`
        : t
          ? `[fontRegistry] no font bytes for "${e}": the configured font provider has no matching face. Add coverage for this family. ${r}`
          : `[fontRegistry] no font bytes for "${e}": no font provider is configured. Install @betteroffice/fonts and pass it with configureDefaultFonts({ fonts }). Text is measured with approximate fallback metrics, so pagination can vary. Reported once per registry.`,
    );
  }
  pickEmbeddedFace(e, t, n) {
    let r = this.facesByFamily.get(nd(e));
    if (!r) return;
    let i = t ? `bold` : `normal`,
      a = n ? `italic` : `normal`;
    return (
      r.find((e) => e.weight === i && e.style === a) ??
      r.find((e) => e.weight === `normal` && e.style === `normal`)
    );
  }
  measuredAs(e, t) {
    let n = this.sink.registerSubstituteFont;
    if (!n) return e;
    try {
      return n.call(this.sink, e, t);
    } catch (n) {
      return (
        this.warnFailure(
          `[fontRegistry] measurement view of the substitute for "${t}" failed; measuring with the substitute's own metrics: ${n instanceof Error ? n.message : String(n)}`,
        ),
        e
      );
    }
  }
  registerBuffer(e) {
    let t = this.bufferIds.get(e);
    if (!t) {
      let n = this.bufferIds;
      ((t = Promise.resolve().then(() => this.sink.registerFont(new Uint8Array(e)))),
        id(n, e, t, () => !1),
        n.set(e, t));
    }
    return t;
  }
  registerFace(e) {
    let t = this.faceIds.get(e);
    if (!t) {
      let n = this.faceIds;
      ((t = (async () => {
        try {
          return await this.registerBuffer(e.data);
        } catch {
          return (
            this.warnFailure(
              `[fontRegistry] embedded face "${e.family}" (${e.weight} ${e.style}) was rejected by the text engine; falling back`,
            ),
            null
          );
        }
      })()),
        id(n, e, t, (e) => e === null),
        n.set(e, t));
    }
    return t;
  }
  registerBundled(e, t, n) {
    let r = this.bundledIds.get(e);
    if (!r) {
      let i = this.bundledIds;
      ((r = (async () => {
        try {
          let e = await t(),
            r = await this.registerBuffer(e);
          return this.measuredAs(r, t.measureAs ?? n);
        } catch (e) {
          return (
            this.warnFailure(
              `[fontRegistry] bundled face for "${n}" failed to load or register; falling back: ${e instanceof Error ? e.message : String(e)}`,
            ),
            null
          );
        }
      })()),
        id(i, e, r, (e) => e === null),
        i.set(e, r));
    }
    return r;
  }
  registerLastResort(e, t, n) {
    let r = this.lastResortIds.get(e);
    if (!r) {
      let i = this.lastResortIds;
      ((r = (async () => {
        try {
          let e = await t();
          return this.measuredAs(await this.registerBuffer(e), n);
        } catch {
          return (
            this.warnFailure(
              `[fontRegistry] last-resort base face for "${n}" failed to load or register; falling back`,
            ),
            null
          );
        }
      })()),
        id(i, e, r, (e) => e === null),
        i.set(e, r));
    }
    return r;
  }
  resolveScript(e) {
    let t = this.scriptIds.get(e);
    if (!t) {
      let n = this.scriptIds,
        r = this.scriptResults;
      ((t = (async () => {
        let t = null,
          n = !1,
          i = await this.bundled();
        i === void 0 && typeof this.bundledSource == `function` && (n = !0);
        let a;
        try {
          a = i?.resolveScriptFallback?.(e, !1, !1);
        } catch (t) {
          ((n = !0),
            this.warnFailure(
              `[fontRegistry] script-fallback resolver for "${e}" failed; falling back: ${t instanceof Error ? t.message : String(t)}`,
            ));
        }
        if (a)
          try {
            let e = await a();
            t = await this.registerBuffer(e);
          } catch (t) {
            ((n = !0),
              this.warnFailure(
                `[fontRegistry] script-fallback face for "${e}" failed to load or register; falling back: ${t instanceof Error ? t.message : String(t)}`,
              ));
          }
        let o = { id: t, retryable: n };
        return (r.set(e, o), o);
      })()),
        id(n, e, t, (e) => e.retryable),
        n.set(e, t));
    }
    return t;
  }
};
function od(e) {
  let t = e.engine,
    n = new ad(
      {
        registerFont: (e) => t.registerFont(e),
        ...(t.registerSubstituteFont && {
          registerSubstituteFont: (e, n) => t.registerSubstituteFont(e, n),
        }),
      },
      { bundled: e.bundled ?? td },
    ),
    r;
  return {
    setEmbeddedFaces(e) {
      n.setEmbeddedFaces(e);
    },
    setCompat(e) {
      r = e;
    },
    async prepareFontRequirements(e) {
      return (
        await Promise.all(
          e.flatMap((e) => [
            (async () => {
              try {
                return (
                  n.getCachedFontIdChain(e.family, e.bold, e.italic, !1) === void 0 &&
                  (await n.getFontIdChain(e.family, e.bold, e.italic), !0)
                );
              } catch {
                return !1;
              }
            })(),
            ...Array.from(new Set(e.scripts ?? []), async (e) => {
              try {
                return (
                  n.getCachedScriptFallbackIds([e], !1) === void 0 &&
                  (await n.getScriptFallbackIds([e]), !0)
                );
              } catch {
                return !1;
              }
            }),
          ]),
        )
      ).some(Boolean);
    },
    measurementConfigForRequirements(e) {
      let t = e.map((e) => ({
        requirement: e,
        familyIds: n.getCachedFontIdChain(e.family, e.bold, e.italic, !1),
        scriptIds: n.getCachedScriptFallbackIds(e.scripts ?? [], !1),
      }));
      if (t.some(({ familyIds: e, scriptIds: t }) => e === void 0 || t === void 0)) return;
      let i = {};
      for (let { requirement: e } of t) {
        let t = n.getCachedFontIdChain(e.family, e.bold, e.italic),
          r = n.getCachedScriptFallbackIds(e.scripts ?? []);
        if (t === void 0 || r === void 0) return;
        let a = Array.from(t);
        for (let e of r) a.includes(e) || a.push(e);
        a.length > 0 && (i[e.key] = a);
      }
      return {
        fontChains: i,
        defaults: { fontSize: 11, fontFamily: `Calibri` },
        compat: {
          noLeading: r?.noLeading ?? !1,
          doNotExpandShiftReturn: r?.doNotExpandShiftReturn ?? !1,
        },
        authoritativeShaping: !0,
      };
    },
    clear() {
      n.clear();
    },
  };
}
function sd(e) {
  let t = /(\d+(?:\.\d+)?)px/.exec(e),
    n = t ? Number(t[1]) : NaN;
  return Number.isFinite(n) && n > 0 ? n : 1056 / 72;
}
function cd(e) {
  let t = sd(e.font);
  return { x: e.x, y: e.baselineY - t * 0.8, w: e.width, h: t * 1.2 };
}
function ld(e) {
  let { glyphs: t, size: n } = e;
  if (t.length === 0) return { x: 0, y: 0, w: 0, h: n * 1.2 };
  let r = 1 / 0,
    i = -1 / 0,
    a = -1 / 0,
    o = !0;
  for (let e of t)
    (e.x < r && (r = e.x),
      e.x > i && (i = e.x),
      e.advance === void 0 ? (o = !1) : (a = Math.max(a, e.x + e.advance)));
  let s = o ? Math.max(a - r, 0) : i - r + (t.length > 1 ? (i - r) / (t.length - 1) : n * 0.6);
  return { x: r, y: t[0].y - n * 0.8, w: s, h: n * 1.2 };
}
var ud = class {
  constructor(e) {
    (K(this, `provider`),
      K(this, `maxEntries`),
      K(this, `createPath`),
      K(this, `entries`, /* @__PURE__ */ new Map()),
      (this.provider = e.provider),
      (this.maxEntries = Math.max(1, e.maxEntries ?? 4096)),
      (this.createPath = e.createPath ?? (() => new Path2D())));
  }
  get size() {
    return this.entries.size;
  }
  get(e, t) {
    let n = `${e}:${t}`,
      r = this.entries.get(n);
    if (r !== void 0) return (this.entries.delete(n), this.entries.set(n, r), r);
    let i = this.build(e, t);
    if ((this.entries.set(n, i), this.entries.size > this.maxEntries)) {
      let e = this.entries.keys().next().value;
      e !== void 0 && this.entries.delete(e);
    }
    return i;
  }
  build(e, t) {
    let { upem: n, cmds: r } = dd(this.provider(e, t));
    return r.length === 0 ? { path: null, upem: n } : { path: fd(r, this.createPath), upem: n };
  }
};
function dd(e) {
  let t = JSON.parse(e),
    n = typeof t.upem == `number` && t.upem > 0 ? t.upem : NaN;
  if (!Number.isFinite(n)) throw Error(`glyph outline: missing or non-positive upem`);
  return { upem: n, cmds: Array.isArray(t.cmds) ? t.cmds : [] };
}
function fd(e, t) {
  let n = t();
  for (let t of e)
    switch (t.t) {
      case `M`:
        n.moveTo(t.x, t.y);
        break;
      case `L`:
        n.lineTo(t.x, t.y);
        break;
      case `Q`:
        n.quadraticCurveTo(t.cx, t.cy, t.x, t.y);
        break;
      case `C`:
        n.bezierCurveTo(t.c1x, t.c1y, t.c2x, t.c2y, t.x, t.y);
        break;
      case `Z`:
        n.closePath();
    }
  return n;
}
async function pd(e, t, n = {}, r = 1, i = 1, a) {
  let o = e.getContext(`2d`);
  if (!o) throw Error(`Canvas 2D context is unavailable`);
  let s = r * i,
    c = a?.width ?? Math.ceil(t.width * s),
    l = a?.height ?? Math.ceil(t.height * s);
  return (
    e.width !== c && (e.width = c),
    e.height !== l && (e.height = l),
    o.resetTransform(),
    a && o.translate(-a.x, -a.y),
    o.scale(s, s),
    await md(o, t, n),
    e
  );
}
async function md(e, t, n = {}) {
  (e.clearRect(0, 0, t.width, t.height),
    t.background && ((e.fillStyle = t.background), e.fillRect(0, 0, t.width, t.height)));
  for (let n of (t.pageBorders ?? []).filter((e) => e.zOrder === `back`)) rf(e, n);
  let r = Math.min(t.watermarkPrimitiveCount ?? 0, t.primitives.length);
  for (let i = 0; i < r; i += 1) await hd(e, t.primitives[i], n);
  for (let r of [t.header, t.footer]) if (r) for (let t of r.primitives) await hd(e, t, n);
  for (let i = r; i < t.primitives.length; i += 1) await hd(e, t.primitives[i], n);
  for (let r of t.noteAreas ?? []) {
    for (let t of r.separatorPrimitives ?? []) await hd(e, t, n);
    for (let t of r.primitives ?? []) await hd(e, t, n);
  }
  for (let n of (t.pageBorders ?? []).filter((e) => e.zOrder !== `back`)) rf(e, n);
}
async function hd(e, t, n = {}) {
  let r = t.clipGroup?.clip;
  if (r) {
    e.save();
    let n = q(r.x, 0),
      i = q(r.y, 0),
      a = Math.max(0, q(r.w, 0)),
      o = Math.max(0, q(r.h, 0));
    (e.beginPath(), e.rect(n, i, a, o), e.clip(), If(e, t.clipGroup?.opacity));
  }
  try {
    await gd(e, t, n);
  } finally {
    r && e.restore();
  }
}
async function gd(e, t, n) {
  let r = n.fontFamilies;
  switch (t.kind) {
    case `text`:
      vd(e, r?.size ? Cf(t, r) : t);
      break;
    case `glyphRun`:
      _d(e, t, n);
      break;
    case `rect`:
      yd(e, t);
      break;
    case `line`:
      Ed(e, t);
      break;
    case `shape`:
      await Dd(e, t, n.resolveImage);
      break;
    case `decoration`:
      if (t.style && t.style !== `solid`) {
        Zd(e, t.x, t.y + t.h / 2, t.x + t.w, t.y + t.h / 2, Math.max(t.h, 1), t.color, t.style);
        break;
      }
      if (t.dashed || t.dotted) {
        let n = Math.max(t.h, 1),
          r = t.dotted ? n : Math.max(Math.round(n * 2), 2),
          i = t.dotted ? Math.max(Math.round(n * 2), 2) : r;
        ((e.strokeStyle = t.color), (e.lineWidth = n), e.setLineDash([r, i]));
        let a = t.y + t.h / 2;
        (e.beginPath(), e.moveTo(t.x, a), e.lineTo(t.x + t.w, a), e.stroke(), e.setLineDash([]));
        break;
      }
      ((e.fillStyle = t.color), e.fillRect(t.x, t.y, t.w, t.h));
      break;
    case `image`:
      await sf(e, t, n.resolveImage);
      break;
    default:
      throw zf(t);
  }
}
function _d(e, t, n = {}) {
  let r = n.fontFamilies;
  wd(
    e,
    r?.size && t.fallbackFont ? { ...t, fallbackFont: Sf(t.fallbackFont, r) } : t,
    n.glyphCache,
  );
}
function vd(e, t) {
  let n = cd(t),
    r = hf(
      e,
      n,
      t.paintClip,
      t.hidden && t.opacity === void 0 ? 0.4 : t.opacity,
      t.rotationDeg,
      t.horizontalScale,
    );
  (!r && kf(t) && (e.save(), (r = !0)),
    (e.font = wf(t.font, t.smallCaps)),
    (e.fillStyle = t.color),
    (e.textAlign = `left`),
    (e.textBaseline = `alphabetic`),
    (e.direction = t.rtl ? `rtl` : `ltr`),
    `letterSpacing` in e && (e.letterSpacing = `${t.letterSpacing ?? 0}px`),
    `wordSpacing` in e && (e.wordSpacing = `${t.wordSpacing ?? 0}px`));
  let i = t.allCaps ? t.text.toUpperCase() : t.text;
  (t.leaderGlyphs?.glyph && (t.leaderGlyphs.count ?? 0) > 0
    ? vf(e, t)
    : Df(e, i, t.x, t.baselineY, t, n) || Of(e, i, t.x, t.baselineY, t),
    jf(e, i, t.x, t.baselineY, t.width, t),
    r && e.restore());
}
function yd(e, t) {
  let n = t.opacity !== void 0;
  (n && (e.save(), If(e, t.opacity)),
    (e.fillStyle = t.fill),
    e.fillRect(t.x, t.y, t.w, t.h),
    n && e.restore());
}
var bd = !1;
function xd(e) {
  bd ||
    ((bd = !0),
    console.warn(
      `[canvasBackend] glyph outlines unavailable; painting glyph runs with fillText`,
      e,
    ));
}
var Sd = !1;
function Cd() {
  Sd ||
    ((Sd = !0),
    console.warn(
      `[canvasBackend] synthetic text metrics active; clipping paint to estimated layout slots`,
    ));
}
function wd(e, t, n) {
  let r = ld(t),
    i = hf(
      e,
      r,
      t.paintClip,
      t.hidden && t.opacity === void 0 ? 0.4 : t.opacity,
      t.rotationDeg,
      t.horizontalScale,
    );
  if ((!i && kf(t) && (e.save(), (i = !0)), n))
    try {
      let a = t.glyphs.map((e) => n.get(t.fontId, e.id)),
        o = t.modernEffects,
        s = Tf(e, o, r, t.color),
        c = () => {
          for (let n = 0; n < t.glyphs.length; n++) {
            let { path: r, upem: i } = a[n];
            if (!r) continue;
            let s = t.glyphs[n],
              c = t.size / i;
            (e.save(), e.translate(s.x, s.y), e.scale(c, -c));
            let l = o?.textOutline;
            if (t.textOutline || l) {
              e.strokeStyle = l?.color ?? t.color;
              let n = l?.width ?? Math.max(0.5, t.size / 16);
              ((e.lineWidth = Math.max(0.5, n) / c),
                e.stroke(r),
                l && !t.textOutline && o?.textFill?.kind !== `none` && e.fill(r));
            } else o?.textFill?.kind !== `none` && e.fill(r);
            e.restore();
          }
        },
        l = o?.reflection;
      if (l) {
        e.save();
        let t = r.y + r.h;
        (e.translate(0, 2 * t + q(l.distance, 0)),
          e.scale(1, -1),
          If(e, J(q(l.startOpacity, 0.35), 0, 1)),
          (e.fillStyle = s),
          c(),
          e.restore());
      }
      ((e.fillStyle = s), Af(e, t.textShadow, t.size), Ef(e, o), c(), Mf(e, t), i && e.restore());
      return;
    } catch (e) {
      xd(e);
    }
  (Td(e, t), i && e.restore());
}
function Td(e, t) {
  let n = t.glyphs[0];
  if (!n) return;
  ((e.font = wf(t.fallbackFont ?? `${t.size}px sans-serif`, t.smallCaps)),
    (e.fillStyle = t.color),
    (e.textAlign = `left`),
    (e.textBaseline = `alphabetic`),
    (e.direction = t.rtl ? `rtl` : `ltr`));
  let r = t.allCaps ? t.text.toUpperCase() : t.text;
  (Df(e, r, n.x, n.y, t, ld(t)) || Of(e, r, n.x, n.y, t), Mf(e, t));
}
function Ed(e, t) {
  let n = t.opacity !== void 0;
  (n && (e.save(), If(e, t.opacity)),
    Zd(
      e,
      t.x1,
      t.y1,
      t.x2,
      t.y2,
      t.strokeWidth,
      t.color,
      t.borderStyle ?? `solid`,
      t.secondaryColor,
      t.dash,
    ),
    n && e.restore());
}
async function Dd(e, t, n) {
  let r = t.fillPaint,
    i = t.strokePaint;
  if (!t.fill && !t.stroke && !r && !i) return;
  (e.save(), If(e, t.opacity), Od(e, t));
  let a = kd(t);
  (a || (e.beginPath(), Ad(e, t.geometryPath)), Ud(e, t));
  let o = r?.kind,
    s = o === `picture` ? (r?.pictureSrc ?? r?.pictureRelId) : void 0;
  if (o === `picture` && s && n) {
    let r = await n(s);
    if (r) Ld(e, t, a, r);
    else {
      let n = Md(e, t);
      n && jd(e, a, n);
    }
  } else if (o === `pattern`) Bd(e, t, a);
  else if (o !== `none`) {
    let n = Md(e, t);
    n && jd(e, a, n);
  }
  ((t.stroke || i) && Wd(e, t, a), e.restore());
}
function Od(e, t) {
  let n = t.transform;
  if (!n?.rotation && !n?.flipH && !n?.flipV) return;
  let r = t.x + t.w / 2,
    i = t.y + t.h / 2;
  (e.translate(r, i),
    n.rotation && e.rotate((n.rotation * Math.PI) / 180),
    (n.flipH || n.flipV) && e.scale(n.flipH ? -1 : 1, n.flipV ? -1 : 1),
    e.translate(-r, -i));
}
function kd(e) {
  let t = typeof Path2D > `u` ? void 0 : Path2D;
  if (!t) return null;
  let n = new t();
  return (Ad(n, e.geometryPath), n);
}
function Ad(e, t) {
  for (let n of t)
    switch (n.type) {
      case `move`:
        e.moveTo(n.x, n.y);
        break;
      case `line`:
        e.lineTo(n.x, n.y);
        break;
      case `quad`:
        e.quadraticCurveTo(n.cpx, n.cpy, n.x, n.y);
        break;
      case `cubic`:
        e.bezierCurveTo(n.cp1x, n.cp1y, n.cp2x, n.cp2y, n.x, n.y);
        break;
      case `close`:
        e.closePath();
    }
}
function jd(e, t, n) {
  ((e.fillStyle = n), t ? e.fill(t) : e.fill());
}
function Md(e, t) {
  let n = t.fillPaint;
  if (!n || n.kind === `solid` || n.kind === `theme`) return n?.color ?? t.fill ?? null;
  if (n.kind !== `gradient`) return n.color ?? t.fill ?? null;
  let r = Nd(n.stops, n.color ?? t.fill ?? `#000000`),
    i;
  if (
    n.gradientType === `radial` ||
    n.gradientType === `rectangular` ||
    n.gradientType === `path`
  ) {
    let n = t.x + t.w / 2,
      r = t.y + t.h / 2;
    i = e.createRadialGradient(n, r, 0, n, r, Math.max(t.w, t.h) / 2);
  } else {
    let { x1: r, y1: a, x2: o, y2: s } = Pd(t, n.angle ?? 0);
    i = e.createLinearGradient(r, a, o, s);
  }
  for (let e of r) i.addColorStop(e.position, e.color);
  return i;
}
function Nd(e, t) {
  let n = (e ?? [])
    .filter((e) => e != null)
    .map((e) => {
      let n = q(e.position, 0);
      return { position: J(n > 1 ? n / 1e5 : n, 0, 1), color: e.color ?? t };
    })
    .sort((e, t) => e.position - t.position);
  return n.length === 0
    ? [
        { position: 0, color: t },
        { position: 1, color: t },
      ]
    : n.length === 1
      ? [
          { position: 0, color: n[0].color },
          { position: 1, color: n[0].color },
        ]
      : n;
}
function Pd(e, t) {
  let n = (t * Math.PI) / 180,
    r = Math.cos(n),
    i = Math.sin(n),
    a = e.x + e.w / 2,
    o = e.y + e.h / 2,
    s = (Math.abs(r) * e.w) / 2 + (Math.abs(i) * e.h) / 2;
  return { x1: a - r * s, y1: o - i * s, x2: a + r * s, y2: o + i * s };
}
function Fd(e, t) {
  t ? e.clip(t) : e.clip();
}
var Id = 4096;
function Ld(e, t, n, r) {
  let i = t.fillPaint;
  if (
    (e.save(), Fd(e, n), If(e, i?.pictureOpacity), i?.pictureFillMode === `tile` && zd(e, t, r))
  ) {
    e.restore();
    return;
  }
  let a = i?.pictureStretchRect,
    o = J(q(a?.left, 0), -10, 10),
    s = J(q(a?.top, 0), -10, 10),
    c = J(q(a?.right, 0), -10, 10),
    l = J(q(a?.bottom, 0), -10, 10),
    u = { x: t.x + o * t.w, y: t.y + s * t.h, w: t.w * (1 - o - c), h: t.h * (1 - s - l) };
  (u.w > 0 && u.h > 0 && lf(e, r, u, Rd(i)), e.restore());
}
function Rd(e) {
  let t = e?.pictureSrcRect;
  if (t)
    return { top: q(t.top, 0), right: q(t.right, 0), bottom: q(t.bottom, 0), left: q(t.left, 0) };
}
function zd(e, t, n) {
  let { width: r, height: i } = Ff(n);
  if (r <= 0 || i <= 0 || t.w <= 0 || t.h <= 0) return !1;
  let a = t.fillPaint?.pictureTile,
    o = Math.max(1, r * J(q(a?.scaleX, 1), 0.01, 100)),
    s = Math.max(1, i * J(q(a?.scaleY, 1), 0.01, 100));
  if ((Math.ceil(t.w / o) + 1) * (Math.ceil(t.h / s) + 1) > Id) return !1;
  let c = a?.alignment ?? `tl`,
    l = t.x;
  c === `t` || c === `ctr` || c === `b`
    ? (l = t.x + (t.w - o) / 2)
    : (c === `tr` || c === `r` || c === `br`) && (l = t.x + t.w - o);
  let u = t.y;
  (c === `l` || c === `ctr` || c === `r`
    ? (u = t.y + (t.h - s) / 2)
    : (c === `bl` || c === `b` || c === `br`) && (u = t.y + t.h - s),
    (l += J(q(a?.offsetX, 0), -1e5, 1e5)),
    (u += J(q(a?.offsetY, 0), -1e5, 1e5)));
  let d = Math.ceil((l - t.x) / o),
    f = Math.ceil((u - t.y) / s),
    p = a?.flip ?? `none`,
    m = p === `x` || p === `xy`,
    h = p === `y` || p === `xy`;
  for (let r = -f; ; r++) {
    let i = u + r * s;
    if (i >= t.y + t.h) break;
    for (let a = -d; ; a++) {
      let c = l + a * o;
      if (c >= t.x + t.w) break;
      let u = m && Math.abs(a) % 2 == 1,
        d = h && Math.abs(r) % 2 == 1;
      u || d
        ? (e.save(),
          e.translate(u ? 2 * c + o : 0, d ? 2 * i + s : 0),
          e.scale(u ? -1 : 1, d ? -1 : 1),
          e.drawImage(n, c, i, o, s),
          e.restore())
        : e.drawImage(n, c, i, o, s);
    }
  }
  return !0;
}
function Bd(e, t, n) {
  let r = t.fillPaint,
    i = r?.foregroundColor ?? r?.color ?? t.fill ?? `#000000`,
    a = r?.backgroundColor ?? `#ffffff`,
    o = r?.patternPreset ?? `pct50`;
  (e.save(),
    Fd(e, n),
    (e.fillStyle = a),
    e.fillRect(t.x, t.y, t.w, t.h),
    (e.strokeStyle = i),
    (e.fillStyle = i),
    (e.lineWidth = 1),
    Vd(e, t, o),
    e.restore());
}
function Vd(e, t, n) {
  let r = Hd(n),
    i = t.x + t.w,
    a = t.y + t.h,
    o = /horz|horizontal|cross|grid|plaid|weave|trellis/i.test(n),
    s = /vert|vertical|cross|grid|plaid|weave|trellis/i.test(n),
    c = /dnDiag|downDiag|diagCross|trellis|weave/i.test(n),
    l = /upDiag|diagCross|trellis|weave|zigZag/i.test(n);
  if (/pct|dot|sphere|confetti/i.test(n) || (!o && !s && !c && !l)) {
    let o = /pct5|pct10|sm/i.test(n) ? 0.5 : 1;
    for (let n = t.y; n <= a; n += r)
      for (let a = t.x; a <= i; a += r) (e.beginPath(), e.arc(a, n, o, 0, Math.PI * 2), e.fill());
  }
  if (o) for (let n = t.y; n <= a; n += r) of(e, t.x, n, i, n);
  if (s) for (let n = t.x; n <= i; n += r) of(e, n, t.y, n, a);
  if (c) for (let n = -t.h; n <= t.w; n += r) of(e, t.x + n, t.y, t.x + n + t.h, a);
  if (l) for (let n = 0; n <= t.w + t.h; n += r) of(e, t.x + n, a, t.x + n - t.h, t.y);
}
function Hd(e) {
  return /pct5|pct10|sm|lt/i.test(e) ? 8 : /pct75|pct80|pct90|dk/i.test(e) ? 3 : 5;
}
function Ud(e, t) {
  let n = t.effects?.find(
    (e) => e.kind === `shadow` || e.kind === `outerShadow` || e.kind === `glow`,
  );
  if (
    !n ||
    ((e.shadowColor = n.color ?? `#000000`),
    (e.shadowBlur = Math.max(0, n.blurRadius ?? n.size ?? 0)),
    n.kind === `glow`)
  )
    return;
  let r = ((n.direction ?? 0) * Math.PI) / 180,
    i = n.distance ?? 0;
  ((e.shadowOffsetX = Math.cos(r) * i), (e.shadowOffsetY = Math.sin(r) * i));
}
function Wd(e, t, n) {
  let r = t.strokePaint,
    i = t.stroke,
    a = r?.color ?? i?.color ?? `#000000`,
    o = Math.max(0, r?.width ?? i?.width ?? 1);
  if (o === 0) return;
  ((e.strokeStyle = a),
    r?.cap && (e.lineCap = r.cap === `flat` ? `butt` : r.cap),
    r?.join && (e.lineJoin = r.join),
    r?.miterLimit !== void 0 && (e.miterLimit = Math.max(1, r.miterLimit)));
  let s = r?.customDash?.length
    ? r.customDash.map((e) => Math.max(0, e * o))
    : Xd(r?.dash ?? i?.dash, o);
  ((e.lineWidth = o), e.setLineDash(s));
  let c = r?.compound ?? `single`;
  if (c === `single`) {
    (n ? e.stroke(n) : e.stroke(), Kd(e, t, r?.headEnd, r?.tailEnd, a, o));
    return;
  }
  let l = Gd(c, o);
  for (let t of l) ((e.lineWidth = t), n ? e.stroke(n) : e.stroke());
  Kd(e, t, r?.headEnd, r?.tailEnd, a, o);
}
function Gd(e, t) {
  switch (e) {
    case `double`:
      return [t, Math.max(0.5, t / 3)];
    case `triple`:
      return [t, Math.max(0.5, t * 0.6), Math.max(0.5, t * 0.2)];
    case `thinThick`:
    case `thickThin`:
      return [t, Math.max(0.5, t * 0.4)];
    default:
      return [t];
  }
}
function Kd(e, t, n, r, i, a) {
  let o = qd(t.geometryPath);
  o &&
    (n?.type && n.type !== `none` && Jd(e, o.start, o.next, n, i, a),
    r?.type && r.type !== `none` && Jd(e, o.end, o.prev, r, i, a));
}
function qd(e) {
  let t = [];
  for (let n of e)
    (n.type === `move` || n.type === `line` || n.type === `quad` || n.type === `cubic`) &&
      t.push({ x: n.x, y: n.y });
  return t.length < 2
    ? null
    : { start: t[0], next: t[1], prev: t[t.length - 2], end: t[t.length - 1] };
}
function Jd(e, t, n, r, i, a) {
  let o = Math.atan2(n.y - t.y, n.x - t.x),
    s = a * Yd(r.length, 4),
    c = a * Yd(r.width, 2),
    l = t.x + Math.cos(o) * s,
    u = t.y + Math.sin(o) * s,
    d = -Math.sin(o) * c,
    f = Math.cos(o) * c;
  (e.save(),
    (e.fillStyle = i),
    (e.strokeStyle = i),
    r.type === `oval`
      ? (e.beginPath(), e.arc(t.x, t.y, c, 0, Math.PI * 2), e.fill())
      : r.type === `diamond`
        ? (e.beginPath(),
          e.moveTo(t.x, t.y),
          e.lineTo(l + d, u + f),
          e.lineTo(t.x + Math.cos(o) * s * 2, t.y + Math.sin(o) * s * 2),
          e.lineTo(l - d, u - f),
          e.closePath(),
          e.fill())
        : (e.beginPath(),
          e.moveTo(t.x, t.y),
          e.lineTo(l + d, u + f),
          e.lineTo(l - d, u - f),
          e.closePath(),
          r.type === `arrow` ? e.stroke() : e.fill()),
    e.restore());
}
function Yd(e, t) {
  return e === `sm` ? t * 0.75 : e === `lg` ? t * 1.5 : t;
}
function Xd(e, t) {
  switch (e) {
    case `dot`:
    case `dotted`:
    case `sysDot`:
      return [Math.max(1, t), Math.max(2, t * 2)];
    case `dash`:
    case `dashed`:
    case `dashSmallGap`:
    case `sysDash`:
      return [Math.max(2, t * 3), Math.max(2, t * 2)];
    case `lgDash`:
    case `dashLong`:
    case `dashLongHeavy`:
      return [Math.max(4, t * 6), Math.max(2, t * 2)];
    case `dashDot`:
    case `lgDashDot`:
    case `sysDashDot`:
    case `dashDotHeavy`:
      return [Math.max(2, t * 3), Math.max(2, t * 2), t, Math.max(2, t * 2)];
    case `dashDotDot`:
    case `lgDashDotDot`:
    case `sysDashDotDot`:
    case `dashDotDotHeavy`:
      return [Math.max(2, t * 3), Math.max(2, t * 2), t, Math.max(2, t * 2), t, Math.max(2, t * 2)];
    default:
      return [];
  }
}
function Zd(e, t, n, r, i, a, o, s, c, l) {
  let u = Math.max(a, 0.5);
  s === `wave` || s === `doubleWave`
    ? tf(e, t, n, r, i, u, o, s === `doubleWave`)
    : s === `double` || s === `triple` || s === `thinThick` || s === `thickThin`
      ? ef(e, t, n, r, i, u, o, s)
      : s === `groove` || s === `ridge` || s === `inset` || s === `outset`
        ? nf(e, t, n, r, i, u, o, c, s)
        : ((e.strokeStyle = o), (e.lineWidth = u), e.setLineDash(l ?? Qd(s, u)), of(e, t, n, r, i));
}
function Qd(e, t) {
  switch (e) {
    case `dotted`:
      return [Math.max(1, t), Math.max(1.5, t * 1.5)];
    case `dashed`:
      return [Math.max(2, t * 4), Math.max(2, t * 2)];
    case `dashDot`:
      return [t * 4, t * 1.5, t, t * 1.5];
    case `dashDotDot`:
      return [t * 4, t * 1.5, t, t * 1.5, t, t * 1.5];
    default:
      return [];
  }
}
function $d(e, t, n, r) {
  let i = n - e,
    a = r - t,
    o = Math.hypot(i, a) || 1;
  return { x: -a / o, y: i / o };
}
function ef(e, t, n, r, i, a, o, s) {
  let c = $d(t, n, r, i),
    l =
      s === `triple`
        ? [
            { offset: -a, width: Math.max(0.5, a / 3) },
            { offset: 0, width: Math.max(0.5, a / 3) },
            { offset: a, width: Math.max(0.5, a / 3) },
          ]
        : s === `thinThick`
          ? [
              { offset: -a * 0.45, width: Math.max(0.5, a * 0.25) },
              { offset: a * 0.3, width: Math.max(0.75, a * 0.55) },
            ]
          : s === `thickThin`
            ? [
                { offset: -a * 0.3, width: Math.max(0.75, a * 0.55) },
                { offset: a * 0.45, width: Math.max(0.5, a * 0.25) },
              ]
            : [
                { offset: -a / 2, width: Math.max(0.5, a / 3) },
                { offset: a / 2, width: Math.max(0.5, a / 3) },
              ];
  ((e.strokeStyle = o), e.setLineDash([]));
  for (let a of l) {
    e.lineWidth = a.width;
    let o = c.x * a.offset,
      s = c.y * a.offset;
    of(e, t + o, n + s, r + o, i + s);
  }
}
function tf(e, t, n, r, i, a, o, s) {
  let c = r - t,
    l = i - n,
    u = Math.hypot(c, l);
  if (u === 0) return;
  let d = { x: c / u, y: l / u },
    f = { x: -d.y, y: d.x },
    p = Math.max(4, a * 4),
    m = Math.max(1, a),
    h = s ? [-m, m] : [0];
  ((e.strokeStyle = o), (e.lineWidth = Math.max(0.5, a / (s ? 2 : 1))), e.setLineDash([]));
  for (let r of h) {
    (e.beginPath(), e.moveTo(t + f.x * r, n + f.y * r));
    let i = 0,
      a = 1;
    for (; i < u;) {
      let o = Math.min(u, i + p / 2),
        s = (i + o) / 2;
      (e.quadraticCurveTo(
        t + d.x * s + f.x * (r + m * a),
        n + d.y * s + f.y * (r + m * a),
        t + d.x * o + f.x * r,
        n + d.y * o + f.y * r,
      ),
        (i = o),
        (a *= -1));
    }
    e.stroke();
  }
}
function nf(e, t, n, r, i, a, o, s, c) {
  let l = $d(t, n, r, i),
    u = s ?? Lf(o, `#ffffff`, 0.55),
    d = Lf(o, `#000000`, 0.45),
    f = c === `ridge` || c === `outset`,
    p = f ? u : d,
    m = f ? d : u,
    h = a / 4;
  (e.setLineDash([]),
    (e.lineWidth = Math.max(0.5, a / 2)),
    (e.strokeStyle = p),
    of(e, t - l.x * h, n - l.y * h, r - l.x * h, i - l.y * h),
    (e.strokeStyle = m),
    of(e, t + l.x * h, n + l.y * h, r + l.x * h, i + l.y * h));
}
function rf(e, t) {
  let n = t.x,
    r = t.y,
    i = t.x + t.w,
    a = t.y + t.h;
  (t.top && af(e, n, r, i, r, t.top),
    t.right && af(e, i, r, i, a, t.right),
    t.bottom && af(e, n, a, i, a, t.bottom),
    t.left && af(e, n, r, n, a, t.left));
}
function af(e, t, n, r, i, a, o) {
  (Zd(e, t, n, r, i, a.width, a.color, a.style), e.setLineDash([]));
}
function of(e, t, n, r, i) {
  (e.beginPath(), e.moveTo(t, n), e.lineTo(r, i), e.stroke());
}
async function sf(e, t, n) {
  if (!n) return;
  let r = await n(t.relId);
  if (!r) return;
  let i = cf(t);
  (e.save(), If(e, t.opacity));
  let a = uf(t);
  if ((a && `filter` in e && (e.filter = a), t.rotationDeg || t.flipH || t.flipV)) {
    let n = i.x + i.w / 2,
      r = i.y + i.h / 2;
    (e.translate(n, r),
      t.rotationDeg && e.rotate((t.rotationDeg * Math.PI) / 180),
      (t.flipH || t.flipV) && e.scale(t.flipH ? -1 : 1, t.flipV ? -1 : 1),
      e.translate(-n, -r));
  }
  (t.shapeType === `ellipse`
    ? (e.save(), ff(e, i), e.clip(), lf(e, r, i, t.crop), e.restore())
    : lf(e, r, i, t.crop),
    pf(e, t, i),
    t.revision &&
      ((e.strokeStyle = t.revision.kind === `ins` ? `rgb(46, 125, 50)` : `rgb(198, 40, 40)`),
      (e.lineWidth = 2),
      e.setLineDash([]),
      e.strokeRect(i.x, i.y, i.w, i.h),
      t.revision.kind === `del` &&
        (e.beginPath(), e.moveTo(i.x, i.y + i.h), e.lineTo(i.x + i.w, i.y), e.stroke())),
    e.restore());
}
function cf(e) {
  return {
    x: q(e.contentFrame?.x, e.x),
    y: q(e.contentFrame?.y, e.y),
    w: Math.max(0, q(e.contentFrame?.w, e.w)),
    h: Math.max(0, q(e.contentFrame?.h, e.h)),
  };
}
function lf(e, t, n, r) {
  if (!r) {
    e.drawImage(t, n.x, n.y, n.w, n.h);
    return;
  }
  let { width: i, height: a } = Ff(t);
  if (i <= 0 || a <= 0 || n.w <= 0 || n.h <= 0) return;
  let o = {
    x: r.left * i,
    y: r.top * a,
    w: i * (1 - r.left - r.right),
    h: a * (1 - r.top - r.bottom),
  };
  if (o.w <= 0 || o.h <= 0) return;
  if (o.x >= 0 && o.y >= 0 && o.x + o.w <= i && o.y + o.h <= a) {
    e.drawImage(t, o.x, o.y, o.w, o.h, n.x, n.y, n.w, n.h);
    return;
  }
  let s = {
      x: J(o.x, 0, i),
      y: J(o.y, 0, a),
      right: J(o.x + o.w, 0, i),
      bottom: J(o.y + o.h, 0, a),
    },
    c = s.right - s.x,
    l = s.bottom - s.y;
  if (c <= 0 || l <= 0) return;
  let u = {
    x: n.x + ((s.x - o.x) / o.w) * n.w,
    y: n.y + ((s.y - o.y) / o.h) * n.h,
    w: (c / o.w) * n.w,
    h: (l / o.h) * n.h,
  };
  e.drawImage(t, s.x, s.y, c, l, u.x, u.y, u.w, u.h);
}
function uf(e) {
  let t = [],
    n = df(e.filter);
  n && t.push(n);
  for (let n of e.effects ?? []) {
    let e = q(n.amount, 1);
    switch (n.kind) {
      case `brightness`:
      case `contrast`:
      case `saturate`:
        t.push(`${n.kind}(${Math.max(0, e)})`);
        break;
      case `saturation`:
        t.push(`saturate(${Math.max(0, e)})`);
        break;
      case `grayscale`:
        t.push(`grayscale(${J(e, 0, 1)})`);
        break;
      case `biLevel`:
        t.push(`grayscale(1) contrast(${Math.max(1, e || 4)})`);
        break;
      case `blur`:
        t.push(`blur(${J(e, 0, 128)}px)`);
    }
  }
  return t.length > 0 ? t.join(` `) : null;
}
function df(e) {
  return e &&
    e.length <= 512 &&
    /^(?:\s*(?:blur\(\d+(?:\.\d+)?px\)|brightness\(\d+(?:\.\d+)?\)|contrast\(\d+(?:\.\d+)?\)|grayscale\(\d+(?:\.\d+)?%?\)|hue-rotate\(-?\d+(?:\.\d+)?deg\)|invert\(\d+(?:\.\d+)?%?\)|opacity\(\d+(?:\.\d+)?%?\)|saturate\(\d+(?:\.\d+)?\)|sepia\(\d+(?:\.\d+)?%?\))\s*)+$/.test(
      e,
    )
    ? e.trim()
    : null;
}
function ff(e, t) {
  (e.beginPath(), e.ellipse(t.x + t.w / 2, t.y + t.h / 2, t.w / 2, t.h / 2, 0, 0, 2 * Math.PI));
}
function pf(e, t, n) {
  let r = t.border,
    i = q(r?.width, 0);
  !r ||
    i <= 0 ||
    ((e.strokeStyle = r.color ?? `#000000`),
    (e.lineWidth = i),
    e.setLineDash(r.dash ?? Xd(r.style, i)),
    t.shapeType === `ellipse` ? (ff(e, n), e.stroke()) : e.strokeRect(n.x, n.y, n.w, n.h));
}
function mf(e, t) {
  (e.beginPath(), e.rect(q(t.x, 0), -1e9, Math.max(0, q(t.w, 0)), 2e9), e.clip());
}
function hf(e, t, n, r, i, a) {
  return n ? (Cd(), e.save(), mf(e, n), _f(e, t, r, i, a), !0) : gf(e, t, r, i, a);
}
function gf(e, t, n, r, i) {
  return n === void 0 && !r && !yf(i) ? !1 : (e.save(), _f(e, t, n, r, i), !0);
}
function _f(e, t, n, r, i) {
  if ((If(e, n), r)) {
    let n = t.x + t.w / 2,
      i = t.y + t.h / 2;
    (e.translate(n, i), e.rotate((r * Math.PI) / 180), e.translate(-n, -i));
  }
  if (yf(i)) {
    let n = i / 100,
      r = t.y + t.h / 2;
    (e.translate(t.x, r), e.scale(n, 1), e.translate(-t.x, -r));
  }
}
function vf(e, t) {
  let n = t.leaderGlyphs;
  if (!n?.glyph) return;
  let r = Math.max(0, Math.floor(n.count ?? 0)),
    i = q(n.advance, 0);
  if (r === 0 || i <= 0) return;
  let a = q(n.x, t.x),
    o = q(n.baselineY, t.baselineY);
  ((e.font = n.font ?? t.font), (e.fillStyle = n.color ?? t.color));
  for (let t = 0; t < r; t++) {
    let s = n.rtl ? r - 1 - t : t;
    e.fillText(n.glyph, a + s * i, o);
  }
}
function yf(e) {
  return e !== void 0 && e !== 100;
}
var bf = /^(.*?\d*\.?\d+px(?:\/\S+)?\s+)(.+)$/,
  xf = /(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|[^,"'])+/g;
function Sf(e, t) {
  let n = bf.exec(e) ?? [``, ``, e],
    r = !1,
    i = (n[2].match(xf) ?? []).map((e) => {
      let n = e.trim(),
        i = /^["']/.test(n) ? n.slice(1, -1).replace(/\\(.)/g, `$1`) : n,
        a = i.toLowerCase(),
        o = t.get(i) ?? [...t].find(([e]) => e.toLowerCase() === a)?.[1];
      return o === void 0 || o === i ? e : ((r = !0), ` "${o.replace(/["\\]/g, `\\$&`)}"`);
    });
  return r ? `${n[1]}${i.join(`,`).trimStart()}` : e;
}
function Cf(e, t) {
  let n = Sf(e.font, t),
    r = e.leaderGlyphs?.font && Sf(e.leaderGlyphs.font, t);
  return n === e.font && r === e.leaderGlyphs?.font
    ? e
    : {
        ...e,
        font: n,
        ...(e.leaderGlyphs ? { leaderGlyphs: { ...e.leaderGlyphs, font: r } } : {}),
      };
}
function wf(e, t) {
  return !t || /\bsmall-caps\b/.test(e)
    ? e
    : e
        .replace(/^(italic|oblique)\s+/, `$1 small-caps `)
        .replace(/^((?!italic|oblique).*)$/, `small-caps $1`);
}
function Tf(e, t, n, r) {
  let i = t?.textFill;
  if (!i) return r;
  if (i.kind === `gradient`) {
    let t = Nd(i.stops, r),
      {
        x1: a,
        y1: o,
        x2: s,
        y2: c,
      } = Pd({ x: n.x, y: n.y, w: Math.max(n.w, 1), h: Math.max(n.h, 1) }, q(i.angle, 90)),
      l = e.createLinearGradient(a, o, s, c);
    for (let e of t) l.addColorStop(e.position, e.color);
    return l;
  }
  return i.kind === `solid` && i.color ? i.color : r;
}
function Ef(e, t) {
  if (!t) return;
  if (t.glow) {
    ((e.shadowColor = t.glow.color ?? `rgba(255, 192, 0, 0.75)`),
      (e.shadowBlur = Math.max(0, q(t.glow.radius, 4))),
      (e.shadowOffsetX = 0),
      (e.shadowOffsetY = 0));
    return;
  }
  let n = t.shadow;
  if (!n) return;
  ((e.shadowColor = n.color ?? `rgba(0, 0, 0, 0.4)`),
    (e.shadowBlur = Math.max(0, q(n.blurRadius, 0))));
  let r = (q(n.direction, 0) * Math.PI) / 180,
    i = q(n.distance, 0);
  ((e.shadowOffsetX = Math.cos(r) * i), (e.shadowOffsetY = Math.sin(r) * i));
}
function Df(e, t, n, r, i, a) {
  let o = i.modernEffects;
  if (!o) return !1;
  let s = Tf(e, o, a, i.color),
    c = o.reflection;
  if (c) {
    e.save();
    let i = a.y + a.h;
    (e.translate(0, 2 * i + q(c.distance, 0)),
      e.scale(1, -1),
      If(e, J(q(c.startOpacity, 0.35), 0, 1)),
      (e.fillStyle = s),
      e.fillText(t, n, r),
      e.restore());
  }
  (Ef(e, o), o.textFill?.kind !== `none` && ((e.fillStyle = s), e.fillText(t, n, r)));
  let l = o.textOutline;
  if (l && !l.noFill) {
    let a = Math.max(0.5, q(l.width, 1));
    ((e.strokeStyle = l.color ?? i.color),
      (e.lineWidth = a),
      e.setLineDash(Xd(l.dash, a)),
      e.strokeText(t, n, r),
      e.setLineDash([]));
  }
  return !0;
}
function Of(e, t, n, r, i) {
  if (!i.textShadow && !i.textOutline) {
    e.fillText(t, n, r);
    return;
  }
  let a = i.size ?? Pf(i.font),
    o = Math.max(0.5, a / 16);
  (i.textShadow === `emboss`
    ? ((e.fillStyle = `rgba(255,255,255,0.5)`),
      e.fillText(t, n + o, r + o),
      (e.fillStyle = `rgba(0,0,0,0.3)`),
      e.fillText(t, n - o, r - o))
    : i.textShadow === `imprint`
      ? ((e.fillStyle = `rgba(255,255,255,0.5)`),
        e.fillText(t, n - o, r - o),
        (e.fillStyle = `rgba(0,0,0,0.3)`),
        e.fillText(t, n + o, r + o))
      : Af(e, i.textShadow, a),
    (e.fillStyle = i.color),
    i.textOutline
      ? ((e.strokeStyle = i.color), (e.lineWidth = o), e.strokeText(t, n, r))
      : e.fillText(t, n, r));
}
function kf(e) {
  return e.textShadow !== void 0 || e.textOutline === !0 || e.modernEffects != null;
}
function Af(e, t, n = 16) {
  t === `shadow` &&
    ((e.shadowColor = `rgba(0,0,0,0.3)`),
    (e.shadowBlur = Math.max(1, n / 8)),
    (e.shadowOffsetX = Math.max(0.5, n / 16)),
    (e.shadowOffsetY = Math.max(0.5, n / 16)));
}
function jf(e, t, n, r, i, a) {
  if (!a.emphasisMark) return;
  let o = [...t];
  if (o.length === 0 || i <= 0) return;
  let s = Nf(a.emphasisMark);
  if (!s) return;
  let c = a.size ?? Pf(a.font),
    l = Math.max(4, c * 0.5),
    u = a.emphasisMark === `underDot` ? r + c * 0.45 : r - c * 0.85,
    d = i / o.length;
  (e.save(),
    (e.font = `${l}px sans-serif`),
    (e.fillStyle = a.color),
    (e.textAlign = `center`),
    (e.textBaseline = `middle`));
  for (let t = 0; t < o.length; t++) /\s/.test(o[t]) || e.fillText(s, n + d * t + d / 2, u);
  e.restore();
}
function Mf(e, t) {
  if (!t.emphasisMark || t.glyphs.length === 0) return;
  let n = Nf(t.emphasisMark);
  if (!n) return;
  let r = /* @__PURE__ */ new Map();
  for (let e of t.glyphs) {
    let t = r.get(e.cluster),
      n = e.x + Math.max(0, e.advance ?? 0);
    t
      ? ((t.minX = Math.min(t.minX, e.x)),
        (t.maxX = Math.max(t.maxX, n)),
        (t.baselineY = Math.max(t.baselineY, e.y)))
      : r.set(e.cluster, { minX: e.x, maxX: n, baselineY: e.y });
  }
  let i = [...r.keys()].sort((e, t) => e - t),
    a = new TextEncoder().encode(t.text),
    o = Math.max(4, t.size * 0.5);
  (e.save(),
    (e.font = `${o}px sans-serif`),
    (e.fillStyle = t.color),
    (e.textAlign = `center`),
    (e.textBaseline = `middle`));
  for (let o = 0; o < i.length; o++) {
    let s = i[o],
      c = i[o + 1] ?? a.length,
      l = new TextDecoder().decode(a.slice(s, c));
    if (!l || /^\s+$/u.test(l)) continue;
    let u = r.get(s);
    if (!u) continue;
    let d = t.size * 0.5,
      f = u.maxX > u.minX ? u.maxX : u.minX + d,
      p = t.emphasisMark === `underDot` ? u.baselineY + t.size * 0.45 : u.baselineY - t.size * 0.85;
    e.fillText(n, (u.minX + f) / 2, p);
  }
  e.restore();
}
function Nf(e) {
  switch (e) {
    case `dot`:
    case `underDot`:
      return `•`;
    case `comma`:
      return `﹅`;
    case `circle`:
      return `○`;
    default:
      return null;
  }
}
function Pf(e) {
  let t = e?.match(/(\d+(?:\.\d+)?)px\b/);
  return t ? Number(t[1]) : 16;
}
function Ff(e) {
  let t = e;
  return typeof t.naturalWidth == `number` && typeof t.naturalHeight == `number`
    ? { width: t.naturalWidth, height: t.naturalHeight }
    : typeof t.videoWidth == `number` && typeof t.videoHeight == `number`
      ? { width: t.videoWidth, height: t.videoHeight }
      : {
          width: typeof t.width == `number` ? t.width : (t.width?.baseVal.value ?? 0),
          height: typeof t.height == `number` ? t.height : (t.height?.baseVal.value ?? 0),
        };
}
function If(e, t) {
  t !== void 0 &&
    (e.globalAlpha = (Number.isFinite(e.globalAlpha) ? e.globalAlpha : 1) * J(t, 0, 1));
}
function q(e, t) {
  return typeof e == `number` && Number.isFinite(e) ? e : t;
}
function J(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function Lf(e, t, n) {
  let r = Rf(e),
    i = Rf(t);
  if (!r || !i) return e;
  let a = (e, t) =>
    Math.round(e + (t - e) * J(n, 0, 1))
      .toString(16)
      .padStart(2, `0`);
  return `#${a(r.r, i.r)}${a(r.g, i.g)}${a(r.b, i.b)}`;
}
function Rf(e) {
  let t = e.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!t) return null;
  let n = t[1].length === 3 ? [...t[1]].map((e) => e + e).join(``) : t[1];
  return {
    r: Number.parseInt(n.slice(0, 2), 16),
    g: Number.parseInt(n.slice(2, 4), 16),
    b: Number.parseInt(n.slice(4, 6), 16),
  };
}
function zf(e) {
  let t = e.kind;
  return /* @__PURE__ */ Error(`[canvasBackend] unsupported display primitive kind: ${String(t)}`);
}
var Bf = -(2n ** 63n),
  Vf = 64,
  Hf = 1e7,
  Uf = BigInt(2 ** 53 - 1),
  Wf = BigInt(-(2 ** 53 - 1)),
  Gf = 0,
  Kf = 1,
  qf = 2,
  Jf = 3,
  Yf = 4,
  Xf = 5,
  Zf = 6,
  Qf = 7,
  $f = 8,
  ep = 9,
  tp = 1,
  np = 2,
  rp = class extends Error {
    constructor(e, t) {
      (super(`FrameDelta: ${t}`),
        K(this, `code`),
        (this.name = `FrameDeltaError`),
        (this.code = e));
    }
  },
  ip = /* @__PURE__ */ new WeakMap();
function ap(e) {
  let t = ip.get(e);
  if (!t) {
    t = /* @__PURE__ */ new Map();
    for (let n = 0; n < e.pages.length; n++) t.set(e.pages[n].pageId, n);
    ip.set(e, t);
  }
  return t;
}
function op(e) {
  let t = sp(e),
    n = t.next();
  for (; !n.done;) n = t.next();
  return n.value;
}
function* sp(e) {
  let t = e instanceof Uint8Array ? e : new Uint8Array(e);
  t.byteOffset % 8 != 0 && (t = t.slice());
  let n = new Lp(t);
  (n.requireLength(80, `fixed header`),
    (n.u8(0) !== 70 || n.u8(1) !== 68 || n.u8(2) !== 86 || n.u8(3) !== 49) && X(`bad magic`));
  let r = n.u16(4);
  if (r !== 1) throw new rp(`unsupported-version`, `unsupported protocol version ${r}`);
  (n.u16(6) !== 80 && X(`invalid v1 header length`),
    n.u32(8) !== t.byteLength && X(`declared total length does not match buffer`));
  let i = n.u32(12);
  i & -2 && X(`unknown frame flags 0x${i.toString(16)}`);
  let a = !!(i & 1),
    o = n.safeU64(16, `document epoch`),
    s = n.safeU64(24, `layout epoch`),
    c = n.safeU64(32, `frame number`),
    l = n.safeU64(40, `base frame number`);
  (a && l !== 0 && X(`full frame must have base epoch zero`),
    !a && l === 0 && X(`delta frame requires a nonzero base epoch`));
  let u = n.u32(48),
    d = n.u32(52),
    f = n.u32(56),
    p = n.u32(60),
    m = n.u32(64),
    h = n.u32(68),
    g = n.u32(72),
    _ = g === 0 ? void 0 : g;
  (n.u32(76) !== 0 && X(`reserved header bytes must be zero`),
    f !== 80 && X(`invalid operation table offset`),
    Y(f, zp(d, 48, `operation table`), `operation table`) !== p &&
      X(`operation table/string table are not contiguous`));
  let v = Y(p, m, `string table`);
  ((v > h || h > t.byteLength) && X(`string/data section bounds are invalid`),
    h % 8 != 0 && X(`data section is not 8-byte aligned`));
  let y = yield* Dp(n, p, v),
    b = [],
    ee = /* @__PURE__ */ new Set();
  for (let e = 0; e < d; e++) {
    let r = f + e * 48,
      i = n.u8(r);
    i !== 1 && i !== 2 && i !== 3 && i !== 4 && i !== 5 && i !== 6 && X(`unknown page opcode ${i}`);
    for (let e = 1; e < 4; e++) n.u8(r + e) !== 0 && X(`page operation reserved bytes are nonzero`);
    let a = i === 5 ? 44 : 40;
    for (let e = a; e < 48; e++) n.u8(r + e) !== 0 && X(`page operation tail is nonzero`);
    let o = i === 5 ? n.u32(r + 40) : 0,
      s = n.u32(r + 4),
      c = n.u64(r + 8),
      l = n.u64(r + 16),
      d = n.u32(r + 24),
      p = n.u32(r + 28),
      m = n.u32(r + 32),
      g = n.u32(r + 36),
      _ = 0;
    if (
      (c === 0n && X(`page id zero is reserved`),
      ee.has(c) && X(`duplicate page operation for id ${c}`),
      ee.add(c),
      i === 2 || i === 3)
    )
      (d || p || m || g) && X(`remove/move operation carries an unexpected payload`);
    else if (i === 6)
      (p !== 0 && X(`page shift range reserved word is nonzero`),
        (d === 0 || s + d > u) && X(`page shift range exceeds final page count`),
        l === 0n && X(`page shift range salt is zero`),
        (_ = n.safeI64(r + 32, `page shift range delta`)),
        _ === 0 && X(`page shift range delta is zero`));
    else if (i === 1) {
      (s >= u && X(`upsert page index exceeds final page count`),
        (p < h || p % 8 != 0) && X(`primitive id array has an invalid offset/alignment`));
      let e = Y(p, zp(d, 8, `primitive id array`), `primitive id array`),
        n = Y(m, g, `page payload`);
      (e > t.byteLength || m < e || n > t.byteLength || g === 0) &&
        X(`page payload bounds are invalid`);
    } else {
      s >= u && X(`position patch page index exceeds final page count`);
      let e = Y(m, g, `position patch payload`);
      (d > Hf || p !== 0 || m < h || m % 8 != 0 || g < 8 || e > t.byteLength) &&
        X(`position patch payload bounds are invalid`);
    }
    (b.push({
      opcode: i,
      pageIndex: s,
      pageId: c,
      fingerprint: l,
      primitiveCount: d,
      primitiveIdsOffset: p,
      payloadOffset: m,
      payloadLength: g,
      anchorCount: o,
      rangeDelta: _,
    }),
      e % 32 == 31 && (yield));
  }
  (a && b.some((e) => e.opcode !== 1) && X(`full frame may contain only page upserts`),
    Op(n, b, v, h));
  let te = (e) => {
      if (e.opcode === 2) return { kind: `remove`, pageIndex: e.pageIndex, pageId: e.pageId };
      if (e.opcode === 3)
        return (
          e.pageIndex >= u && X(`move page index exceeds final page count`),
          { kind: `move`, pageIndex: e.pageIndex, pageId: e.pageId, fingerprint: e.fingerprint }
        );
      if (e.opcode === 4)
        return {
          kind: `patch-positions`,
          pageIndex: e.pageIndex,
          pageId: e.pageId,
          fingerprint: e.fingerprint,
          patches: jp(n, e),
        };
      if (e.opcode === 5)
        return {
          kind: `shift-positions`,
          pageIndex: e.pageIndex,
          pageId: e.pageId,
          fingerprint: e.fingerprint,
          ...kp(n, e),
        };
      if (e.opcode === 6)
        return {
          kind: `shift-range`,
          pageIndex: e.pageIndex,
          pageId: e.pageId,
          count: e.primitiveCount,
          delta: e.rangeDelta,
          salt: e.fingerprint,
        };
      let r = e.payloadOffset + e.payloadLength,
        i = new Ip(n, y, e.payloadOffset, r),
        a = i.value(0);
      (i.offset !== r && X(`page payload has trailing bytes`),
        Rp(a, e.pageIndex, e.primitiveCount));
      let o = t.byteOffset + e.primitiveIdsOffset;
      o % 8 != 0 && X(`primitive id array is not host-view aligned`);
      let s = new BigUint64Array(t.buffer, o, e.primitiveCount),
        c = /* @__PURE__ */ new Set();
      for (let e of s)
        ((e === 0n || c.has(e)) && X(`primitive id array contains zero or duplicate ids`),
          c.add(e));
      return {
        kind: `upsert`,
        pageIndex: e.pageIndex,
        pageId: e.pageId,
        fingerprint: e.fingerprint,
        primitiveIds: s,
        page: a,
      };
    },
    x = [];
  for (let e of b) (x.push(te(e)), yield);
  return (
    a && x.length !== u && X(`full frame does not define every page`),
    cp(x, u),
    {
      protocolVersion: 1,
      full: a,
      docEpoch: o,
      layoutEpoch: s,
      frameEpoch: c,
      baseFrameEpoch: l,
      pageCount: u,
      contractVersion: _,
      operations: x,
      bytes: t,
    }
  );
}
function cp(e, t) {
  let n = e.filter((e) => e.kind === `shift-range`);
  if (n.length === 0) return;
  n.length > 1 && n.sort((e, t) => e.pageIndex - t.pageIndex);
  let r = 0;
  for (let e of n)
    ((!Number.isSafeInteger(e.pageIndex) ||
      e.pageIndex < 0 ||
      !Number.isSafeInteger(e.count) ||
      e.count < 1 ||
      e.pageIndex + e.count > t) &&
      X(`page shift range exceeds final page count`),
      (Number.isSafeInteger(e.delta) && e.delta !== 0) ||
        X(`page shift range delta is zero or unsafe`),
      e.salt === 0n && X(`page shift range salt is zero`),
      e.pageId === 0n && X(`page id zero is reserved`),
      e.pageIndex < r && X(`page shift ranges overlap`),
      (r = e.pageIndex + e.count));
  for (let t of e) {
    if (t.kind === `shift-range`) continue;
    let e = 0,
      r = n.length;
    for (; e < r;) {
      let i = (e + r) >>> 1;
      n[i].pageIndex <= t.pageIndex ? (e = i + 1) : (r = i);
    }
    let i = n[e - 1];
    i &&
      t.pageIndex < i.pageIndex + i.count &&
      X(`page shift range overlaps another page operation`);
  }
}
function lp(e, t) {
  return up(e, t, !1);
}
function up(e, t, n, r = !0) {
  if (e && t.frameEpoch <= e.frameEpoch)
    throw new rp(
      `stale-frame`,
      `frame ${t.frameEpoch} is not newer than applied frame ${e.frameEpoch}`,
    );
  if (!t.full && (!e || t.baseFrameEpoch !== e.frameEpoch))
    throw new rp(
      `base-mismatch`,
      `delta base ${t.baseFrameEpoch} does not match applied frame ${e?.frameEpoch ?? 0}`,
    );
  if (e && t.docEpoch < e.docEpoch) throw new rp(`stale-frame`, `document epoch moved backwards`);
  if (e && t.layoutEpoch < e.layoutEpoch)
    throw new rp(`stale-frame`, `layout epoch moved backwards`);
  let i =
      !t.full &&
      e &&
      t.pageCount === e.pages.length &&
      t.operations.every((e) => e.kind !== `remove` && e.kind !== `move`)
        ? ap(e)
        : void 0,
    a = i !== void 0 && t.operations.every((e) => i.get(e.pageId) === e.pageIndex);
  (!a &&
    t.operations.some((e) => e.kind === `shift-range`) &&
    X(`page shift range requires an index-stable frame`),
    cp(t.operations, t.pageCount));
  let o, s, c;
  if (a && r) ((o = e.pages.slice()), (s = e.displayList.pages.slice()));
  else {
    if (((c = /* @__PURE__ */ new Map()), !t.full && e)) for (let t of e.pages) c.set(t.pageId, t);
    ((o = []), (s = []));
  }
  let l = /* @__PURE__ */ new Set(),
    u = /* @__PURE__ */ new Set();
  for (let r of t.operations) {
    let t = r.kind === `shift-range` ? r.count : 1;
    for (let i = 0; i < t; i++) {
      let t = r.pageIndex + i,
        a = r.kind === `shift-range` ? e.pages[t].pageId : r.pageId,
        d = dp(e, c ? c.get(a) : o[t], r, n, l, u);
      c ? (d ? c.set(a, d) : c.delete(a)) : ((o[t] = d), (s[t] = d.page));
    }
  }
  if (c) {
    if (t.full && e) for (let t of e.pages) c.has(t.pageId) || u.add(t.pageId);
    (c.size !== t.pageCount && X(`applied page count does not match frame header`),
      (o = [...c.values()].sort((e, t) => e.pageIndex - t.pageIndex)));
    let n = /* @__PURE__ */ new Set();
    for (let e = 0; e < o.length; e++) {
      let t = o[e];
      ((t.pageIndex !== e || t.page.pageIndex !== e) &&
        X(`applied pages are not a contiguous zero-based sequence`),
        n.has(t.pageId) && X(`duplicate retained page id ${t.pageId}`),
        n.add(t.pageId));
    }
    s = o.map((e) => e.page);
  }
  let d = {
      ...(t.contractVersion === void 0 ? {} : { contractVersion: t.contractVersion }),
      pages: s,
    },
    f = {
      protocolVersion: 1,
      docEpoch: t.docEpoch,
      layoutEpoch: t.layoutEpoch,
      frameEpoch: t.frameEpoch,
      contractVersion: t.contractVersion,
      pages: o,
      damagedPageIds: l,
      removedPageIds: u,
      displayList: d,
    };
  return (a && ip.set(f, i), f);
}
function dp(e, t, n, r, i, a) {
  if (n.kind === `remove`) {
    (t || X(`remove references unknown page ${n.pageId}`), a.add(n.pageId));
    return;
  }
  if (n.kind === `move`)
    return (
      t || X(`move references unknown page ${n.pageId}`),
      t.fingerprint !== n.fingerprint && X(`move fingerprint differs for page ${n.pageId}`),
      {
        ...t,
        pageIndex: n.pageIndex,
        page: t.page.pageIndex === n.pageIndex ? t.page : { ...t.page, pageIndex: n.pageIndex },
      }
    );
  if (n.kind === `patch-positions`)
    return (
      t || X(`position patch references unknown page ${n.pageId}`),
      {
        ...t,
        pageIndex: n.pageIndex,
        fingerprint: n.fingerprint,
        page: Mp(t.page, t.primitiveIds, n.patches, n.pageIndex),
      }
    );
  if (n.kind === `shift-positions` || n.kind === `shift-range`) {
    t || X(`position shift references unknown page ${n.pageId}`);
    let e = n.kind === `shift-range`,
      i = e ? t.pageIndex : n.pageIndex,
      a = e
        ? {
            runs:
              t.page.primitives.length === 0
                ? []
                : [{ start: 0, count: t.page.primitives.length, changedMask: 159, delta: n.delta }],
            anchors: [],
            ...(t.page.positionSpan === void 0 ? {} : { spanDelta: n.delta }),
          }
        : n;
    return {
      ...t,
      pageIndex: i,
      fingerprint: e ? BigInt.asUintN(64, t.fingerprint ^ n.salt) : n.fingerprint,
      page: r ? Tp(t.page, a, i) : Np(t.page, a, i),
    };
  }
  let o = e?.pages[n.pageIndex];
  return o?.pageId === n.pageId &&
    o.fingerprint === n.fingerprint &&
    o.primitiveIds.length === n.primitiveIds.length &&
    o.primitiveIds.every((e, t) => e === n.primitiveIds[t])
    ? o
    : (i.add(n.pageId),
      {
        pageIndex: n.pageIndex,
        pageId: n.pageId,
        fingerprint: n.fingerprint,
        primitiveIds: n.primitiveIds.slice(),
        page: n.page,
      });
}
var fp = `__betterofficePageRevision`,
  pp = /* @__PURE__ */ new WeakMap();
function mp(e) {
  return e[fp] ?? 0;
}
function hp(e) {
  Object.defineProperty(e, fp, {
    value: mp(e) + 1,
    enumerable: !1,
    configurable: !0,
    writable: !0,
  });
}
var gp = `__betterofficeNoteAnchorRevision`;
function _p(e) {
  return e[gp] ?? 0;
}
var vp = `__betterofficePageShiftLog`,
  yp = 64;
function bp(e) {
  return e[vp] ?? [];
}
function xp(e, t) {
  let n = bp(e);
  (n.push({
    revision: mp(e),
    shift: {
      runs: t.runs,
      anchors: t.anchors,
      ...(t.spanDelta === void 0 ? {} : { spanDelta: t.spanDelta }),
    },
  }),
    n.length > yp && n.splice(0, n.length - yp),
    Object.defineProperty(e, vp, { value: n, enumerable: !1, configurable: !0, writable: !0 }));
}
function Sp(e, t) {
  let n = e.noteAreas?.[t.area]?.notes?.[t.note];
  return (n || X(`note anchor shift references an unknown note`), n);
}
function Cp(e, t) {
  (t.start === null ? delete e.anchorDocStart : (e.anchorDocStart = t.start),
    t.end === null ? delete e.anchorDocEnd : (e.anchorDocEnd = t.end));
}
function wp(e, t) {
  if (t === void 0) return;
  Number.isSafeInteger(t) || X(`position span delta is unsafe`);
  let n = e.positionSpan;
  n || X(`position span shift requires retained positionSpan`);
  let [r, i] = n;
  return (
    (Number.isSafeInteger(r) &&
      Number.isSafeInteger(i) &&
      Number.isSafeInteger(r + t) &&
      Number.isSafeInteger(i + t)) ||
      X(`position span shift overflows positionSpan`),
    [r + t, i + t]
  );
}
function Tp(e, t, n) {
  let { runs: r } = t,
    i = wp(e, t.spanDelta),
    a = t.anchors.map((t) => Sp(e, t)),
    o = 0,
    s = 0,
    c = (e) => {
      for (let t of e) {
        for (; s < r.length && r[s].start + r[s].count <= o;) s += 1;
        let e = r[s];
        (e && o >= e.start && o < e.start + e.count && Ep(t, e.changedMask, e.delta), (o += 1));
      }
    };
  c(e.primitives);
  for (let t of e.noteAreas ?? []) (c(t.separatorPrimitives ?? []), c(t.primitives ?? []));
  return (
    e.header && c(e.header.primitives),
    e.footer && c(e.footer.primitives),
    r.some((e) => e.start + e.count > o) &&
      X(`position shift range exceeds retained primitive count`),
    t.anchors.forEach((e, t) => Cp(a[t], e)),
    i && (e.positionSpan = i),
    t.anchors.length > 0 &&
      Object.defineProperty(e, gp, {
        value: _p(e) + 1,
        enumerable: !1,
        configurable: !0,
        writable: !0,
      }),
    hp(e),
    xp(e, t),
    e.pageIndex === n ? e : { ...e, pageIndex: n }
  );
}
function Ep(e, t, n) {
  let r = !!(t & 128),
    i = (i, a) => {
      if ((t & i) === 0) return;
      let o = e[a];
      if (r && o === void 0) return;
      typeof o != `number` && X(`position shift requires retained ${a}`);
      let s = o + n;
      (Number.isSafeInteger(s) || X(`position shift overflows ${a}`), (e[a] = s));
    };
  (i(1, `docStart`),
    i(2, `docEnd`),
    i(4, `fragmentDocStart`),
    i(8, `fragmentDocEnd`),
    t & 16 &&
      !(r && e.inlineSdtWidget === void 0) &&
      ((e.inlineSdtWidget && Number.isSafeInteger(e.inlineSdtWidget.pos + n)) ||
        X(`position shift requires retained inline widget metadata`),
      (e.inlineSdtWidget.pos += n)));
}
function* Dp(e, t, n) {
  let r = t;
  r + 4 > n && X(`truncated string table count`);
  let i = e.u32(r);
  ((r += 4), i > Hf && X(`string table count exceeds decoder limit`));
  let a = new TextDecoder(`utf-8`, { fatal: !0 }),
    o = [];
  for (let t = 0; t < i; t++) {
    r + 4 > n && X(`truncated string length`);
    let i = e.u32(r);
    r += 4;
    let s = Y(r, i, `string bytes`);
    s > n && X(`string exceeds string table bounds`);
    try {
      o.push(a.decode(e.bytes.subarray(r, s)));
    } catch {
      X(`string table contains invalid UTF-8`);
    }
    ((r = s), t % 64 == 63 && (yield));
  }
  return (r !== n && X(`string table length/count mismatch`), o);
}
function Op(e, t, n, r) {
  let i = [];
  for (let e of t)
    e.opcode === 1
      ? (e.primitiveCount > 0 &&
          i.push({ start: e.primitiveIdsOffset, end: e.primitiveIdsOffset + e.primitiveCount * 8 }),
        i.push({ start: e.payloadOffset, end: e.payloadOffset + e.payloadLength }))
      : (e.opcode === 4 || e.opcode === 5) &&
        i.push({ start: e.payloadOffset, end: e.payloadOffset + e.payloadLength });
  (i.sort((e, t) => e.start - t.start || e.end - t.end), Ap(e, n, r));
  let a = r;
  for (let t of i) (t.start < a && X(`data regions overlap`), Ap(e, a, t.start), (a = t.end));
  a !== e.bytes.byteLength && X(`data section has trailing bytes`);
}
function kp(e, t) {
  let n = t.payloadOffset,
    r = t.payloadOffset + t.payloadLength,
    i = (e, t) => {
      let i = Y(n, e, t);
      i > r && X(`truncated ${t}`);
      let a = n;
      return ((n = i), a);
    },
    a = e.u32(i(4, `position shift run count`)),
    o = e.u32(i(4, `position shift flags`));
  ((a !== t.primitiveCount || (a + t.anchorCount === 0 && !(o & 1)) || a > Hf) &&
    X(`position shift run count mismatch`),
    o & -2 && X(`position shift flags are invalid`));
  let s = o & 1 ? e.safeI64(i(8, `position span delta`), `position span delta`) : void 0;
  s === 0 && X(`position span delta is zero`);
  let c = [],
    l = 0;
  for (let t = 0; t < a; t++) {
    let t = e.u32(i(4, `position shift start`)),
      r = e.u32(i(4, `position shift count`)),
      a = e.u8(i(1, `position shift changed mask`));
    i(7, `position shift reserved bytes`);
    for (let t = n - 7; t < n; t++) e.u8(t) !== 0 && X(`position shift reserved bytes are nonzero`);
    let o = e.safeI64(i(8, `position shift delta`), `position shift delta`),
      s = Y(t, r, `position shift range`);
    ((r === 0 || t < l || !(a & 31) || a & -160 || o === 0) && X(`position shift run is invalid`),
      (l = s),
      c.push({ start: t, count: r, changedMask: a, delta: o }));
  }
  let u = [];
  if (t.anchorCount > 0) {
    let n = e.u32(i(4, `note anchor count`));
    ((n !== t.anchorCount || n > Hf) && X(`note anchor count mismatch`),
      e.u32(i(4, `note anchor reserved word`)) !== 0 && X(`note anchor reserved word is nonzero`));
    let r = (t) => {
      let n = i(8, t);
      return e.i64(n) === Bf ? null : e.safeI64(n, t);
    };
    for (let t = 0; t < n; t++) {
      let t = e.u32(i(4, `note anchor area`)),
        n = e.u32(i(4, `note anchor note`)),
        a = r(`note anchor start`),
        o = r(`note anchor end`),
        s = u.at(-1);
      (s &&
        (t < s.area || (t === s.area && n <= s.note)) &&
        X(`note anchors are not in strictly increasing order`),
        u.push({ area: t, note: n, start: a, end: o }));
    }
  }
  return (
    n !== r && X(`position shift byte length/count mismatch`),
    { runs: c, anchors: u, ...(s === void 0 ? {} : { spanDelta: s }) }
  );
}
function Ap(e, t, n) {
  for (let r = t; r < n; r++) e.u8(r) !== 0 && X(`alignment padding is nonzero`);
}
function jp(e, t) {
  let n = t.payloadOffset,
    r = t.payloadOffset + t.payloadLength,
    i = (e, t) => {
      let i = Y(n, e, t);
      i > r && X(`truncated ${t}`);
      let a = n;
      return ((n = i), a);
    },
    a = e.u32(i(4, `position patch count`));
  (a !== t.primitiveCount && X(`position patch count mismatch`),
    (a === 0 || a > Hf) && X(`invalid position patch count`),
    e.u32(i(4, `position patch reserved word`)) !== 0 &&
      X(`position patch reserved word is nonzero`));
  let o = /* @__PURE__ */ new Set(),
    s = [],
    c = [
      [1, `docStart`],
      [2, `docEnd`],
      [4, `fragmentDocStart`],
      [8, `fragmentDocEnd`],
      [16, `inlineWidgetPos`],
    ];
  for (let t = 0; t < a; t++) {
    let t = e.u64(i(8, `position patch primitive id`));
    ((t === 0n || o.has(t)) && X(`position patch carries an invalid or duplicate primitive id`),
      o.add(t));
    let n = e.u8(i(1, `position patch changed mask`)),
      r = e.u8(i(1, `position patch present mask`));
    ((n === 0 || n & -32) && X(`position patch changed mask is invalid`),
      (r & ~n) !== 0 && X(`position patch present mask is not a subset of changed fields`),
      e.u16(i(2, `position patch reserved bytes`)) !== 0 &&
        X(`position patch reserved bytes are nonzero`));
    let a = { primitiveId: t };
    for (let [t, o] of c)
      (n & t) !== 0 && (a[o] = (r & t) === 0 ? null : e.safeI64(i(8, `position patch ${o}`), o));
    s.push(a);
  }
  return (n !== r && X(`position patch byte length/count mismatch`), s);
}
function Mp(e, t, n, r) {
  let i = /* @__PURE__ */ new Map();
  for (let e of n)
    (i.has(e.primitiveId) && X(`duplicate position patch ${e.primitiveId}`),
      i.set(e.primitiveId, e));
  let a = 0,
    o = (e) =>
      e.map((e) => {
        a >= t.length && X(`retained primitive id array is shorter than its page`);
        let n = t[a++],
          r = i.get(n);
        return r ? (i.delete(n), Fp(e, r)) : e;
      }),
    s = o(e.primitives),
    c = e.noteAreas?.map((e) => ({
      ...e,
      ...(e.separatorPrimitives ? { separatorPrimitives: o(e.separatorPrimitives) } : {}),
      ...(e.primitives ? { primitives: o(e.primitives) } : {}),
    })),
    l = e.header ? { ...e.header, primitives: o(e.header.primitives) } : void 0,
    u = e.footer ? { ...e.footer, primitives: o(e.footer.primitives) } : void 0;
  return (
    a !== t.length && X(`retained primitive id array is longer than its page`),
    i.size !== 0 && X(`position patch references an unknown primitive id`),
    {
      ...e,
      pageIndex: r,
      primitives: s,
      ...(c ? { noteAreas: c } : {}),
      ...(l ? { header: l } : {}),
      ...(u ? { footer: u } : {}),
    }
  );
}
function Np(e, t, n) {
  let { runs: r } = t,
    i = wp(e, t.spanDelta),
    a = 0,
    o = 0,
    s = (e) =>
      e.map((e) => {
        for (; o < r.length && r[o].start + r[o].count <= a;) o += 1;
        let t = r[o],
          n = t && a >= t.start && a < t.start + t.count ? Pp(e, t.changedMask, t.delta) : e;
        return ((a += 1), n);
      }),
    c = s(e.primitives),
    l = e.noteAreas?.map((e) => ({
      ...e,
      ...(e.separatorPrimitives ? { separatorPrimitives: s(e.separatorPrimitives) } : {}),
      ...(e.primitives ? { primitives: s(e.primitives) } : {}),
    })),
    u = e.header ? { ...e.header, primitives: s(e.header.primitives) } : void 0,
    d = e.footer ? { ...e.footer, primitives: s(e.footer.primitives) } : void 0;
  r.some((e) => e.start + e.count > a) &&
    X(`position shift range exceeds retained primitive count`);
  let f = t.anchors.map((t) => Sp(e, t)),
    p = /* @__PURE__ */ new Set();
  t.anchors.forEach((e, t) => {
    let n = l[e.area];
    (p.has(e.area) || (n.notes = n.notes.slice()), p.add(e.area));
    let r = { ...f[t] };
    (Cp(r, e), (n.notes[e.note] = r));
  });
  let m = {
    ...e,
    pageIndex: n,
    ...(i ? { positionSpan: i } : {}),
    primitives: c,
    ...(l ? { noteAreas: l } : {}),
    ...(u ? { header: u } : {}),
    ...(d ? { footer: d } : {}),
  };
  if (
    (Object.defineProperties(m, {
      [fp]: { value: mp(e) + 1, enumerable: !1, configurable: !0, writable: !0 },
      [gp]: {
        value: _p(e) + +(t.anchors.length > 0),
        enumerable: !1,
        configurable: !0,
        writable: !0,
      },
      [vp]: { value: bp(e).slice(), enumerable: !1, configurable: !0, writable: !0 },
    }),
    xp(m, t),
    n === e.pageIndex && t.anchors.length === 0)
  ) {
    let t = pp.get(e) ?? {};
    (pp.set(e, t), pp.set(m, t));
  }
  return m;
}
function Pp(e, t, n) {
  let r = { ...e },
    i = !!(t & 128),
    a = (e, a) => {
      if ((t & e) === 0) return;
      let o = r[a];
      if (i && o === void 0) return;
      typeof o != `number` && X(`position shift requires retained ${a}`);
      let s = o + n;
      (Number.isSafeInteger(s) || X(`position shift overflows ${a}`), (r[a] = s));
    };
  return (
    a(1, `docStart`),
    a(2, `docEnd`),
    a(4, `fragmentDocStart`),
    a(8, `fragmentDocEnd`),
    t & 16 &&
      !(i && r.inlineSdtWidget === void 0) &&
      ((r.inlineSdtWidget && Number.isSafeInteger(r.inlineSdtWidget.pos + n)) ||
        X(`position shift requires retained inline widget metadata`),
      (r.inlineSdtWidget = { ...r.inlineSdtWidget, pos: r.inlineSdtWidget.pos + n })),
    r
  );
}
function Fp(e, t) {
  let n = { ...e },
    r = (e, t) => {
      t === null ? delete n[e] : (n[e] = t);
    };
  return (
    t.docStart !== void 0 && r(`docStart`, t.docStart),
    t.docEnd !== void 0 && r(`docEnd`, t.docEnd),
    t.fragmentDocStart !== void 0 && r(`fragmentDocStart`, t.fragmentDocStart),
    t.fragmentDocEnd !== void 0 && r(`fragmentDocEnd`, t.fragmentDocEnd),
    t.inlineWidgetPos !== void 0 &&
      ((t.inlineWidgetPos !== null && n.inlineSdtWidget) ||
        X(`inline widget position patch requires retained widget metadata`),
      (n.inlineSdtWidget = { ...n.inlineSdtWidget, pos: t.inlineWidgetPos })),
    n
  );
}
var Ip = class {
    constructor(e, t, n, r) {
      (K(this, `reader`, e),
        K(this, `strings`, t),
        K(this, `end`, r),
        K(this, `offset`),
        (this.offset = n));
    }
    value(e) {
      e > Vf && X(`typed value nesting exceeds decoder limit`);
      let t = this.readU8(`value tag`);
      switch (t) {
        case Gf:
          return null;
        case Kf:
          return !1;
        case qf:
          return !0;
        case Jf:
          return this.safeInteger(this.readI64(`i64 value`), `signed value`);
        case Yf:
          return this.safeInteger(this.readU64(`u64 value`), `unsigned value`);
        case Xf: {
          let e = this.readF64(`f64 value`);
          return (Number.isFinite(e) || X(`non-finite f64 value`), e);
        }
        case Zf:
          return this.string(this.readU32(`string id`));
        case Qf: {
          let t = this.readU32(`array byte length`),
            n = this.readU32(`array item count`);
          n > Hf && X(`array item count exceeds decoder limit`);
          let r = Y(this.offset, t, `array payload`);
          r > this.end && X(`array payload exceeds parent bounds`);
          let i = [];
          for (let t = 0; t < n; t++) i.push(this.value(e + 1));
          return (this.offset !== r && X(`array byte length/count mismatch`), i);
        }
        case $f: {
          let t = this.readU32(`object byte length`),
            n = this.readU32(`object field count`);
          n > Hf && X(`object field count exceeds decoder limit`);
          let r = Y(this.offset, t, `object payload`);
          r > this.end && X(`object payload exceeds parent bounds`);
          let i = {};
          for (let t = 0; t < n; t++) {
            let t = this.string(this.readU32(`object key id`));
            (Object.prototype.hasOwnProperty.call(i, t) && X(`duplicate object key ${t}`),
              t in Object.prototype
                ? Object.defineProperty(i, t, {
                    value: this.value(e + 1),
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                  })
                : (i[t] = this.value(e + 1)));
          }
          return (this.offset !== r && X(`object byte length/count mismatch`), i);
        }
        case ep: {
          let e = this.readU32(`glyph array byte length`),
            t = this.readU32(`glyph array item count`);
          t > Hf && X(`glyph array item count exceeds decoder limit`);
          let n = Y(this.offset, e, `glyph array payload`);
          n > this.end && X(`glyph array payload exceeds parent bounds`);
          let r = [];
          for (let e = 0; e < t; e++) {
            let e = this.readU32(`glyph id`),
              t = this.finiteF64(`glyph x`),
              n = this.finiteF64(`glyph y`),
              i = this.readU32(`glyph cluster`),
              a = this.finiteF64(`glyph advance`),
              o = this.readU8(`glyph flags`);
            o & -4 && X(`glyph flags contain unknown bits`);
            let s = { id: e, x: t, y: n, cluster: i, advance: a };
            ((o & tp) !== 0 &&
              (s.logicalOrder = this.safeInteger(
                this.readU64(`glyph logical order`),
                `glyph logical order`,
              )),
              (o & np) !== 0 && (s.bidiLevel = this.readU8(`glyph bidi level`)),
              r.push(s));
          }
          return (this.offset !== n && X(`glyph array byte length/count mismatch`), r);
        }
        default:
          X(`unknown typed value opcode ${t}`);
      }
    }
    string(e) {
      let t = this.strings[e];
      return (t === void 0 && X(`string id ${e} is out of bounds`), t);
    }
    safeInteger(e, t) {
      return ((e < Wf || e > Uf) && X(`${t} exceeds JavaScript safe-integer range`), Number(e));
    }
    require(e, t) {
      let n = Y(this.offset, e, t);
      n > this.end && X(`truncated ${t}`);
      let r = this.offset;
      return ((this.offset = n), r);
    }
    readU8(e) {
      return this.reader.u8(this.require(1, e));
    }
    readU32(e) {
      return this.reader.u32(this.require(4, e));
    }
    readU64(e) {
      return this.reader.u64(this.require(8, e));
    }
    readI64(e) {
      return this.reader.i64(this.require(8, e));
    }
    readF64(e) {
      return this.reader.f64(this.require(8, e));
    }
    finiteF64(e) {
      let t = this.readF64(e);
      return (Number.isFinite(t) || X(`non-finite ${e}`), t);
    }
  },
  Lp = class {
    constructor(e) {
      (K(this, `bytes`, e),
        K(this, `view`),
        (this.view = new DataView(e.buffer, e.byteOffset, e.byteLength)));
    }
    requireLength(e, t) {
      this.bytes.byteLength < e && X(`truncated ${t}`);
    }
    u8(e) {
      return (this.bounds(e, 1), this.view.getUint8(e));
    }
    u16(e) {
      return (this.bounds(e, 2), this.view.getUint16(e, !0));
    }
    u32(e) {
      return (this.bounds(e, 4), this.view.getUint32(e, !0));
    }
    u64(e) {
      return (this.bounds(e, 8), this.view.getBigUint64(e, !0));
    }
    i64(e) {
      return (this.bounds(e, 8), this.view.getBigInt64(e, !0));
    }
    f64(e) {
      return (this.bounds(e, 8), this.view.getFloat64(e, !0));
    }
    safeU64(e, t) {
      let n = this.u64(e);
      return (n > Uf && X(`${t} exceeds JavaScript safe-integer range`), Number(n));
    }
    safeI64(e, t) {
      let n = this.i64(e);
      return ((n < Wf || n > Uf) && X(`${t} exceeds JavaScript safe-integer range`), Number(n));
    }
    bounds(e, t) {
      (e < 0 || e + t > this.bytes.byteLength) && X(`read exceeds frame bounds`);
    }
  };
function Rp(e, t, n) {
  ((!e || typeof e != `object` || Array.isArray(e)) && X(`page payload is not an object`),
    e.pageIndex !== t && X(`page payload/index operation mismatch`),
    (!Number.isFinite(e.width) || e.width < 0 || !Number.isFinite(e.height) || e.height < 0) &&
      X(`page dimensions are invalid`),
    Array.isArray(e.primitives) || X(`page primitives are not an array`));
  let r = e.watermarkPrimitiveCount ?? 0;
  (!Number.isSafeInteger(r) || r < 0 || r > e.primitives.length) &&
    X(`watermark primitive count is invalid`);
  let i = e.primitives.length;
  for (let t of e.noteAreas ?? [])
    ((Array.isArray(t.separatorPrimitives ?? []) && Array.isArray(t.primitives ?? [])) ||
      X(`note primitive collections are invalid`),
      (i += (t.separatorPrimitives?.length ?? 0) + (t.primitives?.length ?? 0)));
  for (let t of [e.header, e.footer])
    (t && !Array.isArray(t.primitives) && X(`header/footer primitives are invalid`),
      (i += t?.primitives.length ?? 0));
  i !== n && X(`primitive id count does not match decoded page`);
}
function Y(e, t, n) {
  let r = e + t;
  return ((!Number.isSafeInteger(r) || r < 0) && X(`${n} byte offset overflow`), r);
}
function zp(e, t, n) {
  let r = e * t;
  return ((!Number.isSafeInteger(r) || r < 0) && X(`${n} byte length overflow`), r);
}
function X(e) {
  throw new rp(`invalid-frame`, e);
}
function Bp(e) {
  let t = {};
  return (
    e.contractVersion !== void 0 && (t.contractVersion = e.contractVersion),
    e.headersFooters !== void 0 && (t.headersFooters = e.headersFooters),
    e.fontChains !== void 0 && (t.fontChains = e.fontChains),
    e.noteAreas !== void 0 && (t.noteAreas = e.noteAreas),
    e.resolvedCommentIds !== void 0 && (t.resolvedCommentIds = e.resolvedCommentIds),
    e.commentAuthors !== void 0 && (t.commentAuthors = e.commentAuthors),
    e.commentThreads !== void 0 && (t.commentThreads = e.commentThreads),
    JSON.stringify(t)
  );
}
((() => {
  let e = globalThis.FinalizationRegistry;
  return e ? new e((e) => e()) : null;
})(),
  globalThis.WeakRef);
var Vp = /* @__PURE__ */ new WeakMap();
function Hp(e, t) {
  Vp.set(e, t);
}
function Up(e, t) {
  let n = (e) => {
      let { content: t, ...n } = e;
      return n;
    },
    r = (e) => [...(e ?? [])].map(([e, t]) => [e, n(t)]),
    i = (e) =>
      (e ?? []).map((e) => {
        let { verbatimXml: t, sourceOrdinal: r, ...i } = n(e);
        return i;
      }),
    { package: a } = e,
    o = {
      finalSectionProperties: a.document.finalSectionProperties,
      sections: a.document.sections?.map(n),
      headers: r(a.headers),
      footers: r(a.footers),
      footnotes: i(a.footnotes),
      endnotes: i(a.endnotes),
      relationships: [...(a.relationships ?? [])],
    },
    s = t ?? a.document.comments ?? [];
  return { metadata: Gp(o), comments: Gp(s), commentIds: s.map((e) => e.id) };
}
function Wp(e) {
  return {
    footnotes: Gp(e.package.footnoteSeparators ?? []),
    endnotes: Gp(e.package.endnoteSeparators ?? []),
  };
}
function Gp(e) {
  return JSON.stringify(e, (e, t) => (t instanceof Map ? [...t] : t));
}
function Kp(e, t) {
  if (Array.isArray(e)) for (let n of e) Kp(n, t);
  else if (e && typeof e == `object`) {
    let n = e;
    for (let [e, r] of Object.entries(n))
      e === `src` && typeof r == `string` ? (n[e] = t(r) ?? r) : Kp(r, t);
  }
}
var qp = class extends Error {
    constructor(e, t) {
      (super(t), K(this, `code`, e), (this.name = `DocxSectionError`));
    }
  },
  Jp = /* @__PURE__ */ new WeakMap();
function Yp(e) {
  let t = Jp.get(e);
  return (
    t ||
      ((t = {
        wholesale: !0,
        clean: /* @__PURE__ */ new Set(),
        dirty: /* @__PURE__ */ new Set(),
        stories: /* @__PURE__ */ new Map(),
        parents: /* @__PURE__ */ new Map(),
      }),
      Jp.set(e, t)),
    t
  );
}
var Xp = /^(.*?)(?::t\d+:r\d+c\d+(?:~\d+)?|:sdt\d+)$/;
function Zp(e, t) {
  let n = Yp(e);
  if (t === `all`) {
    ((n.wholesale = !0), n.clean.clear(), n.dirty.clear(), n.stories.clear(), n.parents.clear());
    return;
  }
  let r = typeof t == `string` ? [t] : [...t],
    i = new Set(r);
  for (let e = 0; e < r.length; e += 1) {
    let t = r[e];
    (n.dirty.add(t), n.clean.delete(t), n.stories.delete(t));
    let a = n.parents.get(t) ?? Xp.exec(t)?.[1];
    a && !i.has(a) && (i.add(a), r.push(a));
  }
}
async function Qp(e) {
  if (e instanceof WebAssembly.Module) return e;
  if (
    ((typeof e == `string` ||
      (typeof Request == `function` && e instanceof Request) ||
      (typeof URL == `function` && e instanceof URL)) &&
      (e = await fetch(e)),
    typeof Response == `function` && e instanceof Response)
  ) {
    if (typeof WebAssembly.compileStreaming == `function`)
      try {
        return await WebAssembly.compileStreaming(e);
      } catch (t) {
        if (
          !e.ok ||
          ![`basic`, `cors`, `default`].includes(e.type) ||
          e.headers.get(`Content-Type`) === `application/wasm`
        )
          throw t;
      }
    return WebAssembly.compile(await e.arrayBuffer());
  }
  return WebAssembly.compile(e);
}
function $p(e) {
  let t = globalThis.process;
  if (typeof t?.getBuiltinModule == `function`)
    try {
      return t.getBuiltinModule(e);
    } catch {
      return;
    }
}
function em(e) {
  if (e.protocol !== `file:`) return;
  let t = $p(`node:fs`),
    n = $p(`node:url`);
  if (t && n)
    try {
      return t.readFileSync(n.fileURLToPath(e.href));
    } catch {
      return;
    }
}
function tm(e) {
  return e.protocol === `file:` ? (em(e) ?? e) : e;
}
var nm = [];
function rm(e) {
  let t = e?.memory;
  return typeof WebAssembly < `u` && t instanceof WebAssembly.Memory ? t : null;
}
function im(e) {
  let t = !1,
    n,
    r,
    i = null;
  nm.push({ label: e.label, memory: () => (t ? i : null), ...(e.heap ? { heap: e.heap } : {}) });
  function a() {
    if (!r) {
      let t = Qp(tm(e.assetUrl())).catch((e) => {
        throw (r === t && (r = void 0), e);
      });
      r = t;
    }
    return r;
  }
  function o(a) {
    return (
      (n = e.initAsync({ module_or_path: a }).then(
        (e) => {
          ((i = rm(e)), (t = !0));
        },
        (e) => {
          throw ((n = void 0), (r = void 0), e instanceof Error ? e : Error(String(e)));
        },
      )),
      n
    );
  }
  return {
    module: a,
    sharedModule() {
      return r || (t || n ? Promise.resolve(null) : a());
    },
    preload(i) {
      return t
        ? Promise.resolve()
        : n ||
            (typeof WebAssembly < `u` &&
              i instanceof WebAssembly.Module &&
              (r = Promise.resolve(i)),
            o(i ?? (e.shareModule ? a() : tm(e.assetUrl()))));
    },
    preloadFrom(i) {
      return t
        ? Promise.resolve()
        : n ||
            o(
              i
                .catch(() => null)
                .then((t) =>
                  t ? ((r = Promise.resolve(t)), t) : e.shareModule ? a() : tm(e.assetUrl()),
                ),
            );
    },
    ensure() {
      if (t) return;
      let n = em(e.assetUrl());
      if (n) ((i = rm(e.initSync({ module: n }))), (t = !0));
      else
        throw Error(
          `${e.label} wasm is not initialized; await ${e.preloadName}() before first use (browser builds load the external wasm asset asynchronously)`,
        );
    },
  };
}
function am(e) {
  let t = hm(e, Z.__wbindgen_malloc),
    n = Sm,
    r = Z.decodeTiffPng(t, n);
  if (r[3]) throw gm(r[2]);
  var i = lm(r[0], r[1]).slice();
  return (Z.__wbindgen_free(r[0], r[1] * 1, 1), i);
}
function om() {
  return Z.paragraphPatchWriterVersion() >>> 0;
}
function sm() {
  return {
    __proto__: null,
    "./docx_parse_bg.js": {
      __proto__: null,
      __wbg___wbindgen_is_function_1f9d30630b8b1d3d: function (e) {
        return typeof e == `function`;
      },
      __wbg___wbindgen_is_undefined_8865fb403f8fe9d8: function (e) {
        return e === void 0;
      },
      __wbg___wbindgen_throw_41e9ee4f547fc59a: function (e, t) {
        throw Error(um(e, t));
      },
      __wbg_call_6137034ef55c9d0f: function () {
        return pm(function (e, t) {
          return e.call(t);
        }, arguments);
      },
      __wbg_get_31af05bd4842a84f: function () {
        return pm(function (e, t) {
          return Reflect.get(e, t);
        }, arguments);
      },
      __wbg_static_accessor_GLOBAL_266715b9d96ba635: function () {
        let e = typeof global > `u` ? null : global;
        return mm(e) ? 0 : cm(e);
      },
      __wbg_static_accessor_GLOBAL_THIS_10fb7dc1ae063179: function () {
        let e = typeof globalThis > `u` ? null : globalThis;
        return mm(e) ? 0 : cm(e);
      },
      __wbg_static_accessor_SELF_0b583911f537483a: function () {
        let e = typeof self > `u` ? null : self;
        return mm(e) ? 0 : cm(e);
      },
      __wbg_static_accessor_WINDOW_d7f903d1508cbdc4: function () {
        let e = typeof window > `u` ? null : window;
        return mm(e) ? 0 : cm(e);
      },
      __wbindgen_generic_0000000000000001: function (e, t) {
        return um(e, t);
      },
      __wbindgen_init_externref_table: function () {
        let e = Z.__wbindgen_externrefs,
          t = e.grow(4);
        (e.set(0, void 0),
          e.set(t + 0, void 0),
          e.set(t + 1, null),
          e.set(t + 2, !0),
          e.set(t + 3, !1));
      },
    },
  };
}
function cm(e) {
  let t = Z.__externref_table_alloc();
  return (Z.__wbindgen_externrefs.set(t, e), t);
}
function lm(e, t) {
  return ((e >>>= 0), fm().subarray(e / 1, e / 1 + t));
}
function um(e, t) {
  return bm(e >>> 0, t);
}
var dm = null;
function fm() {
  return ((dm === null || dm.byteLength === 0) && (dm = new Uint8Array(Z.memory.buffer)), dm);
}
function pm(e, t) {
  try {
    return e.apply(this, t);
  } catch (e) {
    let t = cm(e);
    Z.__wbindgen_exn_store(t);
  }
}
function mm(e) {
  return e == null;
}
function hm(e, t) {
  let n = t(e.length * 1, 1) >>> 0;
  return (fm().set(e, n / 1), (Sm = e.length), n);
}
function gm(e) {
  let t = Z.__wbindgen_externrefs.get(e);
  return (Z.__externref_table_dealloc(e), t);
}
var _m = new TextDecoder(`utf-8`, { ignoreBOM: !0, fatal: !0 });
_m.decode();
var vm = 2146435072,
  ym = 0;
function bm(e, t) {
  return (
    (ym += t),
    ym >= vm &&
      ((_m = new TextDecoder(`utf-8`, { ignoreBOM: !0, fatal: !0 })), _m.decode(), (ym = t)),
    _m.decode(fm().subarray(e, e + t))
  );
}
var xm = new TextEncoder();
`encodeInto` in xm ||
  (xm.encodeInto = function (e, t) {
    let n = xm.encode(e);
    return (t.set(n), { read: e.length, written: n.length });
  });
var Sm = 0,
  Z;
function Cm(e, t) {
  return ((Z = e.exports), (dm = null), Z.__wbindgen_start(), Z);
}
async function wm(e, t) {
  if (typeof Response == `function` && e instanceof Response) {
    if (!e.ok) throw Error(`failed to fetch Wasm: ${e.status} ${e.statusText} fetching '${e.url}'`);
    if (typeof WebAssembly.instantiateStreaming == `function`)
      try {
        return await WebAssembly.instantiateStreaming(e, t);
      } catch (t) {
        if (n(e.type) && e.headers.get(`Content-Type`) !== `application/wasm`)
          console.warn(
            "`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",
            t,
          );
        else throw t;
      }
    let r = await e.arrayBuffer();
    return await WebAssembly.instantiate(r, t);
  }
  {
    let n = await WebAssembly.instantiate(e, t);
    return n instanceof WebAssembly.Instance ? { instance: n, module: e } : n;
  }
  function n(e) {
    switch (e) {
      case `basic`:
      case `cors`:
      case `default`:
        return !0;
    }
    return !1;
  }
}
function Tm(e) {
  if (Z !== void 0) return Z;
  e !== void 0 &&
    (Object.getPrototypeOf(e) === Object.prototype
      ? ({ module: e } = e)
      : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
  let t = sm();
  return (
    e instanceof WebAssembly.Module || (e = new WebAssembly.Module(e)),
    Cm(new WebAssembly.Instance(e, t))
  );
}
async function Em(e) {
  if (Z !== void 0) return Z;
  if (
    (e !== void 0 &&
      (Object.getPrototypeOf(e) === Object.prototype
        ? ({ module_or_path: e } = e)
        : console.warn(
            `using deprecated parameters for the initialization function; pass a single object instead`,
          )),
    e === void 0)
  )
    throw Error(`docx-parse requires an explicit module or URL`);
  let t = sm();
  (typeof e == `string` ||
    (typeof Request == `function` && e instanceof Request) ||
    (typeof URL == `function` && e instanceof URL)) &&
    (e = fetch(e));
  let { instance: n, module: r } = await wm(await e, t);
  return Cm(n);
}
var Dm = im({
  label: `docx-parse`,
  preloadName: `preloadParseWasm`,
  assetUrl: () =>
    new URL(new URL(`docx_parse_bg-CrNtYsJD.wasm`, import.meta.url).href, `` + import.meta.url),
  initAsync: Em,
  initSync: Tm,
});
function Om() {
  if (typeof om == `function`) return null;
}
function km(e) {
  Dm.ensure();
  try {
    return am(e);
  } catch (e) {
    throw e instanceof Error ? e : Error(typeof e == `string` ? e : String(e));
  }
}
function Am(e) {
  return (
    e.length >= 4 &&
    ((e[0] === 73 && e[1] === 73 && e[2] === 42 && e[3] === 0) ||
      (e[0] === 77 && e[1] === 77 && e[2] === 0 && e[3] === 42))
  );
}
function jm(e, t, n, r) {
  if (!Am(e) || e.byteLength > 33554432) return { bytes: e, mimeType: t, dataUrl: n };
  try {
    let t = r(e);
    return { bytes: t, mimeType: `image/png`, dataUrl: `data:image/png;base64,${Mm(t)}` };
  } catch {
    return { bytes: e, mimeType: t, dataUrl: n };
  }
}
function Mm(e) {
  let t = ``;
  for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
  return btoa(t);
}
var Nm = /* @__PURE__ */ new Set([`__proto__`, `constructor`, `prototype`]);
function Pm(e, t) {
  return Fm(JSON.parse(e), t);
}
function Fm(e, t) {
  Jm(e, `wire`);
  let n = Q(e, `wire`);
  if (
    (Ym(
      n,
      [
        `wireVersion`,
        `document`,
        `embeddedFontParts`,
        `fontTableRelationshipsXml`,
        `canonicalBase64`,
        `canonicalSha256`,
      ],
      `wire`,
      [`fontTableRelationshipsXml`, `canonicalBase64`, `canonicalSha256`],
    ),
    n.wireVersion !== 1)
  )
    throw TypeError(`wire.wireVersion must be 1`);
  let r = Im(n.document, t),
    i = Vm(n.embeddedFontParts);
  if (
    (n.canonicalBase64 !== void 0 || n.canonicalSha256 !== void 0) &&
    (n.canonicalBase64 === void 0 || n.canonicalSha256 === void 0)
  )
    throw TypeError(`wire canonical fields must be present together`);
  let a = n.canonicalSha256 === void 0 ? void 0 : $(n.canonicalSha256, `wire.canonicalSha256`);
  if (a !== void 0 && !/^[0-9a-f]{64}$/.test(a)) throw TypeError(`wire.canonicalSha256 is invalid`);
  return {
    wireVersion: 1,
    document: r,
    embeddedFonts: i,
    ...(n.fontTableRelationshipsXml === void 0
      ? {}
      : {
          fontTableRelationshipsXml: $(
            n.fontTableRelationshipsXml,
            `wire.fontTableRelationshipsXml`,
          ),
        }),
    ...(n.canonicalBase64 === void 0
      ? {}
      : {
          rustCanonicalBytes: Zm($(n.canonicalBase64, `wire.canonicalBase64`)),
          rustCanonicalSha256: a,
        }),
  };
}
function Im(e, t) {
  let n = Q(e, `wire.document`);
  Ym(n, [`package`, `templateVariables`, `warnings`], `wire.document`, [
    `templateVariables`,
    `warnings`,
  ]);
  let r = { package: Lm(n.package), originalBuffer: t };
  return (n.warnings !== void 0 && (r.warnings = Um(n.warnings, `wire.document.warnings`)), r);
}
function Lm(e) {
  let t = Q(e, `wire.document.package`);
  Ym(
    t,
    [
      `document`,
      `styles`,
      `theme`,
      `numbering`,
      `settings`,
      `fontTable`,
      `headerEntries`,
      `footerEntries`,
      `footnotes`,
      `endnotes`,
      `footnoteSeparators`,
      `endnoteSeparators`,
      `relationshipEntries`,
      `mediaEntries`,
      `chartEntries`,
    ],
    `wire.document.package`,
    [
      `styles`,
      `headerEntries`,
      `footerEntries`,
      `footnotes`,
      `endnotes`,
      `footnoteSeparators`,
      `endnoteSeparators`,
    ],
  );
  let n = {
    document: Rm(t.document),
    theme: Q(t.theme, `wire.document.package.theme`),
    numbering: Q(t.numbering, `wire.document.package.numbering`),
    settings: Q(t.settings, `wire.document.package.settings`),
    fontTable: Q(t.fontTable, `wire.document.package.fontTable`),
    relationships: zm(t.relationshipEntries, `wire.document.package.relationshipEntries`),
    media: Bm(t.mediaEntries),
    charts: Hm(t.chartEntries, `wire.document.package.chartEntries`, (e, t) => Q(e, t)),
  };
  t.styles !== void 0 && (n.styles = Q(t.styles, `wire.document.package.styles`));
  for (let [e, r] of [
    [`headerEntries`, `headers`],
    [`footerEntries`, `footers`],
  ]) {
    let i = t[e];
    i !== void 0 && (n[r] = Hm(i, `wire.document.package.${e}`, (e, t) => Q(e, t)));
  }
  return (
    t.footnotes !== void 0 && (n.footnotes = Wm(t.footnotes, `wire.document.package.footnotes`)),
    t.endnotes !== void 0 && (n.endnotes = Wm(t.endnotes, `wire.document.package.endnotes`)),
    t.footnoteSeparators !== void 0 &&
      (n.footnoteSeparators = Wm(t.footnoteSeparators, `wire.document.package.footnoteSeparators`)),
    t.endnoteSeparators !== void 0 &&
      (n.endnoteSeparators = Wm(t.endnoteSeparators, `wire.document.package.endnoteSeparators`)),
    n
  );
}
function Rm(e) {
  let t = `wire.document.package.document`,
    n = Q(e, t);
  if (
    (Ym(n, [`content`, `sections`, `finalSectionProperties`, `customRootBindings`, `comments`], t, [
      `sections`,
      `finalSectionProperties`,
      `customRootBindings`,
      `comments`,
    ]),
    !Array.isArray(n.content))
  )
    throw TypeError(`${t}.content must be an array`);
  n.content.forEach((e, n) => Q(e, `${t}.content[${n}]`));
  let r = { content: n.content };
  if (n.sections !== void 0) {
    if (!Array.isArray(n.sections)) throw TypeError(`${t}.sections must be an array`);
    r.sections = n.sections.map((e, n) => {
      let i = `${t}.sections[${n}]`,
        a = Q(e, i);
      Ym(a, [`id`, `properties`, `contentStart`, `contentEnd`], i, [`id`]);
      let o = Km(a.contentStart, `${i}.contentStart`),
        s = Km(a.contentEnd, `${i}.contentEnd`);
      if (o > s || s > r.content.length) throw TypeError(`${i} has an invalid content range`);
      return {
        ...(a.id === void 0 ? {} : { id: $(a.id, `${i}.id`) }),
        properties: Q(a.properties, `${i}.properties`),
        content: r.content.slice(o, s),
      };
    });
  }
  return (
    n.finalSectionProperties !== void 0 &&
      (r.finalSectionProperties = Q(n.finalSectionProperties, `${t}.finalSectionProperties`)),
    n.customRootBindings !== void 0 &&
      (r.customRootBindings = Wm(n.customRootBindings, `${t}.customRootBindings`)),
    n.comments !== void 0 && (r.comments = Wm(n.comments, `${t}.comments`)),
    r
  );
}
function zm(e, t) {
  return Hm(e, t, (e, t, n) => qm(e, t, n));
}
function Bm(e) {
  let t = `wire.document.package.mediaEntries`;
  if (!Array.isArray(e)) throw TypeError(`${t} must be an array`);
  let n = /* @__PURE__ */ new Map(),
    r = /* @__PURE__ */ new Map();
  for (let i = 0; i < e.length; i += 1) {
    let a = `${t}[${i}]`,
      o = e[i];
    if (!Array.isArray(o) || o.length !== 2) throw TypeError(`${a} must be a key/value pair`);
    let s = $(o[0], `${a}[0]`);
    if (n.has(s)) throw TypeError(`${t} contains duplicate key ${JSON.stringify(s)}`);
    let c = `${a}[1]`,
      l = Q(o[1], c);
    Ym(l, [`path`, `filename`, `mimeType`, `base64`, `dataUrl`], c, [`filename`]);
    let u = $(l.path, `${c}.path`),
      d = r.get(u);
    if (!d) {
      let e = jm(
          Zm($(l.base64, `${c}.base64`)),
          $(l.mimeType, `${c}.mimeType`),
          $(l.dataUrl, `${c}.dataUrl`),
          km,
        ),
        t = {
          path: u,
          ...(l.filename === void 0 ? {} : { filename: $(l.filename, `${c}.filename`) }),
          mimeType: e.mimeType,
          data: Gm(e.bytes),
          dataUrl: e.dataUrl,
        };
      ((d = t), r.set(u, t));
    }
    n.set(s, d);
  }
  return n;
}
function Vm(e) {
  let t = `wire.embeddedFontParts`;
  if (!Array.isArray(e)) throw TypeError(`${t} must be an array`);
  let n = /* @__PURE__ */ new Map();
  return (
    e.forEach((e, r) => {
      let i = `${t}[${r}]`,
        a = Q(e, i);
      Ym(a, [`path`, `base64`], i);
      let o = $(a.path, `${i}.path`);
      if (n.has(o)) throw TypeError(`${t} contains duplicate key ${JSON.stringify(o)}`);
      n.set(o, Gm(Zm($(a.base64, `${i}.base64`))));
    }),
    n
  );
}
function Hm(e, t, n) {
  if (!Array.isArray(e)) throw TypeError(`${t} must be an array`);
  let r = /* @__PURE__ */ new Map();
  return (
    e.forEach((e, i) => {
      let a = `${t}[${i}]`;
      if (!Array.isArray(e) || e.length !== 2) throw TypeError(`${a} must be a key/value pair`);
      let o = $(e[0], `${a}[0]`);
      if (r.has(o)) throw TypeError(`${t} contains duplicate key ${JSON.stringify(o)}`);
      r.set(o, n(e[1], `${a}[1]`, o));
    }),
    r
  );
}
function Um(e, t) {
  if (!Array.isArray(e)) throw TypeError(`${t} must be an array`);
  return e.map((e, n) => $(e, `${t}[${n}]`));
}
function Wm(e, t) {
  if (!Array.isArray(e)) throw TypeError(`${t} must be an array`);
  return (e.forEach((e, n) => Q(e, `${t}[${n}]`)), e);
}
function Gm(e) {
  return Uint8Array.from(e).buffer;
}
function Km(e, t) {
  let n = Xm(e, t);
  if (!Number.isSafeInteger(n) || n < 0)
    throw TypeError(`${t} must be a non-negative safe integer`);
  return n;
}
function qm(e, t, n) {
  let r = Q(e, t);
  Ym(r, [`id`, `type`, `target`, `targetMode`], t, [`targetMode`]);
  let i = $(r.id, `${t}.id`);
  if (i !== n) throw TypeError(`${t}.id does not match its map key`);
  let a = { id: i, type: $(r.type, `${t}.type`), target: $(r.target, `${t}.target`) };
  if (r.targetMode !== void 0) {
    if (r.targetMode !== `External` && r.targetMode !== `Internal`)
      throw TypeError(`${t}.targetMode is invalid`);
    a.targetMode = r.targetMode;
  }
  return a;
}
function Jm(e, t, n = /* @__PURE__ */ new WeakSet()) {
  if (typeof e == `object` && e) {
    if (n.has(e)) throw TypeError(`${t} contains a cycle`);
    n.add(e);
    try {
      for (let r of Object.keys(e)) {
        if (Nm.has(r)) throw TypeError(`${t} contains forbidden key ${r}`);
        Jm(e[r], `${t}.${r}`, n);
      }
    } finally {
      n.delete(e);
    }
  }
}
function Q(e, t) {
  if (typeof e != `object` || !e || Array.isArray(e)) throw TypeError(`${t} must be an object`);
  return e;
}
function Ym(e, t, n, r = []) {
  let i = new Set(t);
  for (let t of Object.keys(e)) if (!i.has(t)) throw TypeError(`${n} contains unknown key ${t}`);
  let a = new Set(r);
  for (let r of t)
    if (!a.has(r) && !Object.prototype.hasOwnProperty.call(e, r))
      throw TypeError(`${n} is missing ${r}`);
}
function $(e, t) {
  if (typeof e != `string`) throw TypeError(`${t} must be a string`);
  return e;
}
function Xm(e, t) {
  if (typeof e != `number` || !Number.isFinite(e)) throw TypeError(`${t} must be a finite number`);
  return e;
}
function Zm(e) {
  let t;
  try {
    t = atob(e);
  } catch {
    throw TypeError(`wire canonicalBase64 is invalid`);
  }
  let n = new Uint8Array(t.length);
  for (let e = 0; e < t.length; e += 1) n[e] = t.charCodeAt(e);
  return n;
}
var Qm = 8388608,
  $m = `opaque drawing seed budget exceeded`,
  eh = class extends Error {
    constructor(e) {
      (super(`${$m} (${e} bytes of opaque xml, budget ${Qm} bytes)`),
        K(this, `total`),
        K(this, `budget`, Qm),
        (this.name = `OpaqueSeedBudgetError`),
        (this.total = e));
    }
  };
function th(e) {
  if (e instanceof eh) return e;
  let t = typeof e == `string` ? e : e instanceof Error ? e.message : void 0;
  if (t?.startsWith($m)) {
    let e = /(\d+) bytes of opaque xml/.exec(t)?.[1];
    return new eh(e === void 0 ? 0 : Number(e));
  }
  return e;
}
new TextEncoder();
var nh = /* @__PURE__ */ new Set([`table`, `blockSdt`, `pageBreak`, `columnBreak`]),
  rh = (e) => e.sectPr ?? e._sectionProperties;
function ih(e) {
  let t = e.findIndex((e) => e.kind !== `embed` || !nh.has(e.embedKind));
  return t < 0 ? e.length : t;
}
function ah(e, t) {
  let n = e.paragraphs(t.story).findIndex((e) => e.paraId === t.paraId);
  if (n < 0) throw Error(`Break paragraph is unavailable`);
  return n;
}
function oh(e, t, n) {
  let r = ah(e, n),
    i = ih(JSON.parse(t.story_segment_units(n.story, Uint32Array.from([r])))[0] ?? []);
  return n.offset <= i
    ? { ...n, offset: i }
    : { story: n.story, paraId: e.splitParagraph(n).secondParaId, offset: 0 };
}
function sh(e, t, n, r, i) {
  if (n.story !== `body`) throw Error(`Section breaks belong to body paragraphs`);
  let a = e
      .paragraphs(n.story)
      .slice(ah(e, n))
      .find((e) => rh(e.properties)),
    o = JSON.parse(t.section_margins_json()),
    s = a ? o[a.paraId] : void 0,
    c = r(a && { ...rh(a.properties), ...s }),
    l = e.splitParagraph(n),
    u = (t, r) =>
      e.setParagraphAttrs(
        { story: n.story, start: { paraId: t, offset: 0 }, end: { paraId: t, offset: 0 } },
        { other: { sectPr: r, sectionBreakType: r.sectionStart ?? null } },
      );
  if ((u(l.firstParaId, c), a)) {
    let e = a.paraId === n.paraId ? l.secondParaId : a.paraId;
    (u(e, { ...rh(a.properties), sectionStart: i }),
      e !== a.paraId && s && t.set_section_margins(e, JSON.stringify(s)));
  }
  return { at: { story: n.story, paraId: l.secondParaId, offset: 0 }, closed: !!a };
}
function ch(e, t, n, r) {
  let i = (e) => ({ ...e, body: Hu(e.body, (e) => ({ ...e, sectionStart: r })) });
  if (e.body) return i(e);
  if (t === void 0) return;
  let a = JSON.parse(t),
    o = (e) => ({ ...e, content: [] }),
    s = (e) => e?.map(([e, t]) => [e, o(t)]);
  return i({
    body: {
      sections: a.sections?.map((e, t, r) =>
        t < Math.min(n.length, r.length - 1) ? { ...o(e), id: n[t] } : o(e),
      ),
      finalSectionProperties: a.finalSectionProperties,
    },
    headers: s(a.headers),
    footers: s(a.footers),
    footnotes: a.footnotes?.map((e) => o(e)),
    endnotes: a.endnotes?.map((e) => o(e)),
    relationships: a.relationships,
  });
}
function lh(e) {
  return e
    .paragraphs(`body`)
    .filter((e) => rh(e.properties))
    .map((e) => e.paraId);
}
var uh = [66, 79, 80, 69, 69, 82, 0, 0],
  dh = 1,
  fh = 60,
  ph = `99297429e552981d11c59676fbec625b869187d6222616525f083618550f250a`,
  mh = class extends Error {
    constructor(e, t) {
      (super(t), K(this, `code`, e), (this.name = `PeerMetadataError`));
    }
  };
function hh(e) {
  if (e.byteLength < fh) throw new mh(`truncated`, `Truncated peer metadata`);
  if (uh.some((t, n) => e[n] !== t)) throw new mh(`bad-magic`, `Invalid peer metadata magic`);
  let t = new DataView(e.buffer, e.byteOffset, e.byteLength),
    n = t.getUint32(8, !0);
  if (n !== dh) throw new mh(`unsupported-version`, `Unsupported peer metadata version ${n}`);
  for (let t = 0; t < 32; t += 1)
    if (e[12 + t] !== Number.parseInt(ph.slice(t * 2, t * 2 + 2), 16))
      throw new mh(`shape-mismatch`, `Peer metadata shape fingerprint mismatch`);
  let r = BigInt(fh) + t.getBigUint64(44, !0) + t.getBigUint64(52, !0);
  if (r > BigInt(2 ** 53 - 1))
    throw new mh(`invalid-length`, `Invalid peer metadata section length`);
  if (r > BigInt(e.byteLength)) throw new mh(`truncated`, `Truncated peer metadata`);
  if (r !== BigInt(e.byteLength))
    throw new mh(`invalid-length`, `Invalid peer metadata section length`);
}
function gh(e) {
  let t = /* @__PURE__ */ new Map();
  for (let n of e.proposals)
    if (n.state !== `proposed`) for (let e of n.revisionIds) t.set(e, n.state);
  if (t.size !== 0) return Object.fromEntries([...t].sort(([e], [t]) => (e < t ? -1 : +(e > t))));
}
function _h(e) {
  return Array.isArray(e)
    ? e.map(_h)
    : typeof e != `object` || !e
      ? e
      : Object.fromEntries(
          Object.keys(e)
            .sort()
            .filter((t) => e[t] !== void 0)
            .map((t) => [t, _h(e[t])]),
        );
}
function vh(e) {
  let t =
    e.op === `replaceText`
      ? {
          op: e.op,
          search: e.search,
          replaceWith: e.replaceWith,
          occurrence: e.occurrence === void 0 || e.occurrence === 1 ? `first` : e.occurrence,
        }
      : { op: e.op, at: e.at, text: e.text };
  return JSON.stringify(_h({ paragraph: e.paragraph, ...t }));
}
function yh(e) {
  if (!e || typeof e != `object`) throw TypeError(`a proposal must be an object`);
  let t = { ...e },
    n = (e) => {
      if (typeof t[e] != `string`) throw TypeError(`proposal ${e} must be a string`);
    };
  if ((n(`id`), !e.paragraph || typeof e.paragraph != `object`))
    throw TypeError(`proposal paragraph must be a paragraph anchor`);
  if (!e.suggest || typeof e.suggest != `object`)
    throw TypeError(`proposal suggest must carry author and date`);
  if (e.op === `replaceText`) (n(`search`), n(`replaceWith`));
  else if (e.op === `insertText`) n(`text`);
  else throw TypeError(`unknown proposal op ${JSON.stringify(e.op)}`);
}
function bh(e) {
  let t = [],
    n = -1;
  for (let r of e) r.range.start.offset < n || (t.push(r), (n = r.range.end.offset));
  return t;
}
function xh(e, t, n) {
  let r = e.flatMap((e, t) =>
    e.op === `replaceText` && e.target.kind === `range` && !n[t]
      ? [{ index: t, range: e.target }]
      : [],
  );
  for (let e of r)
    for (let n of r)
      if (
        t[e.index] !== t[n.index] &&
        e.range.story === n.range.story &&
        e.range.start.paraId === n.range.start.paraId &&
        e.range.end.offset === n.range.start.offset
      )
        return e.index < n.index ? [e.index, n.index] : [n.index, e.index];
  return null;
}
function Sh(e, t, n) {
  let r = (t, n = e.version()) => ({ ok: !1, failure: t, version: n });
  if (n !== e.version())
    return r({
      code: `stale-version`,
      message: `the document changed since the expected version was read`,
    });
  let i = (t) => {
      let n = (e, n) => ({ failure: { code: e, message: n, proposalId: t.id } }),
        r = e.resolveParagraphAnchor(t.paragraph);
      switch (r.status) {
        case `found`:
          return r.anchor.kind === `session`
            ? { anchor: r.anchor }
            : n(`unsupported`, `proposal ${t.id} targets a paragraph outside the editable stories`);
        case `missing`:
          return n(`missing-target`, `proposal ${t.id} targets a paragraph that was not found`);
        case `ambiguous`:
          return n(
            `ambiguous-target`,
            `proposal ${t.id} targets a paragraph id that ${r.candidates.length} paragraphs carry`,
          );
        default:
          return n(
            `unsupported`,
            `proposal ${t.id} targets an anchor this session cannot resolve (${r.reason})`,
          );
      }
    },
    a = (t, n) => {
      let r = (e, n) => ({ failure: { code: e, message: n, proposalId: t.id } }),
        { story: i, paraId: a } = n,
        s = { author: t.suggest.author, date: t.suggest.date };
      if (t.op === `insertText`) {
        if (typeof t.at == `string`)
          return t.at !== `start` && t.at !== `end`
            ? r(`invalid-step`, `proposal ${t.id} inserts at an unknown boundary`)
            : {
                steps: [
                  {
                    op: `insertText`,
                    target: { kind: `paragraph`, story: i, paraId: a },
                    at: t.at,
                    text: t.text,
                    suggest: s,
                  },
                ],
              };
        let e = t.at?.offset;
        if (!Number.isInteger(e) || e < 0 || e > 4294967295)
          return r(
            `invalid-step`,
            `proposal ${t.id} inserts at an offset that is not a non-negative integer`,
          );
        let n = { paraId: a, offset: e };
        return {
          steps: [
            {
              op: `insertText`,
              target: { kind: `range`, story: i, start: n, end: n, view: `accepted` },
              at: `start`,
              text: t.text,
              suggest: s,
            },
          ],
        };
      }
      let c = t.occurrence ?? `first`;
      if (c !== `first` && c !== `all` && !(Number.isSafeInteger(c) && c >= 1))
        return r(
          `invalid-step`,
          `proposal ${t.id} names occurrence ${String(c)}; use 'first', 'all' or a number from 1`,
        );
      if (t.search === ``) return o(t, n, c);
      let l = e.findText({
        text: t.search,
        within: { kind: `paragraph`, story: i, paraId: a },
        view: `accepted`,
        limit: 1e4,
      });
      if (!l.ok) return { failure: { ...l.failure, proposalId: t.id } };
      let u = bh(l.matches),
        d = c === `all` ? u : u.slice(c === `first` ? 0 : c - 1).slice(0, 1);
      return l.truncated
        ? r(`limit-exceeded`, `proposal ${t.id} matches more than 10000 times`)
        : d.length === 0
          ? r(
              `missing-target`,
              u.length === 0
                ? `proposal ${t.id}: ${JSON.stringify(t.search)} was not found in its paragraph`
                : `proposal ${t.id}: occurrence ${c} of ${JSON.stringify(t.search)} was not found; its paragraph has ${u.length}`,
            )
          : {
              steps: d.map((e) => ({
                op: `replaceText`,
                target: { kind: `range`, ...e.range },
                text: t.replaceWith,
                suggest: s,
              })),
            };
    },
    o = (t, { story: n, paraId: r }, i) => {
      let a = e.readParagraphs({ story: n, paraIds: [r], view: `accepted` });
      if (!a.ok) return { failure: { ...a.failure, proposalId: t.id } };
      let o = a.paragraphs.length === 1 && a.paragraphs[0].text === ``;
      if (!o || (typeof i == `number` && i > 1))
        return {
          failure: {
            code: `missing-target`,
            message: o
              ? `proposal ${t.id}: occurrence ${i} of empty text was not found; its paragraph has 1`
              : `proposal ${t.id} fills a paragraph that is not empty`,
            proposalId: t.id,
          },
        };
      let s = { paraId: r, offset: 0 };
      return {
        steps: [
          {
            op: `replaceText`,
            target: { kind: `range`, story: n, start: s, end: s, view: `accepted` },
            text: t.replaceWith,
            suggest: { author: t.suggest.author, date: t.suggest.date },
          },
        ],
      };
    },
    s = [],
    c = [],
    l = [],
    u = [];
  for (let [e, n] of t.entries()) {
    let t = i(n);
    if (`failure` in t) return r(t.failure);
    let o = a(n, t.anchor);
    if (`failure` in o) return r(o.failure);
    u.push({ anchor: t.anchor, first: s.length, count: o.steps.length });
    for (let t of o.steps)
      (s.push(t), c.push(e), l.push(n.op === `replaceText` && n.replaceWith === n.search));
  }
  let d = xh(s, c, l);
  if (d) {
    let [e, n] = d.map((e) => t[c[e]].id);
    return r({
      code: `overlapping-steps`,
      message: `proposal ${n} adjoins proposal ${e}; adjacent suggestions would share one revision`,
      proposalId: n,
    });
  }
  let f = e.applyEdits({ expectVersion: n, history: `none`, steps: s });
  if (!f.ok) {
    let { stepIndex: e, conflictingStepIndex: n, ...i } = f.failure,
      a = e === void 0 ? void 0 : t[c[e]]?.id,
      o = n === void 0 ? void 0 : t[c[n]]?.id;
    return r(
      {
        ...i,
        ...(o !== void 0 && o !== a
          ? { message: `proposal ${a} overlaps proposal ${o}` }
          : a === void 0
            ? {}
            : { message: `proposal ${a}: ${i.message}` }),
        ...(a === void 0 ? {} : { proposalId: a }),
      },
      f.version,
    );
  }
  return { ok: !0, planned: u, receipts: f.receipts, changedStories: f.changedStories };
}
function Ch(e, { owned: t, accept: n, reject: r, proposalIds: i, suggested: a, expectVersion: o }) {
  if (o !== void 0 && o !== e.version())
    return {
      ok: !1,
      failure: {
        code: `stale-version`,
        message: `the document changed since the expected version was read`,
      },
    };
  let s = new Set(t),
    c = e
      .listRevisions()
      .find(({ revisionId: e, kind: t }) => s.has(e) && t !== `insertion` && t !== `deletion`);
  if (c) {
    let e = i?.[c.revisionId];
    return {
      ok: !1,
      failure: {
        code: `tracked-revision-conflict`,
        message:
          e === void 0
            ? `revision ${c.revisionId} also marks a ${c.kind} change made outside the proposals`
            : `proposal ${e} shares revision ${c.revisionId} with a ${c.kind} change made outside the proposals`,
        ...(e === void 0 ? {} : { proposalId: e }),
      },
    };
  }
  if (e.revisionStamps) {
    let n = e.revisionStamps(t);
    for (let e of t) {
      let t = a[e];
      if (t && n[e]?.some(({ author: e, date: n }) => e !== t.author || n !== t.date)) {
        let t = i?.[e];
        return {
          ok: !1,
          failure: {
            code: `tracked-revision-conflict`,
            message:
              t === void 0
                ? `revision ${e} holds changes made outside the proposals`
                : `proposal ${t} shares revision ${e} with changes made outside the proposals`,
            ...(t === void 0 ? {} : { proposalId: t }),
          },
        };
      }
    }
  }
  let l = n.length > 0 || r.length > 0 ? e.settleRevisions(n, r) : void 0;
  return l ? { ok: !1, failure: l } : { ok: !0 };
}
function wh(e) {
  let t = /* @__PURE__ */ new Map(),
    n = /* @__PURE__ */ new Set(),
    r = 0,
    i = null,
    a = !1,
    o = !1,
    s = () => ({
      version: i?.version ?? e.version(),
      previewVersion: i?.proposals.previewVersion ?? r,
      proposals: (i?.proposals.entries ?? [...t.values()]).map(({ record: e }) => ({
        ...e,
        paragraph: { ...e.paragraph },
        revisionIds: [...e.revisionIds],
      })),
    }),
    c = () => {
      if (((o = !0), !a)) {
        a = !0;
        try {
          for (; o;) {
            if (((o = !1), n.size === 0)) return;
            let e = s();
            for (let t of [...n]) {
              try {
                t(e);
              } catch (e) {
                console.error(`[yrs] a proposal listener threw`, e);
              }
              if (o) break;
            }
          }
        } finally {
          ((a = !1), (o = !1));
        }
      }
    },
    l = (t, n = e.version()) => ({ ok: !1, version: n, failure: t }),
    u = () => {
      if (i) throw Error(`proposals are held by the document worker`);
    },
    d = (n) => {
      if ((u(), !n || typeof n != `object` || !Array.isArray(n.proposals)))
        throw TypeError(`a proposal request needs a proposals array`);
      let r = [],
        i = /* @__PURE__ */ new Map();
      for (let e of n.proposals) {
        if ((yh(e), e.id === ``))
          return l({
            code: `invalid-step`,
            message: `a proposal id must not be empty`,
            proposalId: ``,
          });
        let n = vh(e),
          a = t.get(e.id)?.key ?? i.get(e.id);
        if (a !== void 0) {
          if (a === n) continue;
          return l({
            code: `proposal-id-conflict`,
            message: `proposal id ${e.id} already names a different change`,
            proposalId: e.id,
          });
        }
        (i.set(e.id, n), r.push({ input: e, key: n }));
      }
      if (r.length === 0) return { ok: !0, snapshot: s() };
      if (n.expectVersion !== e.version())
        return l({
          code: `stale-version`,
          message: `the document changed since the expected version was read`,
        });
      let a = Sh(
        e,
        r.map(({ input: e }) => e),
        n.expectVersion,
      );
      if (!a.ok) return l(a.failure, a.version);
      for (let [e, { input: n, key: i }] of r.entries()) {
        let { anchor: r, first: o, count: s } = a.planned[e],
          c = a.receipts.slice(o, o + s);
        t.set(n.id, {
          key: i,
          suggest: { author: n.suggest.author, date: n.suggest.date },
          record: {
            id: n.id,
            state: `proposed`,
            paragraph: {
              kind: `session`,
              sessionId: r.sessionId,
              story: r.story,
              paraId: r.paraId,
            },
            revisionIds: [...new Set(c.flatMap((e) => e.revisionIds))],
            changed: c.some((e) => e.changed),
          },
        });
      }
      return (c(), { ok: !0, snapshot: s() });
    };
  return {
    propose(t) {
      let n = () => d(t);
      return e.sharedReads ? e.sharedReads(n) : n();
    },
    setStates: (n) => {
      if ((u(), !n || typeof n != `object` || !Array.isArray(n.changes)))
        throw TypeError(`a proposal state request needs a changes array`);
      if (n.expectVersion !== e.version())
        return l({
          code: `stale-version`,
          message: `the document changed since the expected version was read`,
        });
      if (n.expectPreviewVersion !== r)
        return l({
          code: `stale-preview`,
          message: `the proposals are at preview version ${r}, not ${n.expectPreviewVersion}`,
        });
      let i = /* @__PURE__ */ new Map();
      for (let e of n.changes) {
        if (!e || typeof e.id != `string`) throw TypeError(`a state change needs an id`);
        if (e.state !== `proposed` && e.state !== `accepted` && e.state !== `rejected`)
          return l({
            code: `invalid-step`,
            message: `proposal ${e.id} cannot be set to ${JSON.stringify(e.state)}`,
            proposalId: e.id,
          });
        if (!t.has(e.id))
          return l({
            code: `unknown-proposal`,
            message: `no proposal has id ${e.id}`,
            proposalId: e.id,
          });
        let n = i.get(e.id);
        if (n !== void 0 && n !== e.state)
          return l({
            code: `invalid-step`,
            message: `proposal ${e.id} is set to two states`,
            proposalId: e.id,
          });
        i.set(e.id, e.state);
      }
      let a = !1;
      for (let [e, n] of i) {
        let r = t.get(e);
        r.record.state !== n && ((r.record = { ...r.record, state: n }), (a = !0));
      }
      return (a && ((r += 1), c()), { ok: !0, snapshot: s() });
    },
    withdraw: (n) => {
      if ((u(), !n || typeof n != `object` || !Array.isArray(n.ids)))
        throw TypeError(`a withdrawal request needs an ids array`);
      for (let e of n.ids)
        if (typeof e != `string`) throw TypeError(`a proposal id must be a string`);
      let i = [...new Set(n.ids)].filter((e) => t.has(e));
      if (i.length === 0) return { ok: !0, snapshot: s() };
      if (n.expectVersion !== e.version())
        return l({
          code: `stale-version`,
          message: `the document changed since the expected version was read`,
        });
      let a = new Set(i),
        o = /* @__PURE__ */ new Map();
      for (let [e, { record: n }] of t) if (!a.has(e)) for (let t of n.revisionIds) o.set(t, e);
      let d = /* @__PURE__ */ new Map();
      for (let e of i) {
        let { record: n } = t.get(e);
        for (let t of n.revisionIds) {
          let n = o.get(t);
          if (n !== void 0)
            return l({
              code: `tracked-revision-conflict`,
              message: `proposal ${e} shares revision ${t} with proposal ${n}`,
              proposalId: e,
            });
          d.set(t, e);
        }
      }
      let f = gh(s()) ?? {},
        p = [...d.keys()],
        m = Ch(e, {
          owned: p,
          accept: p.filter((e) => f[e] === `accepted`),
          reject: p.filter((e) => f[e] !== `accepted`),
          proposalIds: Object.fromEntries(d),
          suggested: Object.fromEntries([...d].map(([e, n]) => [e, t.get(n).suggest])),
        });
      if (!m.ok) return l(m.failure);
      let h = !1;
      for (let e of i) ((h ||= t.get(e).record.state !== `proposed`), t.delete(e));
      return (h && (r += 1), c(), { ok: !0, snapshot: s() });
    },
    snapshot: s,
    reconcile() {
      if (i || t.size === 0) return;
      let n = new Set(e.listRevisions().map(({ revisionId: e }) => e)),
        a = !1,
        o = !1;
      for (let [e, r] of t) {
        let i = r.record.revisionIds.filter((e) => n.has(e));
        i.length !== r.record.revisionIds.length &&
          ((a = !0),
          (o ||= r.record.state !== `proposed`),
          i.length === 0 ? t.delete(e) : (r.record = { ...r.record, revisionIds: i }));
      }
      (o && (r += 1), a && c());
    },
    exportState() {
      return structuredClone(i?.proposals ?? { previewVersion: r, entries: [...t.values()] });
    },
    mirror(e) {
      let n = e === null,
        a = () => {
          let { version: e, ...t } = s();
          return JSON.stringify(_h(n ? { version: e, ...t } : t));
        },
        o = a();
      if (e) i = structuredClone(e);
      else if (i) {
        t.clear();
        for (let e of i.proposals.entries) t.set(e.record.id, e);
        ((r = i.proposals.previewVersion), (i = null));
      }
      a() !== o && c();
    },
    subscribe(e) {
      if (typeof e != `function`) throw TypeError(`proposal listener must be a function`);
      return (
        n.add(e),
        () => {
          n.delete(e);
        }
      );
    },
    reset() {
      i ||
        t.size === 0 ||
        ([...t.values()].some(({ record: e }) => e.state !== `proposed`) && (r += 1),
        t.clear(),
        c());
    },
    destroy() {
      ((i = null), t.clear(), n.clear());
    },
  };
}
function Th(e) {
  let t = JSON.parse(e);
  return t
    ? { story: t.story, anchor: Uint8Array.from(t.anchor), head: Uint8Array.from(t.head) }
    : null;
}
var Eh = /* @__PURE__ */ new WeakMap();
function Dh() {
  if (typeof crypto < `u` && typeof crypto.getRandomValues == `function`) {
    let e = /* @__PURE__ */ new Uint32Array(1);
    return (crypto.getRandomValues(e), e[0]);
  }
  return Math.floor(Math.random() * 4294967295);
}
function Oh(e) {
  return JSON.stringify(
    `revisionId` in e
      ? { revisionId: e.revisionId }
      : {
          story: e.story,
          startPara: e.start.paraId,
          startOffset: e.start.offset,
          endPara: e.end.paraId,
          endOffset: e.end.offset,
        },
  );
}
function kh(e) {
  return JSON.stringify(
    e.map((e) => ({
      story: e.story,
      startPara: e.start.paraId,
      startOffset: e.start.offset,
      endPara: e.end.paraId,
      endOffset: e.end.offset,
    })),
  );
}
function Ah(e) {
  return e.kind === `search` ? e.within.story : e.story;
}
function jh(e) {
  return e.buffer instanceof ArrayBuffer &&
    e.byteOffset === 0 &&
    e.byteLength === e.buffer.byteLength
    ? e.buffer
    : new Uint8Array(e).buffer;
}
function Mh(e) {
  if (e instanceof Error && e.name === `PeerMetadataError`) {
    let t = e.code;
    if (typeof t == `string`) return new mh(t, e.message);
  }
  return e;
}
function Nh(e, t) {
  let n = JSON.parse(e);
  if (typeof n != `object` || !n || Array.isArray(n))
    throw TypeError(`DOCX host metadata must be an object`);
  let r = n;
  if (!Array.isArray(r.referencedFonts) || !r.referencedFonts.every((e) => typeof e == `string`))
    throw TypeError(`DOCX host referencedFonts must be a string array`);
  let i = r.unusedScriptFonts ?? [];
  if (!Array.isArray(i) || !i.every((e) => typeof e == `string`))
    throw TypeError(`DOCX host unusedScriptFonts must be a string array`);
  let a = Fm(r.envelope, jh(t));
  return {
    document: a.document,
    referencedFonts: r.referencedFonts,
    unusedScriptFonts: i,
    ...(r.wholeBody === !0 ? { wholeBody: !0 } : {}),
    embeddedFonts: a.embeddedFonts,
    ...(a.fontTableRelationshipsXml === void 0
      ? {}
      : { fontTableRelationshipsXml: a.fontTableRelationshipsXml }),
  };
}
function Ph(e, t) {
  let n = new Set(JSON.parse(e.list_comments()).map((e) => e.id));
  for (let r of t ?? [])
    (!n.has(String(r.id)) && r.parentId === void 0) ||
      e.seed_comment_metadata_json(
        String(r.id),
        JSON.stringify({
          author: r.author ?? ``,
          date: r.date ?? ``,
          done: r.done ?? !1,
          parentId: r.parentId === void 0 ? null : String(r.parentId),
          body: r.blockContent ?? r.content,
        }),
      );
}
var Fh = /* @__PURE__ */ new WeakMap(),
  Ih = /* @__PURE__ */ new WeakMap();
function Lh(e) {
  Ih.delete(e);
}
function Rh(e) {
  return e.byteOffset === 0 && e.byteLength === e.buffer.byteLength ? e.buffer : null;
}
var zh = /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/;
function Bh(e, t, n) {
  let r = e,
    i = /* @__PURE__ */ new Map(),
    a = [],
    o = !1,
    s = !1,
    c = 0,
    l = 0,
    u = !1,
    d = !1,
    f,
    p = null,
    m = [],
    h = /* @__PURE__ */ new Map(),
    g = /* @__PURE__ */ new Map(),
    _ = null,
    v = !1,
    y = 0,
    b = !1,
    ee = null,
    te = (e) => (
      e.layoutJson !== void 0 &&
        ee !== null &&
        ((_ = ee), (v = !0), (y += 1), (b = !1), (ee = null)),
      e
    ),
    x = 0,
    ne = 0,
    S = n?.source ?? null,
    C = n ? Up(n.host.document) : null,
    w = null,
    T = null,
    re = () => {
      let t = S;
      if (!t) return null;
      let n = Ih.get(e);
      if (n?.source !== t) {
        let r = e.materialize_docx();
        if (r === void 0) return null;
        ((n = { source: t, document: Pm(r, jh(t)).document }), Ih.set(e, n));
      }
      let r = Rh(t);
      return (r && Fh.set(r, Wp(n.document)), n.document);
    },
    ie = 0,
    E = null,
    ae = () => {
      if (!E || E.revision !== ie) {
        let t = /* @__PURE__ */ new Map();
        if (!s)
          try {
            let n = JSON.parse(e.header_footer_aliases_json());
            typeof n == `object` &&
              n &&
              Object.getPrototypeOf(n) === Object.prototype &&
              Object.values(n).every((e) => typeof e == `string`) &&
              (t = new Map(Object.entries(n)));
          } catch {}
        E = { revision: ie, aliases: t };
      }
      return E.aliases;
    },
    oe = () => {
      ((ie += 1), (f = void 0), (p = null));
    },
    se = () => {
      if (!(s || u || l !== 0)) {
        u = !0;
        try {
          for (; !s && a.length > 0;) {
            let e = a.shift();
            if (!e) break;
            for (let [t, n] of [...i]) {
              if (s) return;
              if (i.get(t) === n)
                try {
                  n(e.update.slice(), e.origin);
                } catch {}
            }
          }
        } finally {
          ((u = !1), s && (a.length = 0));
        }
      }
    },
    ce = !1,
    D = !1,
    O = (e) => {
      if (ce) throw Error(`A document preview is display-only`);
      return le(e);
    },
    le = (e) => {
      (oe(), (l += 1));
      try {
        return e();
      } finally {
        (--l, l === 0 && se());
      }
    },
    ue = (e) => (e ? { anchor: { ...e.anchor }, head: { ...e.head } } : null),
    de = () => {
      let t = JSON.parse(e.part_metadata_json()),
        n = JSON.parse(e.document_properties_json()),
        r = C ? JSON.parse(C.metadata) : void 0,
        i = JSON.parse(e.section_margins_json());
      return { ...(Vu(t.body) ?? Vu(n.metadata?.body) ?? Vu(r)), ...i.final };
    },
    k = (t) => {
      ((d ||= (e.track_undo(), !0)), t !== void 0 && (e.select_story(t), A(t)));
    },
    A = (e) => {
      Zp(F, e);
    },
    j = (e) => (A(e.createdStoryIds), A(e.deletedStoryIds), A(e.changedStoryIds), e),
    fe = () => (f === void 0 ? JSON.parse(e.selection()) : f)?.head.story ?? `all`,
    pe = () => {
      o ||=
        (e.set_update_observer((e, t) => {
          (t !== 0 && t !== 1) ||
            ((ie += 1), a.push({ update: e.slice(), origin: t === 0 ? `local` : `remote` }), se());
        }),
        !0);
    },
    me = () => {
      !o || i.size > 0 || s || ((a.length = 0), e.clear_update_observer(), (o = !1));
    },
    M = /* @__PURE__ */ new Map(),
    N = 0,
    he = () => {
      (M.clear(), (N += 1));
    },
    ge = (t, n, r = {}) => {
      let i = t.slice();
      (A(`all`), he());
      let a = Nh(
        O(() => {
          e.set_media_tokens(r.mediaTokens === !0);
          let a;
          try {
            (Lh(e), (a = e.open_docx(i, n, r.generation, Eh.get(t))));
          } catch (e) {
            throw th(e);
          }
          return (P.reset(), a);
        }),
        i,
      );
      return (
        n && O(() => Ph(e, a.document.package.document.comments)),
        ve(a),
        (S = i),
        (C = Up(a.document)),
        (w = n ? lh(F) : null),
        (D = !1),
        a
      );
    },
    _e = (t) => {
      if (s || !t.startsWith(`media:`)) return null;
      let n = M.get(t);
      return (n === void 0 && ((n = e.media_data_url(t) ?? null), M.set(t, n)), n);
    },
    ve = (e) => (Kp(e.document.package.document.comments, _e), e),
    ye = null,
    be = {
      version: () => e.version(),
      resolveParagraphAnchor: (e) => F.resolveParagraphAnchor(e),
      findText: (e) => F.findText(e),
      readParagraphs: (e) => F.readParagraphs(e),
      applyEdits: (e) => F.applyEdits(e),
      listRevisions: () => F.listRevisions(),
      revisionStamps: (t) => JSON.parse(e.revision_stamps_json(JSON.stringify(t))),
      settleRevisions: (t, n) => {
        let r = F.storiesChangedSince(2 ** 53 - 1).revision,
          i = JSON.parse(e.settle_revisions_json(JSON.stringify({ accept: t, reject: n })));
        return (A(F.storiesChangedSince(r).stories), i.ok ? void 0 : i.failure);
      },
      ...(typeof e.begin_shared_reads == `function` && typeof e.end_shared_reads == `function`
        ? {
            sharedReads: (t) => {
              e.begin_shared_reads();
              try {
                return t();
              } finally {
                e.end_shared_reads();
              }
            },
          }
        : {}),
    },
    P = wh(be),
    xe = /* @__PURE__ */ new Set(),
    F = {
      clientId: t,
      openDocxPreview: (t, n, r) => {
        (A(`all`), he(), Lh(e));
        let i = le(() =>
          r === void 0 ? e.open_docx_preview(t, n) : e.open_docx_preview_with_budget(t, n, r),
        );
        return i === void 0 ? null : ((ce = !0), (D = !0), ve(Nh(i, t)));
      },
      isDisplayOnly: () => ce,
      markDisplayOnly: () => {
        ((ce = !0), (D = !0));
      },
      setPartialDocument: (t) => {
        ((D = t), e.set_partial_document(t));
      },
      layoutDocumentWithRegionsPrefixRetainedJson: (t, n) => {
        let r = e.layout_document_with_regions_prefix_retained_json(t, n);
        return ((_ = t), (v = !0), (y += 1), (b = !1), r);
      },
      registerFont: (t) => {
        let n = e.register_measure_font(t);
        return (m.push(t.slice()), (x += 1), n);
      },
      registerSubstituteFont: (t, n) => {
        let r = e.register_substitute_measure_font(t, n);
        return (m.push({ substituteOf: t, family: n }), (x += 1), r);
      },
      clearFonts: () => {
        (e.clear_measure_fonts(), (m.length = 0), g.clear(), (x += 1), (ne = x));
      },
      measureParagraphJson: (t) => {
        let n = e.measure_paragraph_json(t);
        return (g.set(t, t), n);
      },
      layoutDocumentJson: (t) => {
        let n = e.layout_document_json(t);
        return ((_ = t), (v = !1), (y += 1), (b = !1), n);
      },
      layoutFontRequirementsJson: (t) => e.layout_font_requirements_json(t),
      layoutDocumentWithRegionsJson: (t) => {
        let n = e.layout_document_with_regions_json(t);
        return ((_ = t), (v = !0), (y += 1), (b = !1), n);
      },
      layoutDocumentWithRegionsRetainedJson: (t) => {
        let n = e.layout_document_with_regions_retained_json(t);
        return ((_ = t), (v = !0), (y += 1), (b = !1), n);
      },
      layoutDocumentWithRegionsRetainedMeta: (t) => {
        let n = zu(e.layout_document_with_regions_retained_meta(t));
        return ((_ = t), (v = !0), (y += 1), (b = !1), n);
      },
      retainedLayoutJson: () => e.retained_layout_json(),
      beginRegionLayout: (t) => ((ee = t), te(JSON.parse(e.begin_region_layout(t)))),
      resumeRegionLayout: (t) => te(JSON.parse(e.resume_region_layout(t))),
      adoptResidentWorkerLayout: (e) => ((_ = e), (v = !0), (y += 1), (b = !0), y),
      residentLayoutInWorker: () => b,
      retainedKernelInputsJson: (t) => {
        if (b) throw Error(`the retained layout was computed in the document worker`);
        if (t !== y) throw Error(`retained layout revision mismatch: expected ${t}, current ${y}`);
        return e.retained_kernel_inputs_json();
      },
      buildDisplayListJson: (t) => e.build_display_list_json(t),
      resetFrameBase: () => {
        s || e.reset_frame_base();
      },
      buildDisplayListFrame: (t, n) => e.build_display_list_frame(t, n),
      setDisplayWindow: (t, n) => e.set_display_window(t, n),
      setDisplayRetainBuiltPages: (t) => e.set_display_retain_built_pages(t),
      setWindowedIncrementalBuilds: (t) => e.set_windowed_incremental_builds(t),
      buildDisplayPagesFrame: (t, n) => e.build_display_pages_frame(Uint32Array.from(t), n),
      releaseDisplayPagesFrame: (t, n) => {
        let r = e.release_display_pages_frame(Uint32Array.from(t), n);
        return r.length === 0 ? null : r;
      },
      residentCaretSnapshot: () => JSON.parse(e.resident_caret_snapshot_json()),
      applyInput: (t, n) => (k(), A(fe()), O(() => e.apply_input(t, n))),
      applyDelete: (t, n, r = 1) => (k(), A(fe()), O(() => e.apply_delete(t, n, r))),
      residentDeletedUnits: () => e.resident_deleted_units(),
      applyInputProfiled: (t, n) => (
        k(),
        A(fe()),
        {
          frame: O(() => e.apply_input_profiled(t, n)),
          profile: JSON.parse(e.apply_input_profile_json()),
        }
      ),
      applyDeleteProfiled: (t, n, r = 1) => (
        k(),
        A(fe()),
        {
          frame: O(() => e.apply_delete_profiled(t, n, r)),
          profile: JSON.parse(e.apply_input_profile_json()),
        }
      ),
      residentWorkerSnapshot: (n) => {
        if (!_ || (!v && h.size === 0)) return null;
        let r = ye !== null,
          i = r ? `null` : e.selection(),
          a = r ? void 0 : e.media_sources_json(),
          o = r ? void 0 : e.note_separators_state(),
          s = n?.knownFontsRevision,
          c = s != null && Number.isInteger(s) && s >= ne && s <= x ? s : void 0,
          l = c === void 0 ? m : m.slice(m.length - (x - c)),
          u = null;
        if (!r && n?.knownStateVector)
          try {
            u = e.encode_diff(n.knownStateVector.slice());
          } catch {
            u = null;
          }
        return {
          clientId: t,
          ...(r ? { workerAuthoritative: !0 } : {}),
          state: r ? /* @__PURE__ */ new Uint8Array() : (u ?? e.encode_state()),
          selection: JSON.parse(i),
          fonts: l.map((e) => (e instanceof Uint8Array ? e.slice() : { ...e })),
          fontsRevision: x,
          ...(c === void 0 ? {} : { fontsBaseRevision: c }),
          renderInputs: [...h].map(([e, t]) => ({ story: e, env: structuredClone(t) })),
          measureInputs: [...g.values()],
          layoutInput: _,
          layoutWithRegions: v,
          layoutRevision: y,
          ...(D ? { partialDocument: !0 } : {}),
          ...(a ? { mediaSources: a } : {}),
          ...(o?.length ? { noteSeparators: o } : {}),
        };
      },
      residentWorkerProbe: () => (!_ || (!v && h.size === 0) ? null : { layoutRevision: y }),
      displayHitTestRegionsJson: (t, n, r) => e.display_hit_test_regions_json(t, n, r),
      displayVerticalMoveJson: (t, n, r) => e.display_vertical_move_json(t, n, r),
      displayRangeRectsJson: (t, n) => e.display_range_rects_json(t, n),
      displayRangeRectsOnPagesJson: (t, n, r, i) => {
        let a = e.display_range_rects_on_pages_json;
        return a
          ? a.call(e, t, n, r, i)
          : JSON.stringify(
              JSON.parse(e.display_range_rects_json(t, n)).filter(
                (e) => e.pageIndex >= r && e.pageIndex <= i,
              ),
            );
      },
      displayRangeRectsRegionJson: (t, n, r, i) => e.display_range_rects_region_json(t, n, r, i),
      outlineGlyphJson: (t, n) => e.outline_glyph_json(t, n),
      loadState: (t) => {
        (A(`all`),
          O(() => {
            (e.load(t), P.reset());
          }),
          C && !w && (w = lh(F)));
      },
      encodePeerMetadata: () => {
        if (typeof r.encode_peer_metadata != `function`)
          throw new mh(`missing-capability`, `Editing wasm cannot encode peer metadata`);
        try {
          return r.encode_peer_metadata();
        } catch (e) {
          throw Mh(e);
        }
      },
      bootstrapPeer: (t, n, i, a, o = {}) => {
        if ((hh(n), typeof r.bootstrap_peer != `function`))
          throw new mh(`missing-capability`, `Editing wasm cannot bootstrap peers`);
        let s = i?.slice() ?? S;
        if (!s) throw new mh(`source-required`, `Peer bootstrap requires retained source bytes`);
        let { wholeBody: c, ...l } = a,
          u = { ...l, document: { ...a.document, originalBuffer: jh(s) }, unusedScriptFonts: [] },
          d = Up(u.document),
          f = r.bootstrap_peer;
        return (
          O(() => {
            try {
              (Lh(e), f.call(e, t, n, i === void 0 ? void 0 : s));
            } catch (e) {
              throw Mh(e);
            }
            (e.set_media_tokens(o.mediaTokens === !0),
              A(`all`),
              he(),
              (S = s),
              (C = d),
              (w = lh(F)),
              (D = !1),
              P.reset());
          }),
          ve(u)
        );
      },
      seedFromDocx: (e, t) => ge(e, !0, t),
      openDocx: ge,
      beginOpening: (t) => {
        O(() => {
          (e.begin_opening(t), P.reset());
        });
      },
      seedOpaqueSequences: (t) => {
        (A(`all`), O(() => e.seed_opaque_sequences(JSON.stringify(t))));
      },
      mediaSource: (t) => {
        if (s || !t.startsWith(`media:`)) return null;
        let n = e.media_bytes(t),
          r = n && e.media_type(t);
        return n && r ? { bytes: n, mimeType: r } : null;
      },
      loadMediaSources: (t) => e.load_media_sources(t),
      loadNoteSeparators: (t) => e.load_note_separators(t),
      mediaDataUrl: _e,
      mediaScope: () => N,
      materializeDocx: () => {
        let e = S;
        if (!e) return null;
        let t = re();
        return t
          ? { ...structuredClone({ ...t, originalBuffer: void 0 }), originalBuffer: jh(e) }
          : null;
      },
      loadStories: (t) => (
        A(t.map((e) => e.storyId)),
        O(() => JSON.parse(e.load_json(JSON.stringify(t))))
      ),
      encodeState: () => e.encode_state(),
      encodeStateVector: () => e.encode_state_vector(),
      encodeStateAsUpdate: (t) => (t === void 0 ? e.encode_state() : e.encode_diff(t.slice())),
      encodeStateAsUpdateChunks: (t, n) => {
        if (!Number.isSafeInteger(n) || n < 1 || n > 4294967295)
          throw RangeError(`maxChunkBytes must be a positive 32-bit integer`);
        return e.encode_diff_chunks(t.slice(), n);
      },
      applyUpdate: (t) => (A(`all`), O(() => JSON.parse(e.apply_update_with_inference(t)))),
      applyUpdateChunks: (t) => {
        (A(`all`), O(() => e.apply_update_chunks([...t])));
      },
      applyLocalUpdate: (t) => {
        (k(), A(`all`), O(() => e.apply_local_update(t)));
      },
      applyHostUpdate: (t, n) => {
        (A(n ?? `all`), O(() => e.apply_host_update(t)));
      },
      onUpdate: (e) => {
        if (s) throw Error(`yrs session is destroyed`);
        if (typeof e != `function`) throw TypeError(`update listener must be a function`);
        let t = c++;
        (i.set(t, e), pe());
        let n = !0;
        return () => {
          n && ((n = !1), i.delete(t), me());
        };
      },
      encodeStickyPosition: (t) => ({
        story: t.story,
        encoded: e.encode_sticky_position(t.story, t.paraId, t.offset),
      }),
      resolveStickyPosition: (t) => {
        try {
          return JSON.parse(e.resolve_sticky_position(t.story, t.encoded));
        } catch {
          return null;
        }
      },
      setSelection: (t, n = t) => {
        if (t.story !== n.story) throw Error(`yrs selection must stay inside one story`);
        (e.set_selection(t.story, t.paraId, t.offset, n.paraId, n.offset),
          (f = { anchor: { ...t }, head: { ...n } }));
      },
      selection: () => (f !== void 0 || (f = JSON.parse(e.selection())), ue(f)),
      encodeSelection: () => Th(e.encoded_selection()),
      resolveSelection: (t) => {
        try {
          return JSON.parse(e.resolve_encoded_selection(t.story, t.anchor, t.head));
        } catch {
          return null;
        }
      },
      setCellSelection: (t) => e.set_cell_selection(JSON.stringify(t)),
      cellSelection: () => JSON.parse(e.cell_selection()),
      beginUndoCapture: k,
      addUndoBoundary: () => e.add_undo_boundary(),
      setUndoCaptureMode: (t) => e.set_undo_capture_mode(t),
      undoCaptureMode: () => e.undo_capture_mode(),
      historyStories: () => e.history_stories(),
      undo: () =>
        O(() => {
          let t = e.undo();
          return (t && A(e.history_stories()), t);
        }),
      redo: () =>
        O(() => {
          let t = e.redo();
          return (t && A(e.history_stories()), t);
        }),
      canUndo: () => e.can_undo(),
      canRedo: () => e.can_redo(),
      createStory: (t, n, r = `Normal`, i = `left`) => (
        A(t),
        O(() => JSON.parse(e.create_story(t, n, r, i)))
      ),
      deleteStory: (t) => (A(t), O(() => e.delete_story(t))),
      insertTable: (t, n, r, i) => (
        k(t.story),
        O(() => j(JSON.parse(e.insert_table(t.story, t.paraId, t.offset, n, r, i?.name, i?.date))))
      ),
      insertTableFragment: (t, n, r) => (
        k(t.story),
        O(() =>
          j(
            JSON.parse(
              e.insert_table_fragment(
                t.story,
                t.paraId,
                t.offset,
                JSON.stringify(n),
                r?.name,
                r?.date,
              ),
            ),
          ),
        )
      ),
      validateTableFragment: (t) => {
        e.validate_table_fragment(JSON.stringify(t));
      },
      insertRow: (t, n, r) => (
        k(t.story),
        O(() => j(JSON.parse(e.insert_row(JSON.stringify(t), n === `below`, r?.name, r?.date))))
      ),
      insertColumn: (t, n) => (
        k(t.story),
        O(() => j(JSON.parse(e.insert_column(JSON.stringify(t), n === `right`))))
      ),
      deleteRow: (t, n) => (
        k(t.anchor.story),
        O(() => j(JSON.parse(e.delete_row(JSON.stringify(t), n?.name, n?.date))))
      ),
      deleteColumn: (t) => (
        k(t.anchor.story),
        O(() => j(JSON.parse(e.delete_column(JSON.stringify(t)))))
      ),
      deleteTable: (t) => (k(t.story), O(() => j(JSON.parse(e.delete_table(JSON.stringify(t)))))),
      mergeCells: (t) => (
        k(t.anchor.story),
        O(() => j(JSON.parse(e.merge_cells(JSON.stringify(t)))))
      ),
      splitCell: (t, n, r) => (
        k(t.story),
        O(() => j(JSON.parse(e.split_cell(JSON.stringify(t), n, r))))
      ),
      setCellShading: (t, n) => (
        k(t.anchor.story),
        O(() => j(JSON.parse(e.set_cell_shading(JSON.stringify(t), n ?? void 0))))
      ),
      setCellTextFormat: (t, n) => (
        k(t.anchor.story),
        O(() => j(JSON.parse(e.set_cell_text_format(JSON.stringify(t), JSON.stringify(n)))))
      ),
      setCellBorders: (t, n) => (
        k(t.anchor.story),
        O(() => j(JSON.parse(e.set_cell_borders(JSON.stringify(t), JSON.stringify(n)))))
      ),
      setColumnWidth: (t, n) => (
        k(t.story),
        O(() => j(JSON.parse(e.set_column_width(JSON.stringify(t), n))))
      ),
      setTableWidth: (t, n) => (
        k(t.story),
        O(() => j(JSON.parse(e.set_table_width(JSON.stringify(t), n))))
      ),
      setTableProperties: (t, n) => (
        k(t.story),
        O(() => j(JSON.parse(e.set_table_properties(JSON.stringify(t), JSON.stringify(n)))))
      ),
      insertText: (t, n, r) => (
        k(t.story),
        O(() => JSON.parse(e.insert_text(t.story, t.paraId, t.offset, n, r?.name, r?.date)))
      ),
      insertLineBreak: (t, n) => (
        k(t.story),
        O(() => JSON.parse(e.insert_line_break(t.story, t.paraId, t.offset, n?.name, n?.date)))
      ),
      deleteRange: (t, n) => (
        k(t.story),
        O(() =>
          JSON.parse(
            e.delete_range(
              t.story,
              t.start.paraId,
              t.start.offset,
              t.end.paraId,
              t.end.offset,
              n?.name,
              n?.date,
            ),
          ),
        )
      ),
      replaceRange: (t, n, r) => (
        k(t.story),
        O(() =>
          JSON.parse(
            e.replace_range(
              t.story,
              t.start.paraId,
              t.start.offset,
              t.end.paraId,
              t.end.offset,
              n,
              r?.name,
              r?.date,
            ),
          ),
        )
      ),
      splitParagraph: (t, n) => (
        k(t.story),
        O(() => JSON.parse(e.split_paragraph(t.story, t.paraId, t.offset, n?.name, n?.date)))
      ),
      mergeParagraphs: (t, n, r) => (
        k(t),
        O(() => JSON.parse(e.merge_paragraphs(t, n, r?.name, r?.date)))
      ),
      toggleMark: (t, n) => {
        (k(t.story),
          O(() =>
            e.toggle_mark(
              t.story,
              t.start.paraId,
              t.start.offset,
              t.end.paraId,
              t.end.offset,
              JSON.stringify(n),
            ),
          ));
      },
      formatRange: (t, n) => {
        (k(t.story),
          O(() =>
            e.format_range(
              t.story,
              t.start.paraId,
              t.start.offset,
              t.end.paraId,
              t.end.offset,
              JSON.stringify(n),
            ),
          ));
      },
      setHyperlink: (t, n) => {
        (k(t.story),
          O(() =>
            e.set_hyperlink(
              t.story,
              t.start.paraId,
              t.start.offset,
              t.end.paraId,
              t.end.offset,
              JSON.stringify(n),
            ),
          ));
      },
      clearFormatting: (t) => {
        (k(t.story),
          O(() =>
            e.clear_formatting(t.story, t.start.paraId, t.start.offset, t.end.paraId, t.end.offset),
          ));
      },
      applyParagraphStyle: (t, n, r) => {
        (k(t.story),
          O(() =>
            e.apply_paragraph_style(
              t.story,
              t.start.paraId,
              t.start.offset,
              t.end.paraId,
              t.end.offset,
              n,
              r?.name,
              r?.date,
            ),
          ));
      },
      setParagraphAttrs: (t, n, r) => {
        (k(t.story),
          O(() =>
            e.set_paragraph_attrs(
              t.story,
              t.start.paraId,
              t.start.offset,
              t.end.paraId,
              t.end.offset,
              JSON.stringify(n),
              r?.name,
              r?.date,
            ),
          ));
      },
      insertImage: (t, n, r) => (
        k(t.story),
        O(() =>
          JSON.parse(
            e.insert_image(t.story, t.paraId, t.offset, JSON.stringify(n), r?.name, r?.date),
          ),
        )
      ),
      setContentControlValue: (t, n) => {
        (k(), A(`all`), O(() => e.set_content_control_value(t, JSON.stringify(n))));
      },
      setContentControlValueAt: (t, n) => {
        (k(t.story),
          typeof n == `string` && A(`all`),
          O(() => e.set_content_control_value_at(t.story, t.paraId, t.offset, JSON.stringify(n))));
      },
      clearContentControlValue: (t) => {
        (k(), A(`all`), O(() => e.clear_content_control_value(t)));
      },
      setImageGeometry: (t, n) => {
        (k(), A(`all`), O(() => e.set_image_geometry(t, JSON.stringify(n))));
      },
      setImageGeometryAt: (t, n) => {
        (k(t.story),
          O(() => e.set_image_geometry_at(t.story, t.paraId, t.offset, JSON.stringify(n))));
      },
      insertPageBreak: (t) => (
        k(t.story),
        O(() => {
          let n = oh(F, e, t);
          return (e.insert_page_break(n.story, n.paraId, n.offset), n);
        })
      ),
      insertSectionBreak: (t, n) => {
        (k(t.story),
          O(() => {
            let r = {};
            (sh(
              F,
              e,
              t,
              (t) => {
                if (t) return t;
                let i = de();
                if (
                  ((r.metadata = ch(
                    JSON.parse(e.part_metadata_json()),
                    C?.metadata,
                    w ?? lh(F),
                    n,
                  )),
                  !r.metadata)
                )
                  throw Error(`Section break needs the section properties`);
                return i;
              },
              n,
            ),
              r.metadata && e.set_part_metadata(JSON.stringify(r.metadata), `[]`));
          }));
      },
      listSections: () => (F.hasStory(`body`) ? JSON.parse(e.list_sections_json()) : []),
      insertSectionBreakAfter: (e, t) => {
        let n = F.applyEdits({
          expectVersion: F.version(),
          steps: [{ op: `insertSectionBreakAfter`, target: { story: `body`, paraId: e }, kind: t }],
        });
        if (!n.ok) throw new qp(n.failure.code, n.failure.message);
      },
      setSectionProperties: (e, t) => {
        let n = typeof e == `number` ? F.listSections()[e - 1]?.closingParagraphId : e;
        if (!n || (typeof e == `number` && (!Number.isSafeInteger(e) || e < 1)))
          throw new qp(`missing-target`, `Unknown section`);
        let r = F.applyEdits({
          expectVersion: F.version(),
          steps: [{ op: `setSectionProperties`, section: n, properties: t }],
        });
        if (!r.ok) throw new qp(r.failure.code, r.failure.message);
      },
      insertWatermark: (t, n) => {
        (k(t.story), O(() => e.insert_watermark(t.story, t.paraId, t.offset, JSON.stringify(n))));
      },
      applyRawOps: (t, n) => {
        let r = n.some(
          (e) =>
            (e.op === `insertEmbed` && e.kind === `pilcrow`) ||
            (e.op === `setEmbedAttr` && e.key === `paraId`),
        );
        (A(r ? `all` : t), O(() => e.apply_raw_ops(t, JSON.stringify(n))));
      },
      applySeedRawOps: (t, n) => {
        (A(t), O(() => e.apply_seed_raw_ops(t, JSON.stringify(n))));
      },
      setParagraphAttr: (t, n, r) => {
        (A(`all`), O(() => e.set_paragraph_attr(t, n, JSON.stringify(r ?? null))));
      },
      addComment: (t, n, r, i) => (
        A(t.map((e) => e.story)),
        O(() => JSON.parse(e.add_comment(kh(t), n, r, JSON.stringify(i ?? null))))
      ),
      updateComment: (t, n) => {
        (k(),
          O(() => {
            (e.update_comment_metadata_json(t, JSON.stringify(n)), A(`all`));
          }));
      },
      setCommentRanges: (t, n) => {
        (k(),
          O(() => {
            (e.set_comment_ranges(t, kh(n)), A(`all`));
          }));
      },
      acceptChange: (t) => (A(`all`), O(() => JSON.parse(e.accept_change(Oh(t))))),
      rejectChange: (t) => (A(`all`), O(() => JSON.parse(e.reject_change(Oh(t))))),
      selectionContext: (t) => {
        let n = JSON.stringify(t);
        if (p?.key === n) return JSON.parse(p.json);
        let r = e.selection_context(
            t.story,
            t.start.paraId,
            t.start.offset,
            t.end.paraId,
            t.end.offset,
          ),
          i = JSON.parse(r);
        return ((p = { key: n, json: r }), i);
      },
      listRevisions: () => JSON.parse(e.list_revisions()),
      resolveComment: (t) => JSON.parse(e.resolve_comment(t)),
      listComments: () => JSON.parse(e.list_comments()),
      storyIds: () => e.story_ids(),
      hasStory: (t) => !zh.test(t) && e.has_story(t),
      storyLength: (t) => e.story_len(t),
      storyChecksum: (t) => BigInt(e.story_checksum(t)),
      yrsBlocksForStory: (t, n = {}) => {
        let r = e.yrs_blocks_for_story(t, JSON.stringify(n)),
          i = JSON.parse(r);
        return (h.set(t, structuredClone(n)), i);
      },
      paragraphs: (t) => JSON.parse(e.paragraphs(t)),
      searchText: (t, n = {}) => {
        if (!t) return [];
        let r = n.limit ?? 1 / 0;
        if ((!Number.isSafeInteger(r) && r !== 1 / 0) || r < 0)
          throw RangeError(`search limit must be a non-negative safe integer`);
        return JSON.parse(
          e.search_text(
            t,
            n.caseSensitive ?? !1,
            Number.isFinite(r) ? Math.min(r, 4294967295) : void 0,
          ),
        );
      },
      paragraphSpans: (t) => JSON.parse(e.paragraph_spans(t)),
      storySegments: (t) => JSON.parse(e.story_segments(t)),
      storiesChangedSince: (t) => JSON.parse(e.stories_changed_since(t)),
      storySegmentUnitDigests: (t) => JSON.parse(e.story_segment_unit_digests(t)),
      storySegmentUnits: (t, n) => JSON.parse(e.story_segment_units(t, Uint32Array.from(n))),
      tablePayload: (t, n) => {
        if (!Number.isInteger(n) || n < 0 || n > 4294967295) return (e.story_len(t), null);
        let r = e.table_payload(t, n);
        return r === void 0 ? null : JSON.parse(r);
      },
      locateParagraph: (t, n) => JSON.parse(e.locate_paragraph(t, n)),
      paragraphIdCount: (t, n) => e.paragraph_id_count(t, n),
      paragraphIdentities: () => JSON.parse(e.paragraph_identities()),
      persistParagraphIds: () => (A(`all`), O(() => JSON.parse(e.persist_paragraph_ids()))),
      resolveParagraphAnchor: (t) => JSON.parse(e.resolve_paragraph_anchor(JSON.stringify(t))),
      storyParagraphIds: (t) => JSON.parse(e.story_paragraph_ids(t)),
      paragraphSavePlan: () => {
        let t = JSON.parse(e.paragraph_save_plan());
        for (let e of t.splicedParts ?? []) {
          if (!e.changed.length) continue;
          if (!e.paragraphPatches || !e.legacyParagraphs)
            throw Error(
              `DOCX_MINIMAL_PATCH [INVALID_PLAN] ${e.part} p#?: missing producer capability`,
            );
          let t = Om();
          if (t !== null && t !== 1)
            throw Error(
              `DOCX_MINIMAL_PATCH [INVALID_PLAN] ${e.part} p#?: paragraphPatchWriterVersion must report PARAGRAPH_PATCH_WRITER_VERSION=1`,
            );
        }
        return t;
      },
      recordSavedParagraphIds: (t) =>
        O(() => JSON.parse(e.record_saved_paragraph_ids(JSON.stringify(t)))),
      writtenParagraphIds: (t) => JSON.parse(e.written_paragraph_ids(t)),
      runInheritance: (t) => {
        let n = e.run_inheritance(JSON.stringify(t ?? null));
        return {
          attributes: (e, t, r) => JSON.parse(n.attributes(e, t, r ? JSON.stringify(r) : void 0)),
          paragraphFormatting: (e, t) =>
            JSON.parse(n.paragraph_formatting(e, JSON.stringify(t ?? null))) ?? void 0,
          tableAttributes: (e) =>
            JSON.parse(
              n.table_attributes(
                JSON.stringify({
                  formatting: e.formatting,
                  columnWidths: e.columnWidths,
                  rows: e.rows.map((e) => ({
                    formatting: e.formatting,
                    cells: e.cells.map((e) => ({ formatting: e.formatting })),
                  })),
                }),
              ),
            ),
          dispose: () => n.free(),
        };
      },
      exportStructured: (t) => JSON.parse(e.export_structured_json(JSON.stringify(t))),
      exportMarkdown: (t) => JSON.parse(e.export_markdown_json(JSON.stringify(t))),
      exportStructuredWithPages: (t) =>
        JSON.parse(e.export_structured_with_pages_json(JSON.stringify(t), void 0)),
      exportStructuredWithPagesFor: (t, n) =>
        JSON.parse(e.export_structured_with_pages_json(JSON.stringify(t), n)),
      exportSnapshotWithPrivateFonts: (t, n, r, i) =>
        JSON.parse(e.export_snapshot_with_private_fonts_json(t, n, r, JSON.stringify(i))),
      headings: (t) => JSON.parse(e.headings_json(t)),
      listContentControls: (t = {}) => JSON.parse(e.list_content_controls_json(JSON.stringify(t))),
      findContentControls: (t, n = {}) =>
        JSON.parse(e.find_content_controls_json(JSON.stringify(t), JSON.stringify(n))),
      version: () => ye ?? e.version(),
      readParagraphs: (t) => JSON.parse(e.read_paragraphs_json(JSON.stringify(t))),
      readStories: (t) => JSON.parse(e.read_stories_json(JSON.stringify(t))),
      listStories: () => JSON.parse(e.list_stories_json()),
      findText: (t) => JSON.parse(e.find_text_json(JSON.stringify(t))),
      validateEdits: (t) => JSON.parse(e.validate_edits_json(JSON.stringify(t))),
      applyEdits: (t) =>
        O(() => {
          let n = JSON.parse(e.apply_edits_json(JSON.stringify(t)));
          return (n.ok && n.applied && A(n.changedStories), n);
        }),
      proposeChanges: (e) => O(() => P.propose(e)),
      setProposalStates: (e) => P.setStates(e),
      withdrawProposals: (e) => O(() => P.withdraw(e)),
      getProposals: () => P.snapshot(),
      createWorkerProposalRegistry: (t) => {
        if (s) throw Error(`yrs session is destroyed`);
        let n = wh(be);
        return (
          n.mirror({ version: e.version(), proposals: t }),
          n.mirror(null),
          xe.add(n),
          {
            ...n,
            propose: (e) => O(() => n.propose(e)),
            withdraw: (e) => O(() => n.withdraw(e)),
            destroy: () => {
              (n.destroy(), xe.delete(n));
            },
          }
        );
      },
      mirrorWorkerDocument: (e) => {
        ((ye = e?.version ?? null), P.mirror(e));
      },
      workerDocumentMirrored: () => ye !== null,
      onProposalChange: (e) => {
        if (s) throw Error(`yrs session is destroyed`);
        return P.subscribe(e);
      },
      formatTextTarget: (t, n) => (
        k(Ah(t)),
        O(() => JSON.parse(e.format_text_target_json(JSON.stringify(t), JSON.stringify(n))))
      ),
      commentTextTarget: (t, n) => (
        A(Ah(t)),
        O(() =>
          JSON.parse(
            e.comment_text_target_json(
              JSON.stringify(t),
              JSON.stringify({ ...n, body: n.body ?? null }),
            ),
          ),
        )
      ),
      selectionText: (t) =>
        JSON.parse(
          e.selection_text_json(
            t.story,
            t.start.paraId,
            t.start.offset,
            t.end.paraId,
            t.end.offset,
          ),
        ),
      destroy: () => {
        if (!s) {
          ((s = !0),
            oe(),
            (m.length = 0),
            Lh(e),
            (S = null),
            (C = null),
            (w = null),
            he(),
            i.clear(),
            P.destroy());
          for (let e of xe) e.destroy();
          (xe.clear(), (a.length = 0), o && e.clear_update_observer(), e.free());
        }
      },
    };
  return (
    Hp(F, {
      headerFooterAliases: ae,
      materializedSource: re,
      setHeaderFooterAliases: (t) => O(() => e.set_header_footer_aliases(t)),
      sourcePackage: () => (S && C ? { buffer: jh(S), keys: C } : null),
      sourceNoteSeparators: () => {
        let e = S;
        if (!e) return null;
        let t = Rh(e),
          n = t ? Fh.get(t) : T?.source === e ? T.keys : void 0;
        if (n) return n;
        let r = re();
        if (!r) return null;
        let i = Wp(r);
        return (t || (T = { source: e, keys: i }), i);
      },
      compareDocx: (t, n, r) => {
        A(`all`);
        let i = O(() => {
          Lh(e);
          let i = e.compare_docx_json(t, n, r);
          return (P.reset(), i);
        });
        return ((S = t.slice()), (C = null), (w = null), i);
      },
      finishComparedDocx: (t) => e.finish_compared_docx_json(t),
      failComparedDocx: (t) => e.fail_compared_docx_json(t),
    }),
    F
  );
}
function Vh(e) {
  if (!Array.isArray(e.content)) return 2;
  let t = 2;
  for (let n of e.content) {
    if (!n || typeof n != `object` || Array.isArray(n)) continue;
    let e = n;
    e.kind === `text`
      ? (t += typeof e.text == `string` ? e.text.length : 0)
      : e.kind === `sdt`
        ? (t +=
            e.payload && typeof e.payload == `object` && !Array.isArray(e.payload)
              ? Vh(e.payload)
              : 2)
        : (t += 1);
  }
  return t;
}
function Hh(e, t) {
  let n = 0;
  for (let [r, i] of t ?? []) {
    if (r >= e) break;
    n += i - 1;
  }
  return e + n;
}
function Uh(e, t) {
  let n = 0;
  for (let [r, i] of t) {
    let t = r + n;
    if (e <= t) break;
    if (e < t + i) return e - t < t + i - e ? r : r + 1;
    n += i - 1;
  }
  return e - n;
}
function Wh(e, t, n) {
  return e.hasStory(t) ? new Gh(e, t, n) : null;
}
var Gh = class {
  constructor(e, t, n) {
    (K(this, `rootStory`, t),
      K(this, `stories`, /* @__PURE__ */ new Map()),
      K(this, `nodes`, /* @__PURE__ */ new Map()),
      K(this, `tables`, []),
      K(this, `blockBoundaries`, /* @__PURE__ */ new Map()),
      K(this, `source`),
      K(this, `paragraphsById`, /* @__PURE__ */ new Map()),
      (this.source = n ?? { segments: (t) => e.storySegments(t) }),
      this.buildStory(t, 0, 0));
  }
  get size() {
    return this.stories.get(this.rootStory)?.size ?? 0;
  }
  nodeAt(e) {
    return this.nodes.get(e) ?? null;
  }
  allTables() {
    return this.tables;
  }
  tableAtPosition(e) {
    let t = null;
    for (let n of this.tables)
      e < n.start || e > n.start + n.nodeSize || ((!t || n.nodeSize < t.nodeSize) && (t = n));
    return t;
  }
  tableAtStart(e) {
    return this.tables.find((t) => t.start === e) ?? null;
  }
  tableStartForLoc(e) {
    return (
      this.stories.get(e.story)?.tables.find((t) => t.tableIndex === e.tableIndex)?.start ?? null
    );
  }
  cellPosition(e, t, n) {
    let r = this.tableAtStart(e);
    return r
      ? (r.cells.find(
          (e) => e.row <= t && t < e.row + e.rowspan && e.column <= n && n < e.column + e.colspan,
        )?.start ?? null)
      : null;
  }
  targetAt(e) {
    let t = this.stories.get(this.rootStory) ?? null;
    for (let n of this.stories.values())
      e >= n.contentStart && e <= n.contentStart + n.size && (!t || n.depth > t.depth) && (t = n);
    return {
      story: t?.story ?? this.rootStory,
      displayPosition: t ? this.inputPositionAt(t, e) : 0,
      ...(t?.cell ? { cell: t.cell } : {}),
    };
  }
  positionForLoc(e) {
    let t = this.stories.get(e.story),
      n = t ? this.paragraphIndex(t).get(e.paraId) : void 0;
    return !t || !n
      ? null
      : t.contentStart +
          n.displayStart +
          1 +
          Math.min(Hh(Math.max(0, e.offset - n.leading), n.controls), n.length);
  }
  blockBoundaryAt(e) {
    return this.blockBoundaries.get(e) ?? null;
  }
  setBlockBoundary(e, t) {
    this.blockBoundaries.has(e) || this.blockBoundaries.set(e, t);
  }
  paragraphIndex(e) {
    let t = this.paragraphsById.get(e);
    if (!t) {
      t = /* @__PURE__ */ new Map();
      for (let n of e.paragraphs) t.has(n.paraId) || t.set(n.paraId, n);
      this.paragraphsById.set(e, t);
    }
    return t;
  }
  bookmarkPosition(e) {
    for (let t of this.stories.values())
      for (let n of t.paragraphs) {
        let r = this.nodes.get(t.contentStart + n.displayStart)?.attrs.bookmarks;
        if (
          Array.isArray(r) &&
          r.some((t) => typeof t == `object` && !!t && String(t.name ?? ``) === e)
        )
          return t.contentStart + n.displayStart;
      }
    return null;
  }
  buildStory(e, t, n, r) {
    let i = this.stories.get(e);
    if (i) return i;
    let a = { story: e, contentStart: t, size: 0, depth: n, cell: r, paragraphs: [], tables: [] };
    this.stories.set(e, a);
    let o = this.source.segments(e),
      s = 0,
      c = 0,
      l = 0,
      u = [],
      d = 0,
      f = 0,
      p = 0,
      m = 0,
      h = [];
    for (let i of o) {
      if (i.kind === `text`) {
        ((c += i.text.length), (l += i.text.length));
        continue;
      }
      if (i.kind === `pilcrow`) {
        let n = c + 2,
          r = t + f,
          o = {
            kind: `paragraph`,
            start: r,
            nodeSize: n,
            attrs: { ...i.properties, paraId: i.paraId },
            story: e,
          };
        this.nodes.set(r, o);
        for (let t of h)
          (this.setBlockBoundary(t.start, { story: e, paraId: i.paraId, offset: t.offset }),
            this.setBlockBoundary(t.start + t.size, {
              story: e,
              paraId: i.paraId,
              offset: t.offset + 1,
            }));
        ((h = []),
          a.paragraphs.push({
            paraId: i.paraId,
            displayStart: f,
            inputStart: p,
            length: c,
            leading: d,
            controls: u,
          }),
          (p += l + 2 + d),
          (s = f + n),
          (f = s),
          (c = 0),
          (l = 0),
          (u = []),
          (d = 0));
        continue;
      }
      if (i.embedKind === `table`) {
        let r = this.buildTable(i, e, m, t + s, n);
        (a.tables.push(r),
          this.tables.push(r),
          this.nodes.set(r.start, r),
          h.push({ start: r.start, size: r.nodeSize, offset: d }),
          (m += 1),
          (s += r.nodeSize),
          (f = s),
          (d += 1));
        continue;
      }
      if (i.embedKind === `blockSdt`) {
        let a = String(i.payload.story ?? `${e}:sdt0`),
          o = t + s,
          c = {
            kind: `blockSdt`,
            start: o,
            nodeSize: this.buildStory(a, o + 1, n + 1, r).size + 2,
            attrs: i.payload,
            story: e,
          };
        (this.nodes.set(o, c),
          h.push({ start: o, size: c.nodeSize, offset: d }),
          (s += c.nodeSize),
          (f = s),
          (d += 1));
        continue;
      }
      if ((i.embedKind === `pageBreak` || i.embedKind === `columnBreak`) && c === 0) {
        let n = { kind: i.embedKind, start: t + s, nodeSize: 1, attrs: i.payload, story: e };
        (this.nodes.set(n.start, n),
          h.push({ start: n.start, size: n.nodeSize, offset: d }),
          (s += 1),
          (f = s),
          (d += 1));
        continue;
      }
      let o = t + f + 1 + c,
        g = i.embedKind === `sdt` ? Vh(i.payload) : 1;
      (this.nodes.set(o, {
        kind: i.embedKind,
        start: o,
        nodeSize: g,
        attrs: { ...i.payload, ...i.attributes },
        story: e,
      }),
        i.embedKind === `sdt` && u.push([l, g]),
        (c += g),
        (l += 1));
    }
    return ((a.size = Math.max(s, f + (c > 0 ? c + 2 : 0))), a);
  }
  inputPositionAt(e, t) {
    let n = Math.max(0, t - e.contentStart),
      r = e.paragraphs[0];
    for (let t of e.paragraphs) {
      if (t.displayStart > n) break;
      r = t;
    }
    if (!r) return 0;
    let i = Math.min(Math.max(0, n - r.displayStart), r.length + 1);
    return r.inputStart + r.leading + (i === 0 ? 0 : 1 + Uh(i - 1, r.controls));
  }
  buildTable(e, t, n, r, i) {
    let a = Array.isArray(e.payload.rows) ? e.payload.rows : [],
      o = Array.from({ length: a.length }, () => []),
      s = [],
      c = 0;
    return (
      a.forEach((e, a) => {
        let l = r + 1 + c,
          u = Array.isArray(e.cells) ? e.cells : [],
          d = 0,
          f = 0;
        (u.forEach((e, r) => {
          for (; o[a]?.[f];) f += 1;
          let c = Kh(e.tcPr),
            u = qh(c.rowspan),
            p = qh(c.colspan),
            m = String(e.story ?? `${t}:t${n}:r${a}c${r}`),
            h = l + 1 + d,
            g = { story: t, tableIndex: n, row: a, column: f },
            _ = this.buildStory(m, h + 1, i + 1, g).size + 2;
          s.push({
            row: a,
            column: f,
            rowspan: u,
            colspan: p,
            story: m,
            start: h,
            contentStart: h + 1,
            nodeSize: _,
            attrs: c,
          });
          for (let e = a; e < a + u; e += 1) {
            o[e] ?? (o[e] = []);
            for (let t = f; t < f + p; t += 1) o[e][t] = !0;
          }
          ((d += _), (f += p));
        }),
          (c += d + 2));
      }),
      {
        kind: `table`,
        start: r,
        nodeSize: c + 2,
        attrs: e.payload,
        story: t,
        tableIndex: n,
        widthsTwips: Array.isArray(e.payload.grid)
          ? e.payload.grid.filter((e) => typeof e == `number`)
          : [],
        rowCount: a.length,
        cells: s,
      }
    );
  }
};
function Kh(e) {
  return typeof e == `object` && e && !Array.isArray(e) ? e : {};
}
function qh(e) {
  return typeof e == `number` && Number.isInteger(e) && e > 0 ? e : 1;
}
var Jh = 2 ** 53 - 1 - 1;
function Yh(e) {
  if (e >= Jh) throw RangeError(`clientId must be below Number.MAX_SAFE_INTEGER - 1`);
  return e;
}
async function Xh(e) {
  let t = Yh(e?.clientId ?? Dh()),
    n = await import(`./chunk-KCROT4RD-B1UVpxnm.js`);
  return (await n.preloadEditWasm(), Bh(n.createEditSession(t), t));
}
function Zh(e, t, n, r) {
  return [
    {
      family: e,
      metricCompatWith: t,
      weight: 400,
      style: `normal`,
      file: `${n}-Regular.ttf`,
      byteLength: r[0],
    },
    {
      family: e,
      metricCompatWith: t,
      weight: 700,
      style: `normal`,
      file: `${n}-Bold.ttf`,
      byteLength: r[1],
    },
    {
      family: e,
      metricCompatWith: t,
      weight: 400,
      style: `italic`,
      file: `${n}-Italic.ttf`,
      byteLength: r[2],
    },
    {
      family: e,
      metricCompatWith: t,
      weight: 700,
      style: `italic`,
      file: `${n}-BoldItalic.ttf`,
      byteLength: r[3],
    },
  ];
}
var Qh = [
    ...Zh(`Carlito`, `Calibri`, `Carlito`, [628032, 682468, 615236, 808508]),
    ...Zh(`Caladea`, `Cambria`, `Caladea`, [81600, 84492, 83780, 83356]),
    ...Zh(`Liberation Sans`, `Arial`, `LiberationSans`, [410712, 414456, 415816, 408996]),
    ...Zh(
      `Liberation Serif`,
      `Times New Roman`,
      `LiberationSerif`,
      [393576, 370096, 375632, 376772],
    ),
    ...Zh(`Liberation Mono`, `Courier New`, `LiberationMono`, [319508, 307996, 281536, 284068]),
    ...Zh(`Gelasio`, `Georgia`, `Gelasio`, [107588, 107864, 107904, 107932]),
    ...Zh(`Inter`, `Inter`, `Inter`, [341396, 343104, 344784, 346628]),
    ...Zh(`Roboto`, `Roboto`, `Roboto`, [157584, 158316, 163212, 164100]),
    ...Zh(`Source Sans 3`, `Source Sans Pro`, `SourceSans3`, [379576, 379468, 240444, 240384]),
    ...Zh(`DM Sans`, `DM Sans`, `DMSans`, [56856, 56784, 61472, 61324]),
    ...Zh(`Open Sans`, `Open Sans`, `OpenSans`, [130484, 130504, 136020, 135700]),
    ...Zh(`Montserrat`, `Montserrat`, `Montserrat`, [374500, 374640, 384612, 384792]),
    ...Zh(`Poppins`, `Poppins`, `Poppins`, [28468, 28108, 30772, 30388]),
    {
      family: `Oswald`,
      metricCompatWith: `Oswald`,
      weight: 400,
      style: `normal`,
      file: `Oswald-Regular.ttf`,
      byteLength: 78404,
    },
    {
      family: `Oswald`,
      metricCompatWith: `Oswald`,
      weight: 700,
      style: `normal`,
      file: `Oswald-Bold.ttf`,
      byteLength: 78736,
    },
    {
      family: `Heebo`,
      metricCompatWith: `Heebo`,
      weight: 400,
      style: `normal`,
      file: `Heebo-Regular.ttf`,
      byteLength: 42368,
    },
    {
      family: `Heebo`,
      metricCompatWith: `Heebo`,
      weight: 700,
      style: `normal`,
      file: `Heebo-Bold.ttf`,
      byteLength: 42732,
    },
    {
      family: `DM Serif Display`,
      metricCompatWith: `DM Serif Display`,
      weight: 400,
      style: `normal`,
      file: `DMSerifDisplay-Regular.ttf`,
      byteLength: 70440,
    },
    {
      family: `DM Serif Display`,
      metricCompatWith: `DM Serif Display`,
      weight: 400,
      style: `italic`,
      file: `DMSerifDisplay-Italic.ttf`,
      byteLength: 68560,
    },
    {
      family: `Comic Relief`,
      metricCompatWith: `Comic Sans MS`,
      weight: 400,
      style: `normal`,
      file: `ComicRelief-Regular.ttf`,
      byteLength: 80324,
    },
    {
      family: `Comic Relief`,
      metricCompatWith: `Comic Sans MS`,
      weight: 700,
      style: `normal`,
      file: `ComicRelief-Bold.ttf`,
      byteLength: 94684,
    },
    {
      family: `Noto Sans Hebrew`,
      weight: 400,
      style: `normal`,
      file: `NotoSansHebrew-Regular.ttf`,
      byteLength: 26860,
      script: `hebrew`,
    },
    {
      family: `Noto Sans Hebrew`,
      weight: 700,
      style: `normal`,
      file: `NotoSansHebrew-Bold.ttf`,
      byteLength: 26860,
      script: `hebrew`,
    },
    {
      family: `Noto Sans Arabic`,
      weight: 400,
      style: `normal`,
      file: `NotoSansArabic-Regular.ttf`,
      byteLength: 234892,
      script: `arabic`,
    },
    {
      family: `Noto Sans Arabic`,
      weight: 700,
      style: `normal`,
      file: `NotoSansArabic-Bold.ttf`,
      byteLength: 261460,
      script: `arabic`,
    },
    {
      family: `Noto Naskh Arabic`,
      weight: 400,
      style: `normal`,
      file: `NotoNaskhArabic-Regular.ttf`,
      byteLength: 247336,
      script: `arabic`,
    },
    {
      family: `Noto Sans SC`,
      metricCompatWith: `Microsoft YaHei`,
      weight: 400,
      style: `normal`,
      file: `NotoSansSC-Regular.otf`,
      byteLength: 8331336,
      script: `cjk-sc`,
    },
    {
      family: `Noto Serif SC`,
      metricCompatWith: `SimSun`,
      weight: 400,
      style: `normal`,
      file: `NotoSerifSC-Regular.otf`,
      byteLength: 11625800,
      script: `cjk-sc`,
    },
    {
      family: `Noto Sans TC`,
      metricCompatWith: `Microsoft JhengHei`,
      weight: 400,
      style: `normal`,
      file: `NotoSansTC-Regular.otf`,
      byteLength: 5683368,
      script: `cjk-tc`,
    },
    {
      family: `Noto Sans JP`,
      metricCompatWith: `MS Gothic`,
      weight: 400,
      style: `normal`,
      file: `NotoSansJP-Regular.otf`,
      byteLength: 4533028,
      script: `cjk-jp`,
    },
    {
      family: `Noto Sans KR`,
      metricCompatWith: `Malgun Gothic`,
      weight: 400,
      style: `normal`,
      file: `NotoSansKR-Regular.otf`,
      byteLength: 4644748,
      script: `cjk-kr`,
    },
  ],
  $h = {
    helvetica: `arial`,
    times: `times new roman`,
    courier: `courier new`,
    arimo: `arial`,
    "liberation sans": `arial`,
    "nimbus sans": `arial`,
    "helvetica neue": `arial`,
    carlito: `calibri`,
    tinos: `times new roman`,
    "liberation serif": `times new roman`,
    "nimbus roman": `times new roman`,
    cousine: `courier new`,
    "liberation mono": `courier new`,
    "nimbus mono ps": `courier new`,
    caladea: `cambria`,
    simhei: `microsoft yahei`,
    dengxian: `microsoft yahei`,
    微软雅黑: `microsoft yahei`,
    黑体: `microsoft yahei`,
    等线: `microsoft yahei`,
    nsimsun: `simsun`,
    fangsong: `simsun`,
    kaiti: `simsun`,
    宋体: `simsun`,
    仿宋: `simsun`,
    楷体: `simsun`,
    微軟正黑體: `microsoft jhenghei`,
    pmingliu: `microsoft jhenghei`,
    mingliu: `microsoft jhenghei`,
    "dfkai-sb": `microsoft jhenghei`,
    新細明體: `microsoft jhenghei`,
    細明體: `microsoft jhenghei`,
    標楷體: `microsoft jhenghei`,
    "ms pgothic": `ms gothic`,
    meiryo: `ms gothic`,
    "yu gothic": `ms gothic`,
    "ｍｓ ゴシック": `ms gothic`,
    "ｍｓ ｐゴシック": `ms gothic`,
    メイリオ: `ms gothic`,
    游ゴシック: `ms gothic`,
    "ms mincho": `ms gothic`,
    "ms pmincho": `ms gothic`,
    "yu mincho": `ms gothic`,
    "ｍｓ 明朝": `ms gothic`,
    "ｍｓ ｐ明朝": `ms gothic`,
    游明朝: `ms gothic`,
    "맑은 고딕": `malgun gothic`,
    gulim: `malgun gothic`,
    dotum: `malgun gothic`,
    batang: `malgun gothic`,
    gungsuh: `malgun gothic`,
    굴림: `malgun gothic`,
    돋움: `malgun gothic`,
    바탕: `malgun gothic`,
    궁서: `malgun gothic`,
  },
  eg = /* @__PURE__ */ new Map();
for (let e of Qh)
  e.metricCompatWith !== void 0 && eg.set(e.metricCompatWith.toLowerCase(), e.family);
function tg(e) {
  let t = e.trim().toLowerCase();
  return eg.get($h[t] ?? t);
}
function ng(e, t, n) {
  let r = tg(e);
  if (!r) return;
  let i = Qh.filter((e) => e.family === r),
    a = t ? 700 : 400,
    o = n ? `italic` : `normal`;
  return (
    i.find((e) => e.weight === a && e.style === o) ??
    i.find((e) => e.weight === 400 && e.style === `normal`)
  );
}
var rg = new Map(Qh.map((e) => [e.family.toLowerCase(), e.family])),
  ig = {
    "noto serif tc": `Noto Sans TC`,
    "noto serif jp": `Noto Sans JP`,
    "noto serif kr": `Noto Sans KR`,
  };
function ag(e, t, n) {
  let r = e.trim().toLowerCase(),
    i = rg.get(r) ?? ig[r] ?? tg(e),
    a = t ? 700 : 400,
    o = n ? `italic` : `normal`;
  return Qh.find((e) => e.family === i && e.weight === a && e.style === o);
}
function og(e, t, n) {
  let r = Qh.filter((t) => t.script === e);
  if (r.length === 0) return;
  let i = t ? 700 : 400,
    a = n ? `italic` : `normal`;
  return (
    r.find((e) => e.weight === i && e.style === a) ??
    r.find((e) => e.weight === i && e.style === `normal`) ??
    r.find((e) => e.weight === 400 && e.style === `normal`) ??
    r[0]
  );
}
function sg(e) {
  let t = e.toLowerCase();
  return (
    t.includes(`antiqua`) ||
    t.includes(`bookman`) ||
    t.includes(`calisto`) ||
    t.includes(`schoolbook`) ||
    t.includes(`goudy`) ||
    t.includes(`perpetua`) ||
    t.includes(`rockwell`) ||
    t.includes(`caslon`) ||
    t.includes(`constantia`) ||
    t.includes(`didot`) ||
    t.includes(`baskerville`) ||
    t.includes(`times`) ||
    t.includes(`georgia`) ||
    t.includes(`garamond`) ||
    t.includes(`palatino`) ||
    t.includes(`baskerville`) ||
    t.includes(`bodoni`) ||
    t.includes(`cambria`) ||
    t.includes(`minion`) ||
    t.includes(`mincho`) ||
    t.includes(`明朝`) ||
    t.includes(`明體`) ||
    t.includes(`宋`) ||
    t.includes(`ming`) ||
    t.includes(`song`) ||
    t.includes(`serif`)
  );
}
var cg = { verdana: `Montserrat` },
  lg = /* @__PURE__ */ new Set([
    `thin`,
    `hairline`,
    `extralight`,
    `ultralight`,
    `semilight`,
    `light`,
    `medium`,
  ]);
function ug(e, t) {
  let n = e.trim().split(/[\s-]+/);
  if (!(n.length < 2) && lg.has(n[n.length - 1].toLowerCase()))
    return ng(n.slice(0, -1).join(` `), !1, t);
}
function dg(e) {
  let t = e.toLowerCase();
  return (
    t.includes(`consolas`) ||
    t.includes(`monaco`) ||
    t.includes(`menlo`) ||
    t.includes(`console`) ||
    t.includes(`andale`) ||
    t.includes(`inconsolata`) ||
    t.includes(`cascadia`) ||
    t.includes(`typewriter`) ||
    /(^|[\s-])mono([\s-]|$)/.test(t)
  );
}
var fg = /* @__PURE__ */ new Set([
  `black`,
  `heavy`,
  `extrabold`,
  `ultrabold`,
  `extrablack`,
  `ultra`,
]);
function pg(e, t) {
  let n = e.trim().split(/[\s-]+/);
  if (!(n.length < 2 || !fg.has(n[n.length - 1].toLowerCase())))
    return ng(n.slice(0, -1).join(` `), !0, t);
}
function mg(e, t, n, r = `powerpoint`) {
  let i = ug(e, n);
  if (i) return i;
  let a = pg(e, n);
  if (a) return a;
  if (dg(e)) return ng(`Courier New`, t, n);
  let o = cg[e.trim().toLowerCase()];
  if (o) {
    let e = ng(o, t, n);
    if (e) return e;
  }
  let s = r === `word` ? `Arial` : `Calibri`;
  return ng(sg(e) ? `Times New Roman` : s, t, n);
}
function hg(e) {
  let t = globalThis.process;
  if (typeof t?.getBuiltinModule == `function`)
    try {
      return t.getBuiltinModule(e);
    } catch {
      return;
    }
}
function gg(e) {
  if (e.protocol !== `file:`) return;
  let t = hg(`node:fs`),
    n = hg(`node:url`);
  if (t && n)
    try {
      let r = t.readFileSync(n.fileURLToPath(e.href));
      return r.buffer.slice(r.byteOffset, r.byteOffset + r.byteLength);
    } catch {
      return;
    }
}
function _g(e, t) {
  if (t.byteLength !== e.byteLength)
    throw Error(`Bundled font ${e.file} has ${t.byteLength} bytes; expected ${e.byteLength}`);
  return t;
}
var vg = /* @__PURE__ */ new Map();
function yg(e, t, n) {
  let r = `${t.href}|${e.byteLength}|${n ?? ``}`,
    i = vg.get(r);
  if (i) return i;
  let a = (async () => {
    let r = gg(t);
    if (r) return _g(e, r);
    let i = await fetch(
      t,
      n === void 0
        ? void 0
        : { signal: AbortSignal.timeout(n), credentials: `omit`, referrerPolicy: `no-referrer` },
    );
    if (!i.ok) throw Error(`Failed to fetch bundled font ${e.file}: HTTP ${i.status}`);
    return _g(e, await i.arrayBuffer());
  })();
  return (
    a.catch(() => {
      vg.get(r) === a && vg.delete(r);
    }),
    vg.set(r, a),
    a
  );
}
var bg = {
    "Caladea-Bold.ttf": () =>
      new URL(new URL(`Caladea-Bold-DnbgPcDr.ttf`, import.meta.url).href, `` + import.meta.url),
    "Caladea-BoldItalic.ttf": () =>
      new URL(
        new URL(`Caladea-BoldItalic-DkhmklnE.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "Caladea-Italic.ttf": () =>
      new URL(new URL(`Caladea-Italic-4OO-bliM.ttf`, import.meta.url).href, `` + import.meta.url),
    "Caladea-Regular.ttf": () =>
      new URL(new URL(`Caladea-Regular-B53Ks_lt.ttf`, import.meta.url).href, `` + import.meta.url),
    "Carlito-Bold.ttf": () =>
      new URL(new URL(`Carlito-Bold-DYBddF9k.ttf`, import.meta.url).href, `` + import.meta.url),
    "Carlito-BoldItalic.ttf": () =>
      new URL(
        new URL(`Carlito-BoldItalic-jfVeVcNl.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "Carlito-Italic.ttf": () =>
      new URL(new URL(`Carlito-Italic-CGXKsjri.ttf`, import.meta.url).href, `` + import.meta.url),
    "Carlito-Regular.ttf": () =>
      new URL(new URL(`Carlito-Regular-BkJcQkis.ttf`, import.meta.url).href, `` + import.meta.url),
    "ComicRelief-Bold.ttf": () =>
      new URL(new URL(`ComicRelief-Bold-DF5SOLkT.ttf`, import.meta.url).href, `` + import.meta.url),
    "ComicRelief-Regular.ttf": () =>
      new URL(
        new URL(`ComicRelief-Regular-CSmEiIk9.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "DMSans-Bold.ttf": () =>
      new URL(new URL(`DMSans-Bold-DPywkGqc.ttf`, import.meta.url).href, `` + import.meta.url),
    "DMSans-BoldItalic.ttf": () =>
      new URL(
        new URL(`DMSans-BoldItalic-cz_GrORC.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "DMSans-Italic.ttf": () =>
      new URL(new URL(`DMSans-Italic-rNfJiJvq.ttf`, import.meta.url).href, `` + import.meta.url),
    "DMSans-Regular.ttf": () =>
      new URL(new URL(`DMSans-Regular-CMUo9XxV.ttf`, import.meta.url).href, `` + import.meta.url),
    "DMSerifDisplay-Italic.ttf": () =>
      new URL(
        new URL(`DMSerifDisplay-Italic-_I8cKjdg.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "DMSerifDisplay-Regular.ttf": () =>
      new URL(
        new URL(`DMSerifDisplay-Regular-8q5FsbHZ.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "Gelasio-Bold.ttf": () =>
      new URL(new URL(`Gelasio-Bold-K5TDRbGn.ttf`, import.meta.url).href, `` + import.meta.url),
    "Gelasio-BoldItalic.ttf": () =>
      new URL(
        new URL(`Gelasio-BoldItalic-DY-dUFwe.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "Gelasio-Italic.ttf": () =>
      new URL(new URL(`Gelasio-Italic-B87-PXNh.ttf`, import.meta.url).href, `` + import.meta.url),
    "Gelasio-Regular.ttf": () =>
      new URL(new URL(`Gelasio-Regular-EwzZtCHa.ttf`, import.meta.url).href, `` + import.meta.url),
    "Heebo-Bold.ttf": () =>
      new URL(new URL(`Heebo-Bold-B2ZJMJwS.ttf`, import.meta.url).href, `` + import.meta.url),
    "Heebo-Regular.ttf": () =>
      new URL(new URL(`Heebo-Regular-DGYx1oHe.ttf`, import.meta.url).href, `` + import.meta.url),
    "Inter-Bold.ttf": () =>
      new URL(new URL(`Inter-Bold-wt0ZcBpy.ttf`, import.meta.url).href, `` + import.meta.url),
    "Inter-BoldItalic.ttf": () =>
      new URL(new URL(`Inter-BoldItalic-D4ePmp6R.ttf`, import.meta.url).href, `` + import.meta.url),
    "Inter-Italic.ttf": () =>
      new URL(new URL(`Inter-Italic-QncFhU0D.ttf`, import.meta.url).href, `` + import.meta.url),
    "Inter-Regular.ttf": () =>
      new URL(new URL(`Inter-Regular-BgW7yHXv.ttf`, import.meta.url).href, `` + import.meta.url),
    "LiberationMono-Bold.ttf": () =>
      new URL(
        new URL(`LiberationMono-Bold-JpIqZVyK.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "LiberationMono-BoldItalic.ttf": () =>
      new URL(
        new URL(`LiberationMono-BoldItalic-CW50-m9W.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "LiberationMono-Italic.ttf": () =>
      new URL(
        new URL(`LiberationMono-Italic-BaW6sbi8.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "LiberationMono-Regular.ttf": () =>
      new URL(
        new URL(`LiberationMono-Regular-CscJ8ftk.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "LiberationSans-Bold.ttf": () =>
      new URL(
        new URL(`LiberationSans-Bold-CAnzDFU4.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "LiberationSans-BoldItalic.ttf": () =>
      new URL(
        new URL(`LiberationSans-BoldItalic-BC07J_j6.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "LiberationSans-Italic.ttf": () =>
      new URL(
        new URL(`LiberationSans-Italic-D6GtLuAT.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "LiberationSans-Regular.ttf": () =>
      new URL(
        new URL(`LiberationSans-Regular-CqxnOoBp.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "LiberationSerif-Bold.ttf": () =>
      new URL(
        new URL(`LiberationSerif-Bold-CT7WGLoV.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "LiberationSerif-BoldItalic.ttf": () =>
      new URL(
        new URL(`LiberationSerif-BoldItalic-DHf5skZ4.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "LiberationSerif-Italic.ttf": () =>
      new URL(
        new URL(`LiberationSerif-Italic-Bwtmn-ni.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "LiberationSerif-Regular.ttf": () =>
      new URL(
        new URL(`LiberationSerif-Regular-DREh6cMU.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "Montserrat-Bold.ttf": () =>
      new URL(new URL(`Montserrat-Bold-CgiB2OUy.ttf`, import.meta.url).href, `` + import.meta.url),
    "Montserrat-BoldItalic.ttf": () =>
      new URL(
        new URL(`Montserrat-BoldItalic-B9qsNROL.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "Montserrat-Italic.ttf": () =>
      new URL(
        new URL(`Montserrat-Italic-ChQ20bL7.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "Montserrat-Regular.ttf": () =>
      new URL(
        new URL(`Montserrat-Regular-C132_ktm.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "NotoNaskhArabic-Regular.ttf": () =>
      new URL(
        new URL(`NotoNaskhArabic-Regular-Bbpz9b6E.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "NotoSansArabic-Bold.ttf": () =>
      new URL(
        new URL(`NotoSansArabic-Bold-CE7ew-1-.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "NotoSansArabic-Regular.ttf": () =>
      new URL(
        new URL(`NotoSansArabic-Regular-lNU74rDX.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "NotoSansHebrew-Bold.ttf": () =>
      new URL(
        new URL(`NotoSansHebrew-Bold-CEtQEfe9.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "NotoSansHebrew-Regular.ttf": () =>
      new URL(
        new URL(`NotoSansHebrew-Regular-LtTMAqNP.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "OpenSans-Bold.ttf": () =>
      new URL(new URL(`OpenSans-Bold-Dbu20s8T.ttf`, import.meta.url).href, `` + import.meta.url),
    "OpenSans-BoldItalic.ttf": () =>
      new URL(
        new URL(`OpenSans-BoldItalic-rShBj2eL.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "OpenSans-Italic.ttf": () =>
      new URL(new URL(`OpenSans-Italic-CYlQRTiU.ttf`, import.meta.url).href, `` + import.meta.url),
    "OpenSans-Regular.ttf": () =>
      new URL(new URL(`OpenSans-Regular-CTe0xLTG.ttf`, import.meta.url).href, `` + import.meta.url),
    "Oswald-Bold.ttf": () =>
      new URL(new URL(`Oswald-Bold-CTgWVsDf.ttf`, import.meta.url).href, `` + import.meta.url),
    "Oswald-Regular.ttf": () =>
      new URL(new URL(`Oswald-Regular-t6fMEBWn.ttf`, import.meta.url).href, `` + import.meta.url),
    "Poppins-Bold.ttf": () =>
      new URL(new URL(`Poppins-Bold-v32L7DXo.ttf`, import.meta.url).href, `` + import.meta.url),
    "Poppins-BoldItalic.ttf": () =>
      new URL(
        new URL(`Poppins-BoldItalic-CtjwDds-.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "Poppins-Italic.ttf": () =>
      new URL(new URL(`Poppins-Italic-DwhJ50D9.ttf`, import.meta.url).href, `` + import.meta.url),
    "Poppins-Regular.ttf": () =>
      new URL(new URL(`Poppins-Regular-CeQKVuH_.ttf`, import.meta.url).href, `` + import.meta.url),
    "Roboto-Bold.ttf": () =>
      new URL(new URL(`Roboto-Bold-Br6FCmQj.ttf`, import.meta.url).href, `` + import.meta.url),
    "Roboto-BoldItalic.ttf": () =>
      new URL(
        new URL(`Roboto-BoldItalic-tAmGNssC.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "Roboto-Italic.ttf": () =>
      new URL(new URL(`Roboto-Italic-Bwoa6uNg.ttf`, import.meta.url).href, `` + import.meta.url),
    "Roboto-Regular.ttf": () =>
      new URL(new URL(`Roboto-Regular-jFb7rpQ_.ttf`, import.meta.url).href, `` + import.meta.url),
    "SourceSans3-Bold.ttf": () =>
      new URL(new URL(`SourceSans3-Bold-tDl_c32E.ttf`, import.meta.url).href, `` + import.meta.url),
    "SourceSans3-BoldItalic.ttf": () =>
      new URL(
        new URL(`SourceSans3-BoldItalic-nhxmTWlh.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "SourceSans3-Italic.ttf": () =>
      new URL(
        new URL(`SourceSans3-Italic-DEUbTBRZ.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
    "SourceSans3-Regular.ttf": () =>
      new URL(
        new URL(`SourceSans3-Regular-Cm-R98Xc.ttf`, import.meta.url).href,
        `` + import.meta.url,
      ),
  },
  xg;
async function Sg() {
  try {
    return (await import(`./dist-DFd2b-mv.js`)).CJK_FONT_ASSET_URLS;
  } catch {
    return;
  }
}
function Cg() {
  if (xg === void 0) {
    let e = Sg();
    (e.then((t) => {
      t === void 0 && xg === e && (xg = void 0);
    }),
      (xg = e));
  }
  return xg;
}
function wg(e) {
  let t = typeof e == `string` ? e : e.href;
  return t.endsWith(`/`) ? t : `${t}/`;
}
function Tg(e) {
  let t = wg(e);
  try {
    return typeof location > `u` ? new URL(t) : new URL(t, location.href);
  } catch {
    throw TypeError(`Font baseUrl must be absolute when no browser location exists: ${t}`);
  }
}
var Eg = new Set(Qh.filter((e) => e.script?.startsWith(`cjk-`)).map((e) => e.file));
async function Dg({ file: e, script: t }, n) {
  if (n !== void 0) return new URL(e, n);
  let r = bg[e];
  if (r) return r();
  if (t?.startsWith(`cjk-`) || Eg.has(e)) {
    let t = await Cg(),
      n = t?.[e];
    if (n) return n();
    if (!t)
      throw Error(
        `Bundled font ${e} needs the optional CJK add-on — install @betteroffice/fonts-cjk`,
      );
  }
  throw Error(`Unknown bundled font asset: ${e}`);
}
function Og(e, t) {
  return Dg(e, t?.baseUrl === void 0 ? void 0 : Tg(t.baseUrl)).then((t) => yg(e, t));
}
function kg() {
  let e = (e) => (e ? () => jg(e) : void 0);
  return {
    resolve: (t, n, r) => e(ng(t, n, r)),
    resolveFamily: (t, n, r) => e(ag(t, n, r)),
    resolveScriptFallback: (t, n, r) => e(og(t, n, r)),
    resolveLastResort: (e, t, n) => () => jg(mg(e, t, n, `word`)),
  };
}
function Ag(e, t, n) {
  return ng(e, t, n) ?? ag(e, t, n) ?? ag(e, t, !1) ?? ag(e, !1, !1);
}
function jg(e) {
  return Og(e);
}
function Mg(e, t) {
  if (
    ![
      e.primitives,
      e.header?.primitives,
      e.footer?.primitives,
      ...(e.noteAreas ?? []).map((e) => e.primitives),
    ].some((e) => e?.some(Ng))
  )
    return e;
  let n = (e) =>
      e
        .reduce((e, t) => {
          let n = e.at(-1);
          return (
            Ng(n) && Ng(t) && Pg(n, t)
              ? (e[e.length - 1] = {
                  ...n,
                  text: n.text + t.text,
                  glyphs: [...n.glyphs, ...Ig(t.glyphs, n.text)],
                  ...(t.docEnd === void 0 ? {} : { docEnd: t.docEnd }),
                })
              : e.push(t),
            e
          );
        }, [])
        .map((e) => (Ng(e) ? Lg(e, t) : e)),
    r = n(e.primitives.slice(0, e.watermarkPrimitiveCount ?? 0));
  return {
    ...e,
    primitives: [...r, ...n(e.primitives.slice(e.watermarkPrimitiveCount ?? 0))],
    ...(e.watermarkPrimitiveCount === void 0 ? {} : { watermarkPrimitiveCount: r.length }),
    ...(e.header ? { header: { ...e.header, primitives: n(e.header.primitives) } } : {}),
    ...(e.footer ? { footer: { ...e.footer, primitives: n(e.footer.primitives) } } : {}),
    ...(e.noteAreas
      ? {
          noteAreas: e.noteAreas.map((e) =>
            e.primitives ? { ...e, primitives: n(e.primitives) } : e,
          ),
        }
      : {}),
  };
}
function Ng(e) {
  return e?.kind === `glyphRun` && !e.rtl && e.glyphs.some((e) => !e.id);
}
function Pg(e, t) {
  return (
    e.docEnd !== void 0 &&
    e.docEnd === t.docStart &&
    e.glyphs[0]?.y === t.glyphs[0]?.y &&
    Fg(e) === Fg(t)
  );
}
function Fg(e) {
  return JSON.stringify({
    ...e,
    text: void 0,
    glyphs: void 0,
    docStart: void 0,
    docEnd: void 0,
    logicalOrder: void 0,
  });
}
function Ig(e, t) {
  let n = new TextEncoder().encode(t).length;
  return e.map((e) => ({ ...e, cluster: e.cluster + n }));
}
function Lg(e, t) {
  let n = e.glyphs[0],
    r = e.glyphs.at(-1);
  if (!n || !r) return e;
  let i = r.x + (r.advance ?? 0) - n.x,
    a = e.fallbackFont ?? `${e.size}px sans-serif`;
  t.font = a;
  let o = t.measureText(e.text).width;
  return o <= i || i <= 0
    ? e
    : { ...e, fallbackFont: a.replace(/(\d+(?:\.\d+)?)px/u, (e, t) => `${(Number(t) * i) / o}px`) };
}
function Rg(e) {
  let t = Bg(e) ?? Vg(e) ?? Hg(e) ?? Ug(e);
  return t && t.width > 0 && t.height > 0 ? t : null;
}
const zg = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength);
function Bg(e) {
  if (
    e.length < 24 ||
    e[0] !== 137 ||
    e[1] !== 80 ||
    e[2] !== 78 ||
    e[3] !== 71 ||
    e[12] !== 73 ||
    e[13] !== 72 ||
    e[14] !== 68 ||
    e[15] !== 82
  )
    return null;
  let t = zg(e);
  return { width: t.getUint32(16), height: t.getUint32(20) };
}
function Vg(e) {
  if (e.length < 10 || e[0] !== 71 || e[1] !== 73 || e[2] !== 70 || e[3] !== 56) return null;
  let t = zg(e);
  return { width: t.getUint16(6, !0), height: t.getUint16(8, !0) };
}
function Hg(e) {
  if (
    e.length < 16 ||
    e[0] !== 82 ||
    e[1] !== 73 ||
    e[2] !== 70 ||
    e[3] !== 70 ||
    e[8] !== 87 ||
    e[9] !== 69 ||
    e[10] !== 66 ||
    e[11] !== 80
  )
    return null;
  let t = zg(e);
  switch (String.fromCharCode(e[12], e[13], e[14], e[15])) {
    case `VP8 `:
      return e.length < 30
        ? null
        : { width: t.getUint16(26, !0) & 16383, height: t.getUint16(28, !0) & 16383 };
    case `VP8L`: {
      if (e.length < 25) return null;
      let n = t.getUint32(21, !0);
      return { width: (n & 16383) + 1, height: ((n >>> 14) & 16383) + 1 };
    }
    case `VP8X`:
      return e.length < 30
        ? null
        : {
            width: (e[24] | (e[25] << 8) | (e[26] << 16)) + 1,
            height: (e[27] | (e[28] << 8) | (e[29] << 16)) + 1,
          };
    default:
      return null;
  }
}
function Ug(e) {
  if (e.length < 4 || e[0] !== 255 || e[1] !== 216) return null;
  let t = zg(e),
    n = 2,
    r = !1;
  for (; n + 9 <= e.length;) {
    if (e[n] !== 255) return null;
    let i = e[n + 1];
    if (i === 255) {
      n += 1;
      continue;
    }
    if (i >= 192 && i <= 207 && i !== 196 && i !== 200 && i !== 204) {
      let e = t.getUint16(n + 5),
        i = t.getUint16(n + 7);
      return r ? { width: e, height: i } : { width: i, height: e };
    }
    if (i === 217 || i === 218) return null;
    if (i === 1 || (i >= 208 && i <= 215)) {
      n += 2;
      continue;
    }
    let a = t.getUint16(n + 2);
    (i === 225 && !r && (r = Wg(e, n + 4, n + 2 + a)), (n += 2 + a));
  }
  return null;
}
function Wg(e, t, n) {
  if (
    ((n = Math.min(n, e.length)),
    n - t < 14 || String.fromCharCode(...e.subarray(t, t + 4)) !== `Exif`)
  )
    return !1;
  let r = t + 6,
    i = zg(e),
    a = e[r] === 73 && e[r + 1] === 73;
  if (!a && (e[r] !== 77 || e[r + 1] !== 77)) return !1;
  let o = r + i.getUint32(r + 4, a);
  if (o + 2 > n) return !1;
  let s = i.getUint16(o, a);
  for (let e = 0; e < s; e += 1) {
    let t = o + 2 + e * 12;
    if (t + 12 > n) return !1;
    if (i.getUint16(t, a) === 274) {
      let e = i.getUint16(t + 8, a);
      return e >= 5 && e <= 8;
    }
  }
  return !1;
}
async function Gg(e) {
  let t = new Uint8Array(await e.slice(0, 262144).arrayBuffer()),
    n = Rg(t);
  if (!n && t.length >= 26 && t[0] === 66 && t[1] === 77) {
    let e = new DataView(t.buffer);
    n =
      e.getUint32(14, !0) === 12
        ? { width: e.getUint16(18, !0), height: e.getUint16(20, !0) }
        : { width: e.getInt32(18, !0), height: Math.abs(e.getInt32(22, !0)) };
  }
  if (!n || n.width <= 0 || n.height <= 0 || n.width > 16777216 / n.height)
    throw Error(`This embedded image exceeds the preview pixel limit.`);
  return createImageBitmap(e);
}
const Kg = /^media:(0|[1-9]\d*)$/u;
function qg(e) {
  let t = /* @__PURE__ */ new Map(),
    n = Yg(),
    r = /* @__PURE__ */ new Set(),
    i = (t, r) => {
      let i = Kg.test(t),
        a = i ? e(t) : void 0;
      return i && !a
        ? Promise.resolve(n)
        : (a
            ? Promise.resolve(new Blob([new Uint8Array(a.bytes)], { type: a.mimeType }))
            : fetch(t).then((e) => e.blob())
          ).then((e) =>
            e.type === `image/svg+xml`
              ? ((r.vector = { blob: e, failed: !1 }), null)
              : Gg(e).then(
                  (e) => e,
                  () => (i ? n : null),
                ),
          );
    };
  return {
    resolve: (e) => {
      if (!Kg.test(e) && !e.startsWith(`blob:`) && !e.startsWith(`data:`)) return null;
      let a = t.get(e);
      if (a)
        return (
          t.delete(e),
          t.set(e, a),
          a.vector && r.add(e),
          a.vector ? Promise.resolve(a.bitmap ?? (a.vector.failed ? n : null)) : a.image
        );
      let o = { image: Promise.resolve(null), bitmap: void 0, vector: void 0 };
      return (
        (o.image = i(e, o).then(
          (t) => (t instanceof ImageBitmap && (o.bitmap = t), o.vector && r.add(e), t),
        )),
        t.set(e, o),
        o.image
      );
    },
    vectors(e) {
      let n = [...r].flatMap((n) => {
        let r = t.get(n),
          i = e.get(n);
        return !r?.vector || r.vector.failed || (r.bitmap && (!i || Jg(r.bitmap, i)))
          ? []
          : [{ asset: n, blob: r.vector.blob, size: i }];
      });
      return (r.clear(), n);
    },
    provide(e) {
      for (let { asset: n, bitmap: r } of e) {
        let e = t.get(n);
        !e?.vector || (r && e.bitmap && Jg(e.bitmap, r))
          ? r?.close()
          : r
            ? (e.bitmap?.close(), (e.bitmap = r))
            : (e.vector.failed = !e.bitmap);
      }
    },
    trim() {
      let e = (e) => (e.bitmap ? e.bitmap.width * e.bitmap.height * 4 : 0);
      [...t].reduce(
        (n, [r, i]) => {
          if (n <= 268435456 || !i.bitmap) return n;
          let a = e(i);
          return (i.bitmap.close(), t.delete(r), n - a);
        },
        [...t.values()].reduce((t, n) => t + e(n), 0),
      );
    },
  };
}
function Jg(e, t) {
  return e.width >= t.width && e.height >= t.height;
}
function Yg() {
  let e = new OffscreenCanvas(1, 1),
    t = e.getContext(`2d`);
  return t ? ((t.fillStyle = `#e6e6e6`), t.fillRect(0, 0, 1, 1), e) : null;
}
function Xg(e, t) {
  try {
    return new URL(e, t);
  } catch {
    return null;
  }
}
const Zg = /* @__PURE__ */ new Set([`http:`, `https:`, `mailto:`]);
function Qg(e) {
  let t = Xg(e);
  return t && Zg.has(t.protocol) ? t.href : void 0;
}
function $g(e) {
  if (!e) return;
  if (e.startsWith(`#`)) return e.length > 1 ? { kind: `internal`, bookmark: e.slice(1) } : void 0;
  let t = Qg(e);
  return t ? { kind: `external`, url: t } : void 0;
}
function e_(e, t) {
  let n = e.primitives.slice(Math.min(e.watermarkPrimitiveCount ?? 0, e.primitives.length)),
    r = (e.noteAreas ?? []).map((e) => e.primitives ?? []);
  return [e.header?.primitives ?? [], n, ...r, e.footer?.primitives ?? []].flatMap((n) =>
    r_(n, e, t),
  );
}
function t_(e, t, n) {
  for (let [r, i] of e.entries()) {
    let e = i.unbuilt ? ((i.positionSpan?.[1] ?? -1) >= t ? n(r) : void 0) : i,
      a = e && n_(e, t).toSorted((e, t) => e.start - t.start)[0];
    if (a) return { index: r, y: a.y };
  }
}
function n_(e, t) {
  return e.primitives.flatMap((e) => {
    let n = a_(e);
    return n?.start !== void 0 && n.start >= t ? [{ start: n.start, y: n.rect.y }] : [];
  });
}
function r_(e, t, n) {
  let r = e
    .flatMap((e) => {
      let t = a_(e);
      return t ? [t] : [];
    })
    .reduce((e, t) => {
      let n = e.at(-1),
        r = n?.[0];
      return n && r && r.line === t.line && Math.abs(r.baseline - t.baseline) < r.size * 0.6
        ? (n.push(t), e)
        : (e.push([t]), e);
    }, [])
    .map((e) => u_(l_(e)));
  return r.flatMap((e, i) => {
    let a = r[i + 1]?.[0],
      o = e.at(-1),
      s = !!a && o?.end !== void 0 && a.start === o.end;
    return e.map((r, i) => {
      let a = e[i + 1];
      return a ? f_(r, t, n, i_(r, a) ? `tab` : void 0) : f_(r, t, n, s ? void 0 : `br`);
    });
  });
}
function i_(e, t) {
  return /\s$/u.test(e.text) || /^\s/u.test(t.text)
    ? !1
    : e.marker
      ? !0
      : Math.max(t.rect.x - (e.rect.x + e.rect.w), e.rect.x - (t.rect.x + t.rect.w)) >
        t.size * 0.35;
}
function a_(e) {
  if (e.kind === `glyphRun`) return o_(e);
  if (e.kind === `text`) return s_(e);
}
function o_(e) {
  if (!e.text || e.glyphs.length === 0 || e.decorative) return;
  let t = e.glyphs.find((e) => e.advance) ?? e.glyphs[0];
  return { ...c_(e), text: e.text, rect: ld(e), baseline: t?.y ?? 0, size: e.size };
}
function s_(e) {
  if (e.text && !e.decorative)
    return { ...c_(e), text: e.text, rect: cd(e), baseline: e.baselineY, size: sd(e.font) };
}
function c_(e) {
  let t = $g(e.href);
  return {
    dir: e.rtl || (e.bidiLevel ?? 0) % 2 == 1 ? `rtl` : `ltr`,
    href: t ? e.href : void 0,
    title: e.linkTitle ?? e.tooltip ?? (t?.kind === `external` ? t.url : void 0),
    rotation: e.rotationDeg ?? 0,
    line: `${e.lineIndex ?? ``}|${e.cell?.cellId ?? `${e.cell?.row ?? ``},${e.cell?.col ?? ``}`}`,
    marker: e.listMarker ?? !1,
    start: e.docStart,
    end: e.docEnd,
  };
}
function l_(e) {
  return e.some((e) => e.start === void 0)
    ? e
    : e.toSorted((e, t) => (e.start ?? 0) - (t.start ?? 0));
}
function u_(e) {
  return e.reduce((e, t) => {
    let n = e.at(-1);
    if (!n || !d_(n, t)) return (e.push(t), e);
    let r = Math.min(n.rect.x, t.rect.x),
      i = Math.max(n.rect.x + n.rect.w, t.rect.x + t.rect.w);
    return (
      (e[e.length - 1] = {
        ...n,
        text: n.text + t.text,
        rect: { ...n.rect, x: r, w: i - r },
        end: t.end,
      }),
      e
    );
  }, []);
}
function d_(e, t) {
  if (
    e.marker ||
    t.marker ||
    e.href !== t.href ||
    e.dir !== t.dir ||
    e.title !== t.title ||
    e.rotation !== 0 ||
    t.rotation !== 0 ||
    Math.abs(e.size - t.size) > 0.01 ||
    e.end === void 0 ||
    e.end !== t.start
  )
    return !1;
  let n = t.dir === `rtl` ? e.rect.x - (t.rect.x + t.rect.w) : t.rect.x - (e.rect.x + e.rect.w);
  return Math.abs(n) < t.size * 0.35;
}
function f_(e, t, n, r) {
  let i = n.width(e.text),
    a = i > 0 && e.rect.w > 0 ? e.rect.w / (i * e.size) : 1,
    o = (1.2 + n.ascent - n.descent) / 2,
    s = e.baseline - e.size * o,
    c = e.rect.w / e.size,
    l = (e.rect.y + e.rect.h / 2 - s) / e.size,
    u =
      e.rotation === 0
        ? ``
        : `translate(${c / 2}em, ${l}em) rotate(${e.rotation}deg) translate(${-c / 2}em, ${-l}em) `;
  return {
    text: e.text,
    left: e.rect.x / t.width,
    top: s / t.height,
    size: e.size / t.width,
    transform: `${u}scaleX(${a})`,
    dir: e.dir,
    link: $g(e.href),
    title: e.title,
    after: r,
  };
}
const p_ = cu(
    Ou(
      vu(
        _u({
          key: mu,
          family: mu,
          bold: hu,
          italic: hu,
          scripts: du(vu(xu([`cjk-sc`, `cjk-tc`, `cjk-jp`, `cjk-kr`, `arabic`, `hebrew`]))),
        }),
      ),
    ),
  ),
  m_ = cu(Ou(_u({ provisional: du(hu) })));
async function h_(e, t) {
  let n = await Xh(),
    r = n.openDocx(e, !0, { mediaTokens: !0 }).document,
    i = r.package.settings,
    a = od({
      engine: {
        registerFont: (e) => n.registerFont(e),
        registerSubstituteFont: (e, t) => n.registerSubstituteFont(e, t),
        clearFonts: () => n.clearFonts(),
      },
      bundled: kg(),
    });
  a.setCompat(i?.compatibilityFlags);
  let o = Gu(r, 0, {
      themeColors: Object.fromEntries(
        Object.entries(r.package.theme?.colorScheme ?? {}).filter((e) => e[1] !== void 0),
      ),
      defaultTabStopTwips: i?.defaultTabStop ?? null,
      numericIds: {},
      mediaTokens: !0,
    }),
    s = p_(n.layoutFontRequirementsJson(JSON.stringify(o))).map(({ scripts: e, ...t }) => ({
      ...t,
      ...(e ? { scripts: [...e] } : {}),
    }));
  await Promise.all([a.prepareFontRequirements(s), t && g_(t, s)]);
  let c = a.measurementConfigForRequirements(s);
  if (!c) throw Error(`The document's fonts could not be prepared`);
  let l = JSON.stringify({ ...o, measurement: c }),
    u = (r.package.document.comments ?? [])
      .filter((e) => (e.done || e.status === `resolved`) && e.parentId === void 0)
      .map((e) => e.id),
    d = (e, t) => {
      let r = Ju(t).layout;
      n.setDisplayWindow(0, 3);
      let i = Bp({
        measured: [],
        options: {},
        layout: r,
        fontChains: c.fontChains,
        ...(qu(r)?.headersFooters ? { headersFooters: qu(r).headersFooters } : {}),
        resolvedCommentIds: u,
      });
      return lp(e, op(n.buildDisplayListFrame(i, e?.frameEpoch ?? 0)));
    },
    f = n.layoutDocumentWithRegionsPrefixRetainedJson(l, 3),
    p = { frame: d(null, f) };
  if (p.frame.displayList.pages.length === 0) throw Error(`The document produced no pages`);
  let m = { loading: m_(f).provisional ?? !1, begun: !1, cost: 3 },
    h = (e) => {
      let t = p.frame.displayList.pages[e];
      return t?.unbuilt
        ? ((p.frame = lp(p.frame, op(n.buildDisplayPagesFrame([e], p.frame.frameEpoch)))),
          p.frame.displayList.pages[e])
        : t;
    },
    g = (e) => {
      if (m.loading) return;
      let t = p.frame.displayList.pages.flatMap((t, n) =>
        !t.unbuilt && Math.abs(e - n) > 10 ? [n] : [],
      );
      if (t.length === 0) return;
      let r = n.releaseDisplayPagesFrame(t, p.frame.frameEpoch);
      r && (p.frame = lp(p.frame, op(r)));
    },
    _ = (e) => {
      let t = p.frame.displayList.pages;
      ((p.frame = d(p.frame, e)), (m.loading = !1));
      let n = p.frame.displayList.pages;
      return {
        done: !0,
        pages: n.map(v_),
        kept: n.map((e, n) => {
          let r = t[n];
          return r === e || (!!r?.unbuilt && !!e.unbuilt);
        }),
      };
    },
    v = new ud({
      provider: (e, t) => {
        if (t === 0) throw Error(`No bundled face has this glyph`);
        return n.outlineGlyphJson(e, t);
      },
    }),
    y = qg((e) => n.mediaSource(e)),
    b = new OffscreenCanvas(1, 1),
    ee = new OffscreenCanvas(1, 1).getContext(`2d`),
    te = /* @__PURE__ */ new WeakMap(),
    x = y_(),
    ne = /* @__PURE__ */ new WeakMap(),
    S = { value: void 0 };
  return {
    pages: () => p.frame.displayList.pages,
    loading: () => m.loading,
    built: h,
    step: () => {
      if (!m.loading) {
        let e = p.frame.displayList.pages;
        return { done: !0, pages: e.map(v_), kept: e.map(() => !0) };
      }
      if (!m.begun) {
        m.begun = !0;
        let e = n.beginRegionLayout(l);
        return e.layoutJson === void 0 ? { done: !1 } : _(e.layoutJson);
      }
      let e = Math.min(8192, Math.max(1, Math.round(24 / m.cost))),
        t = performance.now(),
        r = n.resumeRegionLayout(e);
      return (
        (m.cost = m.cost * 0.7 + ((performance.now() - t) / e) * 0.3),
        r.layoutJson === void 0 ? { done: !1 } : _(r.layoutJson)
      );
    },
    paint: async (e, t, n, r) => {
      if (r.aborted) return;
      g(e);
      let i = h(e);
      if (!i) return;
      let a = te.get(i) ?? (ee ? Mg(i, ee) : i);
      te.set(i, a);
      let o = b.getContext(`2d`),
        s = Math.ceil(i.width * n * t),
        c = Math.ceil(i.height * n * t);
      (b.width !== s && (b.width = s),
        b.height !== c && (b.height = c),
        o && (o.imageSmoothingQuality = `medium`),
        await pd(b, a, { glyphCache: v, resolveImage: y.resolve }, n, t));
      let l = y.vectors(__(a, n * t));
      if ((y.trim(), !r.aborted)) return { bitmap: b.transferToImageBitmap(), vectors: l };
    },
    vectors: (e) => y.provide(e),
    text: (e) => {
      let t = h(e);
      if (!t || !x) return [];
      let n = ne.get(t);
      if (n) return n;
      let r = e_(t, x);
      return (ne.set(t, r), r);
    },
    target: (e) => {
      S.value ??= Wh(n, `body`);
      let t = S.value?.bookmarkPosition(e) ?? void 0;
      return t === void 0
        ? e === `_top`
          ? { index: 0, y: 0 }
          : void 0
        : t_(p.frame.displayList.pages, t, h);
    },
  };
}
async function g_(e, t) {
  let n = /* @__PURE__ */ new Map();
  for (let { family: e, bold: r, italic: i } of t) {
    let t = Ag(e, r, i);
    if (!t || t.script?.startsWith(`cjk-`)) continue;
    let a = `${e}\u0000${t.weight}\u0000${t.style}`;
    n.has(a) ||
      n.set(
        a,
        jg(t).then((n) =>
          new FontFace(e, n, {
            weight: t.weight === 700 ? `700` : `400`,
            style: t.style === `italic` ? `italic` : `normal`,
          }).load(),
        ),
      );
  }
  await Promise.all([...n.values()].map((t) => t.then((t) => void e.add(t)).catch(() => void 0)));
}
function __(e, t) {
  let n = /* @__PURE__ */ new Map(),
    r = [
      ...e.primitives,
      ...(e.header?.primitives ?? []),
      ...(e.footer?.primitives ?? []),
      ...(e.noteAreas ?? []).flatMap((e) => e.primitives ?? []),
    ];
  for (let e of r) {
    if (e.kind !== `image`) continue;
    let r = (e.contentFrame?.w ?? e.w) * t,
      i = (e.contentFrame?.h ?? e.h) * t,
      a = Math.min(1, 2560 / Math.max(r, i)),
      o = n.get(e.relId);
    n.set(e.relId, {
      width: Math.max(o?.width ?? 1, Math.round(r * a)),
      height: Math.max(o?.height ?? 1, Math.round(i * a)),
    });
  }
  return n;
}
function v_(e) {
  return { width: e.width, height: e.height, background: e.background };
}
function y_() {
  let e = new OffscreenCanvas(1, 1).getContext(`2d`);
  if (!e) return;
  e.font = `100px sans-serif`;
  let t = e.measureText(`Hg`);
  return {
    width: (t) => e.measureText(t).width / 100,
    ascent: t.fontBoundingBoxAscent / 100,
    descent: t.fontBoundingBoxDescent / 100,
  };
}
var b_ = class {
  value;
  transfer;
  constructor(e, t) {
    ((this.value = e), (this.transfer = t));
  }
};
(Ru()(`SupersededError`, { message: mu }), Ru()(`WorkerClosedError`, { message: mu }));
function x_(e) {
  let t = [],
    n = { running: !1, current: void 0 },
    r = (e, t = []) => self.postMessage(e, { transfer: [...t] }),
    i = async () => {
      if (!n.running) {
        for (n.running = !0; t.length > 0;) {
          await new Promise((e) => setTimeout(e));
          let i = t.shift();
          if (!i) break;
          let a = e[i.method],
            o = new AbortController();
          if (((n.current = { id: i.id, controller: o }), !a)) {
            r({ id: i.id, ok: !1, superseded: !1, message: `Unknown method ${i.method}` });
            continue;
          }
          let s = i.input;
          await Promise.resolve()
            .then(() => a(s, o.signal))
            .then(
              (e) => {
                let t = e instanceof b_ ? e.transfer : [];
                if (o.signal.aborted) return S_(t);
                r({ id: i.id, ok: !0, value: e instanceof b_ ? e.value : e, transferred: t }, t);
              },
              (e) => {
                o.signal.aborted ||
                  r({
                    id: i.id,
                    ok: !1,
                    superseded: !1,
                    message: e instanceof Error ? e.message : String(e),
                  });
              },
            );
        }
        ((n.running = !1), (n.current = void 0));
      }
    };
  self.addEventListener(`message`, (e) => {
    if (`cancel` in e.data) {
      let r = e.data.cancel,
        i = t.findIndex((e) => e.id === r);
      (i !== -1 && t.splice(i, 1), n.current?.id === r && n.current.controller.abort());
      return;
    }
    let a = e.data.key,
      o = a === void 0 ? -1 : t.findIndex((e) => e.key === a);
    if (o !== -1) {
      let [e] = t.splice(o, 1);
      e && r({ id: e.id, ok: !1, superseded: !0, message: `Replaced by a newer call` });
    }
    (t.push(e.data), i());
  });
}
function S_(e) {
  e.forEach((e) => {
    e instanceof ImageBitmap && e.close();
  });
}
const C_ = { value: void 0 };
x_({
  open: async (e) => {
    if (C_.value) throw Error(`The worker already holds a document`);
    let t = `fonts` in self ? self.fonts : void 0,
      n = await h_(new Uint8Array(e.bytes), t);
    return ((C_.value = n), { pages: n.pages().map(v_), loading: n.loading() });
  },
  layout: () => w_().step(),
  paint: async (e, t) => {
    let n = await w_().paint(e.index, e.scale, e.ratio, t);
    return n ? new b_(n, [n.bitmap]) : void 0;
  },
  vectors: (e) => {
    w_().vectors(e);
  },
  build: (e) => {
    w_().built(e.index);
  },
  text: (e) => w_().text(e.index),
  bookmark: (e) => w_().target(e.name),
});
function w_() {
  if (!C_.value) throw Error(`The worker holds no document`);
  return C_.value;
}
export { im as t };
