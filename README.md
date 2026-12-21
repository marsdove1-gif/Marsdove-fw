# Marsdove

A browser-native JavaScript UI framework built with standard ES modules and DOM APIs.

Marsdove is the framework itself. Its active implementation lives in `src/core`; `src/framework` is retained only as a backwards-compatible re-export path. No business page, default theme, authentication flow, product catalogue, or predefined route table is part of the public framework API. A generic optional fetch client is included; applications define their own services.

## Principles

- **No styling assumptions.** Components create semantic DOM elements and accept normal DOM attributes. Your application owns all CSS, design tokens, themes, and responsive behavior.
- **No application assumptions.** No About page, homepage, dashboard, commerce logic, or business-specific data ships in the core.
- **Dynamic routing.** Register any route at runtime. Route paths and page components belong to the application.
- **Browser first.** Native JavaScript modules; no Node.js runtime, npm install, bundler, or build step is required.
- **One place for one responsibility.** Core APIs live in `src/core`, UI building blocks in `src/components`, routing in `src/router`, and small reusable functions in `src/utils` or beside the component that owns them.

## Quick start

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My application</title>
  <link rel="stylesheet" href="./app.css">
</head>
<body>
  <div id="root"></div>
  <script type="module" src="./app.js"></script>
</body>
</html>
```

```js
// app.js
import { createApp, Div, Heading, Button } from "./marsdove/src/index.js";

const app = createApp({ name: "My application", root: "#root" });
app.mount();

app.root.append(
  Div({ className: "welcome" },
    Heading({ level: 1 }, "Hello, Marsdove"),
    Button({ onClick: () => alert("Ready") }, "Continue")
  )
);
```

Marsdove does not inject CSS. The `className` above is simply passed to the DOM; define `.welcome` in your own `app.css`.

## Dynamic routing

```js
import { createRouter, registerRoute, Div } from "./marsdove/src/index.js";

const router = createRouter();
router.setConfig({ appName: "My application" });

registerRoute("/", () => Div({}, "Home"), {}, router);
registerRoute("/users/:userId", ({ params }) =>
  Div({}, `User: ${params.userId}`),
  { title: ({ params }) => `User ${params.userId}` },
  router
);
router.set404(({ path }) => Div({}, `No page for ${path}`));
router.start();
```

You can also call `router.register(path, page, options)` directly. `registerRoute` is a convenience wrapper, not a route manifest. Routes can be removed with `router.unregister(path)` or `unregisterRoute(path, router)`.

For deployed single-page applications, configure your host to serve `index.html` for application paths such as `/users/42`. Otherwise, client-side navigation works after opening the root page, but refreshing a deep link may return a server 404.

## Project structure

```text
src/
├── core/             # createApp, store, events, forms, plugins, reactivity
├── components/       # reusable DOM components, grouped by component type
│   ├── buttons/
│   ├── card/
│   ├── form/
│   │   └── inputs/
│   ├── list/
│   ├── media/
│   ├── navigation/     # stepper and multi-stage navigation
│   ├── overlays/
│   ├── page/
│   └── typography/
├── router/           # generic router and dynamic route registration
├── utils/            # shared, framework-wide utilities
├── api/              # optional fetch-based API client and CRUD resource helper
└── index.js          # single public browser entry point
server/
├── api/              # optional Node.js API router, request parsing and validation
└── createServer.js   # static server and optional API mounting
```

Component-specific helpers belong inside that component's directory. Shared utilities belong in `src/utils`. Avoid creating another directory that repeats the project name or responsibility.

## Core API

- `createApp(options)` — create and mount an app instance.
- `createStore(initialState, options)` — isolated reactive state store.
- `createEvents()` / `Events` — event emitter.
- `formStore` — form state and validation primitives.
- `definePlugin(plugin)` — define an optional app capability.
- `reactive(path, render, store)` — render a DOM node from store state and register cleanup.
- `createApiClient(options)` — configurable native-fetch API client.
- `createResource(api, path)` — optional generic CRUD service helper.
- `ApiError` — normalized HTTP and network errors.
- `createRouter()` — create an independent router instance.
- `registerRoute(path, page, options, router)` — dynamically register a route.
- `Dom`, `$`, `$$`, `_$`, `on` — small DOM helpers.

## Styling

Marsdove intentionally ships no CSS. Add a stylesheet in your application, use your preferred CSS methodology, or use no styling at all. Components do not load stylesheets, define themes, or choose visual variants.


## Reactive views and cleanup

```js
import { createApp, Div, Paragraph, Button } from "./marsdove/src/index.js";

