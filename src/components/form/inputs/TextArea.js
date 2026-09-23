import { _$ } from "../../helpers/dom.js";
import { formStore } from "../../../framework/forms.js";

export default function TextArea({ form = "", name = "", value = "", className = "", rows = 5, onInput, ...props } = {}) {
  const initial = form && name ? (formStore.getValue(form, name) ?? value) : value;
  const area = _$("textarea", {
    name, rows, className: `textarea ${className}`.trim(),
    onInput(event) { if (form && name) formStore.setValue(form, name, event.target.value); onInput?.(event); },
    ...props
  }, initial ?? "");
  if (form && name) formStore.watch(form, name, next => { if (area.value !== String(next ?? "")) area.value = next ?? ""; });
  return area;
}
