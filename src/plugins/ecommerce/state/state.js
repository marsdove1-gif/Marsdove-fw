import { clone } from "./helpers.js";

export const initialState = {

  /* ======================
     AUTH / USERS
  ====================== */

  user: null,

  /* ======================
     PRODUCTS
  ====================== */

  products: {
    items: [],
    current: null,

    loading: false,
    error: null,

    pagination: {
      page: 1,
      limit: 10,
      total: 0
    }
  },

  /* ======================
     CART
  ====================== */

  cart: {
    items: []
  },

  /* ======================
     FILTERS
  ====================== */

  filters: {
    products: {
      category: null,
      search: "",
      sort: "latest"
    }
  },

  /* ======================
     PAGE
  ====================== */

  page: {
    current: "home"
  },

  /* ======================
     UI
  ====================== */

  ui: {

    /* Loader */

    loader: {
      open: false,
      action: ""
    },

    loading: {
      active: false,
      action: ""
    },

    init: {
      active: false,
      action: ""
    },

    /* Navigation */

    menuOpen: false,

    /* Notification */

    notification: {
      open: false,
      type: "info",
      title: "",
      message: "",
      id: null
    },

    /* Modal */

    modal: {
      open: false,
      type: null,
      title: "",
      message: "",
      data: null
    },

    /* Image Preview */

    preview: {},

    /* Search */

    search: {
      query: "",
      results: []
    },

    /* Reusable UI */

    drawers: {},
    dropdowns: {}
  },
  
  wishlist: {
    items: []
  },

  overlay: {
  stack: [],
  active: null
},

  /* ======================
     FORMS
  ====================== */

  forms: {}
};

export const state =
  clone(initialState);