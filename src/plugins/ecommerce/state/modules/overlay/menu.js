import { overlay } from "./index.js";

export function menu(options = {}) {

  return new Promise(resolve => {

    overlay.open({

      type: "menu",

      items: options.items || [],

      onSelect(item) {
        resolve(item);
        overlay.close();
      }

    });

  });
}