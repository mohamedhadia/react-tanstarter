import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "~/components/ui/button";
import { sreRequestsStatusesQueryOptions } from "~/lib/sre-requests/queries";

export const Route = createFileRoute("/(authenticated)/dashboard/")({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData({
      ...sreRequestsStatusesQueryOptions(),
      revalidateIfStale: true,
    });
  },
  component: DashboardIndex,
});

function DashboardIndex() {
  const { data: sreRequestsStatuses } = useSuspenseQuery(
    sreRequestsStatusesQueryOptions(),
  );

  return (
    <div className="flex flex-col items-center gap-2">
      Dashboard index page
      <pre className="bg-card text-card-foreground rounded-md border p-1 text-xs">
        routes/(authenticated)/dashboard/index.tsx
      </pre>
      <div className="w-full max-w-2xl">
        <h2 className="mb-2 font-medium">Users</h2>
        {sreRequestsStatuses ? (
          <ul className="list-disc space-y-1 pl-5 text-sm">
            <pre className="bg-card text-card-foreground overflow-x-auto rounded-md border p-2">
              {JSON.stringify(sreRequestsStatuses, null, 2)}
            </pre>
          </ul>
        ) : (
          <div className="text-foreground/80 text-sm">No users found.</div>
        )}
      </div>
      <Button type="button" variant="outline" render={<Link to="/" />}>
        Back to home
      </Button>
    </div>
  );
}
