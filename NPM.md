# Using Marsdove Framework from npm

## Install

```bash
npm install marsdove-framework
```

## Browser application

```js
import {
  createApp,
  Div,
  Title,
  Button,
  createStore
} from "marsdove-framework";

const app = createApp({
  name: "My App",
  root: "#root",
  initialState: {
    count: 0
  }
});

app.mount();

const root = document.querySelector("#root");
root.append(
  Div({ className: "stack" },
    Title({ level: 1 }, "Hello Marsdove"),
    Button({ variant: "primary" }, "Continue")
  )
);
```

`createApp()` loads the framework core styles automatically unless `styles: false` is supplied.

## State

```js
const store = createStore({ user: null, count: 0 });

store.set("count", 1);
store.update("count", value => value + 1);
console.log(store.get("count"));
```

Use an application store when creating the app:

```js
const app = createApp({
  initialState: { theme: "light" }
});
```

## Router

Each `createApp()` receives an isolated router instance at `app.router`. For advanced use, `createRouter()` can create additional independent routers. The legacy exported `Router` remains available as a default singleton.

```js
import { createApp, Div } from "marsdove-framework";

const app = createApp({ name: "Docs" });
app.mount();

Router.register("/", () => Div({}, "Home"), {
  title: "Home | Docs",
  description: "The home page."
});

app.router.register("/about", () => Div({}, "About"), {
  title: "About | Docs",
  description: "About this application."
});

app.router.start();
```

## E-commerce plugin

E-commerce is optional:

```js
import { createApp } from "marsdove-framework";
import { ecommercePlugin } from "marsdove-framework/ecommerce";

const app = createApp({ name: "Store" });
app.use(ecommercePlugin);
app.mount();
```

The core package does not fetch products or depend on a commerce backend.

## Server / SEO

```js
import { createServer } from "marsdove-framework/server";

const server = createServer({
  root: process.cwd(),
  siteName: "My App",
  siteUrl: "https://example.com"
});

server.listen(4173, "0.0.0.0");
```

The server can serve static assets, resolve route metadata, inject title/description/Open Graph/Twitter metadata, and return proper 404 responses.

## CSS

The core stylesheet is available as:

```js
import "marsdove-framework/styles.css";
```

Applications can override the framework tokens and component styles with their own CSS.
