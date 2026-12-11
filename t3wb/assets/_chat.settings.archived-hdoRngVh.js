import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { t as i } from "./archive-x-DC99iMi-.js";
import { t as a } from "./archive-DP7_wclN.js";
import { t as o } from "./trash-2-CZPBkVZ1.js";
import {
  $r as s,
  Di as c,
  Tf as l,
  Ui as ee,
  Vc as u,
  Xr as te,
  Yr as d,
  _f as f,
  wf as p,
  xd as m,
  yd as h,
} from "./utils-1Y4QGQo8.js";
import "./runtime-Ds8xo4oH.js";
import { i as g, y as _ } from "./toast-C60W5nmw.js";
import { t as v } from "./toastHelpers-CSQRKo4F.js";
import { t as y } from "./RelativeTime-B8eymHGu.js";
import { f as b } from "./settingsSearch-CmbQxk8c.js";
import { m as ne } from "./settingsScope-BNIcqqSl.js";
import { $n as re, Zi as x, er as S } from "./workbench-B-DMPZT0.js";
import { a as C, i as w, s as T, x as E } from "./settingsLayout-B-B14cLJ.js";
var D = n(),
  O = e(t(), 1),
  k = e(r(), 1),
  A = [
    { action: `unarchive`, label: `Unarchive`, Icon: i },
    { action: `delete`, label: `Delete`, Icon: o },
  ];
