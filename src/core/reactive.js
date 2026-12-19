/**
 * Bind a DOM-producing render function to a store.
 *
 * render(value, lifecycle) receives the selected state and an onCleanup(fn)
 * registration function. Cleanup callbacks run before the next render and when
 * the returned node is removed through Dom.swapPage or dispose().
 */
export function reactive(path, render, source) {
  if (typeof path === "function") {
    source = render;
    render = path;
    path = null;
  }
  if (!source || typeof source.get !== "function" || typeof source.subscribe !== "function") {
    throw new TypeError("reactive(path, render, store) requires a store; use reactive(render, store) for whole-store rendering.");
  }
  if (typeof render !== "function") throw new TypeError("reactive requires a render function");
  if (typeof document === "undefined") throw new Error("reactive() requires a browser DOM");

  let disposed = false;
  let node;
  let stop = () => {};
  let cleanups = [];

  const runCleanups = () => {
    const callbacks = cleanups;
    cleanups = [];
    for (const callback of callbacks.reverse()) {
      try { callback(); } catch (error) { console.warn("Marsdove: reactive cleanup failed", error); }
    }
  };

  const disposeChildren = parent => {
    for (const child of [...(parent?.childNodes || [])]) {
      child.__mdDispose?.();
      disposeChildren(child);
    }
  };

  const renderNode = () => {
    const value = path ? source.get(path) : source.state;
    const nextCleanups = [];
    const lifecycle = {
      onCleanup(callback) {
        if (typeof callback !== "function") throw new TypeError("onCleanup requires a function");
        nextCleanups.push(callback);
      }
    };
    const next = normalize(render(value, lifecycle));
    cleanups = nextCleanups;
    return next;
  };

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    stop();
    runCleanups();
    disposeChildren(node);
    if (node?.__mdDispose === dispose) delete node.__mdDispose;
  };

  node = renderNode();
  const update = () => {
    if (disposed) return;
    runCleanups();
    disposeChildren(node);
    const previous = node;
    const next = renderNode();
    if (previous?.parentNode) previous.replaceWith(next);
    node = next;
    node.__mdDispose = dispose;
  };

  stop = source.subscribe(path, update);
  node.__mdDispose = dispose;
  return node;
}

function normalize(value) {
  if (value == null || value === false) return document.createComment("empty");
  if (typeof Node !== "undefined" && value instanceof Node) return value;
  return document.createTextNode(String(value));
}
