import { df as e, lf as t, of as n, og as r, uf as i, zx as a } from "./utils-1Y4QGQo8.js";
import { t as o } from "./runtime-Ds8xo4oH.js";
function s(o) {
  let s = n(),
    c = n(),
    l = {
      mode: `serial`,
      key: ({ environmentId: e, input: t }) => JSON.stringify([e, t.threadId]),
    };
  return {
    list: i(o, { label: `environment-data:preview:list`, tag: r.previewList, staleTimeMs: 5e3 }),
    events: e(o, {
      label: `environment-data:preview:events`,
      tag: r.subscribePreviewEvents,
      transform: (e) => e.pipe(a(1)),
    }),
    discoveredServers: e(o, {
      label: `environment-data:preview:discovered-servers`,
      tag: r.subscribeDiscoveredLocalServers,
      idleTtlMs: 0,
    }),
    open: t(o, {
      label: `environment-data:preview:open`,
      tag: r.previewOpen,
      scheduler: s,
      concurrency: l,
    }),
    resize: t(o, {
      label: `environment-data:preview:resize`,
      tag: r.previewResize,
      scheduler: s,
      concurrency: l,
    }),
    adjust: t(o, {
      label: `environment-data:preview:adjust`,
      tag: r.previewAdjust,
      scheduler: s,
      concurrency: l,
    }),
    close: t(o, {
      label: `environment-data:preview:close`,
      tag: r.previewClose,
      scheduler: s,
      concurrency: l,
    }),
    clearProfile: t(o, {
      label: `environment-data:preview:clear-profile`,
      tag: r.previewClearProfile,
    }),
    reportProfiles: t(o, {
      label: `environment-data:preview:report-profiles`,
      tag: r.previewReportProfiles,
      concurrency: { mode: `latest`, key: ({ environmentId: e }) => e },
    }),
    stopLocalServer: t(o, {
      label: `environment-data:preview:stop-local-server`,
      tag: r.previewStopLocalServer,
    }),
    reportStatus: t(o, {
      label: `environment-data:preview:report-status`,
      tag: r.previewReportStatus,
      scheduler: c,
      concurrency: {
        mode: `latest`,
        key: ({ environmentId: e, input: t }) => JSON.stringify([e, t.threadId, t.tabId]),
      },
    }),
  };
}
var c = s(o);
export { c as t };
