import jwt from "jsonwebtoken";
import { describe, expect, it } from "vitest";
import { env } from "../../env.js";
import { createToken, verifyToken } from "./token.js";

describe("token", () => {
  it("returns the user id of a valid token", () => {
    expect(verifyToken(createToken("user-1"))).toBe("user-1");
  });

  it("rejects text that is not a token", () => {
    expect(verifyToken("not-a-token")).toBeNull();
  });

  it("rejects a token signed with another secret", () => {
    const token = jwt.sign({}, "another-secret", { subject: "user-1" });
    expect(verifyToken(token)).toBeNull();
  });

  it("rejects an expired token", () => {
    const token = jwt.sign({}, env.JWT_SECRET, {
      subject: "user-1",
      expiresIn: -1,
    });
    expect(verifyToken(token)).toBeNull();
  });

  it("rejects an unsigned token", () => {
    const token = jwt.sign({}, "", { subject: "user-1", algorithm: "none" });
    expect(verifyToken(token)).toBeNull();
  });
});
