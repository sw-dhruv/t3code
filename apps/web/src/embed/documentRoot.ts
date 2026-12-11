let embedRoot: HTMLElement | null = null;
let embedOverlay: HTMLElement | null = null;

export function attachEmbedRoots(root: HTMLElement, overlay: HTMLElement): void {
  embedRoot = root;
  embedOverlay = overlay;
}

export function isEmbedded(): boolean {
  return embedRoot !== null;
}

/** The element that plays the document root: the workbench mount root when embedded. */
export function documentRoot(): HTMLElement {
  return embedRoot ?? document.documentElement;
}

/** The element that plays the document body for surface colors. */
export function documentSurface(): HTMLElement {
  return embedRoot ?? document.body;
}

/** Where floating layers render: the workbench overlay root when embedded. */
export function portalContainer(): HTMLElement | undefined {
  return embedOverlay ?? undefined;
}

/** Root-level state classes carry a workbench prefix when embedded, so host rules cannot match them. */
export function rootStateClass(name: "dark" | "no-transitions"): string {
  return embedRoot ? `t3wb-${name}` : name;
}
