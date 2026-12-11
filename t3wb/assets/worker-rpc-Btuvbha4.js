import { _C as e, yC as t } from "./utils-1Y4QGQo8.js";
var n = class extends t()(`SupersededError`, { message: e }) {},
  r = class extends t()(`WorkerClosedError`, { message: e }) {};
function i(e) {
  let t = new Map(),
    i = { next: 0, failure: void 0 },
    o = (n) => {
      ((i.failure ??= n), t.forEach((e) => e.reject(n)), t.clear(), e.terminate());
    };
  return (
    e.addEventListener(`message`, (e) => {
      let n = t.get(e.data.id);
      n ? (t.delete(e.data.id), n.settle(e.data)) : e.data.ok && a(e.data.transferred);
    }),
    e.addEventListener(`error`, (e) =>
      o(new r({ message: e.message || `The Office engine stopped` })),
    ),
    e.addEventListener(`messageerror`, () =>
      o(new r({ message: `The Office engine sent an unreadable reply` })),
    ),
    {
      call(a, s, c = {}) {
        if (i.failure) return Promise.reject(i.failure);
        if (c.signal?.aborted) return Promise.reject(new r({ message: `The call was aborted` }));
        let l = ++i.next;
        return new Promise((i, u) => {
          let d = setTimeout(
              () =>
                o(
                  new r({
                    message: `This document took too long to preview. Open it in another app.`,
                  }),
                ),
              3e4,
            ),
            f = () => {
              (clearTimeout(d),
                t.delete(l),
                u(new r({ message: `The call was aborted` })),
                e.postMessage({ cancel: l }, []));
            };
          (c.signal?.addEventListener(`abort`, f, { once: !0 }),
            t.set(l, {
              settle: (e) => {
                if ((clearTimeout(d), c.signal?.removeEventListener(`abort`, f), !e.ok))
                  return u(e.superseded ? new n({ message: e.message }) : Error(e.message));
                i(e.value);
              },
              reject: (e) => {
                (clearTimeout(d), c.signal?.removeEventListener(`abort`, f), u(e));
              },
            }),
            e.postMessage({ id: l, method: a, key: c.key, input: s }, [...(c.transfer ?? [])]));
        });
      },
      close() {
        o(new r({ message: `The Office engine was closed` }));
      },
    }
  );
}
function a(e) {
  e.forEach((e) => {
    e instanceof ImageBitmap && e.close();
  });
}
export { i as n, n as t };
