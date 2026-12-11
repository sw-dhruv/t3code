import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { t as n } from "./react-dom-BEKrT875.js";
import {
  C as r,
  S as i,
  _ as a,
  a as o,
  b as s,
  c,
  d as l,
  f as u,
  g as d,
  h as f,
  i as p,
  l as m,
  m as h,
  n as g,
  o as _,
  p as v,
  r as y,
  s as b,
  t as x,
  u as S,
  v as C,
  x as w,
  y as ee,
} from "./utilities.esm-B-gefKmB.js";
var T = e(n()),
  E = e(t()),
  D = { display: `none` };
function te(e) {
  let { id: t, value: n } = e;
  return E.createElement(`div`, { id: t, style: D }, n);
}
function ne(e) {
  let { id: t, announcement: n, ariaLiveType: r = `assertive` } = e;
  return E.createElement(
    `div`,
    {
      id: t,
      style: {
        position: `fixed`,
        top: 0,
        left: 0,
        width: 1,
        height: 1,
        margin: -1,
        border: 0,
        padding: 0,
        overflow: `hidden`,
        clip: `rect(0 0 0 0)`,
        clipPath: `inset(100%)`,
        whiteSpace: `nowrap`,
      },
      role: `status`,
      "aria-live": r,
      "aria-atomic": !0,
    },
    n,
  );
}
function O() {
  let [e, t] = (0, E.useState)(``);
  return {
    announce: (0, E.useCallback)((e) => {
      e != null && t(e);
    }, []),
    announcement: e,
  };
}
var re = (0, E.createContext)(null);
function k(e) {
  let t = (0, E.useContext)(re);
  (0, E.useEffect)(() => {
    if (!t) throw Error(`useDndMonitor must be used within a children of <DndContext>`);
    return t(e);
  }, [e, t]);
}
function ie() {
  let [e] = (0, E.useState)(() => new Set()),
    t = (0, E.useCallback)((t) => (e.add(t), () => e.delete(t)), [e]);
  return [
    (0, E.useCallback)(
      (t) => {
        let { type: n, event: r } = t;
        e.forEach((e) => e[n]?.call(e, r));
      },
      [e],
    ),
    t,
  ];
}
var ae = {
    draggable: `
    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  `,
  },
  oe = {
    onDragStart(e) {
      let { active: t } = e;
      return `Picked up draggable item ` + t.id + `.`;
    },
    onDragOver(e) {
      let { active: t, over: n } = e;
      return n
        ? `Draggable item ` + t.id + ` was moved over droppable area ` + n.id + `.`
        : `Draggable item ` + t.id + ` is no longer over a droppable area.`;
    },
    onDragEnd(e) {
      let { active: t, over: n } = e;
      return n
        ? `Draggable item ` + t.id + ` was dropped over droppable area ` + n.id
        : `Draggable item ` + t.id + ` was dropped.`;
    },
    onDragCancel(e) {
      let { active: t } = e;
      return `Dragging was cancelled. Draggable item ` + t.id + ` was dropped.`;
    },
  };
function se(e) {
  let {
      announcements: t = oe,
      container: n,
      hiddenTextDescribedById: i,
      screenReaderInstructions: a = ae,
    } = e,
    { announce: o, announcement: s } = O(),
    c = r(`DndLiveRegion`),
    [l, u] = (0, E.useState)(!1);
  if (
    ((0, E.useEffect)(() => {
      u(!0);
    }, []),
    k(
      (0, E.useMemo)(
        () => ({
          onDragStart(e) {
            let { active: n } = e;
            o(t.onDragStart({ active: n }));
          },
          onDragMove(e) {
            let { active: n, over: r } = e;
            t.onDragMove && o(t.onDragMove({ active: n, over: r }));
          },
          onDragOver(e) {
            let { active: n, over: r } = e;
            o(t.onDragOver({ active: n, over: r }));
          },
          onDragEnd(e) {
            let { active: n, over: r } = e;
            o(t.onDragEnd({ active: n, over: r }));
          },
          onDragCancel(e) {
            let { active: n, over: r } = e;
            o(t.onDragCancel({ active: n, over: r }));
          },
        }),
        [o, t],
      ),
    ),
    !l)
  )
    return null;
  let d = E.createElement(
    E.Fragment,
    null,
    E.createElement(te, { id: i, value: a.draggable }),
    E.createElement(ne, { id: c, announcement: s }),
  );
  return n ? (0, T.createPortal)(d, n) : d;
}
var A;
(function (e) {
  ((e.DragStart = `dragStart`),
    (e.DragMove = `dragMove`),
    (e.DragEnd = `dragEnd`),
    (e.DragCancel = `dragCancel`),
    (e.DragOver = `dragOver`),
    (e.RegisterDroppable = `registerDroppable`),
    (e.SetDroppableDisabled = `setDroppableDisabled`),
    (e.UnregisterDroppable = `unregisterDroppable`));
})((A ||= {}));
function j() {}
function ce(e, t) {
  return (0, E.useMemo)(() => ({ sensor: e, options: t ?? {} }), [e, t]);
}
function M() {
  var e = [...arguments];
  return (0, E.useMemo)(() => [...e].filter((e) => e != null), [...e]);
}
var N = Object.freeze({ x: 0, y: 0 });
function le(e, t) {
  return Math.sqrt((e.x - t.x) ** 2 + (e.y - t.y) ** 2);
}
function P(e, t) {
  let {
      data: { value: n },
    } = e,
    {
      data: { value: r },
    } = t;
  return n - r;
}
function F(e, t) {
  let {
      data: { value: n },
    } = e,
    {
      data: { value: r },
    } = t;
  return r - n;
}
function I(e) {
  let { left: t, top: n, height: r, width: i } = e;
  return [
    { x: t, y: n },
    { x: t + i, y: n },
    { x: t, y: n + r },
    { x: t + i, y: n + r },
  ];
}
function L(e, t) {
  if (!e || e.length === 0) return null;
  let [n] = e;
  return t ? n[t] : n;
}
function R(e, t, n) {
  return (
    t === void 0 && (t = e.left),
    n === void 0 && (n = e.top),
    { x: t + e.width * 0.5, y: n + e.height * 0.5 }
  );
}
var z = (e) => {
    let { collisionRect: t, droppableRects: n, droppableContainers: r } = e,
      i = R(t, t.left, t.top),
      a = [];
    for (let e of r) {
      let { id: t } = e,
        r = n.get(t);
      if (r) {
        let n = le(R(r), i);
        a.push({ id: t, data: { droppableContainer: e, value: n } });
      }
    }
    return a.sort(P);
  },
  ue = (e) => {
    let { collisionRect: t, droppableRects: n, droppableContainers: r } = e,
      i = I(t),
      a = [];
    for (let e of r) {
      let { id: t } = e,
        r = n.get(t);
      if (r) {
        let n = I(r),
          o = i.reduce((e, t, r) => e + le(n[r], t), 0),
          s = Number((o / 4).toFixed(4));
        a.push({ id: t, data: { droppableContainer: e, value: s } });
      }
    }
    return a.sort(P);
  };
