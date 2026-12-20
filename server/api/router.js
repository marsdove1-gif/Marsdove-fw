import { readBody } from "./request.js";
import { json, text, noContent } from "./response.js";

function compilePath(pattern) {
  const keys = [];
  const source = String(pattern).split("/").map(part => {
    if (part.startsWith(":")) {
      keys.push(part.slice(1));
      return "([^/]+)";
    }
    if (part === "*") {
      keys.push("*");
      return "(.*)";
    }
    return part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }).join("/");
  return { keys, regex: new RegExp(`^${source}/?$`) };
}

function matchRoute(route, pathname) {
  const match = route.regex.exec(pathname);
  if (!match) return null;
  const params = {};
  route.keys.forEach((key, index) => {
    try { params[key] = decodeURIComponent(match[index + 1]); }
    catch { params[key] = match[index + 1]; }
  });
  return params;
}

export function createApiRouter(options = {}) {
  const routes = [];
  const middleware = [];
  const maxBodySize = options.maxBodySize ?? 1024 * 1024;

  function register(method, path, handler) {
    if (typeof handler !== "function") throw new TypeError("API route handler must be a function.");
    const compiled = compilePath(path);
    routes.push({ method, path, handler, ...compiled });
    return api;
  }

  async function handle(req, res) {
    const url = new URL(req.url || "/", options.baseURL || "http://localhost");
    const pathMatches = routes.map(route => ({ route, params: matchRoute(route, url.pathname) }))
      .filter(item => item.params !== null);
    const selected = pathMatches.find(item => item.route.method === String(req.method || "GET").toUpperCase());

    if (!selected) {
      if (pathMatches.length) return json(res, { success: false, error: "Method not allowed." }, 405, { allow: [...new Set(pathMatches.map(x => x.route.method))].join(", ") });
      return json(res, { success: false, error: "Route not found." }, 404);
    }

    try {
      const body = ["GET", "HEAD"].includes(req.method) ? null : await readBody(req, { maxBodySize });
      const context = {
        req, res, url, path: url.pathname, params: selected.params,
        query: Object.fromEntries(url.searchParams.entries()), body,
        json: (data, status = 200, headers) => json(res, data, status, headers),
        text: (value, status = 200, headers) => text(res, value, status, headers),
        noContent: headers => noContent(res, headers)
      };

      let index = -1;
      const dispatch = async position => {
        if (position <= index) throw new Error("next() called more than once.");
        index = position;
        const fn = position === middleware.length ? selected.route.handler : middleware[position];
        if (!fn) return;
        return fn(context, () => dispatch(position + 1));
      };
      await dispatch(0);
      if (!res.writableEnded) json(res, { success: true });
    } catch (error) {
      if (res.writableEnded) return;
      const status = Number(error.status) || 500;
      json(res, { success: false, error: status >= 500 && !options.exposeErrors ? "Internal server error." : error.message }, status);
      if (status >= 500) options.onError?.(error, contextless(req, url));
    }
  }

  const api = {
    get: (path, handler) => register("GET", path, handler),
    post: (path, handler) => register("POST", path, handler),
    put: (path, handler) => register("PUT", path, handler),
    patch: (path, handler) => register("PATCH", path, handler),
    delete: (path, handler) => register("DELETE", path, handler),
    use(fn) {
      if (typeof fn !== "function") throw new TypeError("API middleware must be a function.");
      middleware.push(fn);
      return api;
    },
    handle,
    routes: () => routes.map(({ method, path }) => ({ method, path }))
  };
  return api;
}

function contextless(req, url) {
  return { method: req.method, url: url.href };
}
