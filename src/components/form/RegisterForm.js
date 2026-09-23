import Form from "./Form.js";
import Field from "./Field.js";

import TextInput from "./inputs/TextInput.js";
import CheckboxInput from "./inputs/CheckboxInput.js";

import PrimaryButton from "../buttons/PrimaryButton.js";

import { validators } from "../../plugins/ecommerce/state/validators/forms.js";

/* ======================
   FORM NAME
====================== */

const FORM = "register";

/* ======================
   COMPONENT
====================== */

export default function RegisterForm({ onSubmit } = {}) {

  return Form(
    {
      name: FORM,

      initialValues: {
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        agree: false
      },

      validators: {
        name: [
          validators.required,
          validators.minLength(2)
        ],

        email: [
          validators.required,
          validators.email
        ],

        password: [
          validators.required,
          validators.minLength(6)
        ],

        confirmPassword: [
          validators.required,
          validators.match(
            "password",
            "Passwords do not match"
          )
        ],

        agree: [
          validators.checked(
            "You must accept terms"
          )
        ]
      },

      onSubmit
    },

    /* ======================
       NAME
    ====================== */

    Field(
      {
        form: FORM,
        name: "name",
        label: "Full Name"
      },

      TextInput({
        form: FORM,
        name: "name",
        placeholder: "Enter full name"
      })
    ),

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
        placeholder: "Enter email"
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
        placeholder: "Enter password"
      })
    ),

    /* ======================
       CONFIRM PASSWORD
    ====================== */

    Field(
      {
        form: FORM,
        name: "confirmPassword",
        label: "Confirm Password"
      },

      TextInput({
        form: FORM,
        name: "confirmPassword",
        type: "password",
        placeholder: "Confirm password"
      })
    ),

    /* ======================
       TERMS
    ====================== */

    Field(
      {
        form: FORM,
        name: "agree"
      },

      CheckboxInput({
        form: FORM,
        name: "agree",
        label: "I agree to the terms"
      })
    ),

    /* ======================
       ACTIONS
    ====================== */

    PrimaryButton(
      {
        type: "submit",
        className: "register-submit-btn"
      },

      "Create Account"
    )
  );
}