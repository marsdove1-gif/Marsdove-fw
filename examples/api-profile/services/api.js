import { createApiClient } from "../../../src/index.js";

export const api = createApiClient({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000
});
