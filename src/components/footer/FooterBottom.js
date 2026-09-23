import Div from "../Div.js";
import Paragraph from "../typography/Paragraph.js";

export default function FooterBottom() {
  return Div(
    { className: "footer-bottom" },

    Paragraph(
      {},
      "© 2026 Marsdove. All rights reserved."
    )
  );
}