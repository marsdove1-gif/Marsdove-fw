import { RuntimeRegistry }
from "./registry.js";

import AnalyticsRuntime
from "./modules/analystics.runtime.js";

import RecentlyViewedRuntime
from "./modules/recently-viewed.runtime.js";

RuntimeRegistry.register(
  AnalyticsRuntime
);

RuntimeRegistry.register(
  RecentlyViewedRuntime
);

export * from "./boot.js";