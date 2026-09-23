import { Router } from "../../router/md-router.js";
import Div from "../Div.js";
import Title from "../typography/Title.js";
import EmptyState from '../common/EmptyState.js';
import Paragraph from "../typography/Paragraph.js";
import PrimaryButton from "../buttons/PrimaryButton.js";

export default function CartEmpty() {
  return EmptyState({
    title:"Your cart is empty",
    className: "cart-empty" ,
    subtitle:"No stress, your future best picks are waiting.",
    icon:"shopping-cart",
    action: PrimaryButton(
      {
        className: "btn-primary",
        onClick: () => Router.navigate("/shop")
      },
      "Start Shopping"
    )
  })
  
  
  
  
    
  
}