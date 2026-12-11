import { c as e, n as t, t as n } from "./themeResolver-DthfXpZH.js";
var r = `diffs-container`,
  i = /(?=^From [a-f0-9]+ .+$)/m,
  a = /(?=^diff --git)/gm,
  o = /(?<=\n)/,
  s = /^(---|\+\+\+)\s+([^\t\r\n]+)/,
  c = /^index ([0-9a-f]+)\.\.([0-9a-f]+)(?: (\d+))?$/i,
  l = `header-prefix`,
  u = `header-filename-suffix`,
  d = `header-metadata`,
  f = `header-custom`,
  p = { dark: `pierre-dark`, light: `pierre-light` },
  m = `data-theme-css`,
  h = `data-unsafe-css`,
  g = `data-core-css`,
  _ = `data-diffs-scrollbar-measure`,
  v = `data-diffs-code-view-header`,
  y = `data-diffs-code-view-footer`,
  ee = `--diffs-scrollbar-gutter-measured`,
  b = 1e5,
  x = {
    unmodifiedLines: `{count, plural, one {# unmodified line} other {# unmodified lines}}`,
    unknownUnmodifiedLines: `More unchanged context may be available`,
    expandAll: `Expand all`,
    noNewlineAtEndOfFile: `No newline at end of file`,
    acceptCurrentChange: `Accept current change`,
    acceptIncomingChange: `Accept incoming change`,
    acceptBoth: `Accept both`,
    searchPlaceholder: `Search`,
    replacePlaceholder: `Replace`,
    noSearchResults: `No results`,
    searchResultCount: `{count, plural, one {# result} other {# results}}`,
    searchResultPosition: `{index} of {count}`,
    matchCase: `Match Case`,
    wholeWord: `Whole Word`,
    regularExpression: `Regexp`,
    replaceMatch: `Replace`,
    replaceAllMatches: `Replace All`,
    previousMatch: `Previous`,
    nextMatch: `Next`,
    closeSearch: `Close`,
    toggleReplace: `Toggle Replace`,
  },
  S = { hunkLineCount: 50, lineHeight: 20, diffHeaderHeight: 44, spacing: 8 },
  C = { ...S, hunkLineCount: 1 },
  te = { paddingTop: 8, paddingBottom: 8, gap: 8 },
  ne = { omega: 0.015, positionEpsilon: 0.5, velocityEpsilon: 0.05 },
  re = Object.freeze({ fromStart: 0, fromEnd: 0 }),
  ie = { startingLine: 0, totalLines: 1 / 0, bufferBefore: 0, bufferAfter: 0 },
  ae = Object.freeze([]);
function w(e, t) {
  return e - (t === 0 ? 0 : 1);
}
function T(e, t) {
  return w(e, t) + t;
}
function oe(e) {
  let t = e.length;
  return (e.charCodeAt(t - 1) === 10 && (t--, e.charCodeAt(t - 1) === 13 && t--), e.slice(0, t));
}
var se = 1;
function E(e, ...t) {
  return `ck${se}:${JSON.stringify([e, ...t])}`;
}
var ce = new TextEncoder(),
  le = new TextDecoder(`utf-8`, { ignoreBOM: !0 }),
  ue = /[\uD800-\uDFFF]/,
  de = 1024,
  D = new Uint8Array(de);
function fe() {
  D.length !== de && (D = new Uint8Array(de));
}
function O(e) {
  if (e.length === 0) return e;
  if (ue.test(e)) return JSON.parse(JSON.stringify(e));
  let t = e.length * 3;
  D.length < t && (D = new Uint8Array(t));
  let { written: n } = ce.encodeInto(e, D);
  return le.decode(D.subarray(0, n));
}
var pe = new TextDecoder(`utf-8`, { ignoreBOM: !0 }),
  me = {
    '"': `"`,
    "\\": `\\`,
    a: `\x07`,
    b: `\b`,
    t: `	`,
    n: `
`,
    v: `\v`,
    f: `\f`,
    r: `\r`,
  };
function he(e) {
  if (e[0] !== `"`) return;
  let t = ``,
    n = 1;
  for (; n < e.length;) {
    let r = e[n];
    if (r === `"`) return { fileName: t, rawLength: n + 1 };
    if (r !== `\\`) {
      ((t += r), n++);
      continue;
    }
    let i = me[e[n + 1]];
    if (i != null) {
      ((t += i), (n += 2));
      continue;
    }
    let a = [];
    do {
      let t = ge(e, n + 1);
      if (t == null) return;
      (a.push(t), (n += 4));
    } while (e[n] === `\\` && e[n + 1] >= `0` && e[n + 1] <= `7`);
    t += pe.decode(new Uint8Array(a));
  }
}
function ge(e, t) {
  let n = e.charCodeAt(t) - 48,
    r = e.charCodeAt(t + 1) - 48,
    i = e.charCodeAt(t + 2) - 48;
  if (n >= 0 && n <= 3 && r >= 0 && r <= 7 && i >= 0 && i <= 7) return n * 64 + r * 8 + i;
}
var _e = 4096,
  ve = 0.5;
