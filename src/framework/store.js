import { Events } from "./events.js";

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
  const storageKey = options.storageKey || null;
  const persistPaths = new Set(options.persist || []);

  if (storageKey && typeof localStorage !== "undefined") {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
      if (saved && typeof saved === "object") Object.assign(state, saved);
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
      localStorage.setItem(storageKey, JSON.stringify(snapshot));
    }, 0);
  }

  function notify(path, value) {
    subscribers.forEach(subscriber => {
      if (!subscriber.path || path === subscriber.path || path.startsWith(`${subscriber.path}.`) || subscriber.path.startsWith(`${path}.`)) {
        subscriber.callback(value, state, path);
      }
    });
    Events.emit("store:update", { path, value, state });
    Events.emit(`store:${path}`, { path, value, state });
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
      const subscriber = { path, callback };
      subscribers.add(subscriber);
      return () => subscribers.delete(subscriber);
    },
    watch(path, callback) {
      return Events.on(`store:${path}`, callback);
    },
    reset(nextState = initialState) {
      Object.keys(state).forEach(key => delete state[key]);
      Object.assign(state, clone(nextState));
      notify("*", state);
    },
    clearPersisted() {
      if (storageKey && typeof localStorage !== "undefined") localStorage.removeItem(storageKey);
    }
  };

  return store;
}

