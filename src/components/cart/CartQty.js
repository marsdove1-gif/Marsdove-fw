import Div from "../Div.js";
import Button from "../buttons/Button.js"
import Icon from "../icons/Icon.js";
import SecondaryButton from "../buttons/SecondaryButton.js";

import PrimaryButton from "../buttons/PrimaryButton.js";
import { cart } from "../../plugins/ecommerce/state/modules/cart.js";
import CartQtyText from "./CartQtyText.js";



export default function CartQty({
  slug,
  className = ""
}) {
  function increase(e) {
    e?.stopPropagation();
    cart.increase(slug);
  }

  function decrease(e) {
    e?.stopPropagation();
    cart.decrease(slug);
  
  }

  return Div(
    { className: "qty-controls " + className },

    SecondaryButton(
      { className: "qty-btn", onClick: decrease },
      Icon({name:"minus "})
    ),

    CartQtyText({
      slug
    }),

    PrimaryButton(
      { className: "qty-btn", onClick: increase },
      Icon({name:"plus "})
    )
  );
}