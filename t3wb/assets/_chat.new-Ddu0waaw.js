import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import {
  Bu as i,
  Ml as a,
  N as o,
  Nu as s,
  Rb as c,
  Tf as l,
  Ui as u,
  _f as ee,
  _h as d,
  ai as f,
  bh as p,
  kh as m,
  o as te,
  pd as h,
  vd as g,
  xl as _,
  yd as v,
  yl as y,
} from "./utils-1Y4QGQo8.js";
import { nt as b } from "./themePalette-9POlM2pJ.js";
import { Ft as x, L as S, Pt as ne, U as re, w as ie } from "./entities-rSoMGcP1.js";
import { O as ae, i as oe } from "./toast-C60W5nmw.js";
import { t as se } from "./use-atom-command-BASHMMfv.js";
import { n as ce } from "./useNavigate-2eWU8JWM.js";
import { t as le } from "./toastHelpers-CSQRKo4F.js";
import { I as ue, R as de } from "./useSettings-DgNTOQW4.js";
import { a as C } from "./pullRequests-bBahavqZ.js";
import { f as fe, s as pe, u as me } from "./projects-Bz4z3J7-.js";
import { o as w } from "./sidebar-Bbo74rmI.js";
import { i as T, o as E, r as D, t as O } from "./empty-BCUCp1Xb.js";
import { H as he } from "./Sidebar.logic-BjlsfGgi.js";
import { s as ge } from "./useHandleNewThread-xf8OUu_K.js";
import { Da as _e, Lt as ve, Ut as ye, Vt as k, zt as be } from "./workbench-B-DMPZT0.js";
import { t as A } from "./WorkspacePageHeader-Bij_hGxD.js";
import { i as j } from "./usePullRequestActions-BNNuBn9r.js";
import { n as M, t as xe } from "./linkedPrompt-BMZXa8DI.js";
var N = n(),
  P = [`github.com`, `git.cafe`, `staging.git.cafe`];
function Se(e, t) {
  let n = `${t.owner}/${t.name}`.toLowerCase(),
    r = new Set(P.map((e) => `${e}/${n}`));
  return e.filter(
    (e) => e.repositoryIdentity != null && r.has(c(e.repositoryIdentity).toLowerCase()),
  );
}
function Ce(e, t) {
  let n = y({ host: `github.com`, repository: `${t.owner}/${t.name}`, number: t.number }),
    r;
  for (let t of e)
    (r !== void 0 && t.updatedAt <= r.updatedAt) ||
      (t.lineage?.sideChat !== !0 && a(_(t)).some((e) => y(e) === n) && (r = t));
  return r;
}
function F(e) {
  for (let { environmentId: t, result: n } of e) {
    if (n._tag === `Initial` || n.waiting) return;
    let e = n._tag === `Success` ? n.value.threads.find((e) => e.archivedAt === null) : void 0;
    if (e !== void 0) return { environmentId: t, id: e.id };
  }
  return null;
}
var I = { claude: `claudeagent` };
function we(e, t) {
  let n = I[t.provider] ?? t.provider,
    r = e.filter(
      (e) => e.driver.toLowerCase() === n && e.enabled && e.availability !== `unavailable`,
    ),
    i = r.find((e) => e.status === `ready`) ?? r.find((e) => e.status === `warning`);
  if (i === void 0) return null;
  let a = t.model === null ? null : h(i.driver, t.model, i.models),
    o = a ?? (i.models.find((e) => e.isDefault) ?? i.models[0])?.slug;
  return o === void 0
    ? null
    : { selection: { instanceId: i.instanceId, model: o }, exact: t.model === null || a !== null };
}
var L = e(t(), 1),
  R = e(r(), 1),
  Te = new Set(),
  Ee = d((e) => {
    let { targets: t, repository: n, number: r } = JSON.parse(e);
    return p((e) =>
      F(
        t
          .filter(([t]) => e(x.statusAtom(t)) === `live`)
          .map(([t, i]) => ({
            environmentId: t,
            result: e(
              C.linkedThreadsUncached({
                environmentId: t,
                input: { projectId: i, repository: n, number: r },
              }),
            ),
          })),
      ),
    ).pipe(m(`web-prompt-link-pull-request-thread:${e}`));
  }),
  De = p(null);
