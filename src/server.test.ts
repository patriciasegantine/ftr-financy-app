import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { Context } from "./context/context.js";
import { prisma } from "./lib/prisma.js";
import { createServer } from "./server.js";

const CATEGORIES = "query { categories { id } }";

async function firstError(context: Context) {
  const server = await createServer();
  const response = await server.executeOperation(
    { query: CATEGORIES },
    { contextValue: context },
  );
  if (response.body.kind !== "single") {
    throw new Error("expected a single result");
  }
  return response.body.singleResult.errors?.[0];
}

beforeEach(() => {
  // Apollo already hides stack traces under Vitest's NODE_ENV=test, so test as in development.
  vi.stubEnv("NODE_ENV", "development");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

it("leaves the stack trace out of error responses", async () => {
  const error = await firstError({ userId: null });

  expect(error?.extensions?.code).toBe("UNAUTHENTICATED");
  expect(error?.extensions).not.toHaveProperty("stacktrace");
});

it("hides the message of an unexpected error and logs the original", async () => {
  const databaseError = new Error("database detail");
  vi.spyOn(prisma.category, "findMany").mockRejectedValue(databaseError);
  const log = vi.spyOn(console, "error").mockImplementation(() => {});

  const error = await firstError({ userId: "any-user" });

  expect(error).toEqual({
    message: "Internal server error",
    extensions: { code: "INTERNAL_SERVER_ERROR" },
  });
  expect(log).toHaveBeenCalledWith(databaseError);
});

it("keeps the message of an error the API throws on purpose", async () => {
  const error = await firstError({ userId: null });

  expect(error?.message).not.toBe("Internal server error");
});
