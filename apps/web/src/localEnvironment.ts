import { readEmbedConnection } from "./embed/connection";

export function isLocalEnvironmentDisabled(): boolean {
  if (readEmbedConnection() !== null) {
    return true;
  }
  return (
    typeof window !== "undefined" && window.desktopBridge?.getLocalEnvironmentEnabled() === false
  );
}