function de(e, t) {
  let n = Math.max(t.top, e.top),
    r = Math.max(t.left, e.left),
    i = Math.min(t.left + t.width, e.left + e.width),
    a = Math.min(t.top + t.height, e.top + e.height),
    o = i - r,
    s = a - n;
  if (r < i && n < a) {
    let n = t.width * t.height,
      r = e.width * e.height,
      i = o * s,
      a = i / (n + r - i);
    return Number(a.toFixed(4));
  }
  return 0;
}
var fe = (e) => {
  let { collisionRect: t, droppableRects: n, droppableContainers: r } = e,
    i = [];
  for (let e of r) {
    let { id: r } = e,
      a = n.get(r);
    if (a) {
      let n = de(a, t);
      n > 0 && i.push({ id: r, data: { droppableContainer: e, value: n } });
    }
  }
  return i.sort(F);
};
function pe(e, t, n) {
  return { ...e, scaleX: t && n ? t.width / n.width : 1, scaleY: t && n ? t.height / n.height : 1 };
}
function me(e, t) {
  return e && t ? { x: e.left - t.left, y: e.top - t.top } : N;
}
function B(e) {
  return function (t) {
    return [...arguments]
      .slice(1)
      .reduce(
        (t, n) => ({
          ...t,
          top: t.top + e * n.y,
          bottom: t.bottom + e * n.y,
          left: t.left + e * n.x,
          right: t.right + e * n.x,
        }),
        { ...t },
      );
  };
}
var he = B(1);
function ge(e) {
  if (e.startsWith(`matrix3d(`)) {
    let t = e.slice(9, -1).split(/, /);
    return { x: +t[12], y: +t[13], scaleX: +t[0], scaleY: +t[5] };
  }
  if (e.startsWith(`matrix(`)) {
    let t = e.slice(7, -1).split(/, /);
    return { x: +t[4], y: +t[5], scaleX: +t[0], scaleY: +t[3] };
  }
  return null;
}
function V(e, t, n) {
  let r = ge(t);
  if (!r) return e;
  let { scaleX: i, scaleY: a, x: o, y: s } = r,
    c = e.left - o - (1 - i) * parseFloat(n),
    l = e.top - s - (1 - a) * parseFloat(n.slice(n.indexOf(` `) + 1)),
    u = i ? e.width / i : e.width,
    d = a ? e.height / a : e.height;
  return { width: u, height: d, top: l, right: c + u, bottom: l + d, left: c };
}
var _e = { ignoreTransform: !1 };
function H(e, t) {
  t === void 0 && (t = _e);
  let n = e.getBoundingClientRect();
  if (t.ignoreTransform) {
    let { transform: t, transformOrigin: r } = b(e).getComputedStyle(e);
    t && (n = V(n, t, r));
  }
  let { top: r, left: i, width: a, height: o, bottom: s, right: c } = n;
  return { top: r, left: i, width: a, height: o, bottom: s, right: c };
}
function ve(e) {
  return H(e, { ignoreTransform: !0 });
}
function U(e) {
  let t = e.innerWidth,
    n = e.innerHeight;
  return { top: 0, left: 0, right: t, bottom: n, width: t, height: n };
}
function ye(e, t) {
  return (t === void 0 && (t = b(e).getComputedStyle(e)), t.position === `fixed`);
}
function be(e, t) {
  t === void 0 && (t = b(e).getComputedStyle(e));
  let n = /(auto|scroll|overlay)/;
  return [`overflow`, `overflowX`, `overflowY`].some((e) => {
    let r = t[e];
    return typeof r == `string` && n.test(r);
  });
}
function W(e, t) {
  let n = [];
  function r(i) {
    if ((t != null && n.length >= t) || !i) return n;
    if (c(i) && i.scrollingElement != null && !n.includes(i.scrollingElement))
      return (n.push(i.scrollingElement), n);
    if (!m(i) || u(i) || n.includes(i)) return n;
    let a = b(e).getComputedStyle(i);
    return (i !== e && be(i, a) && n.push(i), ye(i, a) ? n : r(i.parentNode));
  }
  return e ? r(e) : n;
}
function G(e) {
  let [t] = W(e, 1);
  return t ?? null;
}
function K(e) {
  return !y || !e
    ? null
    : v(e)
      ? e
      : l(e)
        ? c(e) || e === _(e).scrollingElement
          ? window
          : m(e)
            ? e
            : null
        : null;
}
function xe(e) {
  return v(e) ? e.scrollX : e.scrollLeft;
}
function Se(e) {
  return v(e) ? e.scrollY : e.scrollTop;
}
function Ce(e) {
  return { x: xe(e), y: Se(e) };
}
var q;
(function (e) {
  ((e[(e.Forward = 1)] = `Forward`), (e[(e.Backward = -1)] = `Backward`));
})((q ||= {}));
function we(e) {
  return !y || !e ? !1 : e === document.scrollingElement;
}
function J(e) {
  let t = { x: 0, y: 0 },
    n = we(e)
      ? { height: window.innerHeight, width: window.innerWidth }
      : { height: e.clientHeight, width: e.clientWidth },
    r = { x: e.scrollWidth - n.width, y: e.scrollHeight - n.height };
  return {
    isTop: e.scrollTop <= t.y,
    isLeft: e.scrollLeft <= t.x,
    isBottom: e.scrollTop >= r.y,
    isRight: e.scrollLeft >= r.x,
    maxScroll: r,
    minScroll: t,
  };
}
var Y = { x: 0.2, y: 0.2 };
function Te(e, t, n, r, i) {
  let { top: a, left: o, right: s, bottom: c } = n;
  (r === void 0 && (r = 10), i === void 0 && (i = Y));
  let { isTop: l, isBottom: u, isLeft: d, isRight: f } = J(e),
    p = { x: 0, y: 0 },
    m = { x: 0, y: 0 },
    h = { height: t.height * i.y, width: t.width * i.x };
  return (
    !l && a <= t.top + h.height
      ? ((p.y = q.Backward), (m.y = r * Math.abs((t.top + h.height - a) / h.height)))
      : !u &&
        c >= t.bottom - h.height &&
        ((p.y = q.Forward), (m.y = r * Math.abs((t.bottom - h.height - c) / h.height))),
    !f && s >= t.right - h.width
      ? ((p.x = q.Forward), (m.x = r * Math.abs((t.right - h.width - s) / h.width)))
      : !d &&
        o <= t.left + h.width &&
        ((p.x = q.Backward), (m.x = r * Math.abs((t.left + h.width - o) / h.width))),
    { direction: p, speed: m }
  );
}
function Ee(e) {
  if (e === document.scrollingElement) {
    let { innerWidth: e, innerHeight: t } = window;
    return { top: 0, left: 0, right: e, bottom: t, width: e, height: t };
  }
  let { top: t, left: n, right: r, bottom: i } = e.getBoundingClientRect();
  return { top: t, left: n, right: r, bottom: i, width: e.clientWidth, height: e.clientHeight };
}
function X(e) {
  return e.reduce((e, t) => g(e, Ce(t)), N);
}
function De(e) {
  return e.reduce((e, t) => e + xe(t), 0);
}
function Oe(e) {
  return e.reduce((e, t) => e + Se(t), 0);
}
function ke(e, t) {
  if ((t === void 0 && (t = H), !e)) return;
  let { top: n, left: r, bottom: i, right: a } = t(e);
  G(e) &&
    (i <= 0 || a <= 0 || n >= window.innerHeight || r >= window.innerWidth) &&
    e.scrollIntoView({ block: `center`, inline: `center` });
}
var Ae = [
    [`x`, [`left`, `right`], De],
    [`y`, [`top`, `bottom`], Oe],
  ],
  je = class {
    constructor(e, t) {
      ((this.rect = void 0),
        (this.width = void 0),
        (this.height = void 0),
        (this.top = void 0),
        (this.bottom = void 0),
        (this.right = void 0),
        (this.left = void 0));
      let n = W(t),
        r = X(n);
      ((this.rect = { ...e }), (this.width = e.width), (this.height = e.height));
      for (let [e, t, i] of Ae)
        for (let a of t)
          Object.defineProperty(this, a, {
            get: () => {
              let t = i(n),
                o = r[e] - t;
              return this.rect[a] + o;
            },
            enumerable: !0,
          });
      Object.defineProperty(this, "rect", { enumerable: !1 });
    }
  },
  Me = class {
    constructor(e) {
      ((this.target = void 0),
        (this.listeners = []),
        (this.removeAll = () => {
          this.listeners.forEach((e) => this.target?.removeEventListener(...e));
        }),
        (this.target = e));
    }
    add(e, t, n) {
      var r;
      ((r = this.target) == null || r.addEventListener(e, t, n), this.listeners.push([e, t, n]));
    }
  };
