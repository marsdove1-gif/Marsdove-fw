import { _$ } from "./helpers/dom.js";
export default function Span({ className = "", text = undefined, ...props } = {}, ...children) {
  return _$("span", { className, ...props }, text ?? children);
}
