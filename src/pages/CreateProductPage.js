import Div from "../components/Div.js";
import Title from "../components/typography/Title.js";

import ProductForm from "../components/form/ProductForm.js";

import { productService } from "../services/product.service.js";
import { ui } from "../plugins/ecommerce/state/modules/ui.js";

export default function CreateProductPage() {

  async function handleSubmit(data) {

    try {
      ui.showLoader("Creating product...");
      

      const result = await productService.create(data);

      ui.hideLoader();

      // SERVER DRIVEN MESSAGE (single source of truth)
      ui.success(
        result?.message || "Product created successfully"
      );

      return result;

    } catch (err) {

      ui.hideLoader();

      ui.error(
        err?.message || "Failed to create product"
      );
    }
  }

  return Div(
    {
      className: "page create-product-page"
    },

    Title({
      level: 1,
      className: "page-title",
      text: "Create Product"
    }),

    Div(
      {
        className: "form-wrapper card"
      },

      ProductForm({
        onSubmit: handleSubmit
      })
    )
  );
}