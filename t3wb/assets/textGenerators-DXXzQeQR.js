import { n as e } from "./jsx-runtime-BQExFN_X.js";
import {
  Bu as t,
  Fh as n,
  Hh as r,
  Jw as i,
  Nu as a,
  Th as o,
  UT as s,
  Uw as c,
  _S as l,
  _h as u,
  bf as d,
  bh as f,
  dl as p,
  kh as m,
  nO as h,
  rr as g,
  sr as _,
  vS as v,
  vT as y,
  yh as b,
  zh as x,
} from "./utils-1Y4QGQo8.js";
import { Mt as S } from "./themePalette-9POlM2pJ.js";
import { t as C } from "./query-DMRAeGKJ.js";
var w = e(),
  T = [
    {
      id: `openai`,
      label: `OpenAI`,
      kind: `openaiCompatible`,
      baseUrl: `https://api.openai.com/v1`,
    },
    {
      id: `openrouter`,
      label: `OpenRouter`,
      kind: `openaiCompatible`,
      baseUrl: `https://openrouter.ai/api/v1`,
    },
    {
      id: `anthropic`,
      label: `Anthropic`,
      kind: `anthropic`,
      baseUrl: `https://api.anthropic.com/v1`,
    },
    { id: `custom`, label: `Custom (OpenAI-compatible)`, kind: `openaiCompatible`, baseUrl: `` },
  ];
function E(e) {
  if (e.label) return e.label;
  let t = T.find((t) => t.baseUrl === e.baseUrl && t.kind === e.kind);
  if (t) return t.label;
  try {
    return new URL(e.baseUrl).host;
  } catch {
    return e.baseUrl;
  }
}
function D(e) {
  if (e.kind === `anthropic`) return l.make(`anthropic`);
  let t = null;
  try {
    t = new URL(e.baseUrl);
  } catch {}
  let n = t?.hostname ?? ``;
  return n === `openrouter.ai` || n.endsWith(`.openrouter.ai`)
    ? l.make(`openrouter`)
    : n === `api.openai.com`
      ? l.make(`openai`)
      : t?.port === `11434` || n.includes(`ollama`)
        ? l.make(`ollama`)
        : l.make(`openaiCompatible`);
}
function O(e, t, n) {
  let r = new Set([
      ...Object.keys(t.providerInstances),
      ...Object.keys(t.textGenerators),
      ...n.map((e) => e.instanceId),
      ...p.definitions.map((e) => e.driverKind),
    ]),
    i = e;
  for (let t = 2; r.has(i); t += 1) i = `${e}-${t}`;
  return v.make(i);
}
var k = u((e) => f(0).pipe(b, m(`text-generator-refresh:${e}`))),
  A = u((e) => {
    let [t, n] = JSON.parse(e);
    return f(
      (e) => (
        e(k(`${t}:${n}`)),
        y(() =>
          d(
            e.registry,
            S.listTextGeneratorModels,
            { environmentId: t, input: { id: n } },
            { reportFailure: !1 },
          ),
        ).pipe(i((e) => (e._tag === `Success` ? s(e.value.models) : c(C(e.cause)))))
      ),
    ).pipe(o(3e5), m(`text-generator-models:${e}`));
  }),
  j = u((e) => f((t) => JSON.parse(e).map((e) => t(A(e)))).pipe(m(`text-generator-catalog:${e}`)));
function M(e, t) {
  let n = k(`${e}:${t}`);
  a.set(n, a.get(n) + 1);
}
async function N(e, t) {
  let n = await d(
    a,
    S.listTextGeneratorModels,
    { environmentId: e, input: { id: t, refresh: !0 } },
    { reportFailure: !1 },
  );
  return (M(e, t), n._tag === `Success` ? { count: n.value.models.length } : { error: C(n.cause) });
}
async function P(e, t, n) {
  let r = await d(
    a,
    S.listTextGeneratorModels,
    { environmentId: e, input: { id: t, config: n } },
    { reportFailure: !1 },
  );
  return r._tag === `Success` ? { models: r.value.models } : { error: C(r.cause) };
}
async function F(e, t, n) {
  let r = await d(
    a,
    S.listTextGeneratorModels,
    { environmentId: e, input: { id: t, test: !0, model: n } },
    { reportFailure: !1 },
  );
  return r._tag === `Success` ? null : C(r.cause);
}
function I(e, n, r) {
  let i = (0, w.c)(6),
    a;
  return (
    i[0] !== r.apiKey || i[1] !== r.baseUrl || i[2] !== r.kind || i[3] !== e || i[4] !== n
      ? ((a = A(JSON.stringify([e, n, r.kind, r.baseUrl, r.apiKey]))),
        (i[0] = r.apiKey),
        (i[1] = r.baseUrl),
        (i[2] = r.kind),
        (i[3] = e),
        (i[4] = n),
        (i[5] = a))
      : (a = i[5]),
    t(a)
  );
}
function L(e) {
  return { slug: e.id, name: e.name, isCustom: !1, capabilities: null };
}
function R(e, t, i, a) {
  let o = r(i) ? i.value.map(L) : [],
    s = [...new Set(a)]
      .filter((e) => !o.some((t) => t.slug === e))
      .map((e) => ({ slug: e, name: e, isCustom: !1, capabilities: null })),
    c = h(n(i));
  return {
    instanceId: e,
    driver: D(t),
    displayName: E(t),
    supportsTextGeneration: !0,
    enabled: t.enabled,
    installed: !0,
    version: null,
    status: c === void 0 ? `ready` : `error`,
    ...(c === void 0 ? {} : { message: c }),
    auth: { status: `unknown` },
    checkedAt: new Date(0).toISOString(),
    models: [...o, ...s],
    slashCommands: [],
    skills: [],
  };
}
function z(e) {
  let n = (0, w.c)(2),
    { environmentId: r, settings: i } = e,
    a =
      r === null
        ? []
        : Object.entries(i.textGenerators)
            .filter(V)
            .map((e) => {
              let [t, n] = e;
              return { id: t, config: n, key: JSON.stringify([r, t, n.kind, n.baseUrl, n.apiKey]) };
            }),
    o = t(j(JSON.stringify(a.map(B)))),
    s = a.map((t, n) => {
      let { id: r, config: i } = t;
      return R(
        r,
        i,
        o[n] ?? x(),
        e.selections.flatMap((e) => (e?.instanceId === r && e.model ? [e.model] : [])),
      );
    }),
    c;
  n[0] === i
    ? (c = n[1])
    : ((c = (e) => !Object.hasOwn(i.textGenerators, e.instanceId)), (n[0] = i), (n[1] = c));
  let l = e.providers.filter(c);
  return { providers: [...l, ...s], entries: [..._(l, i, e.projectId), ...g(s)] };
}
function B(e) {
  return e.key;
}
function V(e) {
  let [, t] = e;
  return t.enabled;
}
export { M as a, E as c, N as i, z as l, P as n, F as o, O as r, D as s, T as t, I as u };
