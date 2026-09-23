import Button from "./Button.js";
export default function IconButton({ icon, ...props } = {}) { return Button({ ...props, className: `icon-btn ${props.className || ""}`.trim(), ariaLabel: props.ariaLabel || props["aria-label"], children: [icon] }); }
