import * as core from "./helpers.js";
import { cart } from "./modules/cart.js";
import { forms } from "./modules/forms.js";
import { ui } from "./modules/ui.js";
import { products } from "./modules/products.js";
import { auth } from "./modules/auth.js";
import { wishlist } from "./modules/wishlist.js";

export const Store = {
  ...core,
  cart,
  forms,
  ui,
  products,
  auth,
  wishlist,
  
};