import { auth } from "../plugins/ecommerce/state/modules/auth.js";
import { Router } from "../router/md-router.js";

export function authGuard() {
  if (auth.authenticated()) return true;
  Router.redirect("/login");
  return false;
}
