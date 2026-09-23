import Button from "./Button.js";
import Icon from "../icons/Icon.js";
export default function BackButton({ onClick = () => history.back(), children = "Back", ...props } = {}) {
  return Button({ ...props, variant: props.variant || "ghost", onClick }, Icon({ name: "arrow-left" }), children);
}
