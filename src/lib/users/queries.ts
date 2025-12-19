import { queryOptions } from "@tanstack/react-query";
import { getUsers } from "./functions";

export type BackendUser = Record<string, unknown>;

function toUserArray(value: unknown): BackendUser[] {
  if (!Array.isArray(value)) return [];
  return value.filter((v): v is BackendUser => !!v && typeof v === "object");
}

function normalizeUsersResponse(json: unknown): BackendUser[] {
  if (Array.isArray(json)) return toUserArray(json);
  if (json && typeof json === "object") {
    const obj = json as Record<string, unknown>;
    if (Array.isArray(obj.users)) return toUserArray(obj.users);
    if (Array.isArray(obj.data)) return toUserArray(obj.data);
  }
  return [];
}

export const usersQueryOptions = () =>
  queryOptions({
    queryKey: ["users"],
    queryFn: async ({ signal }) => {
      const json = await getUsers({ signal });
      return normalizeUsersResponse(json);
    },
    staleTime: 1000 * 30,
  });
