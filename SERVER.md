# Marsdove Framework Server

The framework includes a small Node server for production-style browser apps. It serves static assets, falls back to `index.html` for application routes, and injects route-specific SEO metadata before the HTML reaches crawlers and social crawlers.

## Start

```bash
npm install
npm run dev
```

Environment:

```bash
PORT=4173
HOST=0.0.0.0
SITE_URL=https://example.com
SITE_NAME=My App
```

## SEO route metadata

The application route manifest is in `src/router/manifest.js`. It is deliberately DOM-free so both the browser router and Node server can use the same route metadata.

Each route can define `title`, `description`, `image`, `canonical`, `meta`, and `private`. Dynamic values can be functions of `{ path, params }`.

The browser updates metadata during navigation. The server injects the same metadata into the initial HTML response, giving crawlers and social previews a real title, description, canonical URL, Open Graph data and Twitter card data without waiting for JavaScript.

This is the framework's foundation for Next.js-like SEO behavior without making the framework dependent on React or a bundler.

## Important

This server currently performs **HTML shell + metadata SSR**, not full DOM component SSR. To add true server-rendered page bodies later, components/pages should expose an optional universal `renderHTML(context)` implementation. The browser can then hydrate or replace that shell.
