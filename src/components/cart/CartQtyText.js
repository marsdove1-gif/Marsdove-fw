import Text from "../typography/Text.js";
import { reactive } from "../../helpers/reactive.js";
import { cart } from "../../plugins/ecommerce/state/modules/cart.js";

export default function CartQtyText({
  slug
}) {
  return reactive("cart.items", () => {
    const item = cart.getItem(
      slug
    );

    return Text(
      { className: "quantity-text" },
      item?.qty || 0
    );
  });
}