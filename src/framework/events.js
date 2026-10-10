export function createEvents() {
  const events = new Map();

  const api = {
    on(name, callback) {
      if (typeof callback !== "function") throw new TypeError("Events.on(name, callback) requires a function");
      if (!events.has(name)) events.set(name, new Set());
      const listeners = events.get(name);
      listeners.add(callback);
      return () => {
        listeners.delete(callback);
        if (!listeners.size) events.delete(name);
      };
    },

    once(name, callback) {
      if (typeof callback !== "function") throw new TypeError("Events.once(name, callback) requires a function");
      let off = () => {};
      off = api.on(name, payload => {
        off();
        callback(payload);
      });
      return off;
    },

    emit(name, payload) {
      const listeners = events.get(name);
      if (!listeners) return;
      // Snapshot so listeners can safely unsubscribe/subscribe while emitting.
      for (const callback of [...listeners]) callback(payload);
    },

    clear(name) {
      if (name === undefined) events.clear();
      else events.delete(name);
    },

    listenerCount(name) {
      return events.get(name)?.size || 0;
    }
  };

  return api;
}

// Backward-compatible process-wide bus. Framework instances should prefer createEvents().
export const Events = createEvents();
