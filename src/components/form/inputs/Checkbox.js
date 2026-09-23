import Input from "./Input.js";

export default function Checkbox({

  form = "",
  name = "",

  label = "",

  disabled = false,

  className = ""

} = {}) {

  return Input({

    form,
    name,

    type: "checkbox",

    disabled,

    className
  });
}