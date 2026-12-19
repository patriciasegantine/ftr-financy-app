import type { GraphQLResolveInfo } from "graphql";
import type { ResolverData } from "type-graphql";
import { describe, expect, it } from "vitest";
import type { Context } from "../../context/context.js";
import { authChecker } from "./auth-checker.js";

// Only the context matters to the checker; the rest of the resolver data is filler.
function resolverData(userId: string | null): ResolverData<Context> {
  return {
    root: {},
    args: {},
    context: { userId },
    info: {} as GraphQLResolveInfo,
  };
}

describe("authChecker", () => {
  it("allows a logged-in user", () => {
    expect(authChecker(resolverData("user-1"), [])).toBe(true);
  });

  it("refuses an anonymous request", () => {
    expect(authChecker(resolverData(null), [])).toBe(false);
  });
});
