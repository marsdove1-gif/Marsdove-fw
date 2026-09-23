import { auth } from "../plugins/ecommerce/state/modules/auth.js";
import { Router } from "../router/md-router.js";

export function authGuard(component) {
  return (ctx) => {
    if (!auth.authenticated()) {
      const goToLogin = confirm(
        "You must be logged in to access this page. Go to Login?"
      );

      if (goToLogin) {
        Router.redirect("/login");
      }

      return null;
    }

    return component(ctx);
  };
}
