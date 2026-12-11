import { n as e } from "./jsx-runtime-BQExFN_X.js";
import {
  Gh as t,
  Ih as n,
  N as r,
  Nu as i,
  US as a,
  Xb as o,
  Zb as s,
  _d as c,
  af as l,
  ef as u,
  if as d,
  ot as f,
  qD as p,
  sx as m,
  tf as h,
  u as g,
  xE as _,
  xd as v,
} from "./utils-1Y4QGQo8.js";
import { J as y, ct as b, in as x } from "./themePalette-9POlM2pJ.js";
import { t as S } from "./runtime-Ds8xo4oH.js";
import { i as C, r as w } from "./session-Ccn5ptHQ.js";
import { t as T } from "./use-atom-command-BASHMMfv.js";
var E = e(),
  D = u(S),
  O = 3,
  k = 3e5,
  A = f(() => ({ uploadsByImageId: {} })),
  j = new Map(),
  M = [],
  N = new Map();
function P(e, t) {
  A.setState((n) => ({ uploadsByImageId: { ...n.uploadsByImageId, [e]: t } }));
}
function F(e) {
  A.setState((t) => {
    if (!(e in t.uploadsByImageId)) return t;
    let n = { ...t.uploadsByImageId };
    return (delete n[e], { uploadsByImageId: n });
  });
}
function I(e) {
  return A.getState().uploadsByImageId[e];
}
function L(e) {
  if (e.draftTarget === void 0 || e.image.type !== `file`) return;
  let t = r.getState();
  for (let [n, r] of Object.entries(t.draftsByThreadKey)) {
    if (!r.files.some((t) => t.id === e.image.id)) continue;
    let i = t.draftThreadsByThreadKey[n];
    if (i !== void 0) {
      if (i.environmentId === e.environmentId) return g.make(n);
      continue;
    }
    if (typeof e.draftTarget == `string` && e.draftTarget === n) return g.make(n);
    let a = c(n);
    if (a?.environmentId === e.environmentId) return a;
  }
}
function R(e, t) {
  let n = L(e);
  n !== void 0 && r.getState().setFileUpload(n, e.image.id, e.environmentId, t);
}
function z(e, t) {
  w(e, `orchestration:operate`) &&
    h({ registry: i, remove: D.remove, environmentId: e, attachmentId: t });
}
function B(e) {
  let t = new XMLHttpRequest();
  return {
    done: new Promise((n, r) => {
      (t.open(`POST`, e.url, !0),
        (t.timeout = k),
        t.setRequestHeader(`Content-Type`, e.mimeType),
        t.upload.addEventListener(`progress`, (t) => {
          t.lengthComputable && t.total > 0 && e.onProgress(t.loaded / t.total);
        }),
        t.addEventListener(`load`, () => {
          t.status >= 200 && t.status < 300 ? n() : r(Error(`Upload rejected (${t.status})`));
        }),
        t.addEventListener(`error`, () => r(Error(`Upload failed`))),
        t.addEventListener(`timeout`, () => r(Error(`Upload timed out`))),
        t.addEventListener(`abort`, () => r(Error(`Upload cancelled`))),
        t.send(e.file));
    }),
    abort: () => t.abort(),
  };
}
async function V(e) {
  if (!w(e.environmentId, `orchestration:operate`)) {
    P(e.image.id, {
      status: `failed`,
      environmentId: e.environmentId,
      reason: `This connection cannot upload attachments.`,
      ...(e.previous ? { previous: e.previous } : {}),
    });
    return;
  }
  if (e.persistedAttachmentId) {
    let t = await l({
      registry: i,
      createAssetUrl: y.createUrl,
      environmentId: e.environmentId,
      attachmentId: e.persistedAttachmentId,
    });
    if (e.cancelled) return;
    if (t.status === `verified`) {
      (P(e.image.id, {
        status: `ready`,
        environmentId: e.environmentId,
        attachmentId: e.persistedAttachmentId,
      }),
        R(e, e.persistedAttachmentId));
      return;
    }
    if (t.status === `missing` && !e.image.file && e.image.type === `file`) {
      let t = L(e);
      if (
        t !== void 0 &&
        r.getState().markFileUploadMissing(t, e.image.id, e.environmentId, e.persistedAttachmentId)
      ) {
        F(e.image.id);
        return;
      }
    }
    if (t.status === `failed` || !e.image.file) {
      P(e.image.id, {
        status: `failed`,
        environmentId: e.environmentId,
        reason:
          t.status === `missing`
            ? `Uploaded file expired. Remove it and attach it again.`
            : `Uploaded file could not be verified. Retry when the server reconnects.`,
        ...(e.previous ? { previous: e.previous } : {}),
      });
      return;
    }
  }
  let t =
    e.image.type === `file`
      ? e.image.mimeType.toLowerCase()
      : a.find((t) => t === e.image.mimeType.toLowerCase());
  if (!t) {
    P(e.image.id, {
      status: `failed`,
      environmentId: e.environmentId,
      reason: `Unsupported image type`,
      ...(e.previous ? { previous: e.previous } : {}),
    });
    return;
  }
  let n = e.image.file;
  if (!n) {
    P(e.image.id, {
      status: `failed`,
      environmentId: e.environmentId,
      reason: `Original file is no longer available`,
      ...(e.previous ? { previous: e.previous } : {}),
    });
    return;
  }
  let o = -1;
  if (!w(e.environmentId, `orchestration:operate`)) {
    P(e.image.id, {
      status: `failed`,
      environmentId: e.environmentId,
      reason: `This connection cannot upload attachments.`,
      ...(e.previous ? { previous: e.previous } : {}),
    });
    return;
  }
  let s = await d({
    registry: i,
    createUploadUrl: D.createUploadUrl,
    remove: D.remove,
    environmentId: e.environmentId,
    upload: {
      ...(e.image.type === `file` ? { type: `file` } : {}),
      name: e.image.name,
      mimeType: t,
      sizeBytes: n.size,
    },
    resolveUploadUrl: (t) => {
      if (e.cancelled || !w(e.environmentId, `orchestration:operate`)) return null;
      let n = C(e.environmentId);
      return n ? b(n.httpBaseUrl, t) : null;
    },
    transport: (r) =>
      B({
        url: r,
        file: n,
        mimeType: t,
        onProgress: (t) => {
          let n = Math.floor(t * 20);
          n === o ||
            e.cancelled ||
            ((o = n),
            P(e.image.id, {
              status: `uploading`,
              environmentId: e.environmentId,
              progress: t,
              ...(e.previous ? { previous: e.previous } : {}),
            }));
        },
      }),
    onMinted: (t) =>
      e.cancelled && w(e.environmentId, `orchestration:operate`)
        ? `cancel`
        : ((e.attachmentId = t), `continue`),
    onTransferStart: (t) => {
      e.abort = t;
    },
  });
  ((e.abort = null),
    !(s.status === `cancelled` || e.cancelled) &&
      (s.status === `uploaded`
        ? (P(e.image.id, {
            status: `ready`,
            environmentId: e.environmentId,
            attachmentId: s.attachmentId,
          }),
          R(e, s.attachmentId),
          e.previous && z(e.previous.environmentId, e.previous.attachmentId))
        : P(e.image.id, {
            status: `failed`,
            environmentId: e.environmentId,
            reason:
              s.step === `mint`
                ? `Upload could not start`
                : s.step === `resolve-url`
                  ? w(e.environmentId, `orchestration:operate`)
                    ? `Not connected`
                    : `This connection cannot upload attachments.`
                  : s.error instanceof Error
                    ? s.error.message
                    : `Upload failed`,
            ...(s.attachmentId ? { attachmentId: s.attachmentId } : {}),
            ...(e.previous ? { previous: e.previous } : {}),
          })));
}
function H() {
  for (let e = 0; e < M.length;) {
    let t = M[e],
      n = N.get(t.environmentId) ?? 0;
    n >= O
      ? (e += 1)
      : (M.splice(e, 1),
        !t.cancelled &&
          (N.set(t.environmentId, n + 1),
          V(t)
            .catch(() => {
              t.cancelled ||
                P(t.image.id, {
                  status: `failed`,
                  environmentId: t.environmentId,
                  reason: `Upload failed`,
                  ...(t.previous ? { previous: t.previous } : {}),
                });
            })
            .finally(() => {
              j.get(t.image.id) === t &&
                I(t.image.id)?.status !== `failed` &&
                (t.stopWatchingConnection(), j.delete(t.image.id));
              let e = (N.get(t.environmentId) ?? 1) - 1;
              (e > 0 ? N.set(t.environmentId, e) : N.delete(t.environmentId),
                t.resolveSettled(),
                H());
            })));
  }
}
function U(e) {
  if (!w(e.environmentId, `orchestration:operate`)) return;
  let n = j.get(e.image.id);
  if (n?.environmentId === e.environmentId) return;
  let r = I(e.image.id);
  if (!e.force && r?.status === `ready` && r.environmentId === e.environmentId) {
    R(e, r.attachmentId);
    return;
  }
  if (r?.status === `failed` && r.environmentId === e.environmentId) return;
  if (r && `previous` in r && r.previous?.environmentId === e.environmentId) {
    (W(e.image.id),
      r.status === `failed` && r.attachmentId && z(r.environmentId, r.attachmentId),
      P(e.image.id, r.previous),
      R(e, r.previous.attachmentId));
    return;
  }
  n && W(e.image.id);
  let a = r?.status === `ready` ? r : r?.previous,
    o = () => {},
    s = new Promise((e) => {
      o = e;
    }),
    c = {
      image: e.image,
      environmentId: e.environmentId,
      ...(e.draftTarget === void 0 ? {} : { draftTarget: e.draftTarget }),
      ...(a ? { previous: a } : {}),
      ...(!e.force &&
      e.image.type === `file` &&
      e.image.uploadEnvironmentId === e.environmentId &&
      e.image.uploadedAttachmentId
        ? { persistedAttachmentId: e.image.uploadedAttachmentId }
        : {}),
      settled: s,
      resolveSettled: o,
      attachmentId: null,
      cancelled: !1,
      abort: null,
      stopWatchingConnection: () => {},
    };
  j.set(e.image.id, c);
  let l = x.stateAtom(c.environmentId),
    u = () => p(t(i.get(l)), (e) => e.phase === `connected`),
    d = u();
  ((c.stopWatchingConnection = i.subscribe(l, () => {
    let t = u(),
      n = t && !d;
    ((d = t),
      n &&
        c.settled.then(() => {
          j.get(c.image.id) === c && I(c.image.id)?.status === `failed` && u() && q(e);
        }));
  })),
    M.push(c),
    P(e.image.id, {
      status: `uploading`,
      environmentId: e.environmentId,
      progress: 0,
      ...(a ? { previous: a } : {}),
    }),
    H());
}
function W(e) {
  let t = j.get(e);
  if (!t) return;
  ((t.cancelled = !0), t.stopWatchingConnection(), j.delete(e));
  let n = M.indexOf(t);
  (n !== -1 && M.splice(n, 1),
    t.abort?.(),
    t.attachmentId && z(t.environmentId, t.attachmentId),
    t.resolveSettled());
}
function G(e) {
  let t = I(e);
  (W(e),
    t?.status === `ready`
      ? z(t.environmentId, t.attachmentId)
      : t &&
        (t.status === `failed` && t.attachmentId && z(t.environmentId, t.attachmentId),
        t.previous && z(t.previous.environmentId, t.previous.attachmentId)),
    F(e));
}
function K(e) {
  let t = I(e.id);
  if (
    t?.status === `ready` &&
    t.environmentId === e.environmentId &&
    t.attachmentId === e.attachmentId
  ) {
    G(e.id);
    return;
  }
  let n = j.get(e.id);
  (n?.environmentId === e.environmentId && n.persistedAttachmentId === e.attachmentId && G(e.id),
    z(e.environmentId, e.attachmentId));
}
function q(e) {
  if (!w(e.environmentId, `orchestration:operate`)) return;
  let t = I(e.image.id);
  (W(e.image.id),
    t?.status === `failed` && t.attachmentId && z(t.environmentId, t.attachmentId),
    t && `previous` in t && t.previous ? P(e.image.id, t.previous) : F(e.image.id),
    U(e));
}
function J(e) {
  return l({
    registry: i,
    createAssetUrl: y.createUrl,
    environmentId: e.environmentId,
    attachmentId: e.attachmentId,
  });
}
async function Y(e) {
  await Promise.all(e.map((e) => j.get(e)?.settled));
}
async function X(e) {
  let t = w(e.environmentId, s);
  (await Promise.all(
    e.images.map(async (n) => {
      let r = I(n.id);
      if (r?.status !== `ready` || r.environmentId !== e.environmentId) return;
      if (!t) {
        n.file
          ? U({
              environmentId: e.environmentId,
              image: n,
              force: !0,
              ...(e.draftTarget === void 0 ? {} : { draftTarget: e.draftTarget }),
            })
          : P(n.id, {
              status: `failed`,
              environmentId: e.environmentId,
              previous: r,
              reason: `Uploaded attachment could not be verified. Attach the file again.`,
            });
        return;
      }
      let i = await J({ environmentId: e.environmentId, attachmentId: r.attachmentId }).catch(
        (e) => ({ status: `failed`, error: e }),
      );
      I(n.id) === r &&
        i.status !== `verified` &&
        (i.status === `missing` && n.file
          ? (F(n.id),
            U({
              environmentId: e.environmentId,
              image: n,
              force: !0,
              ...(e.draftTarget === void 0 ? {} : { draftTarget: e.draftTarget }),
            }))
          : P(n.id, {
              status: `failed`,
              environmentId: e.environmentId,
              previous: r,
              reason:
                i.status === `missing`
                  ? `Uploaded attachment expired. Remove it and attach it again.`
                  : `Uploaded attachment could not be verified. Retry when the server reconnects.`,
            }));
    }),
  ),
    await Y(e.images.map((e) => e.id)));
}
function Z(e) {
  let t = [];
  for (let n of e.images) {
    let r = I(n.id);
    if (r?.status !== `ready` || r.environmentId !== e.environmentId) return null;
    t.push({
      type: n.type,
      id: r.attachmentId,
      name: n.name,
      mimeType: n.mimeType,
      sizeBytes: n.sizeBytes,
      ...(n.source ? { source: n.source } : {}),
    });
  }
  return t;
}
function Q(e) {
  e.type === `file` && e.uploadedAttachmentId !== void 0 && e.uploadEnvironmentId !== void 0
    ? (K({ id: e.id, environmentId: e.uploadEnvironmentId, attachmentId: e.uploadedAttachmentId }),
      (j.has(e.id) || I(e.id)) && G(e.id))
    : G(e.id);
}
function $(e) {
  for (let t of e) Q(t);
}
var ee = `This connection cannot change threads or projects.`;
function te(e, t) {
  let r = (0, E.c)(2),
    i = T(e, t),
    a;
  return (
    r[0] === i
      ? (a = r[1])
      : ((a = async (e) =>
          w(e.environmentId, `orchestration:operate`)
            ? i(e)
            : n(_(new m({ requiredScope: o, message: ee })))),
        (r[0] = i),
        (r[1] = a)),
    a
  );
}
function ne(e) {
  let t = r.getState().getComposerDraft(e);
  t && $([...t.images, ...t.files]);
}
function re(e, t = []) {
  let n = r.getState();
  for (let [t, r] of Object.entries(n.draftThreadsByThreadKey))
    if (r.environmentId === e.environmentId && r.projectId === e.projectId) {
      let e = n.draftsByThreadKey[t];
      $(e ? [...e.images, ...e.files] : []);
    }
  for (let e of t) {
    let t = n.draftsByThreadKey[v(e)];
    t && $([...t.images, ...t.files]);
  }
}
export {
  Z as a,
  G as c,
  K as d,
  q as f,
  J as h,
  Y as i,
  Q as l,
  A as m,
  re as n,
  I as o,
  U as p,
  te as r,
  X as s,
  ne as t,
  $ as u,
};
