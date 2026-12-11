export interface EmbedConnection {
  readonly httpBaseUrl: string;
  readonly wsBaseUrl: string;
  credential: string;
}

let embedConnection: EmbedConnection | null = null;

export function configureEmbedConnection(serverUrl: string, credential: string): EmbedConnection {
  const http = new URL(serverUrl);
  if (http.protocol !== "http:" && http.protocol !== "https:") {
    throw new Error(`Workbench serverUrl must be http(s), got ${http.protocol}`);
  }
  http.pathname = "/";
  http.search = "";
  http.hash = "";
  const ws = new URL(http);
  ws.protocol = http.protocol === "https:" ? "wss:" : "ws:";
  embedConnection = { httpBaseUrl: http.toString(), wsBaseUrl: ws.toString(), credential };
  return embedConnection;
}

export function readEmbedConnection(): EmbedConnection | null {
  return embedConnection;
}
