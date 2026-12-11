import { Rg as e, Z_ as t, gS as n, nw as r, ow as i, wm as a, xm as o } from "./utils-1Y4QGQo8.js";
var s = 6e4,
  c = 60 * s,
  l = 24 * c;
function u(e, t, n) {
  let r = e?.usageLimits?.windows ?? [],
    i = r.filter(
      (e) =>
        (e.usedPercent ?? 0) >= 100 &&
        (n === void 0 || e.modelIds === void 0 || e.modelIds.includes(n)) &&
        (n === void 0 ||
          e.providerIds === void 0 ||
          e.providerIds.includes(n.split(`/`)[0] ?? ``)) &&
        (!e.resetsAt || !Number.isFinite(Date.parse(e.resetsAt)) || Date.parse(e.resetsAt) > t),
    );
  if (n === void 0) return i[0];
  switch (e?.driver) {
    case `cursor`: {
      let e = i.find((e) => e.id === `apiPercentUsed`),
        t = i.find((e) => e.id === `autoPercentUsed`);
      return /^(auto|default|grok|composer)/.test(n) ? t && e : e;
    }
    case `antigravity`: {
      let e = n.match(/^(gemini|claude|gpt)-/)?.[1];
      return i.find((t) => {
        let n = t.id.match(/^(gemini|claude|gpt|3p)-/)?.[1];
        return (
          n === void 0 || e === void 0 || n === e || (n === `3p` && (e === `claude` || e === `gpt`))
        );
      });
    }
    case `codex`: {
      let e = r.some((e) => e.id === `primary` || e.id === `secondary`);
      return i.find((t) => t.id !== `individual` || !e);
    }
    case `opencode`:
      return i.find((e) => !e.id.startsWith(`go_`) || n.startsWith(`opencode-go/`));
    default:
      return i[0];
  }
}
function d(n) {
  let r = n.explicitSelection ?? n.defaultSelection,
    i = { selection: r, fallback: null };
  if (n.explicitSelection || !r || !n.fallbackSelection) return i;
  let a = n.providers.find((e) => e.instanceId === r.instanceId),
    o = u(a, n.now, r.model),
    s = n.providers.find((e) => e.instanceId === n.fallbackSelection?.instanceId);
  return !a ||
    !o ||
    !s?.enabled ||
    !s.installed ||
    s.auth.status === `unauthenticated` ||
    !e(s) ||
    u(s, n.now, n.fallbackSelection.model) ||
    (n.settings && !t(n.settings, n.projectId ?? null, s.instanceId))
    ? i
    : { selection: n.fallbackSelection, fallback: { provider: a, resetsAt: o.resetsAt ?? null } };
}
var f = `https://chatgpt.com/#settings/Usage`,
  p = `subscription_sharing_usage_limit_exceeded`,
  m = `subscription_sharing_workplace_individual_usage_limit_exceeded`,
  h = `I've reached the limit for using my ChatGPT plan in T3 Code. Could you increase our workspace's usage limits so I can continue?

Go to admin.openai.com → Workspace → Usage limits. Thank you!`;
function g(e) {
  return e?.auth.status === `authenticated` && e.auth.subscriptionSharing === !0;
}
var _ = [
  {
    id: `totalPercentUsed`,
    label: `Overall`,
    description: `All usage on your plan this billing cycle.`,
  },
  {
    id: `autoPercentUsed`,
    label: `Cursor Models`,
    description: `Grok, Composer, and Auto use this allowance.`,
  },
  {
    id: `apiPercentUsed`,
    label: `Other Models`,
    description: `Usage allowance for third-party models such as Claude, GPT, and Gemini.`,
  },
];
function v(e, t) {
  let n = _.find((t) => t.id === e);
  return n && ((t.windows.length === 1 && e === `totalPercentUsed`) || k(t))
    ? { ...n, label: null, description: void 0 }
    : n;
}
function y(e) {
  let t = _.findIndex((t) => t.id === e);
  return t < 0 ? _.length : t;
}
function b(t) {
  return t.filter((t) => t.enabled && t.installed && e(t) && t.usageLimits !== void 0);
}
function x(e) {
  let t = new Map();
  for (let n of e.values())
    for (let e of b(n.serverConfig?.providers ?? [])) {
      let r = e.usageLimits?.externalUsage;
      if (r && e.auth.status === `authenticated`) {
        let i = `${e.displayName ?? e.instanceId} on ${n.entry.target.label}`;
        t.set(r.url, {
          ...r,
          message: e.usageLimits?.unavailable?.message,
          accounts: [...new Set([...(t.get(r.url)?.accounts ?? []), i])],
        });
      }
    }
  return [...t.values()];
}
function S(e, t, n) {
  let r = t?.trim().toLowerCase();
  return r
    ? `${e}:${r}`
    : n?.credentialFingerprint
      ? `${e}:credential:${n.credentialFingerprint}`
      : null;
}
var C = (e) => ({
  driver: e.driver,
  email: e.auth.email,
  workspaceId: e.auth.workspaceId,
  usageLimits: e.usageLimits,
});
function w(e) {
  let t = new Map();
  for (let n of e) {
    let e = S(n.driver, n.email, n.usageLimits);
    e && n.workspaceId && t.set(e, (t.get(e) ?? new Set()).add(n.workspaceId));
  }
  return (e) => {
    let n = S(e.driver, e.email, e.usageLimits);
    if (!n) return null;
    if (e.workspaceId) return `${n}:${e.workspaceId}`;
    let r = t.get(n);
    return r ? (r.size === 1 ? `${n}:${[...r][0]}` : null) : n;
  };
}
var T = (e) => e.id.replace(/\.json$/i, ``);
function E(e, t) {
  let n = t.endpoint,
    r = n?.match(/^https?:\/\/(\[[\da-f:.]+\]|[^:/?#@]+)(?::\d+)?(?:\/|$)/)?.[1],
    i = !r || o(r) || a(r) || /\.localhost\.*$|^\[::ffff:(?:127\.|7f[\da-f]{2}:)/i.test(r);
  return n && !i ? n : `${e}:${t.id}`;
}
function D(e) {
  let t = new Map(),
    r = new Map(),
    i = new Map(),
    a = new Map(),
    o = (e, o) => {
      let s = i.get(e);
      o.redeem &&
        `sourceId` in o.redeem.input &&
        (!s || Date.parse(o.limits.checkedAt) > Date.parse(s.limits.checkedAt)) &&
        i.set(e, o);
      let c = r.get(e);
      o.limits.resetCredits &&
        (!c || Date.parse(o.limits.checkedAt) > Date.parse(c.limits.checkedAt)) &&
        r.set(e, o);
      let l = a.get(e);
      o.plan &&
        (!l || Date.parse(o.limits.checkedAt) > Date.parse(l.limits.checkedAt)) &&
        a.set(e, o);
      let u = t.get(e);
      if (!u) {
        t.set(e, o);
        return;
      }
      let d = Date.parse(o.limits.checkedAt) > Date.parse(u.limits.checkedAt),
        f = [
          ...u.environments,
          ...o.environments.filter(
            (e) => !u.environments.some((t) => t.environmentId === e.environmentId),
          ),
        ],
        p = d ? o : u,
        m = r.get(e),
        h = [u, o].some((e) => e.environments.length === 0 && e.email),
        g = u.displayName ?? o.displayName;
      t.set(e, {
        ...u,
        displayName: h && g?.toLowerCase() === n[u.driver]?.toLowerCase() ? null : g,
        plan: a.get(e)?.plan ?? u.plan ?? o.plan,
        accentColor: u.accentColor ?? o.accentColor,
        environments: f,
        sourceLabel: f.length > 0 ? null : (u.sourceLabel ?? o.sourceLabel),
        redeem: i.get(e)?.redeem ?? (m ? m.redeem : (p.redeem ?? u.redeem ?? o.redeem)),
        limits: {
          ...p.limits,
          ...(m?.limits.resetCredits
            ? { resetCredits: m.limits.resetCredits }
            : { resetCredits: void 0 }),
        },
      });
    },
    s = w(
      [...e.values()].flatMap((e) => [
        ...(e.serverConfig?.providers ?? []).filter((e) => e.enabled).map(C),
        ...(e.serverConfig?.usageLimitSources ?? []).flatMap((e) => e.accounts),
      ]),
    );
  for (let [t, n] of e) {
    let e = n.entry.target.label;
    for (let r of b(n.serverConfig?.providers ?? []))
      r.usageLimits &&
        B(r.usageLimits) === null &&
        o(s(C(r)) ?? `${t}:${r.instanceId}`, {
          key: `${t}:${r.instanceId}`,
          driver: r.driver,
          displayName: r.displayName?.trim() || null,
          email: r.auth.email,
          plan: r.auth.label,
          accentColor: r.accentColor,
          environments: [{ environmentId: t, label: e }],
          sourceLabel: null,
          redeem: { environmentId: t, input: { instanceId: r.instanceId } },
          limits: r.usageLimits,
        });
  }
  let c = e.size > 1;
  for (let [t, n] of e)
    for (let e of n.serverConfig?.usageLimitSources ?? []) {
      let r = c ? `${n.entry.target.label} · ${e.label}` : e.label;
      for (let n of e.accounts) {
        if (B(n.usageLimits) !== null) continue;
        let i = s(n),
          a = `${i ? `${t}:${e.id}` : E(t, e)}:${n.id}${n.workspaceId ? `:${n.workspaceId}` : ``}`;
        o(i ?? a, {
          key: a,
          driver: n.driver,
          displayName: n.email ? null : T(n),
          email: n.email,
          plan: n.plan,
          accentColor: void 0,
          environments: [],
          sourceLabel: r,
          redeem: n.usageLimits.resetCredits?.nextCreditId
            ? {
                environmentId: t,
                input: {
                  sourceId: e.id,
                  accountId: n.id,
                  creditId: n.usageLimits.resetCredits.nextCreditId,
                },
              }
            : null,
          limits: n.usageLimits,
        });
      }
    }
  return [...t.values()];
}
function O(e) {
  let t = (t, n) => (e.size > 1 ? `${t} · ${n}` : n),
    n = new Set();
  for (let r of e.values()) {
    let e = r.entry.target.label;
    for (let i of b(r.serverConfig?.providers ?? [])) {
      if (i.usageLimits?.unavailable?.reason === `unsupported`) continue;
      let r = i.usageLimits ? B(i.usageLimits) : null,
        a = i.displayName?.trim() || String(i.driver);
      r && n.add(`${t(e, a)}: ${r}`);
    }
    for (let i of r.serverConfig?.usageLimitSources ?? [])
      i.error
        ? n.add(`${t(e, i.label)}: ${i.error}`)
        : i.accounts.length === 0 && n.add(`${t(e, i.label)}: No accounts reported.`);
  }
  return [...n];
}
function k(e) {
  if (e.windows.length !== 2) return !1;
  let t = e.windows.find((e) => e.id === `totalPercentUsed`),
    n = e.windows.find((e) => e.id === `autoPercentUsed`);
  return (
    t !== void 0 &&
    n !== void 0 &&
    t.members.length === n.members.length &&
    t.members.every(({ account: e, window: t }) =>
      e.limits.windows.some(
        (e) =>
          e.id === n.id &&
          e.kind === n.kind &&
          e.usedPercent === t.usedPercent &&
          e.resetsAt === t.resetsAt,
      ),
    )
  );
}
function A(e) {
  if (e.driver === `antigravity`)
    return [...e.windows].sort(
      (e, t) =>
        Number(!e.id.startsWith(`gemini-`)) - Number(!t.id.startsWith(`gemini-`)) ||
        e.id
          .replace(/-(5h|weekly|quota)$/, ``)
          .localeCompare(t.id.replace(/-(5h|weekly|quota)$/, ``)) ||
        j[e.kind] - j[t.kind],
    );
  if (e.driver !== `cursor`) return e.windows;
  let t = e.windows.some((e) => e.id === `autoPercentUsed`),
    n = e.windows.some((e) => e.id === `apiPercentUsed`),
    r = (t && n) || k(e);
  return e.windows
    .filter((e) => !r || e.id !== `totalPercentUsed`)
    .sort((e, t) => y(e.id) - y(t.id));
}
var j = { session: 0, weekly: 1, monthly: 2, other: 3 };
function M(e, t) {
  let n = new Map();
  for (let t of e) {
    let e = n.get(t.driver);
    e ? e.push(t) : n.set(t.driver, [t]);
  }
  return [...n].map(([e, n]) => {
    let r = n.flatMap((e) => e.limits.windows).sort((e, t) => j[e.kind] - j[t.kind])[0],
      i = (n) => {
        let i = n.limits.windows.find((t) => r && L(e, t) === L(e, r));
        return (i ? H(R(n, i, t).window) : null) ?? 1 / 0;
      },
      a = [...n].sort(
        (e, t) => i(e) - i(t) || N(e).localeCompare(N(t)) || e.key.localeCompare(t.key),
      );
    return { driver: e, accounts: a, windows: z(a, t) };
  });
}
function N(e) {
  return (e.displayName ?? e.email ?? e.key).toLowerCase();
}
var P = {
    "ChatGPT Plus Subscription": 1,
    "ChatGPT Pro 100 Subscription": 5,
    "ChatGPT Pro 200 Subscription": 20,
  },
  F = { Pro: 1, Max: 5, Ultra: 20 };
function I(e, t) {
  if (e.plan) {
    if (e.driver === `codex` && (t === `session` || t === `weekly`)) return P[e.plan];
    if (e.driver === `claudeAgent` && t === `session`) return F[e.plan];
  }
}
function L(e, t) {
  return e === `codex` ? t.kind : `${t.kind}:${t.id}`;
}
function R(e, t, n) {
  let r =
    t.kind === `session`
      ? e.limits.windows.find(
          (t) =>
            t.usedPercent >= 100 &&
            (e.driver === `claudeAgent`
              ? t.id === `seven_day`
              : e.driver === `codex` && t.kind === `weekly`),
        )
      : void 0;
  if (!r) return { account: e, window: t, refillPercent: t.usedPercent };
  let i = H(r),
    a = H(t),
    o = Math.max(n, Date.parse(e.limits.checkedAt)),
    s,
    c = 0;
  return (
    i !== null &&
      a !== null &&
      i > o &&
      a > o &&
      (a <= i
        ? ((s = r.resetsAt), (c = 100))
        : t.usedPercent >= 100
          ? ((s = t.resetsAt), (c = 100))
          : ((s = r.resetsAt), (c = 100 - Math.max(0, Math.min(100, t.usedPercent))))),
    {
      account: e,
      window: { ...t, usedPercent: 100, resetsAt: s, windowDurationMins: void 0 },
      refillPercent: c,
    }
  );
}
function z(e, t) {
  let n = new Map();
  for (let r of e)
    for (let e of r.limits.windows) {
      let i = R(r, e, t),
        { window: a } = i,
        o = L(r.driver, a),
        s = n.get(o)?.some((e) => e.account === r) ? `${a.kind}:${a.id}` : o,
        c = n.get(s);
      c ? c.push(i) : n.set(s, [i]);
    }
  return [...n]
    .map(([n, r]) => {
      let i = new Map(r.map((e) => [e.account.key, e])),
        a = r[0].window,
        o = r[0].account.driver === `codex` ? n : a.id,
        s = r.map((e) => I(e.account, a.kind)),
        c = s.every((e) => e !== void 0) ? s : r.map(() => 1),
        l = new Map(r.map((e, t) => [e, c[t]])),
        u = c.reduce((e, t) => e + t, 0),
        d = r.reduce((e, t) => e + t.window.usedPercent * l.get(t), 0) / u,
        f = r.flatMap((e) => {
          let n = U(e.window, t);
          return n === null ? [] : [{ used: e.window.usedPercent, elapsed: n, weight: l.get(e) }];
        }),
        p = f.reduce((e, t) => e + t.weight, 0),
        m = f.reduce((e, t) => e + t.used * t.weight, 0) / p,
        h = f.length > 0 ? f.reduce((e, t) => e + t.elapsed * t.weight, 0) / p : null,
        g = r
          .flatMap((e) => {
            let t = H(e.window);
            return t === null
              ? []
              : [
                  {
                    member: e,
                    at: t,
                    restoresPercent: Math.round((e.refillPercent * l.get(e)) / u),
                  },
                ];
          })
          .sort((e, t) => e.at - t.at);
      return {
        id: o,
        kind: a.kind,
        label: a.label,
        members: r,
        columns: e.map((e) => i.get(e.key) ?? { account: e, window: null }),
        usedPercent: Math.round(d),
        remainingPercent: Math.round(100 - d),
        pace: h === null ? null : K(m, h),
        resets: g,
      };
    })
    .sort((e, t) => j[e.kind] - j[t.kind]);
}
function B(e) {
  return e.unavailable?.reason === `unsupported`
    ? (e.unavailable.message ?? `This account has no subscription limits.`)
    : e.unavailable?.reason === `probeFailed`
      ? (e.unavailable.message ?? `Could not read limits.`)
      : e.windows.length === 0
        ? `No limits reported.`
        : null;
}
function V(e) {
  return Math.round(100 - Math.max(0, Math.min(100, e.usedPercent)));
}
function H(e) {
  if (e.resetsAt === void 0) return null;
  let t = Date.parse(e.resetsAt);
  return Number.isFinite(t) ? t : null;
}
function U(e, t) {
  let n = H(e);
  if (n === null || e.windowDurationMins === void 0) return null;
  let r = e.windowDurationMins * s;
  return r <= 0 ? null : Math.max(0, Math.min(1, (r - (n - t)) / r));
}
function W(e, t) {
  let n = U(e, t);
  return n === null ? null : Math.round((1 - n) * 100);
}
function G(e, t) {
  let n = U(e, t);
  return n === null ? null : K(e.usedPercent, n);
}
function K(e, t) {
  let n = e - t * 100;
  return n > 5 ? `ahead` : n < -5 ? `under` : `on`;
}
function q(e) {
  let t = Math.max(0, e),
    n = Math.floor(t / l),
    r = Math.floor((t % l) / c),
    i = Math.floor((t % c) / s);
  return n > 0 ? `${n}d ${r}h` : r > 0 ? `${r}h ${i}m` : `${i}m`;
}
function J(e, t, n, r = !1) {
  let i = (e) => (e ? q(Date.parse(e) - n) : null);
  if (e.options && `instanceId` in t)
    return e.options.map((e) => {
      let n = i(e.expiresAt);
      return {
        key: e.creditId,
        summary: `${e.label} · ${e.availableCount} left${n ? ` · expires in ${n}` : ``}`,
        actionLabel: `Use`,
        confirmDescription: `${e.label}: ${e.description} This cannot be undone.`,
        availableCount: e.availableCount,
        input: { ...t, creditId: e.creditId },
      };
    });
  let a = e.availableCount,
    o = i(e.nextExpiresAt);
  return [
    {
      key: `next`,
      summary:
        a === 0
          ? `No reset credits banked`
          : r
            ? `${a} banked${o ? ` · expires in ${o}` : ``}`
            : `${a} ${a === 1 ? `reset credit` : `reset credits`} banked${o ? ` · next expires in ${o}` : ``}`,
      actionLabel: `Use reset`,
      confirmDescription: `This redeems one credit on your account and clears the current rate-limit windows. It cannot be undone.`,
      availableCount: a,
      input: t,
    },
  ];
}
function Y(e, t) {
  let n = H(e);
  return n === null
    ? null
    : n <= t
      ? `resets now`
      : n - t < s
        ? `Resets momentarily`
        : `resets in ${q(n - t)}`;
}
var X = { name: `usage-limits`, description: `Show this provider's usage limits` };
function Z(e) {
  return e.trim().toLowerCase() === `/usage-limits`;
}
function Q(e, t, n) {
  return (
    b(t).some((t) => t.driver === e) ||
    n.some(
      (t) =>
        t.accounts.some((t) => t.driver === e) || (t.error !== void 0 && t.accounts.length === 0),
    )
  );
}
function $(e, t, n, a) {
  let o = t.find((t) => t.instanceId === e);
  if (!o || !Q(o.driver, t, n)) return null;
  let s = w([...t.filter((e) => e.enabled).map(C), ...n.flatMap((e) => e.accounts)]),
    c = new Map();
  for (let e of b(t)) {
    if (e.driver !== o.driver || !e.usageLimits) continue;
    let t = { provider: e, limits: e.usageLimits },
      n = s(C(e)) ?? `instance:${e.instanceId}`,
      r = c.get(n),
      i = r ? B(r.usage.limits) === null : !1,
      a = B(t.limits) === null,
      l =
        !r ||
        (a && !i) ||
        (a === i && Date.parse(t.limits.checkedAt) > Date.parse(r.usage.limits.checkedAt)),
      u = r?.credits,
      d =
        t.limits.resetCredits &&
        (!u || Date.parse(t.limits.checkedAt) > Date.parse(u.limits.checkedAt))
          ? t
          : (u ?? null);
    c.set(n, { usage: l ? t : r.usage, credits: d });
  }
  let l = [...c.values()],
    u = new Set(
      l.flatMap(({ usage: { provider: e, limits: t } }) => {
        let n = s(C(e));
        return n && t.windows.length && !t.unavailable ? [n] : [];
      }),
    ),
    d = [],
    f = [];
  for (let {
    usage: { provider: e, limits: t },
    credits: r,
  } of l) {
    let i = s(C(e)),
      a = n
        .flatMap((e) => e.accounts.map((t) => ({ source: e, account: t })))
        .filter(
          ({ account: e }) =>
            i !== null && s(e) === i && e.usageLimits.resetCredits && !B(e.usageLimits),
        )
        .sort(
          (e, t) =>
            Date.parse(t.account.usageLimits.checkedAt) -
            Date.parse(e.account.usageLimits.checkedAt),
        )[0],
      o = a?.account.usageLimits.resetCredits?.nextCreditId,
      c =
        a && (!r || Date.parse(a.account.usageLimits.checkedAt) > Date.parse(r.limits.checkedAt))
          ? a.account.usageLimits.resetCredits
          : r?.limits.resetCredits;
    d.push({
      id: e.instanceId,
      driver: e.driver,
      label: `${e.displayName?.trim() || String(e.driver)} [${e.instanceId}]`,
      ...(e.auth.label ? { plan: e.auth.label } : {}),
      instanceId: e.instanceId,
      resetCreditInput:
        o && a
          ? { sourceId: a.source.id, accountId: a.account.id, creditId: o }
          : { instanceId: r?.provider.instanceId ?? e.instanceId },
      ...(e.displayName ? { displayName: e.displayName } : {}),
      ...(e.accentColor ? { accentColor: e.accentColor } : {}),
      ...(e.auth.email ? { email: e.auth.email } : {}),
      limits: c ? { ...t, resetCredits: c } : t,
    });
  }
  for (let e of n) {
    let t = e.accounts.filter((e) => e.driver === o.driver);
    for (let n of t) {
      let t = s(n);
      (t && u.has(t)) ||
        d.push({
          id: `${e.id}:${n.id}`,
          driver: n.driver,
          label: `${e.label} · ${T(n)}`,
          sourceLabel: `CLI Proxy`,
          ...(n.usageLimits.resetCredits?.nextCreditId
            ? {
                resetCreditInput: {
                  sourceId: e.id,
                  accountId: n.id,
                  creditId: n.usageLimits.resetCredits.nextCreditId,
                },
              }
            : {}),
          ...(n.plan ? { plan: n.plan } : {}),
          ...(n.email ? { email: n.email } : {}),
          limits: n.usageLimits,
        });
    }
    e.error && (t.length > 0 || e.accounts.length === 0) && f.push(`${e.label}: ${e.error}`);
  }
  return { createdAt: r(i(a)), accounts: d, notices: f };
}
export {
  g as C,
  d as S,
  B as _,
  X as a,
  V as b,
  O as c,
  v as d,
  A as f,
  Z as g,
  Q as h,
  m as i,
  M as l,
  Y as m,
  f as n,
  x as o,
  q as p,
  h as r,
  D as s,
  p as t,
  $ as u,
  G as v,
  J as x,
  W as y,
};
