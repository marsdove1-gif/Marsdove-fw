import { overlay } from "./index.js";

export function page(component, props = {}) {

  return overlay.open({

    type: "page",

    component,
    props
  });

}