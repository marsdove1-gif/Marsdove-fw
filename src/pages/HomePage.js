import Page from "../components/page/Page.js";
import Div from "../components/Div.js";

import HomePageHero from "../components/heros/HomePageHero.js";
import CategoryCard from "../components/card/CategoryCard.js";

import Feature from "../components/feature/Feature.js";

import Slider from "../components/slider/Slider.js";

import OurValue
from "../components/brands/OurValue.js";

import WhyUs
from "../components/about-us/WhyUs.js";

import ProductGrid
from "../plugins/ecommerce/EcommerceProductGrid.js";
import Card from "../components/card/Card.js"
import RecentlyViewed
from "../components/recentlyViewed/RecentlyViewed.js";

import { reactive }
from "../helpers/reactive.js";

export default function HomePage() {

  return reactive(
    "products.items",

    (items = []) => {

      /* =========================
         FEATURED PRODUCTS
      ========================= */

      const featured =
        items
          .filter(
            product =>
              product.featured
          )
          .slice(0, 8);

      const displayProducts =
        featured.length
          ? featured
          : items.slice(0, 8);

      /* =========================
         NEW ARRIVALS
      ========================= */

      const featuredIds =
        new Set(
          displayProducts.map(
            product =>
              product._id
          )
        );

      const newArrivals =
        [...items]
          .sort(
            (a, b) =>
              new Date(
                b.createdAt
              ) -
              new Date(
                a.createdAt
              )
          )
          .filter(
            product =>
              !featuredIds.has(
                product._id
              )
          )
          .slice(0, 8);

      /* =========================
         CATEGORIES
      ========================= */

      const categories = {};

      items.forEach(
        product => {

          const category =
            product.category ||
            "Furniture";

          if (
            !categories[
              category
            ]
          ) {

            categories[
              category
            ] = [];
          }

          categories[
            category
          ].push(
            product
          );
        }
      );

      return Page(
        {
          className:
            "home-page"
        },

        /* =========================
           HERO
        ========================= */

        HomePageHero() ,       /* =========================
           PROMOTIONAL SLIDER
        ========================= */

        
        /* =========================
           VALUES
        ========================= */

        //OurValue(),

        /* =========================
           RECENTLY VIEWED
        ========================= */

       // RecentlyViewed(),

        /* =========================
           CATEGORIES
        ========================= */

        Object.keys(
          categories
        ).length > 0

          ? Feature(
              {
                title:
                  "Browse Categories",

                href:
                  "/shop"
              },

              Div(
                {
                  className:
                    "category-grid"
                },

                ...Object.entries(
                  categories
                )
                  .slice(0, 6)
                  .map(
                    ([
                      name,
                      products
                    ]) =>

                      CategoryCard({
                        name,

                        image:
                          products?.[0]
                            ?.images?.[0] ||
                          "/placeholder.jpg",

                        href:
                          `/shop?category=${encodeURIComponent(
                            name
                          )}`
                      })
                  )
              )
            )

          : null,

        /* =========================
           FEATURED PRODUCTS
        ========================= */

        Feature(
          {
            title:
              "Featured Products",

            href:
              "/shop"
          },

          ProductGrid(
            displayProducts
          )
        ),

        /* =========================
           NEW ARRIVALS
        ========================= */

        newArrivals.length > 0

          ? Feature(
              {
                title:
                  "New Arrivals",

                href:
                  "/shop"
              },

              ProductGrid(
                newArrivals
              )
            )

          : null,

        /* =========================
           WHY US
        ========================= */

        WhyUs()
      );
    }
  );
}