function j() {
  let e = (0, D.c)(7),
    { scope: t, groups: n, environments: r } = E(),
    { unarchiveThread: i, confirmAndDeleteThread: o } = re(),
    l = (0, O.useRef)(new Set()),
    [f, g] = (0, O.useState)(F),
    { snapshots: v, error: j, isLoading: M, refresh: I } = S(t.environmentIds),
    L = t.kind === `project` || t.kind === `checkout` ? new Set(t.members.map(P)) : null,
    R = new Map(
      v.flatMap((e) => {
        let { environmentId: t, snapshot: n } = e;
        return n.projects
          .filter((e) => L === null || L.has(`${t}:${e.id}`))
          .map((e) => [`${t}:${e.id}`, { ...e, environmentId: t }]);
      }),
    ),
    z;
  e[0] === r
    ? (z = e[1])
    : ((z = new Map(
        r.map((e) => {
          let { primary: t, secondary: n } = ne(e, r);
          return [e.environmentId, n ? `${t} (${n})` : t];
        }),
      )),
      (e[0] = r),
      (e[1] = z));
  let B = z,
    V;
  e[2] === B
    ? (V = e[3])
    : ((V = (e) => {
        let { environmentId: t, snapshot: n } = e;
        return n.threads.map((e) => ({ ...u(t, e), environmentLabel: B.get(t) ?? t }));
      }),
      (e[2] = B),
      (e[3] = V));
  let H = v.flatMap(V),
    U = new Set(H.filter((e) => R.has(`${e.environmentId}:${e.projectId}`)).map(se)).size > 1,
    W = new Map(n.flatMap(N)),
    G = Array.from(R.values()),
    K = new Map();
  for (let e of G) {
    let t = [];
    for (let n of H) n.projectId === e.id && n.environmentId === e.environmentId && t.push(n);
    if (t.length > 0) {
      let n = `${e.environmentId}:${e.id}`,
        r = U ? W.get(n) : void 0,
        i = r?.projectKey ?? n,
        a = K.get(i);
      a
        ? a.threads.push(...t)
        : K.set(i, { project: e, title: r?.displayName ?? e.title, threads: t });
    }
  }
  let { groups: q, hasMultipleEnvironments: J } = {
      groups: Array.from(K, oe),
      hasMultipleEnvironments: U,
    },
    Y = ae,
    X = async (e, t) => {
      let n = h(t.environmentId, t.id),
        r = m(n),
        a = l.current;
      if (a.has(r)) return;
      (a.add(r), g(new Set(a)));
      let s = await p(async () => {
        let r = await (e === `unarchive` ? i(n) : o(n, t.title));
        return (r._tag === `Success` && I(), r);
      }).finally(() => {
        (a.delete(r), g(new Set(a)));
      });
      Y(s._tag === `Failure` ? s : s.value, `Failed to ${e} thread`);
    },
    ce = async (e, t) => {
      if (l.current.has(m(h(e.environmentId, e.id)))) return;
      let n = await p(async () => {
        let n = await _()?.contextMenu.show(A.map(ie), t);
        (n === `unarchive` || n === `delete`) && (await X(n, e));
      });
      Y(n, `Archived thread action failed`);
    },
    Z = w,
    Q =
      q.length === 0
        ? (0, k.jsx)(T, {
            id: M ? void 0 : b(`archive`).id,
            title: b(`archive`).title,
            children: (0, k.jsx)(C, {
              title: (0, k.jsxs)(`span`, {
                className: `inline-flex items-center gap-2`,
                children: [
                  M
                    ? (0, k.jsx)(c, { size: `sm`, tone: `muted` })
                    : (0, k.jsx)(a, { className: `size-3.5 text-muted-foreground` }),
                  M
                    ? `Loading archived threads`
                    : j
                      ? `Could not load archived threads`
                      : `No archived threads`,
                ],
              }),
              description: M
                ? `Checking connected environments.`
                : (j ?? `Archived threads will appear here.`),
            }),
          })
        : q.map((e, t) => {
            let { key: n, project: r, title: i, threads: a } = e;
            return (0, k.jsx)(
              T,
              {
                id: t === 0 ? b(`archive`).id : void 0,
                title: i,
                icon: (0, k.jsx)(x, { project: r }),
                children: a.map((e) => {
                  let t = m(h(e.environmentId, e.id));
                  return (0, k.jsx)(
                    C,
                    {
                      onContextMenu: (t) => {
                        (t.preventDefault(), ce(e, { x: t.clientX, y: t.clientY }));
                      },
                      title: e.title,
                      description: (0, k.jsxs)(`span`, {
                        className: J ? `block truncate` : void 0,
                        children: [
                          J ? `${e.environmentLabel} · ` : null,
                          `Archived `,
                          (0, k.jsx)(y, { timestamp: e.archivedAt ?? e.createdAt }),
                          ` · Created `,
                          (0, k.jsx)(y, { timestamp: e.createdAt }),
                        ],
                      }),
                      control: (0, k.jsx)(`div`, {
                        className: `flex shrink-0 items-center gap-2`,
                        children: A.map((n) => {
                          let { action: r, label: i, Icon: a } = n;
                          return (0, k.jsxs)(
                            d,
                            {
                              children: [
                                (0, k.jsx)(s, {
                                  render: (0, k.jsx)(ee, {
                                    type: `button`,
                                    variant: r === `delete` ? `destructive-outline` : `outline`,
                                    size: `icon-sm`,
                                    "aria-label": `${i} ${e.title}`,
                                    disabled: f.has(t),
                                    onClick: () => void X(r, e),
                                  }),
                                  children: (0, k.jsx)(a, { className: `size-3.5` }),
                                }),
                                (0, k.jsx)(te, { children: i }),
                              ],
                            },
                            r,
                          );
                        }),
                      }),
                    },
                    `${e.environmentId}:${e.id}`,
                  );
                }),
              },
              n,
            );
          }),
    $;
  return (
    e[4] !== Z || e[5] !== Q
      ? (($ = (0, k.jsx)(Z, { children: Q })), (e[4] = Z), (e[5] = Q), (e[6] = $))
      : ($ = e[6]),
    $
  );
}
function ie(e) {
  let { action: t, label: n } = e;
  return { id: t, label: n, destructive: t === `delete` };
}
function ae(e, t) {
  if (e?._tag !== `Failure` || f(e)) return;
  let n = l(e);
  g.add(
    v({
      type: `error`,
      title: t,
      description: n instanceof Error ? n.message : `An error occurred.`,
    }),
  );
}
function oe(e) {
  let [t, n] = e;
  return { ...n, key: t, threads: n.threads.toSorted(M) };
}
function M(e, t) {
  let n = e.archivedAt ?? e.createdAt;
  return (t.archivedAt ?? t.createdAt).localeCompare(n) || t.id.localeCompare(e.id);
}
function N(e) {
  return e.memberProjectRefs.map((t) => [`${t.environmentId}:${t.projectId}`, e]);
}
function se(e) {
  return e.environmentId;
}
function P(e) {
  return `${e.environmentId}:${e.id}`;
}
function F() {
  return new Set();
}
var I = j;
export { I as component };
