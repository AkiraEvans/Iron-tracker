import { Kysely, PostgresDialect } from "kysely";
import { Pool } from "pg";
import type {IronTrackerDatabase} from "../types/database.js"

const ironDatabase = new Kysely <IronTrackerDatabase>({ 
    dialect: new PostgresDialect ({ 
    pool: new Pool ({
        connectionString: process.env.DATABASE_URL
        })
    })
});

export default ironDatabase;