export function json(res, data, status = 200, headers = {}) {
  const body = JSON.stringify(data);
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "x-content-type-options": "nosniff", ...headers });
  res.end(body);
  return res;
}

export function text(res, value, status = 200, headers = {}) {
  res.writeHead(status, { "content-type": "text/plain; charset=utf-8", "x-content-type-options": "nosniff", ...headers });
  res.end(String(value ?? ""));
  return res;
}

export function noContent(res, headers = {}) {
  res.writeHead(204, headers);
  res.end();
  return res;
}
