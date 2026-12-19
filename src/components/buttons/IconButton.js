import Button from "./Button.js";
import Icon from "../icons/Icon.js";

export default function IconButton({ icon, children, ...props } = {}) {
  return Button({ "aria-label": props["aria-label"] || props.ariaLabel, ...props }, Icon({ name: icon }), children);
}
