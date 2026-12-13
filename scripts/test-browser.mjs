import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setupDatabase } from "../lib/db.ts";

const directory = mkdtempSync(join(tmpdir(), "feedback-board-test-"));
const databasePath = join(directory, "feedback.sqlite");

try {
  // Seed the same isolated database the production server will use.
  process.env.BOARD_TEST_DB_PATH = databasePath;
  setupDatabase();
  const result = spawnSync(
    process.execPath,
    ["node_modules/@playwright/test/cli.js", "test", ...process.argv.slice(2)],
    { stdio: "inherit" },
  );
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} finally {
  rmSync(directory, {
    recursive: true,
    force: true,
    maxRetries: 5,
    retryDelay: 100,
  });
}
