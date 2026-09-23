import { RuntimeEvents }
from "../events.js";

import { analytics }
from "../../plugins/ecommerce/state/modules/analytics.js";

export default {

  async boot() {

    RuntimeEvents.on(
      "route:change",
      ({ path }) => {

        analytics.track(
          "page_view",
          {
            path
          }
        );
      }
    );
  }
};