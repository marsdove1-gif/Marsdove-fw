// store/modules/recentlyViewed.js

import { get, set } from "../helpers.js";

const KEY = "recentlyViewed";

function load() {
  if (typeof localStorage === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(KEY) || "[]") || []; }
  catch { return []; }
}

function save(items) {
  if (typeof localStorage !== "undefined") {
    localStorage.setItem(KEY, JSON.stringify(items));
  }

  set(
    "recentlyViewed.items",
    items
  );
}

set(
  "recentlyViewed.items",
  load()
);

export const recentlyViewed = {

  getItems() {
    return (
      get(
        "recentlyViewed.items"
      ) || []
    );
  },

  add(product) {

    if (!product?.slug) {
      return;
    }

    let items =
      this.getItems();

    items =
      items.filter(
        item =>
          item.slug !==
          product.slug
      );

    items.unshift(product);

    items =
      items.slice(0, 20);

    save(items);
  },

  clear() {
    save([]);
  }
};