import Div from "../../Div.js";
import { _$ } from "../../../utils/dom.js";

export default function FileInput({
  multiple = false,
  accept = "image/*",
  className = "",
  onChange
}) {
  function handleChange(e) {
    const files = Array.from(
      e.target.files || []
    );
    
    onChange?.(files);
  }
  
  return Div(
    {
      className: "file-input-wrapper"
    },
    
    _$("input", {
      type: "file",
      className: `file-input ${className}`,
      multiple,
      accept,
      onChange: handleChange
    })
  );
}