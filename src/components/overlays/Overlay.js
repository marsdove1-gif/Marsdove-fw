import Div from "../Div.js";

export default function Overlay(
  props = {},
  ...children
) {

  const {
    open = false,
    onClose,
    className = ""
  } = props;

  if (!open) return null;

  return Div(
    {
      className: `
        overlay
        ${className}
      `.trim()
    },

    Div({
      className:
        "overlay-backdrop",

      onClick: onClose
    }),

    Div(
      {
        className:
          "overlay-content"
      },

      ...children
    )
  );
}