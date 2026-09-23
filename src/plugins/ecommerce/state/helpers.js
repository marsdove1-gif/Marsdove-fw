import { state } from "./state.js";
import { listeners } from "./listeners.js";
import { storage } from "../../../helpers/storage.js";
import { RuntimeEvents } from "../../../runtime/events.js";

const STORAGE_KEY = "marsdove-store";

/* ======================
   PERSIST CONFIG
====================== */

const persistedPaths = [
  "cart",
  "auth",
  "wishlist"
];

/* ======================
   INIT
====================== */

const savedState = storage.get(
  STORAGE_KEY,
  {}
);

Object.assign(state, savedState);

/* ======================
   HELPERS
====================== */

export function clone(value) {
  return structuredClone(value);
}

export function get(path) {
  if (!path) return state;

  return path.split(".").reduce(
    (acc, key) => acc?.[key],
    state
  );
}

export function set(path, value) {
  const keys = path.split(".");
  let target = state;

  for (
    let i = 0;
    i < keys.length - 1;
    i++
  ) {
    const key = keys[i];

    if (!target[key]) {
      target[key] = {};
    }

    target = target[key];
  }

  target[keys.at(-1)] = value;

  persist(path);
  notify(path, value);
}

export function update(path, updater) {
  const current = get(path);

  set(
    path,
    updater(clone(current))
  );
}

export function notify(path, value) {

  listeners.forEach(listener => {

    if (
      listener.path === null ||
      path.startsWith(listener.path) ||
      listener.path.startsWith(path)
    ) {

      listener.callback(
        value,
        state
      );
    }
  });

  RuntimeEvents.emit(
    "store:update",
    {
      path,
      value,
      state
    }
  );

  RuntimeEvents.emit(
    `store:${path}`,
    {
      path,
      value,
      state
    }
  );
  
}

export function subscribe(
  path,
  callback
) {

  if (typeof path === "function") {
    callback = path;
    path = null;
  }

  const listener = {
    path,
    callback
  };

  listeners.push(listener);

  return () => {

    const index =
      listeners.indexOf(listener);

    if (index > -1) {
      listeners.splice(index, 1);
    }
  };
}

/* ======================
   WATCH
====================== */

export function watch(
  path,
  callback
) {

  return RuntimeEvents.on(
    `store:${path}`,
    callback
  );
}

/* ======================
   PERSIST
====================== */

let persistTimer;

function persist(changedPath = "") {

  const shouldPersist =
    persistedPaths.some(path =>
      changedPath.startsWith(path)
    );

  if (!shouldPersist) return;

  clearTimeout(
    persistTimer
  );

  persistTimer = setTimeout(() => {

    const dataToPersist = {};

    persistedPaths.forEach(path => {

      dataToPersist[path] =
        get(path);

    });

    storage.set(
      STORAGE_KEY,
      dataToPersist
    );

  }, 100);
}

/* ======================
   RESET
====================== */

export function clearStore() {

  storage.remove(
    STORAGE_KEY
  );

  location.reload();
}