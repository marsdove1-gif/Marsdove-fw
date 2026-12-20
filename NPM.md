# Using Marsdove Framework from npm

## Install

```bash
npm install marsdove-framework
```

## Browser application

```js
import { createApp, Div, Title, Button } from "marsdove-framework";

const app = createApp({ name: "My App", root: "#root" });
app.mount();

app.root.append(
  Div({ className: "stack" },
    Title({ level: 1 }, "Hello Marsdove"),
    Button({ onClick: () => alert("Ready") }, "Continue")
  )
);
```

Marsdove does not inject styles automatically. Import the optional stylesheet or provide your own CSS.

## State and forms

```js
import { createStore, formStore } from "marsdove-framework";

const store = createStore({ user: null, count: 0 });
store.set("count", 1);
store.update("count", value => value + 1);

const profile = formStore.create("profile", {
  initialValues: { name: "" },
  validators: { name: value => value ? true : "Name is required." }
});
```

## Dynamic routing

```js
import { createRouter, Div } from "marsdove-framework";

const router = createRouter();
router.setConfig({ appName: "My App" });
router.register("/", () => Div({}, "Home"), { title: "Home" });
router.register("/users/:id", ({ params }) => Div({}, `User ${params.id}`) );
router.set404(({ path }) => Div({}, `No page for ${path}`));
router.start();
```

Routes belong to your application. Marsdove does not ship a default route manifest.

## Browser API client

```js
import { createApiClient, createResource } from "marsdove-framework";

const api = createApiClient({ baseURL: "https://api.example.com" });
const users = createResource(api, "/users");
const user = await users.get("42");
```

This is a browser-side HTTP client. It calls an API; it does not create server endpoints.

## Server API framework

The server API module is a separate Node.js entry point. It does not run in browser bundles.

```js
import { createServer } from "marsdove-framework/server";
import { createApiRouter, validateBody } from "marsdove-framework/server/api";

const api = createApiRouter();

api.get("/users/:id", ({ params, json }) => {
  json({ id: params.id });
});

api.post("/users", ({ body, json }) => {
  const result = validateBody(body, {
    name: { type: "string", required: true, minLength: 2 }
  });
  if (!result.valid) return json({ success: false, errors: result.errors }, 422);
  return json({ success: true, user: result.value }, 201);
});

const server = createServer({ root: process.cwd(), siteName: "My App", api });
server.listen(server.site.port, server.site.host);
```

The API router supports GET, POST, PUT, PATCH and DELETE, route parameters, query strings, middleware, JSON and form-urlencoded request bodies, body-size limits, and JSON responses. Authentication, authorization, database access, CORS policy, rate limiting and production secrets remain explicit application responsibilities.

## Compatibility

The old `marsdove-framework` internal import path under `src/framework/` remains as a compatibility bridge to `src/core/`. New code should import from the package root.
