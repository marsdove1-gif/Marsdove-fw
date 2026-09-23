import { formStore } from "../../framework/forms.js";
import { _$ } from "../helpers/dom.js";

export default function Select({ form = "", name = "", options = [], value = "", className = "select", onChange, placeholder = "", ...props } = {}) {
  const current = form && name ? (formStore.getValue(form, name) ?? value) : value;
  if (form && name) formStore.setValue(form, name, current);

  const select = _$("select", {
    className,
    name,
    onChange(event) {
      if (form && name) formStore.setValue(form, name, event.target.value);
      onChange?.(event);
    },
    ...props
  },
    placeholder ? _$("option", { value: "", disabled: true }, placeholder) : null,
    ...options.map(option => _$("option", { value: option.value, selected: String(option.value) === String(current) }, option.label))
  );

  if (form && name) formStore.watch(form, name, next => { if (select.value !== String(next ?? "")) select.value = next ?? ""; });
  return select;
}
