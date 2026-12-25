import { Kysely, PostgresDialect } from "kysely";
import { Pool } from "pg";

const ironDatabase = new Kysely ({ 
    dialect: new PostgresDialect ({ 
    pool: new Pool ({
        connectionString: process.env.IRON_TRACKER_NAME
        })
    })
});

export default ironDatabase;