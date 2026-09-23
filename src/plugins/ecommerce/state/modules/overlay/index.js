import { get, set } from "../../helpers.js";

const listeners = new Set();

function uid() {
  return Math.random()
    .toString(36)
    .slice(2);
}

function emit(event, payload) {
  listeners.forEach(fn =>
    fn(event, payload)
  );
}

function syncState(stack) {

  set(
    "overlay.stack",
    stack
  );

  set(
    "overlay.active",
    stack.at(-1) || null
  );
}

export const overlay = {

  /* ======================
     EVENTS
  ====================== */

  subscribe(fn) {

    listeners.add(fn);

    return () =>
      listeners.delete(fn);
  },

  /* ======================
     GETTERS
  ====================== */

  getStack() {

    return (
      get("overlay.stack") || []
    );
  },

  getActive() {

    return (
      get("overlay.active") ||
      null
    );
  },

  getTop() {

    return this.getActive();
  },

  isOpen() {

    return (
      this.getStack().length > 0
    );
  },

  /* ======================
     OPEN
  ====================== */

  open(config = {}) {

    const stack =
      this.getStack();

    const item = {
      id: uid(),
      createdAt: Date.now(),
      ...config
    };

    const next = [
      ...stack,
      item
    ];

    syncState(next);

    emit(
      "overlay:open",
      item
    );

    return item.id;
  },

  /* ======================
     CLOSE
  ====================== */

  close(id) {

    const stack =
      this.getStack();

    let next;

    if (!id) {

      next =
        stack.slice(0, -1);

    } else {

      next = stack.filter(
        item =>
          item.id !== id
      );
    }

    syncState(next);

    emit(
      "overlay:close",
      id
    );
  },

  /* ======================
     REPLACE
  ====================== */

  replace(config = {}) {

    const stack =
      this.getStack();

    const item = {
      id: uid(),
      createdAt: Date.now(),
      ...config
    };

    const next = [
      ...stack.slice(
        0,
        -1
      ),
      item
    ];

    syncState(next);

    emit(
      "overlay:replace",
      item
    );

    return item.id;
  },

  /* ======================
     BACK
  ====================== */

  back() {

    const stack =
      this.getStack();

    if (
      stack.length === 0
    ) {
      return;
    }

    const removed =
      stack.at(-1);

    const next =
      stack.slice(0, -1);

    syncState(next);

    emit(
      "overlay:back",
      removed
    );
  },

  /* ======================
     CLEAR
  ====================== */

  clear() {

    syncState([]);

    emit(
      "overlay:clear"
    );
  },

  /* ======================
     FIND
  ====================== */

  find(id) {

    return this
      .getStack()
      .find(
        item =>
          item.id === id
      );
  },

  /* ======================
     EXISTS
  ====================== */

  exists(id) {

    return Boolean(
      this.find(id)
    );
  }
};