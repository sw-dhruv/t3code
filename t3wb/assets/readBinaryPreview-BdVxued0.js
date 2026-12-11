import "./rolldown-runtime-COiEfhsA.js";
import { t as e } from "./jszip.min-BfmfnPqa.js";
e();
var t = 52428800;
async function n(e, n) {
  let r = await fetch(e, { signal: n });
  if (!r.ok) throw Error(`The file could not be loaded. Close it and try again.`);
  if (Number(r.headers.get(`content-length`)) > t)
    throw Error(`Preview limited to files under 50 MB.`);
  let i = r.body?.getReader();
  if (!i) throw Error(`The file is unavailable.`);
  let a = [],
    o = 0;
  try {
    for (;;) {
      let { value: e, done: n } = await i.read();
      if (n) break;
      if (((o += e.length), o > t)) throw Error(`Preview limited to files under 50 MB.`);
      a.push(e);
    }
  } finally {
    await i.cancel();
  }
  return new Blob(a).arrayBuffer();
}
export { n as t };
