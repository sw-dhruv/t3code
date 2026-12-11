export interface EmbedConnection {
  readonly httpBaseUrl: string;
  readonly origin: string;
  token: string | null;
  pairingCode: string | null;
  readonly sessionRead: Promise<void>;
  markSessionRead: () => void;
}

let embedConnection: EmbedConnection | null = null;

export function configureEmbedConnection(serverUrl: string): EmbedConnection {
  const http = new URL(serverUrl);
  if (http.protocol !== "http:" && http.protocol !== "https:") {
    throw new Error(`Workbench serverUrl must be http(s), got ${http.protocol}`);
  }
  http.pathname = "/";
  http.search = "";
  http.hash = "";
  let markSessionRead = () => {};
  const sessionRead = new Promise<void>((resolve) => {
    markSessionRead = resolve;
  });
  embedConnection = {
    httpBaseUrl: http.toString(),
    origin: http.origin,
    token: null,
    pairingCode: null,
    sessionRead,
    markSessionRead,
  };
  return embedConnection;
}

export function readEmbedConnection(): EmbedConnection | null {
  return embedConnection;
}

function requestUrl(input: RequestInfo | URL): URL | null {
  try {
    if (input instanceof URL) return input;
    if (typeof input === "string") return new URL(input, window.location.href);
    return new URL(input.url);
  } catch {
    return null;
  }
}

let installed = false;

/** The machine's access broker admits only requests that carry a credential. */
export function installEmbedFetchAuthorization(): void {
  if (installed) return;
  installed = true;
  const original = globalThis.fetch.bind(globalThis);
  globalThis.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const connection = embedConnection;
    const url = requestUrl(input);
    if (
      connection === null ||
      url === null ||
      url.origin !== connection.origin ||
      url.pathname === "/oauth/token"
    ) {
      return original(input, init);
    }
    const headers = new Headers(
      init?.headers ?? (input instanceof Request ? input.headers : undefined),
    );
    if (headers.has("authorization")) return original(input, init);
    if (connection.token === null && connection.pairingCode === null) {
      await connection.sessionRead;
    }
    const bearer = connection.token ?? connection.pairingCode;
    if (bearer === null) return original(input, init);
    headers.set("authorization", `Bearer ${bearer}`);
    return original(input, { ...init, headers, credentials: "omit" });
  };
}
