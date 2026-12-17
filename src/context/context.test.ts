import type { ExpressContextFunctionArgument } from "@as-integrations/express5";
import { describe, expect, it } from "vitest";
import { createToken } from "../lib/token/token.js";
import { createContext } from "./context.js";

// Only the header matters here, so the rest of the request is left out.
function contextFor(authorization?: string) {
  return createContext({
    req: { headers: { authorization } },
  } as ExpressContextFunctionArgument);
}

describe("createContext", () => {
  it("identifies the user of a valid token", async () => {
    const context = await contextFor(`Bearer ${createToken("user-1")}`);
    expect(context.userId).toBe("user-1");
  });

  it("is anonymous without the header", async () => {
    expect((await contextFor()).userId).toBeNull();
  });

  it("is anonymous without the Bearer prefix", async () => {
    expect((await contextFor(createToken("user-1"))).userId).toBeNull();
  });

  it("is anonymous with an invalid token", async () => {
    expect((await contextFor("Bearer not-a-token")).userId).toBeNull();
  });
});