function Ne(e) {
  let { EventTarget: t } = b(e);
  return e instanceof t ? e : _(e);
}
function Pe(e, t) {
  let n = Math.abs(e.x),
    r = Math.abs(e.y);
  return typeof t == `number`
    ? Math.sqrt(n ** 2 + r ** 2) > t
    : `x` in t && `y` in t
      ? n > t.x && r > t.y
      : `x` in t
        ? n > t.x
        : `y` in t && r > t.y;
}
var Z;
(function (e) {
  ((e.Click = `click`),
    (e.DragStart = `dragstart`),
    (e.Keydown = `keydown`),
    (e.ContextMenu = `contextmenu`),
    (e.Resize = `resize`),
    (e.SelectionChange = `selectionchange`),
    (e.VisibilityChange = `visibilitychange`));
})((Z ||= {}));
function Fe(e) {
  e.preventDefault();
}
function Ie(e) {
  e.stopPropagation();
}
var Q;
(function (e) {
  ((e.Space = `Space`),
    (e.Down = `ArrowDown`),
    (e.Right = `ArrowRight`),
    (e.Left = `ArrowLeft`),
    (e.Up = `ArrowUp`),
    (e.Esc = `Escape`),
    (e.Enter = `Enter`),
    (e.Tab = `Tab`));
})((Q ||= {}));
var Le = { start: [Q.Space, Q.Enter], cancel: [Q.Esc], end: [Q.Space, Q.Enter, Q.Tab] },
  Re = (e, t) => {
    let { currentCoordinates: n } = t;
    switch (e.code) {
      case Q.Right:
        return { ...n, x: n.x + 25 };
      case Q.Left:
        return { ...n, x: n.x - 25 };
      case Q.Down:
        return { ...n, y: n.y + 25 };
      case Q.Up:
        return { ...n, y: n.y - 25 };
    }
  },
  ze = class {
    constructor(e) {
      ((this.props = void 0),
        (this.autoScrollEnabled = !1),
        (this.referenceCoordinates = void 0),
        (this.listeners = void 0),
        (this.windowListeners = void 0),
        (this.props = e));
      let {
        event: { target: t },
      } = e;
      ((this.props = e),
        (this.listeners = new Me(_(t))),
        (this.windowListeners = new Me(b(t))),
        (this.handleKeyDown = this.handleKeyDown.bind(this)),
        (this.handleCancel = this.handleCancel.bind(this)),
        this.attach());
    }
    attach() {
      (this.handleStart(),
        this.windowListeners.add(Z.Resize, this.handleCancel),
        this.windowListeners.add(Z.VisibilityChange, this.handleCancel),
        setTimeout(() => this.listeners.add(Z.Keydown, this.handleKeyDown)));
    }
    handleStart() {
      let { activeNode: e, onStart: t } = this.props,
        n = e.node.current;
      (n && ke(n), t(N));
    }
    handleKeyDown(e) {
      if (S(e)) {
        let { active: t, context: n, options: r } = this.props,
          { keyboardCodes: i = Le, coordinateGetter: a = Re, scrollBehavior: o = `smooth` } = r,
          { code: s } = e;
        if (i.end.includes(s)) {
          this.handleEnd(e);
          return;
        }
        if (i.cancel.includes(s)) {
          this.handleCancel(e);
          return;
        }
        let { collisionRect: c } = n.current,
          l = c ? { x: c.left, y: c.top } : N;
        this.referenceCoordinates ||= l;
        let u = a(e, { active: t, context: n.current, currentCoordinates: l });
        if (u) {
          let t = h(u, l),
            r = { x: 0, y: 0 },
            { scrollableAncestors: i } = n.current;
          for (let n of i) {
            let i = e.code,
              { isTop: a, isRight: s, isLeft: c, isBottom: l, maxScroll: d, minScroll: f } = J(n),
              p = Ee(n),
              m = {
                x: Math.min(
                  i === Q.Right ? p.right - p.width / 2 : p.right,
                  Math.max(i === Q.Right ? p.left : p.left + p.width / 2, u.x),
                ),
                y: Math.min(
                  i === Q.Down ? p.bottom - p.height / 2 : p.bottom,
                  Math.max(i === Q.Down ? p.top : p.top + p.height / 2, u.y),
                ),
              },
              h = (i === Q.Right && !s) || (i === Q.Left && !c),
              g = (i === Q.Down && !l) || (i === Q.Up && !a);
            if (h && m.x !== u.x) {
              let e = n.scrollLeft + t.x,
                a = (i === Q.Right && e <= d.x) || (i === Q.Left && e >= f.x);
              if (a && !t.y) {
                n.scrollTo({ left: e, behavior: o });
                return;
              }
              ((r.x = a
                ? n.scrollLeft - e
                : i === Q.Right
                  ? n.scrollLeft - d.x
                  : n.scrollLeft - f.x),
                r.x && n.scrollBy({ left: -r.x, behavior: o }));
              break;
            }
            if (g && m.y !== u.y) {
              let e = n.scrollTop + t.y,
                a = (i === Q.Down && e <= d.y) || (i === Q.Up && e >= f.y);
              if (a && !t.x) {
                n.scrollTo({ top: e, behavior: o });
                return;
              }
              ((r.y = a ? n.scrollTop - e : i === Q.Down ? n.scrollTop - d.y : n.scrollTop - f.y),
                r.y && n.scrollBy({ top: -r.y, behavior: o }));
              break;
            }
          }
          this.handleMove(e, g(h(u, this.referenceCoordinates), r));
        }
      }
    }
    handleMove(e, t) {
      let { onMove: n } = this.props;
      (e.preventDefault(), n(t));
    }
    handleEnd(e) {
      let { onEnd: t } = this.props;
      (e.preventDefault(), this.detach(), t());
    }
    handleCancel(e) {
      let { onCancel: t } = this.props;
      (e.preventDefault(), this.detach(), t());
    }
    detach() {
      (this.listeners.removeAll(), this.windowListeners.removeAll());
    }
  };
ze.activators = [
  {
    eventName: `onKeyDown`,
    handler: (e, t, n) => {
      let { keyboardCodes: r = Le, onActivation: i } = t,
        { active: a } = n,
        { code: o } = e.nativeEvent;
      if (r.start.includes(o)) {
        let t = a.activatorNode.current;
        return t && e.target !== t ? !1 : (e.preventDefault(), i?.({ event: e.nativeEvent }), !0);
      }
      return !1;
    },
  },
];
function Be(e) {
  return !!(e && `distance` in e);
}
function Ve(e) {
  return !!(e && `delay` in e);
}
var He = class {
    constructor(e, t, n) {
      (n === void 0 && (n = Ne(e.event.target)),
        (this.props = void 0),
        (this.events = void 0),
        (this.autoScrollEnabled = !0),
        (this.document = void 0),
        (this.activated = !1),
        (this.initialCoordinates = void 0),
        (this.timeoutId = null),
        (this.listeners = void 0),
        (this.documentListeners = void 0),
        (this.windowListeners = void 0),
        (this.props = e),
        (this.events = t));
      let { event: r } = e,
        { target: i } = r;
      ((this.props = e),
        (this.events = t),
        (this.document = _(i)),
        (this.documentListeners = new Me(this.document)),
        (this.listeners = new Me(n)),
        (this.windowListeners = new Me(b(i))),
        (this.initialCoordinates = o(r) ?? N),
        (this.handleStart = this.handleStart.bind(this)),
        (this.handleMove = this.handleMove.bind(this)),
        (this.handleEnd = this.handleEnd.bind(this)),
        (this.handleCancel = this.handleCancel.bind(this)),
        (this.handleKeydown = this.handleKeydown.bind(this)),
        (this.removeTextSelection = this.removeTextSelection.bind(this)),
        this.attach());
    }
    attach() {
      let {
        events: e,
        props: {
          options: { activationConstraint: t, bypassActivationConstraint: n },
        },
      } = this;
      if (
        (this.listeners.add(e.move.name, this.handleMove, { passive: !1 }),
        this.listeners.add(e.end.name, this.handleEnd),
        e.cancel && this.listeners.add(e.cancel.name, this.handleCancel),
        this.windowListeners.add(Z.Resize, this.handleCancel),
        this.windowListeners.add(Z.DragStart, Fe),
        this.windowListeners.add(Z.VisibilityChange, this.handleCancel),
        this.windowListeners.add(Z.ContextMenu, Fe),
        this.documentListeners.add(Z.Keydown, this.handleKeydown),
        t)
      ) {
        if (
          n != null &&
          n({
            event: this.props.event,
            activeNode: this.props.activeNode,
            options: this.props.options,
          })
        )
          return this.handleStart();
        if (Ve(t)) {
          ((this.timeoutId = setTimeout(this.handleStart, t.delay)), this.handlePending(t));
          return;
        }
        if (Be(t)) {
          this.handlePending(t);
          return;
        }
      }
      this.handleStart();
    }
    detach() {
      (this.listeners.removeAll(),
        this.windowListeners.removeAll(),
        setTimeout(this.documentListeners.removeAll, 50),
        this.timeoutId !== null && (clearTimeout(this.timeoutId), (this.timeoutId = null)));
    }
    handlePending(e, t) {
      let { active: n, onPending: r } = this.props;
      r(n, e, this.initialCoordinates, t);
    }
    handleStart() {
      let { initialCoordinates: e } = this,
        { onStart: t } = this.props;
      e &&
        ((this.activated = !0),
        this.documentListeners.add(Z.Click, Ie, { capture: !0 }),
        this.removeTextSelection(),
        this.documentListeners.add(Z.SelectionChange, this.removeTextSelection),
        t(e));
    }
    handleMove(e) {
      let { activated: t, initialCoordinates: n, props: r } = this,
        {
          onMove: i,
          options: { activationConstraint: a },
        } = r;
      if (!n) return;
      let s = o(e) ?? N,
        c = h(n, s);
      if (!t && a) {
        if (Be(a)) {
          if (a.tolerance != null && Pe(c, a.tolerance)) return this.handleCancel();
          if (Pe(c, a.distance)) return this.handleStart();
        }
        if (Ve(a) && Pe(c, a.tolerance)) return this.handleCancel();
        this.handlePending(a, c);
      } else (e.cancelable && e.preventDefault(), i(s));
    }
    handleEnd() {
      let { onAbort: e, onEnd: t } = this.props;
      (this.detach(), this.activated || e(this.props.active), t());
    }
    handleCancel() {
      let { onAbort: e, onCancel: t } = this.props;
      (this.detach(), this.activated || e(this.props.active), t());
    }
    handleKeydown(e) {
      e.code === Q.Esc && this.handleCancel();
    }
    removeTextSelection() {
      var e;
      (e = this.document.getSelection()) == null || e.removeAllRanges();
    }
  },
  Ue = {
    cancel: { name: `pointercancel` },
    move: { name: `pointermove` },
    end: { name: `pointerup` },
  },
  We = class extends He {
    constructor(e) {
      let { event: t } = e,
        n = _(t.target);
      super(e, Ue, n);
    }
  };
We.activators = [
  {
    eventName: `onPointerDown`,
    handler: (e, t) => {
      let { nativeEvent: n } = e,
        { onActivation: r } = t;
      return !n.isPrimary || n.button !== 0 ? !1 : (r?.({ event: n }), !0);
    },
  },
];
var Ge = { move: { name: `mousemove` }, end: { name: `mouseup` } },
  Ke;
