import migrator from "./config/migration.js";
import ironDatabase from "./config/database.js";

async function runMigrations() {
    const { error, results } = await migrator.migrateToLatest();

    results?.forEach((result) => {
        if (result.status === "Success") {
            console.log(`Migration "${result.migrationName}" completed successfully.`);
        } else if (result.status === "Error") {
            console.error(`Migration "${result.migrationName}" failed.`);
        }
    });

    if (error) {
        console.error("Migration failed:", error);
        process.exitCode = 1;
    }

    await ironDatabase.destroy();
}

runMigrations().catch(async (error) => {
    console.error("Unexpected migration error:", error);
    await ironDatabase.destroy();
    process.exitCode = 1;
});
