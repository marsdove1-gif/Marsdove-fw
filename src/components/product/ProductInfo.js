import Div from "../Div.js";
import Text from "../typography/Text.js";
import Paragraph from "../typography/Paragraph.js"
import CartButton from "../buttons/CartButton.js";
import PriceRow from "./PriceRow.js";
import ProductMeta from "./ProductMeta.js"
import ProductDescription from './ProductDescription.js';
import ProductName from "./ProductName.js"
import {truncate} from "../.././helpers/truncate.js"
import InStock from './InStock.js';

import { cart } from "../../plugins/ecommerce/state/modules/cart.js";

export default function ProductInfo(
  product
) {
  const inStock =
    product.stock > 0;

  const price =
    product.promo &&
    product.promo < product.price
      ? product.promo
      : product.price;

  function addToCart() {
    if (!inStock) return;

    cart.add({
      slug: product.slug
    });
  }

  return Div(
    {
      className: "product-info"
    },

    /* ======================
       TITLE
    ====================== */
    ProductName(
      {
        className:
          "product-title",
          level:2
      },
      product
    ),
    
    ProductDescription({ },product),

    /* ======================
       PRICE
    ====================== */
    PriceRow({
      product,
      className:
        "product-price-block"
    }),

    /* ======================
       STOCK
    ====================== */
    InStock(product),
CartButton({
      productId:
        product.id,
      variant:
        product.variant,
      onClick: addToCart,
      disabled:
        !inStock
    }),


    /* ======================
       META DETAILS
    ====================== */
    ProductMeta(product),

    /* ======================
       SHIPPING
    ====================== */
    product.shipping?.time &&
      Text(
        {
          className:
            "product-shipping"
        },
        `Delivery: ${product.shipping.time}`
      ),

    product.shipping
      ?.freeShipping &&
      Text(
        {
          className:
            "product-free-shipping"
        },
        "✓ Free shipping available"
      ),

    /* ======================
       ACTION
    ====================== */
    
  );
}