(function (e) {
  e[(e.RightClick = 2)] = `RightClick`;
})((Ke ||= {}));
var qe = class extends He {
  constructor(e) {
    super(e, Ge, _(e.event.target));
  }
};
qe.activators = [
  {
    eventName: `onMouseDown`,
    handler: (e, t) => {
      let { nativeEvent: n } = e,
        { onActivation: r } = t;
      return n.button !== Ke.RightClick && (r?.({ event: n }), !0);
    },
  },
];
var Je = {
    cancel: { name: `touchcancel` },
    move: { name: `touchmove` },
    end: { name: `touchend` },
  },
  Ye = class extends He {
    constructor(e) {
      super(e, Je);
    }
    static setup() {
      return (
        window.addEventListener(Je.move.name, e, { capture: !1, passive: !1 }),
        function () {
          window.removeEventListener(Je.move.name, e);
        }
      );
      function e() {}
    }
  };
Ye.activators = [
  {
    eventName: `onTouchStart`,
    handler: (e, t) => {
      let { nativeEvent: n } = e,
        { onActivation: r } = t,
        { touches: i } = n;
      return i.length > 1 ? !1 : (r?.({ event: n }), !0);
    },
  },
];
var Xe;
(function (e) {
  ((e[(e.Pointer = 0)] = `Pointer`), (e[(e.DraggableRect = 1)] = `DraggableRect`));
})((Xe ||= {}));
var Ze;
(function (e) {
  ((e[(e.TreeOrder = 0)] = `TreeOrder`), (e[(e.ReversedTreeOrder = 1)] = `ReversedTreeOrder`));
})((Ze ||= {}));
function Qe(e) {
  let {
      acceleration: t,
      activator: n = Xe.Pointer,
      canScroll: r,
      draggingRect: i,
      enabled: o,
      interval: s = 5,
      order: c = Ze.TreeOrder,
      pointerCoordinates: l,
      scrollableAncestors: u,
      scrollableAncestorRects: d,
      delta: f,
      threshold: p,
    } = e,
    m = et({ delta: f, disabled: !o }),
    [h, g] = a(),
    _ = (0, E.useRef)({ x: 0, y: 0 }),
    v = (0, E.useRef)({ x: 0, y: 0 }),
    y = (0, E.useMemo)(() => {
      switch (n) {
        case Xe.Pointer:
          return l ? { top: l.y, bottom: l.y, left: l.x, right: l.x } : null;
        case Xe.DraggableRect:
          return i;
      }
    }, [n, i, l]),
    b = (0, E.useRef)(null),
    x = (0, E.useCallback)(() => {
      let e = b.current;
      if (!e) return;
      let t = _.current.x * v.current.x,
        n = _.current.y * v.current.y;
      e.scrollBy(t, n);
    }, []),
    S = (0, E.useMemo)(() => (c === Ze.TreeOrder ? [...u].reverse() : u), [c, u]);
  (0, E.useEffect)(() => {
    if (!o || !u.length || !y) g();
    else {
      for (let e of S) {
        if (r?.(e) === !1) continue;
        let n = u.indexOf(e),
          i = d[n];
        if (!i) continue;
        let { direction: a, speed: o } = Te(e, i, y, t, p);
        for (let e of [`x`, `y`]) m[e][a[e]] || ((o[e] = 0), (a[e] = 0));
        if (o.x > 0 || o.y > 0) {
          (g(), (b.current = e), h(x, s), (_.current = o), (v.current = a));
          return;
        }
      }
      ((_.current = { x: 0, y: 0 }), (v.current = { x: 0, y: 0 }), g());
    }
  }, [t, x, r, g, o, s, JSON.stringify(y), JSON.stringify(m), h, u, S, d, JSON.stringify(p)]);
}
var $e = { x: { [q.Backward]: !1, [q.Forward]: !1 }, y: { [q.Backward]: !1, [q.Forward]: !1 } };
function et(e) {
  let { delta: t, disabled: n } = e,
    r = i(t);
  return s(
    (e) => {
      if (n || !r || !e) return $e;
      let i = { x: Math.sign(t.x - r.x), y: Math.sign(t.y - r.y) };
      return {
        x: {
          [q.Backward]: e.x[q.Backward] || i.x === -1,
          [q.Forward]: e.x[q.Forward] || i.x === 1,
        },
        y: {
          [q.Backward]: e.y[q.Backward] || i.y === -1,
          [q.Forward]: e.y[q.Forward] || i.y === 1,
        },
      };
    },
    [n, t, r],
  );
}
function tt(e, t) {
  let n = t == null ? void 0 : e.get(t),
    r = n ? n.node.current : null;
  return s((e) => (t == null ? null : (r ?? e ?? null)), [r, t]);
}
function nt(e, t) {
  return (0, E.useMemo)(
    () =>
      e.reduce((e, n) => {
        let { sensor: r } = n,
          i = r.activators.map((e) => ({ eventName: e.eventName, handler: t(e.handler, n) }));
        return [...e, ...i];
      }, []),
    [e, t],
  );
}
var rt;
(function (e) {
  ((e[(e.Always = 0)] = `Always`),
    (e[(e.BeforeDragging = 1)] = `BeforeDragging`),
    (e[(e.WhileDragging = 2)] = `WhileDragging`));
})((rt ||= {}));
var it;
(function (e) {
  e.Optimized = `optimized`;
})((it ||= {}));
var at = new Map();
function ot(e, t) {
  let { dragging: n, dependencies: r, config: i } = t,
    [a, o] = (0, E.useState)(null),
    { frequency: c, measure: l, strategy: u } = i,
    d = (0, E.useRef)(e),
    f = _(),
    p = ee(f),
    m = (0, E.useCallback)(
      function (e) {
        (e === void 0 && (e = []),
          !p.current && o((t) => (t === null ? e : t.concat(e.filter((e) => !t.includes(e))))));
      },
      [p],
    ),
    h = (0, E.useRef)(null),
    g = s(
      (t) => {
        if (f && !n) return at;
        if (!t || t === at || d.current !== e || a != null) {
          let t = new Map();
          for (let n of e) {
            if (!n) continue;
            if (a && a.length > 0 && !a.includes(n.id) && n.rect.current) {
              t.set(n.id, n.rect.current);
              continue;
            }
            let e = n.node.current,
              r = e ? new je(l(e), e) : null;
            ((n.rect.current = r), r && t.set(n.id, r));
          }
          return t;
        }
        return t;
      },
      [e, a, n, f, l],
    );
  return (
    (0, E.useEffect)(() => {
      d.current = e;
    }, [e]),
    (0, E.useEffect)(() => {
      f || m();
    }, [n, f]),
    (0, E.useEffect)(() => {
      a && a.length > 0 && o(null);
    }, [JSON.stringify(a)]),
    (0, E.useEffect)(() => {
      f ||
        typeof c != `number` ||
        h.current !== null ||
        (h.current = setTimeout(() => {
          (m(), (h.current = null));
        }, c));
    }, [c, f, m, ...r]),
    { droppableRects: g, measureDroppableContainers: m, measuringScheduled: a != null }
  );
  function _() {
    switch (u) {
      case rt.Always:
        return !1;
      case rt.BeforeDragging:
        return n;
      default:
        return !n;
    }
  }
}
function st(e, t) {
  return s((n) => (e ? n || (typeof t == `function` ? t(e) : e) : null), [t, e]);
}
function ct(e, t) {
  return st(e, t);
}
function lt(e) {
  let { callback: t, disabled: n } = e,
    r = d(t),
    i = (0, E.useMemo)(() => {
      if (n || typeof window > `u` || window.MutationObserver === void 0) return;
      let { MutationObserver: e } = window;
      return new e(r);
    }, [r, n]);
  return ((0, E.useEffect)(() => () => i?.disconnect(), [i]), i);
}
function ut(e) {
  let { callback: t, disabled: n } = e,
    r = d(t),
    i = (0, E.useMemo)(() => {
      if (n || typeof window > `u` || window.ResizeObserver === void 0) return;
      let { ResizeObserver: e } = window;
      return new e(r);
    }, [n]);
  return ((0, E.useEffect)(() => () => i?.disconnect(), [i]), i);
}
function dt(e) {
  return new je(H(e), e);
}
function ft(e, t, n) {
  t === void 0 && (t = dt);
  let [r, i] = (0, E.useState)(null);
  function a() {
    i((r) => {
      if (!e) return null;
      if (e.isConnected === !1) return r ?? n ?? null;
      let i = t(e);
      return JSON.stringify(r) === JSON.stringify(i) ? r : i;
    });
  }
  let o = lt({
      callback(t) {
        if (e)
          for (let n of t) {
            let { type: t, target: r } = n;
            if (t === `childList` && r instanceof HTMLElement && r.contains(e)) {
              a();
              break;
            }
          }
      },
    }),
    s = ut({ callback: a });
  return (
    C(() => {
      (a(),
        e
          ? (s?.observe(e), o?.observe(document.body, { childList: !0, subtree: !0 }))
          : (s?.disconnect(), o?.disconnect()));
    }, [e]),
    r
  );
}
function pt(e) {
  return me(e, st(e));
}
var mt = [];
function ht(e) {
  let t = (0, E.useRef)(e),
    n = s(
      (n) =>
        e
          ? n && n !== mt && e && t.current && e.parentNode === t.current.parentNode
            ? n
            : W(e)
          : mt,
      [e],
    );
  return (
    (0, E.useEffect)(() => {
      t.current = e;
    }, [e]),
    n
  );
}
function gt(e) {
  let [t, n] = (0, E.useState)(null),
    r = (0, E.useRef)(e),
    i = (0, E.useCallback)((e) => {
      let t = K(e.target);
      t && n((e) => (e ? (e.set(t, Ce(t)), new Map(e)) : null));
    }, []);
  return (
    (0, E.useEffect)(() => {
      let t = r.current;
      if (e !== t) {
        a(t);
        let o = e
          .map((e) => {
            let t = K(e);
            return t ? (t.addEventListener(`scroll`, i, { passive: !0 }), [t, Ce(t)]) : null;
          })
          .filter((e) => e != null);
        (n(o.length ? new Map(o) : null), (r.current = e));
      }
      return () => {
        (a(e), a(t));
      };
      function a(e) {
        e.forEach((e) => {
          K(e)?.removeEventListener(`scroll`, i);
        });
      }
    }, [i, e]),
    (0, E.useMemo)(
      () => (e.length ? (t ? Array.from(t.values()).reduce((e, t) => g(e, t), N) : X(e)) : N),
      [e, t],
    )
  );
}
function _t(e, t) {
  t === void 0 && (t = []);
  let n = (0, E.useRef)(null);
  return (
    (0, E.useEffect)(() => {
      n.current = null;
    }, t),
    (0, E.useEffect)(() => {
      let t = e !== N;
      (t && !n.current && (n.current = e), !t && n.current && (n.current = null));
    }, [e]),
    n.current ? h(e, n.current) : N
  );
}
function vt(e) {
  (0, E.useEffect)(
    () => {
      if (!y) return;
      let t = e.map((e) => {
        let { sensor: t } = e;
        return t.setup == null ? void 0 : t.setup();
      });
      return () => {
        for (let e of t) e?.();
      };
    },
    e.map((e) => {
      let { sensor: t } = e;
      return t;
    }),
  );
}
function yt(e, t) {
  return (0, E.useMemo)(
    () =>
      e.reduce((e, n) => {
        let { eventName: r, handler: i } = n;
        return (
          (e[r] = (e) => {
            i(e, t);
          }),
          e
        );
      }, {}),
    [e, t],
  );
}
function bt(e) {
  return (0, E.useMemo)(() => (e ? U(e) : null), [e]);
}
var xt = [];
function St(e, t) {
  t === void 0 && (t = H);
  let [n] = e,
    r = bt(n ? b(n) : null),
    [i, a] = (0, E.useState)(xt);
  function o() {
    a(() => (e.length ? e.map((e) => (we(e) ? r : new je(t(e), e))) : xt));
  }
  let s = ut({ callback: o });
  return (
    C(() => {
      (s?.disconnect(), o(), e.forEach((e) => s?.observe(e)));
    }, [e]),
    i
  );
}
function Ct(e) {
  if (!e) return null;
  if (e.children.length > 1) return e;
  let t = e.children[0];
  return m(t) ? t : e;
}
function wt(e) {
  let { measure: t } = e,
    [n, r] = (0, E.useState)(null),
    i = ut({
      callback: (0, E.useCallback)(
        (e) => {
          for (let { target: n } of e)
            if (m(n)) {
              r((e) => {
                let r = t(n);
                return e ? { ...e, width: r.width, height: r.height } : r;
              });
              break;
            }
        },
        [t],
      ),
    }),
    a = (0, E.useCallback)(
      (e) => {
        let n = Ct(e);
        (i?.disconnect(), n && i?.observe(n), r(n ? t(n) : null));
      },
      [t, i],
    ),
    [o, s] = w(a);
  return (0, E.useMemo)(() => ({ nodeRef: o, rect: n, setRef: s }), [n, o, s]);
}
var Tt = [
    { sensor: We, options: {} },
    { sensor: ze, options: {} },
  ],
  Et = { current: {} },
  Dt = {
    draggable: { measure: ve },
    droppable: { measure: ve, strategy: rt.WhileDragging, frequency: it.Optimized },
    dragOverlay: { measure: H },
  },
  Ot = class extends Map {
    get(e) {
      return e == null ? void 0 : (super.get(e) ?? void 0);
    }
    toArray() {
      return Array.from(this.values());
    }
    getEnabled() {
      return this.toArray().filter((e) => {
        let { disabled: t } = e;
        return !t;
      });
    }
    getNodeFor(e) {
      return this.get(e)?.node.current ?? void 0;
    }
  },
  kt = {
    activatorEvent: null,
    active: null,
    activeNode: null,
    activeNodeRect: null,
    collisions: null,
    containerNodeRect: null,
    draggableNodes: new Map(),
    droppableRects: new Map(),
    droppableContainers: new Ot(),
    over: null,
    dragOverlay: { nodeRef: { current: null }, rect: null, setRef: j },
    scrollableAncestors: [],
    scrollableAncestorRects: [],
    measuringConfiguration: Dt,
    measureDroppableContainers: j,
    windowRect: null,
    measuringScheduled: !1,
  },
  At = {
    activatorEvent: null,
    activators: [],
    active: null,
    activeNodeRect: null,
    ariaDescribedById: { draggable: `` },
    dispatch: j,
    draggableNodes: new Map(),
    over: null,
    measureDroppableContainers: j,
  },
  jt = (0, E.createContext)(At),
  Mt = (0, E.createContext)(kt);
