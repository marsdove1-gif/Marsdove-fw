import { productService }
  from "../../services/product.service.js";

/* =========================
   PRODUCTS
========================= */

export async function getProducts(
  query = {}
) {
  return productService.getAll(query);
}

export async function getProductById(
  id
) {
  return productService.getById(id);
}

export async function getProductBySlug(
  slug
) {
  return productService.getBySlug(slug);
}

export async function getProductsByCategory(
  category
) {
  return productService.getAll({
    category
  });
}

export async function searchProducts(
  query
) {
  return productService.getAll({
    search: query
  });
}

export async function getFeaturedProducts() {
  return productService.getAll({
    featured: true
  });
}

/* =========================
   ADMIN
========================= */

export async function updateLike(
  id
) {
  return productService.like(id);
}

export async function updateProduct(
  id,
  updates = {}
) {
  return productService.update(
    id,
    updates
  );
}

export async function removeProduct(
  id
) {
  return productService.remove(id);
}