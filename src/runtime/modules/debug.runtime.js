// runtime/modules/debug.runtime.js

import { RuntimeEvents }
from "../events.js";

export default {

  boot() {

    RuntimeEvents.on(
      "store:update",
      ({ path, value }) => {

        console.log(
          "[STORE UPDATE]",
          path,
          value
        );

      }
    );

    RuntimeEvents.on(
      "store:cart.items",
      ({ value }) => {

        console.log(
          "[CART CHANGED]",
          value
        );

      }
    );
  }
};