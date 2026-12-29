# Financy — Backend

GraphQL API for Financy, a personal finance management platform.

## Overview

Financy is a full-stack personal finance manager built around a simple idea: knowing where your money goes should take moments, not a spreadsheet. The backend provides the GraphQL API for recording income and expenses, organising them into categories, and keeping each person's data private to them.

The API is responsible for validation, persistence, and access control so the client can stay focused on the interface.

### What the API is designed to provide

- Accounts with sign-up and login
- Income and expense tracking
- Personal categories to organise transactions
- Private data, with each user limited to their own records

This repository contains the API only. The React client will live in its own repository.

## Status

In development.

- [x] GraphQL server, CORS and environment validation
- [x] Database schema and first migration
- [x] Sign up and log in with JWT
- [x] Create, edit, delete and list categories
- [x] Create, edit, delete and list transactions
- [x] Restrict each user to their own data

Available now:

- `signUp` and `login`, which return a token, and `me`, which returns the logged-in user.
- `updateProfile`, which changes the logged-in user's name. The email cannot be changed.
- `categories`, `createCategory`, `updateCategory` and `deleteCategory`, limited to the logged-in user's own categories.
- `transactions` (paginated, most recent first), `createTransaction`, `updateTransaction` and `deleteTransaction`, limited to the logged-in user's own transactions.
- `transactions` also takes an optional `filter`: part of the description, type, category and month (`YYYY-MM`), all combined.
- `transactionSummary` (balance of every month, plus the income and expenses of one month) and `categorySummaries` (the most used categories, with their transaction count and total), computed in the database.

To identify the user, send the token in the `Authorization: Bearer <token>` header.

## Tech stack

| Area | Technologies |
| --- | --- |
| Runtime | Node.js, TypeScript |
| HTTP server | Express 5 |
| GraphQL | Apollo Server 5, TypeGraphQL |
| ORM | Prisma 7 |
| Database | SQLite |
| Authentication | JWT, bcryptjs |
| Tests | Vitest |

## Getting started

You need Node.js 26 (see `.nvmrc`) and npm.

1. Install the dependencies:

   ```bash
   npm ci
   ```

2. Create your environment file:

   ```bash
   cp .env.example .env
   ```

3. Generate a secret and set it as `JWT_SECRET` in `.env`:

   ```bash
   openssl rand -hex 32
   ```

4. Create the database and generate the Prisma client:

   ```bash
   npm run db:migrate
   ```

5. Start the API:

   ```bash
   npm run dev
   ```

Open http://localhost:4000/graphql to use Apollo Sandbox, and run:

```graphql
query {
  health
}
```

The response should be `{ "data": { "health": "ok" } }`.

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `JWT_SECRET` | Yes | Secret used to sign the authentication tokens |
| `DATABASE_URL` | Yes | SQLite file, such as `file:./dev.db` |
| `CORS_ORIGIN` | Yes | Address of the client allowed to call the API |
| `PORT` | No | API port, `4000` by default |

The server does not start if a required variable is missing.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the API and reload on changes |
| `npm run build` | Generate the Prisma client and compile to `dist/` |
| `npm start` | Run the compiled API |
| `npm run typecheck` | Check the types without compiling |
| `npm test` | Run the tests on a separate database |
| `npm run db:migrate` | Apply migrations and generate the Prisma client |
| `npm run db:generate` | Generate the Prisma client only |
| `npm run db:studio` | Browse the database in Prisma Studio |

## Project structure

```text
prisma/
├── schema.prisma    # Data model
└── migrations/      # Database history
src/
├── index.ts         # Express, CORS and Apollo setup
├── env.ts           # Environment variable checks
├── schema.ts        # GraphQL schema, shared by the server and the tests
├── context/         # Identifies the user of each request from the token
├── enums/           # Prisma enums exposed to GraphQL
├── inputs/          # Data the API accepts, with validation rules
├── models/          # Data the API returns
├── resolvers/       # GraphQL queries and mutations
├── services/        # Business rules
├── lib/             # Prisma client, passwords, tokens, auth checker and Prisma errors
└── test/            # Test helpers
```

Each test sits next to the file it covers.

## Data model

- **User** owns categories and transactions.
- **Category** belongs to one user. A user cannot have two categories with the same title.
- **Transaction** belongs to one user and one category, and is either `INCOME` or `EXPENSE`.

Three decisions shape the model:

- **Amounts are stored as integer cents.** `2590` means 25.90, which avoids floating-point rounding errors.
- **A category in use cannot be deleted.** The database rejects it while the category still has transactions, so no history is lost by accident.
- **Transaction dates are calendar days.** The API sends and receives `YYYY-MM-DD`, stored as midnight UTC, so a transaction never moves to another day because of a time zone.
