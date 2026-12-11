import {
  Ah as e,
  CO as t,
  Dh as n,
  Dx as r,
  Dy as i,
  Ff as a,
  Gh as o,
  Hl as s,
  If as c,
  Jw as l,
  KT as u,
  Kl as d,
  Ph as f,
  Qw as p,
  Th as m,
  UT as h,
  Ul as g,
  Uw as _,
  Ux as v,
  Vw as ee,
  Wc as y,
  Wl as b,
  XD as x,
  Yl as S,
  ZT as C,
  Zw as w,
  _h as T,
  bh as E,
  cf as te,
  hv as D,
  kh as O,
  lf as k,
  oE as ne,
  of as A,
  og as j,
  qD as re,
  qT as M,
  ql as N,
  rD as ie,
  rE as ae,
  rT as oe,
  sE as se,
  sO as ce,
  sf as P,
  sp as F,
  tC as le,
  uT as ue,
  uf as I,
  vO as de,
  wT as fe,
  xO as L,
  xT as pe,
  yC as me,
  yE as R,
  zl as he,
} from "./utils-1Y4QGQo8.js";
import {
  Jt as ge,
  Xt as z,
  Zt as B,
  en as V,
  nn as _e,
  qt as ve,
  rn as ye,
  tn as be,
} from "./runtime-Ds8xo4oH.js";
var xe = {
    "~effect/RequestResolver": { _A: L, _R: L },
    pipe() {
      return t(this, arguments);
    },
  },
  Se = (e) => {
    let t = Object.create(xe);
    return (
      (t.batchKey = e.batchKey),
      (t.preCheck = e.preCheck),
      (t.delay = e.delay),
      (t.collectWhile = e.collectWhile),
      (t.runAll = e.runAll),
      t
    );
  },
  H = 6e4,
  Ce = 1024,
  we = class extends se {};
