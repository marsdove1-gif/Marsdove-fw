import { RuntimeRegistry }
from "./registry.js";

export async function bootRuntime() {

  for (
    const module
    of RuntimeRegistry.all()
  ) {

    if (
      typeof module.boot ===
      "function"
    ) {

      await module.boot();
    }
  }
}