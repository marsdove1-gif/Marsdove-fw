import { _$ } from "../../utils/dom.js";

export default function List(props = {}, ...items) {
  const {
    tag = "ul",
      className = "",
      variant = "default"
  } = props;
  
  return _$(
    tag,
    {
      className: `list list--${variant} ${className}`.trim()
    },
    ...items
  );
}