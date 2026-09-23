import Div from "../Div.js";
import Img from "../Img.js";

export default function PageLoader({ active = false, action = "Loading...", logo = "", className = "" } = {}) {
  if (!active) return document.createComment("page-loader-inactive");
  return Div({ className: `page-loader ${className}`.trim(), "data-state": "active", role: "status", "aria-live": "polite" },
    logo && Img({ src: logo, alt: "", className: "page-loader-logo" }),
    Div({ className: "page-loader-text" }, action)
  );
}
