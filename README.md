# Iron Tracker

**A personal nutrition tracking application focused on helping users monitor their daily iron intake.**

Iron Tracker is a web application designed to make tracking iron consumption easier. Users will be able to log meals, monitor their daily iron intake, explore nutritional information, and learn more about iron and its role in overall nutrition.

The goal is to provide a simple way to understand eating habits and keep track of daily nutritional goals.

## Features

The following features are planned for Iron Tracker:

- **User Accounts:** Create an account, log in, and manage a personal profile.
- **Daily Iron Tracker:** Set a daily iron goal and monitor progress throughout the day.
- **Meal Logging:** Organize food entries into breakfast, lunch, dinner, and snacks.
- **Food Search:** Search for foods and view their nutritional information.
- **Recipe Management:** Create, save, and reuse recipes.
- **AI Recipe Scanner:** Submit a recipe URL and use AI to identify ingredients, with the ability to review and edit the results.
- **Nutritional Information:** Track iron, protein, carbohydrates, fats, calories, and other nutritional values.
- **Educational Articles:** Access information about iron, iron-rich foods, and iron deficiency.
- **Personal Settings:** Customize profile information and application preferences.

## Technology Stack

| Technology | Purpose |
|---|---|
| TypeScript | Main programming language |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| PostgreSQL | Relational database |
| Kysely | Type-safe SQL query builder |
| Docker | PostgreSQL containerization |
| React | Frontend framework (planned) |
| AI API | Recipe ingredient extraction (planned) |

## Project Structure

```text
Iron-tracker/
├── client/                 # Frontend application
├── Server/
│   ├── migrations/         # Database migrations
│   └── src/
│       ├── config/         # Database and environment configuration
│       ├── controllers/    # Request handling
│       ├── middleware/     # Express middleware
│       ├── routes/         # API routes
│       ├── services/       # Application logic
│       ├── types/          # TypeScript types
│       ├── utils/          # Helper functions
│       ├── app.ts
│       ├── server.ts
│       └── run-migrations.ts
├── docker-compose.yml      # Docker configuration
├── .env.example            # Environment variable template
├── .gitignore
└── package.json
```

## Getting Started

### Prerequisites

Before running the project, make sure you have installed:

- [Node.js](https://nodejs.org/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/AkiraEvans/Iron-tracker.git
cd Iron-tracker
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root.

Add the following variables:

```env
DB_PASSWORD=your_password
DATABASE_URL=postgresql://irontracker:your_password@localhost:5434/iron_tracker
```

Replace `your_password` with your own PostgreSQL password.

**Important:** Never commit your `.env` file or share your database credentials publicly.

### 4. Start the Database

Start the PostgreSQL container using Docker:

```bash
docker compose up -d
```

This starts the PostgreSQL database in the background.

### 5. Run Database Migrations

Create the database tables by running:

```bash
npm run migrate
```

This runs the migration files and sets up the initial database schema.

## Database Schema

The initial database design includes the following tables:

| Table | Description |
|---|---|
| `users` | Stores user account and profile information |
| `articles` | Stores educational articles |
| `meals` | Stores user meals and meal categories |
| `recipes` | Stores user-created recipes |
| `foods` | Stores food and nutritional information |
| `food_logs` | Records foods added to meals |
| `recipe_ingredients` | Connects recipes with their ingredients |

## Development Status

<text>Iron Tracker is currently under active development.</text>

The project is being developed incrementally, starting with the backend structure, database configuration, and initial database schema. Additional API functionality, frontend development, and AI integration will be implemented as development progresses.

## Future Improvements

- Integrate a nutritional database or food API.
- Implement secure user authentication.
- Develop the frontend dashboard.
- Add AI-powered recipe ingredient extraction.
- Improve nutritional tracking and reporting.
- Add automated tests for backend functionality.

## Author

**Akira Evans**

GitHub: [@AkiraEvans](https://github.com/AkiraEvans)

---

*Iron Tracker — Making iron intake easier to understand and track.*
