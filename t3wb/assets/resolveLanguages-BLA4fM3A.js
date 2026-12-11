const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["./langs-BD0d7eUX.js", "./preload-helper-CRzLMJPS.js"]),
) => i.map((i) => d[i]);
import { t as e } from "./preload-helper-CRzLMJPS.js";
import { r as t } from "./themeResolver-DthfXpZH.js";
import { i as n, n as r, r as i } from "./constants-CmGPilXJ.js";
async function a(a) {
  if (typeof __DIFFS_WORKER__ < `u` ? __DIFFS_WORKER__ : t())
    throw Error(
      `resolveLanguage("${a}") cannot be called from a worker context. Languages must be pre-resolved on the main thread and passed to the worker via the resolvedLanguages parameter.`,
    );
  let o = n.get(a);
  if (o != null) return o;
  let s = (async () => {
    let t = r.get(a);
    if (t == null) {
      let { bundledLanguages: n } = await e(
        async () => {
          let { bundledLanguages: e } = await import(`./langs-BD0d7eUX.js`);
          return { bundledLanguages: e };
        },
        __vite__mapDeps([0, 1]),
        import.meta.url,
      );
      Object.prototype.hasOwnProperty.call(n, a) && (t = n[a]);
    }
    if (t == null) throw Error(`resolveLanguage: "${a}" not found in bundled or custom languages`);
    let { default: n } = await t(),
      o = { name: a, data: n };
    return (i.has(a) || i.set(a, o), o);
  })();
  n.set(a, s);
  try {
    return await s;
  } finally {
    n.get(a) === s && n.delete(a);
  }
}
function o(e) {
  return i.get(e) ?? a(e);
}
async function s(e) {
  let t = [],
    n = [];
  for (let r of e) {
    if (r === `text` || r === `ansi`) continue;
    let e = o(r) ?? a(r);
    `then` in e ? n.push(e) : t.push(e);
  }
  return (
    n.length > 0 &&
      (await Promise.all(n).then((e) => {
        for (let n of e) {
          if (n == null) throw Error(`resolvedLanguages: unable to resolve language`);
          t.push(n);
        }
      })),
    t
  );
}
export { s as t };
