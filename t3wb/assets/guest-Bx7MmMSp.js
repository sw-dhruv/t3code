import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { t as i } from "./arrow-up-oMsD96df.js";
import { t as a } from "./paperclip-Btj-Yoin.js";
import { t as o } from "./x-CyvehhUj.js";
import {
  $D as s,
  $T as c,
  AS as l,
  Br as u,
  Cw as d,
  Dx as f,
  Gx as p,
  IC as m,
  IS as h,
  JC as g,
  KT as _,
  LS as v,
  MC as y,
  MS as b,
  NS as x,
  PS as S,
  QS as C,
  RS as w,
  Sc as T,
  Ui as ee,
  Vr as E,
  WS as D,
  XS as O,
  _C as k,
  _h as A,
  bh as j,
  bx as M,
  eO as N,
  eS as P,
  fy as F,
  jC as I,
  jS as L,
  ki as R,
  my as z,
  rO as B,
  rS as V,
  rf as te,
  sO as H,
  t as U,
  tS as W,
  vC as ne,
  wc as re,
  wg as ie,
  xE as ae,
  xc as oe,
  yC as se,
  yy as ce,
  zS as G,
} from "./utils-1Y4QGQo8.js";
import { At as K, Dt as q, gt as J, kt as le } from "./runtime-Ds8xo4oH.js";
import { $ as ue } from "./ChatMarkdown-ldom5WM6.js";
import { p as de } from "./useTheme-DPAij3VL.js";
import { Xt as fe, n as pe, o as me, t as he } from "./useTimelineFollow-CARfdaEO.js";
import { t as ge } from "./useStableCallback-B86gD7bj.js";
import { i as Y, r as X } from "./orchestration-3EKhdPNC.js";
import { S as _e, T as ve, _ as ye, b as be, h as xe, x as Se } from "./itemDetail-CvvbWehg.js";
import { t as Ce } from "./observeResize-CTGknFBf.js";
import { f as we } from "./contextPresentationRegistry-BdYV-gTB.js";
import { t as Te } from "./PierreEntryIcon-B4wdCou0.js";
import { n as Ee, o as De } from "./session-logic-BgWcAtVS.js";
import {
  Gi as Oe,
  Ki as ke,
  Tr as Ae,
  at as je,
  it as Me,
  ot as Ne,
  qi as Pe,
} from "./workbench-B-DMPZT0.js";
var Z = n(),
  Q = e(t(), 1),
  $ = e(r(), 1);
function Fe(e) {
  let t = (0, Z.c)(23),
    { itemId: n, reference: r, shareId: i } = e,
    a = we(),
    o = (0, Q.useRef)(null),
    s = (0, Q.useRef)(null),
    [c, l] = (0, Q.useState)(728),
    [u, d] = (0, Q.useState)(),
    f;
  t[0] !== n || t[1] !== i || t[2] !== a
    ? ((f = () => `${v}?${G}=${encodeURIComponent(i)}&item=${encodeURIComponent(n)}${be(a)}`),
      (t[0] = n),
      (t[1] = i),
      (t[2] = a),
      (t[3] = f))
    : (f = t[3]);
  let [p] = (0, Q.useState)(f),
    m,
    h;
  (t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = () => {
        let e = o.current;
        if (e)
          return (
            l(e.clientWidth),
            Ce(e, (e) => {
              let [t] = e;
              t && l(t.contentRect.width);
            })
          );
      }),
      (h = []),
      (t[4] = m),
      (t[5] = h))
    : ((m = t[4]), (h = t[5])),
    (0, Q.useLayoutEffect)(m, h));
  let g, _;
  (t[6] === a
    ? ((g = t[7]), (_ = t[8]))
    : ((g = () => {
        s.current?.contentWindow?.postMessage(Se(a), `*`);
      }),
      (_ = [a]),
      (t[6] = a),
      (t[7] = g),
      (t[8] = _)),
    (0, Q.useEffect)(g, _));
  let y, b;
  (t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = () => {
        let e = (e) => {
          let t = s.current;
          if (t === null || e.source !== t.contentWindow) return;
          let n = _e(e.data);
          if (n !== void 0) {
            d(n);
            return;
          }
          let r = ve(e.data);
          r !== void 0 &&
            document.activeElement === t &&
            navigator.userActivation?.isActive !== !1 &&
            (window.open(r.url, `_blank`, `noopener,noreferrer`),
            t.contentWindow?.postMessage(ye(r.id), `*`));
        };
        return (
          window.addEventListener(`message`, e), () => window.removeEventListener(`message`, e)
        );
      }),
      (b = []),
      (t[9] = y),
      (t[10] = b))
    : ((y = t[9]), (b = t[10])),
    (0, Q.useEffect)(y, b));
  let x;
  t[11] !== u || t[12] !== r || t[13] !== c
    ? ((x = xe(r, c, u)), (t[11] = u), (t[12] = r), (t[13] = c), (t[14] = x))
    : (x = t[14]);
  let S;
  t[15] === x ? (S = t[16]) : ((S = { height: x }), (t[15] = x), (t[16] = S));
  let C;
  t[17] !== r.title || t[18] !== p
    ? ((C = (0, $.jsx)(`iframe`, {
        ref: s,
        src: p,
        title: r.title,
        sandbox: `allow-scripts allow-forms allow-popups allow-downloads`,
        className: `block size-full rounded-lg border border-border`,
      })),
      (t[17] = r.title),
      (t[18] = p),
      (t[19] = C))
    : (C = t[19]);
  let w;
  return (
    t[20] !== C || t[21] !== S
      ? ((w = (0, $.jsx)(`div`, { ref: o, style: S, children: C })),
        (t[20] = C),
        (t[21] = S),
        (t[22] = w))
      : (w = t[22]),
    w
  );
}
var Ie = {
    view: null,
    projection: null,
    sequence: 0,
    partial: null,
    historyCursor: null,
    ended: !1,
    awaitingRowIds: new Set(),
  },
  Le = (e) => (e.type === `user_message` ? e.context?.guest?.guestMessageId : void 0);
