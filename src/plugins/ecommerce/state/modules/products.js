import { get, set } from "../helpers.js";

import { productService } from "../../../../services/product.service.js";
import { ui } from "./ui.js";
import { loading } from "./loading.js";

/* ======================
   PRODUCTS STORE
====================== */

export const products = {

  /* ======================
     LOAD ALL PRODUCTS
  ====================== */

  async fetchAll(query = {}) {

    loading.init("products.fetchAll", "Loading products...");

    set("ui.error", null);

    try {

      const response =
        await productService.getAll(query);

      const items =
        response?.data?.data ??
        response?.data ??
        [];

      set("products.items", items);

      return items;

    } catch (error) {

      const message =
        error?.message || "Failed to load products";

      set("ui.error", message);
      set("products.error", message);

      ui.error(message);

      return [];

    } finally {

      loading.done("products.fetchAll");

    }
  },

  /* ======================
     LOAD SINGLE PRODUCT
     (FIXED: now page-level INIT like fetchAll)
  ====================== */

  async fetchOne(idOrSlug) {

    const key = `products.fetchOne.${idOrSlug}`;

    // 🔥 same philosophy as fetchAll (page-level lifecycle)
    loading.init(key, "Loading product...");

    set("products.error", null);

    try {

      const response =
        await productService.getById(idOrSlug);

      const product =
        response?.data?.data ??
        response?.data ??
        null;

      set("products.current", product);

      return product;

    } catch (error) {

      const message =
        error?.message || "Failed to load product";

      set("products.error", message);

      ui.error(message);

      return null;

    } finally {

      loading.done(key);
    }
  },

  /* ======================
     CREATE PRODUCT
  ====================== */

  async create(data) {

    const key = "products.create";

    loading.start(key, "Creating product...");

    try {

      const response =
        await productService.create(data);

      await this.fetchAll();

      ui.success(
        response?.message ||
        "Product created successfully"
      );

      return response;

    } catch (error) {

      const message =
        error?.message || "Failed to create product";

      set("products.error", message);

      ui.error(message);

      throw error;

    } finally {

      loading.stop(key);

    }
  },

  /* ======================
     UPDATE PRODUCT
  ====================== */

  async update(id, data) {

    const key = `products.update.${id}`;

    loading.start(key, "Updating product...");

    try {

      const response =
        await productService.update(id, data);

      await this.fetchAll();

      ui.success(
        response?.message ||
        "Product updated successfully"
      );

      return response;

    } catch (error) {

      const message =
        error?.message || "Failed to update product";

      set("products.error", message);

      ui.error(message);

      throw error;

    } finally {

      loading.stop(key);

    }
  },

  /* ======================
     DELETE PRODUCT
  ====================== */

  async remove(id) {

    const key = `products.remove.${id}`;

    loading.start(key, "Deleting product...");

    try {

      await productService.remove(id);

      const items =
        get("products.items") || [];

      set(
        "products.items",
        items.filter(product => product._id !== id)
      );

      set("products.error", null);

      ui.success("Product deleted successfully");

    } catch (error) {

      const message =
        error?.message || "Failed to delete product";

      set("products.error", message);

      ui.error(message);

      throw error;

    } finally {

      loading.stop(key);
    }
  }
};