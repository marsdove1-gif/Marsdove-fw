import { _$ } from "../../helpers/dom.js";
import { formStore } from "../../../framework/forms.js";

export default function Input({
  form = "", name = "", type = "text", placeholder = "", className = "", disabled = false, required = false,
  value = "", checked = false, onInput = null, onChange = null, ...props
} = {}) {
  const initial = form && name ? (formStore.getValue(form, name) ?? value) : value;
  const input = _$("input", {
    type, name, placeholder, disabled, required,
    value: type === "checkbox" ? undefined : initial ?? "",
    checked: type === "checkbox" ? !!initial || !!checked : undefined,
    className: `input ${className}`.trim(),
    onInput(event) {
      const next = type === "checkbox" ? event.target.checked : event.target.value;
      if (form && name) formStore.setValue(form, name, next);
      onInput?.(event);
    },
    onChange: onChange ? event => onChange(event) : undefined,
    ...props
  });

  if (form && name) formStore.watch(form, name, next => {
    if (type === "checkbox") input.checked = !!next;
    else if (input.value !== String(next ?? "")) input.value = next ?? "";
  });
  return input;
}