function Re(e, t) {
  let n = t.messages.filter((e) => e.status === `pending`);
  return n.every((t) => e.has(t.id)) ? e : new Set([...e, ...n.map((e) => e.id)]);
}
function ze(e, t) {
  let n = t.flatMap((t) => {
    let n = Le(t);
    return n !== void 0 && e.has(n) ? [n] : [];
  });
  if (n.length === 0) return e;
  let r = new Set(e);
  for (let e of n) r.delete(e);
  return r;
}
var Be = I(m(g(ie))),
  Ve = (e) => N(Be(e));
function He(e, t) {
  switch (t.type) {
    case `history-page`:
      return e.projection === null || e.historyCursor !== t.cursor
        ? e
        : {
            ...e,
            projection: q(e.projection, t.page.items),
            awaitingRowIds: ze(
              e.awaitingRowIds,
              t.page.items.map((e) => e.item),
            ),
            historyCursor: t.page.hasMoreHistory ? t.page.nextCursor : null,
          };
    case `view`:
      return e.view !== null && e.view.shareId !== t.view.shareId
        ? { ...e, ended: !0 }
        : { ...e, view: t.view, awaitingRowIds: Re(e.awaitingRowIds, t.view) };
    case `thread`: {
      let n = t.item;
      if (n.kind === `snapshot`) {
        let t = K(n);
        return {
          ...e,
          projection: t,
          sequence: n.snapshotSequence,
          partial:
            n.hasMoreHistory === !0 || (n.historyCursor ?? null) !== null
              ? { latestLocalTurnOrdinal: n.latestLocalTurnOrdinal ?? null }
              : null,
          historyCursor: n.hasMoreHistory === !0 ? (n.historyCursor ?? null) : null,
          awaitingRowIds: ze(
            e.awaitingRowIds,
            t.visibleTurnItems.map((e) => e.item),
          ),
        };
      }
      if (n.kind === `synchronized` || n.sequence <= e.sequence) return e;
      if (n.kind === `unknown-event`) return { ...e, sequence: n.sequence };
      let r =
          le(
            e.projection,
            n.event,
            e.partial === null ? void 0 : { partialTimeline: !0, ...e.partial },
          ) ?? e.projection,
        i = n.event.type === `turn-item.updated` ? n.event.payload : null,
        a = e.partial?.latestLocalTurnOrdinal ?? null;
      return {
        ...e,
        projection: r,
        sequence: n.sequence,
        partial:
          e.partial !== null && i !== null && (a === null || i.ordinal > a)
            ? { latestLocalTurnOrdinal: i.ordinal }
            : e.partial,
        awaitingRowIds: i === null ? e.awaitingRowIds : ze(e.awaitingRowIds, [i]),
      };
    }
    case `ended`:
      return { ...e, ended: !0 };
  }
}
function Ue(e, t, n) {
  let r = new Set(t.flatMap((e) => Le(e.item) ?? []));
  return e
    .filter((e) => !r.has(e.id) && (e.status === `pending` || n.has(e.id)))
    .toSorted((e, t) => e.submittedAt.localeCompare(t.submittedAt));
}
function We(e, t) {
  let n = Math.floor((Date.parse(e) - t) / 6e4);
  return n <= 0 ? `Expired` : n >= 60 ? `${Math.floor(n / 60)}h left` : `${n}m left`;
}
function Ge(e) {
  let [t, n] = e.split(`.`);
  return t && n ? t : null;
}
var Ke = (e, t) => `${l}?${G}=${encodeURIComponent(e)}&id=${encodeURIComponent(t)}`,
  qe = (e, t) => `${S}?${G}=${encodeURIComponent(e)}&path=${encodeURIComponent(t)}`;
function Je(e) {
  return e.length > 4
    ? `Attach up to 4 files to a message.`
    : e.reduce((e, t) => e + t.size, 0) > 10485760
      ? `Attached files can total up to 10 MB per message.`
      : e.some((e) => e.size === 0 || (e.type.toLowerCase().startsWith(`image/`) && !D(e.type)))
        ? `This file cannot be attached. Images must be PNG, JPEG, GIF, or WebP.`
        : null;
}
function Ye(e) {
  let t = null,
    n = new Map();
  return (r) => (
    r === t ||
      ((t = r),
      (n = new Map(
        r.flatMap(({ item: t }) =>
          t.type === `user_message` ? t.attachments.map((t) => [t.id, Ke(e, t.id)]) : [],
        ),
      ))),
    n
  );
}
var Xe = class extends se()(`GuestItemReadError`, { message: k }) {},
  Ze = y(g(z)),
  Qe = I(m(F)),
  $e = (e, t, n) => `${e}?${G}=${encodeURIComponent(t)}&item=${encodeURIComponent(n)}`;
async function et(e, t) {
  let n = await fetch($e(x, e, t));
  if (n.status === 403) return { item: null };
  if (!n.ok) throw Error(`Guest item request failed with ${n.status}.`);
  return Ze(await n.json());
}
var tt = A((e) => {
    let [t, n] = JSON.parse(e);
    return j(
      c({ try: () => et(t, n), catch: () => new Xe({ message: `Could not load this item.` }) }),
    );
  }),
  nt = A((e) => {
    let [t, n] = JSON.parse(e),
      r = M((e) =>
        d(
          _(() => {
            let r = new EventSource($e(L, t, n));
            return (
              r.addEventListener(`message`, (t) => {
                let n = Qe(t.data);
                B(n) || (V(e, n.value), n.value.running || (r.close(), P(e)));
              }),
              r.addEventListener(`error`, () => {
                r.readyState === EventSource.CLOSED &&
                  W(e, ae(new Xe({ message: `Output is no longer available.` })));
              }),
              r
            );
          }),
          (e) => _(() => e.close()),
        ),
      );
    return j(
      r.pipe(
        p(() => X, Y),
        f((e) => e !== X),
      ),
    );
  }),
  rt = (e) => ({
    detail: ({ itemId: t, revision: n }) => tt(JSON.stringify([e, t, n])),
    commandOutput: ({ itemId: t }) => nt(JSON.stringify([e, t])),
  }),
  it = null,
  at = `t3:guest-awaiting-rows`;
