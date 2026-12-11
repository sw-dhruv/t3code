import { configureEmbedConnection, readEmbedConnection } from "./connection";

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

type Workbench = typeof import("./workbench");

let workbench: Promise<Workbench> | null = null;
let mounted: HTMLElement | null = null;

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
  workbench ??= import("./workbench");
  const module = await workbench;
  const session = await module.renderWorkbench(element, {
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
      mounted = null;
    },
  };
}
