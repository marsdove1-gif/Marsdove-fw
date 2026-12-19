import { ApiError } from "./errors.js";

function appendQuery(url, query) {
  if (!query) return url;
  const parsed = new URL(url, globalThis.location?.href || "http://localhost/");
  for (const [key, value] of Object.entries(query)) {
    if (value == null) continue;
    if (Array.isArray(value)) value.forEach(item => parsed.searchParams.append(key, String(item)));
    else parsed.searchParams.set(key, String(value));
  }
  // Keep relative URLs relative when no absolute base was supplied.
  return /^[a-z][a-z\d+.-]*:/i.test(url)
    ? parsed.href
    : `${parsed.pathname}${parsed.search}${parsed.hash}`;
}

function joinUrl(baseURL, path) {
  if (/^[a-z][a-z\d+.-]*:/i.test(path)) return path;
  if (!baseURL) return path;
  return `${baseURL.replace(/\/+$/, "")}/${String(path).replace(/^\/+/, "")}`;
}

async function readResponse(response, responseType) {
  if (responseType === "response") return response;
  if (response.status === 204 || response.status === 205) return null;
  if (responseType === "blob") return response.blob();
  if (responseType === "arrayBuffer") return response.arrayBuffer();
  if (responseType === "text") return response.text();
  const contentType = response.headers?.get?.("content-type") || "";
  if (contentType.includes("json")) {
    const text = await response.text();
    return text ? JSON.parse(text) : null;
  }
  const text = await response.text();
  if (!text) return null;
  try { return JSON.parse(text); } catch { return text; }
}

/**
 * Create an application API client. Uses native fetch; no runtime or package dependency.
 */
export function createApiClient(options = {}) {
  const config = {
    baseURL: options.baseURL || "",
    headers: { Accept: "application/json", ...(options.headers || {}) },
    credentials: options.credentials || "same-origin",
    timeout: options.timeout ?? 15000,
    token: options.token || null,
    fetch: options.fetch || globalThis.fetch,
    ...options
  };
  if (typeof config.fetch !== "function") throw new Error("Marsdove API requires fetch support.");

  const requestHooks = [];
  const responseHooks = [];
  const errorHooks = [];

  async function request(path, requestOptions = {}) {
    const method = String(requestOptions.method || "GET").toUpperCase();
    let url = appendQuery(joinUrl(config.baseURL, String(path)), requestOptions.query);
    let headers = new Headers({ ...config.headers, ...(requestOptions.headers || {}) });
    const token = typeof config.token === "function" ? await config.token() : config.token;
    if (token && !headers.has("Authorization")) headers.set("Authorization", `Bearer ${token}`);

    const init = {
      method,
      headers,
      credentials: requestOptions.credentials || config.credentials,
      signal: requestOptions.signal,
      ...requestOptions.fetchOptions
    };

    if (requestOptions.body !== undefined && !["GET", "HEAD"].includes(method)) {
      const body = requestOptions.body;
      const isFormData = typeof FormData !== "undefined" && body instanceof FormData;
      const isBody = typeof body === "string" ||
        isFormData ||
        (typeof Blob !== "undefined" && body instanceof Blob) ||
        (typeof URLSearchParams !== "undefined" && body instanceof URLSearchParams);
      if (isBody) {
        init.body = body;
        // The browser must add the multipart boundary for FormData.
        if (isFormData) headers.delete("Content-Type");
      } else {
        init.body = JSON.stringify(requestOptions.body);
        if (!headers.has("Content-Type")) headers.set("Content-Type", "application/json");
      }
    }

    let context = { url, path, method, options: requestOptions, init };
    for (const hook of requestHooks) context = (await hook(context)) || context;

    const externalSignal = init.signal;
    const controller = config.timeout > 0 ? new AbortController() : null;
    let timeoutId;
    let abortFromExternal;
    if (controller) {
      if (externalSignal?.aborted) controller.abort(externalSignal.reason);
      else if (externalSignal) {
        abortFromExternal = () => controller.abort(externalSignal.reason);
        externalSignal.addEventListener("abort", abortFromExternal, { once: true });
      }
      init.signal = controller.signal;
      timeoutId = setTimeout(() => controller.abort(new Error("Request timed out")), config.timeout);
    }

    try {
      const response = await config.fetch(context.url, context.init);
      let data;
      try {
        data = await readResponse(response, requestOptions.responseType || "auto");
      } catch (cause) {
        throw new ApiError("Unable to parse API response", {
          status: response.status, statusText: response.statusText,
          url: context.url, method, cause
        });
      }
      let result = { data, response, request: context };
      for (const hook of responseHooks) result = (await hook(result)) || result;
      if (!response.ok) {
        throw new ApiError(
          data?.message || data?.error || response.statusText || `HTTP ${response.status}`,
          { status: response.status, statusText: response.statusText, url: context.url, method, data }
        );
      }
      return result.data;
    } catch (error) {
      const normalized = error instanceof ApiError ? error :
        new ApiError(
          error?.name === "AbortError" ? "Request was aborted or timed out" : (error?.message || "Network request failed"),
          { url: context.url, method, cause: error }
        );
      let current = normalized;
      for (const hook of errorHooks) current = (await hook(current, context)) || current;
      throw current;
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
      if (abortFromExternal) externalSignal.removeEventListener("abort", abortFromExternal);
    }
  }

  const api = {
    request,
    get(path, options = {}) { return request(path, { ...options, method: "GET" }); },
    post(path, body, options = {}) { return request(path, { ...options, method: "POST", body }); },
    put(path, body, options = {}) { return request(path, { ...options, method: "PUT", body }); },
    patch(path, body, options = {}) { return request(path, { ...options, method: "PATCH", body }); },
    delete(path, options = {}) { return request(path, { ...options, method: "DELETE" }); },
    onRequest(callback) { return addHook(requestHooks, callback, "onRequest"); },
    onResponse(callback) { return addHook(responseHooks, callback, "onResponse"); },
    onError(callback) { return addHook(errorHooks, callback, "onError"); },
    setHeader(name, value) {
      const existing = Object.keys(config.headers).find(key => key.toLowerCase() === String(name).toLowerCase());
      if (existing) delete config.headers[existing];
      if (value != null) config.headers[name] = value;
      return api;
    },
    setToken(token) { config.token = token; return api; },
    setBaseURL(baseURL) { config.baseURL = String(baseURL || ""); return api; },
    getConfig() {
      return { baseURL: config.baseURL, headers: { ...config.headers }, credentials: config.credentials, timeout: config.timeout };
    }
  };
  return api;
}

function addHook(list, callback, name) {
  if (typeof callback !== "function") throw new TypeError(`api.${name}(callback) requires a function`);
  list.push(callback);
  return () => {
    const index = list.indexOf(callback);
    if (index !== -1) list.splice(index, 1);
  };
}
