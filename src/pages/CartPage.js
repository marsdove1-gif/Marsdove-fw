import Div from "../components/Div.js";
import Page from "../components/page/Page.js";
import { cart } from "../plugins/ecommerce/state/modules/cart.js";
import {reactive} from '../helpers/reactive.js';
import CartList from "../components/cart/CartList.js";
import CartSummary from "../components/cart/CartSummary.js";

export default function CartPage() {
  return reactive("cart.items",(item) =>{
    
   return Page(
    {
      title: !cart.isEmpty()?  "Your Cart" : null,
      subtitle: "Review items before checkout",
      className: "cart-page",
      showHeader: !cart.isEmpty()
    },

    Div(
      { className: "cart-content" },
      CartList(),
      CartSummary()
    )
  );
    
    
    
  })
}