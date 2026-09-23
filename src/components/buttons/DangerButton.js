import Button from "./Button.js";
export default function DangerButton(props = {}, ...children) { return Button({ ...props, variant: "danger" }, ...children); }
