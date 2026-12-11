import {
  Du as e,
  Eu as t,
  Ih as n,
  LC as r,
  Ou as i,
  _C as a,
  bE as o,
  gu as s,
  sC as c,
  vf as l,
  wu as u,
  xE as d,
  yC as f,
} from "./utils-1Y4QGQo8.js";
import { ct as p } from "./themePalette-9POlM2pJ.js";
import { t as m } from "./mediaReference-B01TaCs4.js";
import { a as h, c as g, d as _ } from "./rightPanelStore-BaKlQ8Wn.js";
import { g as v, h as y, r as b } from "./browserDefaults-DLyKBVAi.js";
import "./assetUrls-DL5e-Ypo.js";
var x = (e) => /\.(?:html?|pdf)$/i.test(e.split(/[?#]/, 1)[0] ?? ``),
  S = class extends f()(`BrowserPreviewUnavailableError`, { message: a }) {},
  C = class extends f()(`BrowserSettingsReadError`, { cause: c() }) {
    get message() {
      return `Saved browser settings could not be loaded.`;
    }
  },
  w = r(C);
async function T(r) {
  let a = h(r.threadRef),
    o = await b().catch((e) => new C({ cause: e }));
  if (w(o)) return n(d(o));
  let c = v(a.environmentId),
    f = u(a).activeTabId,
    p = () => g(_.getState().byThreadKey, a)?.id ?? null,
    m = p(),
    y = await r.openPreview({
      environmentId: a.environmentId,
      input: {
        threadId: a.threadId,
        url: r.url,
        viewport: o.viewport,
        profileId: r.profileId ?? o.profileId,
        ...(c === void 0
          ? {}
          : { runtime: c, zoomFactor: o.zoomFactor, colorScheme: o.appearance }),
      },
    });
  return l(y, (n) => {
    (t(a, r.url),
      r.background
        ? (i(a, n), f && u(a).activeTabId === n.tabId && p() === m && e(a, f))
        : (s(a, n), _.getState().openBrowser(a, n.tabId)));
  });
}
async function E(e) {
  if (!y(e.threadRef.environmentId))
    return n(d(new S({ message: `The integrated browser is unavailable in this runtime.` })));
  let t = h(e.threadRef),
    r = m(e.filePath, e.workspaceRoot).relativePath !== void 0,
    i = await e.createAssetUrl({
      environmentId: e.threadRef.environmentId,
      input: {
        resource: {
          _tag: r ? `workspace-file` : `media-file`,
          threadId: e.threadRef.threadId,
          path: e.filePath,
        },
      },
    });
  if (i._tag === `Failure`) return n(i.cause);
  let a = p(e.httpBaseUrl, i.value.relativeUrl);
  return a === null
    ? n(o(Error(`The environment returned an invalid asset URL.`)))
    : T({ threadRef: t, url: a, openPreview: e.openPreview });
}
export { E as a, w as i, C as n, T as o, x as r, S as t };
