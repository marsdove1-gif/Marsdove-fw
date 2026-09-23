import Div from "../Div.js";

export default function FormFeedback({ type = "", message = "", title = "", className = "" } = {}) {
  if (!message && !title) return Div({ className: `form-feedback ${className}`.trim(), hidden: true });
  return Div({ className: `form-feedback ${type} ${className}`.trim(), role: type === "error" ? "alert" : "status" }, message || title);
}
