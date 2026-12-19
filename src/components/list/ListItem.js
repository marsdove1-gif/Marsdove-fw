import { _$ } from "../../utils/dom.js";
import Div from '../Div.js';

function normalize(node) {
  if (node == null) return null;
  if (typeof node === "function") return node();
  return node;
}

export default function ListItem(props = {}) {
  const {
    tag = "li",
    className = "",

    start = null,
    content = null,
    end = null,

    onClick,
    selected = false,
    disabled = false,

    role = "listitem",

    attributes = {}
  } = props;

  return _$(
    tag,
    {
      role,

      className: `
        list-item
        ${selected ? "is-selected" : ""}
        ${disabled ? "is-disabled" : ""}
        ${className}
      `.trim(),

      onClick: disabled ? undefined : onClick,

      ...attributes
    },

    start &&
      Div({ className: "list-item-start" },
        normalize(start)
      ),

    content &&
      Div(
        { className: "list-item-content" },
        normalize(content)
      ),

    end &&
      Div(
        
        { className: "list-item-end" },
        normalize(end)
      )
  );
}