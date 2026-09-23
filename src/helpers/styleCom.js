import { loadStyle } from "../framework/styles.js";

export function styleCom(href) {
  const base = typeof document !== "undefined" ? document.baseURI : import.meta.url;
  return loadStyle(href, base);
}
