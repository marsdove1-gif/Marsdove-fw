import Div from "../Div.js";
import Paragraph from "../typography/Paragraph.js";
import Icon from "../icons/Icon.js";

function ContactItem({
  icon = "",
  label = "",
  type = "solid",
  value = ""
} = {}) {
  return Div(
    { className: "footer-contact-item" },

    Icon({
      name: icon,
      type,
      className: "footer-contact-icon"
    }),

    Div(
      { className: "footer-contact-text" },

      Paragraph(
        { className: "footer-contact-label" },
        label
      ),

      Paragraph(
        { className: "footer-contact-value" },
        value
      )
    )
  );
}

export default function FooterContact() {
  return Div(
    { className: "footer-contact" },

    ContactItem({
      icon: "whatsapp",
      label: "WhatsApp",
      type: "brands",
      value: "+234 91 221 541 45"
    }),

    ContactItem({
      icon: "envelope",
      label: "Email",
      type: "solid",
      value: "marsdove1@gmail.com"
    }),

    ContactItem({
      icon: "truck",
      label: "Delivery",
      type: "solid",
      value: "Available across Nigeria"
    })
  );
}