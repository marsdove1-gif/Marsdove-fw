import Div from "../Div.js";
import Link from "../Link.js";
import Paragraph from "../typography/Paragraph.js";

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
        href: "/shop",
        className: "footer-link"
      },
      "Shop"
    ),

    Link(
      {
        href: "/cart",
        className: "footer-link"
      },
      "Cart"
    ),

    
    Link(
      {
        href: "/about",
        className: "footer-link"
      },
      "About Us"
    )
  );
}