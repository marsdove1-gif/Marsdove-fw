// pages/WishlistPage.js

import Div from "../components/Div.js";

import ProductGrid
from "../plugins/ecommerce/EcommerceProductGrid.js";

import { reactive }
from "../helpers/reactive.js";

import { wishlist }
from "../plugins/ecommerce/state/modules/wishlist.js";

export default function WishlistPage() {

  return reactive(
    "wishlist.items",

    () => {

      const products =
        wishlist.getItems();

      if (
        !products.length
      ) {

        return Div(
          {
            className:
              "empty-state"
          },

          "No saved products yet."
        );
      }

      return ProductGrid(
        products
      );
    }
  );
}