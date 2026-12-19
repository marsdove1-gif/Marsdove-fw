import { Router } from "./md-router.js";

/** Register an application-defined route. Returns the registered route record. */
export function registerRoute(path, page, options = {}, router = Router) {
  if (!router || typeof router.register !== "function") throw new TypeError("registerRoute requires a router instance.");
  return router.register(path, page, options);
}

/** Remove an application-defined route without rebuilding the router. */
export function unregisterRoute(path, router = Router) {
  if (!router || typeof router.unregister !== "function") throw new TypeError("unregisterRoute requires a router instance.");
  return router.unregister(path);
}
