var e = null;
function t(t, n) {
  let r = new URL(t);
  if (r.protocol !== `http:` && r.protocol !== `https:`)
    throw Error(`Workbench serverUrl must be http(s), got ${r.protocol}`);
  ((r.pathname = `/`), (r.search = ``), (r.hash = ``));
  let i = new URL(r);
  return (
    (i.protocol = r.protocol === `https:` ? `wss:` : `ws:`),
    (e = { httpBaseUrl: r.toString(), wsBaseUrl: i.toString(), credential: n }),
    e
  );
}
function n() {
  return e;
}
export { n, t };
