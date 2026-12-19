const _DOM = { root: null, app: null };

export const $ = selector => typeof selector === "string" ? document.querySelector(selector) : null;
export const $$ = selector => typeof selector === "string" ? document.querySelectorAll(selector) : [];

export const _$ = (tag, props = {}, ...children) => {
  if (typeof tag !== "string") throw new TypeError("DOM._$: tag must be a string");
  const el = document.createElement(tag);

  for (const [key, value] of Object.entries(props || {})) {
    if (value == null) continue;

    if (key === "class" || key === "className") el.className = value;
    else if (key === "text") el.textContent = value;
    else if (key === "html") el.innerHTML = value;
    else if (key === "style" && typeof value === "object") Object.assign(el.style, value);
    else if (key === "dataset" && typeof value === "object") Object.assign(el.dataset, value);
    else if (key === "attr" && typeof value === "object") Object.entries(value).forEach(([name, attr]) => el.setAttribute(name, attr));
    else if (key === "key") el.dataset.key = value;
    else if (key === "ariaLabel") el.setAttribute("aria-label", value);
    else if (key.startsWith("on") && typeof value === "function") el.addEventListener(key.slice(2).toLowerCase(), value);
    else if (key === "children") appendChildren(el, value);
    else if (key in el) el[key] = value;
    else el.setAttribute(key, value);
  }

  children.forEach(child => appendChildren(el, child));
  return el;
};

function appendChildren(parent, child) {
  if (child == null || child === false) return;
  if (Array.isArray(child)) return child.forEach(item => appendChildren(parent, item));
  if (typeof child === "string" || typeof child === "number") return parent.appendChild(document.createTextNode(String(child)));
  if (child instanceof Node) return parent.appendChild(child);
  console.warn("DOM._$: invalid child", child);
}

export const on = (el, event, callback) => {
  if (el?.addEventListener && typeof callback === "function") el.addEventListener(event, callback);
  return () => el?.removeEventListener?.(event, callback);
};

function resolveRoot(scope) {
  if (scope instanceof HTMLElement) return scope;
  if (typeof scope === "string") return document.querySelector(scope);
  return null;
}

function disposeTree(node) {
  if (!node) return;
  try { node.__mdDispose?.(); } catch (error) { console.warn("Marsdove: component cleanup failed", error); }
  if (node.childNodes) [...node.childNodes].forEach(disposeTree);
}

export const swapPage = (page, scope = "#root") => {
  if (!(page instanceof Node)) throw new TypeError("DOM.swapPage: page must be a DOM Node");
  const target = resolveRoot(scope);
  if (!target) throw new Error(`DOM.swapPage: target not found: ${scope}`);
  [...target.childNodes].forEach(disposeTree);
  target.replaceChildren(page);
  _DOM.root = target;
  _DOM.app = page;
};

export const addPage = (page, scope = "#root") => {
  if (!(page instanceof Node)) throw new TypeError("DOM.addPage: page must be a DOM Node");
  const target = resolveRoot(scope);
  if (!target) throw new Error(`DOM.addPage: target not found: ${scope}`);
  target.appendChild(page);
};

export const Dom = {
  $, $$, _$, on, swapPage, addPage,
  get root() { return _DOM.root; },
  set root(el) { _DOM.root = el; },
  get app() { return _DOM.app; }
};
