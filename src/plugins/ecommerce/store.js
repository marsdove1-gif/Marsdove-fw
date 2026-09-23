import { get, set, update, subscribe, watch } from "./state/helpers.js";

export { products } from "./state/modules/products.js";
export { cart } from "./state/modules/cart.js";
export { wishlist } from "./state/modules/wishlist.js";
export { auth } from "./state/modules/auth.js";
export { ui } from "./state/modules/ui.js";
export { forms } from "./state/modules/forms.js";

/** Adapter that gives the commerce plugin the same store contract as the core framework. */
export const commerceStore = {
  get,
  set,
  update,
  subscribe,
  watch,
  get state() { return get(); },
  snapshot() { return structuredClone(get()); }
};
