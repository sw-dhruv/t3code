import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { i } from "./triangle-alert-DdVHj3Ls.js";
import { a, i as o, n as s, o as c, r as l, s as u, t as d } from "./user-round-BExzKhJd.js";
import { t as f } from "./circle-x-C3Nn7Dij.js";
import {
  $D as p,
  $r as m,
  $y as h,
  Bu as g,
  Di as _,
  IC as v,
  JC as y,
  KT as b,
  LC as x,
  Ml as S,
  Nu as C,
  Oh as w,
  PC as T,
  Rh as ee,
  SE as te,
  Th as ne,
  Tl as E,
  Wi as re,
  Xr as D,
  Yr as O,
  Yy as ie,
  _C as ae,
  _h as oe,
  aC as se,
  bh as k,
  ci as ce,
  eO as le,
  gC as ue,
  ib as de,
  jC as fe,
  kh as A,
  ob as pe,
  ot as me,
  rO as he,
  t as j,
  uT as M,
  yE as N,
  yl as ge,
} from "./utils-1Y4QGQo8.js";
import {
  A as _e,
  D as ve,
  E as ye,
  P as be,
  T as xe,
  j as Se,
  t as Ce,
  w as we,
} from "./runtime-Ds8xo4oH.js";
import { Q as Te, bt as P } from "./entities-rSoMGcP1.js";
import { t as Ee } from "./query-DMRAeGKJ.js";
import { rt as De } from "./pullRequestDetail.logic-BDV4aaOb.js";
import { n as Oe, t as ke } from "./pullRequestIcons-DW3-VUFl.js";
var F = n(),
  Ae = (e) => `${e.environmentId ?? ``} ${e.host}`,
  je = { reviewRequested: `Review requested`, authored: `Authored`, others: `Others` };