function ot() {
  try {
    let e = JSON.parse(sessionStorage.getItem(at) ?? `[]`);
    return new Set(
      Array.isArray(e) ? e.filter((e) => typeof e == `string`).map((e) => C.make(e)) : [],
    );
  } catch {
    return new Set();
  }
}
function st(e) {
  try {
    sessionStorage.setItem(at, JSON.stringify([...e].slice(-50)));
  } catch {}
}
function ct() {
  if (it === null) {
    let e = ``;
    try {
      e = decodeURIComponent(window.location.hash.slice(1)).trim();
    } catch {}
    let t = e === `` ? new URLSearchParams(window.location.search).get(G) : Ge(e);
    (window.history.replaceState(
      window.history.state,
      ``,
      t === null
        ? window.location.pathname
        : `${window.location.pathname}?${G}=${encodeURIComponent(t)}`,
    ),
      (it = { credential: e === `` ? null : e, shareId: t }));
  }
  return it;
}
var lt = I(ne({ message: k })),
  ut = I(g(ce));
async function dt(e, t) {
  let n = `Could not load earlier turns. Try again.`;
  try {
    let r = await fetch(`${b}?${G}=${encodeURIComponent(e)}&cursor=${encodeURIComponent(t)}`),
      i = await r.json().catch(() => null);
    return r.ok ? s(ut(i), () => n) : H(lt(i), { onNone: () => n, onSome: ({ message: e }) => e });
  } catch {
    return `Could not reach the server.`;
  }
}
async function ft(e, t) {
  try {
    let n = await fetch(
      `${w}/${e}`,
      t instanceof FormData
        ? { method: `POST`, body: t }
        : {
            method: `POST`,
            headers: { "content-type": `application/json` },
            body: JSON.stringify(t),
          },
    );
    if (n.ok) return null;
    let r = await n.json().catch(() => null);
    return H(lt(r), {
      onNone: () => `Something went wrong. Try again.`,
      onSome: ({ message: e }) => e,
    });
  } catch {
    return `Could not reach the server.`;
  }
}
var pt = { pending: `Waiting for approval`, sent: `Sent`, dismissed: `Not sent` },
  mt = `chat-content-lane px-4`;
