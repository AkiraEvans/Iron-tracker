import type { Generated } from "kysely";

interface UsersTable {
    user_id: Generated<number>;
    username: string;
    name: string;
    email: string;
    password: string;
    profile_pic: string | null;
    theme: string;
    created_at: Date;
}

interface ArticlesTable {
    article_id: Generated<number>;
    title: string;
    content: string;
    url: string;
}

interface MealsTable {
    meal_id: Generated<number>;
    user_id: number;
    meal_type: string;
    meal_date: Date;
}

interface RecipesTable {
    recipe_id: Generated<number>;
    user_id: number;
    name: string;
    instructions: string;
    is_saved: boolean;
}

interface FoodsTable {
    food_id: Generated<number>;
    name: string;
    iron_per_100g: number;
    calories: number;
    protein: number;
    carbohydrates: number;
    fat: number;
}

interface FoodLogsTable {
    log_id: Generated<number>;
    meal_id: number;
    food_id: number;
    quantity: number;
    measurement_unit: string;
    iron_consumed: number;
}

interface RecipeIngredientsTable {
    recipe_ingredient_id: Generated<number>;
    recipe_id: number;
    food_id: number;
    quantity: number;
    measurement_unit: string;
}

interface IronTrackerDatabase {
    users: UsersTable;
    articles: ArticlesTable;
    meals: MealsTable;
    recipes: RecipesTable;
    foods: FoodsTable;
    food_logs: FoodLogsTable;
    recipe_ingredients: RecipeIngredientsTable;
}

export type {IronTrackerDatabase};