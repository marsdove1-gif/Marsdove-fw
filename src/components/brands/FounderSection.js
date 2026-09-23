import Div from "../Div.js";
import Img from "../Img.js";

import ProfileName from "../typography/ProfileName.js";
import Paragraph from "../typography/Paragraph.js";

export default function FounderSection({
  image = "",
  name = "Mecus ventures",
  role = "",
  story = "",
  className = ""
} = {}) {
  return Div(
    {
      className: `
        founder-section
        ${className}
      `.trim()
    },

    Img({
      src: image,
      className: "founder-image"
    }),

    Div(
      {
        className: "founder-content"
      },

      ProfileName({
        text: name,
        level: 3
      }),

      Paragraph(
        {
          className: "founder-role"
        },
        role
      ),

      Paragraph(
        {
          className: "founder-story"
        },
        story
      )
    )
  );
}