function Nt() {
  return {
    draggable: {
      active: null,
      initialCoordinates: { x: 0, y: 0 },
      nodes: new Map(),
      translate: { x: 0, y: 0 },
    },
    droppable: { containers: new Ot() },
  };
}
function Pt(e, t) {
  switch (t.type) {
    case A.DragStart:
      return {
        ...e,
        draggable: { ...e.draggable, initialCoordinates: t.initialCoordinates, active: t.active },
      };
    case A.DragMove:
      return e.draggable.active == null
        ? e
        : {
            ...e,
            draggable: {
              ...e.draggable,
              translate: {
                x: t.coordinates.x - e.draggable.initialCoordinates.x,
                y: t.coordinates.y - e.draggable.initialCoordinates.y,
              },
            },
          };
    case A.DragEnd:
    case A.DragCancel:
      return {
        ...e,
        draggable: {
          ...e.draggable,
          active: null,
          initialCoordinates: { x: 0, y: 0 },
          translate: { x: 0, y: 0 },
        },
      };
    case A.RegisterDroppable: {
      let { element: n } = t,
        { id: r } = n,
        i = new Ot(e.droppable.containers);
      return (i.set(r, n), { ...e, droppable: { ...e.droppable, containers: i } });
    }
    case A.SetDroppableDisabled: {
      let { id: n, key: r, disabled: i } = t,
        a = e.droppable.containers.get(n);
      if (!a || r !== a.key) return e;
      let o = new Ot(e.droppable.containers);
      return (
        o.set(n, { ...a, disabled: i }), { ...e, droppable: { ...e.droppable, containers: o } }
      );
    }
    case A.UnregisterDroppable: {
      let { id: n, key: r } = t,
        i = e.droppable.containers.get(n);
      if (!i || r !== i.key) return e;
      let a = new Ot(e.droppable.containers);
      return (a.delete(n), { ...e, droppable: { ...e.droppable, containers: a } });
    }
    default:
      return e;
  }
}
function Ft(e) {
  let { disabled: t } = e,
    { active: n, activatorEvent: r, draggableNodes: a } = (0, E.useContext)(jt),
    o = i(r),
    s = i(n?.id);
  return (
    (0, E.useEffect)(() => {
      if (!t && !r && o && s != null) {
        if (!S(o) || document.activeElement === o.target) return;
        let e = a.get(s);
        if (!e) return;
        let { activatorNode: t, node: n } = e;
        if (!t.current && !n.current) return;
        requestAnimationFrame(() => {
          for (let e of [t.current, n.current]) {
            if (!e) continue;
            let t = p(e);
            if (t) {
              t.focus();
              break;
            }
          }
        });
      }
    }, [r, t, a, s, o]),
    null
  );
}
function It(e, t) {
  let { transform: n, ...r } = t;
  return e != null && e.length ? e.reduce((e, t) => t({ transform: e, ...r }), n) : n;
}
function Lt(e) {
  return (0, E.useMemo)(
    () => ({
      draggable: { ...Dt.draggable, ...e?.draggable },
      droppable: { ...Dt.droppable, ...e?.droppable },
      dragOverlay: { ...Dt.dragOverlay, ...e?.dragOverlay },
    }),
    [e?.draggable, e?.droppable, e?.dragOverlay],
  );
}
function Rt(e) {
  let { activeNode: t, measure: n, initialRect: r, config: i = !0 } = e,
    a = (0, E.useRef)(!1),
    { x: o, y: s } = typeof i == `boolean` ? { x: i, y: i } : i;
  C(() => {
    if ((!o && !s) || !t) {
      a.current = !1;
      return;
    }
    if (a.current || !r) return;
    let e = t?.node.current;
    if (!e || e.isConnected === !1) return;
    let i = me(n(e), r);
    if (
      (o || (i.x = 0), s || (i.y = 0), (a.current = !0), Math.abs(i.x) > 0 || Math.abs(i.y) > 0)
    ) {
      let t = G(e);
      t && t.scrollBy({ top: i.y, left: i.x });
    }
  }, [t, o, s, r, n]);
}
var zt = (0, E.createContext)({ ...N, scaleX: 1, scaleY: 1 }),
  $;
