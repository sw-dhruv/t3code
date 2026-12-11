import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { t as i } from "./chevrons-down-up-r6DA8gy2.js";
import { t as a } from "./chevrons-up-down-YLoK6YmY.js";
import {
  $r as o,
  Ju as s,
  Ui as c,
  Xr as l,
  Yr as ee,
  oC as u,
  t as te,
} from "./utils-1Y4QGQo8.js";
import { p as ne } from "./useTheme-DPAij3VL.js";
import { t as re } from "./useStableCallback-B86gD7bj.js";
import { l as d } from "./diffRendering-BHgwIAxA.js";
import { n as f, o as p, t as m } from "./pierre-icons-CTNWq_c4.js";
import {
  a as ie,
  c as ae,
  d as oe,
  l as se,
  n as ce,
  o as le,
  u as ue,
} from "./FileExplorerPane-BfMUFAJZ.js";
var h = e(t(), 1);
function g(e, t, n) {
  let { hunks: r } = e;
  if (r.some((e) => t >= e.additionStart && t < e.additionStart + e.additionCount)) return !1;
  let i = r.findIndex((e) => t < e.additionStart),
    a = i === -1 ? r.at(-1) : r[i - 1],
    o = t - (a ? a.additionStart + a.additionCount : 1) + 1,
    s = i === -1 ? void 0 : r[i];
  return (
    s === void 0
      ? n(r.length, `up`, o + _)
      : o <= s.additionStart - t
        ? n(i, `up`, o + _)
        : n(i, `down`, s.additionStart - t + _),
    !0
  );
}
var _ = 10;
function v() {
  let e = null,
    t,
    n = null,
    r = () => {
      if (n === null || e === null) return;
      let t = e.getItem(n.id);
      if (!e.getInstance() || t === void 0 || t.collapsed === !0) return;
      let r = e.getInstance()?.getRenderedItems?.();
      if (n.range && r) {
        let t = r.find((e) => e.id === n?.id);
        if (!t) {
          n.positionedFile ||
            ((n.positionedFile = !0), e.scrollTo({ type: `item`, id: n.id, align: `start` }));
          return;
        }
        let i = t.instance.getDiffForSearch?.(),
          a = (e, t) => {
            if (t !== `deletions` || !i) return e;
            let n = i.hunks.find((t) => e < t.deletionStart + t.deletionCount),
              r = i.hunks.at(-1);
            return n
              ? e + n.additionStart - n.deletionStart
              : r
                ? e + r.additionStart + r.additionCount - r.deletionStart - r.deletionCount
                : e;
          },
          { range: o } = n,
          s = a(o.start, o.side),
          c = a(o.end, o.endSide ?? o.side);
        if (i?.isPartial && t.instance.expandHunk) {
          if (n.loadingFile) return;
          let { expandHunk: e } = t.instance,
            r = (e, t) =>
              t === `deletions` &&
              i.hunks.some((t) => e >= t.deletionStart && e < t.deletionStart + t.deletionCount);
          if (
            [
              ...new Set([
                ...(r(o.start, o.side) ? [] : [s]),
                ...(r(o.end, o.endSide ?? o.side) ? [] : [c]),
              ]),
            ]
              .map((t) => g(i, t, e))
              .some(Boolean)
          ) {
            n.loadingFile = !0;
            return;
          }
        }
        let l = t.instance.revealLine?.(s),
          ee = t.instance.revealLine?.(c);
        if (
          l ||
          ee ||
          !t.instance.getLinePosition(o.start, o.side) ||
          !t.instance.getLinePosition(o.end, o.endSide ?? o.side)
        )
          return;
      }
      let i = n;
      ((n = i.range && !i.settling ? { ...i, settling: !0 } : null),
        e.scrollTo(
          i.range
            ? { type: `range`, id: i.id, range: i.range, align: `center` }
            : { type: `item`, id: i.id, align: `start` },
        ));
    };
  return {
    attach(i) {
      let a = e?.getInstance() ?? t;
      if (i === null) t = a;
      else {
        let e = i.getInstance();
        (n !== null &&
          a !== void 0 &&
          e !== a &&
          (e === void 0 || i.getItem(n.id) === void 0 ? (n = null) : (n.loadingFile = !1)),
          (t = void 0));
      }
      ((e = i), r());
    },
    request(e, t) {
      ((n = { id: e, ...(t ? { range: t } : {}) }), r());
    },
    cancel() {
      n = null;
    },
    flush: r,
  };
}
function y() {
  let [e] = (0, h.useState)(v);
  return e;
}
var b = new Set([
    `bun.lock`,
    `bun.lockb`,
    `cargo.lock`,
    `composer.lock`,
    `deno.lock`,
    `flake.lock`,
    `gemfile.lock`,
    `go.sum`,
    `gradle.lockfile`,
    `mix.lock`,
    `npm-shrinkwrap.json`,
    `package-lock.json`,
    `packages.lock.json`,
    `pipfile.lock`,
    `pnpm-lock.yaml`,
    `podfile.lock`,
    `poetry.lock`,
    `pubspec.lock`,
    `uv.lock`,
    `yarn.lock`,
  ]),
  x =
    /(\.generated\.|\.gen\.|\.g\.dart$|\.pb\.go$|_pb2(_grpc)?\.py$|\.pb\.(cc|h)$|\.min\.(js|css)$|\.(js|css)\.map$)/,
  S = new Set([`__generated__`, `_generated`, `generated`]),
  C =
    /(\.snap$|\.(mocks?|fixtures?|stubs?|fakes?)\.[^.]+$|^(mocks?|fixtures?|stubs?|fakes?)([-_.A-Z]|$))/,
  w = new Set([
    `__fixtures__`,
    `__mocks__`,
    `__snapshots__`,
    `fakes`,
    `fixture`,
    `fixtures`,
    `mock`,
    `mocks`,
    `stubs`,
    `testdata`,
  ]),
  T =
    /(\.(test|spec|e2e|eval|stories)\.[^.]+$|_(test|spec)\.[^.]+$|^test_.+\.py$|^conftest\.py$|^(vitest|jest)\.setup\.[^.]+$)/i,
  E = /(Tests?|Spec)\.(java|kt|kts|scala|groovy|cs|php|swift|m)$/,
  D = new Set([
    `__tests__`,
    `__test__`,
    `cypress`,
    `e2e`,
    `evals`,
    `spec`,
    `specs`,
    `test`,
    `tests`,
  ]),
  O = /\.(md|mdx|markdown|rst|adoc|txt)$/i,
  k = /^(requirements.*|constraints.*|CMakeLists|robots|llms)\.txt$/i;
