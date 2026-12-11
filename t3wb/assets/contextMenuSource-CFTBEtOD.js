import { n as e } from "./jsx-runtime-BQExFN_X.js";
import {
  Bu as t,
  Ju as n,
  Ml as r,
  Nu as i,
  Tf as a,
  Tl as o,
  Zg as s,
  _f as c,
  _h as l,
  bh as u,
  bl as d,
  eO as f,
  e_ as p,
  hl as m,
  kh as h,
  n as g,
  oC as _,
  yh as v,
} from "./utils-1Y4QGQo8.js";
import { _ as y } from "./runtime-CNmq1bNp.js";
import { Ft as b, Mt as x, St as S } from "./themePalette-9POlM2pJ.js";
import { l as C, r as w } from "./runtime-Ds8xo4oH.js";
import { l as ee, o as T, s as te, tt as E, w as D } from "./entities-rSoMGcP1.js";
import { O, i as k } from "./toast-C60W5nmw.js";
import { t as A } from "./use-atom-command-BASHMMfv.js";
import { d as j } from "./rightPanelStore-BaKlQ8Wn.js";
import { n as ne } from "./useNavigate-2eWU8JWM.js";
import { t as M } from "./toastHelpers-CSQRKo4F.js";
import { a as N, n as P, r as F } from "./diffPanelStore-DSiYscOJ.js";
import { R as re, p as I } from "./useSettings-DgNTOQW4.js";
import { Ct as L } from "./pullRequestDetail.logic-BDV4aaOb.js";
import { c as ie, o as ae, s as oe, t as R } from "./useOpenLink-BEnGn-NX.js";
import { t as z } from "./browserLinkTarget-fqrTr5R_.js";
import { t as B } from "./use-atom-query-runner-CCLMTSyf.js";
var V = new Map(s.map((e) => [e.id, e.label]));
function H(e, t) {
  return e === `file-manager` ? g(t) : (V.get(e) ?? `Editor`);
}
function U(e) {
  return e === null || e === `file-manager` ? `Open in editor` : `Open in ${V.get(e) ?? `Editor`}`;
}
var W = e(),
  G = { mode: `local-exec` },
  K = { mode: `remote-unavailable` },
  q = { state: G, isResolved: !1 };
function se(e) {
  try {
    return new URL(e).hostname;
  } catch {
    return null;
  }
}
function J(e) {
  let { target: t } = e;
  if (t === null || t.environmentId === e.hostEnvironmentId) return G;
  if (t._tag === `PrimaryConnectionTarget`) {
    if (e.isDesktopRenderer) return G;
    let n = se(t.httpBaseUrl);
    if (n !== null && y(n)) return G;
  } else if (C(t)) return G;
  if (e.sshTarget !== null && e.sshTarget.alias.length > 0) {
    let { alias: t } = e.sshTarget,
      n = t.lastIndexOf(`@`),
      r = n === -1 ? t : t.slice(n + 1),
      i = e.sshTarget.username?.trim() || (n === -1 ? null : t.slice(0, n));
    return {
      mode: `remote-links`,
      host: { kind: `ssh-alias`, host: r, ...(i === null ? {} : { username: i }) },
    };
  }
  let n = e.remoteOpenTargets?.[0];
  return n === void 0 ? K : { mode: `remote-links`, host: n };
}
function ce(e, t) {
  return e.mode === t.mode
    ? e.mode !== `remote-links` ||
        t.mode !== `remote-links` ||
        (e.host.kind === t.host.kind &&
          e.host.host === t.host.host &&
          e.host.username === t.host.username)
    : !1;
}
var le = l((e) =>
    u((t) => {
      let n = t(O.presentationAtom(e)),
        r = n?.entry ?? null;
      if (r === null) return q;
      let i = f(r.profile),
        a = {
          state: J({
            target: r.target,
            sshTarget: i !== null && i._tag === `SshConnectionProfile` ? i.target : null,
            remoteOpenTargets: n?.serverConfig?.remoteOpenTargets,
            isDesktopRenderer: window.desktopBridge !== void 0,
            hostEnvironmentId: t(b),
          }),
          isResolved: !0,
        },
        o = f(t.self());
      return o !== null && o.isResolved && ce(o.state, a.state) ? o : a;
    }).pipe(h(`remote-open-resolution:${e}`)),
  ),
  ue = u(q);
