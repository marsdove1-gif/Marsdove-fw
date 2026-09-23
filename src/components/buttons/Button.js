import { _$ } from "../helpers/dom.js";

/**
 * Base button primitive.
 * Variants and sizes are CSS contracts; behavior is entirely prop-driven.
 */
export default function Button({
  tag = "button",
  variant = "default",
  size = "md",
  className = "",
  onClick,
  type = "button",
  disabled = false,
  loading = false,
  block = false,
  ariaLabel,
  href,
  icon,
  children = [],
  ...props
} = {}, ...rest) {
  const classes = [
    "btn",
    variant !== "default" && `btn-${variant}`,
    size !== "md" && `btn-${size}`,
    block && "btn-block",
    loading && "is-loading",
    disabled && "is-disabled",
    className
  ].filter(Boolean).join(" ");

  return _$(tag, {
    ...(tag === "button" ? { type } : {}),
    ...(tag === "a" && href ? { href } : {}),
    disabled: tag === "button" ? (disabled || loading) : undefined,
    "aria-disabled": disabled || loading ? "true" : undefined,
    "aria-label": ariaLabel,
    className: classes,
    onClick,
    ...props
  }, icon, ...children, ...rest);
}
