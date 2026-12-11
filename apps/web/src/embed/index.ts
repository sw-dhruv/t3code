import { configureEmbedConnection, readEmbedConnection } from "./connection";
import { attachEmbedRoots } from "./documentRoot";

export type WorkbenchTheme = "light" | "dark";

export interface WorkbenchOptions {
  readonly serverUrl: string;
  readonly credential: string;
  readonly theme?: WorkbenchTheme;
  readonly initialPath?: string;
}

export interface WorkbenchHandle {
  readonly setTheme: (theme: WorkbenchTheme) => void;
  readonly setCredential: (credential: string) => void;
  readonly navigate: (path: string) => void;
  readonly currentPath: () => string;
  readonly unmount: () => void;
}

export const WORKBENCH_ROOT_CLASS = "t3wb";

type Workbench = typeof import("./workbench");

interface Roots {
  readonly root: HTMLElement;
  readonly app: HTMLElement;
  readonly overlay: HTMLElement;
}

let workbench: Promise<Workbench> | null = null;
let roots: Roots | null = null;
let mounted: HTMLElement | null = null;

const OVERLAY_OWN_CLASSES = [WORKBENCH_ROOT_CLASS, "t3wb-overlay"];

function mirrorRootOntoOverlay(root: HTMLElement, overlay: HTMLElement): void {
  const sync = () => {
    overlay.className = root.className.replace(/(^|\s)t3wb-main(?=\s|$)/g, " ").trim();
    overlay.classList.add(...OVERLAY_OWN_CLASSES);
    for (const attribute of [...overlay.attributes]) {
      if (attribute.name !== "class" && !root.hasAttribute(attribute.name)) {
        overlay.removeAttribute(attribute.name);
      }
    }
    for (const attribute of [...root.attributes]) {
      if (attribute.name !== "class") overlay.setAttribute(attribute.name, attribute.value);
    }
  };
  new MutationObserver(sync).observe(root, { attributes: true });
  sync();
}

function createRoots(): Roots {
  const root = document.createElement("div");
  root.className = `${WORKBENCH_ROOT_CLASS} t3wb-main`;
  const app = document.createElement("div");
  app.className = "t3wb-app";
  root.append(app);
  const overlay = document.createElement("div");
  mirrorRootOntoOverlay(root, overlay);
  new ResizeObserver(() => {
    app.style.setProperty("--t3wb-vh", `${root.clientHeight / 100}px`);
    app.style.setProperty("--t3wb-vw", `${root.clientWidth / 100}px`);
  }).observe(root);
  attachEmbedRoots(root, overlay);
  return { root, app, overlay };
}

// One T3 runtime per page: app services and the primary environment live for the page's life.
export async function mountWorkbench(
  element: HTMLElement,
  options: WorkbenchOptions,
): Promise<WorkbenchHandle> {
  if (mounted !== null) {
    throw new Error("The T3 workbench is already mounted on this page.");
  }
  const existing = readEmbedConnection();
  if (existing === null) {
    configureEmbedConnection(options.serverUrl, options.credential);
  } else if (new URL(options.serverUrl).origin !== new URL(existing.httpBaseUrl).origin) {
    throw new Error("The T3 workbench cannot switch servers within one page.");
  } else {
    existing.credential = options.credential;
  }
  mounted = element;
  roots ??= createRoots();
  const { root, app, overlay } = roots;
  element.append(root);
  document.body.append(overlay);
  workbench ??= import("./workbench");
  const module = await workbench;
  const session = await module.renderWorkbench(app, {
    theme: options.theme ?? "dark",
    initialPath: options.initialPath ?? "/",
  });
  return {
    setTheme: session.setTheme,
    setCredential: (credential) => {
      const connection = readEmbedConnection();
      if (connection) connection.credential = credential;
    },
    navigate: session.navigate,
    currentPath: session.currentPath,
    unmount: () => {
      session.unmount();
      root.remove();
      overlay.remove();
      mounted = null;
    },
  };
}
