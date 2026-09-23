import { api } from "./api.js";

const BASE = "https://marsdove-f-backend.onrender.com";

/* ======================
   CORE REQUEST BUILDER
====================== */
function buildOptions(body, method) {
  const isFormData = body instanceof FormData;

  return {
    method,
    headers: isFormData
      ? {} // browser handles it automatically
      : {
          "Content-Type": "application/json"
        },
    body: isFormData
      ? body
      : body !== undefined && body !== null
        ? JSON.stringify(body)
        : undefined
  };
}

/* ======================
   API CLIENT
====================== */
export const apiClient = {
  get: (path) =>
    api(`${BASE}${path}`, {
      method: "GET"
    }),

  post: (path, body) =>
    api(`${BASE}${path}`, buildOptions(body, "POST")),

  patch: (path, body) =>
    api(`${BASE}${path}`, buildOptions(body, "PATCH")),

  put: (path, body) =>
    api(`${BASE}${path}`, buildOptions(body, "PUT")),

  delete: (path) =>
    api(`${BASE}${path}`, {
      method: "DELETE"
    })
};