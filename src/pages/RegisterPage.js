import { Router } from "../router/md-router.js";
import Div from "../components/Div.js";
import Title from "../components/typography/Title.js";

import RegisterForm from "../components/form/RegisterForm.js";

import { authService } from "../services/auth.service.js";
import { auth } from "../plugins/ecommerce/state/modules/auth.js";
import { ui } from "../plugins/ecommerce/state/modules/ui.js";

export default function RegisterPage() {

  async function handleSubmit(data) {

    const {
      confirmPassword,
      agree,
      ...payload
    } = data;

    try {

      const result =
        await authService.register(payload);

      // 🔥 FIX: be consistent with login flow
      auth.register(result);

      ui.success(
        result.message ||
        "Account created successfully"
      );

      Router.redirect("/");

    } catch (err) {

      ui.error(
        err?.message ||
        "Registration failed"
      );
    }
  }

  return Div(
    { className: "page auth-page" },

    Div(
      { className: "auth-card" },

      Title({
        level: 1,
        className: "auth-title",
        text: "Create Account"
      }),

      RegisterForm({
        onSubmit: handleSubmit
      })
    )
  );
}