function ye(e) {
  for (let t of e.hunks)
    for (let n = 0; n < t.hunkContent.length; n++) {
      let r = t.hunkContent[n];
      if (r.type !== `change`) continue;
      let i = xe(e, r);
      i != null && (t.hunkContent.splice(n, 1, ...i), (n += i.length - 1));
    }
}
function be(e, t, n) {
  let { hunkContent: r } = e;
  for (let e = 1; e < r.length; e++) {
    let i = r[e],
      a = r[e - 1];
    if (i.type !== `change` || (i.additions > 0 && i.deletions > 0) || a.type !== `context`)
      continue;
    let o = i.additions > 0,
      s = o ? t.additionLines : t.deletionLines,
      c = o ? i.additionLineIndex : i.deletionLineIndex,
      l = o ? i.additions : i.deletions,
      u = s[c] ?? ``;
    if (u.trim() !== ``) continue;
    let d = !0;
    for (let e = 1; e < l; e++)
      if (s[c + e] !== u) {
        d = !1;
        break;
      }
    if (!d) continue;
    let f = 0;
    for (; f < a.lines && t.additionLines[a.additionLineIndex + a.lines - 1 - f] === u;) f++;
    if (f === 0 || (e === 1 && f === a.lines) || (n != null && ((f = n(i, f)), f === 0))) continue;
    ((i.additionLineIndex -= f), (i.deletionLineIndex -= f));
    let p = i.additionLineIndex + i.additions,
      m = i.deletionLineIndex + i.deletions,
      h = r[e + 1];
    (h?.type === `context`
      ? ((h.lines += f), (h.additionLineIndex = p), (h.deletionLineIndex = m))
      : r.splice(e + 1, 0, {
          type: `context`,
          lines: f,
          additionLineIndex: p,
          deletionLineIndex: m,
        }),
      (a.lines -= f),
      a.lines === 0 && (r.splice(e - 1, 1), e--));
  }
}
function xe(e, t) {
  let { deletions: n, additions: r, deletionLineIndex: i, additionLineIndex: a } = t,
    o = Math.min(n, r),
    s = Math.abs(r - n);
  if (o === 0 || s === 0 || o * (s + 1) > _e) return null;
  let c = [];
  for (let t = 0; t < n; t++) c.push(Ce(e.deletionLines[i + t] ?? ``));
  let l = [];
  for (let t = 0; t < r; t++) l.push(Ce(e.additionLines[a + t] ?? ``));
  let u = r > n,
    d = 0,
    f = -1;
  for (let e = 0; e <= s; e++) {
    let t = 0;
    for (let n = 0; n < o; n++) t += we(c[n + (u ? 0 : e)], l[n + (u ? e : 0)]);
    e === 0 ? (f = t + o * ve) : t > f && ((f = t), (d = e));
  }
  if (d === 0) return null;
  let p = [],
    m = (e, t, n, r) => {
      (e > 0 || t > 0) &&
        p.push({
          type: `change`,
          deletions: e,
          additions: t,
          deletionLineIndex: n,
          additionLineIndex: r,
        });
    };
  return (
    u
      ? (m(0, d, i, a), m(o, o, i, a + d), m(0, r - o - d, i + o, a + d + o))
      : (m(d, 0, i, a), m(o, o, i + d, a), m(n - o - d, 0, i + d + o, a + o)),
    p
  );
}
var Se = /\s+/g;
function Ce(e) {
  return e.replace(Se, ``);
}
function we(e, t) {
  if (e === t) return 1;
  let n = Math.max(e.length, t.length),
    r = Math.min(e.length, t.length);
  if (r === 0) return 0;
  let i = 0;
  for (; i < r && e[i] === t[i];) i++;
  let a = 0;
  for (; a < r - i && e[e.length - 1 - a] === t[t.length - 1 - a];) a++;
  return (i + a) / n;
}
var Te = /^diff --git ("a\/(?:[^"\\]|\\.)*"|a\/.+?) ("b\/(?:[^"\\]|\\.)*"|b\/.+?)$/;
function Ee(e, { cacheKeyPrefix: t, disableLineMatching: n, throwOnError: r = !1 } = {}, i) {
  let o = He(e),
    s = o ? Ne(e) : Pe(e),
    c = n === !0 ? `patch-file-raw` : `patch-file`,
    l,
    u = [];
  for (let e of s) {
    if ((o && !a.test(e)) || (!o && !Fe(e))) {
      if (l == null) l = O(e);
      else if (r) throw Error(`parsePatchContent: unknown file blob`);
      else console.error(`parsePatchContent: unknown file blob:`, e);
      continue;
    }
    let s = Oe(e, {
      cacheKey:
        t == null
          ? void 0
          : i == null
            ? E(c, t, String(u.length))
            : E(c, t, String(i), String(u.length)),
      isGitDiff: o,
      disableLineMatching: n,
      throwOnError: r,
    });
    s != null && u.push(s);
  }
  return { patchMetadata: l, files: u };
}
function De(e, t) {
  try {
    return Oe(e, t);
  } finally {
    fe();
  }
}
function Oe(
  e,
  {
    cacheKey: t,
    disableLineMatching: n = !1,
    isGitDiff: r = a.test(e),
    oldFile: i,
    newFile: o,
    throwOnError: l = !1,
  } = {},
) {
  let u = 0,
    d = Ue(e, `@@ `),
    f,
    p = i == null || o == null,
    m = 0,
    h = 0;
  for (let e of d) {
    let n = Me(e),
      a = n[0];
    if (a == null) {
      if (l) throw Error(`parsePatchContent: invalid hunk`);
      console.error(`parsePatchContent: invalid hunk`, e);
      continue;
    }
    let d = Be(a),
      g = 0,
      _ = 0;
    if (d == null || f == null) {
      if (f != null) {
        if (l) throw Error(`parsePatchContent: Invalid hunk`);
        console.error(`parsePatchContent: Invalid hunk`, e);
        continue;
      }
      ((f = {
        name: ``,
        type: `change`,
        hunks: [],
        splitLineCount: 0,
        unifiedLineCount: 0,
        isPartial: p,
        additionLines: !p && i != null && o != null ? je(o.contents) : [],
        deletionLines: !p && i != null && o != null ? je(i.contents) : [],
        additionCharacterCount: !p && i != null && o != null ? o.contents.length : 0,
        deletionCharacterCount: !p && i != null && o != null ? i.contents.length : 0,
        cacheKey: Ge(t),
      }),
        f.additionLines.length === 1 && o?.contents === `` && (f.additionLines.length = 0),
        f.deletionLines.length === 1 && i?.contents === `` && (f.deletionLines.length = 0));
      for (let e of n) {
        if (e.startsWith(`diff --git`)) {
          let t = e.trim().match(Te);
          if (t == null) {
            if (l) throw Error(`parsePatchContent: invalid git diff header`);
            console.error(`parsePatchContent: invalid git diff header`, e);
            continue;
          }
          let n = k(t[1], !0),
            r = k(t[2], !0);
          ((f.name = O(r)), n !== r && (f.prevName = O(n)));
          continue;
        }
        let t = e.startsWith(`---`) || e.startsWith(`+++`) ? e.match(s) : null;
        if (t != null) {
          let [, e, n] = t,
            i = k(n, r);
          if (e === `---` && i !== `/dev/null`) {
            let e = O(i);
            ((f.prevName = e), (f.name = e));
          } else e === `+++` && i !== `/dev/null` && (f.name = O(i));
        } else if (r) {
          if (
            (e.startsWith(`new mode `) && (f.mode = O(e.slice(8).trim())),
            e.startsWith(`old mode `) && (f.prevMode = O(e.slice(8).trim())),
            e.startsWith(`new file mode`) && ((f.type = `new`), (f.mode = O(e.slice(13).trim()))),
            e.startsWith(`deleted file mode`) &&
              ((f.type = `deleted`), (f.mode = O(e.slice(17).trim()))),
            e.startsWith(`similarity index`) &&
              (e.startsWith(`similarity index 100%`)
                ? (f.type = `rename-pure`)
                : (f.type = `rename-changed`)),
            e.startsWith(`index `))
          ) {
            let [, t, n, r] = e.trim().match(c) ?? [];
            (t != null && (f.prevObjectId = O(t)),
              n != null && (f.newObjectId = O(n)),
              r != null && (f.mode = O(r)));
          }
          ((e.startsWith(`rename from `) || e.startsWith(`copy from `)) &&
            (f.prevName = O(k(e.slice(e.startsWith(`rename`) ? 12 : 10)))),
            (e.startsWith(`rename to `) || e.startsWith(`copy to `)) &&
              (f.name = O(k(e.slice(e.startsWith(`rename`) ? 10 : 8)))));
        }
      }
      continue;
    }
    let v, y;
    for (
      ;
      n.length > 0 &&
      (n[n.length - 1] ===
        `
` ||
        n[n.length - 1] === `\r` ||
        n[n.length - 1] ===
          `\r
` ||
        n[n.length - 1] === ``);
    )
      n.pop();
    let { additionStart: ee, deletionStart: b } = d;
    ((m = p ? m : b - 1), (h = p ? h : ee - 1));
    let x = {
        collapsedBefore: 0,
        splitLineCount: 0,
        splitLineStart: 0,
        unifiedLineCount: 0,
        unifiedLineStart: 0,
        additionCount: d.additionCount,
        additionStart: ee,
        additionLines: g,
        deletionCount: d.deletionCount,
        deletionStart: b,
        deletionLines: _,
        deletionLineIndex: m,
        additionLineIndex: h,
        hunkContent: [],
        hunkContext: Ge(d.hunkContext),
        hunkSpecs: O(a),
        noEOFCRAdditions: !1,
        noEOFCRDeletions: !1,
      },
      S = 0,
      C = 0;
    for (let e = 1; e < n.length; e++) {
      let t = n[e];
      if (S >= x.additionCount && C >= x.deletionCount && !t.startsWith(`\\`)) {
        if (!Re(t) || ze(t)) break;
        if (l) throw Error(`parsePatchContent: hunk has more lines than expected`);
      }
      let r = t[0];
      if (r !== `+` && r !== `-` && r !== ` ` && r !== `\\`) {
        if (l) throw Error(`parsePatchContent: invalid hunk line`);
        (console.error(`parseLineType: Invalid firstChar: "${r}", full line: "${t}"`),
          console.error(`processFile: invalid rawLine:`, t));
        continue;
      }
      let i = Ke(r);
      if (i === `addition`) {
        if (l && S >= x.additionCount)
          throw Error(`parsePatchContent: hunk has too many addition lines`);
        let e = M(t);
        ((v == null || v.type !== `change`) && ((v = N(`change`, m, h)), x.hunkContent.push(v)),
          h++,
          S++,
          p && (f.additionLines.push(e), (f.additionCharacterCount += e.length)),
          v.additions++,
          g++,
          (y = `addition`));
      } else if (i === `deletion`) {
        if (l && C >= x.deletionCount)
          throw Error(`parsePatchContent: hunk has too many deletion lines`);
        let e = M(t);
        ((v == null || v.type !== `change`) && ((v = N(`change`, m, h)), x.hunkContent.push(v)),
          m++,
          C++,
          p && (f.deletionLines.push(e), (f.deletionCharacterCount += e.length)),
          v.deletions++,
          _++,
          (y = `deletion`));
      } else if (i === `context`) {
        if (l && (C >= x.deletionCount || S >= x.additionCount))
          throw Error(`parsePatchContent: hunk has too many context lines`);
        let e = M(t);
        ((v == null || v.type !== `context`) && ((v = N(`context`, m, h)), x.hunkContent.push(v)),
          h++,
          m++,
          S++,
          C++,
          p &&
            (f.deletionLines.push(e),
            f.additionLines.push(e),
            (f.deletionCharacterCount += e.length),
            (f.additionCharacterCount += e.length)),
          v.lines++,
          (y = `context`));
      } else if (i === `metadata` && v != null) {
        if (
          (v.type === `context`
            ? ((x.noEOFCRAdditions = !0), (x.noEOFCRDeletions = !0))
            : y === `deletion`
              ? (x.noEOFCRDeletions = !0)
              : y === `addition` && (x.noEOFCRAdditions = !0),
          p && (y === `addition` || y === `context`))
        ) {
          let e = f.additionLines.length - 1;
          if (e >= 0) {
            let t = f.additionLines[e],
              n = oe(t);
            ((f.additionLines[e] = n), (f.additionCharacterCount += n.length - t.length));
          }
        }
        if (p && (y === `deletion` || y === `context`)) {
          let e = f.deletionLines.length - 1;
          if (e >= 0) {
            let t = f.deletionLines[e],
              n = oe(t);
            ((f.deletionLines[e] = n), (f.deletionCharacterCount += n.length - t.length));
          }
        }
      }
    }
    if (S !== x.additionCount || C !== x.deletionCount) {
      if (l) throw Error(`parsePatchContent: hunk line count mismatch`);
      console.error(
        `parsePatchContent: hunk line count mismatch: "${a.trimEnd()}", declared old/new ${x.deletionCount}/${x.additionCount}, parsed old/new ${C}/${S}`,
      );
      let e = w(x.additionStart, x.additionCount) + (S === 0 ? 0 : 1),
        t = w(x.deletionStart, x.deletionCount) + (C === 0 ? 0 : 1);
      if (!p) {
        let n = e - x.additionStart,
          r = t - x.deletionStart;
        ((x.additionLineIndex += n), (x.deletionLineIndex += r));
        for (let e of x.hunkContent) ((e.additionLineIndex += n), (e.deletionLineIndex += r));
      }
      ((x.additionStart = e), (x.deletionStart = t), (x.additionCount = S), (x.deletionCount = C));
    }
    ((x.additionLines = g),
      (x.deletionLines = _),
      (x.collapsedBefore = Math.max(w(x.additionStart, x.additionCount) - u, 0)),
      f.hunks.push(x),
      (u = T(x.additionStart, x.additionCount)));
    for (let e of x.hunkContent)
      e.type === `context`
        ? ((x.splitLineCount += e.lines), (x.unifiedLineCount += e.lines))
        : ((x.splitLineCount += Math.max(e.additions, e.deletions)),
          (x.unifiedLineCount += e.deletions + e.additions));
    ((x.splitLineStart = f.splitLineCount + x.collapsedBefore),
      (x.unifiedLineStart = f.unifiedLineCount + x.collapsedBefore),
      (f.splitLineCount += x.collapsedBefore + x.splitLineCount),
      (f.unifiedLineCount += x.collapsedBefore + x.unifiedLineCount));
  }
  if (f != null) {
    if (l && p && !r && f.hunks.length === 0)
      throw Error(`parsePatchContent: unified file has no hunks`);
    if (f.hunks.length > 0 && !p && f.additionLines.length > 0 && f.deletionLines.length > 0) {
      let e = f.hunks[f.hunks.length - 1],
        t = T(e.additionStart, e.additionCount),
        n = f.additionLines.length,
        r = Math.max(n - t, 0);
      ((f.splitLineCount += r), (f.unifiedLineCount += r));
    }
    return (
      r ||
        (f.prevName != null && f.name !== f.prevName
          ? f.hunks.length > 0
            ? (f.type = `rename-changed`)
            : (f.type = `rename-pure`)
          : (i == null || i.contents === ``) && o != null && o.contents !== ``
            ? (f.type = `new`)
            : i != null &&
              i.contents !== `` &&
              (o == null || o.contents === ``) &&
              (f.type = `deleted`)),
      f.type !== `rename-pure` && f.type !== `rename-changed` && (f.prevName = void 0),
      n || ye(f),
      f
    );
  }
}
function ke(e, t = {}) {
  let { cacheKeyPrefix: n, throwOnError: r = !1 } = t,
    a = [],
    o = Ae(e) ? e.split(i) : [e];
  for (let e of o)
    try {
      a.push(Ee(e, t, n == null ? void 0 : a.length));
    } catch (e) {
      if (r) throw e;
      console.error(e);
    } finally {
      fe();
    }
  return a;
}
function k(e, t = !1) {
  let n = e.trim(),
    r = n.startsWith(`"`) ? (he(n)?.fileName ?? n) : n;
  return t && (r.startsWith(`a/`) || r.startsWith(`b/`)) ? r.slice(2) : r;
}
function Ae(e) {
  return (
    e.startsWith(`From `) ||
    e.includes(`
From `)
  );
}
function je(e) {
  let t = Me(e);
  for (let e = 0; e < t.length; e++) t[e] = O(t[e]);
  return t;
}
function Me(e) {
  if (e.length === 0) return [``];
  let t = [],
    n = 0;
  for (;;) {
    let r = e.indexOf(
      `
`,
      n,
    );
    if (r === -1) break;
    (t.push(e.slice(n, r + 1)), (n = r + 1));
  }
  return (n < e.length && t.push(e.slice(n)), t);
}
function Ne(e) {
  return Ue(e, `diff --git`);
}
function Pe(e) {
  if (e.length === 0) return [``];
  let t = [],
    n = 0,
    r = 0,
    i = 0,
    a = 0,
    o = !1;
  for (; r < e.length;) {
    let s = A(e, r);
    if (i <= 0 && a <= 0) {
      if (Ie(e, r)) {
        (r > n && t.push(e.slice(n, r)), (n = r), (o = !0), (r = A(e, s)));
        continue;
      }
      if (o && e.startsWith(`@@ -`, r)) {
        let t = Be(e.slice(r, s));
        t != null && ((i = t.deletionCount), (a = t.additionCount));
      }
      r = s;
      continue;
    }
    let c = e[r];
    (c === `\\` ||
      (c === ` `
        ? ((i = Math.max(i - 1, 0)), (a = Math.max(a - 1, 0)))
        : c === `-`
          ? (i = Math.max(i - 1, 0))
          : c === `+` && (a = Math.max(a - 1, 0))),
      (r = s));
  }
  return (t.push(e.slice(n)), t);
}
function Fe(e) {
  return Ie(e, 0);
}
function Ie(e, t) {
  let n = A(e, t);
  return Le(e, t, `---`) && Le(e, n, `+++`);
}
function Le(e, t, n) {
  if (!e.startsWith(n, t)) return !1;
  let r = e[t + n.length];
  if (r !== ` ` && r !== `	`) return !1;
  for (let r = t + n.length + 1; r < e.length; r++) {
    let t = e[r];
    if (
      t ===
        `
` ||
      t === `\r`
    )
      break;
    if (t !== ` ` && t !== `	`) return !0;
  }
  return !1;
}
function A(e, t) {
  let n = e.indexOf(
    `
`,
    t,
  );
  return n === -1 ? e.length : n + 1;
}
function Re(e) {
  let t = e[0];
  return t === `+` || t === `-` || t === ` `;
}
function ze(e) {
  if (!e.startsWith(`--`)) return !1;
  for (let t = 2; t < e.length; t++) {
    let n = e[t];
    if (
      n !== ` ` &&
      n !== `	` &&
      n !==
        `
` &&
      n !== `\r`
    )
      return !1;
  }
  return !0;
}
function Be(e) {
  if (!e.startsWith(`@@ -`)) return;
  let t = 4,
    n = j(e, t);
  if (n == null) return;
  let r = n.value;
  t = n.endIndex;
  let i = 1;
  if (e[t] === `,`) {
    let n = j(e, t + 1);
    if (n == null) return;
    ((i = n.value), (t = n.endIndex));
  }
  if (e[t] !== ` ` || e[t + 1] !== `+`) return;
  t += 2;
  let a = j(e, t);
  if (a == null) return;
  let o = a.value;
  t = a.endIndex;
  let s = 1;
  if (e[t] === `,`) {
    let n = j(e, t + 1);
    if (n == null) return;
    ((s = n.value), (t = n.endIndex));
  }
  if (e[t] !== ` ` || e[t + 1] !== `@` || e[t + 2] !== `@`) return;
  let c,
    l = t + 3;
  return (
    e[l] === ` ` && (c = Ve(e.slice(l + 1))),
    { additionCount: s, additionStart: o, deletionCount: i, deletionStart: r, hunkContext: c }
  );
}
function j(e, t) {
  let n = t,
    r = 0;
  for (; n < e.length; n++) {
    let t = e.charCodeAt(n) - 48;
    if (t < 0 || t > 9) break;
    r = r * 10 + t;
  }
  if (n !== t) return { value: r, endIndex: n };
}
function Ve(e) {
  return e.endsWith(`\r
`)
    ? e.slice(0, -2)
    : e.endsWith(`
`)
      ? e.slice(0, -1)
      : e;
}
function He(e) {
  return (
    e.startsWith(`diff --git`) ||
    e.includes(`
diff --git`)
  );
}
function Ue(e, t) {
  if (e.length === 0) return [``];
  let n = `\n${t}`,
    r = e.startsWith(t) ? 0 : We(e, n, 0);
  if (r === -1) return [e];
  let i = [];
  r > 0 && i.push(e.slice(0, r));
  let a = r;
  for (;;) {
    let t = We(e, n, a + 1);
    if (t === -1) break;
    (i.push(e.slice(a, t)), (a = t));
  }
  return (i.push(e.slice(a)), i);
}
function We(e, t, n) {
  let r = e.indexOf(t, n);
  return r === -1 ? -1 : r + 1;
}
function Ge(e) {
  return e == null ? e : O(e);
}
function Ke(e) {
  return e === ` ` ? `context` : e === `\\` ? `metadata` : e === `+` ? `addition` : `deletion`;
}
function M(e) {
  let t = e.slice(1);
  return O(
    t === ``
      ? `
`
      : t,
  );
}
function N(e, t, n) {
  return e === `change`
    ? { type: `change`, additions: 0, deletions: 0, additionLineIndex: n, deletionLineIndex: t }
    : { type: `context`, lines: 0, additionLineIndex: n, deletionLineIndex: t };
}
var qe = new TextEncoder(),
  P = new TextDecoder(`utf-8`, { ignoreBOM: !0 }),
  Je = [`ignoreWhitespace`, `stripTrailingCr`, `context`, `headerOptions`],
  Ye,
  F,
  I,
  Xe,
  L,
  R,
  Ze = 32 << 20,
  Qe;
function $e(e) {
  ((Ye = e), (F = void 0));
}
function et() {
  let e = F ?? Ye(),
    { exports: t } = new WebAssembly.Instance(e, {});
  ((F = e), (I = t.memory), (Xe = t.diff), V());
  try {
    (crypto.getRandomValues(L.subarray(1016, 1024)), (L[1016] |= 1));
  } catch {}
}
function tt(e, t, n) {
  return (it(n, `diffChars`), z(1, e, t));
}
function nt(e, t, n) {
  return (it(n, `diffWordsWithSpace`), z(2, e, t));
}
function rt(e, t, n, r, i, a, o) {
  if (o?.newlineIsToken ?? !1)
    throw Error(
      `newlineIsToken may not be used with patch-generation functions, only with diffing functions`,
    );
  it(o, `createTwoFilesPatch`, Je);
  let s = o?.headerOptions,
    c = o?.context,
    l = c === void 0 ? 4 : c === null || c === !1 ? 0 : c;
  if (!(Number.isInteger(l) && l >= 0) && l !== 1 / 0)
    throw Error(`options.context must be a non-negative integer`);
  return z(
    3,
    n,
    r,
    o,
    Math.min(l, 268435455),
    (s
      ? ((s.includeIndex ?? !1) ? 1 : 0) |
        ((s.includeUnderline ?? !1) ? 2 : 0) |
        ((s.includeFileHeaders ?? !1) ? 4 : 0)
      : 7) |
      (e === void 0 ? 0 : 8) |
      (t === void 0 ? 0 : 16),
    [
      e === void 0 ? `` : String(e),
      t === void 0 ? `` : String(t),
      i ? String(i) : ``,
      a ? String(a) : ``,
    ],
  );
}
function it(e, t, n) {
  if (typeof e == `function`) throw Error(`callbacks are not supported by @pierre/patches`);
  if (e != null) {
    for (let [r, i] of Object.entries(e))
      if (i != null && i !== !1 && !(n?.includes(r) ?? !1))
        throw Error(`options.${r} is not supported by @pierre/patches ${t}`);
  }
}
function z(e, t, n, r, i = 0, a = 0, o) {
  if (typeof t != `string` || typeof n != `string`)
    throw TypeError(`expected the texts to diff to be strings`);
  if (
    ((r?.stripTrailingCr ?? !1) &&
      ((t = t.replaceAll(
        `\r
`,
        `
`,
      )),
      (n = n.replaceAll(
        `\r
`,
        `
`,
      ))),
    t.length >= 268435456 || n.length >= 268435456)
  )
    throw Error(`out of memory`);
  F === void 0 && et();
  let s = 65600 + (t.length + n.length) * 3;
  if (o !== void 0) for (let e of o) s += e.length * 3;
  if (s > L.length) {
    try {
      I.grow(Math.ceil((s - L.length) / 65536));
    } catch {
      throw Error(`out of memory`);
    }
    V();
  }
  Qe = !1;
  let c = B(t, 65536),
    l = B(n, 65536 + c);
  if (o !== void 0) {
    let e = 65536 + c + l;
    for (let t = 0; t < 4; t++) {
      let n = B(o[t], e);
      (R.setUint32(28 + t * 4, n, !0), (e += n));
    }
  }
  (R.setUint32(
    0,
    e |
      (a << 16) |
      (c === t.length ? 1 << 24 : 0) |
      (l === n.length ? 2 << 24 : 0) |
      ((r?.ignoreWhitespace ?? !1) ? 4 << 24 : 0),
    !0,
  ),
    R.setUint32(4, c, !0),
    R.setUint32(8, l, !0),
    R.setUint32(24, i, !0),
    Xe(),
    L.length === 0 && V());
  let u = R.getUint32(16, !0);
  if (L[1] === 0) {
    let e = P.decode(L.subarray(u, u + R.getUint32(12, !0)));
    throw (ot(), Error(e));
  }
  let d;
  if (e === 3) {
    let e = L.subarray(u, u + R.getUint32(20, !0));
    d = ``;
    let t = 0;
    if (Qe)
      for (let n = e.indexOf(237); n !== -1; n = e.indexOf(237, n + 1))
        e[n + 1] < 160 ||
          ((d +=
            P.decode(e.subarray(t, n)) +
            String.fromCharCode(53248 | ((e[n + 1] & 63) << 6) | (e[n + 2] & 63))),
          (t = n + 3));
    d += P.decode(e.subarray(t));
  } else {
    let e = R.getUint32(12, !0);
    d = Array(e);
    for (let r = 0; r < e; r++, u += 16) {
      let e = L[u] === 1;
      d[r] = {
        count: R.getUint32(u + 4, !0),
        added: L[u] === 2,
        removed: e,
        value: (e ? t : n).slice(R.getUint32(u + 8, !0), R.getUint32(u + 12, !0)),
      };
    }
  }
  return (ot(), d);
}
function B(e, t) {
  if (e.length < 256) return at(e, t);
  let n = qe.encodeInto(e, L.subarray(t)).written;
  return n === e.length || (e.isWellFormed?.() ?? !1) ? n : at(e, t);
}
function at(e, t) {
  let n = t;
  for (let t = 0; t < e.length; t++) {
    let r = e.codePointAt(t);
    r < 128
      ? (L[n++] = r)
      : (r < 2048
          ? (L[n++] = 192 | (r >> 6))
          : (r < 65536
              ? ((L[n++] = 224 | (r >> 12)), (r & 63488) == 55296 && (Qe = !0))
              : ((L[n++] = 240 | (r >> 18)), (L[n++] = 128 | ((r >> 12) & 63)), t++),
            (L[n++] = 128 | ((r >> 6) & 63))),
        (L[n++] = 128 | (r & 63)));
  }
  return n - t;
}
function V() {
  ((L = new Uint8Array(I.buffer)), (R = new DataView(I.buffer)));
}
function ot() {
  if (L.length > Ze)
    try {
      et();
    } catch {}
}
var st = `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`;
$e(() => {
  let e = atob(st),
    t = new Uint8Array(e.length);
  for (let n = 0; n < e.length; n++) t[n] = e.charCodeAt(n);
  return new WebAssembly.Module(t);
});
var H = class {
    diff(e, t, n = {}) {
      let r;
      typeof n == `function` ? ((r = n), (n = {})) : `callback` in n && (r = n.callback);
      let i = this.castInput(e, n),
        a = this.castInput(t, n),
        o = this.removeEmpty(this.tokenize(i, n)),
        s = this.removeEmpty(this.tokenize(a, n));
      return this.diffWithOptionsObj(o, s, n, r);
    }
    diffWithOptionsObj(e, t, n, r) {
      let i = (e) => {
          if (((e = this.postProcess(e, n)), r))
            setTimeout(function () {
              r(e);
            }, 0);
          else return e;
        },
        a = t.length,
        o = e.length,
        s = 1,
        c = a + o;
      n.maxEditLength != null && (c = Math.min(c, n.maxEditLength));
      let l = n.timeout ?? 1 / 0,
        u = Date.now() + l,
        d = [{ oldPos: -1, lastComponent: void 0 }],
        f = this.extractCommon(d[0], t, e, 0, n);
      if (d[0].oldPos + 1 >= o && f + 1 >= a) return i(this.buildValues(d[0].lastComponent, t, e));
      let p = -1 / 0,
        m = 1 / 0,
        h = () => {
          for (let r = Math.max(p, -s); r <= Math.min(m, s); r += 2) {
            let s,
              c = d[r - 1],
              l = d[r + 1];
            c && (d[r - 1] = void 0);
            let u = !1;
            if (l) {
              let e = l.oldPos - r;
              u = l && 0 <= e && e < a;
            }
            let h = c && c.oldPos + 1 < o;
            if (!u && !h) d[r] = void 0;
            else {
              if (
                ((s =
                  !h || (u && c.oldPos < l.oldPos)
                    ? this.addToPath(l, !0, !1, 0, n)
                    : this.addToPath(c, !1, !0, 1, n)),
                (f = this.extractCommon(s, t, e, r, n)),
                s.oldPos + 1 >= o && f + 1 >= a)
              )
                return i(this.buildValues(s.lastComponent, t, e)) || !0;
              ((d[r] = s),
                s.oldPos + 1 >= o && (m = Math.min(m, r - 1)),
                f + 1 >= a && (p = Math.max(p, r + 1)));
            }
          }
          s++;
        };
      if (r)
        (function e() {
          setTimeout(function () {
            if (s > c || Date.now() > u) return r(void 0);
            h() || e();
          }, 0);
        })();
      else
        for (; s <= c && Date.now() <= u;) {
          let e = h();
          if (e) return e;
        }
    }
    addToPath(e, t, n, r, i) {
      let a = e.lastComponent;
      return a && !i.oneChangePerToken && a.added === t && a.removed === n
        ? {
            oldPos: e.oldPos + r,
            lastComponent: {
              count: a.count + 1,
              added: t,
              removed: n,
              previousComponent: a.previousComponent,
            },
          }
        : {
            oldPos: e.oldPos + r,
            lastComponent: { count: 1, added: t, removed: n, previousComponent: a },
          };
    }
    extractCommon(e, t, n, r, i) {
      let a = t.length,
        o = n.length,
        s = e.oldPos,
        c = s - r,
        l = 0;
      for (; c + 1 < a && s + 1 < o && this.equals(n[s + 1], t[c + 1], i);)
        (c++,
          s++,
          l++,
          i.oneChangePerToken &&
            (e.lastComponent = {
              count: 1,
              previousComponent: e.lastComponent,
              added: !1,
              removed: !1,
            }));
      return (
        l &&
          !i.oneChangePerToken &&
          (e.lastComponent = {
            count: l,
            previousComponent: e.lastComponent,
            added: !1,
            removed: !1,
          }),
        (e.oldPos = s),
        c
      );
    }
    equals(e, t, n) {
      return n.comparator
        ? n.comparator(e, t)
        : e === t || (!!n.ignoreCase && e.toLowerCase() === t.toLowerCase());
    }
    removeEmpty(e) {
      let t = [];
      for (let n = 0; n < e.length; n++) e[n] && t.push(e[n]);
      return t;
    }
    castInput(e, t) {
      return e;
    }
    tokenize(e, t) {
      return Array.from(e);
    }
    join(e) {
      return e.join(``);
    }
    postProcess(e, t) {
      return e;
    }
    get useLongestToken() {
      return !1;
    }
    buildValues(e, t, n) {
      let r = [],
        i;
      for (; e;) (r.push(e), (i = e.previousComponent), delete e.previousComponent, (e = i));
      r.reverse();
      let a = r.length,
        o = 0,
        s = 0,
        c = 0;
      for (; o < a; o++) {
        let e = r[o];
        if (e.removed) ((e.value = this.join(n.slice(c, c + e.count))), (c += e.count));
        else {
          if (!e.added && this.useLongestToken) {
            let r = t.slice(s, s + e.count);
            ((r = r.map(function (e, t) {
              let r = n[c + t];
              return r.length > e.length ? r : e;
            })),
              (e.value = this.join(r)));
          } else e.value = this.join(t.slice(s, s + e.count));
          ((s += e.count), e.added || (c += e.count));
        }
      }
      return r;
    }
  },
  ct = new (class extends H {})();
function lt(e, t, n) {
  return ct.diff(e, t, n);
}
function ut(e, t) {
  let n = 0;
  for (; n < e.length && n < t.length; n++) if (e[n] != t[n]) return e.slice(0, n);
  return e.slice(0, n);
}
function dt(e, t) {
  let n;
  if (!e || !t || e[e.length - 1] != t[t.length - 1]) return ``;
  for (n = 0; n < e.length && n < t.length; n++)
    if (e[e.length - (n + 1)] != t[t.length - (n + 1)]) return e.slice(-n);
  return e.slice(-n);
}
function U(e, t, n) {
  if (e.slice(0, t.length) != t)
    throw Error(
      `string ${JSON.stringify(e)} doesn't start with prefix ${JSON.stringify(t)}; this is a bug`,
    );
  return n + e.slice(t.length);
}
function W(e, t, n) {
  if (!t) return e + n;
  if (e.slice(-t.length) != t)
    throw Error(
      `string ${JSON.stringify(e)} doesn't end with suffix ${JSON.stringify(t)}; this is a bug`,
    );
  return e.slice(0, -t.length) + n;
}
function G(e, t) {
  return U(e, t, ``);
}
function K(e, t) {
  return W(e, t, ``);
}
function ft(e, t) {
  return t.slice(0, pt(e, t));
}
function pt(e, t) {
  let n = 0;
  e.length > t.length && (n = e.length - t.length);
  let r = t.length;
  e.length < t.length && (r = e.length);
  let i = Array(r),
    a = 0;
  i[0] = 0;
  for (let e = 1; e < r; e++) {
    for (t[e] == t[a] ? (i[e] = i[a]) : (i[e] = a); a > 0 && t[e] != t[a];) a = i[a];
    t[e] == t[a] && a++;
  }
  a = 0;
  for (let r = n; r < e.length; r++) {
    for (; a > 0 && e[r] != t[a];) a = i[a];
    e[r] == t[a] && a++;
  }
  return a;
}
function mt(e, t) {
  let n = [];
  for (let r of Array.from(t.segment(e))) {
    let e = r.segment;
    n.length && /\s/.test(n[n.length - 1]) && /\s/.test(e) ? (n[n.length - 1] += e) : n.push(e);
  }
  return n;
}
function q(e, t) {
  if (t) return Y(e, t)[1];
  let n;
  for (n = e.length - 1; n >= 0 && e[n].match(/\s/); n--);
  return e.substring(n + 1);
}
function J(e, t) {
  if (t) return Y(e, t)[0];
  let n = e.match(/^\s*/);
  return n ? n[0] : ``;
}
function Y(e, t) {
  if (!t) return [J(e), q(e)];
  if (t.resolvedOptions().granularity != `word`)
    throw Error(`The segmenter passed must have a granularity of "word"`);
  let n = mt(e, t),
    r = n[0],
    i = n[n.length - 1];
  return [/\s/.test(r) ? r : ``, /\s/.test(i) ? i : ``];
}
var X = `a-zA-Z0-9_\\u{AD}\\u{C0}-\\u{D6}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}`,
  ht = RegExp(`[${X}]+|\\s+|[^${X}]`, `ug`);
new (class extends H {
  equals(e, t, n) {
    return (n.ignoreCase && ((e = e.toLowerCase()), (t = t.toLowerCase())), e.trim() === t.trim());
  }
  tokenize(e, t = {}) {
    let n;
    if (t.intlSegmenter) {
      let r = t.intlSegmenter;
      if (r.resolvedOptions().granularity != `word`)
        throw Error(`The segmenter passed must have a granularity of "word"`);
      n = mt(e, r);
    } else n = e.match(ht) || [];
    let r = [],
      i = null;
    return (
      n.forEach((e) => {
        (/\s/.test(e)
          ? i == null
            ? r.push(e)
            : r.push(r.pop() + e)
          : i != null && /\s/.test(i)
            ? r[r.length - 1] == i
              ? r.push(r.pop() + e)
              : r.push(i + e)
            : r.push(e),
          (i = e));
      }),
      r
    );
  }
  join(e) {
    return e.map((e, t) => (t == 0 ? e : e.replace(/^\s+/, ``))).join(``);
  }
  postProcess(e, t) {
    if (!e || t.oneChangePerToken) return e;
    let n = null,
      r = null,
      i = null;
    return (
      e.forEach((e) => {
        e.added
          ? (r = e)
          : e.removed
            ? (i = e)
            : ((r || i) && gt(n, i, r, e, t.intlSegmenter), (n = e), (r = null), (i = null));
      }),
      (r || i) && gt(n, i, r, null, t.intlSegmenter),
      e
    );
  }
})();
function gt(e, t, n, r, i) {
  if (t && n) {
    let [a, o] = Y(t.value, i),
      [s, c] = Y(n.value, i);
    if (e) {
      let r = ut(a, s);
      ((e.value = W(e.value, s, r)), (t.value = G(t.value, r)), (n.value = G(n.value, r)));
    }
    if (r) {
      let e = dt(o, c);
      ((r.value = U(r.value, c, e)), (t.value = K(t.value, e)), (n.value = K(n.value, e)));
    }
  } else if (n) {
    if (e) {
      let e = J(n.value, i);
      n.value = n.value.substring(e.length);
    }
    if (r) {
      let e = J(r.value, i);
      r.value = r.value.substring(e.length);
    }
  } else if (e && r) {
    let n = J(r.value, i),
      [a, o] = Y(t.value, i),
      s = ut(n, a);
    t.value = G(t.value, s);
    let c = dt(G(n, s), o);
    ((t.value = K(t.value, c)),
      (r.value = U(r.value, n, c)),
      (e.value = W(e.value, n, n.slice(0, n.length - c.length))));
  } else if (r) {
    let e = J(r.value, i),
      n = ft(q(t.value, i), e);
    t.value = K(t.value, n);
  } else if (e) {
    let n = ft(q(e.value, i), J(t.value, i));
    t.value = G(t.value, n);
  }
}
var _t = new (class extends H {
  tokenize(e) {
    let t = RegExp(`(\\r?\\n)|[${X}]+|[^\\S\\n\\r]+|[^${X}]`, `ug`);
    return e.match(t) || [];
  }
})();
function vt(e, t, n) {
  return _t.diff(e, t, n);
}
var yt = new (class extends H {
  constructor() {
    (super(...arguments), (this.tokenize = xt));
  }
  equals(e, t, n) {
    return (
      n.ignoreWhitespace
        ? ((n.newlineIsToken &&
            e.includes(`
`)) ||
            (e = e.trim()),
          (n.newlineIsToken &&
            t.includes(`
`)) ||
            (t = t.trim()))
        : n.ignoreNewlineAtEof &&
          !n.newlineIsToken &&
          (e.endsWith(`
`) && (e = e.slice(0, -1)),
          t.endsWith(`
`) && (t = t.slice(0, -1))),
      super.equals(e, t, n)
    );
  }
})();
function bt(e, t, n) {
  return yt.diff(e, t, n);
}
function xt(e, t) {
  t.stripTrailingCr &&
    (e = e.replace(
      /\r\n/g,
      `
`,
    ));
  let n = [],
    r = e.split(/(\n|\r\n)/);
  r[r.length - 1] || r.pop();
  for (let e = 0; e < r.length; e++) {
    let i = r[e];
    e % 2 && !t.newlineIsToken ? (n[n.length - 1] += i) : n.push(i);
  }
  return n;
}
function St(e) {
  return e == `.` || e == `!` || e == `?`;
}
(new (class extends H {
  tokenize(e) {
    let t = [],
      n = 0;
    for (let r = 0; r < e.length; r++) {
      if (r == e.length - 1) {
        t.push(e.slice(n));
        break;
      }
      if (St(e[r]) && e[r + 1].match(/\s/)) {
        for (t.push(e.slice(n, r + 1)), r = n = r + 1; e[r + 1]?.match(/\s/);) r++;
        (t.push(e.slice(n, r + 1)), (n = r + 1));
      }
    }
    return t;
  }
})(),
  new (class extends H {
    tokenize(e) {
      return e.split(/([{}:;,]|\s+)/);
    }
  })(),
  new (class extends H {
    constructor() {
      (super(...arguments), (this.tokenize = xt));
    }
    get useLongestToken() {
      return !0;
    }
    castInput(e, t) {
      let { undefinedReplacement: n, stringifyReplacer: r = (e, t) => (t === void 0 ? n : t) } = t;
      return typeof e == `string` ? e : JSON.stringify(Ct(e, null, null, r), null, `  `);
    }
    equals(e, t, n) {
      return super.equals(e.replace(/,([\r\n])/g, `$1`), t.replace(/,([\r\n])/g, `$1`), n);
    }
  })());
function Ct(e, t, n, r, i) {
  ((t ||= []), (n ||= []), r && (e = r(i === void 0 ? `` : i, e)));
  let a = 0;
  for (; a < t.length; a += 1) if (t[a] === e) return n[a];
  let o;
  if (Object.prototype.toString.call(e) === `[object Array]`) {
    for (t.push(e), o = Array(e.length), n.push(o), a = 0; a < e.length; a += 1)
      o[a] = Ct(e[a], t, n, r, String(a));
    return (t.pop(), n.pop(), o);
  }
  if ((e && e.toJSON && (e = e.toJSON()), typeof e == `object` && e)) {
    (t.push(e), (o = {}), n.push(o));
    let i = [],
      s;
    for (s in e) Object.prototype.hasOwnProperty.call(e, s) && i.push(s);
    for (i.sort(), a = 0; a < i.length; a += 1) ((s = i[a]), (o[s] = Ct(e[s], t, n, r, s)));
    (t.pop(), n.pop());
  } else o = e;
  return o;
}
new (class extends H {
  tokenize(e) {
    return e.slice();
  }
  join(e) {
    return e;
  }
  removeEmpty(e) {
    return e;
  }
})();
function wt(e) {
  for (let t = 0; t < e.length; t++)
    if (e[t] < ` ` || e[t] > `~` || e[t] === `"` || e[t] === `\\`) return !0;
  return !1;
}
function Z(e) {
  if (!wt(e)) return e;
  let t = `"`,
    n = new TextEncoder().encode(e),
    r = 0;
  for (; r < n.length;) {
    let e = n[r];
    ((t +=
      e === 7
        ? `\\a`
        : e === 8
          ? `\\b`
          : e === 9
            ? `\\t`
            : e === 10
              ? `\\n`
              : e === 11
                ? `\\v`
                : e === 12
                  ? `\\f`
                  : e === 13
                    ? `\\r`
                    : e === 34
                      ? `\\"`
                      : e === 92
                        ? `\\\\`
                        : e >= 32 && e <= 126
                          ? String.fromCharCode(e)
                          : `\\` + e.toString(8).padStart(3, `0`)),
      r++);
  }
  return ((t += `"`), t);
}
var Tt = { includeIndex: !0, includeUnderline: !0, includeFileHeaders: !0 };
function Et(e, t, n, r, i, a, o) {
  let s;
  ((s = o ? (typeof o == `function` ? { callback: o } : o) : {}),
    s.context === void 0 && (s.context = 4));
  let c = s.context;
  if (s.newlineIsToken)
    throw Error(
      `newlineIsToken may not be used with patch-generation functions, only with diffing functions`,
    );
  if (s.callback) {
    let { callback: e } = s;
    bt(
      n,
      r,
      Object.assign(Object.assign({}, s), {
        callback: (t) => {
          let n = l(t);
          e(n);
        },
      }),
    );
  } else return l(bt(n, r, s));
  function l(n) {
    if (!n) return;
    n.push({ value: ``, lines: [] });
    function r(e) {
      return e.map(function (e) {
        return ` ` + e;
      });
    }
    let o = [],
      s = 0,
      l = 0,
      u = [],
      d = 1,
      f = 1;
    for (let e = 0; e < n.length; e++) {
      let t = n[e],
        i = t.lines || kt(t.value);
      if (((t.lines = i), t.added || t.removed)) {
        if (!s) {
          let t = n[e - 1];
          ((s = d),
            (l = f),
            t && ((u = c > 0 ? r(t.lines.slice(-c)) : []), (s -= u.length), (l -= u.length)));
        }
        for (let e of i) u.push((t.added ? `+` : `-`) + e);
        t.added ? (f += i.length) : (d += i.length);
      } else {
        if (s) {
          if (i.length <= c * 2 && e < n.length - 2) for (let e of r(i)) u.push(e);
          else {
            let e = Math.min(i.length, c);
            for (let t of r(i.slice(0, e))) u.push(t);
            let t = {
              oldStart: s,
              oldLines: d - s + e,
              newStart: l,
              newLines: f - l + e,
              lines: u,
            };
            (o.push(t), (s = 0), (l = 0), (u = []));
          }
        }
        ((d += i.length), (f += i.length));
      }
    }
    for (let e of o)
      for (let t = 0; t < e.lines.length; t++)
        e.lines[t].endsWith(`
`)
          ? (e.lines[t] = e.lines[t].slice(0, -1))
          : (e.lines.splice(t + 1, 0, `\\ No newline at end of file`), t++);
    return { oldFileName: e, newFileName: t, oldHeader: i, newHeader: a, hunks: o };
  }
}
function Dt(e, t) {
  if (((t ||= Tt), Array.isArray(e))) {
    if (e.length > 1 && !t.includeFileHeaders && !e.every((e) => e.isGit))
      throw Error(
        `Cannot omit file headers on a multi-file patch. (The result would be unparseable; how would a tool trying to apply the patch know which changes are to which file?)`,
      );
    return e.map((e) => Dt(e, t)).join(`
`);
  }
  let n = [];
  if (e.isGit) {
    if (((t = Tt), !e.oldFileName)) throw Error(`oldFileName must be specified for Git patches`);
    if (!e.newFileName) throw Error(`newFileName must be specified for Git patches`);
    let r = e.oldFileName,
      i = e.newFileName;
    (e.isCreate && r === `/dev/null`
      ? (r = i.replace(/^b\//, `a/`))
      : e.isDelete && i === `/dev/null` && (i = r.replace(/^a\//, `b/`)),
      n.push(`diff --git ` + Z(r) + ` ` + Z(i)),
      e.isDelete && n.push(`deleted file mode ` + (e.oldMode ?? `100644`)),
      e.isCreate && n.push(`new file mode ` + (e.newMode ?? `100644`)),
      e.oldMode &&
        e.newMode &&
        !e.isDelete &&
        !e.isCreate &&
        (n.push(`old mode ` + e.oldMode), n.push(`new mode ` + e.newMode)),
      e.isRename &&
        (n.push(`rename from ` + Z((e.oldFileName ?? ``).replace(/^a\//, ``))),
        n.push(`rename to ` + Z((e.newFileName ?? ``).replace(/^b\//, ``)))),
      e.isCopy &&
        (n.push(`copy from ` + Z((e.oldFileName ?? ``).replace(/^a\//, ``))),
        n.push(`copy to ` + Z((e.newFileName ?? ``).replace(/^b\//, ``)))));
  } else
    (t.includeIndex &&
      e.oldFileName == e.newFileName &&
      e.oldFileName !== void 0 &&
      n.push(`Index: ` + e.oldFileName),
      t.includeUnderline &&
        n.push(`===================================================================`));
  let r = e.hunks.length > 0;
  t.includeFileHeaders &&
    e.oldFileName !== void 0 &&
    e.newFileName !== void 0 &&
    (!e.isGit || r) &&
    (n.push(`--- ` + Z(e.oldFileName) + (e.oldHeader ? `	` + e.oldHeader : ``)),
    n.push(`+++ ` + Z(e.newFileName) + (e.newHeader ? `	` + e.newHeader : ``)));
  for (let t = 0; t < e.hunks.length; t++) {
    let r = e.hunks[t],
      i = r.oldLines === 0 ? r.oldStart - 1 : r.oldStart,
      a = r.newLines === 0 ? r.newStart - 1 : r.newStart;
    n.push(`@@ -` + i + `,` + r.oldLines + ` +` + a + `,` + r.newLines + ` @@`);
    for (let e of r.lines) n.push(e);
  }
  return (
    n.join(`
`) +
    `
`
  );
}
function Ot(e, t, n, r, i, a, o) {
  if ((typeof o == `function` && (o = { callback: o }), o?.callback)) {
    let { callback: s } = o;
    Et(
      e,
      t,
      n,
      r,
      i,
      a,
      Object.assign(Object.assign({}, o), {
        callback: (e) => {
          s(e ? Dt(e, o.headerOptions) : void 0);
        },
      }),
    );
  } else {
    let s = Et(e, t, n, r, i, a, o);
    return s ? Dt(s, o?.headerOptions) : void 0;
  }
}
function kt(e) {
  let t = e.endsWith(`
`),
    n = e
      .split(`
`)
      .map(
        (e) =>
          e +
          `
`,
      );
  return (t ? n.pop() : n.push(n.pop().slice(0, -1)), n);
}
var At = {
    jsdiff: { createTwoFilesPatch: Ot, diffChars: lt, diffWordsWithSpace: vt },
    "@pierre/patches": { createTwoFilesPatch: rt, diffChars: tt, diffWordsWithSpace: nt },
  },
  Q;
function jt(e) {
  if (e === `jsdiff`) return e;
  if (Q === void 0)
    try {
      (tt(``, ``), (Q = !0));
    } catch (e) {
      (console.error(e), (Q = !1));
    }
  return Q ? e : `jsdiff`;
}
var Mt = `/dev/null`;
function Nt(e, t, { preferredDiffLib: n = `jsdiff`, disableLineMatching: r, ...i } = {}, a = !1) {
  if (e === null && t === null)
    throw Error(`parseDiffFromFile: You must pass oldFile, newFile, or both`);
  let o = e ?? Pt(),
    s = t ?? Pt(),
    c = [o.name, s.name, o.contents, s.contents, o.header, s.header, i],
    l = a ? n : jt(n),
    u;
  try {
    u = At[l].createTwoFilesPatch(...c);
  } catch (e) {
    if (a || l === `jsdiff`) throw e;
    (console.error(e), (u = At.jsdiff.createTwoFilesPatch(...c)));
  }
  let d = De(u, {
    cacheKey: (() => {
      let n = e?.cacheKey,
        i = t?.cacheKey;
      return n != null && i != null ? E(r === !0 ? `diff-raw` : `diff`, n, i) : void 0;
    })(),
    oldFile: o,
    newFile: s,
    disableLineMatching: r,
    throwOnError: a,
  });
  if (d == null)
    throw Error(
      `parseDiffFrom: FileInvalid diff -- probably need to fix something -- if the files are the same maybe?`,
    );
  e === null
    ? ((d.type = `new`), (d.prevName = void 0))
    : t === null && ((d.type = `deleted`), (d.prevName = void 0));
  let f = t?.lang ?? (t === null ? e?.lang : void 0);
  return (f != null && (d.lang = f), d);
}
function Pt() {
  return { name: Mt, contents: `` };
}
function Ft(t, r = e()) {
  return n(r).getResolvedOrResolveTheme(t);
}
function It(e, n, r = `textmate`) {
  let i = t.get(e) ?? {};
  i[r] == null
    ? ((i[r] = n), t.set(e, i))
    : console.error(
        `SharedHighlight.registerCustomTheme: theme name and type already registered`,
        e,
        r,
      );
}
var Lt = `t3-light`,
  Rt = 4.5;
function zt(e) {
  let t = e / 255;
  return t <= 0.03928 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4;
}
function Bt(e) {
  let [t, n, r] = e.map(zt);
  return 0.74 / (0.2126 * t + 0.7152 * n + 0.0722 * r + 0.05);
}
function Vt(e, t = Rt) {
  let n = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(e);
  if (!n) return e;
  let r = [0, 2, 4].map((e) => Number.parseInt(n[1].slice(e, e + 2), 16));
  if (Bt(r) >= t) return e;
  for (; Bt(r) < t;) r = r.map((e) => Math.floor(e * 0.96));
  return `#${r.map((e) => e.toString(16).padStart(2, `0`)).join(``)}${n[2] ?? ``}`;
}
var Ht = new Set([`#1ca1c7`, `#636363`, `#1a85d4`]),
  Ut = 6;
function Wt(e) {
  return Vt(e, Ht.has(e.toLowerCase()) ? Ut : Rt);
}
function Gt(e) {
  let t = Object.fromEntries(
    Object.entries(e.style.syntax ?? {}).map(([e, t]) => [
      e,
      typeof t == `string` ? Wt(t) : t.color ? { ...t, color: Wt(t.color) } : t,
    ]),
  );
  return { ...e, name: Lt, style: { ...e.style, syntax: t } };
}
It(
  Lt,
  async () => {
    let e = await Ft(`pierre-light`, `highlights`);
    if (!e.zed) throw Error(`pierre-light has no Highlights palette`);
    return Gt(e.zed);
  },
  `zed`,
);
var Kt = { light: Lt, dark: `pierre-dark` };
function qt(e) {
  return Kt[e];
}
var Jt = 2166136261,
  Yt = 16777619,
  Xt = 2654435769,
  Zt = 2246822507;
function $(e, t = Jt, n = Yt) {
  let r = t >>> 0;
  for (let t = 0; t < e.length; t += 1) ((r ^= e.charCodeAt(t)), (r = Math.imul(r, n) >>> 0));
  return r >>> 0;
}
function Qt(e, t = `diff-panel`) {
  let n = $(e, Jt, Yt).toString(36),
    r = $(e, Xt, Zt).toString(36);
  return `${t}:${e.length}:${n}:${r}`;
}
function $t(e) {
  return e.reduce(
    (e, t) => {
      for (let n of t.hunks) ((e.additions += n.additionLines), (e.deletions += n.deletionLines));
      return e;
    },
    { additions: 0, deletions: 0 },
  );
}
function en(e) {
  let t = 0,
    n = 0,
    r = e.hunks.map((r) => {
      let i = e.deletionLines
          .slice(r.deletionLineIndex, r.deletionLineIndex + r.deletionCount)
          .map((e) => `${e.replace(/\s/g, ``)}\n`)
          .join(``),
        a = e.additionLines
          .slice(r.additionLineIndex, r.additionLineIndex + r.additionCount)
          .map((e) => `${e.replace(/\s/g, ``)}\n`)
          .join(``),
        o = Nt({ name: e.name, contents: i }, { name: e.name, contents: a }, { context: 1 / 0 })
          .hunks[0],
        s = {
          ...r,
          additionLines: o?.additionLines ?? 0,
          deletionLines: o?.deletionLines ?? 0,
          hunkContent: o
            ? o.hunkContent.map((e) => ({
                ...e,
                additionLineIndex: e.additionLineIndex + r.additionLineIndex,
                deletionLineIndex: e.deletionLineIndex + r.deletionLineIndex,
              }))
            : [
                {
                  type: `context`,
                  lines: r.additionCount,
                  additionLineIndex: r.additionLineIndex,
                  deletionLineIndex: r.deletionLineIndex,
                },
              ],
          splitLineStart: r.splitLineStart + t,
          unifiedLineStart: r.unifiedLineStart + n,
          splitLineCount: o?.splitLineCount ?? r.additionCount,
          unifiedLineCount: o?.unifiedLineCount ?? r.additionCount,
        };
      return (
        (t += s.splitLineCount - r.splitLineCount),
        (n += s.unifiedLineCount - r.unifiedLineCount),
        s
      );
    });
  return {
    ...e,
    hunks: r,
    splitLineCount: e.splitLineCount + t,
    unifiedLineCount: e.unifiedLineCount + n,
    ...(e.cacheKey ? { cacheKey: `${e.cacheKey}:ignore-whitespace` } : {}),
  };
}
function tn(e) {
  if (!e.isPartial) return e;
  let t = 0,
    n = 0,
    r = e.hunks.map((e) => {
      let r = { ...e, splitLineStart: t, unifiedLineStart: n };
      return ((t += e.splitLineCount), (n += e.unifiedLineCount), r);
    });
  return {
    ...e,
    hunks: r,
    splitLineCount: t,
    unifiedLineCount: n,
    ...(e.cacheKey ? { cacheKey: `${e.cacheKey}:compact-partial` } : {}),
  };
}
function nn(e, t = `diff-panel`, n = {}) {
  if (!e?.trim()) return null;
  try {
    let r = ke(e, { cacheKeyPrefix: Qt(e, t) }).flatMap((e) => e.files),
      i = r.map((e) => {
        let t = n.ignoreWhitespace ? en(e) : e;
        return n.compactPartialHunkOffsets ? tn(t) : t;
      });
    return i.length > 0
      ? { kind: `files`, files: i, sourceFiles: r }
      : { kind: `raw`, text: e, reason: `Unsupported diff format. Showing raw patch.` };
  } catch {
    return { kind: `raw`, text: e, reason: `Failed to parse patch. Showing raw patch.` };
  }
}
function rn(e) {
  return e.name ?? e.prevName ?? ``;
}
function an(e) {
  return e.prevName ?? e.name ?? ``;
}
function on(e) {
  return `${an(e)}\u0000${rn(e)}\u0000${e.type}`;
}
function sn(e) {
  let t = e.cacheKey;
  return t ? (t.endsWith(`:hydrated`) ? t.slice(0, -9) : t) : `${e.prevName ?? `none`}:${e.name}`;
}
function cn(e, t) {
  let n = t === void 0 ? `undefined` : String(t);
  return $(n, $(`${typeof t}:${n.length}:`, e));
}
function ln(e) {
  let t = Jt,
    n = (e) => {
      t = cn(t, e);
    };
  (n(e.name),
    n(e.prevName),
    n(e.lang),
    n(e.newObjectId),
    n(e.prevObjectId),
    n(e.mode),
    n(e.prevMode),
    n(e.type),
    n(e.isPartial),
    n(e.splitLineCount),
    n(e.unifiedLineCount));
  for (let t of e.additionLines) n(t);
  for (let t of e.deletionLines) n(t);
  for (let t of e.hunks) {
    (n(t.collapsedBefore),
      n(t.additionStart),
      n(t.additionCount),
      n(t.additionLines),
      n(t.additionLineIndex),
      n(t.deletionStart),
      n(t.deletionCount),
      n(t.deletionLines),
      n(t.deletionLineIndex),
      n(t.hunkContext),
      n(t.hunkSpecs),
      n(t.splitLineStart),
      n(t.splitLineCount),
      n(t.unifiedLineStart),
      n(t.unifiedLineCount),
      n(t.noEOFCRAdditions),
      n(t.noEOFCRDeletions));
    for (let e of t.hunkContent)
      (n(e.type),
        n(e.additionLineIndex),
        n(e.deletionLineIndex),
        n(e.type === `change` ? e.additions : e.lines),
        n(e.type === `change` ? e.deletions : void 0));
  }
  return t;
}
var un = new WeakMap();
function dn(e) {
  let t = new Map();
  return e.map((e) => {
    let n = un.get(e);
    n || ((n = { fileDiff: e, fileKey: on(e), fileVersion: ln(e) }), un.set(e, n));
    let r = t.get(n.fileKey) ?? 0;
    return (t.set(n.fileKey, r + 1), r === 0 ? n : { ...n, fileKey: `${n.fileKey}\u0000${r}` });
  });
}
var fn = `
[data-diffs-header],
[data-diff],
[data-file],
[data-error-wrapper],
[data-virtualizer-buffer] {
  --diffs-header-font-family: var(--font-sans) !important;
  --diffs-font-family: var(--font-mono) !important;
  --diffs-bg: var(--code-background) !important;
  --diffs-light-bg: var(--code-background) !important;
  --diffs-dark-bg: var(--code-background) !important;
  --diffs-token-light-bg: transparent;
  --diffs-token-dark-bg: transparent;

  /* Gutter, context, and row tints all derive from the code surface the diff
     body sits on. Mixing from the canvas leaves the gutter looking unthemed
     when a palette separates the two. */
  --diffs-bg-context-override: color-mix(in srgb, var(--code-background) 97%, var(--code-foreground));
  --diffs-bg-hover-override: color-mix(in srgb, var(--code-background) 94%, var(--code-foreground));
  --diffs-bg-separator-override: color-mix(
    in srgb,
    var(--code-background) 95%,
    var(--code-foreground)
  );
  --diffs-bg-buffer-override: color-mix(in srgb, var(--code-background) 90%, var(--code-foreground));

  --diffs-bg-addition-override: light-dark(
    color-mix(in srgb, var(--code-background) calc(50% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-addition)),
    color-mix(in srgb, var(--code-background) calc(70% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-addition))
  );
  --diffs-bg-addition-number-override: light-dark(
    color-mix(in srgb, var(--code-background) calc(35% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-addition)),
    color-mix(in srgb, var(--code-background) calc(60% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-addition))
  );
  --diffs-bg-addition-hover-override: color-mix(in srgb, var(--code-background) 85%, var(--diff-addition));
  /* Pierre resolves emphasis on the host, before the diff's overrides can inherit. */
  /* Light emphasis stays above t3-light's readable syntax luminance floor. */
  --diffs-bg-addition-emphasis: light-dark(
    rgb(from var(--diffs-addition-base) r g b / 15%),
    rgb(from var(--diffs-addition-base) r g b / calc(20% + var(--appearance-contrast-boost, 0%) / 4))
  );

  --diffs-bg-deletion-override: light-dark(
    color-mix(in srgb, var(--code-background) calc(50% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-deletion)),
    color-mix(in srgb, var(--code-background) calc(70% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-deletion))
  );
  --diffs-bg-deletion-number-override: light-dark(
    color-mix(in srgb, var(--code-background) calc(35% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-deletion)),
    color-mix(in srgb, var(--code-background) calc(60% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-deletion))
  );
  --diffs-bg-deletion-hover-override: color-mix(
    in srgb,
    var(--code-background) 85%,
    var(--diff-deletion)
  );
  --diffs-bg-deletion-emphasis: light-dark(
    rgb(from var(--diffs-deletion-base) r g b / 15%),
    rgb(from var(--diffs-deletion-base) r g b / calc(20% + var(--appearance-contrast-boost, 0%) / 4))
  );

  background-color: var(--diffs-bg) !important;
  color: var(--code-foreground) !important;
}

/* The library's change-icon colors are tuned for dark canvases; light mode takes the app's darker tokens. */
[data-change-icon="new"] {
  color: var(
    --diff-added-icon,
    light-dark(var(--diff-addition-foreground), var(--diffs-addition-base))
  ) !important;
}
[data-change-icon="deleted"] {
  color: light-dark(var(--diff-deletion-foreground), var(--diffs-deletion-base)) !important;
}
/* The page sets --diff-modified-icon to a muted T3 blue, so the common case stays quiet. */
[data-change-icon="change"],
[data-change-icon="rename-pure"],
[data-change-icon="rename-changed"] {
  color: var(
    --diff-modified-icon,
    light-dark(var(--info-foreground), var(--diffs-modified-base))
  ) !important;
}
`;
export {
  p as A,
  o as B,
  f as C,
  x as D,
  re as E,
  r as F,
  h as H,
  ae as I,
  u as L,
  S as M,
  ee as N,
  ie as O,
  _ as P,
  d as R,
  g as S,
  te as T,
  m as V,
  oe as _,
  $ as a,
  y as b,
  qt as c,
  Nt as d,
  At as f,
  E as g,
  be as h,
  sn as i,
  b as j,
  ne as k,
  rn as l,
  ke as m,
  Kt as n,
  $t as o,
  jt as p,
  dn as r,
  nn as s,
  fn as t,
  an as u,
  T as v,
  C as w,
  v as x,
  w as y,
  l as z,
};
