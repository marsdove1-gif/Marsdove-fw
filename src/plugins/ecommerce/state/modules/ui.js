import { get, set } from "../helpers.js";

export const ui = {

  /* =====================
     MENU
  ===================== */

  openMenu() {
    set("ui.menuOpen", true);
  },

  closeMenu() {
    set("ui.menuOpen", false);
  },

  toggleMenu() {
    set(
      "ui.menuOpen",
      !get("ui.menuOpen")
    );
  },

  isMenuOpen() {
    return !!get("ui.menuOpen");
  },

  /* =====================
     LOADER
  ===================== */

  showLoader(
    action = "Loading..."
  ) {
    set("ui.loader", {
      open: true,
      action,
      startedAt: Date.now()
    });
  },

  hideLoader() {
    set("ui.loader", {
      open: false,
      action: "",
      startedAt: null
    });
  },

  getLoader() {
    return (
      get("ui.loader") || {
        open: false
      }
    );
  },

  /* =====================
     FEEDBACK
  ===================== */

  showFeedback({
    type = "info",
    title = "",
    message = "",
    duration = 4000
  } = {}) {

    const feedback = {
      type,
      title,
      message,
      createdAt: Date.now()
    };

    set(
      "ui.feedback",
      feedback
    );

    if (duration > 0) {
      setTimeout(() => {
        const current =
          get("ui.feedback");

        if (
          current?.createdAt ===
          feedback.createdAt
        ) {
          this.clearFeedback();
        }
      }, duration);
    }

    return feedback;
  },

  success(
    message,
    title = "Success"
  ) {
    return this.showFeedback({
      type: "success",
      title,
      message
    });
  },

  error(
    message,
    title = "Error"
  ) {
    return this.showFeedback({
      type: "error",
      title,
      message
    });
  },

  warning(
    message,
    title = "Warning"
  ) {
    return this.showFeedback({
      type: "warning",
      title,
      message
    });
  },

  info(
    message,
    title = "Info"
  ) {
    return this.showFeedback({
      type: "info",
      title,
      message
    });
  },

  clearFeedback() {
    set(
      "ui.feedback",
      null
    );
  },

  getFeedback() {
    return (
      get("ui.feedback") ||
      null
    );
  },

  /* =====================
     MODALS
  ===================== */

  openModal(
    payload = {}
  ) {
    set("ui.modal", {
      open: true,
      ...payload
    });
  },

  closeModal() {
    set("ui.modal", {
      open: false
    });
  },

  getModal() {
    return get("ui.modal");
  },

  confirm({
    title = "Confirm",
    message = "",
    onConfirm = null,
    onCancel = null
  } = {}) {
    this.openModal({
      type: "confirm",
      title,
      message,
      onConfirm,
      onCancel
    });
  },

  /* =====================
     IMAGE PREVIEW
  ===================== */

  previewImage(
    key,
    src
  ) {
    set(
      `ui.preview.${key}`,
      src
    );
  },

  clearPreviewImage(key) {
    set(
      `ui.preview.${key}`,
      null
    );
  },

  getPreviewImage(key) {
    return get(
      `ui.preview.${key}`
    );
  },

  /* =====================
     SEARCH
  ===================== */

  setSearchQuery(
    query = ""
  ) {
    set(
      "ui.search.query",
      query
    );
  },

  getSearchQuery() {
    return (
      get(
        "ui.search.query"
      ) || ""
    );
  },

  setSearchResults(
    results = []
  ) {
    set(
      "ui.search.results",
      results
    );
  },

  getSearchResults() {
    return (
      get(
        "ui.search.results"
      ) || []
    );
  },

  clearSearch() {
    set(
      "ui.search.query",
      ""
    );

    set(
      "ui.search.results",
      []
    );
  },

  /* =====================
     DRAWERS
  ===================== */

  openDrawer(
    name,
    data = null
  ) {
    set(
      `ui.drawers.${name}`,
      {
        open: true,
        data
      }
    );
  },

  closeDrawer(name) {
    set(
      `ui.drawers.${name}`,
      {
        open: false,
        data: null
      }
    );
  },

  getDrawer(name) {
    return get(
      `ui.drawers.${name}`
    );
  },

  /* =====================
     DROPDOWNS
  ===================== */

  openDropdown(name) {
    set(
      `ui.dropdowns.${name}`,
      true
    );
  },

  closeDropdown(name) {
    set(
      `ui.dropdowns.${name}`,
      false
    );
  },

  toggleDropdown(name) {
    set(
      `ui.dropdowns.${name}`,
      !get(
        `ui.dropdowns.${name}`
      )
    );
  },

  isDropdownOpen(name) {
    return !!get(
      `ui.dropdowns.${name}`
    );
  }
};