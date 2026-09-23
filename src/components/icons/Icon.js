import Span from "../Span.js";

export default function Icon({
  name = "",
  type = "solid",
  size = "",
  className = "",
  onClick
} = {}) {
  return Span({
    className: `
      fa-${type}
      fa-${name}
      ${size ? `fa-${size}` : ""}
      ${className}
    `.trim(),
    onClick
  });
}