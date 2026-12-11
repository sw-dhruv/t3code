import { o as e, s as t } from "./utilities.esm-B-gefKmB.js";
var n = class {
  props;
  static activators = [
    { eventName: `onPointerDown`, handler: ({ nativeEvent: e }) => e.isPrimary && e.button === 0 },
  ];
  autoScrollEnabled = !0;
  phase = `pending`;
  pointer;
  document;
  window;
  constructor(n) {
    ((this.props = n),
      (this.pointer = n.event),
      (this.document = e(this.pointer.target)),
      (this.window = t(this.pointer.target)),
      this.document.addEventListener(`pointermove`, this.move, { passive: !1, capture: !0 }),
      this.document.addEventListener(`pointerup`, this.end, { capture: !0 }),
      this.document.addEventListener(`pointercancel`, this.pointerCancel, { capture: !0 }),
      this.document.addEventListener(`keydown`, this.keydown, { capture: !0 }),
      this.document.addEventListener(`visibilitychange`, this.visibilityChange),
      this.window.addEventListener(`blur`, this.cancel),
      this.window.addEventListener(`pagehide`, this.cancel),
      this.window.addEventListener(`resize`, this.cancel),
      this.document.addEventListener(`dragstart`, this.preventDefault),
      this.document.addEventListener(`contextmenu`, this.preventDefault),
      n.options.onAttach(this),
      n.onPending(n.active, { distance: n.options.distance }, this.coordinates()));
  }
  coordinates = () => ({ x: this.pointer.clientX, y: this.pointer.clientY });
  preventDefault = (e) => e.preventDefault();
  clearClickSuppression = () => {
    (this.document.removeEventListener(`click`, this.suppressClick, { capture: !0 }),
      this.document.removeEventListener(`pointerdown`, this.clearClickSuppression, {
        capture: !0,
      }));
  };
  suppressClick = (e) => {
    (e.stopPropagation(), this.clearClickSuppression());
  };
  clearSelection = () => this.document.getSelection()?.removeAllRanges();
  move = (e) => {
    if (this.phase === `finished` || e.pointerId !== this.pointer.pointerId) return;
    let t = { x: e.clientX, y: e.clientY };
    if (!(e.buttons & 1))
      return this.phase === `pending`
        ? this.finish(!1)
        : (this.props.options.onDrop?.(t), this.cancel());
    if (this.phase === `pending`) {
      let t = { x: e.clientX - this.pointer.clientX, y: e.clientY - this.pointer.clientY };
      if (Math.hypot(t.x, t.y) <= this.props.options.distance) {
        this.props.onPending(
          this.props.active,
          { distance: this.props.options.distance },
          this.coordinates(),
          t,
        );
        return;
      }
      ((this.phase = `dragging`),
        this.document.addEventListener(`click`, this.suppressClick, { capture: !0 }),
        this.document.addEventListener(`selectionchange`, this.clearSelection),
        this.clearSelection(),
        this.props.onStart(this.coordinates()));
    }
    if (this.phase === `dragging`) {
      if ((e.cancelable && e.preventDefault(), this.props.options.onMove?.(t) === !0)) return;
      this.props.onMove(t);
    }
  };
  end = (e) => {
    if (e.pointerId !== this.pointer.pointerId) return;
    let t =
      this.phase === `dragging` &&
      this.props.options.onDrop?.({ x: e.clientX, y: e.clientY }) === !0;
    this.finish(t);
  };
  pointerCancel = (e) => {
    e.pointerId === this.pointer.pointerId && this.cancel();
  };
  keydown = (e) => {
    e.code === `Escape` && this.cancel();
  };
  visibilityChange = () => {
    this.document.hidden && this.cancel();
  };
  cancel = () => this.finish(!0);
  finish(e) {
    if (this.phase === `finished`) return;
    let t = this.phase === `pending`;
    ((this.phase = `finished`),
      this.document.removeEventListener(`pointermove`, this.move, { capture: !0 }),
      this.document.removeEventListener(`pointerup`, this.end, { capture: !0 }),
      this.document.removeEventListener(`pointercancel`, this.pointerCancel, { capture: !0 }),
      this.document.removeEventListener(`keydown`, this.keydown, { capture: !0 }),
      this.document.removeEventListener(`visibilitychange`, this.visibilityChange),
      this.window.removeEventListener(`blur`, this.cancel),
      this.window.removeEventListener(`pagehide`, this.cancel),
      this.window.removeEventListener(`resize`, this.cancel),
      this.document.removeEventListener(`dragstart`, this.preventDefault),
      this.document.removeEventListener(`contextmenu`, this.preventDefault),
      this.document.removeEventListener(`selectionchange`, this.clearSelection),
      (!t || e) &&
        (this.document.addEventListener(`click`, this.suppressClick, { capture: !0 }),
        this.document.addEventListener(`pointerdown`, this.clearClickSuppression, {
          capture: !0,
        })));
    try {
      this.props.options.onFinish(!t);
    } finally {
      (t && this.props.onAbort(this.props.active), e ? this.props.onCancel() : this.props.onEnd());
    }
  }
};
export { n as t };
