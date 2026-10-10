// /src/services/wishlist.service.js

import { apiClient }
  from "./api.client.js";

export const WishlistService = {

  /* ======================
     GET WISHLIST
  ====================== */

  get() {
    return apiClient.get(
      "/api/wishlist"
    );
  },

  /* ======================
     TOGGLE ITEM
  ====================== */

  toggle(productId) {

    return apiClient.post(
      `/api/wishlist/${encodeURIComponent(productId)}`
    );
  },

  /* ======================
     ADD
     Alias of toggle
  ====================== */

  add(productId) {

    return this.toggle(
      productId
    );
  },

  /* ======================
     REMOVE
     Alias of toggle
  ====================== */

  remove(productId) {

    return this.toggle(
      productId
    );
  },

  /* ======================
     CLEAR
  ====================== */

  clear() {

    return apiClient.delete(
      "/api/wishlist"
    );
  }
};