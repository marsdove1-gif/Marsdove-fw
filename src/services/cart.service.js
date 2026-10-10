import { apiClient } from "./api.client.js";
function normalizeId(productId) {
if (!productId) { return null; }
if ( typeof productId === "object" ) {
return (
  productId._id ??
  productId.id ??
  productId.product?._id ??
  null
);
}
return productId; }
function assertId(id) {
if (id === undefined || id === null || String(id).trim() === "") {
throw new Error("[CartService] Invalid productId");
}
return String(id); }

function normalizeQty(qty) {
  const value = Number(qty);
  if (!Number.isInteger(value) || value < 1) throw new Error("[CartService] Quantity must be a positive integer");
  return value;
}
export const CartService = {
get() {
return apiClient.get(
  "/api/cart"
);
},
add( productId, qty = 1 ) {
const id =
  assertId(
    normalizeId(
      productId
    )
  );
  
  
return apiClient.post(
  `/api/cart/${encodeURIComponent(id)}`,
  {
    qty:
      normalizeQty(qty)
  }
);
},
update( productId, qty ) {
const id =
  assertId(
    normalizeId(
      productId
    )
  );

return apiClient.patch(
  `/api/cart/${encodeURIComponent(id)}`,
  {
    qty:
      normalizeQty(qty)
  }
);
},
remove( productId ) {
const id =
  assertId(
    normalizeId(
      productId
    )
  );

return apiClient.delete(
  `/api/cart/${encodeURIComponent(id)}`
);
},
clear() {
return apiClient.delete(
  "/api/cart"
);
} };