function A(e) {
  let t = j(e);
  return t === `tests` || t === `mocks`;
}
function j(e) {
  let t = e.replaceAll(`\\`, `/`).split(`/`),
    n = t.pop() ?? ``,
    r = t.map((e) => e.toLowerCase()),
    i = (e) => r.some((t) => e.has(t));
  return b.has(n.toLowerCase()) || x.test(n) || i(S)
    ? `generated`
    : C.test(n) || i(w)
      ? `mocks`
      : T.test(n) || E.test(n) || i(D)
        ? `tests`
        : O.test(n) && !k.test(n)
          ? `docs`
          : `code`;
}
var M = `t3code.diffHideTestFiles`;
function N() {
  return s(M, !1, u);
}
function P(e, t) {
  return e.length > 0 && e.every((e) => t.has(e));
}
function F(e, t) {
  return P(e, t) ? new Set() : new Set(e);
}
var de = n();
function I(e) {
  switch (e.type) {
    case `new`:
      return `added`;
    case `deleted`:
      return `deleted`;
    case `rename-pure`:
    case `rename-changed`:
      return `renamed`;
    case `change`:
      return `modified`;
  }
}
function L(e) {
  let t = new Map();
  for (let n of e) {
    let e = d(n),
      r = I(n),
      i = t.get(e);
    t.set(e, i === void 0 || i === r ? r : `modified`);
  }
  return [...t].map(([e, t]) => ({ path: e, status: t }));
}
function fe(e) {
  let t = new Set(R(e)),
    n = new Set(e.flatMap((e) => e.toLowerCase().split(`/`))),
    r = new Map(),
    i = new Map(),
    a = { ...m.byFileName },
    o = e.map((e) => {
      if (!t.has(`${e}/`)) return e;
      let o = e;
      do o += `​`;
      while (n.has(f(o).toLowerCase()));
      (n.add(f(o).toLowerCase()), r.set(o, e), i.set(e, o));
      let s = p(e, `file`);
      return (s !== null && (a[f(o)] = s), o);
    });
  return {
    paths: i.size === 0 ? e : o,
    selectionPath: (e) => r.get(e) ?? e,
    modelPath: (e) => i.get(e) ?? e,
    icons: i.size === 0 ? m : { ...m, byFileName: a },
  };
}
function R(e) {
  let t = new Set();
  for (let n of e) {
    let e = n.split(`/`),
      r = ``;
    for (let n of e.slice(0, -1)) ((r += `${n}/`), t.add(r));
  }
  return [...t];
}
function pe(e) {
  let t = new Map();
  return (
    e.forEach((e, n) => {
      t.set(e, n);
      let r = ``;
      for (let i of e.split(`/`).slice(0, -1)) ((r += `${i}/`), t.has(r) || t.set(r, n));
    }),
    t
  );
}
function z(e) {
  let t = e.map(d),
    n = pe(t),
    r = t.map((e) => {
      let t = [],
        r = ``;
      for (let i of e.split(`/`).slice(0, -1)) ((r += `${i}/`), t.push(n.get(r)));
      return (t.push(n.get(e)), t);
    });
  return e
    .map((e, t) => ({ file: e, key: r[t] }))
    .toSorted((e, t) => {
      let n = Math.min(e.key.length, t.key.length);
      for (let r = 0; r < n; r++) {
        let n = e.key[r] - t.key[r];
        if (n !== 0) return n;
      }
      return e.key.length - t.key.length;
    })
    .map(({ file: e }) => e);
}
function B(e) {
  return (t, n) => {
    let r = e();
    return (
      (r.get(t.path) ?? 2 ** 53 - 1) - (r.get(n.path) ?? 2 ** 53 - 1) ||
      t.depth - n.depth ||
      t.path.localeCompare(n.path)
    );
  };
}
function V(e) {
  return e.split(`/`).filter(Boolean).length;
}
function me(e, t) {
  let n = new Set(R(e)),
    r = new Set(R(t)),
    i = new Set(e),
    a = new Set(t),
    o = [];
  for (let t of e) a.has(t) || o.push({ type: `remove`, path: t });
  let s = [...n].filter((e) => !r.has(e)).toSorted((e, t) => V(t) - V(e));
  for (let e of s) o.push({ type: `remove`, path: e, recursive: !0 });
  let c = [...r].filter((e) => !n.has(e)).toSorted((e, t) => V(e) - V(t));
  for (let e of c) o.push({ type: `add`, path: e });
  for (let e of t) i.has(e) || o.push({ type: `add`, path: e });
  return o;
}
var H = e(r(), 1);
function U(e) {
  let t = (0, de.c)(63),
    {
      entries: n,
      onSelectFile: r,
      selectedPath: s,
      revealRequestId: u,
      ariaLabel: d,
      headerAccessory: f,
      footer: p,
      className: m,
    } = e,
    g = s === void 0 ? null : s,
    _ = u === void 0 ? 0 : u,
    { resolvedTheme: v } = ne(),
    y = fe(n.map(ge)),
    b = y.paths,
    x = y.icons,
    S = R(b),
    C = pe(b),
    [w] = (0, h.useState)(he),
    T = n.map((e) => ({ path: y.modelPath(e.path), status: e.status })),
    E = (0, h.useRef)(!1),
    D = (0, h.useRef)(null),
    O = (0, h.useRef)(null),
    k;
  t[0] !== b || t[1] !== r || t[2] !== y
    ? ((k = (e) => {
        if (E.current) return;
        let t = e.at(-1);
        t && b.includes(t) && r(y.selectionPath(t));
      }),
      (t[0] = b),
      (t[1] = r),
      (t[2] = y),
      (t[3] = k))
    : (k = t[3]);
  let A = re(k),
    j;
  t[4] === Symbol.for(`react.memo_cache_sentinel`) ? ((j = []), (t[4] = j)) : (j = t[4]);
  let M;
  t[5] !== A || t[6] !== x || t[7] !== w.sort
    ? ((M = {
        density: `compact`,
        flattenEmptyDirectories: !0,
        initialExpansion: `open`,
        icons: x,
        onSelectionChange: A,
        paths: j,
        search: !1,
        sort: w.sort,
        unsafeCSS: ae,
      }),
      (t[5] = A),
      (t[6] = x),
      (t[7] = w.sort),
      (t[8] = M))
    : (M = t[8]);
  let { model: N } = ue(M),
    P;
  t[9] === N ? (P = t[10]) : ((P = (e) => le(N, e)), (t[9] = N), (t[10] = P));
  let F;
  t[11] !== S || t[12] !== N
    ? ((F = () => ce(N, S)), (t[11] = S), (t[12] = N), (t[13] = F))
    : (F = t[13]);
  let I = (0, h.useSyncExternalStore)(P, F),
    L,
    z;
  (t[14] !== x || t[15] !== N
    ? ((L = () => {
        N.setIcons(x);
      }),
      (z = [x, N]),
      (t[14] = x),
      (t[15] = N),
      (t[16] = L),
      (t[17] = z))
    : ((L = t[16]), (z = t[17])),
    (0, h.useEffect)(L, z));
  let B, V;
  (t[18] !== S ||
  t[19] !== T ||
  t[20] !== N ||
  t[21] !== b ||
  t[22] !== w ||
  t[23] !== C ||
  t[24] !== y
    ? ((B = () => {
        w.update(C);
        let e = O.current;
        if (e?.paths !== b) {
          if (((O.current = y), e === null)) N.resetPaths(b);
          else if (e.paths.every((e, t) => b[t] === e)) {
            let t = me(e.paths, b);
            t.length > 0 && N.batch(t);
          } else {
            let t = N.getFocusedPath(),
              n = t === null ? null : y.modelPath(e.selectionPath(t)),
              r = N.getSelectedPaths()
                .map((t) => y.modelPath(e.selectionPath(t)))
                .filter((e) => e.endsWith(`/`) || b.includes(e)),
              i = S.filter((e) => {
                let t = N.getItem(e);
                return t !== null && `isExpanded` in t && !t.isExpanded();
              });
            ((E.current = !0), N.resetPaths(b));
            for (let e of N.getSelectedPaths()) N.getItem(e)?.deselect();
            for (let e of r) N.getItem(e)?.select();
            queueMicrotask(() => {
              E.current = !1;
            });
            for (let e of i) {
              let t = N.getItem(e);
              t !== null && `collapse` in t && t.collapse();
            }
            n !== null && (b.includes(n) || S.includes(n)) && N.focusPath(n);
          }
          N.setGitStatus(T);
        }
      }),
      (V = [S, T, N, b, w, C, y]),
      (t[18] = S),
      (t[19] = T),
      (t[20] = N),
      (t[21] = b),
      (t[22] = w),
      (t[23] = C),
      (t[24] = y),
      (t[25] = B),
      (t[26] = V))
    : ((B = t[25]), (V = t[26])),
    (0, h.useEffect)(B, V));
  let U, W;
  (t[27] !== N || t[28] !== y || t[29] !== _ || t[30] !== g
    ? ((U = () => {
        if (g === null) {
          D.current = null;
          return;
        }
        let e = y.modelPath(g),
          t = N.getItem(e);
        if (t === null || t.isDirectory()) {
          D.current = null;
          return;
        }
        let n = D.current;
        if (n?.path === g && n.revealRequestId === _) return;
        ((D.current = { path: g, revealRequestId: _ }), (E.current = !0));
        for (let t of N.getSelectedPaths()) t !== e && N.getItem(t)?.deselect();
        let r = ``;
        for (let t of e.split(`/`).slice(0, -1)) {
          r += `${t}/`;
          let e = N.getItem(r);
          e !== null && `expand` in e && e.expand();
        }
        (t.select(),
          N.scrollToPath(e, { offset: `nearest` }),
          queueMicrotask(() => {
            E.current = !1;
          }));
      }),
      (W = [N, y, _, g]),
      (t[27] = N),
      (t[28] = y),
      (t[29] = _),
      (t[30] = g),
      (t[31] = U),
      (t[32] = W))
    : ((U = t[31]), (W = t[32])),
    (0, h.useEffect)(U, W));
  let G;
  t[33] === m
    ? (G = t[34])
    : ((G = te(`flex min-h-0 flex-1 flex-col bg-background`, m)), (t[33] = m), (t[34] = G));
  let K;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = (0, H.jsx)(`span`, {
        className: `px-1 font-medium text-foreground`,
        children: `Files`,
      })),
      (t[35] = K))
    : (K = t[35]);
  let q;
  t[36] === n.length
    ? (q = t[37])
    : ((q = (0, H.jsx)(`span`, { className: `ml-auto tabular-nums`, children: n.length })),
      (t[36] = n.length),
      (t[37] = q));
  let J;
  t[38] !== I || t[39] !== S || t[40] !== N
    ? ((J =
        S.length > 0
          ? (0, H.jsxs)(ee, {
              children: [
                (0, H.jsx)(o, {
                  render: (0, H.jsx)(c, {
                    type: `button`,
                    size: `icon-xs`,
                    variant: `ghost`,
                    "aria-label": I ? `Collapse all folders` : `Expand all folders`,
                    onClick: () => ie(N, S, !I),
                  }),
                  children: I
                    ? (0, H.jsx)(i, { className: `size-3.5` })
                    : (0, H.jsx)(a, { className: `size-3.5` }),
                }),
                (0, H.jsx)(l, { children: I ? `Collapse all folders` : `Expand all folders` }),
              ],
            })
          : null),
      (t[38] = I),
      (t[39] = S),
      (t[40] = N),
      (t[41] = J))
    : (J = t[41]);
  let Y;
  t[42] !== f || t[43] !== q || t[44] !== J
    ? ((Y = (0, H.jsxs)(`div`, {
        className: `flex h-10 min-h-10 shrink-0 items-center gap-1 border-b border-border/60 bg-background px-2 text-xs text-muted-foreground in-data-[preview-panel-mode=inline]:mb-3 in-data-[preview-panel-mode=inline]:h-7 in-data-[preview-panel-mode=inline]:min-h-7 in-data-[preview-panel-mode=inline]:border-b-transparent`,
        "data-surface-subheader": !0,
        children: [K, q, f, J],
      })),
      (t[42] = f),
      (t[43] = q),
      (t[44] = J),
      (t[45] = Y))
    : (Y = t[45]);
  let X;
  t[46] !== N || t[47] !== b || t[48] !== r || t[49] !== y
    ? ((X = (e) => {
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          e.ctrlKey ||
          e.metaKey ||
          e.shiftKey ||
          e.altKey
        )
          return;
        let t = N.getSelectedPaths(),
          n = t.length === 1 ? t[0] : void 0;
        n &&
          b.includes(n) &&
          e.nativeEvent
            .composedPath()
            .some((e) => e instanceof HTMLElement && e.getAttribute(`data-item-path`) === n) &&
          r(y.selectionPath(n));
      }),
      (t[46] = N),
      (t[47] = b),
      (t[48] = r),
      (t[49] = y),
      (t[50] = X))
    : (X = t[50]);
  let Z;
  t[51] === v ? (Z = t[52]) : ((Z = se(v)), (t[51] = v), (t[52] = Z));
  let Q;
  t[53] !== d || t[54] !== N || t[55] !== X || t[56] !== Z
    ? ((Q = (0, H.jsx)(oe, {
        model: N,
        "aria-label": d,
        onClickCapture: X,
        className: `min-h-0 flex-1 overflow-hidden`,
        style: Z,
      })),
      (t[53] = d),
      (t[54] = N),
      (t[55] = X),
      (t[56] = Z),
      (t[57] = Q))
    : (Q = t[57]);
  let $;
  return (
    t[58] !== p || t[59] !== G || t[60] !== Y || t[61] !== Q
      ? (($ = (0, H.jsxs)(`div`, { className: G, children: [Y, Q, p] })),
        (t[58] = p),
        (t[59] = G),
        (t[60] = Y),
        (t[61] = Q),
        (t[62] = $))
      : ($ = t[62]),
    $
  );
}
function he() {
  let e = new Map();
  return {
    sort: B(() => e),
    update: (t) => {
      e = t;
    },
  };
}
function ge(e) {
  return e.path;
}
export { F as a, y as c, P as i, L as n, N as o, z as r, A as s, U as t };
