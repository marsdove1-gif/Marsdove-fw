import Div from "../../Div.js";

import { _$ }
  from "../../../utils/dom.js";

import Checkbox
  from "./Checkbox.js";

export default function
CheckboxInput({

  form = "",

  name = "",

  label = "",

  disabled = false,

  className = ""

} = {}) {

  return Div(
    {
      className: `
        checkbox-group
        ${className}
      `.trim()
    },

    _$(
      "label",

      {
        className:
          "checkbox-label"
      },

      Checkbox({
        form,

        name,

        disabled
      }),

      _$(
        "span",

        {
          className:
            "checkbox-text"
        },

        label
      )
    )
  );
}