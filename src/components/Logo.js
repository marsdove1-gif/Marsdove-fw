import Img from "./Img.js";
import Div from "./Div.js";
import Title from "./typography/Title.js";
import A from "./A.js";

export default function Logo({
  name = "",
  src = "",
  href = "/",
  size = "1.8rem",
  textSize = 3,
  showName = true,
  className = "",
  alt = ""
} = {}) {
  const content = Div({ className: `logo-con brand ${className}`.trim() },
    src && Img({ src, alt: alt || name, style: { width: size, height: size } }),
    showName && name && Title({ level: textSize, className: "logo-name" }, name)
  );

  return href ? A({ href, className: "logo-link", "aria-label": name || "Home" }, content) : content;
}
