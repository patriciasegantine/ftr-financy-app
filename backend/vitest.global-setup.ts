import { execSync } from "node:child_process";
import { rmSync } from "node:fs";
import type { TestProject } from "vitest/node";

// Runs once before all tests: starts from an empty database with the real migrations.
export default function setup(project: TestProject) {
  rmSync("test.db", { force: true });
  execSync("npx prisma migrate deploy", {
    env: { ...process.env, ...project.config.env },
  });
}
