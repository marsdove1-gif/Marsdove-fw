import { forms } from "./forms.js";

const storage = typeof localStorage !== "undefined" ? localStorage : null;

export const auth = {
  user: storage ? JSON.parse(storage.getItem("md-user") || "null") : null,
  token: storage ? storage.getItem("md-token") || null : null,

  async login(data = {}) {
    const token = data?.data?.token;
    const user = data?.data?.user;
    storage?.setItem("md-token", token || "");
    storage?.setItem("md-user", JSON.stringify(user));
    this.user = user;
    this.token = token;
    forms.reset();

    const { cartEngine } = await import("./cart.engine.js");
    await cartEngine.mergeGuestCart();
    await cartEngine.sync();
    return user;
  },

  register(data = {}) {
    const user = data?.data;
    storage?.setItem("md-user", JSON.stringify(user));
    this.user = user;
    forms.reset();
    return user;
  },

  logout() {
    storage?.removeItem("md-token");
    storage?.removeItem("md-user");
    storage?.removeItem("cart.items");
    this.user = null;
    this.token = null;
    return true;
  },

  authenticated() { return !!this.getToken(); },
  getUser() {
    if (this.user) return this.user;
    const user = storage?.getItem("md-user");
    return user ? JSON.parse(user) : null;
  },
  getToken() { return this.token || storage?.getItem("md-token") || null; },
  get isAdmin() { return this.getUser()?.role === "admin"; }
};
