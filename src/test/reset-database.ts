import { prisma } from "../lib/prisma.js";

/**
 * Empties the test database. Transactions go first: they block the deletion of
 * their category, so deleting the users alone would fail.
 */
export async function resetDatabase(): Promise<void> {
  await prisma.transaction.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();
}
