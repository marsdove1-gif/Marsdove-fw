import Card from "./Card.js";
import Div from "../Div.js";
import Img from "../Img.js";

import Title from "../typography/Title.js";
import Paragraph from "../typography/Paragraph.js";

export default function ProfileCard({
  image = "",
  name = "",
  role = "",
  bio = "",
  className = ""
} = {}) {
  return Card(
    {
      className: `
        profile-card
        ${className}
      `.trim()
    },

    Img({
      src: image,
      className: "profile-image"
    }),

    Div(
      {
        className: "profile-content"
      },

      Title(
        {
          level: 4,
          className: "profile-name"
        },
        name
      ),

      role &&
        Paragraph(
          {
            className: "profile-role"
          },
          role
        ),

      bio &&
        Paragraph(
          {
            className: "profile-bio"
          },
          bio
        )
    )
  );
}