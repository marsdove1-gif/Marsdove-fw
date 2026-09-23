import Button from "./Button.js";
export default function GhostButton(props = {}, ...children) { return Button({ ...props, variant: "ghost" }, ...children); }
