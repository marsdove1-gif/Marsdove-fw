/** HTTP/network error with request and response context. */
export class ApiError extends Error {
  constructor(message, { status = 0, statusText = "", url = "", method = "GET", data = null, cause } = {}) {
    super(message, cause ? { cause } : undefined);
    this.name = "ApiError";
    this.status = status;
    this.statusText = statusText;
    this.url = url;
    this.method = method;
    this.data = data;
  }
}
