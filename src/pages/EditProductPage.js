import Div from "../components/Div.js";
import Title from "../components/typography/Title.js";
import EditProductForm from "../components/form/EditProductForm.js";

import { get }
  from "../plugins/ecommerce/state/helpers.js";

import { productService }
  from "../services/product.service.js";

import { ui }
  from "../plugins/ecommerce/state/modules/ui.js";

/* ======================
   NORMALIZER
====================== */

function normalize(product = {}) {
  return {
    ...product,

    dimensions: {
      width:
        product.dimensions?.width ?? "",

      height:
        product.dimensions?.height ?? "",

      depth:
        product.dimensions?.depth ?? ""
    },

    tags: Array.isArray(product.tags)
      ? product.tags
      : [],

    features: Array.isArray(product.features)
      ? product.features
      : [],

    images: Array.isArray(product.images)
      ? product.images
      : []
  };
}

export default function EditProductPage({
  params
}) {

  const slug =
    params?.slug;

  const products =
    get("products.items");

  const product =
    products.find(
      p => p.slug === slug
    );

  async function handleSubmit(
    data
  ) {
    try {

      ui.showLoader(
        "Updating product..."
      );

      const result =
        await productService.update(
          product._id,
          data
        );

      ui.hideLoader();

      ui.success(
        "Product updated successfully"
      );

      return result;

    } catch (err) {

      ui.hideLoader();

      ui.error(
        err?.message ||
        "Update failed"
      );
    }
  }

  if (!product) {

    return Div(
      {
        className: "page"
      },

      Title({
        level: 2,
        text:
          "Product not found"
      })
    );
  }

  return Div(
    {
      className:
        "page edit-product-page"
    },

    Title({
      level: 1,
      className:
        "page-title",

      text:
        "Edit Product"
    }),

    Div(
      {
        className:
          "form-wrapper card"
      },

      EditProductForm({
        initialValues:
          normalize(product),

        onSubmit:
          handleSubmit
      })
    )
  );
}