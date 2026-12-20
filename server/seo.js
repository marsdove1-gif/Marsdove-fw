import { getRouteMeta, routeParams } from "../src/router/manifest.js";

export async function resolveSEO(pathname, options = {}) {
  const meta = getRouteMeta(pathname, options.routeManifest || []);
  if (!meta || meta.redirect) return meta || null;
  const params = routeParams(meta.path, pathname);
  const ctx = { path: pathname, params, config: options, product: null };

  if (meta.data === "product" && options.apiUrl && params.slug) {
    try {
      const response = await fetch(`${options.apiUrl.replace(/\/$/, "")}/api/products/${encodeURIComponent(params.slug)}`, { signal: AbortSignal.timeout(options.timeout ?? 5000) });
      if (response.ok) {
        const body = await response.json();
        ctx.product = body?.data?.data ?? body?.data ?? body?.product ?? body ?? null;
      }
    } catch (error) {
      if (options.debug) console.warn("[seo] product lookup failed", error.message);
    }
  }

  const value = async key => typeof meta[key] === "function" ? meta[key](ctx) : meta[key];
  let image = await value("image");
  const baseUrl = (options.siteUrl || "http://localhost:4173").replace(/\/$/, "");
  if (image && image.startsWith("/")) image = baseUrl + image;
  return {
    title: await value("title") || options.siteName || "App",
    description: await value("description") || "",
    image,
    canonical: meta.canonical ? await value("canonical") : `${baseUrl}${pathname}`,
    robots: meta.private ? "noindex,nofollow" : "index,follow",
    meta: meta.meta || {}
  };
}

export function injectSEO(html, seo, options = {}) {
  if (!seo) return html;
  const esc = value => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const tags = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}">`,
    `<meta name="robots" content="${esc(seo.robots)}">`,
    `<link rel="canonical" href="${esc(seo.canonical)}">`,
    "<meta property=\"og:type\" content=\"website\">",
    `<meta property="og:site_name" content="${esc(options.siteName || "App")}">`,
    `<meta property="og:title" content="${esc(seo.title)}">`,
    `<meta property="og:description" content="${esc(seo.description)}">`,
    `<meta property="og:url" content="${esc(seo.canonical)}">`,
    seo.image ? `<meta property="og:image" content="${esc(seo.image)}">` : "",
    `<meta name="twitter:card" content="${seo.image ? "summary_large_image" : "summary"}">`,
    `<meta name="twitter:title" content="${esc(seo.title)}">`,
    `<meta name="twitter:description" content="${esc(seo.description)}">`,
    seo.image ? `<meta name="twitter:image" content="${esc(seo.image)}">` : "",
    ...Object.entries(seo.meta || {}).map(([name, value]) => `<meta name="${esc(name)}" content="${esc(value)}">`)
  ].filter(Boolean).join("\n    ");
  return html.replace("</head>", `    ${tags}\n  </head>`);
}
