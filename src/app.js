import { createApp } from "./framework/index.js";
import { ecommercePlugin } from "./plugins/ecommerce/index.js";
import { registerRoutes } from "./router/registerRoutes.js";
import { Router } from "./router/md-router.js";
import { products } from "./plugins/ecommerce/state/modules/products.js";
import { cart } from "./plugins/ecommerce/state/modules/cart.js";
import { bootRuntime } from "./runtime/boot.js";
import "./runtime/index.js";
import { loadStyle } from "./framework/styles.js";

let started = false;

export default async function start() {
  if (started) return;
  started = true;

  const app = createApp({ name: "Marsdove", root: "#root" });
  app.use(ecommercePlugin);
  app.mount();
  loadStyle("/styles/main.css");

  registerRoutes();
  bootRuntime();

  // Start routing immediately. Network/bootstrap work must never block the first render.
  // A slow or unavailable API should leave the shell visible instead of producing a blank page.
  Router.start();

  // Hydrate commerce data in the background. Components are reactive, so successful
  // responses will update the already-mounted page automatically.
  void products.fetchAll().catch(error => {
    console.warn("Marsdove: product bootstrap failed", error);
  });

  void Promise.resolve(cart.load()).catch(error => {
    console.warn("Marsdove: cart bootstrap failed", error);
  });

  return app;
}
