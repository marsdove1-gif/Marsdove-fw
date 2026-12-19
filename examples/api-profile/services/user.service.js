import { createResource } from "../../../src/index.js";
import { api } from "./api.js";

// Application-owned service: change the endpoint and methods to match your backend.
export const users = createResource(api, "/users");
