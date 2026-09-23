import { RuntimeEvents }
from "../events.js";

import { recentlyViewed }
from "../../plugins/ecommerce/state/modules/recentlyViewed.js";

export default {

  async boot() {

    RuntimeEvents.on(
      "route:change",
      ({ path }) => {

        if (
          !path.startsWith(
            "/product/"
          )
        ) return;

        const slug =
          path.split("/")
          .pop();

        recentlyViewed.add(
          slug
        );
      }
    );
  }
};