# Marsdove Framework

## Principles

- Core is framework-only. No product fetching, cart, auth or store-specific behavior.
- Plugins add optional capabilities such as e-commerce.
- Components receive data and callbacks through props.
- CSS is provided by the framework and extended by plugins.
- One state system: `createStore` + `reactive`.

## Start

```bash
npm install
npm run dev
npm run check
```

## Public entry points

```js
import {
  createApp,
  createStore,
  reactive,
  Events,
  definePlugin,
  loadStyle,
  loadStyles
} from "marsdove-framework";

import { ecommercePlugin } from "marsdove-framework/ecommerce";
```

## State management

```js
const appStore = createStore(
  { user: null, theme: "light" },
  { storageKey: "my-app", persist: ["theme"] }
);

appStore.get("theme");
appStore.set("theme", "dark");
appStore.update("theme", value => value === "dark" ? "light" : "dark");
appStore.subscribe("theme", (value, state, path) => {});
const stop = appStore.subscribe(() => {});
stop();
```

`reactive(path, render, store)` renders a DOM value and replaces it when the selected state changes.

## Plugins

```js
const analyticsPlugin = {
  name: "analytics",
  install(app, options = {}) {
    app.provide("analytics", { track() {} });
  }
};

app.use(analyticsPlugin, { enabled: true });
```

## Contribution rules

1. Inspect existing exports before adding a component.
2. Keep generic code out of `src/plugins` and app-specific code out of `src/framework`.
3. Prefer props and callbacks over hidden API calls.
4. Add or update CSS in the correct layer.
5. Run `npm run check` before committing.
6. Use focused commits: `feat:`, `fix:`, `refactor:`, `docs:`, `test:`.
