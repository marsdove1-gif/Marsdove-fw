import { _$ } from "../../utils/dom.js";

/** Native button element. Appearance is entirely controlled by the consuming app. */
export default function Button({
  tag = "button", type = "button", disabled = false, loading = false,
  href, children, ...props
} = {}, ...content) {
  const attrs = { ...props };
  if (tag === "button") {
    attrs.type = type;
    attrs.disabled = Boolean(disabled || loading);
  }
  if (tag === "a" && href != null) attrs.href = href;
  if (disabled || loading) attrs["aria-disabled"] = "true";
  return _$(tag, attrs, children, ...content);
}
