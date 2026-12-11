import {
  Bd as e,
  My as t,
  Pc as n,
  Tl as r,
  Uc as i,
  _O as a,
  au as o,
  iu as s,
  ky as c,
  nw as l,
  qd as u,
  rt as d,
} from "./utils-1Y4QGQo8.js";
import { d as f, f as p, l as ee, r as te, u as ne } from "./itemDetail-CvvbWehg.js";
import { n as m, t as h } from "./mediaSource-D2PYmP1B.js";
import { l as g } from "./usageFormat-D_ZXUH2B.js";
function _(e) {
  return typeof e == `object` && e && !Array.isArray(e) ? e : void 0;
}
function v(e) {
  if (typeof e != `string`) return;
  let t = e.trim();
  return t.length > 0 ? t : void 0;
}
function re(e, t) {
  if (e !== `Skill`) return;
  let n = _(t),
    r = v(n?.skill);
  return r === void 0 ? void 0 : { name: r, args: v(n?.args) };
}
function y(e) {
  return e === `js` || e === `cua_repl.js` || e === `node_repl.js`;
}
var ie = { key: `computer-use`, name: `Computer Use`, kind: `computer` };
function b(e, t) {
  if (e === `cua_repl.js`) return `computer`;
  let n = _(t)?.code;
  return y(e) && typeof n == `string` && (/\bsky\s*\./u.test(n) || /["']@oai\/sky["']/u.test(n))
    ? `computer`
    : void 0;
}
function ae(e, t, n) {
  if (y(e)) {
    let r = v(n),
      i = r && r.toLowerCase() !== `js` && r.toLowerCase() !== e?.toLowerCase() ? r : void 0;
    return v(_(t)?.title) ?? i ?? (b(e, t) === `computer` ? `Computer use` : `Run JavaScript`);
  }
  let r = re(e, t);
  return r === void 0 ? void 0 : `Skill: ${r.name}`;
}
function oe(e) {
  return e !== void 0 && Object.keys(e).length > 0;
}
var se = [
  `path`,
  `filePath`,
  `file_path`,
  `relativePath`,
  `filename`,
  `fileName`,
  `newPath`,
  `oldPath`,
];
function x(e, t, n, r) {
  if (r > 4 || t.length >= 8) return;
  if (Array.isArray(e)) {
    for (let i of e) if ((x(i, t, n, r + 1), t.length >= 8)) return;
    return;
  }
  let i = _(e);
  if (i) {
    for (let e of se) {
      let r = v(i[e]);
      if (r && !n.has(r) && (n.add(r), t.push(r), t.length >= 8)) return;
    }
    for (let e of [`locations`, `item`, `input`, `result`, `rawInput`, `data`, `changes`])
      if (e in i && (x(i[e], t, n, r + 1), t.length >= 8)) return;
  }
}
function S(e) {
  let t = [];
  return (x(e, t, new Set(), 0), t);
}
function ce(e) {
  let t = v(e);
  if (t && !/__|[./]/u.test(t)) return t.replace(/[_\s-]/gu, ``).toLowerCase();
}
function C(e) {
  let t = e.itemType ?? void 0,
    n = v(e.requestKind)?.toLowerCase(),
    r = v(e.data?.kind)?.toLowerCase(),
    i = ce(v(e.data?.toolName) ?? v(_(e.data?.item)?.tool));
  return t === `command_execution`
    ? `command`
    : t === `image_view`
      ? `read`
      : t === `file_change`
        ? `file_change`
        : t === `web_search`
          ? `search`
          : n === `command` || r === `execute`
            ? `command`
            : n === `file-change` || r === `edit` || r === `move` || r === `delete` || r === `write`
              ? `file_change`
              : r === `search` ||
                  i === `find` ||
                  i === `grep` ||
                  i === `glob` ||
                  i === `rg` ||
                  i === `ls`
                ? `search`
                : n === `file-read` || r === `read`
                  ? `read`
                  : i === `terminal` || i === `bash` || i === `shell`
                    ? `command`
                    : i === `read` || i === `readfile`
                      ? `read`
                      : `other`;
}
var le = [`pattern`, `query`, `searchTerm`, `regex`, `grep`, `needle`],
  ue = [`glob`, `globPattern`, `glob_pattern`, `include`, `filePattern`, `file_pattern`],
  de = [`path`, `target_directory`, `targetDirectory`, `directory`, `cwd`, `root`];
function w(e, t) {
  if (e)
    for (let n of t) {
      let t = v(e[n]);
      if (t) return t;
    }
}
function fe(e) {
  return [e?.rawInput, e?.input, _(e?.item)?.input].map(_).find((e) => oe(e ?? void 0)) ?? e;
}
function pe(e) {
  if (e) return e.split(/[\\/]/u).findLast((e) => e.length > 0 && e !== `.`);
}
function T(e) {
  let t = fe(e),
    n = w(t, le),
    r = w(t, ue),
    i = pe(w(t, de));
  if (n && i) return `Searched ${n} in ${i}`;
  if (r && i) return `Searched files ${r} in ${i}`;
  if (r) return `Searched files ${r}`;
  if (n) return `Searched ${n}`;
  if (i) return `Searched in ${i}`;
}
function me(e, t = 0) {
  let n = e.trim(),
    r = t > 0 ? ` +${t} more` : ``;
  return n ? `Read ${n}${r}` : `Read file${r}`;
}
function E(e) {
  return typeof e == `object` && e && !Array.isArray(e) ? e : void 0;
}
function D(e, t) {
  if (typeof e != `string`) return;
  let n = e.trim();
  return n && n.length <= t ? n : void 0;
}
function O(e) {
  let t = D(e, 4096);
  if (t)
    try {
      let e = new URL(t);
      return e.protocol === `http:` || e.protocol === `https:` || e.protocol === `data:`
        ? e.href
        : void 0;
    } catch {
      return;
    }
}
function he(e) {
  let t = D(e, 4096);
  if (t)
    try {
      let e = new URL(t);
      return e.protocol === `http:` || e.protocol === `https:` ? e.href : void 0;
    } catch {
      return;
    }
}
function ge(e) {
  let t = E(e),
    n = D(t?.appId, 512);
  if (t?._tag === `app-id` && n && /^[A-Za-z0-9._-]+$/u.test(n))
    return { _tag: `app-id`, appId: n };
  let r = D(t?.displayName, 160);
  if (t?._tag === `display-name` && r) return { _tag: `display-name`, displayName: r };
}
function k(e) {
  let t = E(e);
  if (t?._tag === `website`) {
    let e = he(t.pageUrl),
      n = O(t.faviconUrl),
      r = O(t.faviconUrlDark);
    if (e)
      return {
        _tag: `website`,
        pageUrl: e,
        ...(n ? { faviconUrl: n } : {}),
        ...(r ? { faviconUrlDark: r } : {}),
      };
  }
  if (t?._tag === `native-app`) {
    let e = ge(t.app);
    if (e) return { _tag: `native-app`, app: e };
  }
  if (t?._tag === `themed-logo`) {
    let e = O(t.logoUrl),
      n = O(t.logoUrlDark);
    if (e) return { _tag: `themed-logo`, logoUrl: e, ...(n ? { logoUrlDark: n } : {}) };
  }
}
function _e(e) {
  let t = E(e),
    n = D(t?.key, 512),
    r = D(t?.name, 160),
    i = t?.kind;
  if (!n || !r || (i !== `browser` && i !== `computer` && i !== `integration`)) return;
  let a = k(t?.icon);
  return { key: n, name: r, kind: i, ...(a ? { icon: a } : {}) };
}
function ve(t) {
  let n = E(t),
    r = _e(n?.toolSource),
    i =
      n?.toolSurface === `browser` || n?.toolSurface === `computer`
        ? n.toolSurface
        : r?.kind === `computer` || r?.kind === `browser`
          ? r.kind
          : n?.type === `dynamic_tool`
            ? b(typeof n.toolName == `string` ? n.toolName : void 0, n.input)
            : void 0,
    a = i === `computer` && r?.kind !== `computer` ? ie : r,
    o = k(n?.toolIcon),
    s = D(n?.viewedImagePath, 4096);
  return {
    ...(i ? { toolSurface: i } : {}),
    ...(o ? { toolIcon: o } : {}),
    ...(a ? { toolSource: a } : {}),
    ...(s && !/[\r\n]/.test(s) && e(s) ? { viewedImagePath: s } : {}),
  };
}
function A(e) {
  return typeof e == `object` && e && !Array.isArray(e) ? e : void 0;
}
function j(e) {
  return typeof e == `string` && e.trim() !== `` ? e : void 0;
}
function M(e, t = 0) {
  if (t > 4) return { failed: !1 };
  if (typeof e == `string`)
    try {
      return M(JSON.parse(e), t + 1);
    } catch {
      return { failed: !1 };
    }
  if (Array.isArray(e)) {
    let n,
      r = !1;
    for (let i of e) {
      let e = A(i),
        a = e?.text ?? A(e?.content)?.text,
        o = M(A(a)?.text ?? a, t + 1);
      ((n ??= o.data), (r ||= o.failed));
    }
    return { ...(n ? { data: n } : {}), failed: r };
  }
  let n = A(e);
  if (!n) return { failed: !1 };
  let r =
      n.isError === !0 ||
      n.is_error === !0 ||
      (typeof n._tag == `string` && /(?:Error|Failure)$/.test(n._tag)) ||
      n.error != null,
    i = n.structuredContent ?? n.content;
  if (i !== void 0) {
    let e = M(i, t + 1);
    return { ...(e.data ? { data: e.data } : {}), failed: r || e.failed };
  }
  return { data: n, failed: r };
}
function ye(e) {
  let t = M(e).data;
  return t && typeof t.toolName == `string` ? A(t.args) : t;
}
function N(e) {
  return M(e).failed;
}
function P(e) {
  return new Set(e.filter((e) => e !== void 0)).size + e.filter((e) => e === void 0).length;
}
function F(e, t, n = `${t}s`) {
  return `${e} ${e === 1 ? t : n}`;
}
function I(e, t) {
  let n = 0;
  for (let r of e) {
    let e = r.output?.[t];
    if (typeof e == `number`) n += e;
    else if (r.input?.url !== void 0 || r.input?.number !== void 0) n += 1;
    else return `pull requests`;
  }
  return F(n, `pull request`);
}
function be(e, t) {
  let n = t.map((e) => {
      let t = M(e.output);
      return { input: ye(e.input), output: t.data, outcome: t.failed ? `failed` : e.outcome };
    }),
    r = n.filter((e) => e.outcome === `completed`),
    i = n.filter((e) => e.outcome === `failed`).length,
    a = r.length > 0 ? r : n,
    o = F(a.length, `time`),
    s = (e, t, n) => `${r.length > 0 ? e : `Tried to ${t}`} ${n}`,
    c = (e) => a.map((t) => j(t.output?.[e]) ?? j(t.input?.[e])),
    l = a.map((e) => j(e.output?.id) ?? j(e.output?.projectId) ?? j(e.input?.projectId)),
    u = a.map(
      (e) => j(e.output?.threadId) ?? j(A(e.output?.thread)?.threadId) ?? j(e.input?.threadId),
    ),
    d;
  switch (e) {
    case `thread-send`: {
      let e = P(a.map((e) => j(e.output?.messageId))),
        t = u.every((e) => e !== void 0),
        n = new Set(u).size;
      d = s(
        `Sent`,
        `send`,
        t
          ? e === n && e > 1
            ? `messages to ${F(n, `thread`)}`
            : `${F(e, `message`)} to ${F(n, `thread`)}`
          : F(e, `message`),
      );
      break;
    }
    case `thread-create`: {
      let e = [];
      d =
        r.length > 0 &&
        r.every((t) =>
          (Array.isArray(t.output?.threads) ? t.output.threads : [t.output]).every((t) => {
            let n = A(t);
            if (n?.status === `rolled_back`) return !0;
            let r = j(n?.threadId);
            return r ? (e.push(r), !0) : !1;
          }),
        )
          ? `Created ${F(new Set(e).size, `thread`)}`
          : `Requested thread creation ${o}`;
      break;
    }
    case `delegate`:
      d = s(`Delegated`, `delegate`, F(P(c(`taskId`)), `task`));
      break;
    case `thread-read`:
    case `thread-wait`: {
      let t = u.every((e) => e !== void 0) ? F(new Set(u).size, `thread`) : `threads ${o}`;
      d = e === `thread-read` ? s(`Read`, `read`, t) : s(`Waited on`, `wait on`, t);
      break;
    }
    case `thread-list`:
      d = s(`Listed`, `list`, `threads ${o}`);
      break;
    case `thread-interrupt`:
      d = s(`Requested interrupts for`, `interrupt`, F(P(u), `thread`));
      break;
    case `workflow-stop`:
      d = s(`Requested stops for`, `stop`, F(P(c(`subagentId`)), `workflow`));
      break;
    case `task-status`:
      d = s(`Checked`, `check`, `task status ${o}`);
      break;
    case `background-wait`:
      d = s(`Updated`, `update`, `background waits ${o}`);
      break;
    case `task-cancel`:
      d = s(`Requested cancellation of`, `cancel`, F(P(c(`taskId`)), `task`));
      break;
    case `schedule-create`:
      d = s(`Scheduled`, `schedule`, F(P(c(`scheduledTaskId`)), `task`));
      break;
    case `schedule-list`:
      d = s(`Listed`, `list`, `scheduled tasks ${o}`);
      break;
    case `schedule-update`:
      d = s(`Updated`, `update`, F(P(c(`scheduledTaskId`)), `scheduled task`));
      break;
    case `schedule-delete`:
      d = s(`Requested deletion of`, `delete`, F(P(c(`scheduledTaskId`)), `scheduled task`));
      break;
    case `schedule-run`:
      d = s(`Requested`, `request`, F(a.length, `scheduled task run`));
      break;
    case `thread-configuration`:
      d = s(`Checked`, `check`, `thread configuration ${o}`);
      break;
    case `thread-configure`:
      d = s(`Set`, `set`, `thread model ${o}`);
      break;
    case `thread-fork`:
      d = s(`Requested`, `request`, F(a.length, `thread fork`));
      break;
    case `thread-merge`:
      d = s(`Requested`, `request`, F(a.length, `context merge`));
      break;
    case `thread-search`:
      d = s(`Searched`, `search`, `threads ${o}`);
      break;
    case `thread-transfers`:
      d = s(`Checked`, `check`, `thread transfers ${o}`);
      break;
    case `thread-organize`:
      d = s(`Organized`, `organize`, `threads ${o}`);
      break;
    case `thread-update`:
      d = s(`Updated`, `update`, F(P(u), `thread`));
      break;
    case `queue-list`:
      d = s(`Listed`, `list`, `queued messages ${o}`);
      break;
    case `queue-read`:
      d = s(`Read`, `read`, F(P(c(`queuedRunId`)), `queued message`));
      break;
    case `queue-edit`:
      d = s(`Edited`, `edit`, F(P(c(`queuedRunId`)), `queued message`));
      break;
    case `queue-cancel`:
      d = s(`Requested cancellation of`, `cancel`, F(P(c(`queuedRunId`)), `queued run`));
      break;
    case `queue-reorder`:
      d = s(`Reordered`, `reorder`, F(P(c(`queuedRunId`)), `queued run`));
      break;
    case `queue-steer`:
      d = s(`Requested steering with`, `steer with`, F(P(c(`queuedRunId`)), `queued message`));
      break;
    case `question-list`:
      d = s(`Listed`, `list`, `pending questions ${o}`);
      break;
    case `question-read`:
      d = s(`Read`, `read`, F(P(c(`requestId`)), `pending question request`));
      break;
    case `question-respond`:
      d = s(`Answered`, `answer`, F(P(c(`requestId`)), `pending question request`));
      break;
    case `secret-request`:
      d = s(`Asked for`, `ask for`, F(a.length, `secret`));
      break;
    case `worktree-handoff`:
      d = s(`Handed off to`, `hand off to`, F(P(c(`worktreePath`)), `worktree`));
      break;
    case `worktree-list`:
      d = s(`Listed`, `list`, `workspace branches ${o}`);
      break;
    case `worktree-status`:
      d = s(`Checked`, `check`, `worktree status ${o}`);
      break;
    case `project-list`:
      d = s(`Listed`, `list`, `projects ${o}`);
      break;
    case `project-read`:
      d = s(`Read`, `read`, F(P(l), `project`));
      break;
    case `project-create`:
      d = s(`Registered`, `register`, F(P(l), `project`));
      break;
    case `project-update`:
      d = s(`Updated`, `update`, F(P(l), `project`));
      break;
    case `project-delete`:
      d = s(`Deleted`, `delete`, F(P(l), `project`));
      break;
    case `project-clone`:
      d = s(`Cloned`, `clone`, F(P(c(`cwd`)), `repository`, `repositories`));
      break;
    case `environment-read`:
      d = s(`Checked`, `check`, `environment preferences ${o}`);
      break;
    case `environment-update`:
      d = s(`Updated`, `update`, `environment preferences ${o}`);
      break;
    case `theme-read`:
      d = s(`Checked`, `check`, `themes ${o}`);
      break;
    case `theme-set`:
      d = s(`Set`, `set`, `the theme ${o}`);
      break;
    case `environment-links`:
      d = s(`Listed`, `list`, `linked environments ${o}`);
      break;
    case `environment-link`:
      d = s(`Asked to link`, `ask to link`, F(a.length, `environment`));
      break;
    case `environment-unlink`:
      d = s(`Forgot`, `forget`, F(P(c(`environmentId`)), `linked environment`));
      break;
    case `attachment-prepare`:
      d = s(`Prepared`, `prepare`, F(P(c(`attachmentId`)), `attachment upload`));
      break;
    case `attachment-discard`:
      d = s(`Discarded`, `discard`, F(P(c(`attachmentId`)), `pending attachment`));
      break;
    case `attachment-send`: {
      let e = new Map();
      a.forEach((t, n) => e.set(j(t.output?.messageId) ?? `call-${n}`, t));
      let t = [...e.values()].reduce(
          (e, t) => e + (Array.isArray(t.input?.attachments) ? t.input.attachments.length : 0),
          0,
        ),
        n = [...e.values()].every(
          (e) => Array.isArray(e.input?.attachments) && e.input.attachments.length > 0,
        ),
        r = u.every((e) => e !== void 0) ? ` to ${F(new Set(u).size, `thread`)}` : ``;
      d = s(`Sent`, `send`, n ? `${F(t, `attachment`)}${r}` : `attachments${r} ${o}`);
      break;
    }
    case `link-pr`:
      d = s(`Linked`, `link`, I(a, `linkedCount`));
      break;
    case `unlink-pr`:
      d = s(`Unlinked`, `unlink`, I(a, `unlinkedCount`));
      break;
    case `watch-pr`:
      d = s(`Watching`, `watch`, F(a.length, `pull request`));
      break;
    case `unwatch-pr`:
      d = s(`Stopped watching`, `stop watching`, F(a.length, `pull request`));
      break;
    case `list-prs`:
      d = s(`Checked`, `check`, `linked pull requests${a.length === 1 ? `` : ` ${o}`}`);
      break;
    case `write-pr-guides`: {
      let e = a.flatMap((e) =>
          Array.isArray(e.output?.guides) ? e.output.guides.map((e) => A(e)?.outcome) : [],
        ),
        t = e.filter((e) => e !== `failed`).length,
        n = e.length - t;
      ((i += n),
        (d =
          e.length === 0
            ? s(`Started writing`, `start writing`, `review guides${a.length === 1 ? `` : ` ${o}`}`)
            : t === 0
              ? `Could not start ${F(n, `review guide`)}`
              : s(`Started`, `start`, `${F(t, `review guide`)}${n > 0 ? `, ${n} failed` : ``}`)));
      break;
    }
    case `read-pr-guide`:
      d = s(`Read`, `read`, F(a.length, `review guide`));
      break;
    case `browser`:
      d = s(`Used`, `use`, `browser ${o}`);
      break;
    case `device`:
      d = s(`Used`, `use`, `device controls ${o}`);
      break;
    case `html-preview`:
      d = s(`Previewed`, `preview`, F(a.length, `HTML page`));
      break;
    case `html-render`:
      d = s(`Rendered`, `render`, F(a.length, `HTML page`));
      break;
    case `send-to-user`:
      d = s(`Sent`, `send`, F(a.length, `message`));
      break;
    case `capabilities`:
      d = s(`Checked`, `check`, `orchestration capabilities ${o}`);
  }
  return { label: d, failedCount: i };
}
function L(e) {
  return e.status === `running` || e.beforeTokenCount === void 0 || e.afterTokenCount === void 0
    ? null
    : { before: g(e.beforeTokenCount), after: g(e.afterTokenCount) };
}
function xe(e) {
  if (e.status === `failed`) return `Context compaction failed`;
  if (e.status === `cancelled` || e.status === `interrupted`) return `Context compaction stopped`;
  if (c(e.status)) return `Compacting context`;
  let t = L(e);
  return t ? `Context compacted ${t.before} → ${t.after} tokens` : `Context compacted`;
}
function R(e) {
  return e.replace(/\s+(?:complete|completed)\s*$/i, ``).trim();
}
function z(e) {
  let t = e.structuredPayload;
  if (t?.type === `dynamic_tool` && t.toolName) return t.toolName;
  let n = U(e.toolData);
  return typeof n?.server == `string` && typeof n.tool == `string`
    ? `${n.server}.${n.tool}`
    : typeof n?.toolName == `string`
      ? n.toolName
      : o(e.toolTitle)
        ? e.toolTitle
        : e.label;
}
function B(e) {
  let t = e.structuredPayload,
    n = U(e.toolData);
  return t?.type === `dynamic_tool` ? t.input : (n?.arguments ?? n?.input ?? n?.rawInput);
}
function V(e) {
  let t = e.structuredPayload,
    n = U(e.toolData);
  return t?.type === `dynamic_tool`
    ? t.output
    : (n?.output ?? n?.result ?? n?.rawOutput ?? n?.content);
}
function Se(e, t, n) {
  if (!e) return null;
  let [i, a, o, s] = e.labels,
    c =
      t === `inProgress`
        ? a
        : t === `completed`
          ? o
          : t === `failed`
            ? `Failed to ${i.toLowerCase()}`
            : t === `declined`
              ? `Declined to ${i.toLowerCase()}`
              : t === `stopped`
                ? `Stopped ${a.toLowerCase()}`
                : a,
    l =
      e.summaryAction === `link-pr` ||
      e.summaryAction === `unlink-pr` ||
      e.summaryAction === `list-prs` ||
      e.summaryAction === `watch-pr` ||
      e.summaryAction === `unwatch-pr`
        ? e.summaryAction
        : void 0,
    u = U(n),
    d = U(u?.arguments) ?? U(u?.input) ?? U(u?.rawInput),
    f = typeof d?.url == `string` ? r.parseChangeRequestUrl(d.url) : null,
    p = f?.link.number ?? d?.number,
    { shortLabel: ee } = (f?.definition ?? r.get(void 0)).changeRequest;
  return {
    displayName: `${c} ${l !== void 0 && l !== `list-prs` && typeof p == `number` && Number.isSafeInteger(p) && p > 0 ? `${ee} #${p}` : s}`,
    icon: e.icon,
    ...(l === void 0 ? {} : { action: l }),
  };
}
function Ce(e, t) {
  return e === `failed` || e === `declined` || e === `stopped` || e === `idle`
    ? e
    : t || e === `inProgress`
      ? `inProgress`
      : `completed`;
}
function H(e, t) {
  let n = o(z(e), B(e)),
    r = e.toolLifecycleStatus ?? t;
  return Se(n, n && N(V(e)) ? `failed` : r, e.toolData);
}
function U(e) {
  return typeof e == `object` && e && !Array.isArray(e) ? e : null;
}
function W(e) {
  return (
    e.tone === `tool` ||
    e.tone === `thinking` ||
    e.tone === `error` ||
    (e.command !== void 0 && e.command.trim().length > 0) ||
    e.requestKind !== void 0 ||
    (e.itemType !== void 0 && t(e.itemType))
  );
}
function G(e, t) {
  if (
    e.tone === `error` ||
    e.toolLifecycleStatus === `failed` ||
    e.toolLifecycleStatus === `declined`
  )
    return !0;
  if (!W(e) || e.itemType === `reasoning`) return !1;
  if (o(z(e)) && N(V(e))) return !0;
  let n = e.structuredPayload;
  if (n?.type === `command_execution`) {
    if (n.exitCode !== void 0) return n.exitCode !== 0;
    if (n.outputIndicatesFailure || (n.output && p(n.output.slice(0, 32768)))) return !0;
  }
  let r = t
    ? [e.detail, e.command].filter(Boolean).join(`
`)
    : (e.detail ?? ``);
  return r.length > 0 && p(r);
}
var we = new WeakMap();
function K(e) {
  let t = we.get(e);
  return (t || ((t = {}), we.set(e, t)), t);
}
function Te(e) {
  return (K(e).failure ??= G(e, !0));
}
function q(e) {
  return (K(e).displayFailure ??= G(e, !1));
}
var Ee = new Set([`command_execution`, `file_change`, `file_search`, `web_search`, `dynamic_tool`]);
function De(e, t) {
  return t === `showAll` || !Ee.has(e.itemType)
    ? !1
    : t !== `hideSuccessful` || (e.toolLifecycleStatus === `completed` && !q(e));
}
function Oe(e) {
  return (
    e.itemType === `file_search` ||
    (e.itemType === `web_search` && /\bgrep\b/i.test(R(e.toolTitle ?? e.label)))
  );
}
function J(e) {
  return (K(e).action ??= ke(e));
}
function ke(e) {
  if (e.itemType === `thread_created`) return `thread-create`;
  let t = H(e);
  if (t?.action !== void 0) return t.action;
  if (t?.icon === `browser`) return `browser`;
  if (t?.icon === `device`) return `device`;
  if (e.requestKind === `file-read` || e.viewedImagePath !== void 0) return `read`;
  if (e.itemType === `approval_request` || e.itemType === `user_input_request`)
    return W(e) ? `other` : `update`;
  let n = U(e.toolData) ?? {},
    r =
      e.structuredPayload?.type === `dynamic_tool`
        ? e.structuredPayload.toolName
        : typeof n.toolName == `string`
          ? n.toolName
          : e.toolTitle,
    i = C({
      itemType:
        e.itemType === `command_execution` ||
        e.itemType === `file_change` ||
        e.itemType === `web_search`
          ? e.itemType
          : e.itemType === `dynamic_tool`
            ? `dynamic_tool_call`
            : void 0,
      title: e.toolTitle ?? e.label,
      data: { ...n, ...(r ? { toolName: r } : {}) },
    });
  return i === `read`
    ? `read`
    : i === `file_change` || e.itemType === `file_change`
      ? `edit`
      : i === `command` || e.itemType === `command_execution` || e.command
        ? `command`
        : i === `search`
          ? e.itemType === `web_search` && !Oe(e)
            ? `search`
            : `code-search`
          : Oe(e)
            ? `code-search`
            : e.itemType === `web_search`
              ? `search`
              : (e.changedFiles?.length ?? 0) > 0
                ? `edit`
                : W(e)
                  ? `other`
                  : `update`;
}
function Ae(t) {
  let n = t.viewedImagePath?.trim();
  if (n !== void 0 && !/[\r\n]/.test(n) && e(n)) return n;
  let r = t.detail?.trim();
  return J(t) === `read` && r !== void 0 && !/[\r\n]/.test(r) && e(r) ? r : null;
}
function je(e) {
  return [...new Set(e.flatMap((e) => Ae(e) ?? []))];
}
function Me(e, t) {
  let n = m(e, t.workspaceRoot ?? `.`);
  if (n._tag !== `WorkspaceFile`) return null;
  let r = t.workspaceRoot == null && n.path.startsWith(`./`) ? n.path.slice(2) : n.path,
    i = h(e, { threadId: t.threadId, workspaceRoot: t.workspaceRoot, resolvedFilePath: r });
  return i === null || i.access !== `environment`
    ? null
    : { resource: i.resource, alt: i.name, srcFragment: i.srcFragment };
}
function Ne(e, t) {
  if (e !== `edit`) return t.length;
  let n = new Set(),
    r = 0;
  for (let e of t)
    if (!e.changedFiles || e.changedFiles.length === 0) r += 1;
    else for (let t of e.changedFiles) n.add(t);
  return n.size + r;
}
function Pe(e, t) {
  switch (e) {
    case `link-pr`:
      return `Linked ${t} ${t === 1 ? `pull request` : `pull requests`}`;
    case `unlink-pr`:
      return `Unlinked ${t} ${t === 1 ? `pull request` : `pull requests`}`;
    case `watch-pr`:
      return `Watching ${t} ${t === 1 ? `pull request` : `pull requests`}`;
    case `unwatch-pr`:
      return `Stopped watching ${t} ${t === 1 ? `pull request` : `pull requests`}`;
    case `list-prs`:
      return t === 1 ? `Checked linked pull requests` : `Checked linked pull requests ${t} times`;
    case `read`:
      return `Read ${t} ${t === 1 ? `file` : `files`}`;
    case `edit`:
      return `Changed ${t} ${t === 1 ? `file` : `files`}`;
    case `command`:
      return `Ran ${t} ${t === 1 ? `command` : `commands`}`;
    case `thread-create`:
      return `Created ${t} ${t === 1 ? `thread` : `threads`}`;
    case `device`:
      return `Used device controls ${t} ${t === 1 ? `time` : `times`}`;
    case `browser`:
      return `Used browser ${t} ${t === 1 ? `time` : `times`}`;
    case `search`:
      return `Searched the web ${t} ${t === 1 ? `time` : `times`}`;
    case `code-search`:
      return `Searched code ${t} ${t === 1 ? `time` : `times`}`;
    case `other`:
      return `Used ${t} ${t === 1 ? `tool` : `tools`}`;
    case `update`:
      return `Received ${t} ${t === 1 ? `update` : `updates`}`;
  }
}
function Fe(e) {
  return {
    input: B(e),
    output: V(e),
    outcome:
      e.toolLifecycleStatus === `failed` ||
      e.toolLifecycleStatus === `declined` ||
      e.tone === `error`
        ? `failed`
        : e.toolLifecycleStatus === `completed`
          ? `completed`
          : `unfinished`,
  };
}
function Ie(e) {
  switch (e) {
    case `command`:
    case `edit`:
    case `delegate`:
    case `task-cancel`:
    case `thread-create`:
    case `thread-send`:
    case `thread-interrupt`:
    case `workflow-stop`:
    case `background-wait`:
    case `schedule-create`:
    case `schedule-update`:
    case `schedule-delete`:
    case `schedule-run`:
    case `thread-configure`:
    case `thread-fork`:
    case `thread-merge`:
    case `thread-organize`:
    case `thread-update`:
    case `queue-edit`:
    case `queue-cancel`:
    case `queue-reorder`:
    case `queue-steer`:
    case `question-respond`:
    case `worktree-handoff`:
    case `project-create`:
    case `project-update`:
    case `project-delete`:
    case `project-clone`:
    case `environment-update`:
    case `theme-set`:
    case `attachment-prepare`:
    case `attachment-discard`:
    case `attachment-send`:
      return 0;
    case `other`:
    case `update`:
      return 2;
    default:
      return 1;
  }
}
function Le(e) {
  let t = e.filter((e) => e.itemType !== `reasoning`);
  if (e.length > 0 && t.length === 0)
    return { summary: e.length === 1 ? `Thought` : `Thought (×${e.length})`, hasFailure: !1 };
  e = t;
  let n = new Map(),
    r = new Map();
  for (let t of e) {
    let e = s(z(t), Fe(t).input);
    if (t.toolSource && e === null) {
      r.set(t.toolSource.key, t.toolSource);
      continue;
    }
    let i = J(t),
      a = e ?? i,
      o = n.get(a);
    o ? o.entries.push(t) : n.set(a, { action: i, t3Action: e, entries: [t] });
  }
  let i = [...n].map(([e, t], n) => ({
      index: n,
      count: t.entries.length,
      priority: Ie(e),
      ...(t.t3Action
        ? be(t.t3Action, t.entries.map(Fe))
        : {
            label: Pe(t.action, Ne(t.action, t.entries)),
            failedCount: t.entries.filter(q).length,
          }),
    })),
    a = [...i]
      .sort((e, t) => e.priority - t.priority || e.index - t.index)
      .slice(0, 2)
      .sort((e, t) => e.index - t.index),
    c = a.map(({ label: e }) => e);
  if (r.size > 0) {
    let e = [...r.values()],
      t = [...new Set(e.map((e) => e.name))],
      n =
        t.length < 2
          ? t[0]
          : t.length === 2
            ? t.join(` and `)
            : `${t.slice(0, -1).join(`, `)}, and ${t.at(-1)}`,
      i = e.every((e) => e.kind === `integration`);
    c.unshift(`Used ${n}${i ? ` ${t.length === 1 ? `integration` : `integrations`}` : ``}`);
  }
  let l = e.filter((e) => e.toolSource !== void 0 && o(z(e)) === null).length,
    u = e.length - l - a.reduce((e, t) => e + t.count, 0);
  u > 0 && c.push(`Performed ${u} other ${u === 1 ? `action` : `actions`}`);
  let d = c.map((e, t) => (t === 0 ? e : e.charAt(0).toLowerCase() + e.slice(1)));
  return {
    summary: d.length < 3 ? d.join(` and `) : `${d.slice(0, -1).join(`, `)}, and ${d.at(-1)}`,
    hasFailure: i.some((e) => e.failedCount > 0),
  };
}
function Re(e) {
  let t = e.filter((e) => e.itemType !== `reasoning`);
  if (e.length > 0 && t.length === 0) return `reasoning`;
  if (((e = t), e.length > 0 && e.every((e) => H(e)?.icon === `pull-request`)))
    return `pull-request`;
  let n = new Set(e.map(J));
  if (n.size !== 1) return `mixed`;
  let r = n.values().next().value;
  if (r !== `other`) return r;
  let i = new Set(
    e.map((e) =>
      e.itemType === `dynamic_tool`
        ? `dynamic-tool`
        : e.itemType === `subagent` || e.tone === `thinking`
          ? `agent-tool`
          : e.tone === `tool`
            ? `tone-tool`
            : `other`,
    ),
  );
  return i.size === 1 ? i.values().next().value : `mixed`;
}
function ze(e) {
  let t = /^\s*\*\*([^*\r\n]+)\*\*[ \t]*\r?(?:\n|$)/.exec(e)?.[1],
    n = (t ?? e)
      .replace(/!?\[([^\]]*)\]\([^)]*\)/g, `$1`)
      .replace(/^[ \t]*(?:#{1,6}|[-*+]|\d+\.)[ \t]+/gm, ``)
      .replace(/`+|\*\*|~~/g, ``)
      .replace(/(^|[^\w*])[*_]([^*_\n]+)[*_](?![\w*])/g, `$1$2`)
      .replace(/\s+/g, ` `)
      .trim();
  if (t !== void 0) return n;
  let r = /[.?!]["'”’)]?(?=\s)/.exec(n);
  return r ? n.slice(0, r.index + r[0].length) : n;
}
var Be = `Preparing workspace`;
function Ve(e) {
  return (
    (e.type === `command_execution` && e.input === Be) ||
    (e.type === `error` &&
      e.status === `cancelled` &&
      e.failure.code === `workspace_preparation_failed`)
  );
}
function He(e, t) {
  let n = new Set(
      e.flatMap((e) => (e.status === `failed` && e.workspacePreparation !== void 0 ? [e.id] : [])),
    ),
    r = new Set();
  if (n.size === 0) return r;
  for (let e of t)
    e.type === `error` &&
      e.status === `failed` &&
      e.failure.code === `workspace_preparation_failed` &&
      e.runId !== null &&
      n.has(e.runId) &&
      r.add(e.runId);
  return r;
}
function Y(e) {
  return (
    e.tone === `tool` ||
    e.tone === `thinking` ||
    e.tone === `error` ||
    e.command !== void 0 ||
    e.requestKind !== void 0
  );
}
function Ue(e) {
  return e.itemType === `error`;
}
function We(e) {
  if (!Y(e) || Te(e) || (e.tone === `thinking` && e.itemType !== `reasoning`)) return !1;
  let t = e.toolLifecycleStatus;
  return (
    t !== `failed` && t !== `declined` && t !== `inProgress` && t !== `stopped` && t !== `idle`
  );
}
function Ge(e) {
  return Y(e) && !Te(e) && !We(e);
}
function Ke(e, t) {
  return e === null ||
    e.status === `preparing` ||
    e.status === `queued` ||
    e.status === `starting` ||
    e.status === `running` ||
    e.status === `waiting`
    ? !1
    : t?.activeRunId !== e.runId;
}
function qe(e, t, n) {
  return i({ latestRun: e, runtime: t }) ?? (t?.activeRunId == null ? n : null);
}
function Je(e) {
  return [...e].toSorted((e, t) => e.createdAt.localeCompare(t.createdAt));
}
function Ye(e) {
  return [...e].toSorted((e, t) => e.createdAt.localeCompare(t.createdAt));
}
var Xe = new Set([
    `fork`,
    `handoff`,
    `run_interrupt_request`,
    `run_interrupt_result`,
    `secret_request`,
    `link_request`,
    `subagent`,
  ]),
  Ze = new Set([`fork`, `thread_created`, `secret_request`, `link_request`]);
function Qe(e) {
  return e.kind === `event` && Ze.has(e.projectedItem.item.type);
}
function X(e) {
  return l(e.item.startedAt ?? e.item.updatedAt);
}
function $e(e) {
  switch (e.status) {
    case `pending`:
    case `running`:
    case `waiting`:
      return `inProgress`;
    case `completed`:
      return `completed`;
    case `idle`:
      return `idle`;
    case `failed`:
      return `failed`;
    case `cancelled`:
    case `interrupted`:
      return `stopped`;
  }
}
function et(e) {
  if (e.type === `error`) return `info`;
  if (e.type === `reasoning`) return `thinking`;
  switch (e.type) {
    case `command_execution`:
    case `file_change`:
    case `file_search`:
    case `web_search`:
    case `dynamic_tool`:
    case `subagent`:
    case `thread_created`:
    case `user_input_request`:
    case `approval_request`:
      return `tool`;
    default:
      return `info`;
  }
}
function tt(e) {
  if (e.retry === void 0)
    return {
      label:
        e.failure.class === `usage_limit`
          ? `Usage limit reached`
          : e.title?.trim() || `Provider error`,
      detail: e.failure.message,
    };
  let t =
      e.retry.maxAttempts === null
        ? `${e.retry.attempt}`
        : `${e.retry.attempt}/${e.retry.maxAttempts}`,
    n =
      e.status === `running`
        ? `Retrying provider (${t})`
        : e.status === `completed`
          ? `Provider recovered (${t} retries)`
          : e.status === `failed`
            ? `${e.failure.class === `usage_limit` ? `Usage limit reached` : `Provider error`} after ${t} retries`
            : `Provider retry stopped (${t})`,
    r =
      e.status === `running` && e.retry.retryDelayMs !== null && e.retry.retryDelayMs > 0
        ? e.retry.retryDelayMs < 1e3
          ? ` Retrying in ${e.retry.retryDelayMs}ms.`
          : ` Retrying in ${(e.retry.retryDelayMs / 1e3).toFixed(1).replace(/\.0$/u, ``)}s.`
        : ``;
  return { label: n, detail: `${e.failure.message}${r}` };
}
function nt(e) {
  let { item: t } = e,
    n = t.title?.trim() || null,
    r = {
      id: t.id,
      createdAt: X(e),
      runId: t.runId,
      tone: et(t),
      itemType: t.type,
      toolLifecycleStatus: $e(t),
      structuredPayload: t,
      projectedItem: e,
      ...ve(t),
    };
  switch (t.type) {
    case `thread_created`:
      return { ...r, label: `Created thread` };
    case `compaction`:
      return {
        ...r,
        label: xe(t),
        sourceActivityKind: `context-compaction`,
        ...(t.summary ? { detail: t.summary } : {}),
      };
    case `reasoning`:
      return { ...r, label: n ?? `Thinking`, ...(t.text ? { detail: t.text } : {}) };
    case `command_execution`:
      return {
        ...r,
        label: n ?? `Ran command`,
        command: t.input,
        rawCommand: t.input,
        toolTitle: n ?? `Command`,
        toolData: t,
      };
    case `file_change`:
      return {
        ...r,
        label:
          n ??
          (t.changes !== void 0 && t.changes.length > 1
            ? `Changed ${t.changes.length} files`
            : `Changed ${t.fileName}`),
        changedFiles: t.changes?.length ? t.changes.map((e) => e.path) : [t.fileName],
        toolTitle: n ?? `File change`,
        toolData: t,
      };
    case `file_search`:
      return {
        ...r,
        label: n ?? T(t) ?? `Searched files`,
        ...(t.pattern ? { detail: t.pattern } : {}),
        toolTitle: n ?? `File search`,
        toolData: t,
      };
    case `web_search`:
      return {
        ...r,
        label: n ?? `Searched the web`,
        ...(t.patterns?.length ? { detail: t.patterns.join(`, `) } : {}),
        toolTitle: n ?? `Web search`,
        toolData: t,
      };
    case `checkpoint`:
      return {
        ...r,
        label: n ?? `Checkpoint captured`,
        changedFiles: t.files.map((e) => e.path),
        toolData: t,
      };
    case `system_notice`:
      return {
        ...r,
        label: t.message,
        ...(t.level === `info` ? {} : { sourceActivityKind: `runtime.warning` }),
      };
    case `error`: {
      let e = tt(t);
      return {
        ...r,
        ...e,
        ...(t.failure.class === `usage_limit` && t.status !== `completed`
          ? { sourceActivityKind: `runtime.warning` }
          : t.retry === void 0
            ? { sourceActivityKind: `runtime.error` }
            : {}),
        toolData: t,
      };
    }
    case `dynamic_tool`: {
      let e = C({
          itemType: `dynamic_tool_call`,
          data: { toolName: t.toolName ?? void 0, input: t.input },
        }),
        [i] = S({ input: t.input });
      return {
        ...r,
        label:
          n ??
          (e === `read`
            ? me(i ?? ``)
            : e === `search`
              ? (T({ input: t.input }) ?? t.toolName ?? `Tool call`)
              : (t.toolName ?? `Tool call`)),
        toolTitle: n ?? t.toolName ?? `Tool`,
        toolData: { input: t.input, output: t.output },
      };
    }
    case `todo_list`: {
      let e = t.steps.filter((e) => e.status === `completed`).length,
        n =
          t.steps.find((e) => e.status === `running`) ??
          t.steps.find((e) => e.status === `pending`);
      return { ...r, label: `Tasks ${e}/${t.steps.length}${n ? ` · ${n.text}` : ``}` };
    }
    case `approval_request`:
      return {
        ...r,
        label: n ?? `Approval requested`,
        detail: t.prompt ?? t.requestKind,
        toolData: t,
      };
    case `user_input_request`:
      return {
        ...r,
        label: n ?? (t.questionAnswer ? `Answered questions` : `Input requested`),
        ...(t.questionAnswer ? { questionAnswer: t.questionAnswer } : {}),
        toolData: t,
      };
    default:
      return { ...r, label: n ?? t.type.replaceAll(`_`, ` `), toolData: t };
  }
}
function Z(e) {
  let t = new Set(),
    n = [],
    r = new Map((e.attempts ?? []).map((e) => [e.rootNodeId, e])),
    i = new Map((e.nodes ?? []).map((e) => [e.id, e])),
    a = new Map((e.plans ?? []).map((e) => [e.id, e])),
    o = (e) => {
      if (e.nodeId === null || e.runId === null) return;
      let t = e.nodeId,
        n = new Set();
      for (; t !== null && !n.has(t);) {
        n.add(t);
        let a = r.get(t);
        if (a?.runId === e.runId) return a;
        let o = i.get(t);
        if (o === void 0) return;
        let s = r.get(o.rootNodeId);
        if (s?.runId === e.runId) return s;
        t = o.parentNodeId;
      }
    },
    s = new Map(
      e.visibleTurnItems.flatMap(({ item: e }) =>
        e.type === `user_input_request` && e.questionAnswer
          ? [[`async-answer:${e.questionAnswer.requestId}`, e.runId]]
          : [],
      ),
    );
  for (let r of e.visibleTurnItems) {
    let { item: i } = r;
    if (
      (Ve(i) && !i.deferredWork) ||
      i.type === `checkpoint` ||
      (i.type === `user_message` && i.inputIntent === `queued_turn` && i.status === `pending`) ||
      (i.type === `user_message` && s.get(i.messageId) === i.runId)
    )
      continue;
    let c = X(r),
      u = o(i),
      d = u === void 0 ? {} : { attempt: u };
    if (i.type === `notification`) {
      n.push({
        id: i.id,
        kind: `work`,
        createdAt: c,
        entry: {
          id: i.id,
          createdAt: c,
          runId: i.runId,
          label: i.summary,
          tone: `info`,
          itemType: i.type,
          structuredPayload: i,
          projectedItem: r,
        },
        ...d,
      });
      continue;
    }
    if (i.type === `user_message` || i.type === `assistant_message`) {
      let a = {
        id: i.messageId,
        role: i.type === `user_message` ? `user` : `assistant`,
        text: i.text,
        ...(i.type === `user_message` && i.context ? { context: i.context } : {}),
        ...((i.attachments?.length ?? 0) > 0
          ? {
              attachments: (i.attachments ?? []).map((t) => {
                let n = e.attachmentUrlById?.get(t.id);
                return n ? { ...t, previewUrl: n } : t;
              }),
            }
          : {}),
        runId: i.runId,
        streaming: i.type === `assistant_message` && i.streaming,
        ...(i.type === `user_message`
          ? {
              createdBy: i.createdBy,
              creationSource: i.creationSource,
              ...(i.senderThreadId === void 0 ? {} : { senderThreadId: i.senderThreadId }),
              ...(i.linkedSender === void 0 ? {} : { linkedSender: i.linkedSender }),
              ...(i.idleCompaction === void 0 ? {} : { idleCompaction: i.idleCompaction }),
              ...(i.scheduledTaskId === void 0 ? {} : { scheduledTaskId: i.scheduledTaskId }),
            }
          : {}),
        createdAt: c,
        updatedAt: l(i.updatedAt),
        ...(i.type === `user_message` ? { inputIntent: i.inputIntent } : {}),
      };
      (t.add(a.id),
        n.push({ id: a.id, kind: `message`, createdAt: c, message: a, projectedItem: r, ...d }));
      continue;
    }
    if (i.type === `proposed_plan`) {
      let e = a.get(i.planId),
        t = {
          id: i.planId,
          runId: i.runId,
          planMarkdown: i.markdown,
          status: e?.kind === `proposed_plan` ? e.status : `active`,
          createdAt: c,
          updatedAt: l(i.updatedAt),
        };
      n.push({ id: i.id, kind: `proposed-plan`, createdAt: c, proposedPlan: t, ...d });
      continue;
    }
    let p = i.type === `dynamic_tool` && i.status === `completed` ? ee(i) : void 0;
    if (p !== void 0) {
      n.push({ id: i.id, kind: `html-render`, createdAt: c, runId: i.runId, htmlRender: p, ...d });
      continue;
    }
    let m = i.type === `dynamic_tool` && i.status === `completed` ? f(i) : void 0;
    if (m !== void 0) {
      n.push({ id: i.id, kind: `sent-message`, createdAt: c, runId: i.runId, text: m, ...d });
      continue;
    }
    if (Xe.has(i.type)) {
      n.push({ id: i.id, kind: `event`, createdAt: c, projectedItem: r, ...d });
      continue;
    }
    n.push({ id: i.id, kind: `work`, createdAt: c, entry: nt(r), ...d });
    let h = i.type === `dynamic_tool` ? ne(i) : void 0;
    h !== void 0 &&
      n.push({
        id: `mcp-app:${i.id}`,
        kind: `mcp-app`,
        createdAt: c,
        runId: i.runId,
        sourceThreadId: r.sourceThreadId,
        itemId: r.sourceItemId,
        revision: te(i),
        mcpApp: h,
        ...d,
      });
  }
  let c = new Set([...t, ...s.keys()]);
  for (let t of e.anchoredMessages ?? []) {
    if (c.has(t.id)) continue;
    c.add(t.id);
    let e = { id: t.id, kind: `message`, createdAt: t.createdAt, message: t },
      r = n.findIndex((e) => e.createdAt > t.createdAt);
    r === -1 ? n.push(e) : n.splice(r, 0, e);
  }
  for (let t of e.optimisticMessages)
    t.inputIntent !== `queued_turn` &&
      !c.has(t.id) &&
      (c.add(t.id), n.push({ id: t.id, kind: `message`, createdAt: t.createdAt, message: t }));
  return n;
}
var Q = Object.freeze([]);
function rt(e) {
  let t = new Set();
  for (let n of e ?? []) {
    if (!u(n)) continue;
    let e = n.previewUrl;
    e?.startsWith(`blob:`) || e?.startsWith(`data:`) || t.add(n.id);
  }
  return t.size === 0 ? Q : Array.from(t, (e) => ({ _tag: `attachment`, attachmentId: e }));
}
function it(e, t) {
  if (Object.keys(t).length === 0) return Q;
  let n = new Set();
  for (let r of e ?? [])
    if (r.role === `user` && t[r.id]?.length)
      for (let e of r.attachments ?? []) u(e) && n.add(e.id);
  return n.size === 0 ? Q : Array.from(n, (e) => ({ _tag: `attachment`, attachmentId: e }));
}
function at() {
  let e = new WeakMap(),
    t = new WeakMap();
  return (n, r) => {
    let i = n.attachments;
    if (!i || i.length === 0) return n;
    let a = e.get(i) ?? i,
      o,
      s = !1;
    for (let [e, t] of i.entries()) {
      let n = r(t),
        i = `previewUrl` in t ? t.previewUrl : void 0,
        c = a[e],
        l = `previewUrl` in c ? c.previewUrl : void 0,
        u = !n || n === i ? t : n === l ? c : { ...t, previewUrl: n };
      ((s ||= u !== t), u !== c && ((o ??= a.slice()), (o[e] = u)));
    }
    let c = s ? (o ?? a) : i;
    if ((e.set(i, c), c === i)) return (t.delete(n), n);
    let l = t.get(n);
    if (l?.attachments === c) return l;
    let u = { ...n, attachments: c };
    return (t.set(n, u), u);
  };
}
function ot(e, t) {
  if (e.role !== `assistant` || t.role !== `assistant` || !e.streaming || !t.streaming) return !1;
  let { text: n, updatedAt: r, ...i } = e,
    { text: a, updatedAt: o, ...s } = t;
  return d(i, s);
}
function st(e) {
  if (e.type === `proposed_plan` && e.streaming) {
    let { markdown: t, updatedAt: n, ...r } = e;
    return r;
  }
  if ((e.type === `assistant_message` || e.type === `reasoning`) && e.streaming) {
    let { text: t, updatedAt: n, ...r } = e;
    return r;
  }
  return null;
}
function ct(e, t) {
  let { item: n, ...r } = e,
    { item: i, ...o } = t,
    s = st(n),
    c = st(i);
  return s === null || c === null || !d(r, o) || X(e) !== X(t) ? !1 : a(s, c);
}
function lt(e, t, n) {
  return (
    n.item.id === t.item.id &&
    n.item.type === t.item.type &&
    n.item.type !== `user_message` &&
    n.item.type !== `assistant_message` &&
    n.item.type !== `user_input_request` &&
    (t.item.type !== `dynamic_tool` || ne(t.item) === void 0) &&
    ((e.anchoredMessages?.length ?? 0) === 0 || X(n) === X(t))
  );
}
function ut(e, t) {
  return e === t
    ? !0
    : e === void 0 || t === void 0 || e.length !== t.length
      ? !1
      : e.every((e, n) => {
          let r = t[n];
          return e.id === r.id && e.kind === r.kind && e.status === r.status;
        });
}
function dt(e, t) {
  let n = t.input;
  if (
    e.visibleTurnItems.length < n.visibleTurnItems.length ||
    !d(e.optimisticMessages, n.optimisticMessages) ||
    !d(e.anchoredMessages, n.anchoredMessages) ||
    !d(e.attachmentUrlById, n.attachmentUrlById) ||
    !d(e.attempts, n.attempts) ||
    !d(e.nodes, n.nodes) ||
    !ut(e.plans, n.plans)
  )
    return null;
  let r = e.visibleTurnItems.length > n.visibleTurnItems.length;
  if (
    (r && (e.optimisticMessages.length > 0 || (e.anchoredMessages?.length ?? 0) > 0)) ||
    (r &&
      e.visibleTurnItems
        .slice(n.visibleTurnItems.length)
        .some(
          ({ item: e }) =>
            (e.type === `user_input_request` && e.questionAnswer !== void 0) ||
            (e.type === `user_message` && e.messageId.startsWith(`async-answer:`)),
        ))
  )
    return null;
  let i = new Map(),
    a = [];
  for (let t = 0; t < n.visibleTurnItems.length; t += 1) {
    let r = n.visibleTurnItems[t],
      o = e.visibleTurnItems[t];
    if (o !== r) {
      if (o.item.type === `assistant_message` && ct(r, o)) i.set(r, o);
      else {
        if (!lt(e, r, o)) return null;
        a.push(o);
      }
    }
  }
  let o =
    a.length === 0
      ? []
      : Z({ ...e, visibleTurnItems: a, optimisticMessages: [], anchoredMessages: [] });
  if (o.length !== a.length || o.some((e, t) => e.id !== a[t].item.id)) return null;
  let s = new Map(o.map((e) => [e.id, e]));
  if (i.size === 0 && s.size === 0 && !r) return t.entries;
  let c = 0,
    u = t.entries.map((e) => {
      let t = s.get(e.id);
      if (t !== void 0) return ((c += 1), t);
      let n = e.kind === `message` && e.projectedItem !== void 0 ? i.get(e.projectedItem) : void 0;
      return e.kind !== `message` || n?.item.type !== `assistant_message`
        ? e
        : {
            ...e,
            projectedItem: n,
            message: { ...e.message, text: n.item.text, updatedAt: l(n.item.updatedAt) },
          };
    });
  return c === s.size
    ? (r &&
        u.push(
          ...Z({ ...e, visibleTurnItems: e.visibleTurnItems.slice(n.visibleTurnItems.length) }),
        ),
      u)
    : null;
}
function ft(e, t = null) {
  let n = t === null ? null : dt(e, t);
  if (n !== null) return { input: e, entries: n };
  let r = Z(e);
  if (t === null || !d(e.attachmentUrlById, t.input.attachmentUrlById))
    return { input: e, entries: r };
  let i = new Map(t.entries.flatMap((e) => (e.kind === `message` ? [[e.id, e]] : [])));
  return {
    input: e,
    entries: r.map((e) => {
      if (e.kind !== `message` || e.projectedItem === void 0) return e;
      let t = i.get(e.id);
      return t?.projectedItem === e.projectedItem
        ? t.attempt === e.attempt
          ? t
          : { ...e, message: t.message }
        : e;
    }),
  };
}
function pt(e) {
  let t = new Map();
  for (let n of e.checkpoints) mt(n) && t.set(n.runId, n.checkpointTurnCount);
  let n = new Map(),
    r = new Map(),
    i = null;
  for (let a of e.timelineEntries) {
    if (
      (a.kind !== `message` && a.kind !== `work`) ||
      (a.kind === `message` ? a.projectedItem : a.entry.projectedItem)?.visibility === `inherited`
    )
      continue;
    let o =
      a.kind === `message`
        ? a.message.runId
        : a.entry.itemType === `notification`
          ? a.entry.runId
          : null;
    if (
      o == null ||
      (n.has(o) ||
        (n.set(o, i === null ? (e.threadStartCheckpointAvailable ? 0 : void 0) : t.get(i)),
        (i = o)),
      a.kind !== `message`)
    )
      continue;
    let { message: s } = a;
    if (
      s.role !== `user` ||
      s.runId === e.unsettledRunId ||
      (s.inputIntent !== `turn_start` && s.inputIntent !== `queued_turn`)
    )
      continue;
    let c = n.get(o);
    c !== void 0 &&
      (e.availableRevertTurnCounts === void 0 || e.availableRevertTurnCounts.has(c)) &&
      r.set(s.id, c);
  }
  return r;
}
function mt(e) {
  return e.status === `ready` || e.status === `missing`;
}
function ht(e, t) {
  return e.findLast(
    (e) =>
      mt(e) &&
      (t === 0 ? e.ordinalWithinScope === 0 && e.appRunOrdinal === null : e.appRunOrdinal === t),
  );
}
function $(e) {
  return e === null
    ? `disconnected`
    : e.status === `preparing` || e.status === `starting` || e.status === `queued`
      ? `connecting`
      : e.status === `running` || e.status === `waiting`
        ? `running`
        : `ready`;
}
function gt(e, t) {
  return e && ($(t) === `running` || n(t));
}
export {
  je as A,
  ze as C,
  Le as D,
  H as E,
  S as F,
  ae as I,
  me as L,
  De as M,
  Ae as N,
  J as O,
  re as P,
  T as R,
  Ce as S,
  Me as T,
  We as _,
  Ye as a,
  He as b,
  ft as c,
  ot as d,
  ct as f,
  Ge as g,
  Qe as h,
  Je as i,
  q as j,
  Re as k,
  ht as l,
  rt as m,
  qe as n,
  $ as o,
  it as p,
  gt as r,
  pt as s,
  at as t,
  Ke as u,
  Ue as v,
  R as w,
  L as x,
  Y as y,
  y as z,
};