function ht() {
  let e = (0, Z.c)(9),
    [t] = (0, Q.useState)(ct),
    { credential: n, shareId: r } = t,
    [i, a] = (0, Q.useState)(r === null ? `none` : `checking`),
    o,
    s;
  (e[0] !== n || e[1] !== r
    ? ((o = () => {
        if (r === null) return;
        let e = !0;
        return (
          fetch(`${w}/session?${G}=${encodeURIComponent(r)}`)
            .then(
              (e) => (e.ok ? `session` : n === null ? `none` : `name`),
              () => (n === null ? `session` : `name`),
            )
            .then((t) => {
              e && a(t);
            }),
          () => {
            e = !1;
          }
        );
      }),
      (s = [n, r]),
      (e[0] = n),
      (e[1] = r),
      (e[2] = o),
      (e[3] = s))
    : ((o = e[2]), (s = e[3])),
    (0, Q.useEffect)(o, s));
  let c;
  (e[4] === Symbol.for(`react.memo_cache_sentinel`) ? ((c = []), (e[4] = c)) : (c = e[4]),
    (0, Q.useEffect)(gt, c));
  let l;
  return (
    e[5] !== i || e[6] !== n || e[7] !== r
      ? ((l = (0, $.jsx)(`div`, {
          className: `flex h-dvh flex-col bg-background text-foreground`,
          children:
            i === `checking`
              ? (0, $.jsx)(bt, { title: `Connecting...` })
              : i === `name` && n !== null
                ? (0, $.jsx)(xt, {
                    credential: n,
                    onJoined: () => {
                      ((it = { credential: null, shareId: r }), a(`session`));
                    },
                  })
                : i === `session` && r !== null
                  ? (0, $.jsx)(vt, { shareId: r })
                  : (0, $.jsx)(bt, {
                      title: `This link has ended or is not valid`,
                      detail: `Ask the owner for a new link. Each link works in one browser.`,
                    }),
        })),
        (e[5] = i),
        (e[6] = n),
        (e[7] = r),
        (e[8] = l))
      : (l = e[8]),
    l
  );
}
function gt() {
  let e = _t;
  return (
    window.addEventListener(`hashchange`, e), () => window.removeEventListener(`hashchange`, e)
  );
}
function _t() {
  window.location.hash !== `` && window.location.reload();
}
function vt(e) {
  let t = (0, Z.c)(27),
    { shareId: n } = e,
    [r, i] = (0, Q.useReducer)(He, null, yt),
    a,
    o;
  (t[0] === r.awaitingRowIds
    ? ((a = t[1]), (o = t[2]))
    : ((a = () => st(r.awaitingRowIds)),
      (o = [r.awaitingRowIds]),
      (t[0] = r.awaitingRowIds),
      (t[1] = a),
      (t[2] = o)),
    (0, Q.useEffect)(a, o));
  let [s, c] = (0, Q.useState)(!1),
    [l, u] = (0, Q.useState)(null),
    d = r.historyCursor,
    f = l?.cursor === d ? l : null,
    p = f !== null && f.error === null,
    m = f?.error ?? null,
    h;
  t[3] !== d || t[4] !== p || t[5] !== n
    ? ((h = async () => {
        if (d === null || p) return;
        u({ cursor: d, error: null });
        let e = await dt(n, d);
        typeof e == `string`
          ? u({ cursor: d, error: e })
          : i({ type: `history-page`, cursor: d, page: e });
      }),
      (t[3] = d),
      (t[4] = p),
      (t[5] = n),
      (t[6] = h))
    : (h = t[6]);
  let g = h,
    _;
  t[7] !== d || t[8] !== m || t[9] !== g || t[10] !== p
    ? ((_ =
        d === null
          ? void 0
          : { hasMoreHistory: !0, loading: p, error: m, onLoadEarlier: () => void g() }),
      (t[7] = d),
      (t[8] = m),
      (t[9] = g),
      (t[10] = p),
      (t[11] = _))
    : (_ = t[11]);
  let v = _,
    y,
    b;
  (t[12] === r.view
    ? ((y = t[13]), (b = t[14]))
    : ((y = () => {
        r.view && (document.title = r.view.title);
      }),
      (b = [r.view]),
      (t[12] = r.view),
      (t[13] = y),
      (t[14] = b)),
    (0, Q.useEffect)(y, b));
  let x, S;
  if (
    (t[15] === n
      ? ((x = t[16]), (S = t[17]))
      : ((x = () => {
          let e = new EventSource(`${w}/stream?${G}=${encodeURIComponent(n)}`);
          return (
            e.addEventListener(`message`, (t) => {
              let n = Ve(t.data);
              n !== null && (i(n), n.type === `ended` && e.close());
            }),
            e.addEventListener(`error`, () => {
              e.readyState === EventSource.CLOSED && c(!0);
            }),
            () => e.close()
          );
        }),
        (S = [n]),
        (t[15] = n),
        (t[16] = x),
        (t[17] = S)),
    (0, Q.useEffect)(x, S),
    r.ended || (s && r.view !== null))
  ) {
    let e;
    return (
      t[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(bt, {
            title: `This link has ended`,
            detail: `The owner stopped sharing this thread.`,
          })),
          (t[18] = e))
        : (e = t[18]),
      e
    );
  }
  if (r.view !== null) {
    if (r.projection === null) {
      let e;
      return (
        t[19] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(bt, { title: `Connecting...` })), (t[19] = e))
          : (e = t[19]),
        e
      );
    }
    let e;
    return (
      t[20] !== v || t[21] !== r.awaitingRowIds || t[22] !== r.projection || t[23] !== r.view
        ? ((e = (0, $.jsx)(Et, {
            view: r.view,
            projection: r.projection,
            awaitingRowIds: r.awaitingRowIds,
            historyControls: v,
          })),
          (t[20] = v),
          (t[21] = r.awaitingRowIds),
          (t[22] = r.projection),
          (t[23] = r.view),
          (t[24] = e))
        : (e = t[24]),
      e
    );
  }
  if (!s) {
    let e;
    return (
      t[25] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(bt, { title: `Connecting...` })), (t[25] = e))
        : (e = t[25]),
      e
    );
  }
  let C;
  return (
    t[26] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((C = (0, $.jsx)(bt, {
          title: `This link has ended or is not valid`,
          detail: `Ask the owner for a new link. Each link works in one browser.`,
        })),
        (t[26] = C))
      : (C = t[26]),
    C
  );
}
function yt() {
  return { ...Ie, awaitingRowIds: ot() };
}
function bt(e) {
  let t = (0, Z.c)(7),
    { title: n, detail: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, $.jsx)(`p`, { className: `text-sm font-medium`, children: n })),
      (t[0] = n),
      (t[1] = i));
  let a;
  t[2] === r
    ? (a = t[3])
    : ((a = r
        ? (0, $.jsx)(`p`, { className: `text-xs text-muted-foreground`, children: r })
        : null),
      (t[2] = r),
      (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, $.jsxs)(`div`, {
          className: `m-auto flex max-w-sm flex-col gap-1 p-6 text-center`,
          children: [i, a],
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function xt(e) {
  let t = (0, Z.c)(22),
    { credential: n, onJoined: r } = e,
    [i, a] = (0, Q.useState)(``),
    [o, s] = (0, Q.useState)(!1),
    [c, l] = (0, Q.useState)(null),
    u;
  t[0] !== n || t[1] !== i || t[2] !== r || t[3] !== o
    ? ((u = async (e) => {
        e.preventDefault();
        let t = i.trim();
        if (t === `` || o) return;
        s(!0);
        let a = await ft(`redeem`, { credential: n, name: t });
        (s(!1), a === null ? r() : l(a));
      }),
      (t[0] = n),
      (t[1] = i),
      (t[2] = r),
      (t[3] = o),
      (t[4] = u))
    : (u = t[4]);
  let d = u,
    f;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, $.jsx)(`h1`, {
        className: `text-base font-medium`,
        children: `Join a shared thread`,
      })),
      (t[5] = f))
    : (f = t[5]);
  let p;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (e) => a(e.target.value)), (t[6] = p))
    : (p = t[6]);
  let m;
  t[7] === i
    ? (m = t[8])
    : ((m = (0, $.jsxs)(`label`, {
        className: `flex flex-col gap-1.5 text-sm`,
        htmlFor: `guest-name`,
        children: [
          `Your name`,
          (0, $.jsx)(R, {
            id: `guest-name`,
            autoFocus: !0,
            autoComplete: `name`,
            maxLength: 40,
            value: i,
            onChange: p,
          }),
        ],
      })),
      (t[7] = i),
      (t[8] = m));
  let h;
  t[9] === c
    ? (h = t[10])
    : ((h =
        c === null
          ? null
          : (0, $.jsx)(`p`, { role: `alert`, className: `text-sm text-destructive`, children: c })),
      (t[9] = c),
      (t[10] = h));
  let g;
  t[11] !== i || t[12] !== o
    ? ((g = o || i.trim() === ``), (t[11] = i), (t[12] = o), (t[13] = g))
    : (g = t[13]);
  let _;
  t[14] === g
    ? (_ = t[15])
    : ((_ = (0, $.jsx)(ee, { type: `submit`, disabled: g, children: `Join` })),
      (t[14] = g),
      (t[15] = _));
  let v;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, $.jsx)(`p`, {
        className: `text-xs text-muted-foreground`,
        children: `The owner sees your name and approves each message before the agent gets it.`,
      })),
      (t[16] = v))
    : (v = t[16]);
  let y;
  return (
    t[17] !== d || t[18] !== m || t[19] !== h || t[20] !== _
      ? ((y = (0, $.jsxs)(`form`, {
          className: `m-auto flex w-full max-w-xs flex-col gap-3 p-6`,
          onSubmit: d,
          children: [f, m, h, _, v],
        })),
        (t[17] = d),
        (t[18] = m),
        (t[19] = h),
        (t[20] = _),
        (t[21] = y))
      : (y = t[21]),
    y
  );
}
var St = O.make(`guest`),
  Ct = [],
  wt = [],
  Tt = () => {};
