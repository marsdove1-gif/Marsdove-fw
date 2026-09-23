import Button from "./Button.js";
export default function LinkButton({ href = "#", ...props } = {}, ...children) { return Button({ ...props, tag: "a", href, variant: props.variant || "link" }, ...children); }
