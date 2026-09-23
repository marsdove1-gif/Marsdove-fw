import { loadStyle } from "../../framework/styles.js";
import { products, cart, wishlist, auth, ui, forms, commerceStore } from "./store.js";

export const ecommercePlugin = {
  name: "ecommerce",
  install(app, options = {}) {
    loadStyle(options.styles || "../../../styles/ecommerce.css", import.meta.url);
    app.provide("ecommerce", { products, cart, wishlist, auth, ui, forms, store: commerceStore });
    app.provide("commerceStore", commerceStore);
    // Commerce becomes the app state source only for apps that explicitly install this plugin.
    app.store = commerceStore;
    app.provide("products", products);
    app.provide("cart", cart);
    app.provide("wishlist", wishlist);
    app.provide("auth", auth);
  }
};

export * from "./components.js";
export * from "./services.js";
export * from "./store.js";
