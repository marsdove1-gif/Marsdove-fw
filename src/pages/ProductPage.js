import { Router } from "../router/md-router.js";
import Page from "../components/page/Page.js";
import Div from "../components/Div.js";
import Ul from "../components/Ul.js";
import {
  recentlyViewed
}
from "../plugins/ecommerce/state/modules/recentlyViewed.js";

import { reactive }
from "../helpers/reactive.js";

import { auth }
from "../plugins/ecommerce/state/modules/auth.js";

import { products }
from "../plugins/ecommerce/state/modules/products.js";
import { get } from "../plugins/ecommerce/state/helpers.js";

import Feature from "../components/feature/Feature.js";

import ProductGallery
from "../components/product/ProductGallery.js";

import ProductInfo
from "../components/product/ProductInfo.js";

import ProductGrid
from "../plugins/ecommerce/EcommerceProductGrid.js";

import DetailCard
from "../components/card/DetailCard.js";

import Paragraph
from "../components/typography/Paragraph.js";

import Text
from "../components/typography/Text.js";

import PrimaryButton
from "../components/buttons/PrimaryButton.js";

import DangerButton
from "../components/buttons/DangerButton.js";

export default function ProductPage({
params = {}
}) {

const slug =
params.slug;

products.fetchOne(slug);

if (
!(get("products.items") || []).length
) {
products.fetchAll();
}

return reactive(

"products.current",  

(product) => {  

  if (!product) {  

    return Page(  
      {  
        className:  
          "product-page"  
      },  

      Div(  
        {  
          className:  
            "empty-state"  
        },  

        Text(  
          {},  
          "Loading product..."  
        )  
      )  
    );  
  }  

  const allProducts =  
    products.items || [];  
      
    
  const similarProducts =  
    getSimilarProducts(  
      allProducts,  
      product  
    );  

  const relatedProducts =  
    getRelatedProducts(  
      allProducts,  
      product  
    );  
recentlyViewed.add(
  product
);
  const isAdmin =  
    auth.isAdmin;  

  async function  
  handleDelete() {  

    const confirmed =  
      confirm(  
        "Delete this product?"  
      );  

    if (!confirmed)  
      return;  

    await products.remove(  
      product._id  
    );  

    Router.navigate(  
      "/shop"  
    );  
  }  

  function handleEdit() {
    
  Router.navigate(
    `/admin/product/${product.slug}/edit`
  );
}

  async function  
  toggleField(field) {  

    await products.update(  
      product._id,  
      {  
        [field]:  
          !product[field]  
      }  
    );  

    await products.fetchOne(  
      product.slug  
    );  
  }  

  async function  
  markSold() {  

    await products.update(  
      product._id,  
      {  
        status:  
          product.status ===  
          "sold"  
            ? "in-stock"  
            : "sold"  
      }  
    );  

    await products.fetchOne(  
      product.slug  
    );  
  }  

  return Page(  
    {  
      className:  
        "product-page"  
    },  

    isAdmin &&  
      Feature(  
        {  
          title:  
            "Admin Controls"  
        },  

        Div(  
          {  
            className:  
              "admin-controls"  
          },  

          PrimaryButton(  
            {  
              onClick:  
                handleEdit  
            },  

            "Edit"  
          ),  

          PrimaryButton(  
            {  
              onClick:  
                markSold  
            },  

            product.status ===  
              "sold"  
              ? "Mark Available"  
              : "Mark Sold"  
          ),  

          PrimaryButton(  
            {  
              onClick: () =>  
                toggleField(  
                  "featured"  
                )  
            },  

            product.featured  
              ? "Unfeature"  
              : "Feature"  
          ),  

          PrimaryButton(  
            {  
              onClick: () =>  
                toggleField(  
                  "trending"  
                )  
            },  

            product.trending  
              ? "Remove Trending"  
              : "Make Trending"  
          ),  

          PrimaryButton(  
            {  
              onClick: () =>  
                Router.navigate(  
                  "/admin"  
                )  
            },  

            "Add Product"  
          ),  

          DangerButton(  
            {  
              onClick:  
                handleDelete  
            },  

            "Delete Product"  
          )  
        )  
      ),  

    Div(  
      {  
        className:  
          "product-main-section"  
      },  

      ProductGallery(  
        product  
      ),  

      ProductInfo(  
        product  
      )  
    ),  

    Feature(  
      {  
        title:  
          "Product Details"  
      },  

      Div(  
        {  
          className:  
            "product-details-grid"  
        },  

        DetailCard({  
          label:  
            "Brand",  

          value:  
            product.brand ||  
            "Marsdove"  
        }),  

        DetailCard({  
          label:  
            "Material",  

          value:  
            product.material  
        }),  

        DetailCard({  
          label:  
            "Color",  

          value:  
            product.color  
        }),  

        DetailCard({  
          label:  
            "Category",  

          value:  
            product.category  
        }),  

        DetailCard({  
          label:  
            "Dimensions",  

          value:  
            formatDimensions(  
              product.dimensions  
            )  
        }),  

        DetailCard({  
          label:  
            "Weight Capacity",  

          value:  
            product.weightCapacity  
        })  
      )  
    ),  

    product.features  
      ?.length > 0 &&  

      Feature(  
        {  
          title:  
            "Features"  
        },  

        Ul(  
          {  
            className:  
              "product-features-list"  
          },  

          ...product.features.map(  
            feature =>  

              Paragraph(  
                {  
                  className:  
                    "product-feature-item"  
                },  

                feature  
              )  
          )  
        )  
      ),  

    product.shipping &&  

      Feature(  
        {  
          title:  
            "Shipping Information"  
        },  

        Div(  
          {  
            className:  
              "product-details-grid"  
          },  

          DetailCard({  
            label:  
              "Delivery Time",  

            value:  
              product.shipping.time  
          }),  

          DetailCard({  
            label:  
              "Delivery Fee",  

            value:  
              product.shipping  
                .freeShipping  
                ? "Free Shipping"  
                : `₦${product.shipping.fee?.toLocaleString()}`  
          })  
        )  
      ),  

    similarProducts  
      .length > 0 &&  

      Feature(  
        {  
          title:  
            "Similar Products"  
        },  

        ProductGrid(  
          similarProducts  
        )  
      ),  

    relatedProducts  
      .length > 0 &&  

      Feature(  
        {  
          title:  
            "You May Also Like"  
        },  

        ProductGrid(  
          relatedProducts  
        )  
      )  
  );  
}

);
}

/* ======================
HELPERS
====================== */

function formatDimensions(
dimensions
) {

if (!dimensions)
return null;

return `${dimensions.width || "-"} W × ${dimensions.height || "-"} H × ${dimensions.depth || "-"} D`;
}

function getSimilarProducts(
products,
product
) {

return products
.filter(
item =>

item._id !==  
      product._id &&  

    item.subCategory ===  
      product.subCategory  
)  
.slice(0, 4);

}

function getRelatedProducts(
products,
product
) {

return products
.filter(
item =>

item._id !==  
      product._id &&  

    (  
      item.category ===  
        product.category ||  

      item.tags?.some(  
        tag =>  
          product.tags?.includes(  
            tag  
          )  
      )  
    )  
)  
.slice(0, 4);

}

