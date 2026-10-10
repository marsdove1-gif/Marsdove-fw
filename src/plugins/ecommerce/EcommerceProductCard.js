import Div from "../../components/Div.js";
import Text from "../../components/typography/Text.js";
import PrimaryButton from "../../components/buttons/PrimaryButton.js";
import SecondaryButton from "../../components/buttons/SecondaryButton.js";
import Icon from "../../components/icons/Icon.js";
import ProductCard from "../../components/product/ProductCard.js";
import CartQty from "../../components/cart/CartQty.js";
import WishlistButton from "../../components/buttons/WishlistButton.js";
import { cart } from "./state/modules/cart.js";
import { reactive } from "../../framework/reactive.js";

export default function EcommerceProductCard(product = {}, options = {}) {
  return reactive("cart.items", () => {
    const slug = product.slug;
    const inStock = Number(product.stock || 0) > 0;
    const existing = slug ? cart.getItem(slug) : null;

    const open = event => {
      event?.stopPropagation();
      options.onOpen?.(product);
      if (!options.onOpen && slug && window.router) window.router.navigate(options.href || `/product/${slug}`);
    };

    const add = event => {
      event?.stopPropagation();
      if (inStock) cart.add(product);
      options.onAdd?.(product);
    };

    const buy = event => {
      event?.stopPropagation();
      if (!inStock) return;
      cart.add(product);
      options.onBuy?.(product);
    };

    const actions = !inStock ? Text({ className: "product-stock-status text-danger" }, "Out of stock") : existing
      ? Div({ className: "product-actions product-in-cart-actions" },
          SecondaryButton({ onClick: open, className: "btn-sm" }, Icon({ name: "arrow-right" }), "View"),
          CartQty({ slug, compact: true })
        )
      : Div({ className: "product-actions product-not-in-cart-actions" },
          PrimaryButton({ onClick: buy }, Icon({ name: "shopping-bag" }), "Order"),
          SecondaryButton({ onClick: add }, Icon({ name: "shopping-cart" }), "Add to Cart")
        );

    return ProductCard({
      product,
      href: options.href || null,
      onClick: open,
      badge: product.badge || (product.featured ? "Featured" : null),
      overlay: WishlistButton(product),
      actions
    });
  });
}
