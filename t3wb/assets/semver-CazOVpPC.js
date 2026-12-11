var e = /^\d+$/;
function t(e) {
  let [t = ``] = e.trim().split(`+`, 1),
    [n, ...r] = t.split(`-`),
    i = r.join(`-`),
    a = [];
  for (let e of (n ?? ``).split(`.`)) {
    let t = e.trim();
    t.length > 0 && a.push(t);
  }
  for (; a.length > 0 && a.length < 3;) a.push(`0`);
  return i ? `${a.join(`.`)}-${i}` : a.join(`.`);
}
function n(n) {
  let [i = ``, ...a] = t(n).replace(/^v/, ``).split(`-`),
    o = a.join(`-`),
    s = i.split(`.`);
  if (s.length !== 3) return null;
  let [c, l, u] = s;
  if (c === void 0 || l === void 0 || u === void 0 || !e.test(c) || !e.test(l) || !e.test(u))
    return null;
  let d = Number.parseInt(c, 10),
    f = Number.parseInt(l, 10),
    p = Number.parseInt(u, 10);
  return [d, f, p].every(Number.isInteger)
    ? { major: d, minor: f, patch: p, prerelease: r(o) }
    : null;
}
function r(e) {
  if (e === void 0) return [];
  let t = [];
  for (let n of e.split(`.`)) {
    let e = n.trim();
    e.length > 0 && t.push(e);
  }
  return t;
}
function i(t, n) {
  let r = e.test(t),
    i = e.test(n);
  if (r && i) {
    let e = BigInt(t),
      r = BigInt(n);
    return e === r ? 0 : e < r ? -1 : 1;
  }
  return r ? -1 : i ? 1 : t === n ? 0 : t < n ? -1 : 1;
}
function a(e, t) {
  let r = n(e),
    a = n(t);
  if (!r || !a) return e.localeCompare(t);
  if (r.major !== a.major) return r.major - a.major;
  if (r.minor !== a.minor) return r.minor - a.minor;
  if (r.patch !== a.patch) return r.patch - a.patch;
  if (r.prerelease.length === 0 && a.prerelease.length === 0) return 0;
  if (r.prerelease.length === 0) return 1;
  if (a.prerelease.length === 0) return -1;
  let o = Math.max(r.prerelease.length, a.prerelease.length);
  for (let e = 0; e < o; e += 1) {
    let t = r.prerelease[e],
      n = a.prerelease[e];
    if (t === void 0) return -1;
    if (n === void 0) return 1;
    let o = i(t, n);
    if (o !== 0) return o;
  }
  return 0;
}
export { n, a as t };
