import assert from "node:assert/strict";
import { createServer } from "../server/createServer.js";
import { createApiRouter } from "../server/api/router.js";
import { validateBody } from "../server/api/validation.js";

const api = createApiRouter();
api.use(async (context, next) => {
  context.res.setHeader("x-api-test", "passed");
  await next();
});
api.get("/users/:id", ({ params, query, json }) => json({ id: params.id, view: query.view || "default" }));
api.post("/users", ({ body, json }) => {
  const result = validateBody(body, {
    name: { type: "string", required: true, minLength: 2 },
    email: { type: "string", required: true }
  });
  if (!result.valid) return json({ success: false, errors: result.errors }, 422);
  return json({ success: true, user: result.value }, 201);
});

const server = createServer({ root: process.cwd(), api, apiPrefix: "/api" });
await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}`;

try {
  const get = await fetch(`${base}/api/users/42?view=full`);
  assert.equal(get.status, 200);
  assert.equal(get.headers.get("x-api-test"), "passed");
  assert.deepEqual(await get.json(), { id: "42", view: "full" });

  const created = await fetch(`${base}/api/users`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: "Emi", email: "emi@example.com" })
  });
  assert.equal(created.status, 201);
  assert.equal((await created.json()).user.name, "Emi");

  const invalid = await fetch(`${base}/api/users`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: "E" })
  });
  assert.equal(invalid.status, 422);

  const missing = await fetch(`${base}/api/missing`);
  assert.equal(missing.status, 404);

  const wrongMethod = await fetch(`${base}/api/users/42`, { method: "DELETE" });
  assert.equal(wrongMethod.status, 405);

  const malformed = await fetch(`${base}/api/users`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{bad json"
  });
  assert.equal(malformed.status, 400);

  console.log("API framework smoke tests passed.");
} finally {
  await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
}
