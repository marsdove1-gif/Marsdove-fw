import Div from "../Div.js";
import Link from "../Link.js";
import Paragraph from "../typography/Paragraph.js";
import {auth} from "../../plugins/ecommerce/state/modules/auth.js";

export default function FooterLinks() {
  return Div(
    { className: "footer-links" },

    Paragraph(
      { className: "footer-links-title" },
      "Quick Links"
    ),

    Link(
      {
        href: "/",
        className: "footer-link"
      },
      "Home"
    ),

    Link(
      {
        href: "/admin",
        className: "footer-link"
      },
      "Shop"
    ),

    Link(
      {
        href: "/wishlist",
        className: "footer-link"
      },
      "Cart"
    ),

    
    Link(
      {
        href: "/about",
        className: "footer-link",
        onClick:()=>auth.logout()
      },
      "About Us"
    )
  );
}