function Te(t) {
  let r = new WeakMap(),
    i = new WeakMap(),
    s = new WeakMap(),
    c = new Map(),
    l = (e) => JSON.stringify([e.environmentId, e.threadId]),
    f = T((e) =>
      E((t) => {
        let n = c.get(e);
        (n || ((n = { readers: 0, sessions: new WeakMap() }), c.set(e, n)),
          n.readers++,
          t.addFinalizer(() => {
            --n.readers === 0 && c.delete(e);
          }));
      }).pipe(m(0), O(`file-metadata-thread:${e}`)),
    ),
    p = T((e) => E(0).pipe(O(`file-metadata-revision:${e}`))),
    h = (e, t) => p(JSON.stringify([e, d(t)])),
    g = (e, t, n) => {
      let i = d(t),
        a = r.get(e)?.get(i);
      return a && a.expires > n ? a : void 0;
    },
    _ = (e, t, n, i, a = !1) => {
      let o = r.get(e);
      o || ((o = new Map()), r.set(e, o));
      let s = d(t);
      o.delete(s);
      let l = { value: n, expires: i + H };
      o.set(s, l);
      for (let t of c.values()) {
        let r = t.sessions.get(e),
          i = r?.get(s);
        r &&
          i &&
          r.set(s, { ...l, value: a && n && i.value?.kind === n.kind ? { ...i.value, ...n } : n });
      }
      if (o.size > Ce) {
        let e = o.keys().next().value;
        e !== void 0 && o.delete(e);
      }
    },
    v = Se({
      batchKey: (e) => e.request.session,
      delay: ne,
      collectWhile: (e) => e.size < 64,
      runAll: w(function* (e) {
        let t = e[0].request.session,
          n = [...e];
        for (; n.length > 0;) {
          let r = [...new Set(n.map((e) => e.request.path))],
            i = s.get(t);
          i || ((i = new Map()), s.set(t, i));
          let o = new Map(r.map((e) => [e, { valid: !0 }]));
          for (let [e, t] of o) {
            let n = i.get(e);
            (n || i.set(e, (n = new Set())), n.add(t));
          }
          let c = i;
          n = yield* oe(function* () {
            let i = yield* a(j.filesystemGetMetadata, { paths: r }).pipe(
                pe(F, e[0].request.supervisor),
              ),
              s = yield* R,
              c = new Map(r.map((e, t) => [e, i.entries[t] ?? null])),
              l = [];
            for (let e of n) {
              if (!o.get(e.request.path).valid) {
                l.push(e);
                continue;
              }
              let n = c.get(e.request.path) ?? null;
              (_(t, e.request.path, n, s),
                e.request.retained?.set(e.request.path, { value: n, expires: s + H }),
                e.completeUnsafe(ie(n)));
            }
            return l;
          }).pipe(
            ee(
              u(() => {
                for (let [e, t] of o) {
                  let n = c.get(e);
                  (n?.delete(t), n?.size === 0 && c.delete(e));
                }
              }),
            ),
          );
        }
      }),
    }),
    y = te(t, {
      label: `environment-data:filesystem:metadata`,
      staleTimeMs: H,
      idleTtlMs: H,
      execute: w(function* (e) {
        let t = yield* F,
          n = yield* D(t.session);
        if (n._tag === `None`) return null;
        let r = e.threadId
            ? c.get(l({ environmentId: t.target.environmentId, threadId: e.threadId }))
            : void 0,
          i = r?.sessions.get(n.value);
        r && !i && ((i = new Map()), r.sessions.set(n.value, i));
        let a = i?.get(e.path),
          o = yield* R;
        if (a && (a.value !== null || a.expires > o)) return a.value;
        let s = g(n.value, e.path, o);
        return s
          ? (i?.set(e.path, s), s.value)
          : yield* fe(
              new we({
                path: e.path,
                session: n.value,
                supervisor: t,
                ...(i ? { retained: i } : {}),
              }),
              v,
            );
      }),
      refreshTrigger: ({ environmentId: e, input: t }) => h(e, t.path),
    }),
    b = T((t) => {
      let r = t.pipe(e(H), m(0));
      return n(
        t,
        (e) => {
          let n = e(t);
          return re(o(n), (e) => e === null) ? e(r) : n;
        },
        { initialValueTarget: t },
      ).pipe(m(0));
    }),
    x = (e) => b(y({ ...e, input: { ...e.input, path: d(e.input.path) } })),
    C = w(function* (e, t, n) {
      let r = yield* F,
        i = yield* D(r.session);
      if (i._tag === `None`) return;
      let a = yield* R;
      if (!n || n(i.value))
        for (let n of t) {
          let t = S(n.path, e);
          g(i.value, t, a)?.value?.kind !== n.kind && _(i.value, t, { kind: n.kind }, a, !0);
        }
    }),
    k = w(function* (e) {
      let t = yield* F,
        n = yield* D(t.session);
      if (n._tag === `Some`) {
        i.set(n.value, (i.get(n.value) ?? 0) + 1);
        let t = d(e);
        for (let e of s.get(n.value)?.get(t) ?? []) e.valid = !1;
        r.get(n.value)?.delete(t);
        for (let t of c.values()) t.sessions.get(n.value)?.delete(d(e));
      }
    });
  return {
    metadata: x,
    retainThread: (e) => f(l(e)),
    rememberEntries: C,
    rememberFile: w(function* (e, t, n) {
      let r = yield* F,
        i = yield* D(r.session);
      if (i._tag === `None`) return;
      let a = S(t.relativePath, e),
        o = yield* R;
      if (n && !n(i.value)) return;
      let s = g(i.value, a, o)?.value;
      _(i.value, a, { ...s, kind: `file`, byteLength: t.byteLength }, o, !0);
    }),
    seedAfterRead: w(function* (e, t) {
      let n = yield* F,
        r = yield* D(n.session),
        a = r._tag === `Some` ? (i.get(r.value) ?? 0) : 0,
        o = yield* e;
      return (yield* t(o, (e) => r._tag === `Some` && e === r.value && (i.get(e) ?? 0) === a), o);
    }),
    invalidate: k,
    refreshPath: (e, t, n) => {
      let r = h(e, t);
      n.set(r, n.get(r) + 1);
    },
  };
}
function U(e) {
  return JSON.stringify([e.environmentId, e.cwd, e.relativePath]);
}
function W(e, t) {
  return new Set([t.relativePath, e.relativePath].map((t) => S(t, e.cwd)));
}
var Ee = class extends me()(`ScratchProjectNotLoadedError`, { projectId: le }) {
  get message() {
    return `The folder for threads without a project has not reached this device yet. Try again.`;
  }
};
function De(e, t) {
  let n = Te(e),
    i = A(),
    o = A(),
    s = T((e) => E(null).pipe(O(`environment-data:projects:optimistic-file:${e}`))),
    d = I(e, {
      label: `environment-data:projects:read-file`,
      tag: j.projectsReadFile,
      staleTimeMs: 3e4,
      idleTtlMs: 3e5,
      onAnswer: (e, t, n) =>
        u(() => {
          let t = s(U({ environmentId: e.environmentId, ...e.input })),
            r = n.get(t);
          r?.saved && r.confirmingQuery === d(e) && n.set(t, null);
        }),
      execute: (e) =>
        n.seedAfterRead(a(j.projectsReadFile, e), (t, r) =>
          t.exists === !1 ? ae : n.rememberFile(e.cwd, t, r),
        ),
    }),
    m = {
      mode: `serial`,
      key: ({ environmentId: e, input: t }) => JSON.stringify([e, t.projectId]),
    };
  return {
    fileMetadata: n.metadata,
    fileMetadataThread: n.retainThread,
    invalidateFileMetadata: P(e, {
      label: `environment-data:filesystem:invalidate-metadata`,
      execute: (e, t, r) =>
        p([...new Set(e.paths)], (e) =>
          n.invalidate(e).pipe(M(() => u(() => n.refreshPath(r, e, t)))),
        ),
    }),
    searchEntries: I(e, {
      label: `environment-data:projects:search-entries`,
      tag: j.projectsSearchEntries,
      staleTimeMs: 15e3,
      execute: (e) =>
        n.seedAfterRead(a(j.projectsSearchEntries, e), (t, r) =>
          n.rememberEntries(e.cwd, t.entries, r),
        ),
    }),
    listEntries: I(e, {
      label: `environment-data:projects:list-entries`,
      tag: j.projectsListEntries,
      staleTimeMs: 3e4,
      idleTtlMs: 3e5,
      execute: (e) =>
        n.seedAfterRead(a(j.projectsListEntries, e), (t, r) =>
          n.rememberEntries(e.cwd, t.entries, r),
        ),
    }),
    listIgnoredFiles: I(e, {
      label: `environment-data:projects:list-ignored-files`,
      tag: j.projectsListIgnoredFiles,
      staleTimeMs: 15e3,
    }),
    readFile: d,
    optimisticFile: (e) => s(U(e)),
    create: P(e, {
      label: `environment-data:commands:project:create`,
      execute: be,
      scheduler: i,
      concurrency: m,
    }),
    update: P(e, {
      label: `environment-data:commands:project:update`,
      execute: ye,
      scheduler: i,
      concurrency: m,
    }),
    delete: P(e, {
      label: `environment-data:commands:project:delete`,
      execute: _e,
      scheduler: i,
      concurrency: m,
    }),
    openScratch: P(e, {
      label: `environment-data:projects:open-scratch`,
      execute: (e, n, i) =>
        a(j.projectsEnsureScratch, e).pipe(
          l(({ projectId: e }) =>
            f(n, t.projectAtom({ environmentId: i, projectId: e })).pipe(
              r(de),
              v,
              C(`10 seconds`),
              ue(x),
              l(ce({ onSome: h, onNone: () => _(new Ee({ projectId: e })) })),
            ),
          ),
        ),
      scheduler: i,
      concurrency: { mode: `serial`, key: ({ environmentId: e }) => e },
    }),
    createNew: k(e, {
      label: `environment-data:projects:create-new`,
      tag: j.projectsCreateNew,
      scheduler: i,
      concurrency: { mode: `serial`, key: ({ environmentId: e }) => e },
    }),
    createFromThread: k(e, {
      label: `environment-data:projects:create-from-thread`,
      tag: j.projectsCreateFromThread,
      scheduler: i,
      concurrency: { mode: `serial`, key: ({ environmentId: e }) => e },
    }),
    writeFile: k(e, {
      label: `environment-data:projects:write-file`,
      tag: j.projectsWriteFile,
      scheduler: o,
      concurrency: {
        mode: `serial`,
        key: ({ environmentId: e, input: t }) => JSON.stringify([e, t.cwd, t.relativePath]),
      },
      execute: (e) => c(j.projectsWriteFile, e).pipe(M((t) => p(W(e, t), n.invalidate))),
      onSuccess: ({ environmentId: e, input: t }, r, i) =>
        u(() => {
          for (let a of W(t, i)) n.refreshPath(e, a, r);
        }),
    }),
  };
}
var Oe = Object.freeze([]),
  ke = new Map();
