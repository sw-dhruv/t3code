import type { Plugin } from "vite-plus";

export const EMBED_ROOT_CLASS = "t3wb";
const LAYER = "t3wb";
const KEYFRAME_PREFIX = "t3wb-";
const ROOT_SCOPE = `:where(.${EMBED_ROOT_CLASS},.${EMBED_ROOT_CLASS} *)`;
const ROOT_ONLY = `:where(.${EMBED_ROOT_CLASS})`;

const ROOT_CSS = `@property --t3wb-rem{syntax:"<length>";inherits:true;initial-value:16px}
@layer ${LAYER}{.${EMBED_ROOT_CLASS}{--t3wb-rem:1em;box-sizing:border-box;isolation:isolate;font-size:16px;line-height:1.5;-webkit-text-size-adjust:100%;text-size-adjust:100%;text-rendering:optimizeLegibility;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;color-scheme:light;text-align:start;letter-spacing:normal;word-spacing:normal;text-transform:none;font-style:normal;font-weight:400}.${EMBED_ROOT_CLASS}.t3wb-dark{color-scheme:dark}.${EMBED_ROOT_CLASS}.t3wb-main{position:relative;contain:layout;width:100%;height:100%;min-width:0;min-height:0;max-width:none;max-height:none;margin:0;padding:0;overflow:hidden}.${EMBED_ROOT_CLASS}.t3wb-main>.t3wb-app{position:relative;width:100%;height:100%}.${EMBED_ROOT_CLASS}.t3wb-overlay{position:fixed!important;inset:0!important;width:auto!important;height:auto!important;min-width:0!important;min-height:0!important;max-width:none!important;max-height:none!important;margin:0!important;padding:0!important;border:0!important;overflow:visible!important;background:transparent!important;box-shadow:none!important;pointer-events:none!important;z-index:2147483000}.${EMBED_ROOT_CLASS}.t3wb-overlay>*{pointer-events:auto}}
`;

interface Scope {
  readonly keyframes: ReadonlySet<string>;
}

