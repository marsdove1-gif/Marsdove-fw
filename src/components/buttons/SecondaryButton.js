import Button from "./Button.js";
export default function SecondaryButton(props = {}, ...children) { return Button({ ...props, variant: "secondary" }, ...children); }
