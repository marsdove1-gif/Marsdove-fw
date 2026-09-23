import { apiClient }
  from "./api.client.js";

function buildProductFormData(
  data = {}
) {
  const formData =
    new FormData();

  Object.entries(data)
    .forEach(([key, value]) => {

      if (
        value === undefined ||
        value === null ||
        key === "images"
      ) {
        return;
      }

      if (
        Array.isArray(value)
      ) {
        formData.append(
          key,
          JSON.stringify(value)
        );

        return;
      }

      if (
        value &&
        typeof value === "object" &&
        !(value instanceof File)
      ) {
        formData.append(
          key,
          JSON.stringify(value)
        );

        return;
      }

      formData.append(
        key,
        value
      );
    });

  const existingImages = [];
  const newImages = [];

  if (
    Array.isArray(data.images)
  ) {
    data.images.forEach(image => {

      if (
        typeof image === "string"
      ) {
        existingImages.push(
          image
        );
      }

      else if (
        image instanceof File
      ) {
        newImages.push(
          image
        );
      }
    });
  }

  formData.append(
    "images",
    JSON.stringify(
      existingImages
    )
  );

  newImages.forEach(file => {
    formData.append(
      "images",
      file
    );
  });

  return formData;
}

export const productService = {

  create(data) {
    return apiClient.post(
      "/api/products",
      buildProductFormData(data)
    );
  },

  getAll(query = {}) {

    const params =
      new URLSearchParams(
        query
      );

    return apiClient.get(
      `/api/products?${params.toString()}`
    );
  },

  getById(id) {
    return apiClient.get(
      `/api/products/${id}`
    );
  },

  update(id, data) {
    return apiClient.patch(
      `/api/products/${id}`,
      buildProductFormData(data)
    );
  },

  remove(id) {
    return apiClient.delete(
      `/api/products/${id}`
    );
  }
};