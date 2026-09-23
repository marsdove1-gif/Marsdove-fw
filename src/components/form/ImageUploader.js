import Div from "../Div.js";
import Img from "../Img.js";

import FileInput
  from "./inputs/FileInput.js";

import { reactive }
  from "../../helpers/reactive.js";

import { forms }
  from "../../plugins/ecommerce/state/modules/forms.js";

/* ======================
   PREVIEW CACHE
====================== */

const previews =
  new WeakMap();

function getPreview(file) {

  /* remote image */

  if (
    typeof file === "string"
  ) {
    return file;
  }

  /* local file */

  if (
    file instanceof File
  ) {

    if (
      !previews.has(file)
    ) {

      previews.set(
        file,

        URL.createObjectURL(file)
      );
    }

    return previews.get(file);
  }

  return "";
}

/* ======================
   COMPONENT
====================== */

export default function
ImageUploader({

  form = "",

  name = "images",

  multiple = true,

  className = ""

} = {}) {

  /* ======================
     SELECT
  ====================== */

  function handleSelect(
    files = []
  ) {

    const current =

      forms.getValue(
        form,
        name
      ) || [];

    forms.setValue(

      form,
      name,

      [
        ...current,
        ...files
      ]
    );
  }

  /* ======================
     REMOVE
  ====================== */

  function removeImage(index) {

    const current =

      forms.getValue(
        form,
        name
      ) || [];

    const updated =

      current.filter(
        (_, i) =>
          i !== index
      );

    forms.setValue(
      form,
      name,
      updated
    );
  }

  /* ======================
     RENDER
  ====================== */

  return Div(
    {
      className: `
        image-uploader
        ${className}
      `.trim()
    },

    FileInput({

      multiple,

      accept: "image/*",

      onChange:
        handleSelect
    }),

    reactive(

      `forms.${form}.values.${name}`,

      (files = []) => {

        if (!files.length) {
          return document.createComment(
            "no-images"
          );
        }

        return Div(
          {
            className:
              "preview-grid"
          },

          ...files.map(
            (file, index) => {

              return Div(
                {
                  className:
                    "preview-card"
                },

                Img({
                  src:
                    getPreview(file),

                  className:
                    "preview-img"
                }),

                Div(
                  {
                    className:
                      "preview-remove",

                    onClick() {
                      removeImage(index);
                    }
                  },

                  "×"
                )
              );
            }
          )
        );
      }
    )
  );
}