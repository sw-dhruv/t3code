import { n as e } from "./jsx-runtime-BQExFN_X.js";
import {
  Ih as t,
  Ju as n,
  Ku as r,
  Qg as i,
  Uu as a,
  XS as o,
  Xb as s,
  Zg as c,
  _C as l,
  aC as u,
  sx as d,
  vf as f,
  xE as p,
  yC as m,
} from "./utils-1Y4QGQo8.js";
import { Lt as h } from "./entities-rSoMGcP1.js";
import { r as g } from "./session-Ccn5ptHQ.js";
import { S as _, b as v, h as y } from "./mediaReference-B01TaCs4.js";
import { t as b } from "./use-atom-command-BASHMMfv.js";
var x = e(),
  S = `t3code:last-editor`,
  C = class extends m()(`PreferredEditorEnvironmentRequiredError`, { targetPath: l }) {
    get message() {
      return `Cannot open ${this.targetPath} because no environment is selected.`;
    }
  },
  w = class extends m()(`PreferredEditorUnavailableError`, {
    environmentId: o,
    targetPath: l,
    availableEditorIds: u(i),
  }) {
    get message() {
      return `No available editor can open ${this.targetPath} in environment ${this.environmentId}.`;
    }
  };
function T(e) {
  let t = (0, x.c)(6),
    [r, a] = n(S, null, i),
    o;
  t[0] !== e || t[1] !== r
    ? ((o = r && e.includes(r) ? r : (c.find((t) => e.includes(t.id))?.id ?? null)),
      (t[0] = e),
      (t[1] = r),
      (t[2] = o))
    : (o = t[2]);
  let s = o,
    l;
  return (
    t[3] !== s || t[4] !== a ? ((l = [s, a]), (t[3] = s), (t[4] = a), (t[5] = l)) : (l = t[5]), l
  );
}
function E(e) {
  let t = new Set(e),
    n = null;
  try {
    n = a(S, i);
  } catch (e) {
    console.warn(`Could not read the preferred editor.`, e);
  }
  if (n && t.has(n)) return n;
  let o = c.find((e) => t.has(e.id))?.id ?? null;
  if (o)
    try {
      r(S, o, i);
    } catch (e) {
      console.warn(`Could not save the preferred editor.`, e);
    }
  return o ?? null;
}
function D(e, n, r) {
  let i = (0, x.c)(6),
    a;
  i[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = { reportFailure: !1 }), (i[0] = a))
    : (a = i[0]);
  let o = b(h.openInEditor, a),
    c;
  return (
    i[1] !== n || i[2] !== e || i[3] !== o || i[4] !== r
      ? ((c = async (i) => {
          if (e === null) return t(p(new C({ targetPath: i })));
          if (!g(e, `orchestration:operate`))
            return t(
              p(
                new d({
                  requiredScope: s,
                  message: `This connection cannot open an editor on this environment.`,
                }),
              ),
            );
          let a = E(n);
          if (!a) return t(p(new w({ environmentId: e, targetPath: i, availableEditorIds: n })));
          let c = /^file:\/\//iu.test(i) ? v(i) : null,
            { line: l, column: u } = c ? _(``, c.hash) : {},
            m = await o({
              environmentId: e,
              input: {
                cwd: c ? y(c.path) : i,
                ...(c ? { position: { line: l, column: u } } : {}),
                editor: a,
                ...(r ? { projectRoot: r } : {}),
              },
            });
          return f(m, () => a);
        }),
        (i[1] = n),
        (i[2] = e),
        (i[3] = o),
        (i[4] = r),
        (i[5] = c))
      : (c = i[5]),
    c
  );
}
export { D as n, T as r, C as t };
