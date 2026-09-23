import { get, set } from "../helpers.js";

/* ======================
   ACTIVE LOAD TRACKING
====================== */

let activeLoads = new Set();
let initLoads = new Set();

/* ======================
   LOADING ENGINE
====================== */

export const loading = {

  /* ======================
     SMALL TASK LOADING
  ====================== */

  start(key = "global", action = "Loading...") {
    activeLoads.add(key);

    set("ui.loading", {
      active: true,
      action
    });
  },

  stop(key = "global") {
    activeLoads.delete(key);

    if (activeLoads.size === 0) {
      set("ui.loading", {
        active: false,
        action: ""
      });
    }
  },

  /* ======================
     INIT / PAGE LOADING
     (FIXED: timing-safe)
  ====================== */

  init(key = "global", action = "Initializing...") {
    initLoads.add(key);

    // 🔥 FIX: ensure UI reliably renders (reactivity timing safety)
    queueMicrotask(() => {
      set("ui.init", {
        active: true,
        action
      });
    });
  },

  done(key = "global") {
    initLoads.delete(key);

    if (initLoads.size === 0) {
      queueMicrotask(() => {
        set("ui.init", {
          active: false,
          action: ""
        });
      });
    }
  },

  /* ======================
     RESET EVERYTHING
====================== */

  reset() {
    activeLoads.clear();
    initLoads.clear();

    set("ui.loading", {
      active: false,
      action: ""
    });

    set("ui.init", {
      active: false,
      action: ""
    });
  },

  /* ======================
     HELPERS / STATE CHECK
====================== */

  isLoading() {
    return activeLoads.size > 0;
  },

  isInitializing() {
    return initLoads.size > 0;
  },

  /* ======================
     SAFE WRAPPER (OPTIONAL)
====================== */

  async run(key, fn, action = "Loading...") {
    this.start(key, action);

    try {
      return await fn();
    } finally {
      this.stop(key);
    }
  },

  async boot(key, fn, action = "Initializing...") {
    this.init(key, action);

    try {
      return await fn();
    } finally {
      this.done(key);
    }
  }
};