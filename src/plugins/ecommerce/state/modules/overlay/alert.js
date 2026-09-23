import { overlay } from "./index.js";

export function alert(options = {}) {

  return new Promise(resolve => {

    overlay.open({

      type: "alert",

      title: options.title || "Alert",
      message: options.message || "",

      onClose() {
        resolve(true);
        overlay.close();
      }

    });

  });
}