function Y(e) {
  let n = (0, W.c)(2),
    r;
  return (n[0] === e ? (r = n[1]) : ((r = e === null ? ue : le(e)), (n[0] = e), (n[1] = r)), t(r));
}
function de(e) {
  return Y(e).state;
}
var fe = [`vscode`];
function pe(e) {
  let t = w(e);
  return t === `iOS` || t === `Android` ? [] : fe;
}
var me = u((e) => {
  let t = window.desktopBridge?.probeRemoteEditors;
  return (
    t?.().then(
      (t) => {
        let n = t.filter((e) => p.includes(e));
        n.length > 0 && e.setSelf(n);
      },
      () => void 0,
    ),
    pe(navigator)
  );
}).pipe(v, h(`remote-capable-editors`));
function he() {
  return t(me);
}
async function ge(e) {
  let t = window.desktopBridge;
  if (t !== void 0)
    try {
      return await t.openExternal(e);
    } catch {
      return !1;
    }
  return (window.location.assign(e), !0);
}
var _e = `t3code:remote-open-hint-seen`;
function ve() {
  let e = (0, W.c)(5),
    [t, r] = n(_e, !1, _),
    i;
  e[0] === r ? (i = e[1]) : ((i = () => r(!0)), (e[0] = r), (e[1] = i));
  let a;
  return (
    e[2] !== t || e[3] !== i ? ((a = [t, i]), (e[2] = t), (e[3] = i), (e[4] = a)) : (a = e[4]), a
  );
}
function X(e) {
  return e ? `multiple` : `unsupported`;
}
function ye(e) {
  return (
    e.archivedAt === null &&
    e.settledAt === null &&
    e.settledOverride !== `settled` &&
    e.lineage.relationshipToParent !== `subagent`
  );
}
function be({ capabilities: e, threadId: t, reference: n, linked: r }) {
  let i = m(n);
  switch (X(e)) {
    case `multiple`:
      return r
        ? { type: `thread.pull-request.link`, input: { threadId: t, ...n, ...i, source: `manual` } }
        : { type: `thread.pull-request.unlink`, input: { threadId: t, ...i } };
    case `unsupported`:
      return null;
  }
}
var xe = l((e) =>
  u((t) => X(e === null ? void 0 : t(S).get(e)?.environment.capabilities)).pipe(
    h(`pull-request-link-mode`),
  ),
);
function Se(e) {
  let n = (0, W.c)(18),
    s = e ?? null,
    l;
  n[0] === s ? (l = n[1]) : ((l = xe(s)), (n[0] = s), (n[1] = l));
  let u = t(l),
    f;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = { reportFailure: !1 }), (n[2] = f))
    : (f = n[2]);
  let p = A(E.linkPullRequest, f),
    m;
  n[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = { reportFailure: !1 }), (n[3] = m))
    : (m = n[3]);
  let h = A(E.unlinkPullRequest, m),
    g;
  n[4] === u
    ? (g = n[5])
    : ((g = (e) => u !== `unsupported` && o.parseChangeRequestUrl(e) !== null),
      (n[4] = u),
      (n[5] = g));
  let _ = g,
    v;
  n[6] === u
    ? (v = n[7])
    : ((v = (e, t) => {
        if (e === null || u === `unsupported`) return !1;
        let n = o.parseChangeRequestUrl(t)?.link;
        return n !== void 0 && r(e.pullRequests ?? []).some((e) => d(e, n));
      }),
      (n[6] = u),
      (n[7] = v));
  let y = v,
    b;
  n[8] !== _ || n[9] !== e || n[10] !== p || n[11] !== h
    ? ((b = async (t, n, r) => {
        let s = o.parseChangeRequestUrl(n)?.link;
        if (s === void 0 || t.environmentId !== e || (r && !_(n)))
          throw Error(`The pull request is not available in this environment.`);
        let l = be({
          capabilities: i.get(S).get(t.environmentId)?.environment.capabilities,
          threadId: t.threadId,
          reference: { ...s, url: n },
          linked: r,
        });
        if (l === null) throw Error(`This environment does not support linking this pull request.`);
        let u = await (l.type === `thread.pull-request.link`
          ? p({ environmentId: t.environmentId, input: l.input })
          : h({ environmentId: t.environmentId, input: l.input }));
        if (u._tag === `Failure`) throw c(u) ? Error(`Link update interrupted.`) : a(u);
      }),
      (n[8] = _),
      (n[9] = e),
      (n[10] = p),
      (n[11] = h),
      (n[12] = b))
    : (b = n[12]);
  let x = b,
    C;
  return (
    n[13] !== _ || n[14] !== x || n[15] !== y || n[16] !== u
      ? ((C = { mode: u, canLink: _, isLinked: y, changeLink: x }),
        (n[13] = _),
        (n[14] = x),
        (n[15] = y),
        (n[16] = u),
        (n[17] = C))
      : (C = n[17]),
    C
  );
}
function Z(e, n) {
  let r = (0, W.c)(7),
    i = D(),
    a;
  r[0] === e ? (a = r[1]) : ((a = x.configValueAtom(e)), (r[0] = e), (r[1] = a));
  let o = t(a) !== null,
    s;
  return (
    r[2] !== e || r[3] !== i || r[4] !== o || r[5] !== n
      ? ((s = oe({ environmentId: e, projects: i, pullRequestsEnabled: o, url: n })),
        (r[2] = e),
        (r[3] = i),
        (r[4] = o),
        (r[5] = n),
        (r[6] = s))
      : (s = r[6]),
    s
  );
}
function Q(e) {
  return e.metaKey || e.ctrlKey || e.button === 1;
}
function $(e, t) {
  let n = (0, W.c)(11),
    r = ne(),
    a = re(),
    s = I(Ee),
    c = I(Te),
    l = I(we),
    u;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = { reportFailure: !1, refresh: !0 }), (n[0] = u))
    : (u = n[0]);
  let d = B(ie.diffPreview, u),
    f = R(e),
    p;
  return (
    n[1] !== l ||
    n[2] !== c ||
    n[3] !== r ||
    n[4] !== s ||
    n[5] !== f ||
    n[6] !== t ||
    n[7] !== a ||
    n[8] !== d ||
    n[9] !== e
      ? ((p = (n, u, p, m, h) => {
          if (!s || Q(n)) return !1;
          let g = p ?? e,
            _ = t ?? g,
            v = () => {
              let e = i.get(S),
                t = ae({
                  url: u,
                  projects: te(),
                  configLoaded: (t) => e.has(t),
                  environmentId: g?.environmentId ?? m,
                  primaryEnvironmentId: a,
                  lendHostProject: _ !== void 0,
                });
              if (t === null) return !1;
              let { project: n, repository: o, number: s, host: c } = t,
                l = L(u) === null ? void 0 : u,
                d = {
                  repository: o,
                  number: s,
                  ...(c === void 0 ? {} : { selectedHost: c }),
                  selectedProjectId: n.id,
                  selectedEnvironmentId: n.environmentId,
                };
              return _
                ? (j
                    .getState()
                    .openPullRequest(_, {
                      ...(_.environmentId === n.environmentId
                        ? {}
                        : { environmentId: n.environmentId }),
                      projectId: n.id,
                      ...(c === void 0 ? {} : { host: c }),
                      repository: o,
                      url: u,
                      ...(l === void 0 ? {} : { revealUrl: l }),
                      number: s,
                    }),
                  g ||
                    r({
                      to: `/pull-requests`,
                      search: (e) => ({
                        ...e,
                        involvement: e.involvement ?? `all`,
                        state: e.state ?? `all`,
                        ...d,
                      }),
                      replace: !0,
                    }),
                  !0)
                : (r({
                    to: `/pull-requests`,
                    search: {
                      involvement: `all`,
                      state: `all`,
                      ...d,
                      ...(l === void 0 ? {} : { selectedUrl: l }),
                    },
                  }),
                  !0);
            },
            y = g ? ee(g) : null,
            b = y && g ? T({ environmentId: g.environmentId, projectId: y.projectId }) : null,
            x = b?.repositoryIdentity,
            C = o.parseCommitUrl(u, x?.provider);
          if (C !== null && (n.shiftKey || n.altKey)) return !1;
          let w = L(u);
          if (w !== null && w.kind !== `code` && v())
            return (n.preventDefault(), n.stopPropagation(), !0);
          if (
            C !== null &&
            y &&
            g &&
            b?.environmentId === g.environmentId &&
            x &&
            x.provider === C.definition.kind &&
            C.definition.isChangeRequestInRepository(x, C.link)
          ) {
            let e = C.link;
            (n.preventDefault(), n.stopPropagation());
            let t = j.getState().markUserAction(g),
              r = P(N.getState(), g),
              i = F(N.getState().byThreadKey, g);
            return (
              d({
                environmentId: g.environmentId,
                input: {
                  cwd: y.worktreePath ?? b.workspaceRoot,
                  ...(r ? { baseRef: r } : {}),
                  commitSha: e.sha,
                  ignoreWhitespace: c,
                },
              })
                .then((r) => {
                  if (
                    j.getState().getUserActionRevision(g) === t &&
                    F(N.getState().byThreadKey, g) === i
                  ) {
                    if (
                      r._tag === `Success` &&
                      r.value.sources.some((t) => t.kind === `commit` && t.headRef === e.sha)
                    )
                      (N.getState().selectCommit(g, e.sha), j.getState().open(g, `diff`));
                    else if (!v()) {
                      if (h) return h();
                      if (window.desktopBridge === void 0 && (l !== `app` || !z(g))) {
                        let e = k.add(
                          M({
                            type: `info`,
                            title: `This commit is not in the thread's workspace`,
                            actionProps: {
                              children: `Open link`,
                              onClick: () => {
                                (k.close(e), window.open(u, `_blank`, `noopener,noreferrer`));
                              },
                            },
                          }),
                        );
                      } else
                        return f(u, {
                          event: { metaKey: n.metaKey, ctrlKey: n.ctrlKey, button: n.button },
                          threadRef: g,
                        });
                    }
                  }
                })
                .catch(Ce),
              !0
            );
          }
          return v() ? (n.preventDefault(), n.stopPropagation(), !0) : !1;
        }),
        (n[1] = l),
        (n[2] = c),
        (n[3] = r),
        (n[4] = s),
        (n[5] = f),
        (n[6] = t),
        (n[7] = a),
        (n[8] = d),
        (n[9] = e),
        (n[10] = p))
      : (p = n[10]),
    p
  );
}
function Ce(e) {
  return console.error(e);
}
function we(e) {
  return e.browserLinkTarget;
}
function Te(e) {
  return e.diffIgnoreWhitespace;
}
function Ee(e) {
  return e.pullRequestLinksOpenInApp;
}
function De(e) {
  let t = (0, W.c)(3),
    n = $(e),
    r = R(e),
    i;
  return (
    t[0] !== n || t[1] !== r
      ? ((i = (e, t, i) => {
          if (e.button > 1) return !1;
          e.stopPropagation();
          let a = Q(e),
            o = e.currentTarget instanceof HTMLAnchorElement && e.currentTarget.href.length > 0;
          return a && o
            ? !1
            : (e.preventDefault(),
              !a && n(e, t, i) ? !0 : (r(t, { event: e, threadRef: i }).catch(Oe), !1));
        }),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function Oe(e) {
  (console.error(e),
    k.add(
      M({
        type: `error`,
        title: `Unable to open pull request link`,
        description: e instanceof Error ? e.message : `An error occurred.`,
      }),
    ));
}
function ke(e) {
  return (e.type === `click` ? e.detail === 0 : e.button === -1) ? `keyboard` : `mouse`;
}
export {
  Se as a,
  ge as c,
  ve as d,
  Y as f,
  U as h,
  Z as i,
  J as l,
  H as m,
  $ as n,
  ye as o,
  de as p,
  De as r,
  X as s,
  ke as t,
  he as u,
};
