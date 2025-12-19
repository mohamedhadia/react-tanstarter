import { createEnv } from "@t3-oss/env-core";
import * as z from "zod";

export const env = createEnv({
  clientPrefix: "VITE_",
  client: {
    VITE_BASE_URL: z.url().default("http://localhost:3000"),
    VITE_API_BASE_URL: z.url().default("https://continuum.tam.codes/api/v1"),
    VITE_AUTH_GOOGLE_URL: z
      .url()
      .default("https://continuum.tam.codes/api/v1/auth/google"),
  },
  runtimeEnv: import.meta.env,
});
