import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { apiFetch } from "../api/client";

export const $getSreRequestsRaw = createServerFn({ method: "GET" }).handler(
  async ({ signal }) => {
    const cookie = getRequest().headers.get("cookie") ?? "";
    const res = await apiFetch("/sre-requests", {
      method: "GET",
      signal,
      headers: {
        accept: "application/json",
        ...(cookie ? { cookie } : {}),
      },
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch sre-requests (${res.status})`);
    }
    console.log(res, "res");
    return await res.text();
  },
);