const PSEUDO_ELEMENT = /^(?:::|:(?:before|after|first-line|first-letter)(?![\w-]))/;
const ROOT_HEAD = /^(?:html|body|:root|:host)(?![\w-])/;
const ROOT_CLASS_TOKEN = /(?<!\\)\.(dark|no-transitions)(?![\w\\-])/g;
const VIEWPORT_OR_REM =
  /(?<![\w.#\\-])(-?(?:\d+\.?\d*|\.\d+))(rem|dvh|svh|lvh|vh|dvw|svw|lvw|vw)(?![\w-])/g;
const NON_SCOPED_AT_RULES = new Set([
  "font-face",
  "property",
  "counter-style",
  "page",
  "font-feature-values",
]);

function findTopLevel(css: string, start: number, stops: string): number {
  let depthParen = 0;
  let depthBracket = 0;
  let quote: string | null = null;
  for (let i = start; i < css.length; i++) {
    const c = css[i]!;
    if (c === "\\") {
      i++;
      continue;
    }
    if (quote) {
      if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'") quote = c;
    else if (c === "(") depthParen++;
    else if (c === ")") depthParen--;
    else if (c === "[") depthBracket++;
    else if (c === "]") depthBracket--;
    else if (depthParen === 0 && depthBracket === 0 && stops.includes(c)) return i;
  }
  return css.length;
}

function matchingBrace(css: string, open: number): number {
  let depth = 0;
  let quote: string | null = null;
  for (let i = open; i < css.length; i++) {
    const c = css[i]!;
    if (c === "\\") {
      i++;
      continue;
    }
    if (quote) {
      if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'") quote = c;
    else if (c === "{") depth++;
    else if (c === "}" && --depth === 0) return i;
  }
  throw new Error("embedCssScope: unbalanced braces");
}

function splitTopLevel(list: string): string[] {
  const parts: string[] = [];
  let start = 0;
  while (start <= list.length) {
    const end = findTopLevel(list, start, ",");
    parts.push(list.slice(start, end));
    start = end + 1;
  }
  return parts;
}

function firstCompoundEnd(selector: string): number {
  return findTopLevel(selector, 0, " >+~");
}

function insertBeforePseudoElement(compound: string, insertion: string): string {
  let depthParen = 0;
  let depthBracket = 0;
  for (let i = 0; i < compound.length; i++) {
    const c = compound[i]!;
    if (c === "\\") {
      i++;
      continue;
    }
    if (c === "(") depthParen++;
    else if (c === ")") depthParen--;
    else if (c === "[") depthBracket++;
    else if (c === "]") depthBracket--;
    else if (c === ":" && depthParen === 0 && depthBracket === 0) {
      if (PSEUDO_ELEMENT.test(compound.slice(i))) {
        return compound.slice(0, i) + insertion + compound.slice(i);
      }
    }
  }
  return compound + insertion;
}

export function scopeSelector(raw: string): string {
  const selector = raw.trim().replace(ROOT_CLASS_TOKEN, ".t3wb-$1");
  if (selector === "" || selector.startsWith("&")) return selector;
  const head = ROOT_HEAD.exec(selector);
  if (head) return ROOT_ONLY + selector.slice(head[0].length);
  const end = firstCompoundEnd(selector);
  return insertBeforePseudoElement(selector.slice(0, end), ROOT_SCOPE) + selector.slice(end);
}

function scaleUnits(value: string): string {
  if (value.includes("url(")) {
    return value.replace(/(url\([^)]*\))|([^u]+|u)/g, (part, url: string | undefined) =>
      url ? part : scaleUnits(part),
    );
  }
  return value.replace(VIEWPORT_OR_REM, (_match, amount: string, unit: string) => {
    if (unit === "rem") return `calc(${amount}*var(--t3wb-rem,1rem))`;
    const axis = unit.endsWith("w") ? "vw" : "vh";
    return `calc(${amount}*var(--t3wb-${axis},1${axis}))`;
  });
}

function renameKeyframes(value: string, scope: Scope): string {
  return value.replace(/(?<![\w-])([a-zA-Z_][\w-]*)(?![\w-])/g, (name) =>
    scope.keyframes.has(name) ? KEYFRAME_PREFIX + name : name,
  );
}

function transformDeclaration(decl: string, scope: Scope): string {
  const colon = decl.indexOf(":");
  if (colon === -1) return decl;
  const property = decl.slice(0, colon).trim();
  let value = decl.slice(colon + 1);
  if (
    property === "animation" ||
    property === "animation-name" ||
    (property.startsWith("--") && /anim/.test(property))
  ) {
    value = renameKeyframes(value, scope);
  }
  return `${property}:${scaleUnits(value)}`;
}

type Context = "sheet" | "declarations" | "keyframes";

function transformBlock(css: string, context: Context, scope: Scope): string {
  let out = "";
  let i = 0;
  while (i < css.length) {
    const stop = findTopLevel(css, i, ";{}");
    if (stop >= css.length || css[stop] === ";" || css[stop] === "}") {
      const item = css.slice(i, stop);
      if (item.trim() !== "") {
        out += context === "declarations" ? transformDeclaration(item, scope) : item;
      }
      if (stop < css.length && css[stop] === ";") out += ";";
      i = stop + 1;
      continue;
    }
    const prelude = css.slice(i, stop).trim();
    const close = matchingBrace(css, stop);
    const body = css.slice(stop + 1, close);
    out += transformItem(prelude, body, context, scope);
    i = close + 1;
  }
  return out;
}

function transformItem(prelude: string, body: string, context: Context, scope: Scope): string {
  if (prelude.startsWith("@")) {
    const name = /^@([\w-]+)/.exec(prelude)![1]!;
    if (NON_SCOPED_AT_RULES.has(name)) return `${prelude}{${body}}`;
    if (name === "keyframes" || name.endsWith("-keyframes")) {
      const keyframeName = prelude.slice(name.length + 1).trim();
      return `@${name} ${KEYFRAME_PREFIX}${keyframeName}{${transformBlock(body, "keyframes", scope)}}`;
    }
    return `${prelude}{${transformBlock(body, context, scope)}}`;
  }
  if (context === "keyframes") {
    return `${prelude}{${transformBlock(body, "declarations", scope)}}`;
  }
  if (context === "declarations") {
    return `${prelude.replace(ROOT_CLASS_TOKEN, ".t3wb-$1")}{${transformBlock(body, "declarations", scope)}}`;
  }
  const selectors = [...new Set(splitTopLevel(prelude).map(scopeSelector))].join(",");
  return `${selectors}{${transformBlock(body, "declarations", scope)}}`;
}

function collectKeyframes(css: string, into: Set<string>): void {
  for (const match of css.matchAll(/@(?:-[\w]+-)?keyframes\s+([\w-]+)/g)) into.add(match[1]!);
}

function hoistGlobalAtRules(css: string): { readonly hoisted: string; readonly rest: string } {
  let hoisted = "";
  let rest = "";
  let i = 0;
  while (i < css.length) {
    const stop = findTopLevel(css, i, ";{");
    const prelude = css.slice(i, stop).trim();
    if (stop >= css.length) {
      rest += css.slice(i);
      break;
    }
    if (css[stop] === ";") {
      if (/^@(charset|import)\b/.test(prelude)) hoisted += `${prelude};`;
      else rest += `${prelude};`;
      i = stop + 1;
      continue;
    }
    const close = matchingBrace(css, stop);
    const item = `${prelude}{${css.slice(stop + 1, close)}}`;
    if (/^@(font-face|property)\b/.test(prelude)) hoisted += item;
    else rest += item;
    i = close + 1;
  }
  return { hoisted, rest };
}

export function scopeEmbedCss(css: string, keyframes: ReadonlySet<string>): string {
  const { hoisted, rest } = hoistGlobalAtRules(css);
  return `${hoisted}@layer ${LAYER}{${transformBlock(rest, "sheet", { keyframes })}}`;
}

/** Confines the app's emitted CSS to the workbench mount roots. */
export function embedCssScopePlugin(): Plugin {
  return {
    name: "t3code:embed-css-scope",
    apply: "build",
    enforce: "post",
    generateBundle(_options, bundle) {
      const assets = Object.values(bundle).filter(
        (output) => output.type === "asset" && output.fileName.endsWith(".css"),
      );
      const keyframes = new Set<string>();
      for (const asset of assets) {
        if (asset.type === "asset") collectKeyframes(String(asset.source), keyframes);
      }
      for (const asset of assets) {
        if (asset.type !== "asset") continue;
        const scoped = scopeEmbedCss(String(asset.source), keyframes);
        asset.source = /(^|\/)workbench-[^/]*\.css$/.test(asset.fileName)
          ? ROOT_CSS + scoped
          : scoped;
      }
    },
  };
}
