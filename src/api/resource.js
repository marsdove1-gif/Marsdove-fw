/**
 * Create a small CRUD service around an API client.
 * Resource names and identifiers are always supplied by the application.
 */
export function createResource(api, path) {
  if (!api || typeof api.get !== "function") throw new TypeError("createResource requires an API client.");
  const base = String(path || "").replace(/^\/+|\/+$/g, "");
  if (!base) throw new TypeError("createResource requires a resource path.");
  const itemPath = id => `${base}/${encodeURIComponent(String(id))}`;

  return Object.freeze({
    list(options) { return api.get(base, options); },
    get(id, options) { return api.get(itemPath(id), options); },
    create(data, options) { return api.post(base, data, options); },
    update(id, data, options) { return api.put(itemPath(id), data, options); },
    patch(id, data, options) { return api.patch(itemPath(id), data, options); },
    remove(id, options) { return api.delete(itemPath(id), options); }
  });
}
