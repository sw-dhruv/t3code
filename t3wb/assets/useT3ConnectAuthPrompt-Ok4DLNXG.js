import { n as e } from "./jsx-runtime-BQExFN_X.js";
import { ai as t } from "./utils-1Y4QGQo8.js";
import { n, s as r, t as i } from "./authRedirect-Cs2wr33-.js";
var a = e();
function o() {
  let e = (0, a.c)(2),
    o = r(),
    s;
  return (
    e[0] === o
      ? (s = e[1])
      : ((s = {
          openAuthPrompt: () => {
            o.status === `error` ? n() : o.openSignIn(i(window.location.href, t));
          },
        }),
        (e[0] = o),
        (e[1] = s)),
    s
  );
}
export { o as t };
