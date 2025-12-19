import { queryOptions } from "@tanstack/react-query";
import { $getSreRequestsRaw } from "./functions";

export const sreRequestsStatusesQueryOptions = () =>
  queryOptions({
    queryKey: ["sre-requests", "statuses"],
    queryFn: $getSreRequestsRaw,
  });
