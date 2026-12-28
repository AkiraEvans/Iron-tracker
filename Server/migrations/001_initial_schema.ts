import { type Kysely, sql } from "kysely";

export async function up(db: Kysely<any>): Promise<void> {
    // USERS
    await db.schema
        .createTable("users")
        .addColumn("user_id", "serial", (col) => col.primaryKey())
        .addColumn("username", "varchar(255)", (col) => col.notNull().unique())
        .addColumn("name", "varchar(255)", (col) => col.notNull())
        .addColumn("email", "varchar(255)", (col) => col.notNull().unique())
        .addColumn("password", "varchar(255)", (col) => col.notNull())
        .addColumn("profile_pic", "text")
        .addColumn("theme", "varchar(50)", (col) => col.notNull().defaultTo("light"))
        .addColumn("created_at", "timestamp", (col) => col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`))
        .execute();

    // ARTICLES
    await db.schema
        .createTable("articles")
        .addColumn("article_id", "serial", (col) => col.primaryKey())
        .addColumn("title", "varchar(255)", (col) => col.notNull())
        .addColumn("content", "text", (col) => col.notNull())
        .addColumn("url", "text", (col) => col.notNull())
        .execute();

    // MEALS
    await db.schema
        .createTable("meals")
        .addColumn("meal_id", "serial", (col) => col.primaryKey())
        .addColumn("user_id", "integer", (col) => col.notNull().references("users.user_id").onDelete("cascade"))
        .addColumn("meal_type", "varchar(50)", (col) => col.notNull())
        .addColumn("meal_date", "date", (col) => col.notNull())
        .execute();

    // RECIPES
    await db.schema
        .createTable("recipes")
        .addColumn("recipe_id", "serial", (col) => col.primaryKey())
        .addColumn("user_id", "integer", (col) => col.notNull().references("users.user_id").onDelete("cascade"))
        .addColumn("name", "varchar(255)", (col) => col.notNull())
        .addColumn("instructions", "text", (col) => col.notNull())
        .addColumn("is_saved", "boolean", (col) => col.notNull().defaultTo(false))
        .execute();

    // FOODS
    await db.schema
        .createTable("foods")
        .addColumn("food_id", "serial", (col) => col.primaryKey())
        .addColumn("name", "varchar(255)", (col) => col.notNull())
        .addColumn("iron_per_100g", "numeric(10, 2)", (col) => col.notNull())
        .addColumn("calories", "numeric(10, 2)", (col) => col.notNull())
        .addColumn("protein", "numeric(10, 2)", (col) => col.notNull())
        .addColumn("carbohydrates", "numeric(10, 2)", (col) => col.notNull())
        .addColumn("fat", "numeric(10, 2)", (col) => col.notNull())
        .execute();

    // FOOD LOGS
    await db.schema
        .createTable("food_logs")
        .addColumn("log_id", "serial", (col) => col.primaryKey())
        .addColumn("meal_id", "integer", (col) => col.notNull().references("meals.meal_id").onDelete("cascade"))
        .addColumn("food_id", "integer", (col) => col.notNull().references("foods.food_id"))
        .addColumn("quantity", "numeric(10, 2)", (col) => col.notNull())
        .addColumn("measurement_unit", "varchar(50)", (col) => col.notNull())
        .addColumn("iron_consumed", "numeric(10, 2)", (col) => col.notNull())
        .execute();

    // RECIPE INGREDIENTS
    await db.schema
        .createTable("recipe_ingredients")
        .addColumn("recipe_ingredient_id", "serial", (col) => col.primaryKey())
        .addColumn("recipe_id", "integer", (col) => col.notNull().references("recipes.recipe_id").onDelete("cascade"))
        .addColumn("food_id", "integer", (col) => col.notNull().references("foods.food_id"))
        .addColumn("quantity", "numeric(10, 2)", (col) => col.notNull())
        .addColumn("measurement_unit", "varchar(50)", (col) => col.notNull())
        .execute();
}

export async function down(db: Kysely<any>): Promise<void> {
    await db.schema.dropTable("recipe_ingredients").ifExists().execute();
    await db.schema.dropTable("food_logs").ifExists().execute();
    await db.schema.dropTable("recipes").ifExists().execute();
    await db.schema.dropTable("meals").ifExists().execute();
    await db.schema.dropTable("foods").ifExists().execute();
    await db.schema.dropTable("articles").ifExists().execute();
    await db.schema.dropTable("users").ifExists().execute();
}
