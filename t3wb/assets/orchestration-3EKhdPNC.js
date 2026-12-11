import {
  Dx as e,
  Ff as t,
  Gx as n,
  Of as r,
  Rp as i,
  VT as a,
  Xw as o,
  bh as s,
  cf as c,
  cy as l,
  df as u,
  hv as d,
  ip as f,
  lf as p,
  op as m,
  qp as ee,
  rO as h,
  sf as te,
  sp as g,
  uf as _,
} from "./utils-1Y4QGQo8.js";
import { t as v } from "./runtime-Ds8xo4oH.js";
import { Ft as y } from "./entities-rSoMGcP1.js";
var b = [
    161, 161, 164, 164, 167, 168, 170, 170, 173, 174, 176, 180, 182, 186, 188, 191, 198, 198, 208,
    208, 215, 216, 222, 225, 230, 230, 232, 234, 236, 237, 240, 240, 242, 243, 247, 250, 252, 252,
    254, 254, 257, 257, 273, 273, 275, 275, 283, 283, 294, 295, 299, 299, 305, 307, 312, 312, 319,
    322, 324, 324, 328, 331, 333, 333, 338, 339, 358, 359, 363, 363, 462, 462, 464, 464, 466, 466,
    468, 468, 470, 470, 472, 472, 474, 474, 476, 476, 593, 593, 609, 609, 708, 708, 711, 711, 713,
    715, 717, 717, 720, 720, 728, 731, 733, 733, 735, 735, 768, 879, 913, 929, 931, 937, 945, 961,
    963, 969, 1025, 1025, 1040, 1103, 1105, 1105, 8208, 8208, 8211, 8214, 8216, 8217, 8220, 8221,
    8224, 8226, 8228, 8231, 8240, 8240, 8242, 8243, 8245, 8245, 8251, 8251, 8254, 8254, 8308, 8308,
    8319, 8319, 8321, 8324, 8364, 8364, 8451, 8451, 8453, 8453, 8457, 8457, 8467, 8467, 8470, 8470,
    8481, 8482, 8486, 8486, 8491, 8491, 8531, 8532, 8539, 8542, 8544, 8555, 8560, 8569, 8585, 8585,
    8592, 8601, 8632, 8633, 8658, 8658, 8660, 8660, 8679, 8679, 8704, 8704, 8706, 8707, 8711, 8712,
    8715, 8715, 8719, 8719, 8721, 8721, 8725, 8725, 8730, 8730, 8733, 8736, 8739, 8739, 8741, 8741,
    8743, 8748, 8750, 8750, 8756, 8759, 8764, 8765, 8776, 8776, 8780, 8780, 8786, 8786, 8800, 8801,
    8804, 8807, 8810, 8811, 8814, 8815, 8834, 8835, 8838, 8839, 8853, 8853, 8857, 8857, 8869, 8869,
    8895, 8895, 8978, 8978, 9312, 9449, 9451, 9547, 9552, 9587, 9600, 9615, 9618, 9621, 9632, 9633,
    9635, 9641, 9650, 9651, 9654, 9655, 9660, 9661, 9664, 9665, 9670, 9672, 9675, 9675, 9678, 9681,
    9698, 9701, 9711, 9711, 9733, 9734, 9737, 9737, 9742, 9743, 9756, 9756, 9758, 9758, 9792, 9792,
    9794, 9794, 9824, 9825, 9827, 9829, 9831, 9834, 9836, 9837, 9839, 9839, 9886, 9887, 9919, 9919,
    9926, 9933, 9935, 9939, 9941, 9953, 9955, 9955, 9960, 9961, 9963, 9969, 9972, 9972, 9974, 9977,
    9979, 9980, 9982, 9983, 10045, 10045, 10102, 10111, 11094, 11097, 12872, 12879, 57344, 63743,
    65024, 65039, 65533, 65533, 127232, 127242, 127248, 127277, 127280, 127337, 127344, 127373,
    127375, 127376, 127387, 127404, 917760, 917999, 983040, 1048573, 1048576, 1114109,
  ],
  x = [12288, 12288, 65281, 65376, 65504, 65510],
  S = [
    4352, 4447, 8986, 8987, 9001, 9002, 9193, 9196, 9200, 9200, 9203, 9203, 9725, 9726, 9748, 9749,
    9776, 9783, 9800, 9811, 9855, 9855, 9866, 9871, 9875, 9875, 9889, 9889, 9898, 9899, 9917, 9918,
    9924, 9925, 9934, 9934, 9940, 9940, 9962, 9962, 9970, 9971, 9973, 9973, 9978, 9978, 9981, 9981,
    9989, 9989, 9994, 9995, 10024, 10024, 10060, 10060, 10062, 10062, 10067, 10069, 10071, 10071,
    10133, 10135, 10160, 10160, 10175, 10175, 11035, 11036, 11088, 11088, 11093, 11093, 11904,
    11929, 11931, 12019, 12032, 12245, 12272, 12287, 12289, 12350, 12353, 12438, 12441, 12543,
    12549, 12591, 12593, 12686, 12688, 12773, 12783, 12830, 12832, 12871, 12880, 42124, 42128,
    42182, 43360, 43388, 44032, 55203, 63744, 64255, 65040, 65049, 65072, 65106, 65108, 65126,
    65128, 65131, 94176, 94180, 94192, 94198, 94208, 101589, 101631, 101662, 101760, 101874, 110576,
    110579, 110581, 110587, 110589, 110590, 110592, 110882, 110898, 110898, 110928, 110930, 110933,
    110933, 110948, 110951, 110960, 111355, 119552, 119638, 119648, 119670, 126980, 126980, 127183,
    127183, 127374, 127374, 127377, 127386, 127488, 127490, 127504, 127547, 127552, 127560, 127568,
    127569, 127584, 127589, 127744, 127776, 127789, 127797, 127799, 127868, 127870, 127891, 127904,
    127946, 127951, 127955, 127968, 127984, 127988, 127988, 127992, 128062, 128064, 128064, 128066,
    128252, 128255, 128317, 128331, 128334, 128336, 128359, 128378, 128378, 128405, 128406, 128420,
    128420, 128507, 128591, 128640, 128709, 128716, 128716, 128720, 128722, 128725, 128728, 128732,
    128735, 128747, 128748, 128756, 128764, 128992, 129003, 129008, 129008, 129292, 129338, 129340,
    129349, 129351, 129535, 129648, 129660, 129664, 129674, 129678, 129734, 129736, 129736, 129741,
    129756, 129759, 129770, 129775, 129784, 131072, 196605, 196608, 262141,
  ],
  C = (e, t) => {
    let n = 0,
      r = Math.floor(e.length / 2) - 1;
    for (; n <= r;) {
      let i = Math.floor((n + r) / 2),
        a = i * 2;
      if (t < e[a]) r = i - 1;
      else if (t > e[a + 1]) n = i + 1;
      else return !0;
    }
    return !1;
  },
  w = 19968,
  [ne, re] = ie(S);