function I(e) {
  let t = e?.trim().toLowerCase() ?? ``;
  return t.length > 0 ? t : null;
}
function Me(e) {
  let t = e?.trim().replace(/^#/, ``) ?? ``;
  return /^[0-9a-fA-F]{6}$/.test(t) ? `#${t}` : null;
}
function Ne(e, t) {
  let n = new Map(),
    r = new Map(),
    i = new Map(e.map((e) => [Ge(e), e]));
  for (let e of i.values()) {
    let i = t === `all` || e.state === t;
    if (e.author !== null) {
      let t = I(e.author.login);
      if (t !== null) {
        let r = n.get(t);
        n.set(t, {
          actor: r?.actor ?? e.author,
          count: (r?.count ?? 0) + Number(i),
          mergedCount: (r?.mergedCount ?? 0) + Number(e.state === `merged`),
        });
      }
    }
    if (i)
      for (let t of e.labels) {
        let e = I(t.name);
        if (e === null) continue;
        let n = r.get(e);
        r.set(e, {
          ...t,
          name: n?.name ?? t.name,
          color: n?.color ?? t.color,
          count: (n?.count ?? 0) + 1,
        });
      }
  }
  return {
    authors: [...n.values()]
      .filter((e) => e.count > 0)
      .toSorted(
        (e, t) =>
          t.mergedCount - e.mergedCount ||
          t.count - e.count ||
          e.actor.login.localeCompare(t.actor.login),
      ),
    labels: [...r.values()].toSorted((e, t) => t.count - e.count || e.name.localeCompare(t.name)),
  };
}
var Pe = 15;
function Fe(e, t, n) {
  let r = I(n),
    i = e.filter(
      (e) =>
        r === null ||
        e.actor.login.toLowerCase().includes(r) ||
        e.actor.name?.toLowerCase().includes(r),
    ),
    a = new Map(e.map((e) => [I(e.actor.login), e])),
    o = new Set(i.map((e) => I(e.actor.login))),
    s = [];
  for (let e of t) {
    let t = I(e.login);
    o.has(t) || (o.add(t), s.push(a.get(t) ?? { actor: e, count: 0, mergedCount: 0 }));
  }
  return [...i.slice(0, Pe), ...s, ...i.slice(Pe)];
}
function Ie(e, t, n) {
  if (n === void 0) return;
  let r = I(n);
  return (
    e.find((e) => I(e.actor.login) === r) ?? {
      actor: t.find((e) => I(e.login) === r) ?? { login: n, name: null, avatarUrl: null },
      count: 0,
      mergedCount: 0,
    }
  );
}
function Le(e, t, n) {
  let r = I(n),
    i = e.filter((e) => r === null || e.name.toLowerCase().includes(r)),
    a = new Map(e.map((e) => [I(e.name), e])),
    o = new Set(i.map((e) => I(e.name))),
    s = [];
  for (let e of t) {
    let t = I(e.name);
    o.has(t) || (o.add(t), s.push(a.get(t) ?? { ...e, count: 0 }));
  }
  return [...i, ...s];
}
function Re(e, t) {
  return I(t[Ae(e)] ?? t[e.host]);
}
function ze(e, t) {
  let n = Re(e, t);
  return n !== null && I(e.author?.login) === n;
}
function Be(e, t) {
  let n = t.trim().toLowerCase();
  return (
    n.length === 0 ||
    `#${e.number} ${e.title} ${e.repository} ${e.headBranch} ${e.author?.login ?? ``}`
      .toLowerCase()
      .includes(n)
  );
}
function Ve(e, t, n) {
  return n === `reviewing`
    ? e.filter((e) => e.viewerReviewRequested)
    : n === `authored`
      ? e.filter((e) => ze(e, t))
      : e;
}
function He(e, t) {
  return e.filter(
    (e) =>
      (t.state === `all` || e.state === t.state) &&
      (t.projectId === void 0 || e.projectId === t.projectId) &&
      (t.host === void 0 || e.host === t.host),
  );
}
function Ue(e, t, n) {
  let r = e.labels.map((e) => e.name.trim().toLowerCase()),
    i = (e) => r.includes(e.trim().toLowerCase());
  return (
    (t.draft === void 0 || e.isDraft === (t.draft === `only`)) &&
    (t.review === void 0 ||
      (t.review === `none` ? e.reviewDecision === void 0 : e.reviewDecision === t.review)) &&
    (t.labels === void 0 || t.labels.every((e) => e.some(i))) &&
    (t.excludedLabels === void 0 || !t.excludedLabels.some(i)) &&
    (t.author === void 0 || e.author?.login.toLowerCase() === pe(t.author, n).toLowerCase())
  );
}
function We(e, t) {
  let n = { reviewRequested: [], authored: [], others: [] };
  for (let r of e)
    ze(r, t)
      ? n.authored.push(r)
      : r.viewerReviewRequested
        ? n.reviewRequested.push(r)
        : n.others.push(r);
  return [`authored`, `reviewRequested`, `others`]
    .filter((e) => n[e].length > 0)
    .map((e) => ({ key: e, label: je[e], entries: n[e] }));
}
function Ge(e) {
  return `${e.environmentId === void 0 ? `` : `${e.environmentId}:`}${e.host}:${e.repository}#${e.number}`;
}
var Ke = 500;
function qe(e, t, n, r) {
  let i = new Set(n.flatMap((e) => [...e.keys]));
  return new Set(
    [...t].filter((t) => {
      let n = e.get(t);
      return n !== void 0 && n.additions === 0 && n.deletions === 0 && !i.has(t) && !r.has(L(n));
    }),
  );
}
function Je(e, t) {
  let n = new Map();
  for (let r of t) {
    let t = e.get(r);
    if (t === void 0) continue;
    let i = n.get(t.environmentId) ?? [];
    (i.push({
      key: r,
      ref: { projectId: t.projectId, repository: t.repository, number: t.number },
    }),
      n.set(t.environmentId, i));
  }
  return [...n].flatMap(([e, t]) => {
    let n = [];
    for (let r = 0; r < t.length; r += Ke) {
      let i = t.slice(r, r + Ke);
      n.push({
        environmentId: e,
        input: { refs: i.map((e) => e.ref) },
        keys: new Set(i.map((e) => e.key)),
      });
    }
    return n;
  });
}
function Ye({
  entriesByKey: e,
  candidateKeys: t,
  policy: n,
  activeBatches: r,
  statsByRow: i,
  refresh: a = !1,
}) {
  let o = n === `eager` ? new Set(e.keys()) : t;
  return Je(e, a ? o : qe(e, o, r, i));
}
function Xe({
  requestedScope: e,
  currentScope: t,
  entriesByKey: n,
  candidateKeys: r,
  statsByRow: i,
}) {
  return e.key !== t.key || e.policy !== t.policy
    ? null
    : Ye({
        entriesByKey: n,
        candidateKeys: r,
        policy: e.policy,
        activeBatches: [],
        statsByRow: i,
        refresh: !0,
      });
}
function Ze(e, t) {
  return e.filter((e) => {
    for (let n of e.keys) if (t.has(n)) return !0;
    return !1;
  });
}
function Qe(e, t, n) {
  let r = new Map(t.map((e) => [e.url, e])),
    i = new Map(n.flatMap((e) => (r.has(e.url) ? [] : [[e.url, e]]))),
    a = [];
  for (let t of e) {
    let e = t.url;
    r.has(e) ? r.set(e, t) : i.has(e) ? i.set(e, t) : a.push(t);
  }
  return [
    { key: `authored`, entries: [...r.values()].toSorted(B) },
    { key: `reviewRequested`, entries: [...i.values()].toSorted(B) },
    { key: `others`, entries: a },
  ]
    .filter((e) => e.entries.length > 0)
    .map((e) => ({ ...e, label: je[e.key] }));
}
function $e(e, t) {
  if (t.length === 0) return e;
  let n = new Map(e);
  for (let e of t) n.set(L(e), { additions: e.additions, deletions: e.deletions });
  return n;
}
var L = (e) => `${e.environmentId} ${e.projectId} ${e.number}`;
function R(e) {
  if (e.length === 0) return null;
  let t = {},
    n = new Set(),
    r = new Map(),
    i = new Map(),
    a = [],
    o = {},
    s = !1;
  for (let [c, l] of e) {
    for (let [e, n] of Object.entries(l.viewers)) t[`${c} ${e}`] = n;
    for (let e of l.providers) {
      let t = r.get(e.host);
      r.set(
        e.host,
        t === void 0
          ? e
          : {
              ...(t.configured ? t : e),
              projectCount: t.projectCount + e.projectCount,
              searchesOnHost: t.searchesOnHost && e.searchesOnHost,
              configured: t.configured || e.configured,
            },
      );
    }
    for (let e of l.entries) {
      let t = i.get(e.url);
      (t === void 0 || (t.environmentId === c && e.updatedAt > t.updatedAt)) &&
        i.set(e.url, { ...e, environmentId: c });
    }
    (a.push(...l.errors.map((e) => ({ ...e, environmentId: c }))),
      (s ||= l.truncated),
      l.truncated && n.add(c),
      Object.keys(l.nextCursors).length > 0 && (o[c] = { ...o[c], ...l.nextCursors }));
  }
  return {
    viewers: t,
    providers: [...r.values()],
    entries: [...i.values()].toSorted(B),
    errors: a,
    truncated: s,
    nextCursors: o,
    truncatedEnvironments: [...n],
  };
}
var et = (e) => [...e].sort((e, t) => e.localeCompare(t)).join(`,`);
function tt(e, t, n) {
  return e === void 0 || !n || t.some((t) => t.id === e) ? e : void 0;
}
function nt(e, t, n) {
  if (n === void 0) return;
  let r = e.filter((e) => e.id === n);
  return t == null ? (r.length === 1 ? r[0] : void 0) : r.find((e) => e.environmentId === t);
}
function rt(e, t, n, r, i) {
  if (n !== void 0) return e.filter((e) => e === n.environmentId);
  if (r === void 0 || !i) return e;
  let a = new Set(t.filter((e) => e.id === r).map((e) => e.environmentId));
  return e.filter((e) => a.has(e));
}
function it(e, t, n) {
  return e === void 0 ? n : t.has(e) ? e : n;
}
function z(e, t) {
  let n = t.trim().toLowerCase();
  if (n.length === 0) return 0;
  let r = n.replace(/^#/u, ``);
  if (String(e.number) === r) return 100;
  let i = e.title.toLowerCase(),
    a = n.split(/\s+/u).filter((e) => e.length > 0);
  return i === n
    ? 90
    : i.includes(n)
      ? 80
      : a.length > 1 && a.every((e) => i.includes(e))
        ? 70
        : e.headBranch.toLowerCase().includes(n)
          ? 60
          : (e.author?.login ?? ``).toLowerCase().includes(n)
            ? 50
            : e.repository.toLowerCase().includes(n)
              ? 40
              : a.some((e) => i.includes(e))
                ? 30
                : 10;
}
function at(e, t) {
  return t.trim().length === 0
    ? e
    : e.toSorted((e, n) => {
        let r = z(n, t) - z(e, t);
        return r === 0 ? B(e, n) : r;
      });
}
function ot(e, t = (e) => e.additions + e.deletions > 0) {
  let n = (e) =>
    e.mergeability === `conflicting`
      ? 4
      : e.state === `open`
        ? e.isDraft
          ? 2
          : e.checksState === `passing` && e.reviewDecision === `approved`
            ? 0
            : e.checksState === `passing`
              ? 1
              : 2
        : 3;
  return e.toSorted((e, r) => {
    let i = n(e) - n(r);
    if (i !== 0) return i;
    let a = Number(t(r)) - Number(t(e)),
      o = e.additions + e.deletions - (r.additions + r.deletions);
    return a || o || B(e, r);
  });
}
function B(e, t) {
  let n = P(e.updatedAt),
    r = P(t.updatedAt),
    i = Number(n === null) - Number(r === null);
  return i === 0 ? (n === null || r === null ? 0 : r - n) : i;
}
function st(e, t) {
  return e.toSorted((e, n) => {
    let r = t(e) - t(n);
    return r === 0 ? B(e, n) : r;
  });
}
function ct(e) {
  return st(e, (e) =>
    e.state === `open`
      ? e.mergeability === `conflicting`
        ? 0
        : e.reviewDecision === `changes-requested`
          ? 1
          : e.checksState === `failing`
            ? 2
            : e.isDraft
              ? 3
              : e.checksState === `passing` && e.reviewDecision === `approved`
                ? 5
                : 4
      : 6,
  );
}
function lt(e) {
  return st(e, (e) => (e.state === `open` ? 0 : 1));
}
function ut(e, t, n, r = (e) => e.additions + e.deletions > 0, i = `all`) {
  let a = (t) => e.map((e) => ({ ...e, entries: t(e.entries) }));
  if (t === `ready`) return n.trim().length === 0 ? a((e) => ot(e, r)) : e;
  if (t === `blocked`) {
    if (n.trim().length > 0) return e;
    let t = (e) => (e === `others` ? i : e === `authored` ? `authored` : `reviewing`);
    return e.map((e) => {
      let n = t(e.key);
      if (n === `all`) return e;
      let r = n === `authored` ? ct : lt;
      return { ...e, entries: r(e.entries) };
    });
  }
  if (t === `updated`) return e;
  let o = (e) => P(e.updatedAt) ?? P(e.createdAt) ?? 0;
  return a((e) =>
    e.toSorted((e, n) => {
      if (t === `newest` || t === `oldest`) {
        let r = P(e.createdAt),
          i = P(n.createdAt),
          a = Number(i !== null) - Number(r !== null),
          s = (r ?? 0) - (i ?? 0);
        return a || (t === `newest` ? -s : s) || o(n) - o(e);
      }
      let i = Number(r(n)) - Number(r(e)),
        a = e.additions + e.deletions - (n.additions + n.deletions);
      return i || (t === `largest` ? -a : a) || o(n) - o(e);
    }),
  );
}
function dt(e, t) {
  if (e.additions !== 0 || e.deletions !== 0) return e;
  let n = t.get(L(e));
  return n === void 0 ? e : { ...e, ...n };
}
function ft(e, t, n, r, i) {
  if (i !== void 0) {
    let { state: e, isDraft: t, updatedAt: a, observedAt: o } = i;
    return {
      state: e,
      ...(t === void 0 ? {} : { isDraft: t }),
      updatedAt: a,
      ...(o === void 0 ? {} : { observedAt: o }),
      fromReply: !0,
      token: r,
      at: n.getTime(),
    };
  }
  let a = { updatedAt: n.toISOString(), token: r, at: n.getTime() };
  switch (t) {
    case `close`:
      return { state: `closed`, ...a };
    case `reopen`:
      return { state: `open`, ...a };
    case `merge`:
      return { state: `merged`, ...a };
    case `draft`:
      return { state: e.state, isDraft: !0, ...a };
    case `ready`:
      return { state: e.state, isDraft: !1, ...a };
    default:
      return null;
  }
}
function pt(e, t, n, r) {
  if (t.size === 0 && r === `all`) return e;
  let i = [];
  for (let a of e) {
    let e = t.get(n(a)),
      o = e?.fromReply === !0 && be(a, e) ? void 0 : e;
    (r === `all` || (o?.state ?? a.state) === r) && i.push(o === void 0 ? a : { ...a, ...o });
  }
  return t.size === 0 && i.length === e.length ? e : i;
}
function mt(e, t, n) {
  if (e.length === 0) return t;
  let r = new Map(e.map((e) => [n(e), e])),
    i = 0,
    a = t.map((e) => {
      let t = r.get(n(e));
      return t !== void 0 && JSON.stringify(t) === JSON.stringify(e) ? ((i += 1), t) : e;
    });
  return i === t.length && e.length === t.length && e.every((e, r) => n(e) === n(t[r])) ? e : a;
}
var ht = 6e4;
function gt(e, t, n, r) {
  if (e.size === 0) return e;
  let i = new Map(t.map((e) => [n(e), e])),
    a = new Map();
  for (let [t, n] of e) {
    let e = i.get(t);
    if (e === void 0) {
      a.set(t, n);
      continue;
    }
    let o = e.state === n.state && (n.isDraft === void 0 || e.isDraft === n.isDraft),
      s = r - n.at > ht;
    !o && !s && a.set(t, n);
  }
  return a.size === e.size ? e : a;
}
function _t(e) {
  let t = new Map(
      e.flatMap((e) => (e.actions === void 0 ? [] : [[e.host.toLowerCase(), new Set(e.actions)]])),
    ),
    n = new Set();
  return (e) =>
    t.get(e.host.toLowerCase()) ?? E.find(e.provider)?.changeRequestActionsWhenUnreported ?? n;
}
function vt(e, t) {
  return (
    e.state === `merged`
      ? []
      : e.state === `closed`
        ? [`reopen`]
        : e.isDraft
          ? [`close`, `ready`]
          : [`close`, `merge`]
  ).filter((e) => t.has(e));
}
function yt(e) {
  let t = new Map();
  for (let n of e) {
    let e = `${n.environmentId} ${n.host.toLowerCase()} ${E.find(n.provider)?.changeRequestListScope === `host` ? `` : n.repository.toLowerCase()}`;
    t.set(e, (t.get(e) ?? 0) + 1);
  }
  return Math.max(0, ...t.values());
}
function bt(e, t) {
  let n = t.repository.toLowerCase(),
    r = t.host?.toLowerCase(),
    i = e.filter((e) => {
      if (t.selectedEnvironmentId != null && e.environmentId !== t.selectedEnvironmentId) return !1;
      let i = e.repositoryIdentity;
      return !i || E.repositorySelector(i)?.toLowerCase() !== n
        ? !1
        : r === void 0 || E.changeRequestHost(i, i.provider) === r;
    });
  return nt(i, t.scopedEnvironmentId, t.scopedProjectId) ?? i[0];
}
var xt = new Intl.NumberFormat();
function V(e) {
  return xt.format(e);
}
var H = e(t(), 1),
  U = e(r(), 1);
function St(e) {
  let t = (0, F.c)(29),
    { label: n, size: r, className: i, focusable: a, children: o } = e,
    s = r === void 0 ? `sm` : r,
    c = a !== void 0 && a,
    l;
  t[0] === n.color ? (l = t[1]) : ((l = Me(n.color)), (t[0] = n.color), (t[1] = l));
  let u = l,
    d = u ? `label` : `secondary`,
    f;
  t[2] === i
    ? (f = t[3])
    : ((f = j(`min-w-0 max-w-40 shrink justify-start`, i)), (t[2] = i), (t[3] = f));
  let p;
  t[4] !== c || t[5] !== n.description
    ? ((p = c && n.description ? { tabIndex: 0 } : {}),
      (t[4] = c),
      (t[5] = n.description),
      (t[6] = p))
    : (p = t[6]);
  let h;
  t[7] === u ? (h = t[8]) : ((h = u ? { style: { "--label": u } } : {}), (t[7] = u), (t[8] = h));
  let g;
  t[9] === n.name
    ? (g = t[10])
    : ((g = (0, U.jsx)(`span`, { className: `truncate`, children: n.name })),
      (t[9] = n.name),
      (t[10] = g));
  let _;
  t[11] === n.description
    ? (_ = t[12])
    : ((_ = n.description
        ? (0, U.jsxs)(`span`, { className: `sr-only`, children: [`: `, n.description] })
        : null),
      (t[11] = n.description),
      (t[12] = _));
  let v;
  t[13] !== o ||
  t[14] !== s ||
  t[15] !== d ||
  t[16] !== f ||
  t[17] !== p ||
  t[18] !== h ||
  t[19] !== g ||
  t[20] !== _
    ? ((v = (0, U.jsxs)(ce, {
        size: s,
        variant: d,
        className: f,
        ...p,
        ...h,
        children: [g, _, o],
      })),
      (t[13] = o),
      (t[14] = s),
      (t[15] = d),
      (t[16] = f),
      (t[17] = p),
      (t[18] = h),
      (t[19] = g),
      (t[20] = _),
      (t[21] = v))
    : (v = t[21]);
  let y = v;
  if (!n.description) return y;
  let b;
  t[22] === y ? (b = t[23]) : ((b = (0, U.jsx)(m, { render: y })), (t[22] = y), (t[23] = b));
  let x;
  t[24] === n.description
    ? (x = t[25])
    : ((x = (0, U.jsx)(D, { children: n.description })), (t[24] = n.description), (t[25] = x));
  let S;
  return (
    t[26] !== b || t[27] !== x
      ? ((S = (0, U.jsxs)(O, { children: [b, x] })), (t[26] = b), (t[27] = x), (t[28] = S))
      : (S = t[28]),
    S
  );
}
function Ct(e) {
  switch (e) {
    case `approved`:
      return { Icon: l, label: `Approved`, toneClassName: W.success.toneClassName };
    case `changes-requested`:
      return {
        Icon: s,
        label: `Changes requested`,
        toneClassName: `text-amber-600/90 dark:text-amber-400/80`,
      };
    case `review-required`:
      return { Icon: d, label: `Awaiting review`, toneClassName: `text-muted-foreground/60` };
  }
}
function wt(e) {
  let t = (0, F.c)(26),
    { decision: n } = e,
    r,
    i,
    a,
    o,
    s,
    c,
    l;
  t[0] === n
    ? ((r = t[1]), (i = t[2]), (a = t[3]), (o = t[4]), (s = t[5]), (c = t[6]), (l = t[7]))
    : ((o = Ct(n)),
      (a = O),
      (i = m),
      t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((l = (0, U.jsx)(`span`, { className: `inline-flex shrink-0` })), (t[8] = l))
        : (l = t[8]),
      (r = o.Icon),
      (s = !0),
      (c = j(`size-3.5`, o.toneClassName)),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a),
      (t[4] = o),
      (t[5] = s),
      (t[6] = c),
      (t[7] = l));
  let u;
  t[9] !== r || t[10] !== s || t[11] !== c
    ? ((u = (0, U.jsx)(r, { "aria-hidden": s, className: c })),
      (t[9] = r),
      (t[10] = s),
      (t[11] = c),
      (t[12] = u))
    : (u = t[12]);
  let d;
  t[13] === o.label
    ? (d = t[14])
    : ((d = (0, U.jsx)(`span`, { className: `sr-only`, children: o.label })),
      (t[13] = o.label),
      (t[14] = d));
  let f;
  t[15] !== i || t[16] !== l || t[17] !== u || t[18] !== d
    ? ((f = (0, U.jsxs)(i, { render: l, children: [u, d] })),
      (t[15] = i),
      (t[16] = l),
      (t[17] = u),
      (t[18] = d),
      (t[19] = f))
    : (f = t[19]);
  let p;
  t[20] === o.label
    ? (p = t[21])
    : ((p = (0, U.jsx)(D, { children: o.label })), (t[20] = o.label), (t[21] = p));
  let h;
  return (
    t[22] !== a || t[23] !== f || t[24] !== p
      ? ((h = (0, U.jsxs)(a, { children: [f, p] })),
        (t[22] = a),
        (t[23] = f),
        (t[24] = p),
        (t[25] = h))
      : (h = t[25]),
    h
  );
}
function Tt(e) {
  let t = e.state === `open` && e.isDraft ? `draft` : e.state;
  return ke[t];
}
function Et(e) {
  return e.state !== `open` || e.isDraft || e.mergeability !== `conflicting`
    ? null
    : {
        label: e.baseBranch ? `Conflicts with ${e.baseBranch}` : `Has conflicts`,
        toneClassName: `text-destructive`,
        Icon: Oe.conflicting,
      };
}
function Dt(e) {
  let t = (0, F.c)(27),
    { state: n, isDraft: r, className: i } = e,
    a,
    o,
    s,
    c,
    l,
    u,
    d,
    f;
  t[0] !== i || t[1] !== r || t[2] !== n
    ? ((c = Tt({ state: n, isDraft: r })),
      (s = O),
      (o = m),
      t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((f = (0, U.jsx)(`span`, { className: `inline-flex shrink-0` })), (t[11] = f))
        : (f = t[11]),
      (a = c.Icon),
      (l = `img`),
      (u = c.label),
      (d = j(`size-4 shrink-0`, c.toneClassName, i)),
      (t[0] = i),
      (t[1] = r),
      (t[2] = n),
      (t[3] = a),
      (t[4] = o),
      (t[5] = s),
      (t[6] = c),
      (t[7] = l),
      (t[8] = u),
      (t[9] = d),
      (t[10] = f))
    : ((a = t[3]),
      (o = t[4]),
      (s = t[5]),
      (c = t[6]),
      (l = t[7]),
      (u = t[8]),
      (d = t[9]),
      (f = t[10]));
  let p;
  t[12] !== a || t[13] !== l || t[14] !== u || t[15] !== d
    ? ((p = (0, U.jsx)(a, { role: l, "aria-label": u, className: d })),
      (t[12] = a),
      (t[13] = l),
      (t[14] = u),
      (t[15] = d),
      (t[16] = p))
    : (p = t[16]);
  let h;
  t[17] !== o || t[18] !== f || t[19] !== p
    ? ((h = (0, U.jsx)(o, { render: f, children: p })),
      (t[17] = o),
      (t[18] = f),
      (t[19] = p),
      (t[20] = h))
    : (h = t[20]);
  let g;
  t[21] === c.label
    ? (g = t[22])
    : ((g = (0, U.jsx)(D, { children: c.label })), (t[21] = c.label), (t[22] = g));
  let _;
  return (
    t[23] !== s || t[24] !== h || t[25] !== g
      ? ((_ = (0, U.jsxs)(s, { children: [h, g] })),
        (t[23] = s),
        (t[24] = h),
        (t[25] = g),
        (t[26] = _))
      : (_ = t[26]),
    _
  );
}
function Ot(e) {
  let t = (0, F.c)(30),
    { state: n, isDraft: r, mergeability: i, baseBranch: a, className: o } = e,
    s,
    c,
    l,
    u,
    d,
    f,
    p,
    h,
    g;
  if (t[0] !== a || t[1] !== o || t[2] !== r || t[3] !== i || t[4] !== n) {
    g = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      if (
        ((u = Et({
          state: n,
          isDraft: r,
          ...(i === void 0 ? {} : { mergeability: i }),
          ...(a === void 0 ? {} : { baseBranch: a }),
        })),
        u === null)
      ) {
        g = null;
        break bb0;
      }
      ((l = O),
        (c = m),
        t[14] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((h = (0, U.jsx)(`span`, { className: `inline-flex shrink-0` })), (t[14] = h))
          : (h = t[14]),
        (s = u.Icon),
        (d = `img`),
        (f = u.label),
        (p = j(`size-4 shrink-0`, u.toneClassName, o)));
    }
    ((t[0] = a),
      (t[1] = o),
      (t[2] = r),
      (t[3] = i),
      (t[4] = n),
      (t[5] = s),
      (t[6] = c),
      (t[7] = l),
      (t[8] = u),
      (t[9] = d),
      (t[10] = f),
      (t[11] = p),
      (t[12] = h),
      (t[13] = g));
  } else
    ((s = t[5]),
      (c = t[6]),
      (l = t[7]),
      (u = t[8]),
      (d = t[9]),
      (f = t[10]),
      (p = t[11]),
      (h = t[12]),
      (g = t[13]));
  if (g !== Symbol.for(`react.early_return_sentinel`)) return g;
  let _;
  t[15] !== s || t[16] !== d || t[17] !== f || t[18] !== p
    ? ((_ = (0, U.jsx)(s, { role: d, "aria-label": f, className: p })),
      (t[15] = s),
      (t[16] = d),
      (t[17] = f),
      (t[18] = p),
      (t[19] = _))
    : (_ = t[19]);
  let v;
  t[20] !== c || t[21] !== h || t[22] !== _
    ? ((v = (0, U.jsx)(c, { render: h, children: _ })),
      (t[20] = c),
      (t[21] = h),
      (t[22] = _),
      (t[23] = v))
    : (v = t[23]);
  let y;
  t[24] === u.label
    ? (y = t[25])
    : ((y = (0, U.jsx)(D, { children: u.label })), (t[24] = u.label), (t[25] = y));
  let b;
  return (
    t[26] !== l || t[27] !== v || t[28] !== y
      ? ((b = (0, U.jsxs)(l, { children: [v, y] })),
        (t[26] = l),
        (t[27] = v),
        (t[28] = y),
        (t[29] = b))
      : (b = t[29]),
    b
  );
}
var W = {
  pending: { label: `Running`, Icon: _, toneClassName: `text-amber-500` },
  "action-required": {
    label: `Awaiting action`,
    Icon: c,
    toneClassName: `text-amber-600 dark:text-amber-400/90`,
  },
  success: { label: `Passed`, Icon: i, toneClassName: `text-emerald-600 dark:text-emerald-300/90` },
  failure: { label: `Failed`, Icon: f, toneClassName: `text-destructive` },
  cancelled: { label: `Cancelled`, Icon: o, toneClassName: `text-muted-foreground/70` },
  skipped: { label: `Skipped`, Icon: a, toneClassName: `text-muted-foreground/70` },
  neutral: { label: `Neutral`, Icon: u, toneClassName: `text-muted-foreground/70` },
};
function kt(e) {
  return (
    e.status === `action-required` && e.url !== null && /\/actions\/runs\/\d+(?:\/|$)/u.test(e.url)
  );
}
function At(e) {
  return kt(e) ? `Awaiting approval` : W[e.status].label;
}
function jt(e) {
  let t = (0, F.c)(5),
    { status: n } = e,
    r = W[n],
    i = r.Icon,
    a;
  t[0] === r.toneClassName
    ? (a = t[1])
    : ((a = j(`size-3.5 shrink-0`, r.toneClassName)), (t[0] = r.toneClassName), (t[1] = a));
  let o;
  return (
    t[2] !== r.Icon || t[3] !== a
      ? ((o = (0, U.jsx)(i, { "aria-hidden": !0, className: a })),
        (t[2] = r.Icon),
        (t[3] = a),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
var Mt = {
  passing: { label: `All checks have passed`, Icon: i, toneClassName: W.success.toneClassName },
  failing: { label: `Some checks were not successful`, Icon: f, toneClassName: `text-destructive` },
  pending: {
    label: `Some checks haven't completed yet`,
    Icon: c,
    toneClassName: `text-amber-600 dark:text-amber-400/90`,
  },
};
function Nt(e) {
  return Mt[e];
}
function G(e) {
  if (e.length === 0) return null;
  let t = new Set(e.map((e) => e.status));
  return t.has(`failure`) || t.has(`cancelled`)
    ? `failing`
    : t.has(`pending`) || t.has(`action-required`)
      ? `pending`
      : t.has(`success`)
        ? `passing`
        : null;
}
var K = {
  approved: {
    label: `Approved`,
    Icon: i,
    toneClassName: `text-emerald-600 dark:text-emerald-300/90`,
    ringClassName: `ring-2 ring-emerald-500 dark:ring-emerald-400`,
    staleRingClassName: `ring-2 ring-[color-mix(in_srgb,var(--color-emerald-500)_35%,var(--background))] dark:ring-[color-mix(in_srgb,var(--color-emerald-400)_35%,var(--background))]`,
    fillClassName: `fill-emerald-500 dark:fill-emerald-400`,
    badgeVariant: `success`,
  },
  "changes-requested": {
    label: `Changes requested`,
    Icon: f,
    toneClassName: `text-destructive`,
    ringClassName: `ring-2 ring-destructive`,
    staleRingClassName: `ring-2 ring-[color-mix(in_srgb,var(--destructive)_35%,var(--background))]`,
    fillClassName: `fill-destructive`,
    badgeVariant: `error`,
  },
  dismissed: {
    label: `Review dismissed`,
    Icon: u,
    toneClassName: `text-muted-foreground/70`,
    ringClassName: `ring-2 ring-muted-foreground/60`,
    staleRingClassName: `ring-2 ring-[color-mix(in_srgb,var(--contrast-muted-foreground)_30%,var(--background))]`,
    fillClassName: `fill-muted-foreground`,
    badgeVariant: `outline`,
  },
};
function Pt(e) {
  return K[e].toneClassName;
}
function Ft(e, t = !1) {
  let n = K[e];
  return t ? n.staleRingClassName : n.ringClassName;
}
function It(e) {
  return `${K[e].label} earlier changes`;
}
function Lt(e) {
  let t = (0, F.c)(6),
    { outcome: n, className: r } = e,
    i = K[n],
    a = i.Icon,
    o;
  t[0] !== r || t[1] !== i.toneClassName
    ? ((o = j(`size-3.5 shrink-0`, i.toneClassName, r)),
      (t[0] = r),
      (t[1] = i.toneClassName),
      (t[2] = o))
    : (o = t[2]);
  let s;
  return (
    t[3] !== i.Icon || t[4] !== o
      ? ((s = (0, U.jsx)(a, { "aria-hidden": !0, className: o })),
        (t[3] = i.Icon),
        (t[4] = o),
        (t[5] = s))
      : (s = t[5]),
    s
  );
}
function Rt(e) {
  let t = (0, F.c)(6),
    { outcome: n, stale: r } = e,
    i = r !== void 0 && r,
    a = K[n],
    o = a.Icon,
    s = i && `opacity-50`,
    c;
  t[0] !== a.fillClassName || t[1] !== s
    ? ((c = j(`absolute -right-1 -bottom-1 size-3 text-background`, a.fillClassName, s)),
      (t[0] = a.fillClassName),
      (t[1] = s),
      (t[2] = c))
    : (c = t[2]);
  let l;
  return (
    t[3] !== a.Icon || t[4] !== c
      ? ((l = (0, U.jsx)(o, { "aria-hidden": !0, strokeWidth: 3, className: c })),
        (t[3] = a.Icon),
        (t[4] = c),
        (t[5] = l))
      : (l = t[5]),
    l
  );
}
function zt(e) {
  return K[e].label;
}
function Bt(e) {
  let t = (0, F.c)(11),
    { outcome: n, className: r } = e,
    i = K[n],
    a;
  t[0] === i.Icon
    ? (a = t[1])
    : ((a = (0, U.jsx)(i.Icon, { "aria-hidden": !0, className: `size-3 self-center` })),
      (t[0] = i.Icon),
      (t[1] = a));
  let o;
  t[2] === i.label
    ? (o = t[3])
    : ((o = (0, U.jsx)(`span`, { children: i.label })), (t[2] = i.label), (t[3] = o));
  let s;
  t[4] !== a || t[5] !== o
    ? ((s = (0, U.jsxs)(`span`, {
        className: `inline-flex items-baseline gap-1`,
        children: [a, o],
      })),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s))
    : (s = t[6]);
  let c;
  return (
    t[7] !== r || t[8] !== i.badgeVariant || t[9] !== s
      ? ((c = (0, U.jsx)(ce, { size: `sm`, variant: i.badgeVariant, className: r, children: s })),
        (t[7] = r),
        (t[8] = i.badgeVariant),
        (t[9] = s),
        (t[10] = c))
      : (c = t[10]),
    c
  );
}
function Vt(e) {
  let t = (0, F.c)(5),
    { actor: n, className: r } = e,
    i = n?.login ?? `ghost`,
    a = n?.avatarUrl ?? null,
    [o, s] = (0, H.useState)(null),
    c;
  return (
    t[0] !== a || t[1] !== r || t[2] !== o || t[3] !== i
      ? ((c =
          a === null || o === a
            ? (0, U.jsx)(`span`, {
                "aria-hidden": !0,
                className: j(
                  `flex size-4 shrink-0 items-center justify-center rounded-full bg-muted text-3xs font-medium text-muted-foreground`,
                  r,
                ),
                children: i.slice(0, 1).toUpperCase(),
              })
            : (0, U.jsx)(`img`, {
                "aria-hidden": !0,
                alt: ``,
                src: a,
                loading: `lazy`,
                className: j(`size-4 shrink-0 rounded-full bg-muted object-cover`, r),
                onError: () => s(a),
              })),
        (t[0] = a),
        (t[1] = r),
        (t[2] = o),
        (t[3] = i),
        (t[4] = c))
      : (c = t[4]),
    c
  );
}
function Ht(e) {
  let t = (0, F.c)(29),
    { actor: n, className: r, variant: i, tooltip: a, profileUrl: o } = e,
    s = i === void 0 ? `label` : i,
    c = a === void 0 || a,
    l = n?.login ?? `ghost`,
    u = s === `label` && `gap-1.5`,
    d;
  t[0] === u ? (d = t[1]) : ((d = j(`flex min-w-0 items-baseline`, u)), (t[0] = u), (t[1] = d));
  let f;
  t[2] === n
    ? (f = t[3])
    : ((f = (0, U.jsx)(Vt, { actor: n, className: `self-center` })), (t[2] = n), (t[3] = f));
  let p = s === `label` ? `truncate font-medium text-foreground` : `sr-only`,
    h;
  t[4] !== l || t[5] !== p
    ? ((h = (0, U.jsx)(`span`, { className: p, children: l })), (t[4] = l), (t[5] = p), (t[6] = h))
    : (h = t[6]);
  let g;
  t[7] !== d || t[8] !== f || t[9] !== h
    ? ((g = (0, U.jsxs)(`span`, { className: d, children: [f, h] })),
      (t[7] = d),
      (t[8] = f),
      (t[9] = h),
      (t[10] = g))
    : (g = t[10]);
  let _ = g,
    v;
  t[11] === r ? (v = t[12]) : ((v = j(`flex min-w-0 shrink`, r)), (t[11] = r), (t[12] = v));
  let y = v;
  if (!c) {
    let e;
    return (
      t[13] !== _ || t[14] !== y
        ? ((e = (0, U.jsx)(`span`, { className: y, children: _ })),
          (t[13] = _),
          (t[14] = y),
          (t[15] = e))
        : (e = t[15]),
      e
    );
  }
  let b;
  t[16] !== l || t[17] !== y || t[18] !== o
    ? ((b = o
        ? (0, U.jsx)(re, {
            className: y,
            render: (0, U.jsx)(`a`, {
              href: o,
              target: `_blank`,
              rel: `noopener noreferrer`,
              "aria-label": `Open ${l}'s profile`,
            }),
          })
        : (0, U.jsx)(`span`, { className: y })),
      (t[16] = l),
      (t[17] = y),
      (t[18] = o),
      (t[19] = b))
    : (b = t[19]);
  let x;
  t[20] !== _ || t[21] !== b
    ? ((x = (0, U.jsx)(m, { render: b, children: _ })), (t[20] = _), (t[21] = b), (t[22] = x))
    : (x = t[22]);
  let S = n?.name && n.name !== l ? `${n.name} (@${l})` : l,
    C = o ? ` · Open profile` : ``,
    w;
  t[23] !== S || t[24] !== C
    ? ((w = (0, U.jsxs)(D, { side: `top`, children: [S, C] })),
      (t[23] = S),
      (t[24] = C),
      (t[25] = w))
    : (w = t[25]);
  let T;
  return (
    t[26] !== x || t[27] !== w
      ? ((T = (0, U.jsxs)(O, { children: [x, w] })), (t[26] = x), (t[27] = w), (t[28] = T))
      : (T = t[28]),
    T
  );
}
function Ut(e) {
  let t = (0, F.c)(14),
    { additions: n, deletions: r, className: i } = e;
  if (n === 0 && r === 0) return null;
  let a;
  t[0] === i
    ? (a = t[1])
    : ((a = j(`inline-flex items-baseline gap-1 tabular-nums`, i)), (t[0] = i), (t[1] = a));
  let o;
  t[2] === n ? (o = t[3]) : ((o = V(n)), (t[2] = n), (t[3] = o));
  let s;
  t[4] === o
    ? (s = t[5])
    : ((s = (0, U.jsxs)(`span`, {
        className: `text-diff-addition-foreground`,
        children: [`+`, o],
      })),
      (t[4] = o),
      (t[5] = s));
  let c;
  t[6] === r ? (c = t[7]) : ((c = V(r)), (t[6] = r), (t[7] = c));
  let l;
  t[8] === c
    ? (l = t[9])
    : ((l = (0, U.jsxs)(`span`, { className: `text-diff-deletion`, children: [`-`, c] })),
      (t[8] = c),
      (t[9] = l));
  let u;
  return (
    t[10] !== a || t[11] !== s || t[12] !== l
      ? ((u = (0, U.jsxs)(`span`, { className: a, children: [s, l] })),
        (t[10] = a),
        (t[11] = s),
        (t[12] = l),
        (t[13] = u))
      : (u = t[13]),
    u
  );
}
function Wt(e) {
  return `separator:${(0, H.isValidElement)(e) ? String(e.key) : String(e)}`;
}
function Gt(e) {
  let t = (0, F.c)(9),
    { children: n, className: r } = e,
    i,
    a;
  if (t[0] !== n || t[1] !== r) {
    let e = H.Children.toArray(n);
    (t[4] === r
      ? (i = t[5])
      : ((i = j(`flex min-w-0 items-center gap-1.5`, r)), (t[4] = r), (t[5] = i)),
      (a = e.flatMap(Kt)),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a));
  } else ((i = t[2]), (a = t[3]));
  let o;
  return (
    t[6] !== i || t[7] !== a
      ? ((o = (0, U.jsx)(`span`, { className: i, children: a })),
        (t[6] = i),
        (t[7] = a),
        (t[8] = o))
      : (o = t[8]),
    o
  );
}
function Kt(e, t) {
  return t === 0
    ? e
    : [
        (0, U.jsx)(
          `span`,
          { "aria-hidden": !0, className: `shrink-0 text-muted-foreground/50`, children: `·` },
          Wt(e),
        ),
        e,
      ];
}
function qt(e) {
  if (e.length === 0) return `No checks reported`;
  let t = e.filter((e) => e.status === `action-required`),
    n = t.filter(kt).length,
    r = t.length - n,
    i = e.filter((e) => e.status === `failure` || e.status === `cancelled`).length,
    a = e.filter((e) => e.status === `pending`).length,
    o = e.filter((e) => e.status === `success`).length;
  return i > 0
    ? `${i} of ${e.length} failing`
    : n > 0 && r > 0
      ? `${n} ${n === 1 ? `workflow` : `workflows`} and ${r} ${r === 1 ? `check` : `checks`} awaiting action`
      : n > 0
        ? `${n} ${n === 1 ? `workflow` : `workflows`} awaiting approval`
        : r > 0
          ? `${r} ${r === 1 ? `check` : `checks`} awaiting action`
          : a > 0
            ? `${a} of ${e.length} running`
            : o === e.length
              ? `All checks passed`
              : `${o} of ${e.length} passing`;
}
var Jt = 0;
function Yt() {
  return ((Jt += 1), `pending-review-comment-${Jt}`);
}
function q(e) {
  return JSON.stringify([
    e.projectId,
    e.host?.toLowerCase() ?? null,
    e.repository.toLowerCase(),
    e.number,
  ]);
}
var J = [],
  Xt = me()((e) => ({
    drafts: {},
    summaries: {},
    addComment: (t, n) => e((e) => ({ drafts: { ...e.drafts, [t]: [...(e.drafts[t] ?? J), n] } })),
    removeComment: (t, n) =>
      e((e) => {
        let r = (e.drafts[t] ?? J).filter((e) => e.id !== n);
        if (r.length > 0) return { drafts: { ...e.drafts, [t]: r } };
        let { [t]: i, ...a } = e.drafts;
        return { drafts: a };
      }),
    removeComments: (t, n) =>
      e((e) => {
        let r = new Set(n),
          i = (e.drafts[t] ?? J).filter((e) => !r.has(e.id));
        if (i.length > 0) return { drafts: { ...e.drafts, [t]: i } };
        let { [t]: a, ...o } = e.drafts;
        return { drafts: o };
      }),
    clear: (t) =>
      e((e) => {
        let { [t]: n, ...r } = e.drafts;
        return { drafts: r };
      }),
    setSummary: (t, n) => e((e) => ({ summaries: { ...e.summaries, [t]: n } })),
    clearSummary: (t, n) =>
      e((e) => {
        if (e.summaries[t] !== n) return e;
        let { [t]: r, ...i } = e.summaries;
        return { summaries: i };
      }),
  }));
function Zt(e) {
  let t = (0, F.c)(2),
    n;
  return (
    t[0] === e ? (n = t[1]) : ((n = (t) => t.drafts[q(e)] ?? J), (t[0] = e), (t[1] = n)), Xt(n)
  );
}
var Qt = { position: 0, seen: new Set() };
function $t(e, t) {
  return `${e}:${q(t)}`;
}
var en = me()((e) => ({
  watches: {},
  pageDetailTab: null,
  progress: {},
  setProgress: (t, n) => e((e) => ({ progress: { ...e.progress, [t]: n(e.progress[t] ?? Qt) } })),
  watch: (t) =>
    e((e) => {
      let n = $t(t.environmentId, t.reference);
      return e.watches[n] === void 0 ? { watches: { ...e.watches, [n]: t } } : e;
    }),
  settle: (t) =>
    e((e) => {
      if (e.watches[t] === void 0) return e;
      let { [t]: n, ...r } = e.watches;
      return { watches: r };
    }),
  showPageDetailTab: (t, n) => e({ pageDetailTab: { key: t, tab: n } }),
}));
function tn(e, t) {
  return `${e}:${t}`;
}
function nn(e) {
  let t = (0, F.c)(2),
    n;
  return (
    t[0] === e ? (n = t[1]) : ((n = (t) => t.progress[e] ?? Qt), (t[0] = e), (t[1] = n)), en(n)
  );
}
function rn(e, t) {
  let n = Number(t.state === `merged`) - Number(e.state === `merged`);
  if (n !== 0) return n;
  let r = Date.parse(t.updatedAt) - Date.parse(e.updatedAt);
  return r === 0
    ? e.observedAt === void 0 && t.observedAt === void 0
      ? 0
      : (t.observedAt ?? -1 / 0) - (e.observedAt ?? -1 / 0)
    : r;
}
function Y(e, t) {
  return e === null ? t : t === null ? e : rn(e, t) >= 0 ? t : e;
}
function an(e, t, n, r, i) {
  return we(r, t ? Y(e, n) : Y(n, e), i);
}
function on(e) {
  return {
    provider: e.provider,
    projectId: e.projectId,
    repository: e.repository,
    number: e.number,
    title: e.title,
    url: e.url,
    state: e.state,
    isDraft: e.isDraft,
    headBranch: e.headBranch,
    baseBranch: e.baseBranch,
    updatedAt: e.updatedAt,
    ...(e.observedAt === void 0 ? {} : { observedAt: e.observedAt }),
    author: e.author,
    ...(e.reviewDecision === void 0 ? {} : { reviewDecision: e.reviewDecision }),
    ...(e.checksState === void 0 ? {} : { checksState: e.checksState }),
    mergeability: e.mergeability,
  };
}
function X(e, t) {
  return JSON.stringify([e, t.projectId, t.repository.toLowerCase(), t.number]);
}
function sn(e, t) {
  if (e === null) return t;
  if (t === null) return e;
  let n = rn(e.summary, t.summary);
  return (
    n === 0 &&
      e.summary.observedAt === void 0 &&
      t.summary.observedAt === void 0 &&
      (n = t.observedAt - e.observedAt),
    n > 0
      ? {
          ...t,
          summary: {
            ...t.summary,
            isDraft: t.summary.isDraft ?? e.summary.isDraft,
            mergeability: t.summary.mergeability ?? e.summary.mergeability,
            reviewDecision:
              t.summary.reviewDecision === void 0
                ? e.summary.reviewDecision
                : t.summary.reviewDecision,
            checksState:
              t.summary.checksState === void 0 ? e.summary.checksState : t.summary.checksState,
          },
        }
      : e
  );
}
var cn = { metadata: null, checks: null },
  ln = oe((e) => k(cn).pipe(ne(3e5), A(`web-pull-requests:observations:${e}`)));
function un(e, t) {
  let n = e.checks;
  return n === null ||
    (n.readAt !== void 0 && t.readAt !== void 0
      ? t.readAt >= n.readAt
      : t.observedAt >= n.observedAt)
    ? { ...e, checks: t }
    : e;
}
function dn(e, t) {
  let n = sn(e.metadata, t),
    r = n === e.metadata ? e : { ...e, metadata: n },
    { checksState: i } = t.summary;
  return i === void 0
    ? r
    : un(r, { checksState: i, readAt: t.summary.observedAt, observedAt: t.observedAt });
}
function fn(e) {
  let { metadata: t, checks: n } = e;
  return t === null ? null : n === null ? t.summary : { ...t.summary, checksState: n.checksState };
}
function pn(e, t, n) {
  e.modify(ln(t), (e) => {
    let t = n(e);
    return t === e ? [!1, e] : [!0, t];
  });
}
function mn(e, t, n, r) {
  pn(e, t, (e) => dn(e, { summary: n, observedAt: r }));
}
function hn() {
  if (typeof window < `u`)
    try {
      return window.localStorage;
    } catch {
      return;
    }
}
var gn = `t3.pullRequests.listScopes`,
  _n = `t3.pullRequests.listScope:`,
  vn = `t3.pullRequests.list:`,
  yn = 99,
  bn = 8,
  xn = v(ue(ae, y(ie))),
  Sn = fe(xn),
  Cn = T(xn),
  wn = fe(v(se(ae))),
  Tn = new WeakSet(),
  En = ({ projectIds: e, ...t }) => `${_n}${JSON.stringify(t)}`;
function Dn(e, t) {
  let n = null;
  try {
    n = e?.getItem(t) ?? null;
  } catch {}
  return p(Sn(n), () => ({}));
}
function On(e) {
  if (Tn.has(e)) return;
  Tn.add(e);
  let t = [];
  for (let n = 0; n < e.length; n++) {
    let r = e.key(n);
    r?.startsWith(vn) && t.push(r);
  }
  for (let n of t) e.removeItem(n);
}
function kn(e, t, n) {
  let { input: r } = t;
  if (
    e === void 0 ||
    r.query !== void 0 ||
    r.cursors !== void 0 ||
    (r.limit !== void 0 && r.limit > yn)
  )
    return;
  let i = En(r);
  try {
    On(e);
    let a = Dn(e, i),
      o = r.projectIds === void 0 ? void 0 : new Set(r.projectIds),
      s =
        o === void 0 ? [] : (a[t.environmentId]?.entries ?? []).filter((e) => !o.has(e.projectId)),
      c = Cn({
        ...a,
        [t.environmentId]: {
          ...n,
          entries: [...n.entries, ...s].slice(0, yn),
          errors: [],
          nextCursors: {},
        },
      });
    if (he(c)) return;
    let l = [i, ...p(wn(e.getItem(gn)), () => []).filter((e) => e !== i)];
    for (let t of l.slice(bn)) e.removeItem(t);
    (e.setItem(i, c.value), e.setItem(gn, JSON.stringify(l.slice(0, bn))));
  } catch {}
}
function An(e, t) {
  let n = new Map(),
    r = [];
  for (let i of t) {
    let t = En(i.input),
      a = n.get(t) ?? Dn(e, t);
    n.set(t, a);
    let o = a[i.environmentId];
    o !== void 0 && r.push([i.environmentId, o]);
  }
  let i = R(r);
  if (i === null) return null;
  let a = new Set(),
    o = i.entries.filter((e) => {
      let t = `${e.host}:${e.repository}#${e.number}`;
      return !a.has(t) && (a.add(t), !0);
    });
  return { ...i, entries: o };
}
function jn(e) {
  return An(hn(), e);
}
var Z = new Map();
function Mn({ environmentId: e, input: t }) {
  return JSON.stringify([
    e,
    t.projectId,
    t.host,
    t.expectedAccountId,
    t.allowStale,
    t.repository,
    t.number,
  ]);
}
function Nn(e, t) {
  let n = Mn(e),
    r = Z.get(n);
  return (
    r === void 0 && Z.set(n, (r = new Set())),
    r.add(t),
    () => {
      (r.delete(t), r.size === 0 && Z.delete(n));
    }
  );
}
var Q = ye(Ce, {
    acceptedEdit: ({ environmentId: e, input: t }, n, r) =>
      M(N, (i) => {
        let a = r.get(Rn(In(e, t)));
        pn(r, X(e, t), (e) => {
          let r = we(t, Y(a, fn(e)), [n]);
          return r === null ? e : { ...e, metadata: { summary: r, observedAt: i } };
        });
      }),
    filesViewed: (e, t) =>
      b(() => {
        for (let n of Z.get(Mn(e)) ?? []) n(t);
      }),
    list: ({ environmentId: e, input: t }, n, r) =>
      M(N, (i) => {
        kn(hn(), { environmentId: e, input: t }, n);
        for (let t of n.entries) mn(r, X(e, t), on(t), i);
      }),
    detail: ({ environmentId: e, input: t }, n, r) =>
      M(N, (i) => {
        (t.allowStale === !1 && De(hn(), e, t, n),
          mn(r, X(e, t), { ...n, checksState: G(n.checks) }, i));
      }),
    checks: ({ environmentId: e, input: t }, n, r) =>
      M(N, (i) => {
        n !== null &&
          pn(r, X(e, t), (e) =>
            un(e, { checksState: G(n.checks), readAt: n.observedAt, observedAt: i }),
          );
      }),
    reviewGuide: ({ environmentId: e, input: t }, n) =>
      M(N, (r) => {
        n.run?._tag === `Running` &&
          en
            .getState()
            .watch({
              environmentId: e,
              reference: t,
              title: null,
              previousGuideAt: n.guide?.generatedAt ?? null,
              previousFailedAt: null,
              since: r,
              answeredRunning: !0,
            });
      }),
  }),
  Pn = xe(Ce, Q.refreshes, ({ environmentId: e, input: t }, n, r) =>
    M(N, (i) => mn(r, X(e, t), n, i)),
  );
function Fn(e, t) {
  let n = e.snapshot?.updatedAt;
  return e.snapshot === null || n == null
    ? null
    : {
        ...e.snapshot,
        provider: (E.findByChangeRequestUrl(e.url) ?? E.get(void 0)).kind,
        projectId: t,
        repository: e.repository,
        number: e.number,
        url: e.url,
        updatedAt: n,
      };
}
function In(e, t) {
  return t.host === void 0 ? `` : `${e}:${ge({ ...t, host: t.host })}`;
}
var Ln = k((e) => {
    let t = new Map();
    for (let n of e(Te.threadShellsAtom))
      for (let e of S(n.pullRequests)) {
        let r = Fn(e, n.projectId);
        if (r === null) continue;
        let i = In(n.environmentId, e);
        t.set(i, Y(t.get(i) ?? null, r) ?? r);
      }
    return t;
  }),
  Rn = oe((e) =>
    k((t) => t(Ln).get(e) ?? null).pipe(
      w((e, t) => JSON.stringify(e) === JSON.stringify(t)),
      ne(3e5),
    ),
  );
function zn(e, t, n) {
  return e.get(ln(X(t, n))).metadata?.summary.title ?? null;
}
function Bn(e, t) {
  let n = (0, F.c)(15),
    r,
    i;
  if (n[0] !== e || n[1] !== t) {
    let a = e === null || t === null ? `none` : X(e, t);
    ((r = g), (i = ln(a)), (n[0] = e), (n[1] = t), (n[2] = r), (n[3] = i));
  } else ((r = n[2]), (i = n[3]));
  let a = r(i),
    o;
  n[4] !== e || n[5] !== t ? ((o = Se(e, t)), (n[4] = e), (n[5] = t), (n[6] = o)) : (o = n[6]);
  let s = g(o),
    c;
  n[7] !== e || n[8] !== t
    ? ((c = Rn(e === null || t === null ? `` : In(e, t))), (n[7] = e), (n[8] = t), (n[9] = c))
    : (c = n[9]);
  let l = g(c),
    u;
  return (
    n[10] !== s || n[11] !== a || n[12] !== t || n[13] !== l
      ? ((u = we(t, Y(l, fn(a)), s)),
        (n[10] = s),
        (n[11] = a),
        (n[12] = t),
        (n[13] = l),
        (n[14] = u))
      : (u = n[14]),
    u
  );
}
var Vn = ve(Ce, Q.refreshes),
  Hn = new WeakMap(),
  Un = x(de),
  Wn = x(h);
function Gn(e) {
  if (e.waiting) return;
  let t = le(te(e.cause));
  if ((!Un(t) && !Wn(t)) || t.listResult === void 0) return;
  let n = Hn.get(e.cause);
  return (
    n === void 0 && ((n = Date.now()), Hn.set(e.cause, n)), { value: t.listResult, observedAt: n }
  );
}
function $(e, t, n) {
  let r = oe((r) =>
      k((e) => {
        let i = JSON.parse(r),
          a = [],
          o = [],
          s = new Set(),
          c = null,
          l = !1;
        for (let r of i) {
          let i = e(t(r));
          ((l ||= i.waiting),
            i.waiting && s.add(r.environmentId),
            i._tag === `Failure` &&
              c === null &&
              (c = { environmentId: r.environmentId, message: Ee(i.cause) }));
          let u = ee(i, () => null);
          if ((u !== null && a.push([r.environmentId, u]), i._tag === `Success`))
            o.push([r.environmentId, i.value, i.timestamp]);
          else if (i._tag === `Failure`) {
            let e = n?.(i);
            e !== void 0 && o.push([r.environmentId, e.value, e.observedAt]);
          }
        }
        return { values: a, error: c, isPending: l, observations: o.filter(([e]) => !s.has(e)) };
      }).pipe(A(`${e}:${r}`)),
    ),
    i = k({ observations: [], values: [], error: null, isPending: !1 }).pipe(A(`${e}:empty`));
  return function (e) {
    let n = JSON.stringify(e),
      a = g(e.length === 0 ? i : r(n)),
      o = (e) => {
        let r = e ?? JSON.parse(n);
        for (let e of new Set(r.map(t))) C.refresh(e);
      };
    return { ...a, refresh: o };
  };
}
var Kn = $(`web-pull-requests:host-list`, (e) => _e(Q.list(e)), Gn),
  qn = $(`web-pull-requests:list`, Q.list, Gn),
  Jn = $(`web-pull-requests:list-stats`, Q.listStats),
  Yn = $(`web-pull-requests:filter-options`, Q.filterOptions),
  Xn = $(`web-pull-requests:turn-refreshes`, ({ environmentId: e }) =>
    Q.refreshes({ environmentId: e, input: {} }),
  );
function Zn(e) {
  let t = (0, F.c)(2),
    n;
  return (t[0] === e ? (n = t[1]) : ((n = e.map(Qn)), (t[0] = e), (t[1] = n)), Xn(n).values);
}
function Qn(e) {
  return { environmentId: e, input: {} };
}
function $n(e) {
  let t = (0, F.c)(4),
    n;
  t[0] === e
    ? (n = t[1])
    : ((n = Q.refreshes({ environmentId: e, input: {} })), (t[0] = e), (t[1] = n));
  let r = g(n),
    i;
  return (t[2] === r ? (i = t[3]) : ((i = ee(r, er)), (t[2] = r), (t[3] = i)), i);
}
function er() {
  return null;
}
function tr(e) {
  let t = (0, F.c)(8),
    n = qn(e),
    r;
  t[0] === n.values ? (r = t[1]) : ((r = R(n.values)), (t[0] = n.values), (t[1] = r));
  let i = r,
    a;
  return (
    t[2] !== i ||
    t[3] !== n.error ||
    t[4] !== n.isPending ||
    t[5] !== n.observations ||
    t[6] !== n.refresh
      ? ((a = {
          data: i,
          error: n.error,
          isPending: n.isPending,
          observations: n.observations,
          refresh: n.refresh,
        }),
        (t[2] = i),
        (t[3] = n.error),
        (t[4] = n.isPending),
        (t[5] = n.observations),
        (t[6] = n.refresh),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function nr(e) {
  let t = (0, F.c)(8),
    n = Kn(e),
    r;
  t[0] === n.values ? (r = t[1]) : ((r = R(n.values)), (t[0] = n.values), (t[1] = r));
  let i = r,
    a;
  return (
    t[2] !== i ||
    t[3] !== n.error ||
    t[4] !== n.isPending ||
    t[5] !== n.observations ||
    t[6] !== n.refresh
      ? ((a = {
          data: i,
          error: n.error,
          isPending: n.isPending,
          observations: n.observations,
          refresh: n.refresh,
        }),
        (t[2] = i),
        (t[3] = n.error),
        (t[4] = n.isPending),
        (t[5] = n.observations),
        (t[6] = n.refresh),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function rr(e) {
  let t = (0, F.c)(6),
    n = Jn(e),
    r;
  t[0] === n.values
    ? (r = t[1])
    : ((r = n.values.length === 0 ? null : n.values.flatMap(ir)), (t[0] = n.values), (t[1] = r));
  let i = r,
    a;
  return (
    t[2] !== n.isPending || t[3] !== n.refresh || t[4] !== i
      ? ((a = { stats: i, isPending: n.isPending, refresh: n.refresh }),
        (t[2] = n.isPending),
        (t[3] = n.refresh),
        (t[4] = i),
        (t[5] = a))
      : (a = t[5]),
    a
  );
}
function ir(e) {
  let [t, n] = e;
  return n.stats.map((e) => ({ ...e, environmentId: t }));
}
function ar(e) {
  let t = (0, F.c)(12),
    n = Yn(e),
    r;
  t[0] === n.values ? (r = t[1]) : ((r = n.values.flatMap(cr)), (t[0] = n.values), (t[1] = r));
  let i;
  t[2] === n.values ? (i = t[3]) : ((i = n.values.flatMap(sr)), (t[2] = n.values), (t[3] = i));
  let a;
  t[4] === n.values ? (a = t[5]) : ((a = n.values.flatMap(or)), (t[4] = n.values), (t[5] = a));
  let o;
  return (
    t[6] !== n.error || t[7] !== n.isPending || t[8] !== r || t[9] !== i || t[10] !== a
      ? ((o = { labels: r, authors: i, references: a, error: n.error, isPending: n.isPending }),
        (t[6] = n.error),
        (t[7] = n.isPending),
        (t[8] = r),
        (t[9] = i),
        (t[10] = a),
        (t[11] = o))
      : (o = t[11]),
    o
  );
}
function or(e) {
  let [, t] = e;
  return t.references;
}
function sr(e) {
  let [, t] = e;
  return t.authors;
}
function cr(e) {
  let [, t] = e;
  return t.labels;
}
export {
  We as $,
  St as A,
  zt as B,
  Zt as C,
  mt as Ct,
  jt as D,
  ut as Dt,
  Ht as E,
  gt as Et,
  Lt as F,
  qt as G,
  It as H,
  Dt as I,
  Ne as J,
  V as K,
  At as L,
  wt as M,
  Rt as N,
  Ot as O,
  dt as Ot,
  Bt as P,
  nt as Q,
  G as R,
  q as S,
  Ze as St,
  Vt as T,
  Ie as Tt,
  Pt as U,
  Ft as V,
  Tt as W,
  Ve as X,
  B as Y,
  bt as Z,
  tn as _,
  Ye as _t,
  Q as a,
  Qe as at,
  en as b,
  rt as bt,
  jn as c,
  Ge as ct,
  nr as d,
  _t as dt,
  yt as et,
  tr as f,
  Le as ft,
  Bn as g,
  Xe as gt,
  Zn as h,
  vt as ht,
  zn as i,
  He as it,
  Gt as j,
  Ut as k,
  Nn as l,
  Re as lt,
  $n as m,
  ft as mt,
  an as n,
  Be as nt,
  on as o,
  Fe as ot,
  rr as p,
  Me as pt,
  pt as q,
  Y as r,
  $e as rt,
  Vn as s,
  L as st,
  Pn as t,
  Ue as tt,
  ar as u,
  et as ut,
  $t as v,
  at as vt,
  Xt as w,
  z as wt,
  Yt as x,
  it as xt,
  nn as y,
  tt as yt,
  Nt as z,
};
