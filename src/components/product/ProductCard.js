import Div from "../Div.js";
import Img from "../Img.js";
import Text from "../typography/Text.js";
import Title from "../typography/Title.js";
import Card from "../card/Card.js";

/**
 * Generic product-shaped card.
 *
 * It never fetches data and never reads application state.
 * Pass a product object, presentation props, or both.
 */
export default function ProductCard({
  product = {},
  image = product.images?.[0] || product.image || "",
  title = product.name || product.title || "",
  price = product.price,
  comparePrice = product.comparePrice ?? product.oldPrice,
  badge = product.badge || null,
  overlay = null,
  href = null,
  meta = null,
  actions = null,
  footer = null,
  imageAlt = title,
  className = "",
  onClick = null,
  navigate = null,
  children = []
} = {}) {
  const activate = event => {
    if (href && event.target.closest("button,a")) return;
    onClick?.(event, product);
    if (href && !event.defaultPrevented) {
      if (typeof navigate === "function") navigate(href, product);
      else if (typeof window !== "undefined") window.location.href = href;
    }
  };

  return Card({
    className: `product-card ${className}`.trim(),
    onClick: onClick || href ? activate : undefined,
    role: onClick || href ? "button" : undefined,
    tabindex: onClick || href ? "0" : undefined
  },
    Div({ className: "product-image-wrap" },
      image && Img({ src: image, alt: imageAlt, className: "product-img" }),
      badge && Div({ className: "product-badge" }, badge),
      overlay
    ),

    Card.Body({ className: "product-card-body" },
      title && Title({ level: 3, className: "product-card-title" }, title),
      price != null && Div({ className: "product-price" },
        Text({ className: "price" }, formatPrice(price)),
        comparePrice != null && Text({ className: "old-price" }, formatPrice(comparePrice))
      ),
      meta,
      ...[].concat(children || [])
    ),

    (actions || footer) && Card.Footer({ className: "product-card-footer" }, actions, footer)
  );
}

function formatPrice(value) {
  if (typeof value === "number") return new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(value);
  return String(value ?? "");
}
