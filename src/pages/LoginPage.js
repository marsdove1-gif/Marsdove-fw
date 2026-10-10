import { Router } from "../router/md-router.js";
import Div from "../components/Div.js";
import Title from "../components/typography/Title.js";

import LoginForm from "../components/form/LoginForm.js";

import { auth } from "../plugins/ecommerce/state/modules/auth.js";
import { authService } from "../services/auth.service.js";
import { ui } from "../plugins/ecommerce/state/modules/ui.js";


export default function LoginPage() {

  async function handleSubmit(data) {

  ui.clearFeedback();

  try {

    const result =
      await authService.login(data);

    await auth.login(result);

    ui.success(
      result.message ||
      "Login successful"
    );

    Router.redirect("/");

  } catch (err) {

    ui.error(
      err?.message ||
      "Login failed"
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
        text: "Login"
      }),

      LoginForm({
        onSubmit: handleSubmit,
        className: "auth-form"
      })
    )
  );
}