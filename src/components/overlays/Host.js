import Div from "../Div.js";

export default function Host({ active = null, className = "", onClose = null } = {}) {
  if (!active) return Div({ className: `md-overlay-host ${className}`.trim(), hidden: true });
  const dismiss = () => {
    if (active.dismissable !== false) { active.onClose?.(); onClose?.(active); }
  };
  return Div({ className: `md-overlay-host ${className}`.trim() },
    Div({ className: "md-overlay-backdrop", onClick: dismiss }),
    Div({ className: "md-overlay-content", role: "dialog", "aria-modal": "true" }, active.content)
  );
}
