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
  if (typeof render !== "function") throw new TypeError("reactive requires a render function");
  if (typeof document === "undefined") throw new Error("reactive() requires a browser DOM");

  let disposed = false;
  let node = normalize(render(path ? source.get(path) : source.state));
  let stop = () => {};

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    stop();
    if (node?.__mdDispose === dispose) delete node.__mdDispose;
  };

  const update = () => {
    if (disposed) return;
    const next = normalize(render(path ? source.get(path) : source.state));
    if (node?.parentNode) node.replaceWith(next);
    node = next;
    node.__mdDispose = dispose;
  };

  stop = source.subscribe(path, update);
  node.__mdDispose = dispose;
  return node;
}

function normalize(value) {
  if (value == null || value === false) return document.createComment("empty");
  return typeof Node !== "undefined" && value instanceof Node
    ? value
    : document.createTextNode(String(value));
}
