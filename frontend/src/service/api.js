
const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

export async function apiRequest(path, options = {}) {
  const token = localStorage.getItem("eh-token");

  const headers = {
    ...options.headers,
  };

  if (options.body && !(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const data = response.status === 204
    ? null
    : await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 && token) {
      localStorage.removeItem("eh-token");
      localStorage.removeItem("eh-user");
      window.location.replace("/login");
    }

    throw new Error(
      data?.message || `Request gagal (${response.status})`
    );
  }

  return data;
}

export function getList(result, key) {
  return Array.isArray(result?.[key]) ? result[key] : [];
}

export function getItem(result, key) {
  return result?.[key] ?? null;
}