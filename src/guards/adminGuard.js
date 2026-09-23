import { auth } from "../plugins/ecommerce/state/modules/auth.js";
import { Router } from "../router/md-router.js";

export function adminGuard(component) {
  return (ctx) => {
    if (!auth.authenticated()) {
      Router.redirect("/login");
      return null;
    }

    if (!auth.isAdmin) {
      alert("Access denied. Admins only.");
      Router.redirect("/");
      return null;
    }

    return component(ctx);
  };
}
