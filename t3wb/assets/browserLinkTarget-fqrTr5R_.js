import "./utils-1Y4QGQo8.js";
import { D as e } from "./toast-C60W5nmw.js";
import { r as t } from "./session-Ccn5ptHQ.js";
import { n, r } from "./useSettings-DgNTOQW4.js";
import { h as i } from "./browserDefaults-DLyKBVAi.js";
function a(t) {
  return t.event.metaKey ||
    t.event.ctrlKey ||
    t.event.button === 1 ||
    t.preference !== `app` ||
    !t.canOpenInApp ||
    !e(t.url)
    ? `system`
    : `app`;
}
async function o() {
  return (await n(), r().browserLinkTarget);
}
function s(e) {
  return e != null && t(e.environmentId, `preview:operate`) && i(e.environmentId);
}
export { o as n, a as r, s as t };
