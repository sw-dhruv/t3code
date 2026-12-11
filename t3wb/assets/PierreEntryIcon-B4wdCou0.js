import { i as e } from "./rolldown-runtime-COiEfhsA.js";
import { t } from "./react-BP46yLMB.js";
import { n, t as r } from "./jsx-runtime-BQExFN_X.js";
import { t as i } from "./file-D1-n-IMk.js";
import { t as a } from "./folder-QVjkgyZD.js";
import { t as o } from "./utils-1Y4QGQo8.js";
import { i as s, o as c } from "./pierre-icons-CTNWq_c4.js";
var l = n(),
  u = e(t(), 1),
  d = e(r(), 1),
  f = {
    astro: [`#a631be`, `#d568ea`],
    babel: [`#d5a910`, `#ffd452`],
    bash: [`#199f43`, `#5ecc71`],
    biome: [`#1a85d4`, `#69b1ff`],
    bootstrap: [`#693acf`, `#9d6afb`],
    browserslist: [`#d5a910`, `#ffd452`],
    bun: [`#594c5b`, `#79697b`],
    c: [`#1a85d4`, `#69b1ff`],
    claude: [`#d47628`, `#ffa359`],
    cpp: [`#1a85d4`, `#69b1ff`],
    css: [`#693acf`, `#9d6afb`],
    database: [`#a631be`, `#d568ea`],
    default: [`#84848a`, `#adadb1`],
    docker: [`#1a85d4`, `#69b1ff`],
    eslint: [`#693acf`, `#9d6afb`],
    git: [`#ff8c5b`, `#d5512f`],
    go: [`#1ca1c7`, `#68cdf2`],
    graphql: [`#d32a61`, `#ff678d`],
    html: [`#d47628`, `#ffa359`],
    image: [`#d32a61`, `#ff678d`],
    javascript: [`#d5a910`, `#ffd452`],
    json: [`#d47628`, `#ffa359`],
    markdown: [`#199f43`, `#5ecc71`],
    mcp: [`#17a5af`, `#64d1db`],
    nextjs: [`#84848a`, `#adadb1`],
    npm: [`#d52c36`, `#ff6762`],
    oxc: [`#1ca1c7`, `#68cdf2`],
    postcss: [`#d52c36`, `#ff6762`],
    prettier: [`#17a5af`, `#64d1db`],
    python: [`#1a85d4`, `#69b1ff`],
    react: [`#1ca1c7`, `#68cdf2`],
    ruby: [`#d52c36`, `#ff6762`],
    rust: [`#d47628`, `#ffa359`],
    sass: [`#d32a61`, `#ff678d`],
    stylelint: [`#84848a`, `#adadb1`],
    svelte: [`#d52c36`, `#ff6762`],
    svg: [`#d47628`, `#ffa359`],
    svgo: [`#199f43`, `#5ecc71`],
    swift: [`#d47628`, `#ffa359`],
    table: [`#17a5af`, `#64d1db`],
    tailwind: [`#1ca1c7`, `#68cdf2`],
    terraform: [`#693acf`, `#9d6afb`],
    text: [`#84848a`, `#adadb1`],
    typescript: [`#1a85d4`, `#69b1ff`],
    vite: [`#a631be`, `#d568ea`],
    vscode: [`#1a85d4`, `#69b1ff`],
    vue: [`#199f43`, `#5ecc71`],
    wasm: [`#693acf`, `#9d6afb`],
    webpack: [`#1a85d4`, `#69b1ff`],
    yml: [`#d52c36`, `#ff6762`],
    zig: [`#d47628`, `#ffa359`],
    zip: [`#d47628`, `#ffa359`],
  };
s();
var p = (0, u.memo)(function (e) {
  let t = (0, l.c)(19),
    n;
  t[0] !== e.kind || t[1] !== e.mimeType || t[2] !== e.pathValue
    ? ((n = c(e.pathValue, e.kind, e.mimeType)),
      (t[0] = e.kind),
      (t[1] = e.mimeType),
      (t[2] = e.pathValue),
      (t[3] = n))
    : (n = t[3]);
  let r = n;
  if (!r) {
    let n;
    return (
      t[4] !== e.className || t[5] !== e.kind
        ? ((n =
            e.kind === `directory`
              ? (0, d.jsx)(a, { className: o(`size-4 text-icon-muted`, e.className) })
              : (0, d.jsx)(i, { className: o(`size-4 text-icon-muted`, e.className) })),
          (t[4] = e.className),
          (t[5] = e.kind),
          (t[6] = n))
        : (n = t[6]),
      n
    );
  }
  let s = f[r.token ?? `default`] ?? f.default,
    u = r.name,
    p = r.token,
    m;
  t[7] === e.className
    ? (m = t[8])
    : ((m = o(`size-4 shrink-0`, e.className)), (t[7] = e.className), (t[8] = m));
  let h = s?.[e.theme === `light` ? 0 : 1],
    g;
  t[9] === h ? (g = t[10]) : ((g = { color: h }), (t[9] = h), (t[10] = g));
  let _ = `#${r.name}`,
    v;
  t[11] === _ ? (v = t[12]) : ((v = (0, d.jsx)(`use`, { href: _ })), (t[11] = _), (t[12] = v));
  let y;
  return (
    t[13] !== r.name || t[14] !== r.token || t[15] !== m || t[16] !== g || t[17] !== v
      ? ((y = (0, d.jsx)(`svg`, {
          "aria-hidden": `true`,
          "data-pierre-icon": u,
          "data-icon-token": p,
          className: m,
          style: g,
          viewBox: `0 0 16 16`,
          children: v,
        })),
        (t[13] = r.name),
        (t[14] = r.token),
        (t[15] = m),
        (t[16] = g),
        (t[17] = v),
        (t[18] = y))
      : (y = t[18]),
    y
  );
});
export { p as t };
