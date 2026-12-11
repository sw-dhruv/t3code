import { ot as e, xd as t } from "./utils-1Y4QGQo8.js";
function n(e) {
  return e.kind === `browser`
    ? `browser:${e.tabId}`
    : `device:${encodeURIComponent(e.hostId)}:${encodeURIComponent(e.deviceId)}`;
}
var r = (e) => ({ kind: `browser`, tabId: e }),
  i = e()((e) => ({
    byThreadKey: {},
    open: (r, i) =>
      e((e) => {
        let a = t(r),
          o = e.byThreadKey[a];
        return o && n(o.source) === n(i)
          ? e
          : {
              byThreadKey: {
                ...e.byThreadKey,
                [a]: {
                  source: i,
                  position: o?.position ?? null,
                  width: o?.width ?? null,
                  lastInteraction: o?.lastInteraction ?? `drag`,
                },
              },
            };
      }),
    close: (n) =>
      e((e) => {
        let r = t(n);
        if (!(r in e.byThreadKey)) return e;
        let { [r]: i, ...a } = e.byThreadKey;
        return { byThreadKey: a };
      }),
    move: (r, i, a) =>
      e((e) => {
        let o = t(r),
          s = e.byThreadKey[o];
        return !s ||
          n(s.source) !== i ||
          (s.position?.x === a.x && s.position.y === a.y && s.lastInteraction === `drag`)
          ? e
          : {
              byThreadKey: {
                ...e.byThreadKey,
                [o]: { ...s, position: a, lastInteraction: `drag` },
              },
            };
      }),
    resize: (r, i, a, o) =>
      e((e) => {
        let s = t(r),
          c = e.byThreadKey[s];
        return !c ||
          n(c.source) !== i ||
          (c.width === a &&
            c.lastInteraction === `resize` &&
            (!o || (c.position?.x === o.x && c.position.y === o.y)))
          ? e
          : {
              byThreadKey: {
                ...e.byThreadKey,
                [s]: { ...c, width: a, position: o ?? c.position, lastInteraction: `resize` },
              },
            };
      }),
    removeThread: (n) =>
      e((e) => {
        let r = t(n);
        if (!(r in e.byThreadKey)) return e;
        let { [r]: i, ...a } = e.byThreadKey;
        return { byThreadKey: a };
      }),
  }));
function a(e, n) {
  return n ? (e[t(n)] ?? null) : null;
}
function o(e, t) {
  let n = a(e, t)?.source;
  return n?.kind === `browser` ? n.tabId : null;
}
export { i as a, o as i, n, a as r, r as t };
