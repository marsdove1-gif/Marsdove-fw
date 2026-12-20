export async function readBody(req, options = {}) {
  const limit = options.maxBodySize ?? 1024 * 1024;
  const chunks = [];
  let size = 0;

  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) {
      const error = new Error("Request body is too large.");
      error.status = 413;
      throw error;
    }
    chunks.push(chunk);
  }

  if (!size) return null;
  const raw = Buffer.concat(chunks).toString("utf8");
  const contentType = String(req.headers["content-type"] || "").split(";")[0].trim().toLowerCase();

  if (contentType === "application/json") {
    try { return JSON.parse(raw); }
    catch {
      const error = new Error("Request body contains invalid JSON.");
      error.status = 400;
      throw error;
    }
  }

  if (contentType === "application/x-www-form-urlencoded") {
    return Object.fromEntries(new URLSearchParams(raw));
  }

  return raw;
}
