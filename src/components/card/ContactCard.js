import Card from "./Card.js";
import Div from "../Div.js";
import Icon from "../icons/Icon.js";
import A from "../A.js";

import Paragraph from "../typography/Paragraph.js";
import Title from "../typography/Title.js";

export default function ContactCard({
  icon = "",
  iconType = "solid",
  title = "",
  value = "",
  className = "",
  onClick = null,
  href = ""
} = {}) {
  const card = Card(
    {
      className: `
        contact-card
        ${href || onClick ? "clickable" : ""}
        ${className}
      `.trim(),
      onClick: href ? null : onClick
    },

    Div(
      {
        className: "contact-card-icon-wrap"
      },

      Icon({
        name: icon,
        type: iconType,
        className: "contact-card-icon"
      })
    ),

    Div(
      {
        className: "contact-card-content"
      },

      Title(
        {
          level: 4,
          className: "contact-card-title"
        },
        title
      ),

      Paragraph(
        {
          className: "contact-card-value"
        },
        value
      )
    )
  );

  if (href) {
    return A(
      {
        href,
        className: "contact-card-link"
      },
      card
    );
  }

  return card;
}