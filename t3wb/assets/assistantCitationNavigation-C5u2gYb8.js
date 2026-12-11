import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n } from "./jsx-runtime-BQExFN_X.js";
import {
  ED as r,
  Rn as i,
  SO as a,
  _w as o,
  l as s,
  vw as c,
  yd as l,
  zn as u,
} from "./utils-1Y4QGQo8.js";
import { a as d } from "./useParams-B8cb_ys_.js";
import { E as f } from "./entities-rSoMGcP1.js";
import { d as p } from "./rightPanelStore-BaKlQ8Wn.js";
var m = n(),
  h = e(t(), 1),
  g = `assistant-citation=`;
function _(e) {
  return `${g}${c(i(e))}`;
}
function v(e) {
  let t = e.indexOf(`#`);
  if (t === -1) return null;
  let n = e.slice(t + 1);
  if (!n.startsWith(g) || n.length > 14e4) return null;
  try {
    return a(n.slice(19), o, r, u);
  } catch {
    return null;
  }
}
function y(e) {
  let t = e.indexOf(`#`);
  return t === -1 || !e.startsWith(g, t + 1) ? e : e.slice(0, t);
}
function b(e) {
  return e?.lineage.sideChat ? e.lineage.parentThreadId : null;
}
function x(e, t) {
  return {
    to: `/$environmentId/$threadId`,
    params: { environmentId: e.environmentId, threadId: b(t) ?? e.threadId },
    hash: _(e),
    resetScroll: !1,
  };
}
function S(e, t) {
  return { ...x(e, t), state: { assistantCitationActivation: s() } };
}
function C(e, t, n, r, i) {
  let { location: a } = e.state,
    o = v(a.href);
  if (
    !(
      o === null ||
      o.threadId !== n ||
      o.environmentId !== t.environmentId ||
      (t.threadId !== r && t.threadId !== o.threadId)
    ) &&
    (p.getState().openSideChat(l(o.environmentId, r), o.threadId), t.threadId !== r)
  )
    return e.navigate({
      to: `/$environmentId/$threadId`,
      params: { environmentId: o.environmentId, threadId: r },
      hash: !0,
      state: (e) => ({ ...e, assistantCitationActivation: i }),
      replace: !0,
      resetScroll: !1,
    });
}
function w(e, t, n) {
  let r = (0, m.c)(13),
    i = d(),
    a;
  r[0] !== t || r[1] !== e
    ? ((a = e && t?.environmentId === e.environmentId ? l(t.environmentId, t.threadId) : null),
      (r[0] = t),
      (r[1] = e),
      (r[2] = a))
    : (a = r[2]);
  let o = a,
    s = f(o),
    c;
  r[3] === s ? (c = r[4]) : ((c = b(s)), (r[3] = s), (r[4] = c));
  let u = c,
    p = e?.environmentId,
    g = e?.threadId,
    _ = o?.threadId,
    v,
    y;
  (r[5] !== n || r[6] !== p || r[7] !== u || r[8] !== i || r[9] !== _ || r[10] !== g
    ? ((v = () => {
        p !== void 0 && g !== void 0 && _ !== void 0 && u !== null && C(i, l(p, g), _, u, n);
      }),
      (y = [i, p, g, _, u, n]),
      (r[5] = n),
      (r[6] = p),
      (r[7] = u),
      (r[8] = i),
      (r[9] = _),
      (r[10] = g),
      (r[11] = v),
      (r[12] = y))
    : ((v = r[11]), (y = r[12])),
    (0, h.useEffect)(v, y));
}
export { y as a, w as i, S as n, x as r, v as t };
