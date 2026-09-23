import Button from "./Button.js";
export default function PrimaryButton(props = {}, ...children) { return Button({ ...props, variant: "primary" }, ...children); }