function Ae(e) {
  let t = T((t) =>
      E((n) => n(e.snapshotAtom(t))?.projects ?? Oe).pipe(O(`environment-projects:${t}`)),
    ),
    n = T((e) =>
      E((n) => {
        let r = n(t(e));
        return r.length === 0 ? ke : new Map(r.map((e) => [e.id, e]));
      }).pipe(O(`environment-project-index:${e}`)),
    ),
    r = T((e) => {
      let n = [];
      return E((r) => {
        let i = r(t(e)).map((t) => ({ environmentId: e, projectId: t.id }));
        return B(n, i) ? n : ((n = i), i);
      }).pipe(O(`environment-project-refs:${e}`));
    }),
    i = T((t) => {
      let r = ge(t),
        i = null,
        a = !1,
        o = null;
      return E((t) => {
        let s = t(n(r.environmentId)).get(r.projectId) ?? null,
          c =
            s !== null &&
            $(
              s,
              e.serverConfigValueAtom
                ? t(e.serverConfigValueAtom(r.environmentId))?.scratchWorkspaceRoot
                : null,
            );
        return (
          (s === i && c === a) ||
            ((i = s),
            (a = c),
            (o =
              s === null ? null : { ...y(r.environmentId, s), ...(c ? { isScratch: !0 } : {}) })),
          o
        );
      }).pipe(O(`environment-project:${t}`));
    }),
    a = [],
    o = E((t) => {
      let n = [];
      for (let i of V(t(e.catalogValueAtom))) n.push(...t(r(i)));
      return B(a, n) ? a : ((a = n), n);
    }).pipe(O(`environment-project-refs`)),
    s = [];
  return {
    environmentProjectsAtom: t,
    environmentProjectIndexAtom: n,
    environmentProjectRefsAtom: r,
    projectRefsAtom: o,
    projectsAtom: E((e) => {
      let t = e(o).flatMap((t) => {
        let n = e(i(z(t)));
        return n === null ? [] : [n];
      });
      return (ve(s, t) || (s = t), s);
    }).pipe(O(`environment-project-list`)),
    projectConfigsReadyAtom: E((t) => {
      let n = t(e.catalogValueAtom);
      if (!n.isReady) return !1;
      for (let r of V(n))
        if (e.serverConfigValueAtom && t(e.serverConfigValueAtom(r)) === null) return !1;
      return !0;
    }).pipe(O(`environment-project-configs-ready`)),
    projectAtom: (e) => i(z(e)),
  };
}
function je(e) {
  let { members: t, groupMemberCount: n, hasOtherMembers: r, displayName: a, threads: o } = e,
    s = new Set(t.map((e) => `${e.environmentId}:${e.id}`)),
    c = o.filter((e) => s.has(`${e.environmentId}:${e.projectId}`)),
    l = c.filter((e) => i(e.lineage)).length + (e.unloadedThreadCount ?? 0),
    u = t.length === n,
    d = r || !u ? `checkout` : `project`,
    f = t.length === 1 ? t[0] : null,
    p = f?.title ?? a;
  return {
    projectThreads: c,
    isWholeGroup: u,
    targetKind: d,
    confirmationMessage: [
      l > 0
        ? `Remove ${d} "${p}" and delete its ${l} thread${l === 1 ? `` : `s`}?`
        : `Remove ${d} "${p}"?`,
      ...(f
        ? [
            `Path: ${f.workspaceRoot}`,
            ...(f.environmentLabel ? [`Environment: ${f.environmentLabel}`] : []),
          ]
        : [`This removes ${t.length} grouped project entries.`]),
      ...(l > 0
        ? [
            `Those threads and any archived threads are deleted from T3 Code. Provider sessions are kept.`,
          ]
        : [`Any archived threads are deleted from T3 Code. Provider sessions are kept.`]),
      u && !r
        ? `This removes only the project entries, not the files on disk.`
        : `Other entries in this grouped project are unaffected.`,
      `This action cannot be undone.`,
    ].join(`
`),
  };
}
var G = (e) => /^win(dows)?/i.test(e);
function K(e) {
  return b(e) || s(e) ? `windows` : e.startsWith(`/`) ? `unix` : null;
}
function q(e) {
  let t = K(e);
  return t === `windows` ? `\\` : t === `unix` ? `/` : e.includes(`\\`) ? `\\` : `/`;
}
function J(e) {
  return (K(e) === `unix` ? /\/$/ : /[\\/]$/).test(e);
}
function Y(e, t) {
  return e.split(t === `/` ? /\/+/ : /[\\/]+/).filter(Boolean);
}
function X(e) {
  return K(e) === `unix` ? e.lastIndexOf(`/`) : Math.max(e.lastIndexOf(`/`), e.lastIndexOf(`\\`));
}
function Z(e) {
  if (b(e)) {
    let t = `${e.slice(0, 2)}\\`;
    return { root: t, separator: `\\`, segments: Y(e.slice(t.length), `\\`) };
  }
  if (s(e)) {
    let [t, n, ...r] = Y(e, `\\`);
    return !t || !n ? null : { root: `\\\\${t}\\${n}\\`, separator: `\\`, segments: r };
  }
  return e.startsWith(`/`) ? { root: `/`, separator: `/`, segments: Y(e.slice(1), `/`) } : null;
}
function Me(e, t = ``) {
  let n = G(t);
  return (
    e.startsWith(`./`) ||
    e.startsWith(`../`) ||
    e.startsWith(`.\\`) ||
    e.startsWith(`..\\`) ||
    e.startsWith(`/`) ||
    e.startsWith(`~/`) ||
    (n && g(e))
  );
}
function Ne(e, t) {
  return g(e) && !G(t);
}
function Pe(e, t) {
  let n = e.trim();
  if (!he(n) || !t) return N(n);
  let r = Z(N(t));
  if (!r) return N(n);
  let i = [...r.segments];
  for (let e of n.split(/[\\/]+/))
    e.length !== 0 && e !== `.` && (e === `..` ? i.pop() : i.push(e));
  let a = i.join(r.separator);
  return N(a.length === 0 ? r.root : `${r.root}${a}`);
}
function Q(e, t) {
  let n = d(t);
  if (n.length !== 0)
    return e.find((e) => {
      let t = e.workspaceRoot ?? e.cwd;
      return t ? d(t) === n : !1;
    });
}
function $(e, t) {
  return e.isScratch === !0 || (t != null && Q([e], t) !== void 0);
}
function Fe(e) {
  let t = N(e),
    n = Z(t);
  return n ? (n.segments.findLast(Boolean) ?? t) : (t.split(/[/\\]/).findLast(Boolean) ?? t);
}
function Ie(e, t) {
  let n = q(e);
  return `${Re(e)}${t}${n}`;
}
function Le(e) {
  let t = X(e);
  return e.slice(t + 1);
}
function Re(e) {
  if (J(e)) return e;
  let t = X(e);
  return t < 0 ? e : e.slice(0, t + 1);
}
function ze(e) {
  let t = e.trim();
  return t.length === 0 || J(t) ? t : `${t}${q(t)}`;
}
function Be(e) {
  let t = N(e),
    n = Z(t);
  if (n) {
    if (n.segments.length === 0) return null;
    if (n.segments.length === 1) return n.root;
    let e = n.segments.slice(0, -1).join(n.separator);
    return `${n.root}${e}${n.separator}`;
  }
  let r = q(e),
    i = X(t);
  return i < 0
    ? null
    : i === 2 && /^[a-zA-Z]:/.test(t)
      ? `${t.slice(0, 2)}${r}`
      : t.slice(0, i + 1);
}
function Ve(e) {
  return J(e) && Be(e) !== null;
}
export {
  Re as a,
  J as c,
  $ as d,
  Ne as f,
  De as g,
  Ae as h,
  Q as i,
  Fe as l,
  je as m,
  Ve as n,
  Le as o,
  Pe as p,
  ze as r,
  Be as s,
  Ie as t,
  Me as u,
};
