import { _$ } from "../helpers/dom.js";
import { formStore } from "../../framework/forms.js";

export default function Form({
  name = "",
  initialValues = {},
  validators = {},
  onSubmit = null,
  className = "",
  noValidate = false,
  ...props
} = {}, ...children) {
  if (name) formStore.create(name, { initialValues, validators });

  async function handleSubmit(event) {
    event.preventDefault();
    if (name) return formStore.submit(name, onSubmit);
    return onSubmit?.(event);
  }

  return _$("form", {
    className: `form ${className}`.trim(),
    onSubmit: handleSubmit,
    noValidate,
    ...props
  }, ...children);
}
