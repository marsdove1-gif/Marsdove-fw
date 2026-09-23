import Div from "../Div.js";
import Img from "../Img.js";
import Title from "../typography/Title.js";

export default function CategoryCard({
  name = "",
  image = "",
  href = "",
  onClick = null,
  className = ""
} = {}) {
  const activate = event => onClick?.(event, { name, image, href });
  const content = Div({ className: `category-card ${className}`.trim(), onClick: activate },
    image && Img({ src: image, className: "category-image", alt: name }),
    Div({ className: "category-overlay" }, Title({ level: 4, className: "category-label" }, name))
  );

  if (!href) return content;
  const link = document.createElement("a");
  link.href = href;
  link.className = "category-card-link";
  link.appendChild(content);
  return link;
}
