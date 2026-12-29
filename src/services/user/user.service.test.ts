import { beforeEach, describe, expect, it } from "vitest";
import { prisma } from "../../lib/prisma.js";
import { resetDatabase } from "../../test/reset-database.js";
import { UserService } from "./user.service.js";

const userService = new UserService();

let anaId: string;

beforeEach(async () => {
  await resetDatabase();
  const ana = await prisma.user.create({
    data: { name: "Ana", email: "ana@mail.com", passwordHash: "hash" },
  });
  anaId = ana.id;
});

describe("updateProfile", () => {
  it("saves the name without spaces at the ends and keeps the email", async () => {
    const user = await userService.updateProfile(anaId, {
      name: "  Ana Lima ",
    });

    expect(user).toEqual({
      id: anaId,
      name: "Ana Lima",
      email: "ana@mail.com",
    });
  });

  it("never returns the password hash", async () => {
    const user = await userService.updateProfile(anaId, { name: "Ana Lima" });

    expect(user).not.toHaveProperty("passwordHash");
  });

  it("changes only the logged-in user", async () => {
    const bea = await prisma.user.create({
      data: { name: "Bea", email: "bea@mail.com", passwordHash: "hash" },
    });

    await userService.updateProfile(anaId, { name: "Ana Lima" });

    const unchanged = await prisma.user.findUnique({ where: { id: bea.id } });
    expect(unchanged?.name).toBe("Bea");
  });

  it("rejects a user that no longer exists", async () => {
    await expect(
      userService.updateProfile("deleted-user", { name: "Ana" }),
    ).rejects.toMatchObject({ extensions: { code: "UNAUTHENTICATED" } });
  });
});
