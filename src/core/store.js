import { createEvents } from "./events.js";

function clone(value) {
  if (value === undefined) return undefined;
  return typeof structuredClone === "function"
    ? structuredClone(value)
    : JSON.parse(JSON.stringify(value));
}

function readPath(source, path) {
  if (!path) return source;
  return path.split(".").reduce((value, key) => value?.[key], source);
}

function writePath(source, path, value) {
  const keys = path.split(".");
  if (keys.some(key => key === "__proto__" || key === "prototype" || key === "constructor")) {
    throw new Error("Unsafe store path");
  }
  let target = source;

  keys.slice(0, -1).forEach(key => {
    if (!target[key] || typeof target[key] !== "object") target[key] = {};
    target = target[key];
  });

  target[keys.at(-1)] = value;
}

export function createStore(initialState = {}, options = {}) {
  const state = clone(initialState) || {};
  const subscribers = new Set();
  const events = createEvents();
  const storageKey = options.storageKey || null;
  const persistPaths = new Set(options.persist || []);

  if (storageKey && typeof localStorage !== "undefined") {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
      if (saved && typeof saved === "object") {
        for (const [path, value] of Object.entries(saved)) writePath(state, path, value);
      }
    } catch (error) {
      console.warn(`[store] Failed to restore ${storageKey}`, error);
    }
  }

  let timer = null;

  function shouldPersist(path) {
    return [...persistPaths].some(key => path === key || path.startsWith(`${key}.`));
  }

  function persist() {
    if (!storageKey || typeof localStorage === "undefined") return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      const snapshot = {};
      persistPaths.forEach(path => { writePath(snapshot, path, clone(readPath(state, path))); });
      try {
        localStorage.setItem(storageKey, JSON.stringify(snapshot));
      } catch (error) {
        console.warn(`[store] Failed to persist ${storageKey}`, error);
      }
    }, 0);
  }

  function notify(path, value) {
    subscribers.forEach(subscriber => {
      if (!subscriber.path || path === "*" || path === subscriber.path || path.startsWith(`${subscriber.path}.`) || subscriber.path.startsWith(`${path}.`)) {
        subscriber.callback(value, state, path);
      }
    });
    events.emit("store:update", { path, value, state });
    events.emit(`store:${path}`, { path, value, state });
  }

  const store = {
    state,
    get(path) { return readPath(state, path); },
    set(path, value) {
      if (typeof path !== "string" || !path.trim()) throw new TypeError("store.set(path, value) requires a non-empty path");
      writePath(state, path, value);
      if (shouldPersist(path)) persist();
      notify(path, value);
      return value;
    },
    update(path, updater) {
      if (typeof updater !== "function") throw new TypeError("store.update(path, updater) requires a function");
      return this.set(path, updater(clone(this.get(path))));
    },
    has(path) {
      return this.get(path) !== undefined;
    },
    snapshot() {
      return clone(state);
    },
    subscribe(path, callback) {
      if (typeof path === "function") {
        callback = path;
        path = null;
      }
      if (typeof callback !== "function") throw new TypeError("store.subscribe(path, callback) requires a function");
      const subscriber = { path, callback };
      subscribers.add(subscriber);
      return () => subscribers.delete(subscriber);
    },
    watch(path, callback) {
      return events.on(`store:${path}`, callback);
    },
    reset(nextState = initialState) {
      Object.keys(state).forEach(key => delete state[key]);
      Object.assign(state, clone(nextState));
      notify("*", state);
    },
    clearPersisted() {
      clearTimeout(timer);
      timer = null;
      if (storageKey && typeof localStorage !== "undefined") {
        try { localStorage.removeItem(storageKey); } catch {}
      }
    }
  };

  return store;
}