const app = createApp({ root: "#root", initialState: { user: { name: "Emi" } } });
app.mount();

const profile = app.view((state, { onCleanup }) => {
  const node = Div(
    {},
    Paragraph({}, `Hello ${state.user.name}`),
    Button({ onClick: () => app.store.set("user.name", "Emiboi") }, "Update name")
  );
  const controller = new AbortController();
  onCleanup(() => controller.abort());
  return node;
});

app.render(profile);
```

`app.view(render)` subscribes to the app's store. Use `app.view(render, "user")` to subscribe to one path. The returned node updates when that path changes. Register timers, subscriptions, observers, or abort controllers with `onCleanup`; they are cleaned before re-render and when the view is disposed. `Dom.swapPage()` and `app.unmount()` dispose mounted reactive views.

## API services

```js
import { createApiClient, createResource } from "./marsdove/src/index.js";

const api = createApiClient({
  baseURL: "https://api.example.com",
  credentials: "include",
  timeout: 12000,
  token: () => sessionStorage.getItem("access_token")
});

const users = createResource(api, "/users");
const user = await users.get("42");
const created = await users.create({ name: "Emi" });
await users.patch("42", { name: "Emiboi" });
```

The client also exposes `get`, `post`, `put`, `patch`, `delete`, `request`, `setHeader`, `setToken`, `setBaseURL`, and request/response/error hooks. It uses browser `fetch`; it does not create endpoints, store credentials, implement authentication, or assume an API response schema. Those remain application/backend responsibilities.

Request options support `query`, `headers`, `credentials`, `signal`, `responseType`, and `fetchOptions`. JSON request bodies are serialized automatically. `FormData`, `Blob`, `URLSearchParams`, and string bodies are passed through without JSON serialization. Successful responses return parsed data; non-2xx responses throw `ApiError` with status, URL, method, and response data.


### API and security boundaries

The API module is a browser-side HTTP client, not a server/API backend. It does not create REST endpoints or replace an Express, Hono, or other server. Never put private server secrets in browser code. A token callback is a convenient way to attach a user's short-lived access token; authentication, refresh, authorization, CORS, and secure token storage must be designed by the application and backend.


## Server-side API framework

Marsdove also includes an optional Node.js API router. It is separate from the browser API client:

```js
import { createServer } from "./server/createServer.js";
import { createApiRouter, validateBody } from "./server/api/index.js";

const api = createApiRouter();
api.get("/users/:id", ({ params, json }) => json({ id: params.id }));
api.post("/users", ({ body, json }) => {
  const result = validateBody(body, { name: { type: "string", required: true } });
  if (!result.valid) return json({ success: false, errors: result.errors }, 422);
  return json({ success: true, user: result.value }, 201);
});

const server = createServer({ root: process.cwd(), api, apiPrefix: "/api" });
server.listen(server.site.port, server.site.host);
```

The API router supports route parameters, query strings, middleware, JSON and URL-encoded request bodies, body-size limits, and JSON/text responses. It does not pretend to provide authentication, authorization, database access, CORS or rate limiting automatically. Those are deliberate application-level security decisions.

See [SERVER.md](./SERVER.md) for full usage and [NPM.md](./NPM.md) for package imports.
