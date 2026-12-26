import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.ts"],
    globalSetup: "./vitest.global-setup.ts",
    // The test files share one database, so they must not run at the same time.
    fileParallelism: false,
    // Fixed values, so the tests do not depend on a local .env file.
    env: {
      JWT_SECRET: "test-secret",
      DATABASE_URL: "file:./test.db",
      CORS_ORIGIN: "http://localhost:5173",
    },
  },
});
