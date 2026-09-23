import Div from "../Div.js";
import Paragraph from "../typography/Paragraph.js";
import Icon from "../icons/Icon.js";
import SecondaryButton from "./SecondaryButton.js";
import PrimaryButton from "./PrimaryButton.js";
import { cart } from "../../plugins/ecommerce/state/modules/cart.js";
import { reactive } from "../../helpers/reactive.js";

export default function IncreaseButton({ slug, className = "" } = {}) {
  function increase(e) {
    e?.stopPropagation();
    cart.increase(slug);
  }

  function decrease(e) {
    e?.stopPropagation();
    cart.decrease(slug);
  }

  return reactive("cart.items", () => {
    const item = cart.getItem(slug);
    const qty = Number(item?.qty || 0);

    if (!qty) return null;

    return Div(
      { className: `increase-btn ${className}`.trim() },
      SecondaryButton(
        { className: "decrease-btn qty-btn", onClick: decrease, ariaLabel: "Decrease quantity" },
        Icon({ name: "minus" })
      ),
      Paragraph({ className: "quantity-text" }, qty),
      PrimaryButton(
        { className: "increase-btn-add qty-btn", onClick: increase, ariaLabel: "Increase quantity" },
        Icon({ name: "plus" })
      )
    );
  });
}
