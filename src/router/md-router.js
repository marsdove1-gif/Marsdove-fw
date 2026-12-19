import { Dom } from "../utils/dom.js";
import { createEvents } from "../core/events.js";

function normalizeBasePath(value = "") {
  const base = String(value || "").trim();
  if (!base || base === "/") return "";
  return `/${base.replace(/^\/+|\/+$/g, "")}`;
}

function createRouter() {
  const routes = [];
  const events = createEvents();
  let notFound = null;
  let started = false;
  let linksIntercepted = false;
  let popstateHandler = null;
  let clickHandler = null;
  let basePath = "";
  let appName = "App";
  let beforeEachHooks = [];
  let navigationId = 0;

  function clean(path) {
    let value = String(path || "/");
    if (basePath && (value === basePath || value.startsWith(`${basePath}/`))) {
      value = value.slice(basePath.length) || "/";
    }
    if (!value.startsWith("/")) value = `/${value}`;
    return value;
  }

  function parse(url) {
    const u = new URL(url, typeof location !== "undefined" ? location.origin : "http://localhost");
    return { path: clean(u.pathname), query: Object.fromEntries(u.searchParams.entries()) };
  }

  function score(parts) {
    return parts.reduce((n, p) => n + (p === "*" ? 0 : p.startsWith(":") ? 1 : 2), 0);
  }

  function decodeParam(value) {
    try { return decodeURIComponent(value); } catch { return null; }
  }

  function match(path) {
    const parts = path.split("/").filter(Boolean);
    const candidates = routes.map((route, index) => ({ route, index, score: score(route.parts) }))
      .sort((a, b) => b.score - a.score || a.index - b.index);

    for (const { route } of candidates) {
      const params = {};
      let ok = true;
      for (let i = 0; i < route.parts.length; i++) {
        const rp = route.parts[i];
        const up = parts[i];
        if (rp === "*") {
          params["*"] = parts.slice(i).map(decodeParam).join("/");
          break;
        }
        if (up == null) { ok = false; break; }
        if (rp.startsWith(":")) {
          const decoded = decodeParam(up);
          if (decoded === null) { ok = false; break; }
          params[rp.slice(1)] = decoded;
        } else if (rp !== up) { ok = false; break; }
      }
      if (ok && (route.parts.at(-1) === "*" || route.parts.length === parts.length)) return { route, params };
    }
    return null;
  }

  function resolveMeta(value, ctx) {
    return typeof value === "function" ? value(ctx) : value;
  }

  function ensureMeta(selector, attrs) {
    let el = document.head.querySelector(selector);
    if (!el) { el = document.createElement("meta"); document.head.appendChild(el); }
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  }

  async function applySEO(route, ctx) {
    if (typeof document === "undefined" || typeof location === "undefined") return;
    const seo = route.seo || route;
    const title = await resolveMeta(seo.title, ctx);
    const description = await resolveMeta(seo.description, ctx);
    const image = await resolveMeta(seo.image, ctx) || ctx.app?.defaultImage;
    const canonical = await resolveMeta(seo.canonical, ctx) || location.origin + ctx.path;
    if (title) document.title = title.includes(appName) ? title : `${title} | ${appName}`;
    if (description) ensureMeta('meta[name="description"]', { name: "description", content: description });
    if (canonical) {
      let link = document.head.querySelector('link[rel="canonical"]');
      if (!link) { link = document.createElement("link"); link.rel = "canonical"; document.head.appendChild(link); }
      link.href = canonical;
    }
    const tags = { "og:type": "website", "og:site_name": appName, "og:title": title || document.title, "og:description": description || "", "og:url": canonical || location.href, "og:image": image || "", "twitter:card": image ? "summary_large_image" : "summary", "twitter:title": title || document.title, "twitter:description": description || "", "twitter:image": image || "" };
    for (const [property, content] of Object.entries(tags)) if (content) ensureMeta(`meta[property="${property}"]`, { property, content });
    for (const [key, value] of Object.entries(seo.meta || {})) { const content = await resolveMeta(value, ctx); if (content) ensureMeta(`meta[name="${key}"]`, { name: key, content }); }
  }

  async function render(rawUrl, requestedNavigationId = ++navigationId) {
    events.emit("route:loading", { active: true });
    try {
      const { path, query } = parse(rawUrl);
      const result = match(path);
      if (!result) {
        if (requestedNavigationId !== navigationId) return;
        Dom.swapPage(notFound ? notFound({ path, query }) : Dom._$("main", { class: "page page-404" }, Dom._$("h1", {}, "Page not found"), Dom._$("p", {}, `No route matches ${path}`)));
        events.emit("route:change", { path, params: {}, query, route: null, notFound: true });
        return;
      }

      const { route, params } = result;
      const context = { path, params, query, navigate, redirect, route, app: { name: appName, defaultImage: route.defaultImage } };
      if (route.redirect) { redirect(route.redirect); return; }

      for (const hook of beforeEachHooks) {
        const res = await hook(context);
        if (requestedNavigationId !== navigationId) return;
        if (res === false) return;
        if (typeof res === "string") { redirect(res); return; }
      }
      await applySEO(route, context);
      if (route.beforeEnter) {
        const ok = await route.beforeEnter(context);
        if (requestedNavigationId !== navigationId || !ok || ok === "REDIRECTED") return;
      }
      for (const guard of route.guards || []) {
        const ok = await guard(context);
        if (requestedNavigationId !== navigationId || !ok || ok === "REDIRECTED") return;
      }
      let page = await route.page(context);
      if (requestedNavigationId !== navigationId) return;
      if (route.layout) page = await route.layout(page, context);
      if (requestedNavigationId !== navigationId) return;
      Dom.swapPage(page);
      if (typeof window !== "undefined") window.scrollTo?.(0, 0);
      events.emit("route:change", { path, params, query, route });
    } finally {
      events.emit("route:loading", { active: false });
    }
  }

  function navigate(url) {
    if (typeof location === "undefined" || typeof history === "undefined") return render(url);
    const targetUrl = new URL(url, location.origin);
    if (targetUrl.origin !== location.origin) { location.href = targetUrl.href; return; }
    const target = clean(`${targetUrl.pathname}${targetUrl.search}`);
    const current = `${clean(location.pathname)}${location.search}`;
    if (target === current) return;
    history.pushState({}, "", basePath + target);
    return render(target);
  }

  function redirect(url) {
    if (typeof location === "undefined" || typeof history === "undefined") return render(url);
    const targetUrl = new URL(url, location.origin);
    if (targetUrl.origin !== location.origin) { location.href = targetUrl.href; return; }
    const target = clean(`${targetUrl.pathname}${targetUrl.search}`);
    history.replaceState({}, "", basePath + target);
    return render(target);
  }

  function intercept() {
    if (linksIntercepted || typeof document === "undefined") return;
    linksIntercepted = true;
    clickHandler = e => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest?.("a");
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || link.target === "_blank" || link.hasAttribute("download") || href.startsWith("#") || /^(?:[a-z][a-z0-9+.-]*:|\\\\)/i.test(href)) return;
      const target = new URL(href, location.href);
      if (target.origin !== location.origin) return;
      e.preventDefault();
      navigate(`${target.pathname}${target.search}${target.hash}`);
    };
    document.addEventListener("click", clickHandler);
  }

  function register(path, page, options = {}) {
    if (typeof path !== "string" || !path.startsWith("/")) throw new TypeError("Router.register(path, page, options) requires an absolute path");
    if (typeof page !== "function") throw new TypeError("Router.register(path, page, options) requires a page function");
    if (routes.some(r => r.path === path)) throw new Error(`Duplicate route: ${path}`);
    const route = { path, parts: path.split("/").filter(Boolean), page, ...options };
    routes.push(route);
    return route;
  }

  function unregister(path) {
    const index = routes.findIndex(route => route.path === path);
    if (index === -1) return false;
    routes.splice(index, 1);
    return true;
  }

  function start() {
    if (typeof window === "undefined") return;
    if (started) return render(location.href);
    started = true;
    popstateHandler = () => render(location.href);
    window.addEventListener("popstate", popstateHandler);
    intercept();
    return render(location.href);
  }

  function stop() {
    navigationId++;
    if (typeof window !== "undefined" && popstateHandler) window.removeEventListener("popstate", popstateHandler);
    if (typeof document !== "undefined" && clickHandler) document.removeEventListener("click", clickHandler);
    popstateHandler = null; clickHandler = null; linksIntercepted = false; started = false;
  }

  function beforeEach(fn) {
    if (typeof fn !== "function") throw new TypeError("Router.beforeEach requires a function");
    beforeEachHooks.push(fn);
    return () => { beforeEachHooks = beforeEachHooks.filter(x => x !== fn); };
  }

  function setConfig(options = {}) {
    if (options.basePath != null) basePath = normalizeBasePath(options.basePath);
    if (options.appName) appName = String(options.appName);
  }
  function set404(page) { if (page != null && typeof page !== "function") throw new TypeError("Router.set404(page) requires a function"); notFound = page; }
  function getRoutes() { return routes.map(({ parts, ...route }) => ({ ...route })); }
  function resolve(pathname) { return match(parse(pathname).path); }
  function on(name, callback) { return events.on(name, callback); }
  function once(name, callback) { return events.once(name, callback); }

  return { register, unregister, navigate, redirect, start, stop, beforeEach, setConfig, set404, getRoutes, resolve, on, once };
}

export { createRouter };
export const Router = createRouter();
if (typeof window !== "undefined") { window.Router = Router; window.router = Router; }
