export function definePlugin(plugin) {
  if (typeof plugin === "function") return { name: plugin.name || "anonymous", install: plugin };
  if (!plugin || typeof plugin.install !== "function") throw new TypeError("A plugin must expose install(app, options).");
  return plugin;
}

export class PluginManager {
  constructor(app) {
    this.app = app;
    this.installed = new Map();
  }

  async use(plugin, options = {}) {
    const definition = definePlugin(plugin);
    const name = definition.name || definition.id || `plugin:${this.installed.size + 1}`;
    if (this.installed.has(name)) return this.app;

    this.installed.set(name, { plugin: definition, options });
    await definition.install(this.app, options);
    this.app.events.emit("plugin:installed", { name, plugin: definition });
    return this.app;
  }

  has(name) { return this.installed.has(name); }
  get(name) { return this.installed.get(name)?.plugin || null; }
  all() { return [...this.installed.values()].map(item => item.plugin); }
}
