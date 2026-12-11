function e() {
  let e = document.activeElement;
  return !(e instanceof HTMLElement) || !e.isConnected
    ? !1
    : e.tagName.toLowerCase() === `webview` || e.closest(`[data-preview-panel-mode]`) !== null;
}
export { e as t };
