import Form from "./Form.js";
import Field from "./Field.js";

import TextInput from "./inputs/TextInput.js";
import PrimaryButton from "../buttons/PrimaryButton.js";

import { validators } from "../../plugins/ecommerce/state/validators/forms.js";

/* ======================
   FORM NAME
====================== */

const FORM = "login";

/* ======================
   COMPONENT
====================== */

export default function LoginForm({ onSubmit } = {}) {

  return Form(
    {
      name: FORM,

      initialValues: {
        email: "",
        password: ""
      },

      validators: {
        email: [
          validators.required,
          validators.email
        ],

        password: [
          validators.required,
          validators.minLength(6)
        ]
      },

      onSubmit
    },

    /* ======================
       EMAIL
    ====================== */

    Field(
      {
        form: FORM,
        name: "email",
        label: "Email"
      },

      TextInput({
        form: FORM,
        name: "email",
        type: "email",
        placeholder: "Enter your email"
      })
    ),

    /* ======================
       PASSWORD
    ====================== */

    Field(
      {
        form: FORM,
        name: "password",
        label: "Password"
      },

      TextInput({
        form: FORM,
        name: "password",
        type: "password",
        placeholder: "Enter your password"
      })
    ),

    /* ======================
       ACTIONS
    ====================== */

    PrimaryButton(
      {
        type: "submit",
        className: "login-submit-btn"
      },
      "Login"
    )
  );
}