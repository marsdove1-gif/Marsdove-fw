import Div from "../Div.js";
import Button from "../buttons/Button.js";
import Input from "./inputs/Input.js";
import { formStore } from "../../framework/forms.js";

function normalize(value) {
  if (Array.isArray(value)) return value.map(item => String(item ?? ""));
  if (typeof value === "string" && value) return value.split(",").map(item => item.trim());
  return [];
}

export default function ArrayField({ form = "", name = "", label = "", value = [], placeholder = "Enter value" } = {}) {
  const root = Div({ className: "array-field" });
  let local = normalize(value);
  const read = () => form && name ? normalize(formStore.getValue(form, name)) : local;
  const write = items => { local = items; if (form && name) formStore.setValue(form, name, items); render(); };

  function render() {
    const items = read();
    root.replaceChildren(
      label ? Div({ className: "array-label" }, label) : null,
      Div({ className: "array-list" },
        ...items.map((item, index) => Div({ className: "array-row" },
          Input({ value: item, placeholder, onInput: event => { items[index] = event.target.value; write(items); } }),
          Button({ variant: "ghost", size: "sm", ariaLabel: "Remove item", onClick: () => write(items.filter((_, itemIndex) => itemIndex !== index)) }, "×")
        ))
      ),
      Button({ variant: "outline", size: "sm", onClick: () => write([...items, ""]) }, "+ Add item")
    );
  }

  render();
  return root;
}
