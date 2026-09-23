import Div from "../Div.js";
import Img from "../Img.js";

import { reactive }
from "../../helpers/reactive.js";

import { ui }
from "../../plugins/ecommerce/state/modules/ui.js";

export default function ProductGallery(
  product
) {

  if (!product) {
    return null;
  }

  const images =
    product.images || [];

  const mainImage =
    images[0] ||
    "/placeholder.jpg";

  const key =
    product.slug ||
    product._id ||
    product.id;

  return reactive(
    "ui.preview",
    () => {

      const preview =
        ui.getPreviewImage(
          key
        ) || mainImage;

      return Div(
        {
          className:
            "product-gallery"
        },

        /* =========================
           MAIN IMAGE
        ========================= */

        Div(
          {
            className:
              "product-preview"
          },

          Img({
            src: preview,

            alt:
              product.name,

            className:
              "product-main-image"
          })
        ),

        /* =========================
           THUMBNAILS
        ========================= */

        images.length > 1 &&
          Div(
            {
              className:
                "product-thumbnails"
            },

            ...images.map(src => {

              const active =
                preview === src;

              return Img({
                src,

                alt:
                  product.name,

                className: `
                  product-thumb
                  ${
                    active
                      ? "active"
                      : ""
                  }
                `.trim(),

                onClick: () => {

                  ui.previewImage(
                    key,
                    src
                  );

                }
              });

            })
          )
      );
    }
  );
}