const events = new Map();

export const Events = {
  on(name, callback) {
    if (typeof callback !== "function") return () => {};
    if (!events.has(name)) events.set(name, new Set());
    events.get(name).add(callback);
    return () => events.get(name)?.delete(callback);
  },

  once(name, callback) {
    const off = this.on(name, payload => {
      off();
      callback(payload);
    });
    return off;
  },

  emit(name, payload) {
    events.get(name)?.forEach(callback => callback(payload));
  },

  clear(name) {
    if (name) events.delete(name);
    else events.clear();
  }
};
