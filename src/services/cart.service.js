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
if (!id) {
throw new Error(
  "[CartService] Invalid productId"
);
}
return id; }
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
  `/api/cart/${id}`,
  {
    qty:
      Number(qty) || 1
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
  `/api/cart/${id}`,
  {
    qty:
      Number(qty) || 1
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
  `/api/cart/${id}`
);
},
clear() {
return apiClient.delete(
  "/api/cart"
);
} };