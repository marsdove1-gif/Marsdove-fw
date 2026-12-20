# Marsdove Server

Marsdove provides two optional Node.js server capabilities:

1. A static-file and HTML-shell server with metadata injection.
2. A small API router for application-defined HTTP endpoints.

The browser UI framework remains usable without Node.js. Server modules require Node.js 20 or newer.

## Static server and SEO

```js
import { createServer } from "marsdove-framework/server";

const server = createServer({
  root: process.cwd(),
  siteName: "My App",
  siteUrl: "https://example.com",
  routeManifest: [
    { path: "/", title: "My App", description: "Welcome." },
    { path: "/users/:id", title: ({ params }) => `User ${params.id}` }
  ]
});

server.listen(4173, "0.0.0.0");
```

Route metadata is supplied by the consuming application. Marsdove does not assume a furniture store, commerce routes, products, or a default SEO manifest.

This is HTML-shell plus metadata SSR, not full DOM-component SSR. It sends a real title, description, canonical URL, robots directive, Open Graph and Twitter metadata before browser JavaScript runs.

## API routes

```js
import { createServer } from "marsdove-framework/server";
import { createApiRouter, validateBody } from "marsdove-framework/server/api";

const api = createApiRouter({ maxBodySize: 1024 * 1024 });

api.use(async ({ res }, next) => {
  res.setHeader("x-powered-by", "Marsdove");
  await next();
});

api.get("/health", ({ json }) => json({ ok: true }));

api.get("/users/:id", ({ params, query, json }) => {
  json({ id: params.id, view: query.view || "default" });
});

api.post("/users", ({ body, json }) => {
  const result = validateBody(body, {
    name: { type: "string", required: true, minLength: 2 },
    email: { type: "string", required: true }
  });
  if (!result.valid) return json({ success: false, errors: result.errors }, 422);
  return json({ success: true, user: result.value }, 201);
});

const server = createServer({ root: process.cwd(), api, apiPrefix: "/api" });
server.listen(server.site.port, server.site.host);
```

The router is mounted at `/api` by default. Inside the router, route paths are relative to that prefix: `api.get("/users/:id", ...)` responds at `/api/users/:id`.

Handler context:

- `req`, `res`, `url`, `path`
- `params`, `query`, parsed `body`
- `json(data, status?, headers?)`
- `text(value, status?, headers?)`
- `noContent(headers?)`

Middleware uses `api.use(async (context, next) => { await next(); })`.

## Request body and validation

JSON and URL-encoded bodies are parsed automatically. JSON parsing errors return 400. The default body limit is 1 MiB and can be changed with `maxBodySize` when creating the API router. Oversized bodies return 413.

`validateBody(body, rules)` returns `{ valid, errors, value }`. Rules support `required`, `type`, `minLength`, `maxLength`, `enum`, `pattern` and custom `message` strings.

## Security boundaries

This API layer is intentionally small. It does not silently create authentication, authorization, database models, CORS policy, rate limiting, CSRF protection or file-upload storage. Add and test those policies for the application and deployment. Never expose private keys or server credentials in browser code.
