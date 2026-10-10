# Marsdove Framework

A browser-native, framework-first UI runtime built around small DOM primitives, a predictable design system, routing, state, forms, overlays, and plugins.

**E-commerce is an optional capability, not the framework itself.** The included commerce layer exists to prove that the framework can support a real store without making every project carry store assumptions.

## Architecture

```text
src/
├── framework/          # framework runtime: app, plugins, events, store, forms, styles
├── components/         # generic UI primitives and reusable components
├── router/             # client-side router
├── plugins/
│   └── ecommerce/      # optional commerce capability
├── helpers/            # small shared compatibility/utilities
├── runtime/            # optional runtime modules used by plugins
├── services/           # optional commerce/service adapters
└── data/               # optional example/domain data

styles/
├── core.css            # framework design system
└── ecommerce.css       # optional commerce styles
```


## Install from npm

```bash
npm install marsdove-framework
```

Then import the framework from the package root:

```js
import { createApp, Button, ProductCard } from "marsdove-framework";

const app = createApp({
  name: "My App",
  root: "#root"
});

app.mount();
```

Optional capabilities are separate entry points:

```js
import { ecommercePlugin } from "marsdove-framework/ecommerce";
import { createServer } from "marsdove-framework/server";
```

The core package remains application-agnostic. E-commerce is only installed when the application explicitly uses the plugin.

The framework core stylesheet is also available as:

```js
import "marsdove-framework/styles.css";
```

## Framework entry

`src/index.js` is the public framework surface. Importing it does **not** fetch products, load a cart, call an API, or start the Marsdove storefront.

```js
import {
  createApp,
  Button,
  Card,
  Title,
  TextInput
} from "marsdove-framework";

const app = createApp({ name: "My App" });
app.mount("#root");
```

## Plugins

Plugins own optional capabilities and their side effects.

```js
import { createApp } from "marsdove-framework";
import { ecommercePlugin } from "marsdove-framework/ecommerce";

const app = createApp({ name: "Store" });
app.use(ecommercePlugin);
app.mount("#root");
```

A plugin exposes `install(app, options)` and can provide services, register runtime behavior, or load its own styles/components. Installing a plugin is explicit and idempotent.

Each app also owns its router and event bus (`app.router`, `app.events`), so multiple framework instances can coexist without sharing navigation or core events. `Router` remains available as a compatibility singleton, and `createRouter()` creates an isolated router when needed.

## Components

Core components are prop-driven. They do not fetch data and do not know your backend schema.

```js
ProductCard({
  product: item,
  title: item.name,
  price: item.price,
  image: item.images?.[0],
  actions: Button({ variant: "primary" }, "Open")
});
```

The same component can render data from an API, local array, CMS, database adapter, or hard-coded configuration because the component only receives props.

Commerce behavior such as cart, wishlist, product fetching, stock state, and checkout belongs in the e-commerce plugin.

## Design system

The CSS API follows predictable semantic contracts rather than page-specific styling.

### Buttons

- `.btn` — base
- `.btn-primary` — main action
- `.btn-secondary` — secondary action
- `.btn-outline` — outlined action
- `.btn-ghost` — low-emphasis action
- `.btn-danger` — destructive action
- `.btn-success` — positive action
- `.btn-link` — text/link action
- `.btn-xs`, `.btn-sm`, `.btn-md`, `.btn-lg` — sizes
- `.btn-block` — full width
- `.icon-btn` — icon-only control
- `.is-loading`, `.is-disabled` — states

Use the component API instead of manually composing these classes whenever possible:

```js
PrimaryButton({}, "Save")
Button({ variant: "outline", size: "sm" }, "Cancel")
IconButton({ ariaLabel: "Close", icon: Icon({ name: "xmark" }) })
```

### Typography

- `.display` — hero/display text
- `.title-1` through `.title-4` — heading scale
- `.page-title` — page heading
- `.section-title` — section heading
- `.text`, `.body-text` — normal body copy
- `.paragraph` — longer descriptive copy
- `.subtitle` — supporting copy
- `.label`, `.field-label` — form labels
- `.caption`, `.overline` — supporting metadata
- `.text-xs`, `.text-sm`, `.text-md`, `.text-lg`, `.text-xl` — size utilities
- `.text-muted`, `.text-light`, `.text-primary`, `.text-danger`, `.text-success` — semantic color utilities

### Layout

Core layout primitives include `.container`, `.stack`, `.cluster`, `.grid`, `.grid-auto`, `.center`, and `.full-bleed`.

The design tokens live in `styles/theme.css`, so projects can change colors, spacing, typography, radii, shadows, and motion without rewriting component CSS.

## CSS loading

`createApp()` automatically loads `styles/core.css` once. Optional plugins load their own CSS. This removes the old requirement for every component to manually inject its stylesheet and prevents components from depending on a particular application path.

`styleCom()` remains as a compatibility helper for existing components.

## Forms

Core form components use the framework form controller and can run without the commerce store:

```js
Form({
  name: "contact",
  initialValues: { email: "" },
  onSubmit: values => console.log(values)
},
  Field({ form: "contact", name: "email", label: "Email" },
    TextInput({ form: "contact", name: "email", type: "email" })
  )
)
```

## Demo application

`main.js` boots the included Marsdove commerce demo through `src/app.js`. This is intentionally separate from the framework entry so the framework can be reused without inheriting Marsdove's store, routes, backend, or brand assumptions.

## Server and SEO

The project includes a dependency-free Node server in `server/`. It serves the application, falls back to `index.html` for client routes, and injects route metadata into the initial HTML response for crawlers and social previews. Set `SITE_URL`, `SITE_NAME`, and optionally `API_URL` for dynamic data such as product metadata.

```bash
npm run dev
```

Route metadata lives in `src/router/manifest.js`, shared by the browser router and server. The browser also updates title, description, canonical, Open Graph, and Twitter metadata during client navigation.

## Development

No React, Vite, or bundler is required.

```bash
npm run dev
npm run check
```
