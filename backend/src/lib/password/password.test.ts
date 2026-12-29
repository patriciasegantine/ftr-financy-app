import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "./password.js";

describe("password", () => {
  it("accepts the right password", async () => {
    const hash = await hashPassword("Financy@2026");
    expect(await verifyPassword("Financy@2026", hash)).toBe(true);
  });

  it("rejects a wrong password", async () => {
    const hash = await hashPassword("Financy@2026");
    expect(await verifyPassword("Financy@2027", hash)).toBe(false);
  });

  it("creates a different hash each time", async () => {
    const first = await hashPassword("Financy@2026");
    const second = await hashPassword("Financy@2026");
    expect(first).not.toBe(second);
  });
});
