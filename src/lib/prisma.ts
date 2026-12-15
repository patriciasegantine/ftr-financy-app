import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { env } from "../env.js";
import { PrismaClient } from "../generated/prisma/client.js";

// One client for the whole app, so every resolver shares the same connection.
export const prisma = new PrismaClient({
  adapter: new PrismaBetterSqlite3({ url: env.DATABASE_URL }),
});
