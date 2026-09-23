import Overlay from "./Overlay.js";
import Div from "../Div.js";

export default function Drawer(
  props = {},
  ...children
) {
  
  const {
    open = false,
      onClose,
      className = ""
  } = props;
  
  return Overlay(
    {
      open,
      onClose,
      
      className: `
        drawer-overlay
        ${className}
      `.trim()
    },
    
    Div(
      {
        className: "drawer"
      },
      
      ...children
    )
  );
}