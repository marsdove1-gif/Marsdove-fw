import { _$ } from "../helpers/dom.js";
export default function View(state, render) {
  const root = _$("div", { className: "view" });
  const update = () => root.replaceChildren(render(state.get()));
  update();
  state.subscribe(update);
  return root;
}
