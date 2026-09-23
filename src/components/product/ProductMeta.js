import Detail from "../common/Detail.js";
import Div from "../Div.js"

export default function ProductMeta(product){
  
  return Div(
      {
        className:
          "product-meta"
      },

      Detail({
        label: "Brand",
        value:
          product.brand ||
          "Mecus Living"
      }),

      Detail({
        label: "Category",
        value:
          product.category
      }),

      Detail({
        label: "Material",
        value:
          product.material
      }),

      product.color &&
        Detail({
          label: "Color",
          value:
            product.color
        })
    )
  
}