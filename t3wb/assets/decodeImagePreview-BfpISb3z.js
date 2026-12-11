import { t as e } from "./readBinaryPreview-BdVxued0.js";
async function t(t, n, r) {
  let i = new Worker(
      new URL(
        new URL(`imageDecode.worker-CTgHw-uW.js`, import.meta.url).href,
        `` + import.meta.url,
      ),
      { type: `module` },
    ),
    a = new AbortController();
  try {
    return await new Promise((o, s) => {
      let c = (e) => s(Error(e)),
        l = () => c(`Image decoding cancelled.`);
      if ((r.addEventListener(`abort`, l, { signal: a.signal }), r.aborted)) return l();
      let u = setTimeout(() => c(`This image took too long to decode.`), 3e4);
      (a.signal.addEventListener(`abort`, () => clearTimeout(u), { once: !0 }),
        i.addEventListener(`error`, () => c(`Could not load the image decoder.`)),
        i.addEventListener(`message`, (e) => {
          e.data.blob ? o(e.data.blob) : c(e.data.error ?? `Could not decode this image.`);
        }),
        e(t, a.signal).then((e) => i.postMessage({ bytes: e, heif: n }, [e]), s));
    });
  } finally {
    (a.abort(), i.terminate());
  }
}
export { t as decodeImagePreview };
