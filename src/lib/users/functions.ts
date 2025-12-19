import { apiFetch } from "../api/client";

export async function getUsers(options?: { signal?: AbortSignal }) {
  const res = await apiFetch("/users", { signal: options?.signal });

  if (!res.ok) {
    throw new Error(`Failed to fetch users (${res.status})`);
  }

  return await res.json();
}
