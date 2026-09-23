import Page from "../components/page/Page.js";
import Feature from "../components/feature/Feature.js";
import ProductGrid from "../plugins/ecommerce/EcommerceProductGrid.js";
import { get } from "../plugins/ecommerce/state/helpers.js";


import GhostButton from "../components/buttons/GhostButton.js";
import ShopControl from "../components/shop/ShopControl.js";

import { products }
  from "../plugins/ecommerce/state/modules/products.js";

import { rankProducts }
  from "../helpers/ranking/rankProducts.js";

import { filterProducts }
  from "../helpers/productFilters.js";

import { groupProducts }
  from "../helpers/groupProduct.js";

export default function ShopPage({
  query = {}
}) {

  const items = get("products.items") || [];

  let result =
    rankProducts(items);

  result =
    filterProducts(
      result,
      query
    );

  const featured =
    result.filter(
      product =>
        product.featured
    );
    

  const trending =
    result.filter(
      product =>
        product.trending
    );
    
  const hasItems = (items) => items.length > 0

  const categories =
    groupProducts(
      result,
      "category"
    );

  return Page(
    {
      className:
        "shop-page"
    },

    ShopControl({
      query
    }),

    /* ======================
       FEATURED
    ====================== */

    hasItems(featured) && 
    Feature(
      {
        title:
          "Featured",

        action:
          GhostButton(
            {
              className:
                "action-btn btn-sm"
            },

            "See all"
          )
      },

      ProductGrid(
        featured.slice(0, 4)
      )
    ),

    
    /* ======================
       TRENDING
    ====================== */
hasItems(trending) && 
    Feature(
      {
        title:
          "Trending",

        action:
          GhostButton(
            {
              className:
                "action-btn btn-sm"
            },

            "See all"
          )
      },

      ProductGrid(
        trending.slice(0, 4)
      )
    ),

    /* ======================
       CATEGORIES
    ====================== */

    ...Object.entries(
      categories
    ).map(
      ([name, items]) =>

        Feature(
          {
            title:
              name
                .charAt(0)
                .toUpperCase() +
              name.slice(1),

            action:
              GhostButton(
                {
                  className:
                    "action-btn btn-sm"
                },

                "See all"
              )
          },

          ProductGrid(
            items.slice(0, 4)
          )
        )
    )
  );
}