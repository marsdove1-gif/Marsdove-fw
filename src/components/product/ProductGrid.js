import Div from "../Div.js";
import ProductCard from "./ProductCard.js";

export default function ProductGrid(items = [], {
  className = "",
  renderItem = item => ProductCard({ product: item }),
  empty = null
} = {}) {
  const children = items.length ? items.map((item, index) => renderItem(item, index)) : (empty ? [empty] : []);
  return Div({ className: `product-grid ${className}`.trim() }, ...children);
}
