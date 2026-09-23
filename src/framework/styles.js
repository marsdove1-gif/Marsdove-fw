const loaded = new Set();

export function loadStyle(href, base = import.meta.url) {
  if (typeof document === "undefined") return null;
  const url = new URL(href, base).href;
  const existing = [...document.querySelectorAll("link[data-md-style]")].some(link => link.dataset.mdStyle === url);
  if (loaded.has(url) || existing) return url;

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = url;
  link.dataset.mdStyle = url;
  document.head.appendChild(link);
  loaded.add(url);
  return url;
}

export function loadStyles(hrefs = [], base = import.meta.url) {
  return hrefs.map(href => loadStyle(href, base));
}

export function clearLoadedStyles() {
  loaded.clear();
}
