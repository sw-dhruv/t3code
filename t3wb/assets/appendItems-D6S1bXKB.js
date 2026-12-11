import { t as e } from "./lib-fWYtgftI.js";
var t = new Set([
    `area`,
    `base`,
    `basefont`,
    `bgsound`,
    `br`,
    `col`,
    `command`,
    `embed`,
    `frame`,
    `hr`,
    `image`,
    `img`,
    `input`,
    `keygen`,
    `link`,
    `meta`,
    `param`,
    `source`,
    `track`,
    `wbr`,
  ]),
  n = new Set([`svg`, `template`, `script`, `style`]),
  r = {
    class: `class`,
    className: `class`,
    contenteditable: `contenteditable`,
    contentEditable: `contenteditable`,
    id: `id`,
    role: `role`,
    style: `style`,
    tabIndex: `tabindex`,
    tabindex: `tabindex`,
    title: `title`,
  },
  i = /^data-[\w.:-]+$/,
  a = /[<&]/g,
  o = /[\0"&'`]/g,
  s = { "<": `&#x3C;`, "&": `&#x26;`, '"': `&#x22;`, "'": `&#x27;`, "`": `&#x60;`, "\0": `&#x0;` },
  c = 256;
function l(e) {
  let t = new Map();
  return Array.isArray(e) ? u(e, t) : d(e, t);
}
function u(e, t) {
  let n = ``;
  for (let r of e) n += d(r, t);
  return n;
}
function d(t, n) {
  switch (t.type) {
    case `text`:
      return g(t.value);
    case `element`:
      return f(t, n);
    case `root`:
      return u(t.children, n);
    default:
      return e(t);
  }
}
function f(r, i) {
  let { tagName: a } = r;
  if (
    a === `span` &&
    r.children.length === 1 &&
    r.children[0].type === `text` &&
    typeof r.properties?.style == `string`
  ) {
    let e = !0;
    for (let t in r.properties)
      if (t !== `style` && r.properties[t] != null) {
        e = !1;
        break;
      }
    if (e) return `<span ${p(r.properties.style, i)}>${g(r.children[0].value)}</span>`;
  }
  if (n.has(a)) return e(r);
  let o = h(r.properties, i);
  if (o == null) return e(r);
  let s = o === `` ? `<${a}>` : `<${a} ${o}>`,
    c = u(r.children, i);
  return c === `` && t.has(a.toLowerCase()) ? s : `${s}${c}</${a}>`;
}
function p(e, t) {
  let n = t.get(e);
  return (n ?? ((n = `style="${_(e)}"`), t.size < c && t.set(e, n)), n);
}
function m(e, t) {
  if (t == null) return null;
  let n = r[e] ?? (i.test(e) ? e : void 0);
  if (n != null)
    return t === !1 || (typeof t == `number` && Number.isNaN(t))
      ? null
      : { name: n, value: t === !0 ? `` : Array.isArray(t) ? t.join(` `).trim() : String(t) };
}
function h(e, t) {
  let n = ``;
  for (let a in e) {
    let o = e[a];
    if (o == null) continue;
    let s = r[a] ?? (i.test(a) ? a : void 0);
    if (s == null) return;
    if (o === !1 || (typeof o == `number` && Number.isNaN(o))) continue;
    let c =
      a === `style` && typeof o == `string`
        ? p(o, t)
        : o === !0
          ? s
          : `${s}="${_(Array.isArray(o) ? o.join(` `).trim() : String(o))}"`;
    n += n === `` ? c : ` ${c}`;
  }
  return n;
}
function g(e) {
  return e.indexOf(`<`) < 0 && e.indexOf(`&`) < 0 ? e : e.replace(a, v);
}
function _(e) {
  return e.replace(o, v);
}
function v(e) {
  return s[e];
}
function y(e) {
  return { type: `text`, value: e };
}
function b({ tagName: e, children: t = [], properties: n = {} }) {
  return { type: `element`, tagName: e, properties: n, children: t };
}
function x({ name: e, width: t = 16, height: n = 16, properties: r }) {
  return b({
    tagName: `svg`,
    properties: { width: t, height: n, viewBox: `0 0 16 16`, ...r },
    children: [b({ tagName: `use`, properties: { href: `#${e.replace(/^#/, ``)}` } })],
  });
}
function S(e) {
  return b({ tagName: `div`, properties: { "data-gutter": `` }, children: e });
}
function C(e, t, n, r = {}) {
  return b({
    tagName: `div`,
    properties: { "data-line-type": e, "data-column-number": t, "data-line-index": n, ...r },
    children:
      t == null
        ? void 0
        : [
            b({
              tagName: `span`,
              properties: { "data-line-number-content": `` },
              children: [y(`${t}`)],
            }),
          ],
  });
}
function w(e, t, n) {
  return b({
    tagName: `div`,
    properties: {
      "data-gutter-buffer": t,
      "data-buffer-size": n,
      "data-line-type": t === `annotation` ? void 0 : e,
      style:
        t === `annotation`
          ? `grid-row: span ${n};`
          : `grid-row: span ${n};min-height:calc(${n} * 1lh);`,
    },
  });
}
function T(e) {
  return b({
    tagName: `div`,
    children: e.map(([e, t, n]) =>
      e === 0 && t === ``
        ? n === ``
          ? b({ tagName: `br` })
          : y(n)
        : b({
            tagName: `span`,
            properties: { "data-char": e, style: `color:${t};` },
            children: [y(n)],
          }),
    ),
  });
}
function E(e) {
  return b({
    tagName: `div`,
    children:
      e === ``
        ? [b({ tagName: `br` })]
        : [b({ tagName: `span`, properties: { "data-char": 0 }, children: [y(e)] })],
  });
}
function D(e) {
  let { changes: t, changedLineChanges: n } = e;
  if (n != null) return n;
  if (t.length > 0) throw Error(`lineChangesOf: a change with edits has no line changes`);
  return [];
}
function O(e, t, n) {
  let r = [];
  if (t.every(([, , e]) => e === 0)) return { entries: e, removed: r };
  let i = [],
    a = 0,
    o = 0;
  for (let [, s, c] of t) {
    if (c === 0) continue;
    let t = (c > 0 ? s - c + 1 : s + 1) - o;
    if (t < a) throw Error(`moveLineEntries: line changes are out of order`);
    for (; a < t && a < e.length; a++) i.push(e[a]);
    if (c > 0) {
      if (t <= e.length) for (let e = 0; e < c; e++) i.push(n());
    } else {
      let n = Math.min(t - c, e.length);
      for (; a < n; a++) r.push(e[a]);
    }
    o += c;
  }
  for (; a < e.length; a++) i.push(e[a]);
  return { entries: i, removed: r };
}
function k(e, t, n) {
  let r = typeof n.lineInfo == `function` ? n.lineInfo(t) : n.lineInfo[t - 1];
  if (r == null) {
    let r = `processLine: line ${t}, contains no state.lineInfo`;
    throw (console.error(r, { node: e, line: t, state: n }), Error(r));
  }
  return (
    (e.tagName = `div`),
    (e.properties[`data-line`] = r.lineNumber),
    (e.properties[`data-alt-line`] = r.altLineNumber),
    (e.properties[`data-line-type`] = r.type),
    (e.properties[`data-line-index`] = r.lineIndex),
    e.children.length === 0 &&
      e.children.push(
        y(`
`),
      ),
    e
  );
}
var A = new WeakMap();
function j(e, t = !1) {
  let { htmlStyle: n } = e;
  if (n != null) {
    let e = t ? A.get(n) : void 0;
    if (e == null) {
      e = ``;
      for (let t in n) e += `${e === `` ? `` : `;`}${t}:${n[t]}`;
      t && A.set(n, e);
    }
    return e;
  }
  let r = e.color == null ? `` : `color:${e.color}`;
  if ((e.bgColor != null && (r += `;background-color:${e.bgColor}`), e.fontStyle != null)) {
    (e.fontStyle & 1 && (r += `;font-style:italic`), e.fontStyle & 2 && (r += `;font-weight:bold`));
    let t = !!(e.fontStyle & 4),
      n = !!(e.fontStyle & 8);
    (t || n) &&
      (r += `;text-decoration:${t ? `underline` : ``}${t && n ? ` ` : ``}${n ? `line-through` : ``}`);
  }
  return r.replace(/^;/, ``);
}
var M = class {
  parent;
  nextEdge;
  #e;
  #t;
  #n = [];
  #r = 0;
  #i = [];
  #a = [];
  constructor(e, t, n, r) {
    ((this.parent = this.#e = e),
      (this.#t = r),
      t.length > 1 &&
        t.sort((e, t) =>
          e.start.line === t.start.line
            ? e.start.character === t.start.character
              ? e.end.line === t.end.line
                ? t.end.character - e.end.character
                : t.end.line - e.end.line
              : e.start.character - t.start.character
            : e.start.line - t.start.line,
        ));
    let i = this.#n;
    for (let e = 0; e < t.length; e++) {
      let a = t[e],
        o = {
          decoration: a,
          order: e,
          from: a.start.line === n ? a.start.character : 0,
          to: a.end.line === n ? a.end.character : r,
        };
      i.push(
        { position: Math.max(0, Math.min(o.from, r)), range: o, start: !0 },
        { position: Math.max(0, Math.min(o.to, r)), range: o, start: !1 },
      );
    }
    (i.sort((e, t) => e.position - t.position), (this.nextEdge = i[0]?.position ?? r));
  }
  moveTo(e) {
    this.nextEdge === e && this.#r < this.#n.length && this.#o(e);
  }
  #o(e) {
    let t = this.#n,
      n = this.#t,
      r = this.#r,
      i = r;
    for (; t[i]?.position === e;) i++;
    ((this.#r = i), (this.nextEdge = t[i]?.position ?? this.#t));
    let a = !1;
    for (let a = r; a < i; a++) {
      let { range: r, start: i } = t[a];
      !i && r.from !== r.to && e < n && this.#s(r, !1);
    }
    for (let o = r; o < i; o++) {
      let { range: r, start: i } = t[o];
      i &&
        r.from <= e &&
        r.to >= e &&
        (r.to > e || r.from === e || e === n) &&
        (this.#s(r, !0), r.from === r.to && (a = !0));
    }
    if (a) {
      this.#c();
      for (let e = r; e < i; e++) {
        let { range: n, start: r } = t[e];
        r && n.from === n.to && this.#s(n, !1);
      }
    }
    e < n && (this.parent = this.#c());
  }
  #s(e, t) {
    let n = this.#i,
      r = 0,
      i = n.length;
    for (; r < i;) {
      let t = (r + i) >>> 1;
      n[t].order < e.order ? (r = t + 1) : (i = t);
    }
    t ? n.splice(r, 0, e) : n[r] === e && n.splice(r, 1);
  }
  #c() {
    let e = this.#a,
      t = this.#e,
      n = 0;
    for (let r of this.#i) {
      if (e[n]?.range !== r) {
        e.length = n;
        let i = {
          type: `element`,
          tagName: `span`,
          properties: { ...r.decoration.properties },
          children: [],
        };
        (t.children.push(i), e.push({ range: r, node: i }));
      }
      t = e[n++].node;
    }
    return ((e.length = n), t);
  }
};
function N(e, t, n, { retain: r = !0 } = {}) {
  let i = !1,
    a;
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !0,
    get() {
      if (i) return a;
      let o = n();
      return r
        ? ((a = o),
          (i = !0),
          Object.getOwnPropertyDescriptor(e, t)?.configurable === !0 &&
            Object.defineProperty(e, t, {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value: a,
            }),
          a)
        : o;
    },
    set(n) {
      if (Object.getOwnPropertyDescriptor(e, t)?.configurable === !0)
        Object.defineProperty(e, t, { configurable: !0, enumerable: !0, writable: !0, value: n });
      else if (Object.isFrozen(e)) throw TypeError(`Cannot assign to read only array index '${t}'`);
      else ((a = n), (i = !0));
    },
  });
}
var P = Symbol(`no-token`),
  F = Symbol(`multiple-tokens`);
function I(e) {
  let t = L(e);
  if (t != null) return t;
  let n = P,
    r = [],
    i = [],
    a,
    o = () => {
      if (i.length === 0 || a == null) ((i = []), (a = void 0));
      else if (i.length === 1) {
        let e = i[0];
        if (e?.type === `element`) {
          z(e, a);
          for (let t of e.children) R(t);
        } else R(e);
        (r.push(e), (i = []), (a = void 0));
      } else {
        for (let e of i) R(e);
        (r.push(b({ tagName: `span`, properties: { "data-char": a }, children: i })),
          (i = []),
          (a = void 0));
      }
    },
    s = (e) => {
      e !== P && (e === F ? (n = F) : n === P ? (n = e) : n !== e && (n = F));
    };
  for (let t of e.children) {
    let e = t.type === `element` ? I(t) : P;
    (s(e),
      typeof e == `number`
        ? (a != null && a !== e && o(), (a ??= e), i.push(t))
        : (o(), r.push(t)));
  }
  return (o(), (e.children = r), n);
}
function L(e) {
  let t = e.properties[`data-char`];
  if (typeof t == `number`) return t;
}
function R(e) {
  if (e.type === `element`) {
    e.properties[`data-char`] = void 0;
    for (let t of e.children) R(t);
  }
}
function z(e, t) {
  e.properties[`data-char`] = t;
}
function B(
  e,
  {
    state: t,
    lazyLineAST: n = !1,
    cacheHtmlStyles: r = !1,
    useTokenTransformer: i = !1,
    mergeWhitespaces: a = `always`,
    decorations: o = [],
    lineOffsets: s = [],
  },
) {
  let c;
  for (let t of o) {
    let n = (c ??= new Map()),
      r = { ...t, start: W(t.start, s), end: W(t.end, s) },
      i = Math.min(r.end.line, e.length - 1);
    for (let e = r.start.line; e <= i; e++) {
      let t = n.get(e);
      (t ?? n.set(e, (t = [])), t.push(r));
    }
  }
  let l = (e, n) => {
    let o;
    if (i || a !== `never`) {
      let t = ``,
        n = 0;
      for (let r = 0; r < e.length; r++) {
        let a = e[r];
        if (i) {
          let t = a.content.trim();
          if (t !== `` && t !== a.content) {
            o ??= e.slice(0, r);
            let n = a.content.indexOf(t);
            (n > 0 && o.push({ content: a.content.slice(0, n), offset: a.offset }),
              o.push({ ...a, content: t, offset: a.offset + n }));
            let i = n + t.length;
            i < a.content.length && o.push({ content: a.content.slice(i), offset: a.offset + i });
            continue;
          }
        } else {
          let i = !!((a.fontStyle ?? 0) & 12);
          if (!i && /^\s+$/.test(a.content) && r < e.length - 1) {
            ((o ??= e.slice(0, r)), t === `` && (n = a.offset), (t += a.content));
            continue;
          }
          t !== `` &&
            o != null &&
            (i
              ? o.push({ content: t, offset: n })
              : (a = { ...a, content: t + a.content, offset: n }),
            (t = ``));
        }
        o?.push(a);
      }
    }
    o ??= e;
    let s = {
        type: `element`,
        tagName: t == null ? `span` : `div`,
        properties: t == null ? { class: `line` } : {},
        children: [],
      },
      l = c?.get(n),
      u = l == null ? V(s, o, i, r) : H(s, o, l, n, i, r);
    return (
      i &&
        u === 0 &&
        s.children.push({ type: `element`, tagName: `br`, properties: {}, children: [] }),
      i && l != null && I(s),
      t == null ? s : k(s, n + 1, t)
    );
  };
  if (!n) return e.map(l);
  let u = Array(e.length);
  for (let t = 0; t < e.length; t++) {
    let n = e[t];
    N(u, t, () => l(n, t));
  }
  return u;
}
function V(e, t, n, r) {
  let i = 0;
  for (let a of t)
    a.content !== `` && (e.children.push(U(a, j(a, r), a.content, i, n)), (i += a.content.length));
  return i;
}
function H(e, t, n, r, i, a) {
  let o = 0;
  for (let e of t) o += e.content.length;
  let s = new M(e, n, r, o),
    c = 0;
  for (let e of t) {
    let { content: t } = e;
    if (t === ``) continue;
    let n = c,
      r = n + t.length,
      o = j(e, a);
    for (; c < r;) {
      s.moveTo(c);
      let a = Math.min(r, s.nextEdge);
      (s.parent.children.push(U(e, o, c === n && a === r ? t : t.slice(c - n, a - n), n, i)),
        (c = a));
    }
  }
  return (s.moveTo(c), c);
}
function U(e, t, n, r, i) {
  let a = e.htmlAttrs == null ? {} : { ...e.htmlAttrs };
  return (
    t !== `` && (a.style = t),
    i && (a[`data-char`] = r),
    { type: `element`, tagName: `span`, properties: a, children: [{ type: `text`, value: n }] }
  );
}
function W(e, t) {
  if (typeof e != `number`) return e;
  let n = 0,
    r = t.length;
  for (; n + 1 < r;) {
    let i = (n + r) >>> 1;
    t[i] <= e ? (n = i) : (r = i);
  }
  return { line: n, character: e - (t[n] ?? 0) };
}
function G(e, t) {
  for (let n of t) e.push(n);
}
export {
  l as _,
  M as a,
  w as c,
  b as d,
  x as f,
  m as g,
  T as h,
  N as i,
  C as l,
  y as m,
  B as n,
  D as o,
  E as p,
  I as r,
  O as s,
  G as t,
  S as u,
};
