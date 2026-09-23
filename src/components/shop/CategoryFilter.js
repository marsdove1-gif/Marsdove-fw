import Div from "../Div.js";
import GhostButton from "../buttons/GhostButton.js";
import { updateShopQuery } from "../../helpers/UpdateShopQuery.js";
import {get} from '../../plugins/ecommerce/state/helpers.js';
import { isActive } from "../../helpers/isActive.js";

const products = get("products.items")

const categories = [
  "all",
  "living-room",
  "bedroom",
  "office",
  "dining"
];
export default function CategoryFilter({
  query = {}
}) {
  const active = query.category || "all";


  return Div(
    { className: "shop-categories" },

    ...categories.map(category =>
      GhostButton(
        {
          className: `shop-category-btn ${isActive(
            category,
            active
          )}`,
          onClick: () => {
  updateShopQuery({
    ...query,
    category:
      category === "all"
        ? ""
        : category
  });

}
        },
        category
      )
    )
  );
}