const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./decodeImagePreview-BfpISb3z.js",
      "./readBinaryPreview-BdVxued0.js",
      "./rolldown-runtime-COiEfhsA.js",
      "./jszip.min-BfmfnPqa.js",
    ]),
) => i.map((i) => d[i]);
import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./preload-helper-CRzLMJPS.js";
import { t as n } from "./react-BP46yLMB.js";
import { n as r, t as i } from "./jsx-runtime-BQExFN_X.js";
import { Jd as a, Tf as o, Xd as s } from "./utils-1Y4QGQo8.js";
import { ct as c } from "./themePalette-9POlM2pJ.js";
import { s as l } from "./imageCompression-RgmyQLBg.js";
import { t as u } from "./mediaSource-D2PYmP1B.js";
var d = e(n(), 1),
  f = {
    "open-in-preview": `open-link-in-preview`,
    "open-external": `open-link-external`,
    "copy-link": `copy-link`,
    "link-to-thread": `link-pull-request-to-thread`,
    "unlink-from-thread": `unlink-pull-request-from-thread`,
  },
  p = [
    { id: `open-in-preview`, label: `Open in integrated browser` },
    { id: `open-external`, label: `Open in system browser` },
    { id: `copy-link`, label: `Copy Link` },
  ];
function m(e) {
  let t = e.canOpenInPreview ? p : p.filter((e) => e.id !== `open-in-preview`);
  return e.threadLinkAction === void 0
    ? t
    : [
        {
          id: e.threadLinkAction,
          label: e.threadLinkAction === `link-to-thread` ? `Link to thread` : `Unlink from thread`,
        },
        ...t,
      ];
}
function h(e) {
  if (!e) return null;
  try {
    let t = new URL(e.startsWith(`//`) ? `https:${e}` : e);
    return t.protocol !== `http:` && t.protocol !== `https:` ? null : t;
  } catch {
    return null;
  }
}
function g(e) {
  return h(e)?.href ?? null;
}
function _(e) {
  return h(e)?.hostname || null;
}
async function v({
  href: e,
  position: t,
  canOpenInPreview: n = !0,
  threadLinkAction: r,
  showContextMenu: i,
  openInPreview: a,
  openExternal: o,
  copyLink: s,
  updateThreadLink: c,
  reportFailure: l,
}) {
  let u;
  try {
    u = await i(m({ canOpenInPreview: n, threadLinkAction: r }), t);
  } catch (e) {
    l(`show-link-context-menu`, e);
    return;
  }
  try {
    u === `open-in-preview`
      ? await a(e)
      : u === `open-external`
        ? await o(e)
        : u === `copy-link`
          ? await s(e)
          : (u === `link-to-thread` || u === `unlink-from-thread`) &&
            (await c?.(e, u === `link-to-thread`));
  } catch (e) {
    u && l(f[u], e);
  }
}
function y(e) {
  return e.startsWith(`//`)
    ? `${typeof window < `u` && window.location.protocol === `http:` ? `http:` : `https:`}${e}`
    : e;
}
function b(e) {
  let t = new TextEncoder();
  return Uint8Array.from(
    e
      .split(/(%[0-9a-f]{2})/i)
      .flatMap((e) =>
        /^%[0-9a-f]{2}$/i.test(e) ? [Number.parseInt(e.slice(1), 16)] : [...t.encode(e)],
      ),
  );
}
function x(e) {
  let t = e.split(`#`, 1)[0] ?? e,
    n = t.indexOf(`,`),
    [r = ``, ...i] = t.slice(5, n).split(`;`),
    a = t.slice(n + 1);
  try {
    if (n < 0) throw Error(`Missing data URL payload.`);
    let e = i.some((e) => e.trim().toLowerCase() === `base64`)
      ? Uint8Array.from(atob(decodeURIComponent(a)), (e) => e.charCodeAt(0))
      : b(a);
    return new Blob([e], { type: r || `text/plain` });
  } catch (e) {
    throw Error(`This inline media could not be decoded.`, { cause: e });
  }
}
async function S(e) {
  let t = await fetch(e).catch(() => null);
  if (t?.ok) return t.blob();
  let n = typeof window > `u` ? void 0 : window.desktopBridge,
    r = n && /^https?:/i.test(e) ? await n.readMedia(e).catch(() => null) : null;
  if (r && r.status >= 200 && r.status < 300)
    return new Blob([new Uint8Array(r.data)], { type: r.mimeType });
  let i = r?.status ?? t?.status;
  throw Error(
    i === void 0
      ? n
        ? `The file could not be fetched. Check the connection and try again.`
        : `The file could not be fetched. The host may block browser access (CORS), or the connection may be unavailable.`
      : `The file could not be fetched (HTTP ${i}).`,
  );
}
async function C(e) {
  if (/^data:/i.test(e)) return x(e);
  let t = await S(e);
  if (t.type.split(`;`, 1)[0] === `text/html`)
    throw Error(`This link returned a web page instead of media. Open the original URL.`);
  return t;
}
async function w(e, t) {
  let n = URL.createObjectURL(await C(e));
  try {
    let e = document.createElement(`a`);
    ((e.href = n), (e.download = t), e.click());
  } finally {
    setTimeout(() => URL.revokeObjectURL(n), 3e4);
  }
}
async function T(e) {
  let t = await C(e);
  if (t.type.split(`;`, 1)[0] === `image/png`) return t;
  let n = URL.createObjectURL(t),
    r = new Image();
  r.src = n;
  try {
    try {
      await r.decode();
    } catch (e) {
      throw Error(`The browser could not decode this image for copying. Try saving it instead.`, {
        cause: e,
      });
    }
    let { naturalWidth: e, naturalHeight: t } = r;
    if (e <= 0 || t <= 0 || e * t > 64e6)
      throw Error(`This image is too large or has no usable dimensions. Try saving it instead.`);
    let n = document.createElement(`canvas`);
    ((n.width = e), (n.height = t));
    let i = n.getContext(`2d`);
    if (!i) throw Error(`Image copying is unavailable in this browser.`);
    return (
      i.drawImage(r, 0, 0),
      await new Promise((e, t) => {
        n.toBlob(
          (n) => (n ? e(n) : t(Error(`The image could not be converted to PNG.`))),
          `image/png`,
        );
      })
    );
  } finally {
    URL.revokeObjectURL(n);
  }
}
var E = class extends d.Component {
  state = { failed: !1, resetKeys: this.props.resetKeys };
  static getDerivedStateFromProps({ resetKeys: e }, t) {
    return e?.length !== t.resetKeys?.length || e?.some((e, n) => !Object.is(e, t.resetKeys?.[n]))
      ? { failed: !1, resetKeys: e }
      : null;
  }
  static getDerivedStateFromError() {
    return { failed: !0 };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
};
async function D(e) {
  let t = u(e.source, {
    threadId: e.threadRef?.threadId,
    workspaceRoot: e.cwd,
    resolvedFilePath: e.resolvedFilePath,
  });
  if (t === null) return null;
  let { kind: n, name: r, reference: i } = t,
    a = i?.kind === `file` ? i.relativePath : void 0,
    s,
    l;
  if (t.access === `direct`) s = y(t.uri);
  else {
    if (t.access === `unavailable` || !e.threadRef || !e.httpBaseUrl)
      throw Error(`Reconnect to this environment and open the media again.`);
    l = { environmentId: e.threadRef.environmentId, resource: t.resource };
    let n = await e.createAssetUrl({
      environmentId: l.environmentId,
      input: { resource: l.resource },
    });
    if (n._tag === `Failure`) throw o(n);
    let r = c(e.httpBaseUrl, n.value.relativeUrl);
    if (r === null) throw Error(`The environment returned an invalid media URL.`);
    s = r + t.srcFragment;
  }
  return {
    images: [
      {
        src: s,
        name: r,
        ...(n === `video` ? { type: `video`, autoPlay: !1 } : {}),
        ...(t.access === `direct` && _(t.uri) !== null ? { originalUrl: t.uri } : {}),
        ...(t.srcFragment ? { srcFragment: t.srcFragment } : {}),
        actionsSource: {
          kind: n,
          name: r,
          src: s,
          ...(i ? { reference: i } : {}),
          ...(l ? { asset: l } : {}),
          ...(a && e.onOpenFile ? { onOpenFile: () => e.onOpenFile?.(a) } : {}),
        },
      },
    ],
    index: 0,
  };
}
function O(e, t) {
  return {
    environmentId: e,
    resource: {
      _tag: `attachment`,
      attachmentId: t.id,
      fileName: t.name,
      mimeType: s(t) ?? t.mimeType,
    },
  };
}
function k(e, t) {
  if (!a(t)) return null;
  let n = t.previewUrl ?? null,
    r = t.downloadable === !1 ? void 0 : O(e, t);
  return n === null && r === void 0
    ? null
    : {
        images: [
          {
            src: n,
            name: t.name,
            type: `video`,
            actionsSource: { kind: `video`, name: t.name, src: n, ...(r ? { asset: r } : {}) },
          },
        ],
        index: 0,
      };
}
function A(e) {
  let t = e.images[e.index],
    n = t?.actionsSource?.asset;
  return `${t?.src ?? (n ? JSON.stringify([n.environmentId, n.resource]) : `image`)}:${e.index}`;
}
function j(e, t) {
  let n = URL.createObjectURL(t);
  return ((e.src = n), () => URL.revokeObjectURL(n));
}
function M(e, t) {
  let n = e.find((e) => e.id === t);
  if (n?.type === `file` && n.file && a(n))
    return {
      images: [{ src: URL.createObjectURL(n.file), name: n.name, type: `video`, ownsSrc: !0 }],
      index: 0,
    };
  let r = e.flatMap((e) =>
    e.type === `image` && e.previewUrl
      ? [{ id: e.id, src: e.previewUrl, name: e.name, mimeType: e.mimeType, source: e.source }]
      : [],
  );
  if (r.length === 0) return null;
  let i = r.findIndex((e) => e.id === t);
  return i < 0
    ? null
    : {
        images: r.map((e) => ({
          src: e.src,
          name: e.name,
          mimeType: e.mimeType,
          ...(e.source?.kind === `snap-shot` ? { source: e.source } : {}),
        })),
        index: i,
      };
}
var N = r(),
  P = e(i(), 1),
  F = () =>
    t(
      () => import(`./decodeImagePreview-BfpISb3z.js`),
      __vite__mapDeps([0, 1, 2, 3]),
      import.meta.url,
    );
function I(e) {
  let t = (0, N.c)(12),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ name: r, mimeType: n, ...i } = e), (t[0] = e), (t[1] = n), (t[2] = r), (t[3] = i));
  let a;
  t[4] !== n || t[5] !== r
    ? ((a = l({ name: r, type: n ?? `` }) || /\.tiff?$/i.test(r) || /^image\/tiff$/i.test(n ?? ``)),
      (t[4] = n),
      (t[5] = r),
      (t[6] = a))
    : (a = t[6]);
  let o = a,
    s;
  return (
    t[7] !== o || t[8] !== n || t[9] !== r || t[10] !== i
      ? ((s = o
          ? (0, P.jsx)(L, { ...i, name: r, mimeType: n }, i.src)
          : (0, P.jsx)(`img`, { ...i })),
        (t[7] = o),
        (t[8] = n),
        (t[9] = r),
        (t[10] = i),
        (t[11] = s))
      : (s = t[11]),
    s
  );
}
function L(e) {
  let t = (0, N.c)(17),
    n,
    r,
    i,
    a,
    o;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]))
    : (({ name: r, mimeType: n, src: o, onError: i, ...a } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o));
  let [s, c] = (0, d.useState)(),
    l = (0, d.useRef)(null),
    u;
  t[6] !== n || t[7] !== r || t[8] !== i || t[9] !== o
    ? ((u = (e) => {
        if (l.current !== null || !o) return i?.(e);
        let t = { controller: new AbortController() };
        l.current = t;
        let { signal: a } = t.controller;
        F()
          .then(async (e) => {
            let { decodeImagePreview: i } = e;
            if (a.aborted) return;
            let s = await i(o, /\.hei[cf]$/i.test(r) || /^image\/hei[cf]$/i.test(n ?? ``), a);
            a.aborted || ((t.objectUrl = URL.createObjectURL(s)), c(t.objectUrl));
          })
          .catch(() => {
            a.aborted || i?.(e);
          });
      }),
      (t[6] = n),
      (t[7] = r),
      (t[8] = i),
      (t[9] = o),
      (t[10] = u))
    : (u = t[10]);
  let f = u,
    p,
    m;
  (t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = () => () => {
        let e = l.current;
        e !== null && (e.controller.abort(), e.objectUrl && URL.revokeObjectURL(e.objectUrl));
      }),
      (m = []),
      (t[11] = p),
      (t[12] = m))
    : ((p = t[11]), (m = t[12])),
    (0, d.useEffect)(p, m));
  let h = s ?? o,
    g;
  return (
    t[13] !== f || t[14] !== a || t[15] !== h
      ? ((g = (0, P.jsx)(`img`, { ...a, src: h, onError: f })),
        (t[13] = f),
        (t[14] = a),
        (t[15] = h),
        (t[16] = g))
      : (g = t[16]),
    g
  );
}
var R = [];
function z(e) {
  R.push(e);
}
function B(e) {
  for (let t of R) t(e);
}
export {
  O as a,
  A as c,
  w as d,
  T as f,
  v as g,
  g as h,
  j as i,
  D as l,
  _ as m,
  B as n,
  k as o,
  y as p,
  I as r,
  M as s,
  z as t,
  E as u,
};
