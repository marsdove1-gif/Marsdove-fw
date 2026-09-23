import Div from "../Div.js";
import CategoryCard from "../card/CategoryCard.js";
import { getCategories } from "../../data/categories/index.js";

export default function CategoryNav() {
  const categories = getCategories();

  return Div(
    { className: "flash-row category-nav" },
    ...categories.map(category =>
      CategoryCard({
        name: category.name,
        href: `/shop?category=${encodeURIComponent(category.slug)}`
      })
    )
  );
}
