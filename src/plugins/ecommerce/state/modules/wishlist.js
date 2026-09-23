import { get, set } from "../helpers.js";
import { WishlistService } from "../../../../services/wishlist.service.js";

const KEY = "wishlist.items";

export const wishlist = {

  getItems() {
    return get(KEY) || [];
  },

  has(slug) {
    return this.getItems().some(
      item => item.slug === slug
    );
  },

  count() {
    return this.getItems().length;
  },

  async load() {

    const response =
      await WishlistService.get();

    const items =
      response?.data?.items || [];

    set(KEY, items);

    return items;
  },

  async toggle(product) {

    if (!product?._id) {
      return false;
    }

    const response =
      await WishlistService.toggle(
        product._id
      );

    const items =
      response?.data?.items || [];
    
    set(KEY, items);

    return items.some(
      item =>
        item.slug === product.slug
    );
  },

  async add(product) {

    return this.toggle(product);
  },

  async remove(product) {

    return this.toggle(product);
  },

  async clear() {

    await WishlistService.clear();

    set(KEY, []);
  }
};