import { promises as fs } from "node:fs";
import path from "node:path";
import { Migrator, FileMigrationProvider } from "kysely/migration";
import ironDatabase from "./database.js";

const migrationProvider = new FileMigrationProvider({
    fs,
    path,
    migrationFolder: path.join(process.cwd(), "migrations")
});

const migrator = new Migrator({
    db: ironDatabase,
    provider: migrationProvider
});

export default migrator;