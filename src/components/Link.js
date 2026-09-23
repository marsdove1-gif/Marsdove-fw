import A from "./A.js";

export default function Link(
  {
    href = "#",
    className = "",
    target = "",
    onClick = null
  } = {},
  ...children
) {
  return A(
    {
      href,
      target,
      onClick,
      className: `link ${className}`.trim()
    },
    ...children
  );
}