import Button from "../buttons/Button.js";
import { cart } from "../../plugins/ecommerce/state/modules/cart.js";
import Icon from ".././icons/Icon.js"
    

export default function CartRemoveButton({
  slug
}) {
  function remove(e) {
    e?.stopPropagation();
    cart.remove(slug);
  }

  return Button(
    {
      className: "remove-icon",
      onClick: remove,
      
    },
   "Remove "
  );
}