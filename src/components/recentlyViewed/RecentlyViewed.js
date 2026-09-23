// components/recentlyViewed/RecentlyViewed.js

import Div from "../Div.js";

import ProductCard
from "../../plugins/ecommerce/EcommerceProductCard.js";

import { reactive }
from "../../helpers/reactive.js";

export default function
RecentlyViewed() {

  return reactive(
    "recentlyViewed.items",

    (items = []) => {

      if (!items.length) {
        return null;
      }

      return Div(
        {
          className:
            "recently-viewed"
        },

        Div(
          {
            className:
              "section-title"
          },

          "Recently Viewed"
        ),

        Div(
          {
            className:
              "product-grid"
          },

          ...items.map(
            product =>
              ProductCard(
                product
              )
          )
        )
      );
    }
  );
}