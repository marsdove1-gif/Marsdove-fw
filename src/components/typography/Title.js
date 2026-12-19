import { _$ } from "../../utils/dom.js";
export default function Title({ level = 2, className = "", ...props } = {}, ...children) {
  return _$(`h${level}`, { className: `title title-${level} ${className}`.trim(), ...props }, ...children);
}
