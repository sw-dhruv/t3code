import { n as e } from "./jsx-runtime-BQExFN_X.js";
import {
  $x as t,
  Bb as n,
  Ff as r,
  Gh as i,
  Jw as a,
  Tf as o,
  Tl as s,
  UT as c,
  Uw as l,
  Xw as u,
  _f as d,
  _h as f,
  bh as p,
  cf as m,
  lf as h,
  nw as g,
  of as _,
  og as v,
  qD as y,
  sO as b,
  uf as x,
} from "./utils-1Y4QGQo8.js";
import { t as S } from "./runtime-Ds8xo4oH.js";
import { y as C } from "./toast-C60W5nmw.js";
import { t as w } from "./use-atom-command-BASHMMfv.js";
import { x as T } from "./browserDefaults-DLyKBVAi.js";
import { t as E } from "./preview-D_o_Yf4y.js";
import { n as D, r as O, t as k } from "./browserLinkTarget-fqrTr5R_.js";
import { i as A, o as j } from "./openFileInPreview-DSSS-nUU.js";
function M(e, o = {}) {
  let s = t(4),
    d = _(),
    S = x(e, {
      label: `environment-data:review:diff-preview`,
      tag: v.reviewGetDiffPreview,
      staleTimeMs: 5e3,
      execute: u(`review.diffPreview`)(function* (e, t, n) {
        if (
          !y(n, (e) => !e.incomplete) &&
          e.sourceKind &&
          !e.file &&
          !e.commitSha &&
          !e.trackedOnly
        ) {
          let n = yield* r(v.reviewGetDiffPreview, { ...e, trackedOnly: !0 });
          if (!n.incomplete) return n;
          yield* t(n);
        }
        return yield* r(v.reviewGetDiffPreview, e);
      }),
      ...(o.onDiffPreviewAnswer === void 0 ? {} : { onAnswer: o.onDiffPreviewAnswer }),
    }),
    C = f((e) => {
      let t = JSON.parse(e);
      return p((e) => b(i(e(S(t))), { onNone: () => null, onSome: (e) => g(e.generatedAt) }));
    });
  return {
    branchCommits: x(e, {
      label: `environment-data:review:branch-commits`,
      tag: v.reviewGetBranchCommits,
      staleTimeMs: 5e3,
    }),
    diffPreview: S,
    diffFilePatch: m(e, {
      label: `environment-data:review:diff-file-patch`,
      staleTimeMs: 3e5,
      refreshTrigger: ({ environmentId: e, input: t }) =>
        t.preview === void 0 ? void 0 : C(JSON.stringify({ environmentId: e, input: t.preview })),
      execute: (e) =>
        r(v.reviewGetDiffPreview, e.request).pipe(
          s.withPermit,
          a((t) => {
            let r = t.sources.find((t) => t.kind === e.request.file.sourceKind);
            return r
              ? c(r)
              : l(
                  new n({
                    operation: `review.diffFilePatch`,
                    kind: `git`,
                    detail: `Diff no longer available. Refresh the comparison.`,
                  }),
                );
          }),
        ),
    }),
    diffFileContents: h(e, {
      label: `environment-data:review:diff-file-contents`,
      tag: v.reviewGetDiffFileContents,
      scheduler: d,
      concurrency: {
        mode: `singleFlight`,
        key: ({ environmentId: e, input: t }) =>
          JSON.stringify([
            e,
            t.cwd,
            t.sourceKind,
            t.baseRef,
            t.headRef,
            t.oldPath,
            t.newPath,
            t.changeType,
          ]),
      },
    }),
  };
}
var N = M(S);
function P(e, t) {
  return e.find((e) => {
    let n = e.repositoryIdentity;
    return n?.provider !== void 0 && s.get(n.provider).isChangeRequestInRepository(n, t);
  });
}
function F(e, t) {
  return (
    P(e, t) ??
    e.find((e) => {
      let n = e.repositoryIdentity;
      return n?.provider !== void 0 && s.get(n.provider).canReadChangeRequestOnHost(n, t);
    })
  );
}
function I({
  url: e,
  projects: t,
  configLoaded: n,
  environmentId: r,
  projectId: i,
  primaryEnvironmentId: a,
  lendHostProject: o,
}) {
  let c = s.parseChangeRequestUrl(e)?.link;
  if (c === void 0) return null;
  let l = (
      r === void 0 ? t.filter((e) => n(e.environmentId)) : t.filter((e) => e.environmentId === r)
    ).sort(
      (e, t) =>
        Number(t.id === i) - Number(e.id === i) ||
        Number(t.environmentId === a) - Number(e.environmentId === a),
    ),
    u = P(l, c) ?? (o ? F(l, c) : void 0);
  return u === void 0 || !n(u.environmentId)
    ? null
    : { project: u, repository: c.repository, number: c.number, host: c.authority ?? c.host };
}
function L({ environmentId: e, projects: t, pullRequestsEnabled: n, url: r }) {
  if (!n || e === null) return null;
  let i = s.parseChangeRequestUrl(r)?.link;
  if (i === void 0) return null;
  let a = P(
    t.filter((t) => t.environmentId === e),
    i,
  );
  return a === void 0
    ? null
    : {
        environmentId: e,
        input: {
          projectId: a.id,
          host: i.authority ?? i.host,
          repository: s.repositorySelector(a.repositoryIdentity) ?? i.repository,
          number: i.number,
        },
      };
}
function R(e, t, n) {
  if (e?.provider === void 0) return null;
  let [r, ...i] = e.canonicalKey.split(`/`);
  if (!r) return null;
  let a = s.repositorySelector(e) === t;
  return s
    .get(e.provider)
    .changeRequestUrl({
      host: r,
      repository: a ? i.join(`/`) : t,
      number: n,
      remoteUrl: e.locator.remoteUrl.trim(),
      ...(a && e.webUrl !== void 0 ? { webUrl: e.webUrl } : {}),
    });
}
function z(e, t) {
  if (e?.provider === void 0) return null;
  let [n, ...r] = e.canonicalKey.split(`/`);
  return n
    ? (s
        .get(e.provider)
        .commitUrl?.({
          host: n,
          repository: r.join(`/`),
          sha: t,
          remoteUrl: e.locator.remoteUrl.trim(),
          ...(e.webUrl === void 0 ? {} : { webUrl: e.webUrl }),
        }) ?? null)
    : null;
}
var B = e(),
  V = { metaKey: !1, ctrlKey: !1 };
function H(e) {
  let t = (0, B.c)(4),
    n;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = { reportFailure: !1 }), (t[0] = n))
    : (n = t[0]);
  let r = w(E.open, n),
    i;
  return (
    t[1] !== r || t[2] !== e
      ? ((i = async (t, n) => {
          let i = n === void 0 ? {} : n,
            a = i.threadRef ?? e;
          if (
            O({ url: t, event: i.event ?? V, preference: await D(), canOpenInApp: k(a) }) ===
              `app` &&
            a
          ) {
            let e = await j({ threadRef: a, url: t, openPreview: r });
            if (d(e)) return;
            if (e._tag === `Success`) {
              T(a, t);
              return;
            }
            let n = o(e);
            if (A(n)) throw n;
            console.error(e.cause);
          }
          let s = C();
          if (!s) throw Error(`Link opening is unavailable.`);
          await s.shell.openExternal(t);
        }),
        (t[1] = r),
        (t[2] = e),
        (t[3] = i))
      : (i = t[3]),
    i
  );
}
export { z as a, N as c, R as i, P as n, I as o, F as r, L as s, H as t };