(function (e) {
  ((e[(e.Uninitialized = 0)] = `Uninitialized`),
    (e[(e.Initializing = 1)] = `Initializing`),
    (e[(e.Initialized = 2)] = `Initialized`));
})(($ ||= {}));
var Bt = (0, E.memo)(function (e) {
    let {
        id: t,
        accessibility: n,
        autoScroll: i = !0,
        children: a,
        sensors: s = Tt,
        collisionDetection: c = fe,
        measuring: l,
        modifiers: u,
        ...d
      } = e,
      [f, p] = (0, E.useReducer)(Pt, void 0, Nt),
      [m, h] = ie(),
      [_, v] = (0, E.useState)($.Uninitialized),
      y = _ === $.Initialized,
      {
        draggable: { active: x, nodes: S, translate: w },
        droppable: { containers: D },
      } = f,
      te = x == null ? null : S.get(x),
      ne = (0, E.useRef)({ initial: null, translated: null }),
      O = (0, E.useMemo)(
        () => (x == null ? null : { id: x, data: te?.data ?? Et, rect: ne }),
        [x, te],
      ),
      k = (0, E.useRef)(null),
      [ae, oe] = (0, E.useState)(null),
      [j, ce] = (0, E.useState)(null),
      M = ee(d, Object.values(d)),
      N = r(`DndDescribedBy`, t),
      le = (0, E.useMemo)(() => D.getEnabled(), [D]),
      P = Lt(l),
      {
        droppableRects: F,
        measureDroppableContainers: I,
        measuringScheduled: R,
      } = ot(le, { dragging: y, dependencies: [w.x, w.y], config: P.droppable }),
      z = tt(S, x),
      ue = (0, E.useMemo)(() => (j ? o(j) : null), [j]),
      de = Pe(),
      me = ct(z, P.draggable.measure);
    Rt({
      activeNode: x == null ? null : S.get(x),
      config: de.layoutShiftCompensation,
      initialRect: me,
      measure: P.draggable.measure,
    });
    let B = ft(z, P.draggable.measure, me),
      ge = ft(z ? z.parentElement : null),
      V = (0, E.useRef)({
        activatorEvent: null,
        active: null,
        activeNode: z,
        collisionRect: null,
        collisions: null,
        droppableRects: F,
        draggableNodes: S,
        draggingNode: null,
        draggingNodeRect: null,
        droppableContainers: D,
        over: null,
        scrollableAncestors: [],
        scrollAdjustedTranslate: null,
      }),
      _e = D.getNodeFor(V.current.over?.id),
      H = wt({ measure: P.dragOverlay.measure }),
      ve = H.nodeRef.current ?? z,
      U = y ? (H.rect ?? B) : null,
      ye = !!(H.nodeRef.current && H.rect),
      be = pt(ye ? null : B),
      W = bt(ve ? b(ve) : null),
      G = ht(y ? (_e ?? z) : null),
      K = St(G),
      xe = It(u, {
        transform: { x: w.x - be.x, y: w.y - be.y, scaleX: 1, scaleY: 1 },
        activatorEvent: j,
        active: O,
        activeNodeRect: B,
        containerNodeRect: ge,
        draggingNodeRect: U,
        over: V.current.over,
        overlayNodeRect: H.rect,
        scrollableAncestors: G,
        scrollableAncestorRects: K,
        windowRect: W,
      }),
      Se = ue ? g(ue, w) : null,
      Ce = gt(G),
      q = _t(Ce),
      we = _t(Ce, [B]),
      J = g(xe, q),
      Y = U ? he(U, xe) : null,
      Te =
        O && Y
          ? c({
              active: O,
              collisionRect: Y,
              droppableRects: F,
              droppableContainers: le,
              pointerCoordinates: Se,
            })
          : null,
      Ee = L(Te, `id`),
      [X, De] = (0, E.useState)(null),
      Oe = pe(ye ? xe : g(xe, we), X?.rect ?? null, B),
      ke = (0, E.useRef)(null),
      Ae = (0, E.useCallback)(
        (e, t) => {
          let { sensor: n, options: r } = t;
          if (k.current == null) return;
          let i = S.get(k.current);
          if (!i) return;
          let a = e.nativeEvent,
            o = new n({
              active: k.current,
              activeNode: i,
              event: a,
              options: r,
              context: V,
              onAbort(e) {
                if (!S.get(e)) return;
                let { onDragAbort: t } = M.current,
                  n = { id: e };
                (t?.(n), m({ type: `onDragAbort`, event: n }));
              },
              onPending(e, t, n, r) {
                if (!S.get(e)) return;
                let { onDragPending: i } = M.current,
                  a = { id: e, constraint: t, initialCoordinates: n, offset: r };
                (i?.(a), m({ type: `onDragPending`, event: a }));
              },
              onStart(e) {
                let t = k.current;
                if (t == null) return;
                let n = S.get(t);
                if (!n) return;
                let { onDragStart: r } = M.current,
                  i = { activatorEvent: a, active: { id: t, data: n.data, rect: ne } };
                (0, T.unstable_batchedUpdates)(() => {
                  (r?.(i),
                    v($.Initializing),
                    p({ type: A.DragStart, initialCoordinates: e, active: t }),
                    m({ type: `onDragStart`, event: i }),
                    oe(ke.current),
                    ce(a));
                });
              },
              onMove(e) {
                p({ type: A.DragMove, coordinates: e });
              },
              onEnd: s(A.DragEnd),
              onCancel: s(A.DragCancel),
            });
          ke.current = o;
          function s(e) {
            return async function () {
              let { active: t, collisions: n, over: r, scrollAdjustedTranslate: i } = V.current,
                o = null;
              if (t && i) {
                let { cancelDrop: s } = M.current;
                ((o = { activatorEvent: a, active: t, collisions: n, delta: i, over: r }),
                  e === A.DragEnd &&
                    typeof s == `function` &&
                    (await Promise.resolve(s(o))) &&
                    (e = A.DragCancel));
              }
              ((k.current = null),
                (0, T.unstable_batchedUpdates)(() => {
                  (p({ type: e }),
                    v($.Uninitialized),
                    De(null),
                    oe(null),
                    ce(null),
                    (ke.current = null));
                  let t = e === A.DragEnd ? `onDragEnd` : `onDragCancel`;
                  if (o) {
                    let e = M.current[t];
                    (e?.(o), m({ type: t, event: o }));
                  }
                }));
            };
          }
        },
        [S],
      ),
      je = nt(
        s,
        (0, E.useCallback)(
          (e, t) => (n, r) => {
            let i = n.nativeEvent,
              a = S.get(r);
            if (k.current !== null || !a || i.dndKit || i.defaultPrevented) return;
            let o = { active: a };
            e(n, t.options, o) === !0 &&
              ((i.dndKit = { capturedBy: t.sensor }), (k.current = r), Ae(n, t));
          },
          [S, Ae],
        ),
      );
    (vt(s),
      C(() => {
        B && _ === $.Initializing && v($.Initialized);
      }, [B, _]),
      (0, E.useEffect)(() => {
        let { onDragMove: e } = M.current,
          { active: t, activatorEvent: n, collisions: r, over: i } = V.current;
        if (!t || !n) return;
        let a = { active: t, activatorEvent: n, collisions: r, delta: { x: J.x, y: J.y }, over: i };
        (0, T.unstable_batchedUpdates)(() => {
          (e?.(a), m({ type: `onDragMove`, event: a }));
        });
      }, [J.x, J.y]),
      (0, E.useEffect)(() => {
        let {
          active: e,
          activatorEvent: t,
          collisions: n,
          droppableContainers: r,
          scrollAdjustedTranslate: i,
        } = V.current;
        if (!e || k.current == null || !t || !i) return;
        let { onDragOver: a } = M.current,
          o = r.get(Ee),
          s =
            o && o.rect.current
              ? { id: o.id, rect: o.rect.current, data: o.data, disabled: o.disabled }
              : null,
          c = { active: e, activatorEvent: t, collisions: n, delta: { x: i.x, y: i.y }, over: s };
        (0, T.unstable_batchedUpdates)(() => {
          (De(s), a?.(c), m({ type: `onDragOver`, event: c }));
        });
      }, [Ee]),
      C(() => {
        ((V.current = {
          activatorEvent: j,
          active: O,
          activeNode: z,
          collisionRect: Y,
          collisions: Te,
          droppableRects: F,
          draggableNodes: S,
          draggingNode: ve,
          draggingNodeRect: U,
          droppableContainers: D,
          over: X,
          scrollableAncestors: G,
          scrollAdjustedTranslate: J,
        }),
          (ne.current = { initial: U, translated: Y }));
      }, [O, z, Te, Y, S, ve, U, F, D, X, G, J]),
      Qe({
        ...de,
        delta: w,
        draggingRect: Y,
        pointerCoordinates: Se,
        scrollableAncestors: G,
        scrollableAncestorRects: K,
      }));
    let Me = (0, E.useMemo)(
        () => ({
          active: O,
          activeNode: z,
          activeNodeRect: B,
          activatorEvent: j,
          collisions: Te,
          containerNodeRect: ge,
          dragOverlay: H,
          draggableNodes: S,
          droppableContainers: D,
          droppableRects: F,
          over: X,
          measureDroppableContainers: I,
          scrollableAncestors: G,
          scrollableAncestorRects: K,
          measuringConfiguration: P,
          measuringScheduled: R,
          windowRect: W,
        }),
        [O, z, B, j, Te, ge, H, S, D, F, X, I, G, K, P, R, W],
      ),
      Ne = (0, E.useMemo)(
        () => ({
          activatorEvent: j,
          activators: je,
          active: O,
          activeNodeRect: B,
          ariaDescribedById: { draggable: N },
          dispatch: p,
          draggableNodes: S,
          over: X,
          measureDroppableContainers: I,
        }),
        [j, je, O, B, p, N, S, X, I],
      );
    return E.createElement(
      re.Provider,
      { value: h },
      E.createElement(
        jt.Provider,
        { value: Ne },
        E.createElement(Mt.Provider, { value: Me }, E.createElement(zt.Provider, { value: Oe }, a)),
        E.createElement(Ft, { disabled: n?.restoreFocus === !1 }),
      ),
      E.createElement(se, { ...n, hiddenTextDescribedById: N }),
    );
    function Pe() {
      let e = ae?.autoScrollEnabled === !1,
        t = typeof i == `object` ? i.enabled === !1 : i === !1,
        n = y && !e && !t;
      return typeof i == `object` ? { ...i, enabled: n } : { enabled: n };
    }
  }),
  Vt = (0, E.createContext)(null),
  Ht = `button`,
  Ut = `Draggable`;
