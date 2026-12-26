import { beforeEach, describe, expect, it } from "vitest";
import { prisma } from "../../lib/prisma.js";
import { verifyToken } from "../../lib/token/token.js";
import { resetDatabase } from "../../test/reset-database.js";
import { AuthService } from "./auth.service.js";

const authService = new AuthService();
const ana = { name: "Ana", email: "ana@mail.com", password: "Financy@2026" };

beforeEach(async () => {
  await resetDatabase();
});

describe("signUp", () => {
  it("saves the hash, never the password", async () => {
    await authService.signUp(ana);

    const user = await prisma.user.findUniqueOrThrow({
      where: { email: ana.email },
    });
    expect(user.passwordHash).toMatch(/^\$2b\$10\$/);
    expect(JSON.stringify(user)).not.toContain(ana.password);
  });

  it("rejects an email already in use, ignoring upper and lower case", async () => {
    await authService.signUp(ana);

    await expect(
      authService.signUp({ ...ana, email: "ANA@mail.com" }),
    ).rejects.toMatchObject({ extensions: { code: "EMAIL_ALREADY_IN_USE" } });
  });
});

describe("login", () => {
  it("returns a token that identifies the user", async () => {
    const { user } = await authService.signUp(ana);

    const { token } = await authService.login({
      email: ana.email,
      password: ana.password,
    });
    expect(verifyToken(token)).toBe(user.id);
  });

  it("gives the same error for a wrong password and an unknown email", async () => {
    await authService.signUp(ana);

    await expect(
      authService.login({ email: ana.email, password: "wrong" }),
    ).rejects.toThrow("invalid email or password");
    await expect(
      authService.login({ email: "unknown@mail.com", password: ana.password }),
    ).rejects.toThrow("invalid email or password");
  });
});

describe("me", () => {
  it("returns the logged-in user", async () => {
    const { user } = await authService.signUp(ana);

    expect(await authService.me(user.id)).toMatchObject({
      id: user.id,
      email: ana.email,
    });
  });

  it("returns null when nobody is logged in", async () => {
    expect(await authService.me(null)).toBeNull();
  });

  it("returns null when the user no longer exists", async () => {
    expect(await authService.me("deleted-user")).toBeNull();
  });
});
