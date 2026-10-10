import { auth } from "../plugins/ecommerce/state/modules/auth.js";
import { Router } from "../router/md-router.js";

export function adminGuard() {
  if (!auth.authenticated()) {
    Router.redirect("/login");
    return false;
  }

  if (!auth.isAdmin) {
    Router.redirect("/");
    return false;
  }

  return true;
}
