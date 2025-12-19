import { createFileRoute, Link } from "@tanstack/react-router";
import { GalleryVerticalEnd } from "lucide-react";
import { Button } from "~/components/ui/button";
import { env } from "~/env/client";

export const Route = createFileRoute("/(auth-pages)/login")({
  component: LoginForm,
});

function LoginForm() {
  const handleGoogleLogin = () => {
    window.location.assign(env.VITE_AUTH_GOOGLE_URL);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col items-center gap-2">
          <a href="#" className="flex flex-col items-center gap-2 font-medium">
            <div className="flex h-8 w-8 items-center justify-center rounded-md">
              <GalleryVerticalEnd className="size-6" />
            </div>
            <span className="sr-only">Acme Inc.</span>
          </a>
          <h1 className="text-xl font-bold">Login</h1>
        </div>

        <Button type="button" className="w-full" size="lg" onClick={handleGoogleLogin}>
          Continue with Google
        </Button>

        <Button
          type="button"
          variant="outline"
          className="w-full"
          render={<Link to="/" />}
        >
          Back to home
        </Button>
      </div>
    </div>
  );
}