function z(e) {
  let t = (0, N.c)(78),
    { link: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = { select: Me }), (t[0] = r))
    : (r = t[0]);
  let a = _e(r),
    c = ce(),
    d = i(ne),
    f = ie(),
    p = S(),
    { environments: m } = ue(),
    h = de(),
    _ = ge(),
    { scratchEnvironmentId: y, openScratchProject: x } = be(),
    C;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = { reportFailure: !1 }), (t[1] = C))
    : (C = t[1]);
  let w = se(b.startProjectClone, C),
    T;
  t[2] === a
    ? (T = t[3])
    : ((T = () => (Te.has(a) ? { status: `opened` } : { status: `opening` })),
      (t[2] = a),
      (t[3] = T));
  let [E, D] = (0, L.useState)(T),
    [O, k] = (0, L.useState)(!1),
    [A, j] = (0, L.useState)(null),
    M = (0, L.useRef)(null),
    P;
  t[4] !== f || t[5] !== p
    ? ((P = () => he(f.filter(je), p, `updated_at`)), (t[4] = f), (t[5] = p), (t[6] = P))
    : (P = t[6]);
  let F = P,
    I;
  t[7] !== h || t[8] !== p
    ? ((I = () => {
        let e;
        for (let t of p) (e === void 0 || t.updatedAt > e.updatedAt) && (e = t);
        return e?.environmentId ?? h;
      }),
      (t[7] = h),
      (t[8] = p),
      (t[9] = I))
    : (I = t[9]);
  let z = I,
    V;
  t[10] !== _ ||
  t[11] !== n.kind ||
  t[12] !== n.model ||
  t[13] !== n.prompt?.hiddenCharacters ||
  t[14] !== n.prompt?.text ||
  t[15] !== n.provider
    ? ((V = async (e, t) => {
        let r = await _(g(e.environmentId, e.id), { replace: !0 }).catch(Ae);
        if (r === null) {
          D({ status: `failed`, message: `T3 Code could not open a new thread.` });
          return;
        }
        D({ status: `opened` });
        let i = [];
        if (n.kind === `new` && n.provider !== null) {
          let t = we(s.get(ae.providersByEnvironmentAtom).get(e.environmentId) ?? [], {
            provider: n.provider,
            model: n.model,
          });
          (t !== null &&
            o
              .getState()
              .setModelSelection(r.draftId, t.selection, { explicit: !0, replaceOptions: !0 }),
            (t !== null && t.exact) ||
              i.push(
                t === null
                  ? `The link asked for ${n.provider}, which is not set up here, so your default model is used.`
                  : `The link asked for ${n.model}, which ${n.provider} does not offer here, so its default model is used.`,
              ));
        }
        let a = [n.prompt?.text, t].filter(Boolean).join(`

`);
        a.length !== 0 &&
          xe(r.draftId, { text: a, hiddenCharacters: n.prompt?.hiddenCharacters ?? 0 }, i);
      }),
      (t[10] = _),
      (t[11] = n.kind),
      (t[12] = n.model),
      (t[13] = n.prompt?.hiddenCharacters),
      (t[14] = n.prompt?.text),
      (t[15] = n.provider),
      (t[16] = V))
    : (V = t[16]);
  let H = V,
    U;
  t[17] !== z ||
  t[18] !== n.kind ||
  t[19] !== n.pullRequest ||
  t[20] !== H ||
  t[21] !== x ||
  t[22] !== y
    ? ((U = async () => {
        let e = y(z()),
          t = e === null ? null : await x(e);
        t === null
          ? D({
              status: `failed`,
              message: `None of your machines can start a thread without a project right now.`,
            })
          : await H(t, n.kind === `pull-request` ? ye(n.pullRequest) : void 0);
      }),
      (t[17] = z),
      (t[18] = n.kind),
      (t[19] = n.pullRequest),
      (t[20] = H),
      (t[21] = x),
      (t[22] = y),
      (t[23] = U))
    : (U = t[23]);
  let W = U,
    G;
  t[24] === W
    ? (G = t[25])
    : ((G = () => {
        (D({ status: `opening` }), W());
      }),
      (t[24] = W),
      (t[25] = G));
  let Pe = G,
    K;
  t[26] !== m || t[27] !== z || t[28] !== n.kind || t[29] !== H || t[30] !== w
    ? ((K = async (e) => {
        let t = z(),
          r = m.find((e) => e.environmentId === t)?.serverConfig ?? null,
          i = r?.newProjectsRoot ?? null;
        if (t === null || r === null || i === null) {
          D({
            status: `failed`,
            message: `This machine cannot clone from a link. Update T3 Code on it, or clone the repository from the command palette.`,
          });
          return;
        }
        D({ status: `opening` });
        let a = `https://github.com/${e.owner}/${e.name}.git`,
          o = r.settings,
          s = await w({
            environmentId: t,
            input: {
              projectId: te(),
              title: e.name,
              createdAt: new Date().toISOString(),
              remoteUrl: a,
              destinationPath: me(
                o.ghqCloneLayout ? pe(o.addProjectBaseDirectory) : i,
                fe(a, o.ghqCloneLayout === !0),
              ),
            },
          });
        if (s._tag === `Failure`) {
          if (!ee(s)) {
            let e = l(s);
            oe.add(
              le({
                type: `error`,
                title: `Clone failed`,
                description: e instanceof Error ? e.message : `An error occurred.`,
              }),
            );
          }
          D({ status: `missing-repository`, repository: e });
          return;
        }
        ve(t, `https://github.com/${e.owner}/${e.name}.git`);
        let c = await re(g(t, s.value.projectId), 5e3).catch(ke);
        c === null
          ? D({ status: `failed`, message: `The clone started, but its project did not appear.` })
          : n.kind === `pull-request`
            ? D({
                status: `failed`,
                title: `Cloning ${e.owner}/${e.name}`,
                message: `Open this link again when the clone finishes.`,
              })
            : await H(c);
      }),
      (t[26] = m),
      (t[27] = z),
      (t[28] = n.kind),
      (t[29] = H),
      (t[30] = w),
      (t[31] = K))
    : (K = t[31]);
  let Fe = K,
    q;
  t[32] !== n.kind || t[33] !== n.pullRequest || t[34] !== d || t[35] !== p
    ? ((q = d && n.kind === `pull-request` ? Ce(p, n.pullRequest) : void 0),
      (t[32] = n.kind),
      (t[33] = n.pullRequest),
      (t[34] = d),
      (t[35] = p),
      (t[36] = q))
    : (q = t[36]);
  let J = q,
    Y,
    X;
  if (
    t[37] !== n.kind ||
    t[38] !== n.pullRequest ||
    t[39] !== J ||
    t[40] !== d ||
    t[41] !== F ||
    t[42] !== O ||
    t[43] !== E.status
  ) {
    let e =
      d && E.status === `opening` && !O && n.kind === `pull-request` && J === void 0
        ? Se(F(), n.pullRequest)
        : [];
    ((Y = i),
      (X =
        n.kind === `pull-request` && e.length > 0
          ? Ee(
              JSON.stringify({
                targets: e.map(Oe),
                repository: `${n.pullRequest.owner}/${n.pullRequest.name}`,
                number: n.pullRequest.number,
              }),
            )
          : De),
      (t[37] = n.kind),
      (t[38] = n.pullRequest),
      (t[39] = J),
      (t[40] = d),
      (t[41] = F),
      (t[42] = O),
      (t[43] = E.status),
      (t[44] = Y),
      (t[45] = X));
  } else ((Y = t[44]), (X = t[45]));
  let Ie = Y(X);
  if (d && Ie !== void 0 && E.status === `opening` && !O) {
    k(!0);
    let e = J ?? Ie ?? void 0,
      t = n.kind === `new` ? n.repository : n.pullRequest,
      r = t === null ? void 0 : Se(F(), t)[0];
    e === void 0
      ? t === null
        ? j({ kind: `scratch` })
        : r === void 0
          ? (D({ status: `missing-repository`, repository: t }), j({ kind: `settled` }))
          : n.kind === `pull-request`
            ? (D({ status: `pull-request-checkout`, project: r }), j({ kind: `settled` }))
            : j({ kind: `draft`, project: r })
      : (D({ status: `opened` }), j({ kind: `thread`, thread: e }));
  }
  let Z;
  t[46] !== n.prompt || t[47] !== a || t[48] !== c || t[49] !== H || t[50] !== W
    ? ((Z = (e) => {
        switch ((Te.add(a), e.kind)) {
          case `thread`: {
            let t = v(e.thread.environmentId, e.thread.id);
            (n.prompt !== null && xe(t, n.prompt),
              c({
                to: `/$environmentId/$threadId`,
                params: { environmentId: e.thread.environmentId, threadId: e.thread.id },
                replace: !0,
              }));
            return;
          }
          case `scratch`:
            W();
            return;
          case `draft`:
            H(e.project);
            return;
        }
      }),
      (t[46] = n.prompt),
      (t[47] = a),
      (t[48] = c),
      (t[49] = H),
      (t[50] = W),
      (t[51] = Z))
    : (Z = t[51]);
  let Le = (0, L.useEffectEvent)(Z),
    Q;
  t[52] !== A || t[53] !== Le
    ? ((Q = () => {
        A !== null && M.current !== A && ((M.current = A), Le(A));
      }),
      (t[52] = A),
      (t[53] = Le),
      (t[54] = Q))
    : (Q = t[54]);
  let $;
  switch (
    (t[55] === A ? ($ = t[56]) : (($ = [A]), (t[55] = A), (t[56] = $)),
    (0, L.useEffect)(Q, $),
    E.status)
  ) {
    case `opening`: {
      let e;
      return (
        t[57] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, R.jsx)(B, { title: `Opening the link...` })), (t[57] = e))
          : (e = t[57]),
        e
      );
    }
    case `opened`: {
      let e;
      return (
        t[58] === a
          ? (e = t[59])
          : ((e = (0, R.jsx)(B, {
              title: `This link is open`,
              children: (0, R.jsx)(u, {
                size: `sm`,
                variant: `outline`,
                onClick: () => {
                  (Te.delete(a), k(!1), D({ status: `opening` }));
                },
                children: `Open it again`,
              }),
            })),
            (t[58] = a),
            (t[59] = e)),
        e
      );
    }
    case `failed`: {
      let e = E.title ?? `Could not open the link`,
        n;
      return (
        t[60] !== E.message || t[61] !== e
          ? ((n = (0, R.jsx)(B, { title: e, description: E.message })),
            (t[60] = E.message),
            (t[61] = e),
            (t[62] = n))
          : (n = t[62]),
        n
      );
    }
    case `missing-repository`: {
      let e = `${E.repository.owner}/${E.repository.name}`,
        n = `You don't have ${e}`,
        r;
      t[63] !== Fe || t[64] !== E.repository
        ? ((r = () => void Fe(E.repository)), (t[63] = Fe), (t[64] = E.repository), (t[65] = r))
        : (r = t[65]);
      let i;
      t[66] !== e || t[67] !== r
        ? ((i = (0, R.jsxs)(u, { size: `sm`, onClick: r, children: [`Clone `, e] })),
          (t[66] = e),
          (t[67] = r),
          (t[68] = i))
        : (i = t[68]);
      let a;
      t[69] === Pe
        ? (a = t[70])
        : ((a = (0, R.jsx)(u, {
            size: `sm`,
            variant: `outline`,
            onClick: Pe,
            children: `Use without project`,
          })),
          (t[69] = Pe),
          (t[70] = a));
      let o;
      return (
        t[71] !== n || t[72] !== i || t[73] !== a
          ? ((o = (0, R.jsxs)(B, {
              title: n,
              description: `Clone it to work on it here, or start without a project.`,
              children: [i, a],
            })),
            (t[71] = n),
            (t[72] = i),
            (t[73] = a),
            (t[74] = o))
          : (o = t[74]),
        o
      );
    }
    case `pull-request-checkout`: {
      let e;
      return (
        t[75] !== n || t[76] !== E.project
          ? ((e =
              n.kind === `pull-request` ? (0, R.jsx)(Ne, { link: n, project: E.project }) : null),
            (t[75] = n),
            (t[76] = E.project),
            (t[77] = e))
          : (e = t[77]),
        e
      );
    }
  }
}
function Oe(e) {
  return [e.environmentId, e.id];
}
function ke() {
  return null;
}
function Ae() {
  return null;
}
function je(e) {
  return e.isScratch !== !0;
}
function Me(e) {
  return e.state.__TSR_key ?? ``;
}
function Ne(e) {
  let t = (0, N.c)(22),
    { link: n, project: r } = e,
    i = r.environmentId,
    a = r.id,
    o = r.workspaceRoot,
    s;
  t[0] === n.pullRequest
    ? (s = t[1])
    : ((s = ye(n.pullRequest)), (t[0] = n.pullRequest), (t[1] = s));
  let c;
  t[2] !== r.id || t[3] !== r.workspaceRoot || t[4] !== s
    ? ((c = { projectId: a, workspaceRoot: o, url: s }),
      (t[2] = r.id),
      (t[3] = r.workspaceRoot),
      (t[4] = s),
      (t[5] = c))
    : (c = t[5]);
  let l;
  t[6] !== r.environmentId || t[7] !== c
    ? ((l = { environmentId: i, detail: c }), (t[6] = r.environmentId), (t[7] = c), (t[8] = l))
    : (l = t[8]);
  let { handoff: ee, startHandoff: d } = j(l),
    f = (0, L.useRef)(!1),
    p,
    m;
  (t[9] === n.prompt
    ? ((p = t[10]), (m = t[11]))
    : ((p = () => {
        f.current || n.prompt === null || ((f.current = !0), M(n.prompt));
      }),
      (m = [n.prompt]),
      (t[9] = n.prompt),
      (t[10] = p),
      (t[11] = m)),
    (0, L.useEffect)(p, m));
  let { owner: te, name: h, number: g } = n.pullRequest,
    _ = `Check out ${te}/${h}#${g}?`,
    v = ee !== null,
    y;
  t[12] !== n.prompt || t[13] !== d
    ? ((y = () => void d(`prompt-link`, n.prompt === null ? null : { prompt: n.prompt.text })),
      (t[12] = n.prompt),
      (t[13] = d),
      (t[14] = y))
    : (y = t[14]);
  let b = ee === null ? `Check out` : `Checking out...`,
    x;
  t[15] !== v || t[16] !== y || t[17] !== b
    ? ((x = (0, R.jsx)(u, { size: `sm`, disabled: v, onClick: y, children: b })),
      (t[15] = v),
      (t[16] = y),
      (t[17] = b),
      (t[18] = x))
    : (x = t[18]);
  let S;
  return (
    t[19] !== x || t[20] !== _
      ? ((S = (0, R.jsx)(B, {
          title: _,
          description: `This puts the pull request's code in a new worktree and runs your project's setup script on it.`,
          children: x,
        })),
        (t[19] = x),
        (t[20] = _),
        (t[21] = S))
      : (S = t[21]),
    S
  );
}
function B(e) {
  let t = (0, N.c)(11),
    { title: n, description: r, children: i } = e,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = f ? (0, R.jsx)(A, { electron: !0 }) : null), (t[0] = a))
    : (a = t[0]);
  let o;
  t[1] === n ? (o = t[2]) : ((o = (0, R.jsx)(E, { children: n })), (t[1] = n), (t[2] = o));
  let s;
  t[3] === r
    ? (s = t[4])
    : ((s = r ? (0, R.jsx)(D, { children: r }) : null), (t[3] = r), (t[4] = s));
  let c;
  t[5] === i
    ? (c = t[6])
    : ((c = i
        ? (0, R.jsx)(`div`, { className: `mt-5 flex justify-center gap-2`, children: i })
        : null),
      (t[5] = i),
      (t[6] = c));
  let l;
  return (
    t[7] !== o || t[8] !== s || t[9] !== c
      ? ((l = (0, R.jsxs)(w, {
          className: `h-dvh min-h-0 overflow-hidden overscroll-y-none`,
          children: [
            a,
            (0, R.jsx)(O, {
              className: `flex-1`,
              children: (0, R.jsxs)(T, { className: `max-w-md`, children: [o, s, c] }),
            }),
          ],
        })),
        (t[7] = o),
        (t[8] = s),
        (t[9] = c),
        (t[10] = l))
      : (l = t[10]),
    l
  );
}
function V() {
  let e = (0, N.c)(9),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`) ? ((t = { select: H }), (e[0] = t)) : (t = e[0]);
  let n = _e(t),
    r;
  e[1] === n ? (r = e[2]) : ((r = k(n)), (e[1] = n), (e[2] = r));
  let i = r;
  if (!i.ok) {
    let t;
    e[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, R.jsx)(E, { children: `Could not open the link` })), (e[3] = t))
      : (t = e[3]);
    let n;
    return (
      e[4] === i.error
        ? (n = e[5])
        : ((n = (0, R.jsx)(w, {
            className: `h-dvh min-h-0 overflow-hidden overscroll-y-none`,
            children: (0, R.jsx)(O, {
              className: `flex-1`,
              children: (0, R.jsxs)(T, {
                className: `max-w-md`,
                children: [t, (0, R.jsx)(D, { children: i.error })],
              }),
            }),
          })),
          (e[4] = i.error),
          (e[5] = n)),
      n
    );
  }
  let a;
  return (
    e[6] !== i.value || e[7] !== n
      ? ((a = (0, R.jsx)(z, { link: i.value }, n)), (e[6] = i.value), (e[7] = n), (e[8] = a))
      : (a = e[8]),
    a
  );
}
function H(e) {
  return e.searchStr;
}
export { V as component };
