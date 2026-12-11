import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
var n = e(t(), 1);
function r(e) {
  let [t, r] = n.useState({ current: e, previous: null });
  return (Object.is(e, t.current) || r({ current: e, previous: t.current }), t.previous);
}
export { r as t };
