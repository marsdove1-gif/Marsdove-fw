import Text from "../typography/Text.js";

export default function InStock(product){
  const inStock =
    product.stock > 0;




return Text(
      {
        className: `
          product-stock
          ${
            inStock
              ? "in-stock"
              : "out-stock"
          }
        `.trim()
      },
      inStock
        ? `In Stock • ${product.stock} available`
        : "Out of Stock"
    )

  
  
}