function Wt(e) {
  let { id: t, data: n, disabled: i = !1, attributes: a } = e,
    o = r(Ut),
    {
      activators: s,
      activatorEvent: c,
      active: l,
      activeNodeRect: u,
      ariaDescribedById: d,
      draggableNodes: f,
      over: p,
    } = (0, E.useContext)(jt),
    { role: m = Ht, roleDescription: h = `draggable`, tabIndex: g = 0 } = a ?? {},
    _ = l?.id === t,
    v = (0, E.useContext)(_ ? zt : Vt),
    [y, b] = w(),
    [x, S] = w(),
    T = yt(s, t),
    D = ee(n);
  return (
    C(
      () => (
        f.set(t, { id: t, key: o, node: y, activatorNode: x, data: D }),
        () => {
          let e = f.get(t);
          e && e.key === o && f.delete(t);
        }
      ),
      [f, t],
    ),
    {
      active: l,
      activatorEvent: c,
      activeNodeRect: u,
      attributes: (0, E.useMemo)(
        () => ({
          role: m,
          tabIndex: g,
          "aria-disabled": i,
          "aria-pressed": _ && m === Ht ? !0 : void 0,
          "aria-roledescription": h,
          "aria-describedby": d.draggable,
        }),
        [i, m, g, _, h, d.draggable],
      ),
      isDragging: _,
      listeners: i ? void 0 : T,
      node: y,
      over: p,
      setNodeRef: b,
      setActivatorNodeRef: S,
      transform: v,
    }
  );
}
function Gt() {
  return (0, E.useContext)(Mt);
}
var Kt = `Droppable`,
  qt = { timeout: 25 };
