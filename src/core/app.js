import { createStore } from "./store.js";
import { createEvents } from "./events.js";
import { PluginManager } from "./plugin.js";
import { Dom } from "../utils/dom.js";
import { reactive } from "./reactive.js";

/** Create an application instance without imposing routes, styles, data, or a theme. */
export function createApp(options = {}) {
  const config = { name: "App", root: "#root", ...options };
  const app = {
    config,
    events: createEvents(),
    store: options.store || createStore(config.initialState || {}, config.store || {}),
    plugins: null,
    root: null,

    use(plugin, pluginOptions = {}) {
      app.plugins.use(plugin, pluginOptions);
      return app;
    },

    async install(plugin, pluginOptions = {}) {
      await app.plugins.use(plugin, pluginOptions);
      return app;
    },

    view(render, path = null) {
      if (typeof render !== "function") throw new TypeError("app.view(render, path) requires a render function.");
      return path == null
        ? reactive(render, app.store)
        : reactive(path, render, app.store);
    },

    render(view, target = app.root) {
      const root = typeof target === "string" ? document.querySelector(target) : target;
      if (!root) throw new Error("Marsdove: render target not found.");
      if (!(view instanceof Node)) throw new TypeError("app.render(view) requires a DOM Node.");
      root.appendChild(view);
      return view;
    },

    mount(target = config.root) {
      if (typeof document === "undefined") throw new Error("createApp().mount() requires a browser DOM.");
      app.root = typeof target === "string" ? document.querySelector(target) : target;
      if (!app.root) throw new Error(`Marsdove: mount target not found: ${target}`);
      Dom.root = app.root;
      app.events.emit("app:mounted", { app, root: app.root });
      return app;
    },

    unmount() {
      if (app.root) {
        [...app.root.childNodes].forEach(node => {
          const disposeTree = current => {
            current?.__mdDispose?.();
            [...(current?.childNodes || [])].forEach(disposeTree);
          };
          disposeTree(node);
        });
        app.root.replaceChildren();
      }
      app.events.emit("app:unmounted", { app, root: app.root });
      app.root = null;
      return app;
    },

    provide(key, value) { app[key] = value; return app; },
    get(key) { return app[key]; }
  };

  app.plugins = new PluginManager(app);
  return app;
}
