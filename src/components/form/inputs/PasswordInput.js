import Field from "../Field.js";
import TextInput from "./TextInput.js";

export default function PasswordInput({
  name = "password",
  form = "",
  required = false,
  className = "",
  placeholder = "Enter password"
} = {}) {
  return Field(
    {
      form,
      name,
      label: "Password",
      required
    },
    TextInput({
      form,
      name,
      type: "password",
      required,
      placeholder,
      className
    })
  );
}
