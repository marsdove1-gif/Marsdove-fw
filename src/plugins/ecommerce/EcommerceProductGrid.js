import ProductGrid from "../../components/product/ProductGrid.js";
import EcommerceProductCard from "./EcommerceProductCard.js";

export default function EcommerceProductGrid(items = [], options = {}) {
  return ProductGrid(items, {
    ...options,
    renderItem: (item, index) => options.renderItem?.(item, index) || EcommerceProductCard(item, options.cardOptions)
  });
}
