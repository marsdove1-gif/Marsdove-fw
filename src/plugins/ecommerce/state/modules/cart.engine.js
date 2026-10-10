import { get, set } from "../helpers.js";
import { CartService } from "../../../../services/cart.service.js";
import { auth } from "./auth.js";
import { ui } from "./ui.js";

const listeners = new Set();

/* ======================
   EVENTS
====================== */

function emit(event, payload) {
  listeners.forEach(fn => fn(event, payload));
}

function getProductId(product) {
  return (
    product?._id ||
    product?.id ||
    product?.product?._id ||
    null
  );
}

function normalizeCartItems(items = []) {
  return items.map(item => {
    const product = item.product || item;

    return {
      ...product,
      qty: Number(item.qty || 1)
    };
  });
}

/* ======================
   CART ENGINE
====================== */

export const cartEngine = {

  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  /* ======================
     GETTERS
  ====================== */

  getItems() {
    return get("cart.items") || [];
  },

  getItem(slug) {
    return this.getItems().find(
      item => item.slug === slug
    );
  },

  getCount() {
    return this.getItems().reduce(
      (total, item) => total + Number(item.qty || 0),
      0
    );
  },

  getTotal() {
    return this.getItems().reduce(
      (total, item) =>
        total + Number(item.price || 0) * Number(item.qty || 0),
      0
    );
  },

  getSummary() {
    return {
      items: this.getItems(),
      count: this.getCount(),
      total: this.getTotal()
    };
  },

  isEmpty() {
    return this.getItems().length === 0;
  },

  isLoggedIn() {
    const result = auth?.authenticated?.();
    return result;
  },

  /* ======================
     SYNC
  ====================== */

  async sync() {

    set("ui.loading", {
      active: true,
      action: "Syncing cart..."
    });

    try {
      if (!this.isLoggedIn()) {
        return this.getItems();
      }

      const response = await CartService.get();

      const cart = response?.data?.items;

      const items = normalizeCartItems(cart || []);

      set("cart.items", items);

      emit("cart:sync", items);
      

      return items;

    } catch (error) {
      emit("cart:sync:error", error);
      return [];
    } finally {
      set("ui.loading", {
        active: false,
        action: ""
      });
    }
  },

  /* ======================
     ADD
  ====================== */

  async add(product, qty = 1) {

    if (!product || typeof product !== "object" || !product.slug) {
      throw new TypeError("[CartEngine] add(product, qty) requires a product with a slug");
    }
    const quantity = Number(qty);
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new RangeError("[CartEngine] Quantity must be a positive integer");
    }

    set("ui.loading", {
      active: true,
      action: "Updating cart..."
    });

    try {
      if (this.isLoggedIn()) {
        await CartService.add(getProductId(product), quantity);
        return await this.sync();
      }

      const items = this.getItems();

      const exists = items.find(
        item => item.slug === product.slug
      );

      const updated = exists
        ? items.map(item =>
            item.slug === product.slug
              ? { ...item, qty: Number(item.qty || 0) + quantity }
              : item
          )
        : [...items, { ...product, qty: quantity }];

      set("cart.items", updated);

      emit("cart:add", { product, qty: quantity });

      return updated;

    } catch (error) {
      emit("cart:sync:error", error);
    } finally {
      set("ui.loading", {
        active: false,
        action: ""
      });
    }
  },

  /* ======================
     UPDATE QTY
  ====================== */

  async updateQty(slug, qty) {

    set("ui.loading", {
      active: true,
      action: "Updating cart..."
    });

    const item = this.getItem(slug);
    if (!item) {
      set("ui.loading", { active: false, action: "" });
      return this.getItems();
    }

    try {
      if (this.isLoggedIn()) {
        await CartService.update(getProductId(item), qty);
        return await this.sync();
      }

      const updated = this.getItems().map(i =>
        i.slug === slug ? { ...i, qty } : i
      );

      set("cart.items", updated);

      emit("cart:update", { slug, qty });

      return updated;

    } catch (error) {
      emit("cart:sync:error", error);
    } finally {
      set("ui.loading", {
        active: false,
        action: ""
      });
    }
  },

  /* ======================
     INCREASE / DECREASE (UNCHANGED)
  ====================== */

  async increase(slug) {
    const item = this.getItem(slug);
    if (!item) return;

    return this.updateQty(slug, Number(item.qty) + 1);
  },

  async decrease(slug) {
    const item = this.getItem(slug);
    if (!item) return;

    const qty = Number(item.qty) - 1;

    if (qty <= 0) {
      return this.remove(slug);
    }

    return this.updateQty(slug, qty);
  },

  /* ======================
     REMOVE
  ====================== */

  async remove(slug) {

    set("ui.loading", {
      active: true,
      action: "Removing item..."
    });

    const item = this.getItem(slug);
    if (!item) {
      set("ui.loading", { active: false, action: "" });
      return this.getItems();
    }

    try {
      if (this.isLoggedIn()) {
        await CartService.remove(getProductId(item));
        return await this.sync();
      }

      const updated = this.getItems().filter(
        i => i.slug !== slug
      );

      set("cart.items", updated);

      emit("cart:remove", slug);

      return updated;

    } catch (error) {
      emit("cart:sync:error", error);
    } finally {
      set("ui.loading", {
        active: false,
        action: ""
      });
    }
  },

  /* ======================
     CLEAR
  ====================== */

  async clear() {

    set("ui.loading", {
      active: true,
      action: "Clearing cart..."
    });

    try {
      if (this.isLoggedIn()) {
        await CartService.clear();
      }

      set("cart.items", []);
      emit("cart:clear");

    } catch (error) {
      emit("cart:sync:error", error);
    } finally {
      set("ui.loading", {
        active: false,
        action: ""
      });
    }
  },

  /* ======================
     MERGE GUEST CART
  ====================== */

  async mergeGuestCart() {

    set("ui.loading", {
      active: true,
      action: "Syncing cart..."
    });

    try {
      if (!this.isLoggedIn()) {
        return;
      }

      const items = this.getItems();

      for (const item of items) {
        await CartService.add(
          getProductId(item),
          item.qty || 1
        );
      }

      return await this.sync();

    } catch (error) {
      emit("cart:sync:error", error);
    } finally {
      set("ui.loading", {
        active: false,
        action: ""
      });
    }
  }
};