import { _$ } from "./helpers/dom.js";
export default function Ul({ id = "", className = "", items = null, ...props } = {}, ...children) {
  const content = items ? items.map(item => _$("li", {}, item)) : children;
  return _$("ul", { id, className: `ul list ${className}`.trim(), ...props }, ...content);
}
