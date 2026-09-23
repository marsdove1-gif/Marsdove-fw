import Div from "../Div.js";
import Paragraph from "../typography/Paragraph.js";
import Logo from "../Logo.js";

import FooterLinks from "./FooterLinks.js";
import FooterContact from "./FooterContact.js";
import {styleCom} from '../.././helpers/styleCom.js';

styleCom("/styles/footer.css")
export default function Footer() {
  return Div(
    { className: "site-footer" },

    Div(
      { className: "footer-brand" },

      Logo({
        size: "1.8rem",
        textSize: 4,
        className: "footer-logo"
      }),

      Paragraph(
        {
          className: "footer-description"
        },
        "Quality handcrafted furniture for homes and offices."
      )
    ),

    Div(
      {
        className: "footer-main"
      },

      FooterLinks(),
      FooterContact()
    ),

    Div(
      {
        className: "footer-bottom"
      },

      Paragraph(
        {},
        "© 2026 Marsdove. All rights reserved."
      )
    )
  );
}