function Et(e) {
  let t = (0, Z.c)(75),
    { view: n, projection: r, awaitingRowIds: i, historyControls: a } = e,
    { shareId: o, title: s, expiresAt: c, messages: l, model: u } = n,
    d = `guest-${o}`,
    f = (0, Q.useRef)(null),
    { resolvedTheme: p } = de(),
    [m] = (0, Q.useState)(Dt),
    h = m(r),
    g;
  t[0] === o ? (g = t[1]) : ((g = () => Ye(o)), (t[0] = o), (t[1] = g));
  let [_] = (0, Q.useState)(g),
    v;
  t[2] === o ? (v = t[3]) : ((v = () => rt(o)), (t[2] = o), (t[3] = v));
  let [y] = (0, Q.useState)(v),
    b = _(h),
    x = me(d, {
      visibleTurnItems: h,
      optimisticMessages: wt,
      attachmentUrlById: b,
      attempts: r.attempts,
      nodes: r.nodes,
      plans: r.plans,
    }),
    S;
  t[4] === o ? (S = t[5]) : ((S = (e) => At(Ke(o, e.id))), (t[4] = o), (t[5] = S));
  let C = ge(S),
    w;
  t[6] === o ? (w = t[7]) : ((w = (e) => qe(o, e)), (t[6] = o), (t[7] = w));
  let ee = ge(w),
    E,
    D,
    O,
    k;
  if (t[8] !== r) {
    ((E = T(r)), (O = re(r)));
    let e = oe(r);
    ((D = De(O) === `running` || e !== null),
      (k = Ee(E, O, null) ?? e),
      (t[8] = r),
      (t[9] = E),
      (t[10] = D),
      (t[11] = O),
      (t[12] = k));
  } else ((E = t[9]), (D = t[10]), (O = t[11]), (k = t[12]));
  let A = k,
    j = O?.activeRunId ?? null,
    M;
  t[13] !== E || t[14] !== x || t[15] !== j || t[16] !== d
    ? ((M = {
        legendListRef: f,
        composerTimelineInset: 0,
        routeThreadKey: d,
        activeThreadKey: d,
        isServerThread: !1,
        serverProjection: null,
        threadStatus: `live`,
        activeActivityRun: E,
        activeRunningTurnId: j,
        timelineEntries: x,
        timelineAnchorMessageId: null,
        setTimelineAnchor: Tt,
      }),
      (t[13] = E),
      (t[14] = x),
      (t[15] = j),
      (t[16] = d),
      (t[17] = M))
    : (M = t[17]);
  let N = he(M),
    P;
  t[18] === o
    ? (P = t[19])
    : ((P = (e) => (0, $.jsx)(Fe, { itemId: e.id, reference: e.htmlRender, shareId: o })),
      (t[18] = o),
      (t[19] = P));
  let F = ge(P),
    I = Ue(l, h, i),
    L;
  t[20] === s
    ? (L = t[21])
    : ((L = (0, $.jsx)(`h1`, {
        className: `min-w-0 flex-1 truncate text-sm font-medium`,
        children: s,
      })),
      (t[20] = s),
      (t[21] = L));
  let R;
  t[22] === c ? (R = t[23]) : ((R = (0, $.jsx)(Ot, { expiresAt: c })), (t[22] = c), (t[23] = R));
  let z;
  t[24] !== R || t[25] !== L
    ? ((z = (0, $.jsxs)(`header`, {
        className: `flex shrink-0 items-center gap-3 border-b border-border px-4 py-2.5`,
        children: [L, R],
      })),
      (t[24] = R),
      (t[25] = L),
      (t[26] = z))
    : (z = t[26]);
  let B = ue,
    V = pe,
    te = Ct,
    H = Tt,
    W = Tt,
    ne = jt,
    ie = St,
    ae = Tt,
    se = Tt,
    ce =
      I.length === 0
        ? null
        : (0, $.jsx)(`ol`, {
            className: `chat-content-lane flex flex-col gap-4 pb-4`,
            children: I.map((e) =>
              (0, $.jsx)(`li`, { children: (0, $.jsx)(Mt, { shareId: o, message: e }) }, e.id),
            ),
          }),
    G;
  t[27] !== V ||
  t[28] !== E ||
  t[29] !== x ||
  t[30] !== N.attachTimelineViewport ||
  t[31] !== N.onIsAtEndChangeStable ||
  t[32] !== N.onTimelineFooterGrowStable ||
  t[33] !== N.timelineLiveFollowEnabled ||
  t[34] !== a ||
  t[35] !== D ||
  t[36] !== C ||
  t[37] !== r.runs ||
  t[38] !== F ||
  t[39] !== p ||
  t[40] !== j ||
  t[41] !== te ||
  t[42] !== H ||
  t[43] !== W ||
  t[44] !== ne ||
  t[45] !== ie ||
  t[46] !== void 0 ||
  t[47] !== void 0 ||
  t[48] !== ae ||
  t[49] !== se ||
  t[50] !== ce ||
  t[51] !== d ||
  t[52] !== y ||
  t[53] !== A
    ? ((G = (0, $.jsx)(V, {
        listRef: f,
        timelineEntries: x,
        isWorking: D,
        activeTurnStartedAt: A,
        latestRun: E,
        runningRunId: j,
        turnDiffSummaries: te,
        runs: r.runs,
        routeThreadKey: d,
        onOpenThread: H,
        supportsConversationRollback: !1,
        onRevertToTurnCount: W,
        isRevertingCheckpoint: !1,
        onImageExpand: ne,
        onFileOpen: C,
        onFileDownload: C,
        renderHtmlRender: F,
        turnItemSource: y,
        historyControls: a,
        activeThreadEnvironmentId: ie,
        markdownCwd: void 0,
        resolvedTheme: p,
        timestampFormat: `locale`,
        workspaceRoot: void 0,
        anchorMessageId: null,
        onAnchorReady: ae,
        onAnchorSizeChanged: se,
        contentInsetEndAdjustment: 0,
        emptyPlaceholderInset: 0,
        liveFollowEnabled: N.timelineLiveFollowEnabled,
        onIsAtEndChange: N.onIsAtEndChangeStable,
        onViewportAttach: N.attachTimelineViewport,
        onFooterGrow: N.onTimelineFooterGrowStable,
        footer: ce,
      })),
      (t[27] = V),
      (t[28] = E),
      (t[29] = x),
      (t[30] = N.attachTimelineViewport),
      (t[31] = N.onIsAtEndChangeStable),
      (t[32] = N.onTimelineFooterGrowStable),
      (t[33] = N.timelineLiveFollowEnabled),
      (t[34] = a),
      (t[35] = D),
      (t[36] = C),
      (t[37] = r.runs),
      (t[38] = F),
      (t[39] = p),
      (t[40] = j),
      (t[41] = te),
      (t[42] = H),
      (t[43] = W),
      (t[44] = ne),
      (t[45] = ie),
      (t[46] = void 0),
      (t[47] = void 0),
      (t[48] = ae),
      (t[49] = se),
      (t[50] = ce),
      (t[51] = d),
      (t[52] = y),
      (t[53] = A),
      (t[54] = G))
    : (G = t[54]);
  let K;
  t[55] !== B || t[56] !== ee || t[57] !== G
    ? ((K = (0, $.jsx)(B, { value: ee, children: G })),
      (t[55] = B),
      (t[56] = ee),
      (t[57] = G),
      (t[58] = K))
    : (K = t[58]);
  let q;
  t[59] === N
    ? (q = t[60])
    : ((q = N.showScrollToBottom
        ? (0, $.jsx)(fe, { summary: null, bottom: 4, onScrollToEnd: () => N.scrollToEnd(!0) })
        : null),
      (t[59] = N),
      (t[60] = q));
  let J;
  t[61] !== K || t[62] !== q
    ? ((J = (0, $.jsxs)(`div`, { className: `relative min-h-0 flex-1`, children: [K, q] })),
      (t[61] = K),
      (t[62] = q),
      (t[63] = J))
    : (J = t[63]);
  let le;
  t[64] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((le = U(mt, `shrink-0 pb-4`)), (t[64] = le))
    : (le = t[64]);
  let Y;
  t[65] === N ? (Y = t[66]) : ((Y = () => N.scrollToEnd(!0)), (t[65] = N), (t[66] = Y));
  let X;
  t[67] !== u || t[68] !== o || t[69] !== Y
    ? ((X = (0, $.jsx)(`div`, {
        className: le,
        children: (0, $.jsx)(Ft, { shareId: o, model: u, onSent: Y }),
      })),
      (t[67] = u),
      (t[68] = o),
      (t[69] = Y),
      (t[70] = X))
    : (X = t[70]);
  let _e;
  return (
    t[71] !== z || t[72] !== J || t[73] !== X
      ? ((_e = (0, $.jsxs)($.Fragment, { children: [z, J, X] })),
        (t[71] = z),
        (t[72] = J),
        (t[73] = X),
        (t[74] = _e))
      : (_e = t[74]),
    _e
  );
}
function Dt() {
  return J();
}
function Ot(e) {
  let t = (0, Z.c)(5),
    { expiresAt: n } = e,
    r = Ae(),
    i;
  t[0] !== n || t[1] !== r
    ? ((i = We(n, Date.parse(`${r}Z`))), (t[0] = n), (t[1] = r), (t[2] = i))
    : (i = t[2]);
  let a;
  return (
    t[3] === i
      ? (a = t[4])
      : ((a = (0, $.jsx)(`span`, {
          className: `shrink-0 text-xs text-muted-foreground tabular-nums`,
          children: i,
        })),
        (t[3] = i),
        (t[4] = a)),
    a
  );
}
var kt = `flex min-w-0 max-w-[80%] flex-col gap-2 rounded-2xl p-3 text-sm whitespace-pre-wrap [overflow-wrap:anywhere]`,
  At = (e) => window.open(e, `_blank`, `noopener,noreferrer`),
  jt = (e) => {
    let t = e.images[e.index]?.src;
    t && At(t);
  };
