import { _$ } from "../helpers/dom.js";
export default function Text({ className = "text", ...props } = {}, ...children) {
  return _$("span", { className, ...props }, ...children);
}
