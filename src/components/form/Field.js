import Div from "../Div.js";
import Text from "../typography/Text.js";
import { formStore } from "../../framework/forms.js";

export default function Field({ form = "", name = "", label = "", required = false, className = "" } = {}, ...children) {
  const root = Div({ className: `form-field ${className}`.trim() });

  const render = () => {
    root.replaceChildren(
      label ? Text({ className: "field-label" }, `${label}${required ? " *" : ""}`) : null,
      Div({ className: "field-control" }, ...children),
      form && name && formStore.get(form).errors?.[name]
        ? Text({ className: "field-error" }, formStore.get(form).errors[name])
        : null
    );
  };

  render();
  if (form && name) formStore.subscribe(form, render);
  return root;
}
