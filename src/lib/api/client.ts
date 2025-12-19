import { env } from "~/env/client";

function joinUrl(base: string, path: string) {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalizedBase = base.endsWith("/") ? base.slice(0, -1) : base;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}`;
}

export async function apiFetch(path: string, init: RequestInit = {}) {
  return fetch(joinUrl(env.VITE_API_BASE_URL, path), {
    ...init,
    // Backend auth is cookie-based; always include cookies in API calls.
    credentials: "include",
  });
}
