import { _$ } from "../utils/dom.js";
export default function Section({ id = "", className = "", ...props } = {}, ...children) {
  return _$("section", { id, className, ...props }, ...children);
}
