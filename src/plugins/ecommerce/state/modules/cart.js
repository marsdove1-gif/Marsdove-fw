import { get }
from "../helpers.js";

import { cartEngine }
from "./cart.engine.js";

export const cart = {

  getItems() {
    return get("cart.items") || [];
  },

  getItem(slug) {
    return this.getItems()
      .find(
        item =>
          item.slug === slug
      );
  },

  isEmpty() {
    return this.getItems()
      .length === 0;
  },

  getCount() {
    return this.getItems()
      .reduce(
        (sum, item) =>
          sum + (
            Number(item.qty) || 0
          ),
        0
      );
  },

  getTotal() {
    return this.getItems()
      .reduce(
        (sum, item) =>
          sum +
          (
            Number(item.price) || 0
          ) *
          (
            Number(item.qty) || 0
          ),
        0
      );
  },

  getSummary() {
    return {
      items:
        this.getItems(),
      count:
        this.getCount(),
      total:
        this.getTotal()
    };
  },

  load() {
    return cartEngine.sync();
  },

  add(product, qty = 1) {
    return cartEngine.add(
      product,
      qty
    );
  },

  updateQty(slug, qty) {
    return cartEngine.updateQty(
      slug,
      qty
    );
  },

  remove(slug) {
    return cartEngine.remove(
      slug
    );
  },

  clear() {
    return cartEngine.clear();
  },

  mergeGuestCart() {
    return cartEngine
      .mergeGuestCart();
  }
  ,
  increase(slug) {

  const item =
    this.getItem(slug);

  if (!item) {
    return;
  }

  return this.updateQty(
    slug,
    Number(item.qty || 0) + 1
  );
},

decrease(slug) {

  const item =
    this.getItem(slug);

  if (!item) {
    return;
  }

  const qty =
    Number(item.qty || 0) - 1;

  if (qty <= 0) {
    return this.remove(slug);
  }
  return this.updateQty(
    slug,
    qty
  );
},
};