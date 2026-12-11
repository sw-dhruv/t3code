var e = null,
  t = [],
  n;
function r() {
  (clearTimeout(n), (n = setTimeout(i, 250)));
}
function i() {
  if (!e || t.length === 0) return;
  let [n, r] = e,
    i = n.textContent ? r : n;
  ((n.textContent = ``),
    (r.textContent = ``),
    (i.textContent = t.map((e) => e.message).join(`. `)),
    (t = []));
}
function a() {
  let e = document.createElement(`div`);
  return (
    (e.className = `sr-only`),
    e.setAttribute(`aria-live`, `polite`),
    e.setAttribute(`aria-atomic`, `true`),
    document.body.append(e),
    e
  );
}
function o(n, i) {
  typeof document < `u` &&
    (e ||
      ((e = [a(), a()]),
      document.addEventListener(`focusin`, () => {
        t.length > 0 && r();
      })),
    i !== void 0 && (t = t.filter((e) => e.source !== i)),
    t.at(-1)?.message !== n && t.push({ message: n, source: i }),
    r());
}
function s(e) {
  t = t.filter((t) => t.source !== e);
}
export { s as n, o as t };
