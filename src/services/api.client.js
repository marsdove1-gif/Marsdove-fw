import { api } from "./api.js";

function resolveBase() {
  if (typeof globalThis !== "undefined" && typeof globalThis.__MARSDOVE_API_URL__ === "string" && globalThis.__MARSDOVE_API_URL__.trim()) {
    return globalThis.__MARSDOVE_API_URL__.trim().replace(/\/$/, "");
  }
  if (typeof document !== "undefined") {
    const configured = document.querySelector('meta[name="marsdove-api-url"]')?.content;
    if (configured?.trim()) return configured.trim().replace(/\/$/, "");
  }
  // Framework-safe default: same-origin API. Applications can opt into another origin.
  return "";
}

function buildUrl(path) {
  if (typeof path !== "string" || !path.trim()) throw new TypeError("apiClient requires a non-empty path");
  if (/^https?:\/\//i.test(path)) return path;
  const base = resolveBase();
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

function buildOptions(body, method) {
  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;
  return {
    method,
    headers: isFormData ? {} : { "Content-Type": "application/json" },
    body: isFormData ? body : body !== undefined && body !== null ? JSON.stringify(body) : undefined
  };
}

export const apiClient = {
  get: path => api(buildUrl(path), { method: "GET" }),
  post: (path, body) => api(buildUrl(path), buildOptions(body, "POST")),
  patch: (path, body) => api(buildUrl(path), buildOptions(body, "PATCH")),
  put: (path, body) => api(buildUrl(path), buildOptions(body, "PUT")),
  delete: path => api(buildUrl(path), { method: "DELETE" })
};

export { resolveBase };
