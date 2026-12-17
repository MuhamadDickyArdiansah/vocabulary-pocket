import { readFile } from "node:fs/promises";
import { pool } from "../application/database.js";

try {
  const migrationUrl = new URL("../application/migrations/001_saved_words.sql", import.meta.url);
  const migration = await readFile(migrationUrl, "utf8");
  await pool.query(migration);
  console.log("Saved words migration applied.");
} catch (error) {
  console.error("Database migration failed:", error);
  process.exitCode = 1;
} finally {
  await pool.end();
}
