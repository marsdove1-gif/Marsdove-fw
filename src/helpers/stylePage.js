let currentPageStyle = null;

export function stylePage(href) {
  if (currentPageStyle) {
    currentPageStyle.remove();
  }

  const link =
    document.createElement("link");

  link.rel = "stylesheet";
  link.href = href;

  document.head.appendChild(link);

  currentPageStyle = link;
}