function Mt(e) {
  let t = (0, Z.c)(31),
    { shareId: n, message: r } = e,
    i = r.status !== `dismissed`,
    a;
  t[0] === n ? (a = t[1]) : ((a = (e) => Ke(n, e.id)), (t[0] = n), (t[1] = a));
  let o = a,
    s;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, $.jsx)(Me, { name: `You` })), (t[2] = s))
    : (s = t[2]);
  let c;
  t[3] === r.status
    ? (c = t[4])
    : ((c = U(
        kt,
        je(r.status !== `sent`),
        r.status === `dismissed` ? `text-muted-foreground` : `text-message-foreground`,
      )),
      (t[3] = r.status),
      (t[4] = c));
  let l;
  t[5] === r.attachments
    ? (l = t[6])
    : ((l = r.attachments ?? []), (t[5] = r.attachments), (t[6] = l));
  let u;
  t[7] !== i || t[8] !== o
    ? ((u = (e) => (i ? o(e) : void 0)), (t[7] = i), (t[8] = o), (t[9] = u))
    : (u = t[9]);
  let d;
  t[10] === o ? (d = t[11]) : ((d = (e) => At(o(e))), (t[10] = o), (t[11] = d));
  let f;
  t[12] !== i || t[13] !== o
    ? ((f = i ? { fileHref: o } : {}), (t[12] = i), (t[13] = o), (t[14] = f))
    : (f = t[14]);
  let p;
  t[15] !== l || t[16] !== u || t[17] !== d || t[18] !== f
    ? ((p = (0, $.jsx)(Ne, { attachments: l, imageUrl: u, onOpenImage: d, ...f })),
      (t[15] = l),
      (t[16] = u),
      (t[17] = d),
      (t[18] = f),
      (t[19] = p))
    : (p = t[19]);
  let m;
  t[20] === r.text
    ? (m = t[21])
    : ((m = r.text ? (0, $.jsx)(`span`, { children: r.text }) : null),
      (t[20] = r.text),
      (t[21] = m));
  let h;
  t[22] !== c || t[23] !== p || t[24] !== m
    ? ((h = (0, $.jsxs)(`div`, { className: c, children: [p, m] })),
      (t[22] = c),
      (t[23] = p),
      (t[24] = m),
      (t[25] = h))
    : (h = t[25]);
  let g = pt[r.status],
    _;
  t[26] === g
    ? (_ = t[27])
    : ((_ = (0, $.jsx)(`p`, { className: `me-1 text-2xs text-muted-foreground`, children: g })),
      (t[26] = g),
      (t[27] = _));
  let v;
  return (
    t[28] !== h || t[29] !== _
      ? ((v = (0, $.jsxs)(`div`, {
          className: `flex flex-col items-end gap-1`,
          children: [s, h, _],
        })),
        (t[28] = h),
        (t[29] = _),
        (t[30] = v))
      : (v = t[30]),
    v
  );
}
function Nt(e) {
  let t = (0, Z.c)(14),
    { model: n } = e,
    r;
  t[0] === n ? (r = t[1]) : ((r = ke({ slug: n.name, ...n }, n.driver)), (t[0] = n), (t[1] = r));
  let i = r,
    a;
  t[2] === n ? (a = t[3]) : ((a = Oe({ slug: n.name, ...n })), (t[2] = n), (t[3] = a));
  let o = a,
    s;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, $.jsx)(`span`, {})), (t[4] = s))
    : (s = t[4]);
  let c = `Model: ${o}`,
    l;
  t[5] !== i || t[6] !== n.driver
    ? ((l =
        n.driver === null
          ? null
          : (0, $.jsx)(Pe, {
              driverKind: n.driver,
              displayName: i,
              className: `size-4`,
              iconClassName: `size-4`,
            })),
      (t[5] = i),
      (t[6] = n.driver),
      (t[7] = l))
    : (l = t[7]);
  let d;
  t[8] === i
    ? (d = t[9])
    : ((d = (0, $.jsx)(`span`, {
        className: `min-w-0 truncate`,
        "data-chat-provider-model-picker-label": `true`,
        children: i,
      })),
      (t[8] = i),
      (t[9] = d));
  let f;
  return (
    t[10] !== c || t[11] !== l || t[12] !== d
      ? ((f = (0, $.jsxs)(u, {
          render: s,
          "aria-label": c,
          className: `pointer-events-none min-w-0 shrink`,
          children: [l, d],
        })),
        (t[10] = c),
        (t[11] = l),
        (t[12] = d),
        (t[13] = f))
      : (f = t[13]),
    f
  );
}
function Pt(e) {
  let t = (0, Z.c)(5),
    { file: n } = e,
    r;
  t[0] === n
    ? (r = t[1])
    : ((r = (e) => {
        if (!e) return;
        let t = URL.createObjectURL(n);
        return ((e.src = t), () => URL.revokeObjectURL(t));
      }),
      (t[0] = n),
      (t[1] = r));
  let i;
  return (
    t[2] !== n.name || t[3] !== r
      ? ((i = (0, $.jsx)(`img`, { alt: n.name, className: `size-full object-cover`, ref: r })),
        (t[2] = n.name),
        (t[3] = r),
        (t[4] = i))
      : (i = t[4]),
    i
  );
}
function Ft(e) {
  let t = (0, Z.c)(50),
    { shareId: n, model: r, onSent: s } = e,
    [c, l] = (0, Q.useState)(``),
    d;
  t[0] === Symbol.for(`react.memo_cache_sentinel`) ? ((d = []), (t[0] = d)) : (d = t[0]);
  let [f, p] = (0, Q.useState)(d),
    [m, g] = (0, Q.useState)(!1),
    [_, v] = (0, Q.useState)(null),
    y = (0, Q.useRef)(null),
    b = (0, Q.useRef)(0),
    { resolvedTheme: x } = de(),
    S;
  t[1] === f
    ? (S = t[2])
    : ((S = (e) => {
        if (e.length === 0) return;
        let t = [
            ...f,
            ...e.map((e) => ((b.current += 1), { key: `staged-${b.current}`, file: e })),
          ],
          n = Je(t.map(Rt));
        (v(n), n === null && p(t));
      }),
      (t[1] = f),
      (t[2] = S));
  let C = S,
    w;
  t[3] !== f || t[4] !== s || t[5] !== m || t[6] !== n || t[7] !== c
    ? ((w = async () => {
        let e = c.trim();
        if ((e === `` && f.length === 0) || m) return;
        g(!0);
        let t = f,
          r = new FormData();
        (r.append(`shareId`, n), r.append(`text`, e));
        for (let e of t) r.append(`file`, e.file, e.file.name);
        let i = await ft(`messages?${G}=${encodeURIComponent(n)}`, r);
        (g(!1),
          v(i),
          i === null &&
            (s(), l((t) => (t.trim() === e ? `` : t)), p((e) => e.filter((e) => !t.includes(e)))));
      }),
      (t[3] = f),
      (t[4] = s),
      (t[5] = m),
      (t[6] = n),
      (t[7] = c),
      (t[8] = w))
    : (w = t[8]);
  let T = w,
    D;
  t[9] === T
    ? (D = t[10])
    : ((D = (e) => {
        e.key === `Enter` && !e.shiftKey && !e.nativeEvent.isComposing && (e.preventDefault(), T());
      }),
      (t[9] = T),
      (t[10] = D));
  let O = D,
    k;
  t[11] === C
    ? (k = t[12])
    : ((k = (e) => {
        let t = Array.from(e.clipboardData.files),
          n = t.some(Lt);
        t.length === 0 ||
          (!n && e.clipboardData.getData(`text/plain`) !== ``) ||
          (e.preventDefault(), C(t));
      }),
      (t[11] = C),
      (t[12] = k));
  let A = k,
    j;
  t[13] === T
    ? (j = t[14])
    : ((j = (e) => {
        (e.preventDefault(), T());
      }),
      (t[13] = T),
      (t[14] = j));
  let M;
  t[15] === C
    ? (M = t[16])
    : ((M = (e) => {
        e.dataTransfer.files.length !== 0 &&
          (e.preventDefault(), C(Array.from(e.dataTransfer.files)));
      }),
      (t[15] = C),
      (t[16] = M));
  let N;
  t[17] !== f || t[18] !== x
    ? ((N =
        f.length > 0
          ? (0, $.jsx)(`ul`, {
              className: `flex flex-wrap gap-2`,
              "aria-label": `Attached files`,
              children: f.map((e) =>
                (0, $.jsxs)(
                  `li`,
                  {
                    className: `flex h-14 min-w-0 items-center gap-2 overflow-hidden rounded-lg border border-border/80 bg-background/70 pe-1`,
                    children: [
                      e.file.type.startsWith(`image/`)
                        ? (0, $.jsx)(`span`, {
                            className: `size-14 shrink-0`,
                            children: (0, $.jsx)(Pt, { file: e.file }),
                          })
                        : (0, $.jsxs)(`span`, {
                            className: `flex min-w-0 items-center gap-2 ps-2 text-sm`,
                            children: [
                              (0, $.jsx)(Te, { pathValue: e.file.name, kind: `file`, theme: x }),
                              (0, $.jsx)(`span`, {
                                className: `max-w-40 truncate`,
                                children: e.file.name,
                              }),
                              (0, $.jsx)(`span`, {
                                className: `shrink-0 text-xs text-muted-foreground`,
                                children: te(e.file.size),
                              }),
                            ],
                          }),
                      (0, $.jsx)(ee, {
                        size: `icon-xs`,
                        variant: `ghost-muted`,
                        "aria-label": `Remove ${e.file.name}`,
                        onClick: () => {
                          (v(null), p((t) => t.filter((t) => t !== e)));
                        },
                        children: (0, $.jsx)(o, {}),
                      }),
                    ],
                  },
                  e.key,
                ),
              ),
            })
          : null),
      (t[17] = f),
      (t[18] = x),
      (t[19] = N))
    : (N = t[19]);
  let P;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (e) => l(e.target.value)), (t[20] = P))
    : (P = t[20]);
  let F;
  t[21] !== O || t[22] !== A || t[23] !== c
    ? ((F = (0, $.jsx)(`textarea`, {
        "aria-label": `Message`,
        placeholder: `Message`,
        rows: 2,
        maxLength: h,
        value: c,
        onChange: P,
        onKeyDown: O,
        onPaste: A,
        className: `max-h-60 min-h-12 w-full resize-none bg-transparent text-sm outline-none field-sizing-content placeholder:text-placeholder`,
      })),
      (t[21] = O),
      (t[22] = A),
      (t[23] = c),
      (t[24] = F))
    : (F = t[24]);
  let I;
  t[25] === C
    ? (I = t[26])
    : ((I = (0, $.jsx)(`input`, {
        ref: y,
        type: `file`,
        multiple: !0,
        hidden: !0,
        "aria-label": `Files to attach`,
        onChange: (e) => {
          (C(Array.from(e.target.files ?? [])), (e.target.value = ``));
        },
      })),
      (t[25] = C),
      (t[26] = I));
  let L;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, $.jsx)(u, {
        "aria-label": `Attach files`,
        onClick: () => y.current?.click(),
        children: (0, $.jsx)(E, { icon: a }),
      })),
      (t[27] = L))
    : (L = t[27]);
  let R;
  t[28] === r ? (R = t[29]) : ((R = (0, $.jsx)(Nt, { model: r })), (t[28] = r), (t[29] = R));
  let z;
  t[30] === _
    ? (z = t[31])
    : ((z =
        _ === null
          ? (0, $.jsx)(`p`, {
              className: `min-w-0 flex-1 truncate text-xs text-muted-foreground`,
              children: `The owner approves each message`,
            })
          : (0, $.jsx)(`p`, {
              role: `alert`,
              className: `min-w-0 flex-1 text-xs text-destructive`,
              children: _,
            })),
      (t[30] = _),
      (t[31] = z));
  let B;
  t[32] !== f.length || t[33] !== m || t[34] !== c
    ? ((B = m || (c.trim() === `` && f.length === 0)),
      (t[32] = f.length),
      (t[33] = m),
      (t[34] = c),
      (t[35] = B))
    : (B = t[35]);
  let V;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, $.jsx)(i, { "aria-hidden": !0, className: `size-4` })), (t[36] = V))
    : (V = t[36]);
  let H;
  t[37] === B
    ? (H = t[38])
    : ((H = (0, $.jsx)(`button`, {
        type: `submit`,
        "aria-label": `Send`,
        disabled: B,
        className: `flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-message-action text-message-action-foreground shadow-xs hover:bg-message-action-hover focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-64`,
        children: V,
      })),
      (t[37] = B),
      (t[38] = H));
  let U;
  t[39] !== I || t[40] !== R || t[41] !== z || t[42] !== H
    ? ((U = (0, $.jsxs)(`div`, {
        className: `flex items-center gap-3`,
        children: [I, L, R, z, H],
      })),
      (t[39] = I),
      (t[40] = R),
      (t[41] = z),
      (t[42] = H),
      (t[43] = U))
    : (U = t[43]);
  let W;
  return (
    t[44] !== F || t[45] !== U || t[46] !== j || t[47] !== M || t[48] !== N
      ? ((W = (0, $.jsxs)(`form`, {
          className: `flex flex-col gap-2 rounded-3xl border border-border bg-card px-4 pt-3 pb-2.5 shadow-composer dark:shadow-composer-dark`,
          onSubmit: j,
          onDragOver: It,
          onDrop: M,
          children: [N, F, U],
        })),
        (t[44] = F),
        (t[45] = U),
        (t[46] = j),
        (t[47] = M),
        (t[48] = N),
        (t[49] = W))
      : (W = t[49]),
    W
  );
}
function It(e) {
  e.dataTransfer.types.includes(`Files`) && e.preventDefault();
}
function Lt(e) {
  return e.type.startsWith(`image/`);
}
function Rt(e) {
  return e.file;
}
var zt = ht;
export { zt as component };
