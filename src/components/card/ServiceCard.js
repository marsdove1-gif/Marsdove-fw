import Card from "./Card.js";
import Div from "../Div.js";
import Icon from "../icons/Icon.js";

import Title from "../typography/Title.js";
import Paragraph from "../typography/Paragraph.js";

export default function ServiceCard({
  icon = "",
  iconType = "solid",
  title = "",
  description = "",
  className = ""
} = {}) {
  return Card(
    {
      className: `
        service-card
        ${className}
      `.trim()
    },

    Div(
      {
        className: "service-card-icon-wrap"
      },

      Icon({
        name: icon,
        type: iconType,
        className: "service-card-icon"
      })
    ),

    Div(
      {
        className: "service-card-content"
      },

      Title(
        {
          level: 4,
          className: "service-card-title"
        },
        title
      ),

      Paragraph(
        {
          className: "service-card-description"
        },
        description
      )
    )
  );
}