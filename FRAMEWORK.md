# Marsdove API and architecture

Marsdove is an unstyled, browser-native JavaScript UI framework. The consuming application owns its pages, routes, data, network services, authentication, styles, and product/business rules.

## Boundaries

| Area | Framework responsibility | Application responsibility |
|---|---|---|
| DOM | Create and compose elements | Page content and semantics |
| Components | Reusable, prop-driven primitives | Brand-specific components and appearance |
| Routing | Match paths, parameters, navigation, guards and route lifecycle | Route definitions and page components |
| State | Generic store and subscriptions | Domain state and persistence choices |
| Plugins | Install optional capabilities | Select and configure plugins |
| Styling | None | All CSS, themes, tokens and responsive rules |

## Route API

`router.register(path, page, options)` registers a route dynamically. `path` is an absolute path and may contain named parameters such as `/users/:id` or a wildcard `/*`. `page(context)` returns a DOM Node. The context contains `path`, `params`, `query`, `navigate`, `redirect`, `route`, and `app`.

Route options may include `title`, `description`, `image`, `meta`, `beforeEnter`, `guards`, `layout`, or `redirect`. SEO values may be strings or functions receiving the route context. No routes are registered automatically.

## Component contract

Components accept ordinary DOM properties and return DOM nodes. `className`, `style`, `id`, `data-*`, `aria-*`, and event handlers are controlled by the caller. Marsdove does not assign a theme or inject CSS.

## Browser support

Use a modern browser that supports ES modules, `URL`, `Map`, `Set`, and standard DOM APIs. Serve the project over HTTP(S); browsers generally restrict ES-module imports from `file://` URLs.


## Reactive lifecycle

`app.view(render, path?)` binds a render function to the app store. The callback receives `(state, { onCleanup })`. `onCleanup(fn)` registers work to run before the next render and when the view is disposed. This is intended for event subscriptions, timers, observers, and abort controllers. `Dom.swapPage()` and `app.unmount()` dispose reactive views in the removed DOM tree.

A reactive view replaces its own root node when its subscribed state changes. Keep the view root stable in the DOM and create child nodes inside the render callback. For high-frequency updates to a small text or attribute, update the relevant node directly from a store subscription instead of rebuilding a large view.

## API client

The optional `src/api` module provides `createApiClient`, `createResource`, and `ApiError`. It is a transport layer over browser `fetch`, not a backend framework. It does not define routes/endpoints, database models, authentication policies, authorization, or domain-specific services. Applications configure the base URL, credentials, token retrieval, and resource paths.


## Server API layer

The browser API client in `src/api` sends requests. The optional Node server API framework in `server/api` defines and handles endpoints. They are separate modules with separate runtime boundaries.

Use `createApiRouter()` to register GET, POST, PUT, PATCH and DELETE endpoints. Route handlers receive request, response, route params, query data and parsed body. Middleware is registered with `api.use(fn)`. Use `validateBody(body, rules)` for basic declarative validation. The router can be mounted into `createServer({ api, apiPrefix: "/api" })`.

The server API module does not add authentication, authorization, persistence, CORS or rate limiting by assumption. Applications must implement and test these policies.
