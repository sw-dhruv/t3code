import { createMemoryHistory } from "@tanstack/react-router";
import React from "react";
import ReactDOM from "react-dom/client";

import "@fontsource-variable/inter";
import "../index.css";

import { AppRoot } from "../AppRoot";
import { startAppServices } from "../appInit";
import { setAppearanceMode } from "../hooks/useTheme";
import { whenLocaleReady } from "../i18n/runtime";
import type { AppRouter } from "../router";

let router: AppRouter | null = null;
let ready: Promise<void> | null = null;

export interface WorkbenchSession {
  readonly setTheme: (theme: "light" | "dark") => void;
  readonly navigate: (path: string) => void;
  readonly currentPath: () => string;
  readonly unmount: () => void;
}

export async function renderWorkbench(
  element: HTMLElement,
  options: { readonly theme: "light" | "dark"; readonly initialPath: string },
): Promise<WorkbenchSession> {
  setAppearanceMode(options.theme);
  if (router === null) {
    router = startAppServices(createMemoryHistory({ initialEntries: [options.initialPath] }));
    ready = router.load().then(whenLocaleReady);
  } else {
    router.history.replace(options.initialPath);
  }
  const activeRouter = router;
  await ready;
  const root = ReactDOM.createRoot(element);
  root.render(
    <React.StrictMode>
      <AppRoot router={activeRouter} />
    </React.StrictMode>,
  );
  return {
    setTheme: (theme) => {
      setAppearanceMode(theme);
    },
    navigate: (path) => {
      activeRouter.history.push(path);
    },
    currentPath: () => activeRouter.state.location.href,
    unmount: () => {
      root.unmount();
    },
  };
}
