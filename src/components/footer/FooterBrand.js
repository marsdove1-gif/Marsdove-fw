import Div from "../Div.js";
import Paragraph from "../typography/Paragraph.js";
import Logo from "../Logo.js";

export default function FooterBrand() {
  return Div(
    { className: "footer-brand" },

    Logo(),

    Paragraph(
      {},
      "Quality furniture made for Nigerian homes and offices."
    )
  );
}