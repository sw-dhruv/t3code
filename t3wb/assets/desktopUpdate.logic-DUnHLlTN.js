import {
  $T as e,
  Bu as t,
  Cw as n,
  ET as r,
  KT as i,
  Lw as a,
  Rh as o,
  bh as s,
  bx as c,
  cT as l,
  hC as u,
  kh as d,
  kw as f,
  pT as p,
  rS as m,
  rT as h,
  sC as g,
  yC as _,
  yh as v,
} from "./utils-1Y4QGQo8.js";
var y = 3,
  b = class extends _()(`DesktopUpdateStateReadError`, { attemptCount: u, cause: g() }) {
    get message() {
      return `Failed to read the initial desktop update state after ${this.attemptCount} attempts.`;
    }
  };
function x() {
  return typeof window > `u` ? void 0 : window.desktopBridge;
}
function S(t) {
  let o = c((o) =>
    h(function* () {
      let s = t();
      if (!s) return (m(o, null), yield* p);
      let c = !1;
      yield* n(
        i(() =>
          s.onUpdateState((e) => {
            ((c = !0), m(o, e));
          }),
        ),
        (e) => i(e),
      );
      let u = yield* e({
        try: () => s.getUpdateState(),
        catch: (e) => new b({ attemptCount: y, cause: e }),
      }).pipe(
        r({ times: 2 }),
        a({
          DesktopUpdateStateReadError: (e) =>
            l(e.message, { error: e, errorTag: e._tag, attemptCount: e.attemptCount }).pipe(
              f(null),
            ),
        }),
      );
      return (!c && u !== null && m(o, u), yield* p);
    }),
  );
  return s(o, { initialValue: null }).pipe(v, d(`desktop:update-state`));
}
var C = S(x);
function w() {
  return o(t(C), T);
}
function T() {
  return null;
}
var E = `pingdotgg/t3code`,
  D = /^[A-Za-z0-9._-]+$/u;
function O(e) {
  return e !== void 0 && e !== `.` && e !== `..` && D.test(e);
}
function k(e) {
  let t = e?.trim() ?? ``,
    [n, r, ...i] = t.split(`/`);
  return `https://github.com/${O(n) && O(r) && i.length === 0 ? t : E}/releases`;
}
function A(e) {
  return e.downloadedVersion ?? e.availableVersion;
}
function j(e, t = ``) {
  let n = e?.trim();
  return n ? `${k(t)}/tag/v${encodeURIComponent(n)}` : null;
}
function M(e = ``) {
  return k(e);
}
function N(e) {
  return e.downloadedVersion &&
    (e.status === `downloaded` ||
      (e.status === `error` && (e.errorContext === null || e.errorContext === `install`)))
    ? `install`
    : e.status === `available` ||
        (e.status === `error` && e.errorContext === `download` && e.availableVersion)
      ? `download`
      : `none`;
}
function P(e) {
  return e?.hostArch === `arm64` && e.appArch === `x64`;
}
function F(e) {
  return e?.status === `downloading`;
}
function I(e) {
  if (!P(e)) return `This install is using the correct architecture.`;
  let t = N(e);
  return t === `download`
    ? `This Mac has Apple Silicon, but T3 Code is still running the Intel build under Rosetta. Download the available update to switch to the native Apple Silicon build.`
    : t === `install`
      ? `This Mac has Apple Silicon, but T3 Code is still running the Intel build under Rosetta. Restart to install the downloaded Apple Silicon build.`
      : `This Mac has Apple Silicon, but T3 Code is still running the Intel build under Rosetta. The next app update will replace it with the native Apple Silicon build.`;
}
function L(e) {
  return e.notAppliedVersion !== void 0 &&
    (e.status === `available` || e.status === `downloaded`) &&
    A(e) === e.notAppliedVersion
    ? `Update ${e.notAppliedVersion} did not apply. Click to retry.`
    : (e.status === `available` || e.status === `error`) &&
        e.errorContext === `download` &&
        e.availableVersion
      ? `Download failed for ${e.availableVersion}. Click to retry.`
      : e.status === `available`
        ? `Update ${e.availableVersion ?? `available`} ready to download`
        : e.status === `downloading`
          ? `Downloading update${typeof e.downloadPercent == `number` ? ` (${Math.floor(e.downloadPercent)}%)` : ``}`
          : e.status === `downloaded`
            ? `Update ${e.downloadedVersion ?? e.availableVersion ?? `ready`} downloaded. Click to restart and install.`
            : e.status === `error`
              ? e.errorContext === `install` && e.downloadedVersion
                ? `Install failed for ${e.downloadedVersion}. Click to retry.`
                : e.downloadedVersion
                  ? `Update ${e.downloadedVersion} downloaded. Click to restart and install.`
                  : (e.message ?? `Update failed`)
              : `Up to date`;
}
function R(e) {
  let t = e.downloadedVersion ?? e.availableVersion;
  return `Install update${t ? ` ${t}` : ``} and restart T3 Code?\n\nAny running tasks will be interrupted. Make sure you're ready before continuing.`;
}
function z(e) {
  if (!e.accepted || e.completed || typeof e.state.message != `string`) return null;
  let t = e.state.message.trim();
  return t.length > 0 ? t : null;
}
function B(e) {
  return z(e) !== null;
}
function V(e) {
  return !e || !e.enabled
    ? !1
    : e.status !== `checking` && e.status !== `downloading` && e.status !== `disabled`;
}
function H(e, t) {
  return t === void 0
    ? !e || (e.enabled && e.status !== `disabled`)
      ? null
      : e.message?.trim() || `Automatic updates are not available in this build.`
    : t;
}
function U(e, t) {
  let n = H(e, t);
  return n
    ? { title: `Updates unavailable`, detail: n }
    : { title: `Check for updates`, detail: null };
}
export {
  H as a,
  R as c,
  F as d,
  N as f,
  w as g,
  C as h,
  L as i,
  M as l,
  B as m,
  I as n,
  A as o,
  P as p,
  z as r,
  U as s,
  V as t,
  j as u,
};