function Jt(e) {
  let { data: t, disabled: n = !1, id: i, resizeObserverConfig: a } = e,
    o = r(Kt),
    { active: s, dispatch: c, over: l, measureDroppableContainers: u } = (0, E.useContext)(jt),
    d = (0, E.useRef)({ disabled: n }),
    f = (0, E.useRef)(!1),
    p = (0, E.useRef)(null),
    m = (0, E.useRef)(null),
    { disabled: h, updateMeasurementsFor: g, timeout: _ } = { ...qt, ...a },
    v = ee(g ?? i),
    y = ut({
      callback: (0, E.useCallback)(() => {
        f.current
          ? (m.current != null && clearTimeout(m.current),
            (m.current = setTimeout(() => {
              (u(Array.isArray(v.current) ? v.current : [v.current]), (m.current = null));
            }, _)))
          : (f.current = !0);
      }, [_]),
      disabled: h || !s,
    }),
    b = (0, E.useCallback)(
      (e, t) => {
        y && (t && (y.unobserve(t), (f.current = !1)), e && y.observe(e));
      },
      [y],
    ),
    [x, S] = w(b),
    C = ee(t);
  return (
    (0, E.useEffect)(() => {
      y && x.current && (y.disconnect(), (f.current = !1), y.observe(x.current));
    }, [x, y]),
    (0, E.useEffect)(
      () => (
        c({
          type: A.RegisterDroppable,
          element: { id: i, key: o, disabled: n, node: x, rect: p, data: C },
        }),
        () => c({ type: A.UnregisterDroppable, key: o, id: i })
      ),
      [i],
    ),
    (0, E.useEffect)(() => {
      n !== d.current.disabled &&
        (c({ type: A.SetDroppableDisabled, id: i, key: o, disabled: n }), (d.current.disabled = n));
    }, [i, o, n, c]),
    { active: s, rect: p, isOver: l?.id === i, node: x, over: l, setNodeRef: S }
  );
}
function Yt(e, t, n) {
  let r = e.slice();
  return (r.splice(n < 0 ? r.length + n : n, 0, r.splice(t, 1)[0]), r);
}
function Xt(e, t) {
  return e.reduce((e, n, r) => {
    let i = t.get(n);
    return (i && (e[r] = i), e);
  }, Array(e.length));
}
function Zt(e) {
  return e !== null && e >= 0;
}
function Qt(e, t) {
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function $t(e) {
  return typeof e == `boolean` ? { draggable: e, droppable: e } : e;
}
var en = { scaleX: 1, scaleY: 1 },
  tn = (e) => {
    let { rects: t, activeNodeRect: n, activeIndex: r, overIndex: i, index: a } = e,
      o = t[r] ?? n;
    if (!o) return null;
    let s = nn(t, a, r);
    if (a === r) {
      let e = t[i];
      return e
        ? { x: r < i ? e.left + e.width - (o.left + o.width) : e.left - o.left, y: 0, ...en }
        : null;
    }
    return a > r && a <= i
      ? { x: -o.width - s, y: 0, ...en }
      : a < r && a >= i
        ? { x: o.width + s, y: 0, ...en }
        : { x: 0, y: 0, ...en };
  };
function nn(e, t, n) {
  let r = e[t],
    i = e[t - 1],
    a = e[t + 1];
  return !r || (!i && !a)
    ? 0
    : n < t
      ? i
        ? r.left - (i.left + i.width)
        : a.left - (r.left + r.width)
      : a
        ? a.left - (r.left + r.width)
        : r.left - (i.left + i.width);
}
var rn = (e) => {
    let { rects: t, activeIndex: n, overIndex: r, index: i } = e,
      a = Yt(t, r, n),
      o = t[i],
      s = a[i];
    return !s || !o
      ? null
      : {
          x: s.left - o.left,
          y: s.top - o.top,
          scaleX: s.width / o.width,
          scaleY: s.height / o.height,
        };
  },
  an = { scaleX: 1, scaleY: 1 },
  on = (e) => {
    let { activeIndex: t, activeNodeRect: n, index: r, rects: i, overIndex: a } = e,
      o = i[t] ?? n;
    if (!o) return null;
    if (r === t) {
      let e = i[a];
      return e
        ? { x: 0, y: t < a ? e.top + e.height - (o.top + o.height) : e.top - o.top, ...an }
        : null;
    }
    let s = sn(i, r, t);
    return r > t && r <= a
      ? { x: 0, y: -o.height - s, ...an }
      : r < t && r >= a
        ? { x: 0, y: o.height + s, ...an }
        : { x: 0, y: 0, ...an };
  };
function sn(e, t, n) {
  let r = e[t],
    i = e[t - 1],
    a = e[t + 1];
  return r
    ? n < t
      ? i
        ? r.top - (i.top + i.height)
        : a
          ? a.top - (r.top + r.height)
          : 0
      : a
        ? a.top - (r.top + r.height)
        : i
          ? r.top - (i.top + i.height)
          : 0
    : 0;
}
var cn = `Sortable`,
  ln = E.createContext({
    activeIndex: -1,
    containerId: cn,
    disableTransforms: !1,
    items: [],
    overIndex: -1,
    useDragOverlay: !1,
    sortedRects: [],
    strategy: rn,
    disabled: { draggable: !1, droppable: !1 },
  });
function un(e) {
  let { children: t, id: n, items: i, strategy: a = rn, disabled: o = !1 } = e,
    { active: s, dragOverlay: c, droppableRects: l, over: u, measureDroppableContainers: d } = Gt(),
    f = r(cn, n),
    p = c.rect !== null,
    m = (0, E.useMemo)(() => i.map((e) => (typeof e == `object` && `id` in e ? e.id : e)), [i]),
    h = s != null,
    g = s ? m.indexOf(s.id) : -1,
    _ = u ? m.indexOf(u.id) : -1,
    v = (0, E.useRef)(m),
    y = !Qt(m, v.current),
    b = (_ !== -1 && g === -1) || y,
    x = $t(o);
  (C(() => {
    y && h && d(m);
  }, [y, m, h, d]),
    (0, E.useEffect)(() => {
      v.current = m;
    }, [m]));
  let S = (0, E.useMemo)(
    () => ({
      activeIndex: g,
      containerId: f,
      disabled: x,
      disableTransforms: b,
      items: m,
      overIndex: _,
      useDragOverlay: p,
      sortedRects: Xt(m, l),
      strategy: a,
    }),
    [g, f, x.draggable, x.droppable, b, m, _, l, p, a],
  );
  return E.createElement(ln.Provider, { value: S }, t);
}
var dn = (e) => {
    let { id: t, items: n, activeIndex: r, overIndex: i } = e;
    return Yt(n, r, i).indexOf(t);
  },
  fn = (e) => {
    let {
      containerId: t,
      isSorting: n,
      wasDragging: r,
      index: i,
      items: a,
      newIndex: o,
      previousItems: s,
      previousContainerId: c,
      transition: l,
    } = e;
    return !l || !r || (s !== a && i === o) ? !1 : n ? !0 : o !== i && t === c;
  },
  pn = { duration: 200, easing: `ease` },
  mn = `transform`,
  hn = x.Transition.toString({ property: mn, duration: 0, easing: `linear` }),
  gn = { roleDescription: `sortable` };
function _n(e) {
  let { disabled: t, index: n, node: r, rect: i } = e,
    [a, o] = (0, E.useState)(null),
    s = (0, E.useRef)(n);
  return (
    C(() => {
      if (!t && n !== s.current && r.current) {
        let e = i.current;
        if (e) {
          let t = H(r.current, { ignoreTransform: !0 }),
            n = {
              x: e.left - t.left,
              y: e.top - t.top,
              scaleX: e.width / t.width,
              scaleY: e.height / t.height,
            };
          (n.x || n.y) && o(n);
        }
      }
      n !== s.current && (s.current = n);
    }, [t, n, r, i]),
    (0, E.useEffect)(() => {
      a && o(null);
    }, [a]),
    a
  );
}
function vn(e) {
  let {
      animateLayoutChanges: t = fn,
      attributes: n,
      disabled: r,
      data: i,
      getNewIndex: a = dn,
      id: o,
      strategy: s,
      resizeObserverConfig: c,
      transition: l = pn,
    } = e,
    {
      items: u,
      containerId: d,
      activeIndex: p,
      disabled: m,
      disableTransforms: h,
      sortedRects: g,
      overIndex: _,
      useDragOverlay: v,
      strategy: y,
    } = (0, E.useContext)(ln),
    b = yn(r, m),
    C = u.indexOf(o),
    w = (0, E.useMemo)(
      () => ({ sortable: { containerId: d, index: C, items: u }, ...i }),
      [d, i, C, u],
    ),
    ee = (0, E.useMemo)(() => u.slice(u.indexOf(o)), [u, o]),
    {
      rect: T,
      node: D,
      isOver: te,
      setNodeRef: ne,
    } = Jt({
      id: o,
      data: w,
      disabled: b.droppable,
      resizeObserverConfig: { updateMeasurementsFor: ee, ...c },
    }),
    {
      active: O,
      activatorEvent: re,
      activeNodeRect: k,
      attributes: ie,
      setNodeRef: ae,
      listeners: oe,
      isDragging: se,
      over: A,
      setActivatorNodeRef: j,
      transform: ce,
    } = Wt({ id: o, data: w, attributes: { ...gn, ...n }, disabled: b.draggable }),
    M = f(ne, ae),
    N = !!O,
    le = N && !h && Zt(p) && Zt(_),
    P = !v && se,
    F = le
      ? ((P && le ? ce : null) ??
        (s ?? y)({ rects: g, activeNodeRect: k, activeIndex: p, overIndex: _, index: C }))
      : null,
    I = Zt(p) && Zt(_) ? a({ id: o, items: u, activeIndex: p, overIndex: _ }) : C,
    L = O?.id,
    R = (0, E.useRef)({ activeId: L, items: u, newIndex: I, containerId: d }),
    z = u !== R.current.items,
    ue = t({
      active: O,
      containerId: d,
      isDragging: se,
      isSorting: N,
      id: o,
      index: C,
      items: u,
      newIndex: R.current.newIndex,
      previousItems: R.current.items,
      previousContainerId: R.current.containerId,
      transition: l,
      wasDragging: R.current.activeId != null,
    }),
    de = _n({ disabled: !ue, index: C, node: D, rect: T });
  return (
    (0, E.useEffect)(() => {
      (N && R.current.newIndex !== I && (R.current.newIndex = I),
        d !== R.current.containerId && (R.current.containerId = d),
        u !== R.current.items && (R.current.items = u));
    }, [N, I, d, u]),
    (0, E.useEffect)(() => {
      if (L === R.current.activeId) return;
      if (L != null && R.current.activeId == null) {
        R.current.activeId = L;
        return;
      }
      let e = setTimeout(() => {
        R.current.activeId = L;
      }, 50);
      return () => clearTimeout(e);
    }, [L]),
    {
      active: O,
      activeIndex: p,
      attributes: ie,
      data: w,
      rect: T,
      index: C,
      newIndex: I,
      items: u,
      isOver: te,
      isSorting: N,
      isDragging: se,
      listeners: oe,
      node: D,
      overIndex: _,
      over: A,
      setNodeRef: M,
      setActivatorNodeRef: j,
      setDroppableNodeRef: ne,
      setDraggableNodeRef: ae,
      transform: de ?? F,
      transition: fe(),
    }
  );
  function fe() {
    if (de || (z && R.current.newIndex === C)) return hn;
    if (!((P && !S(re)) || !l) && (N || ue)) return x.Transition.toString({ ...l, property: mn });
  }
}
function yn(e, t) {
  return typeof e == `boolean`
    ? { draggable: e, droppable: !1 }
    : { draggable: e?.draggable ?? t.draggable, droppable: e?.droppable ?? t.droppable };
}
function bn(e) {
  if (!e) return !1;
  let t = e.data.current;
  return !!(
    t &&
    `sortable` in t &&
    typeof t.sortable == `object` &&
    `containerId` in t.sortable &&
    `items` in t.sortable &&
    `index` in t.sortable
  );
}
var xn = [Q.Down, Q.Right, Q.Up, Q.Left],
  Sn = (e, t) => {
    let {
      context: {
        active: n,
        collisionRect: r,
        droppableRects: i,
        droppableContainers: a,
        over: o,
        scrollableAncestors: s,
      },
    } = t;
    if (xn.includes(e.code)) {
      if ((e.preventDefault(), !n || !r)) return;
      let t = [];
      a.getEnabled().forEach((n) => {
        if (!n || (n != null && n.disabled)) return;
        let a = i.get(n.id);
        if (a)
          switch (e.code) {
            case Q.Down:
              r.top < a.top && t.push(n);
              break;
            case Q.Up:
              r.top > a.top && t.push(n);
              break;
            case Q.Left:
              r.left > a.left && t.push(n);
              break;
            case Q.Right:
              r.left < a.left && t.push(n);
          }
      });
      let c = ue({
          active: n,
          collisionRect: r,
          droppableRects: i,
          droppableContainers: t,
          pointerCoordinates: null,
        }),
        l = L(c, `id`);
      if ((l === o?.id && c.length > 1 && (l = c[1].id), l != null)) {
        let e = a.get(n.id),
          t = a.get(l),
          o = t ? i.get(t.id) : null,
          c = t?.node.current;
        if (c && o && e && t) {
          let n = W(c).some((e, t) => s[t] !== e),
            i = Cn(e, t),
            a = wn(e, t),
            l =
              n || !i
                ? { x: 0, y: 0 }
                : { x: a ? r.width - o.width : 0, y: a ? r.height - o.height : 0 },
            u = { x: o.left, y: o.top };
          return l.x && l.y ? u : h(u, l);
        }
      }
    }
  };
function Cn(e, t) {
  return !bn(e) || !bn(t)
    ? !1
    : e.data.current.sortable.containerId === t.data.current.sortable.containerId;
}
function wn(e, t) {
  return !bn(e) || !bn(t) || !Cn(e, t)
    ? !1
    : e.data.current.sortable.index < t.data.current.sortable.index;
}
export {
  Sn as a,
  Bt as c,
  z as d,
  Wt as f,
  tn as i,
  ze as l,
  M as m,
  Yt as n,
  vn as o,
  ce as p,
  fn as r,
  on as s,
  un as t,
  We as u,
};
