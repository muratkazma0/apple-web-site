export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function apiGet(path) {
  const res = await fetch(`${API_BASE_URL}${path}`, { credentials: "include" });
  if (!res.ok) throw new Error(`GET ${path} failed with status ${res.status}`);
  return res.json();
}

export const getHealth = () => apiGet("/api/health");
export const getImageUrl = (filename) => `${API_BASE_URL}/public/${filename}`;
