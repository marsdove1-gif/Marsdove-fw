import { get, set } from "../helpers.js";

export const slider = {

  create(id) {

    if (!get(`slider.${id}`)) {

      set(
        `slider.${id}`,
        {
          index: 0
        }
      );
    }
  },

  getIndex(id) {

    return (
      get(
        `slider.${id}.index`
      ) || 0
    );
  },

  setIndex(
    id,
    index
  ) {

    set(
      `slider.${id}.index`,
      index
    );
  },

  next(
    id,
    total
  ) {

    const current =
      this.getIndex(id);

    this.setIndex(
      id,
      (current + 1) % total
    );
  },

  prev(
    id,
    total
  ) {

    const current =
      this.getIndex(id);

    this.setIndex(
      id,
      current <= 0
        ? total - 1
        : current - 1
    );
  }
};