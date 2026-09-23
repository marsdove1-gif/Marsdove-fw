export function reactive(path, render, source) {
  if (typeof path === "function") {
    source = render;
    render = path;
    path = null;
  }
  source ||= globalThis.__MD_ACTIVE_STORE__;
  if (!source || typeof source.get !== "function" || typeof source.subscribe !== "function") {
    throw new TypeError("reactive(path, render, store) requires a store; use reactive(render, store) for whole-store rendering.");
  }
  let node = normalize(render(path ? source.get(path) : source.state));
  const update = () => {
    const next = normalize(render(path ? source.get(path) : source.state));
    if (node?.parentNode) node.replaceWith(next);
    node = next;
  };
  const stop = source.subscribe(path, update);
  node.__mdDispose = stop;
  return node;
}
function normalize(value) {
  if (value == null || value === false) return document.createComment("empty");
  return value instanceof Node ? value : document.createTextNode(String(value));
}