function ie(e) {
  let t = e[0],
    n = e[1];
  for (let r = 0; r < e.length; r += 2) {
    let i = e[r],
      a = e[r + 1];
    if (w >= i && w <= a) return [i, a];
    a - i > n - t && ((t = i), (n = a));
  }
  return [t, n];
}
var ae = (e) => (e < 161 || e > 1114109 ? !1 : C(b, e)),
  oe = (e) => (e < 12288 || e > 65510 ? !1 : C(x, e)),
  se = (e) => (e >= ne && e <= re ? !0 : e < 4352 || e > 262141 ? !1 : C(S, e));
function ce(e) {
  if (!Number.isSafeInteger(e)) throw TypeError(`Expected a code point, got \`${typeof e}\`.`);
}
function le(e, { ambiguousAsWide: t = !1 } = {}) {
  return (ce(e), oe(e) || se(e) || (t && ae(e)) ? 2 : 1);
}
var T = {
    text: ``,
    truncated: !1,
    pending: ``,
    screen: { settled: [``, ``], lines: [[]], row: 0, col: 0, pen: ``, saved: null },
  },
  E = 65536,
  ue = 64,
  de = 64,
  D = `\x1B`;
function O(e) {
  return e === `` ? `${D}[0m` : `${D}[0;${e}m`;
}
var k = new WeakMap();
function A(e) {
  let t = k.get(e);
  if (t !== void 0) return t;
  let n = 0;
  for (let t of e) n += t.text.length;
  return (k.set(e, n), n);
}
var j = new WeakMap(),
  fe = /[\p{Mark}\p{Default_Ignorable_Code_Point}]/u,
  M = /^[\x00-\x7f]*$/u;
