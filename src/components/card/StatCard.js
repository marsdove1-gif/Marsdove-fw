import Card from "./Card.js";
import Div from "../Div.js";

import Title from "../typography/Title.js";
import Paragraph from "../typography/Paragraph.js";

export default function StatCard({
  value = "",
  label = "",
  className = ""
} = {}) {
  return Card(
    {
      className: `
        stat-card
        ${className}
      `.trim()
    },

    Div(
      {
        className: "stat-card-content"
      },

      Title(
        {
          level: 3,
          className: "stat-card-value"
        },
        value
      ),

      Paragraph(
        {
          className: "stat-card-label"
        },
        label
      )
    )
  );
}