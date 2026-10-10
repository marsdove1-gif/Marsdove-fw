import { forms } from "./forms.js";

const storage = typeof localStorage !== "undefined" ? localStorage : null;
function readUser() {
  if (!storage) return null;
  try { return JSON.parse(storage.getItem("md-user") || "null"); } catch { return null; }
}

export const auth = {
  user: readUser(),
  token: storage ? storage.getItem("md-token") || null : null,

  async login(data = {}) {
    const payload = data?.data ?? data ?? {};
    const token = payload?.token ?? data?.token ?? null;
    const user = payload?.user ?? data?.user ?? null;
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
    const payload = data?.data ?? data ?? {};
    const user = payload?.user ?? payload;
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
    if (!user) return null;
    try { return JSON.parse(user); } catch { return null; }
  },
  getToken() { return this.token || storage?.getItem("md-token") || null; },
  get isAdmin() { return this.getUser()?.role === "admin"; }
};
