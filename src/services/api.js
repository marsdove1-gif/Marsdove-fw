export async function api(url, options = {}) {
  let token = null;
  try { token = typeof localStorage !== "undefined" ? localStorage.getItem("md-token") : null; } catch { token = null; }
  
  const headers = {
    ...(options.headers || {})
  };
  
  const isFormData = options.body instanceof FormData;
  
  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }
  
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  
  const res = await fetch(url, {
    ...options,
    headers
  });
  
  let result;
  
  try {
    result = await res.json();
  } catch {
    result = {};
  }
  
  if (!res.ok) {
    throw new Error(result.message || "Request failed");
  }
  
  return result;
}