export const validators = {

  required(value) {

    return (
      value !== undefined &&
      value !== null &&
      value !== ""
    )

      ? true

      : "This field is required";
  },

  email(value) {

    return /\S+@\S+\.\S+/
      .test(value)

      ? true

      : "Invalid email";
  },

  minLength(length) {

    return value =>

      value?.length >= length

        ? true

        : `Minimum ${length} characters`;
  },

  match(
    field,
    message =
      "Fields do not match"
  ) {

    return (
      value,
      values
    ) => {

      return value === values[field]

        ? true

        : message;
    };
  },

  checked(
    message =
      "This field is required"
  ) {

    return value => {

      return value === true

        ? true

        : message;
    };
  }
};