import { t as e } from "./useRelativeTimeState-D2m2IvPT.js";
function t(t) {
  let n = e(t.timestamp);
  return n.status === `relative` ? (n.suffix ? `${n.value} ${n.suffix}` : n.value) : null;
}
export { t };