function N(e) {
  return fe.test(e) ? 0 : le(e.codePointAt(0));
}
function P(e) {
  if (M.test(e)) return e.length;
  let t = 0;
  for (let n of e) t += N(n);
  return t;
}
function F(e) {
  let t = j.get(e);
  if (t !== void 0) return t;
  let n = 0;
  for (let t of e) n += P(t.text);
  return (j.set(e, n), n);
}
var I = 2048;
function L(e, t, n) {
  let r = [],
    i = 0,
    a = 0,
    o = 0;
  for (let s of e) {
    if (M.test(s.text)) {
      let e = i + s.text.length;
      (e > t &&
        i < n &&
        R(r, {
          pen: s.pen,
          text: s.text.slice(Math.max(0, t - i), Math.min(s.text.length, n - i)),
        }),
        (a = e - 1),
        (o = e),
        (i = e));
      continue;
    }
    let e = ``;
    for (let r of s.text) {
      let s = N(r);
      (s > 0 && ((a = i), (o = i + s)),
        s === 0
          ? a >= t && a < n && o <= n && (e += r)
          : i < n &&
            i + s > t &&
            (e += i >= t && i + s <= n ? r : ` `.repeat(Math.min(n, i + s) - Math.max(t, i))),
        (i += s));
    }
    R(r, { pen: s.pen, text: e });
  }
  return r;
}
function R(e, t) {
  if (t.text.length === 0) return;
  let n = e.at(-1);
  n !== void 0 && n.pen === t.pen
    ? (e[e.length - 1] = { pen: n.pen, text: n.text + t.text })
    : e.push(t);
}
function z(e, t) {
  let n = F(e),
    r = A(e),
    i = 0,
    a = 0,
    o = 0,
    s = t;
  for (; o < e.length;) {
    let t = e[o],
      n = Math.min(s, t.text.length);
    for (; n < t.text.length;) {
      let e = t.text.charCodeAt(n),
        r = String.fromCodePoint(t.text.codePointAt(n));
      if (!(e >= 56320 && e <= 57343) && N(r) !== 0) break;
      n += r.length;
    }
    if (((i += P(t.text.slice(0, n))), (a += n), (s = Math.max(0, s - n)), n < t.text.length)) {
      e[o] = { pen: t.pen, text: t.text.slice(n) };
      break;
    }
    o += 1;
  }
  return (o > 0 && e.splice(0, o), k.set(e, r - a), j.set(e, n - i), i);
}
function pe(e, t, n, r) {
  let i = F(e);
  if (t === i) {
    let t = e.slice();
    return (R(t, { pen: r, text: n }), j.set(t, i + P(n)), k.set(t, A(e) + n.length), t);
  }
  let a = [];
  for (let n of L(e, 0, Math.min(t, i))) R(a, n);
  (t > i && R(a, { pen: ``, text: ` `.repeat(t - i) }), R(a, { pen: r, text: n }));
  for (let r of L(e, t + P(n), i)) R(a, r);
  return a;
}
function B(e, t, n) {
  let r = F(e);
  if (n === 0) return L(e, 0, t);
  if (n === 1) {
    let n = [];
    R(n, { pen: ``, text: ` `.repeat(Math.min(t + 1, r)) });
    for (let i of L(e, t + 1, r)) R(n, i);
    return n;
  }
  return n === 2 ? [] : e;
}
function V(e) {
  let t = ``,
    n = ``;
  for (let r of e) (r.pen !== n && ((t += O(r.pen)), (n = r.pen)), (t += r.text));
  return n === `` ? t : t + O(``);
}
function H(e) {
  let t = { bold: !1, dim: !1, italic: !1, underline: !1, strike: !1, inverse: !1, fg: ``, bg: `` };
  return (e !== `` && U(t, e.split(`;`).map(Number)), t);
}
function me(e) {
  let t = [];
  return (
    e.bold && t.push(`1`),
    e.dim && t.push(`2`),
    e.italic && t.push(`3`),
    e.underline && t.push(`4`),
    e.inverse && t.push(`7`),
    e.strike && t.push(`9`),
    e.fg !== `` && t.push(e.fg),
    e.bg !== `` && t.push(e.bg),
    t.join(`;`)
  );
}
function he(e, t, n) {
  let r = t[n + 1];
  if (r === 5) {
    let r = t[n + 2];
    return r === void 0 || r > 255 ? [void 0, n + 3] : [`${e};5;${r}`, n + 3];
  }
  if (r === 2) {
    let [r, i, a] = [t[n + 2], t[n + 3], t[n + 4]];
    return r === void 0 || i === void 0 || a === void 0
      ? [void 0, n + 5]
      : [`${e};2;${r & 255};${i & 255};${a & 255}`, n + 5];
  }
  return [void 0, n + 2];
}
function U(e, t) {
  t.length === 0 && (t = [0]);
  for (let n = 0; n < t.length;) {
    let r = t[n];
    if (r === 0 || Number.isNaN(r)) Object.assign(e, H(``));
    else if (r === 1) e.bold = !0;
    else if (r === 2) e.dim = !0;
    else if (r === 3) e.italic = !0;
    else if (r === 4) e.underline = !0;
    else if (r === 7) e.inverse = !0;
    else if (r === 9) e.strike = !0;
    else if (r === 22) e.bold = e.dim = !1;
    else if (r === 23) e.italic = !1;
    else if (r === 24) e.underline = !1;
    else if (r === 27) e.inverse = !1;
    else if (r === 29) e.strike = !1;
    else if ((r >= 30 && r <= 37) || (r >= 90 && r <= 97)) e.fg = String(r);
    else if ((r >= 40 && r <= 47) || (r >= 100 && r <= 107)) e.bg = String(r);
    else if (r === 39) e.fg = ``;
    else if (r === 49) e.bg = ``;
    else if (r === 38 || r === 48 || r === 58) {
      let [i, a] = he(r, t, n);
      (i !== void 0 && r !== 58 && (e[r === 38 ? `fg` : `bg`] = i), (n = a));
      continue;
    }
    n += 1;
  }
}
var W = new Set([`]`, `P`, `X`, `_`, `^`]);
function ge(e, t) {
  let n = e[t + 1];
  if (n === void 0) return -1;
  if (n === D) return 1;
  if (n === `[`) {
    for (let n = t + 2; n < e.length; n += 1) {
      let r = e.charCodeAt(n);
      if (r >= 64 && r <= 126) return n - t + 1;
    }
    return -1;
  }
  if (W.has(n)) {
    for (let n = t + 2; n < e.length; n += 1) {
      if (e[n] === `\x07`) return n - t + 1;
      if (
        e[n] ===
        `
`
      )
        return n - t;
      if (e[n] === D) return n + 1 >= e.length ? -1 : e[n + 1] === `\\` ? n - t + 2 : n - t;
    }
    return -1;
  }
  let r = t + 1;
  for (; r < e.length && e.charCodeAt(r) >= 32 && e.charCodeAt(r) <= 47;) r += 1;
  if (r >= e.length) return -1;
  let i = e.charCodeAt(r);
  return r > t + 1 && (i < 48 || i > 126) ? r - t : r - t + 1;
}
var G = new Map();
function K(e) {
  let t = [],
    n = `code`;
  for (let r of e.split(`;`)) {
    let e = r.split(`:`).map(Number),
      i = e[0];
    if (typeof n == `number`) (t.push(i), (n = n > 1 ? n - 1 : `code`));
    else if (n === `mode`) {
      if (((n = `code`), e.length === 1)) {
        (t.push(i), (i === 5 || i === 2) && (n = i === 5 ? 1 : 3));
        continue;
      }
      (i === 2 && e.length >= 5 && e.splice(1, 1),
        t.push(...e.slice(0, i === 5 ? 2 : i === 2 ? 4 : 1)));
    } else
      e.length === 1
        ? (t.push(i), (i === 38 || i === 48 || i === 58) && (n = `mode`))
        : i !== 38 && i !== 48 && i !== 58
          ? t.push(i === 4 && e[1] === 0 ? 24 : i)
          : (e[1] === 2 && e.length >= 6 && e.splice(2, 1),
            t.push(...e.slice(0, e[1] === 5 ? 3 : e[1] === 2 ? 5 : 2)));
  }
  return t;
}
var _e = class {
  settledHead;
  settledTail;
  lines;
  row;
  col;
  pen;
  saved;
  dropped = !1;
  maxChars;
  owned = new WeakSet();
  constructor(e, t) {
    ((this.maxChars = t),
      ([this.settledHead, this.settledTail] = e.settled),
      (this.lines = e.lines.slice()),
      (this.row = e.row),
      (this.col = e.col),
      (this.pen = e.pen),
      (this.saved = e.saved));
  }
  write(e) {
    let t = this.lines[this.row],
      n = F(t),
      r = P(e);
    if (this.col === n && this.owned.has(t)) {
      let i = A(t);
      (R(t, { pen: this.pen, text: e }), j.set(t, n + r), k.set(t, i + e.length));
    } else ((t = pe(t, this.col, e, this.pen)), this.owned.add(t));
    if (((this.col += r), t.length > I)) {
      let e = t.length - I / 8,
        n = t
          .slice(0, e)
          .map((e) => e.text)
          .join(``),
        r = F(t),
        i = A(t);
      ((t = [{ pen: ``, text: n }, ...t.slice(e)]), j.set(t, r), k.set(t, i), this.owned.add(t));
    }
    let i = A(t);
    if (i > this.maxChars) {
      let e = z(t, i - this.maxChars);
      ((this.dropped = !0),
        (this.col = Math.max(0, this.col - e)),
        this.saved !== null &&
          this.saved.row === this.row &&
          (this.saved = { ...this.saved, col: Math.max(0, this.saved.col - e) }));
    }
    this.lines[this.row] = t;
  }
  newline() {
    for (
      this.row += 1, this.col = 0, this.row === this.lines.length && this.lines.push([]);
      this.lines.length > ue;
    )
      this.scrollOut();
  }
  scrollOut() {
    let e = this.lines.shift();
    return (
      this.settle(e),
      --this.row,
      this.saved !== null && (this.saved = { ...this.saved, row: Math.max(0, this.saved.row - 1) }),
      A(e)
    );
  }
  settle(e) {
    ((this.settledTail += `${V(e)}\n`),
      this.settledHead.length + this.settledTail.length > 2 * this.maxChars &&
        (([this.settledHead, this.settledTail = ``] = q(
          [this.settledHead, this.settledTail],
          this.maxChars,
        ).parts),
        (this.dropped = !0)));
  }
  moveTo(e, t) {
    ((this.row = Math.max(0, Math.min(this.lines.length - 1, e))),
      (this.col = Math.max(0, Math.min(2 * E, t))));
  }
  csi(e, t) {
    if (!/^[\d;:]*$/u.test(e) || (t !== `m` && e.includes(`:`))) return;
    if (t === `m`) {
      let t = `${this.pen}|${e}`,
        n = G.get(t);
      if (n === void 0) {
        let r = H(this.pen);
        (U(r, e === `` ? [] : K(e)), (n = me(r)), G.size >= 512 && G.clear(), G.set(t, n));
      }
      this.pen = n;
      return;
    }
    let n = e === `` ? [] : K(e),
      r = Math.max(1, n[0] || 1);
    switch (t) {
      case `A`:
        return this.moveTo(this.row - r, this.col);
      case `B`:
        return this.moveTo(this.row + r, this.col);
      case `C`:
        return this.moveTo(this.row, this.col + r);
      case `D`:
        return this.moveTo(this.row, this.col - r);
      case `E`:
        return this.moveTo(this.row + r, 0);
      case `F`:
        return this.moveTo(this.row - r, 0);
      case `G`:
        return this.moveTo(this.row, r - 1);
      case `H`:
      case `f`:
        return this.moveTo(r - 1, Math.max(1, n[1] || 1) - 1);
      case `K`:
        this.lines[this.row] = B(this.lines[this.row], this.col, n[0] ?? 0);
        return;
      case `J`: {
        let e = n[0] ?? 0;
        if (e === 0)
          ((this.lines[this.row] = B(this.lines[this.row], this.col, 0)),
            (this.lines.length = this.row + 1));
        else if (e === 1) {
          for (let e = 0; e < this.row; e += 1) this.lines[e] = [];
          this.lines[this.row] = B(this.lines[this.row], this.col, 1);
        } else
          e === 3
            ? ((this.settledHead !== `` || this.settledTail !== ``) && (this.dropped = !0),
              (this.settledHead = ``),
              (this.settledTail = ``))
            : e === 2 && ((this.lines = [[]]), (this.row = 0), (this.col = 0));
        return;
      }
      case `s`:
        this.saved = { row: this.row, col: this.col };
        return;
      case `u`:
        this.saved !== null && this.moveTo(this.saved.row, this.saved.col);
        return;
    }
  }
  escape(e) {
    e[1] === `[`
      ? this.csi(e.slice(2, -1), e.at(-1))
      : e === `${D}7`
        ? (this.saved = { row: this.row, col: this.col })
        : e === `${D}8`
          ? this.saved !== null && this.moveTo(this.saved.row, this.saved.col)
          : e === `${D}M` && this.moveTo(this.row - 1, this.col);
  }
  feed(e) {
    let t = 0,
      n = (n) => {
        n > t && this.write(e.slice(t, n));
      };
    for (let r = 0; r < e.length; r += 1) {
      let i = e.charCodeAt(r);
      if (!(i === 9 || (i >= 32 && i !== 127 && (i < 128 || i > 159)))) {
        if ((n(r), (t = r + 1), i === 10)) this.newline();
        else if (i === 13) this.col = 0;
        else if (i === 8) this.col = Math.max(0, this.col - 1);
        else if (i === 27) {
          let n = ge(e, r);
          if (n === -1) {
            let t = e.slice(r);
            return t.length <= de ? t : W.has(t[1]) ? t.slice(0, 2) + (t.endsWith(D) ? D : ``) : ``;
          }
          (this.escape(e.slice(r, r + n)), (r += n - 1), (t = r + 1));
        }
      }
    }
    let r = e.charCodeAt(e.length - 1);
    return r >= 55296 && r <= 56319 ? (n(e.length - 1), e.slice(-1)) : (n(e.length), ``);
  }
};
function ve(e, t) {
  let n =
      e.lastIndexOf(
        `
`,
        t - 1,
      ) + 1,
    r = ``,
    i = n;
  for (; i < t;) {
    let n = e.indexOf(`${D}[`, i);
    if (n === -1 || n >= t) break;
    let a = e.indexOf(`m`, n);
    if (a === -1) break;
    if (a >= t) return { start: a + 1, prefix: e.slice(n, a + 1) };
    ((r = e.slice(n, a + 1)), (i = a + 1));
  }
  return { start: t, prefix: r === O(``) ? `` : r };
}
function ye(e, t) {
  if (e.length <= t) return { text: e, truncated: !1 };
  let n = e.length - t,
    r = e.indexOf(
      `
`,
      n,
    );
  if (r !== -1 && r - n < t / 4) return { text: e.slice(r + 1), truncated: !0 };
  let i = ve(e, n);
  n = i.start;
  let a = e.charCodeAt(n);
  return (a >= 56320 && a <= 57343 && (n += 1), { text: i.prefix + e.slice(n), truncated: !0 });
}
function q(e, t) {
  let n = 0;
  for (let t of e) n += t.length;
  if (n <= t) return { parts: e, truncated: !1 };
  let r = n - t,
    i = 0;
  for (let n = 0; n < e.length; n += 1) {
    let a = e[n];
    if (i + a.length > r) {
      let o = a.indexOf(
        `
`,
        Math.max(0, r - i),
      );
      if (o !== -1) {
        if (i + o - r >= t / 4) break;
        return { parts: [a.slice(o + 1), ...e.slice(n + 1)], truncated: !0 };
      }
    }
    i += a.length;
  }
  return { parts: [ye(e.join(``), t).text], truncated: !0 };
}
function be(e, t, n = E) {
  let r = e.pending + t;
  if (r.length === 0) return e;
  let i = new _e(e.screen, n),
    a = i.feed(r),
    o = e.truncated,
    s = i.lines.reduce((e, t) => e + A(t), 0);
  for (; s > n && i.row > 0;) s -= i.scrollOut();
  if (s > n) {
    let e = n;
    for (let t = 0; t <= i.row; t += 1) e -= A(i.lines[t]);
    for (let t = i.row + 1; t < i.lines.length; t += 1) {
      let n = i.lines[t],
        r = A(n),
        a = Math.max(0, Math.min(r, e));
      if (a < r) {
        o = !0;
        let e = n.slice(),
          s = z(e, r - a);
        ((i.lines[t] = e),
          i.saved !== null &&
            i.saved.row === t &&
            (i.saved = { ...i.saved, col: Math.max(0, i.saved.col - s) }));
      }
      e -= A(i.lines[t]);
    }
  }
  i.dropped && (o = !0);
  let c = q([i.settledHead, i.settledTail], n),
    l = i.lines.map(V).join(`
`),
    u = q([...c.parts, l], n);
  return {
    text: u.parts.reduce((e, t) => e + t, ``),
    truncated: o || c.truncated || u.truncated,
    pending: a,
    screen: {
      settled: [c.parts[0], c.parts[1] ?? ``],
      lines: i.lines,
      row: i.row,
      col: i.col,
      pen: i.pen,
      saved: i.saved,
    },
  };
}
var xe = {
  dark: [
    `#3b4048`,
    `#f47067`,
    `#57ab5a`,
    `#c69026`,
    `#539bf5`,
    `#b083f0`,
    `#39c5cf`,
    `#adbac7`,
    `#768390`,
    `#ff938a`,
    `#6bc46d`,
    `#daaa3f`,
    `#6cb6ff`,
    `#dcbdfb`,
    `#56d4dd`,
    `#cdd9e5`,
  ],
  light: [
    `#24292f`,
    `#cf222e`,
    `#116329`,
    `#7d4e00`,
    `#0550ae`,
    `#8250df`,
    `#1b7c83`,
    `#6e7781`,
    `#57606a`,
    `#a40e26`,
    `#1a7f37`,
    `#633c01`,
    `#0969da`,
    `#6639ba`,
    `#3192aa`,
    `#8c959f`,
  ],
};
function Se(e, t) {
  if (e < 16) return t[e];
  if (e >= 232) {
    let t = 8 + (e - 232) * 10;
    return `rgb(${t},${t},${t})`;
  }
  let n = e - 16,
    r = (e) => (e === 0 ? 0 : 55 + e * 40);
  return `rgb(${r(Math.floor(n / 36))},${r(Math.floor(n / 6) % 6)},${r(n % 6)})`;
}
function J(e, t, n) {
  let r = e.split(`;`).map(Number),
    i = r[0];
  if (i === t + 8) return r[1] === 5 ? Se(r[2], n) : `rgb(${r[2]},${r[3]},${r[4]})`;
  if (i >= t && i <= t + 7) return n[i - t];
  if (i >= t + 60 && i <= t + 67) return n[i - t - 52];
}
function Y(e) {
  if (e.startsWith(`#`) && e.length === 7)
    return [1, 3, 5].map((t) => Number.parseInt(e.slice(t, t + 2), 16));
  let t = /^rgb\((\d+),(\d+),(\d+)\)$/u.exec(e);
  return t === null ? void 0 : [Number(t[1]), Number(t[2]), Number(t[3])];
}
function X([e, t, n]) {
  let r = (e) => {
    let t = e / 255;
    return t <= 0.03928 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * r(e) + 0.7152 * r(t) + 0.0722 * r(n);
}
function Ce(e, t) {
  let [n, r] = [X(e), X(t)];
  return (Math.max(n, r) + 0.05) / (Math.min(n, r) + 0.05);
}
function we(e, t) {
  if (e === ``) return null;
  let n = H(e),
    r = n.fg === `` ? void 0 : J(n.fg, 30, t),
    i = n.bg === `` ? void 0 : J(n.bg, 40, t);
  if ((n.inverse && ([r, i] = [i, r ?? t[7]]), i !== void 0)) {
    let e = Y(i),
      t = r === void 0 ? void 0 : Y(r);
    e !== void 0 && (t === void 0 || Ce(t, e) < 3) && (r = X(e) > 0.3 ? `#1f2328` : `#ffffff`);
  }
  let a = n.underline
    ? n.strike
      ? `underline line-through`
      : `underline`
    : n.strike
      ? `line-through`
      : void 0;
  return {
    ...(r === void 0 ? {} : { color: r }),
    ...(i === void 0 ? {} : { backgroundColor: i }),
    ...(n.bold ? { fontWeight: `600` } : {}),
    ...(n.dim ? { opacity: 0.65 } : {}),
    ...(n.italic ? { fontStyle: `italic` } : {}),
    ...(a === void 0 ? {} : { textDecorationLine: a }),
  };
}
function Te(e, t, n = 2e3) {
  let r = [],
    i = new Map(),
    a = ``,
    o = 0,
    s = (n) => {
      if (n <= o) return;
      let s = i.get(a);
      (s === void 0 && ((s = we(a, t)), i.set(a, s)), r.push({ text: e.slice(o, n), style: s }));
    };
  for (; o < e.length;) {
    let t = e.indexOf(`${D}[`, o);
    if (t === -1 || r.length >= n) break;
    s(t);
    let i = e.indexOf(`m`, t);
    if (i === -1) break;
    let c = e.slice(t + 2, i);
    ((a = c === `0` ? `` : c.replace(/^0;/u, ``)), (o = i + 1));
  }
  return (
    o < e.length && (r.length >= n ? r.push({ text: Ee(e.slice(o)), style: null }) : s(e.length)), r
  );
}
var Z = RegExp(`${D}\\[[0-9;:]*m`, `gu`);
function Ee(e) {
  return e.replace(Z, ``);
}
var Q = { output: T, running: !0 };
function $(e, t) {
  let n = t.kind === `replace` ? T : e.output;
  return {
    output: be({ ...n, truncated: n.truncated || t.truncated }, t.text),
    running: t.running,
  };
}
var De = o(`clientRuntime.state.fetchEnvironmentThreadTranscript`)(function* (e) {
  return yield* f({
    ...e,
    group: `orchestration`,
    method: `GET`,
    url: (t) => t.threadTranscript({ params: { threadId: e.threadId } }),
    timeoutMs: 6e4,
    request: ({ client: t, headers: n }) =>
      t.threadTranscript({ params: { threadId: e.threadId }, headers: m(n) }),
  });
});
function Oe(f, m = {}) {
  let v = m.onCheckpointDiffAnswer === void 0 ? {} : { onAnswer: m.onCheckpointDiffAnswer },
    y = m.shellState,
    b = _(f, {
      label: `environment-data:orchestration:turn-item`,
      tag: l.getTurnItem,
      staleTimeMs: 6e4,
      idleTtlMs: 6e4,
    }),
    x = _(f, {
      label: `environment-data:orchestration:turn-item`,
      tag: l.getTurnItem,
      staleTimeMs: 1 / 0,
      idleTtlMs: 3e5,
    }),
    S = ({ environmentId: e, input: t }) => {
      if (y === void 0) return;
      let n = y(e);
      return s((e) => {
        let { removedAt: r } = e(n);
        return Math.max(-1, ...t.threadIds.map((e) => r.get(e) ?? -1));
      });
    };
  return {
    threadTitles: _(f, {
      label: `environment-data:orchestration:thread-titles`,
      tag: l.getThreadTitles,
      staleTimeMs: 0,
      idleTtlMs: 0,
      refreshTrigger: S,
    }),
    threadLinkMetadata: c(f, {
      label: `environment-data:orchestration:thread-link-metadata`,
      staleTimeMs: 0,
      idleTtlMs: 0,
      refreshTrigger: S,
      execute: o(`orchestration.threadLinkMetadata`)(function* (e) {
        let n = yield* g,
          i = yield* d(n.session);
        if (h(i))
          return yield* new r({
            environmentId: n.target.environmentId,
            message: `The environment has no session.`,
          });
        if ((yield* i.value.initialConfig).threadLinkMetadata === !0)
          return yield* t(l.getThreadLinkMetadata, e);
        let a = yield* t(l.getThreadTitles, e);
        return Object.fromEntries(
          Object.entries(a).map(([e, t]) => [e, { title: t, projectId: null }]),
        );
      }),
    }),
    threadTranscript: te(f, {
      label: `environment-data:orchestration:thread-transcript`,
      execute: o(`orchestration.execute`)(function* (e) {
        let t = yield* g,
          n = yield* d(t.prepared);
        return h(n)
          ? yield* new r({
              environmentId: t.target.environmentId,
              message: `The source environment is not connected.`,
            })
          : yield* De({
              prepared: n.value,
              threadId: e.threadId,
              signer: yield* a(ee),
              remoteAuthorization: yield* a(i),
            });
      }),
    }),
    v2: {
      dispatchCommand: p(f, {
        label: `environment-data:orchestration-v2:dispatch-command`,
        tag: l.dispatchCommand,
      }),
      shell: u(f, { label: `environment-data:orchestration-v2:shell`, tag: l.subscribeShell }),
      thread: u(f, {
        label: `environment-data:orchestration-v2:thread`,
        tag: l.subscribeThread,
        idleTtlMs: 0,
      }),
      commandOutput: u(f, {
        label: `environment-data:orchestration-v2:command-output`,
        tag: l.subscribeCommandOutput,
        idleTtlMs: 0,
        completeWhen: (e) => !e.running,
        completedTtlMs: 3e5,
        transform: (t) =>
          t.pipe(
            n(() => Q, $),
            e((e) => e !== Q),
          ),
      }),
      promptSuggestion: u(f, {
        label: `environment-data:orchestration-v2:prompt-suggestion`,
        tag: l.subscribePromptSuggestion,
        idleTtlMs: 0,
      }),
    },
    turnDiff: _(f, { label: `environment-data:orchestration:turn-diff`, tag: l.getTurnDiff, ...v }),
    workflowScript: _(f, {
      label: `environment-data:orchestration:workflow-script`,
      tag: l.getWorkflowScript,
      staleTimeMs: 3e5,
      idleTtlMs: 3e5,
    }),
    nativeChildWork: _(f, {
      label: `environment-data:orchestration:native-child-work`,
      tag: l.getNativeChildWork,
      staleTimeMs: 0,
      idleTtlMs: 0,
    }),
    stopWorkflow: p(f, {
      label: `environment-data:orchestration:stop-workflow`,
      tag: l.stopWorkflow,
    }),
    forceStopThread: p(f, {
      label: `environment-data:orchestration:force-stop-thread`,
      tag: l.forceStopThread,
    }),
    turnItem: (e) => (e.input.revision === void 0 || e.input.revision === `live` ? b(e) : x(e)),
    fullThreadDiff: _(f, {
      label: `environment-data:orchestration:full-thread-diff`,
      tag: l.getFullThreadDiff,
      ...v,
    }),
    threadFind: _(f, {
      label: `environment-data:orchestration:thread-find`,
      tag: l.searchThread,
      staleTimeMs: 0,
      idleTtlMs: 0,
    }),
    threadFindProgressive: u(f, {
      label: `environment-data:orchestration:thread-find-progressive`,
      tag: l.searchThreadStream,
      completeWhen: (e) => e.complete !== !1,
      idleTtlMs: 0,
    }),
    threadSearch: _(f, {
      label: `environment-data:orchestration:thread-search`,
      tag: l.searchThreads,
      staleTimeMs: 0,
      idleTtlMs: 0,
    }),
    archivedShellSnapshot: _(f, {
      label: `environment-data:orchestration:archived-shell-snapshot`,
      tag: l.getArchivedShellSnapshot,
      refreshTrigger: ({ environmentId: e }) => {
        if (y === void 0) return;
        let t = y(e);
        return s((e) => e(t).removedAt);
      },
    }),
    threadFamily: _(f, {
      label: `environment-data:orchestration:thread-family-for-delete`,
      tag: l.getThreadFamily,
      staleTimeMs: 0,
      idleTtlMs: 0,
    }),
    worktreeThreadIds: _(f, {
      label: `environment-data:orchestration:worktree-thread-ids`,
      tag: l.getWorktreeThreadIds,
      staleTimeMs: 0,
      idleTtlMs: 0,
    }),
  };
}
var ke = Oe(v, { shellState: y.stateValueAtom }),
  Ae = p(v, { label: `environment-data:orchestration:thread-titles-read`, tag: l.getThreadTitles });
export { xe as a, $ as i, Ae as n, Te as o, Q as r, ke as t };
