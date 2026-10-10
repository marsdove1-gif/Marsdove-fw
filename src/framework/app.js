import { createStore } from "./store.js";
import { createEvents } from "./events.js";
import { PluginManager } from "./plugin.js";
import { loadStyles } from "./styles.js";
import { Dom } from "../components/helpers/dom.js";
import { createRouter } from "../router/md-router.js";

const DEFAULTS = {
  name: "App",
  root: "#root",
  styles: true,
  router: true,
  coreStyles: ["../../styles/core.css"]
};

export function createApp(options = {}) {
  const config = { ...DEFAULTS, ...options };
  const appStore = options.store || createStore(config.initialState || {}, config.store || {});
  const appEvents = createEvents();
  const appRouter = config.router === false ? null : (config.router && typeof config.router.register === "function" ? config.router : createRouter());
  const app = {
    config,
    events: appEvents,
    store: appStore,
    router: appRouter,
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

    loadStyles(hrefs, base) { return loadStyles(hrefs, base); },

    mount(root = config.root) {
      app.root = typeof root === "string" ? document.querySelector(root) : root;
      if (!app.root) throw new Error(`Marsdove: mount target not found: ${root}`);
      Dom.root = app.root;
      globalThis.__MD_ACTIVE_STORE__ = app.store;
      if (app.router) app.router.setConfig({ appName: config.name, basePath: config.basePath });
      if (config.styles !== false) loadStyles(config.coreStyles, import.meta.url);
      app.events.emit("app:mounted", { app, root: app.root });
      return app;
    },

    start(root = config.root) {
      app.mount(root);
      if (app.router && config.autoStartRouter) app.router.start();
      return app;
    },

    provide(key, value) { app[key] = value; return app; },
    get(key) { return app[key]; }
  };

  app.plugins = new PluginManager(app);
  return app;
}
