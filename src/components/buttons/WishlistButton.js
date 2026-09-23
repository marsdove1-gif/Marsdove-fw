// components/wishlist/WishlistButton.js

import Button
from "../buttons/Button.js";

import Icon
from "../icons/Icon.js";

import {
  reactive
}
from "../../helpers/reactive.js";

import {
  wishlist
}
from "../../plugins/ecommerce/state/modules/wishlist.js";

export default function WishlistButton(
  product
) {

  return reactive(
    "wishlist.items",

    () => {

      const active =
        wishlist.has(
          product.slug
        );

      return Button(
        {
          className: `
            wishlist-btn
            ${
              active
                ? "active"
                : ""
            }
          `.trim(),

          onClick(e) {

            e.stopPropagation();

            wishlist.toggle(
              product
            );
          }
        },

        Icon({
          name: "heart",

          type: active
            ? "solid"
            : "regular"
        })
      );
    }
  );
}