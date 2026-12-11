import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n } from "./jsx-runtime-BQExFN_X.js";
var r = n(),
  i = e(t(), 1);
function a(e, t) {
  return Math.max(t.min, Math.min(t.max, e));
}
function o() {
  let e = null,
    t = () => {
      let t = e;
      if (!t) return;
      let n = (t.pendingX - t.startX) * (t.session.edge === `left` ? -1 : 1);
      (Math.abs(n) > 2 && (t.moved = !0),
        (t.width = t.session.resize(a(t.session.width + n, t.session.bounds))));
    },
    n = (n) => {
      let r = e;
      if (r) {
        (r.frame !== null && cancelAnimationFrame(r.frame),
          window.removeEventListener(`blur`, r.onBlur),
          n && t(),
          (e = null));
        try {
          r.target.hasPointerCapture(r.pointerId) && r.target.releasePointerCapture(r.pointerId);
        } catch {}
        (document.body.style.removeProperty(`cursor`),
          document.body.style.removeProperty(`user-select`),
          r.session.cleanup?.(n),
          n && r.session.finish(r.width, r.moved));
      }
    },
    r = (t, r) => {
      let i = e;
      i &&
        i.pointerId === t.pointerId &&
        (t.preventDefault(), r && (i.pendingX = t.clientX), n(!0));
    };
  return {
    ref: (e) => (e === null ? void 0 : () => n(!1)),
    cancel: () => n(!1),
    refresh(n) {
      e && (n && (e.session.bounds = n), t());
    },
    begin(t, r) {
      if (t.button !== 0 || e) return;
      let i = r(t);
      if (!i) return;
      try {
        t.currentTarget.setPointerCapture(t.pointerId);
      } catch {
        i.cleanup?.(!1);
        return;
      }
      (t.preventDefault(), t.stopPropagation());
      let a = () => n(!0);
      (window.addEventListener(`blur`, a),
        (e = {
          session: i,
          target: t.currentTarget,
          pointerId: t.pointerId,
          startX: t.clientX,
          pendingX: t.clientX,
          width: i.width,
          moved: !1,
          frame: null,
          onBlur: a,
        }),
        (document.body.style.cursor = `col-resize`),
        (document.body.style.userSelect = `none`));
    },
    onPointerMove(n) {
      let r = e;
      r &&
        r.pointerId === n.pointerId &&
        (n.preventDefault(),
        (r.pendingX = n.clientX),
        Math.abs(n.clientX - r.startX) > 2 && (r.moved = !0),
        r.frame === null &&
          (r.frame = requestAnimationFrame(() => {
            ((r.frame = null), t());
          })));
    },
    onPointerUp: (e) => r(e, !0),
    onPointerCancel: (e) => r(e, !1),
    onLostPointerCapture: (e) => r(e, !1),
  };
}
function s(e) {
  let t = (0, r.c)(9),
    [n] = (0, i.useState)(o),
    a,
    s;
  t[0] === n
    ? ((a = t[1]), (s = t[2]))
    : (({ begin: a, ...s } = n), (t[0] = n), (t[1] = a), (t[2] = s));
  let c;
  t[3] !== a || t[4] !== e
    ? ((c = (t) => a(t, e)), (t[3] = a), (t[4] = e), (t[5] = c))
    : (c = t[5]);
  let l;
  return (
    t[6] !== s || t[7] !== c
      ? ((l = { ...s, onPointerDown: c }), (t[6] = s), (t[7] = c), (t[8] = l))
      : (l = t[8]),
    l
  );
}
export { s as t };
