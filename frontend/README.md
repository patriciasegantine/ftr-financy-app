# Financy — Frontend

React client for Financy, a personal finance manager. It talks to the
[Financy API](https://github.com/patriciasegantine/financy-backend) through GraphQL.

## Overview

Financy helps people see where their money goes. They record income and expenses, group them into their own
categories, and get a monthly view of their balance. Each person sees and manages only their own data.

## Features

- Sign up and log in
- Dashboard with the total balance, this month's income and expenses, the latest transactions and the most used
  categories
- Transactions: create, edit, delete, and a paginated list with search, type, category and month filters
- Categories: create, edit, delete and list, with their transaction count
- Profile: change the name

## Tech stack

- **React 19** and **TypeScript**, bundled with **Vite**
- **Apollo Client** for every call to the GraphQL API
- **React Router** for the pages
- **React Hook Form** and **Zod** for the forms
- **Tailwind CSS 4**, with **Radix** for the dialog and the select
- **Vitest** for tests, **Storybook** for the components and **oxlint** for linting

## Getting started

You need Node.js 26 (see `.nvmrc`), npm, and the
[API running locally](https://github.com/patriciasegantine/financy-backend#getting-started).

```bash
npm ci
cp .env.example .env
npm run dev
```

`VITE_BACKEND_URL` in `.env` points to the API, `http://localhost:4000/graphql` by default.
Open http://localhost:5173.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Type-checks and builds for production |
| `npm run preview` | Serves the production build |
| `npm run lint` | Lints the code |
| `npm test` | Runs the tests in watch mode (`npx vitest run` runs them once) |
| `npm run storybook` | Opens the component catalog |

## Project structure

```
src/
├── auth/          session, token storage and the shared auth rules
├── categories/    category queries, types and hook
├── transactions/  transaction queries, types, hooks and the shared form
├── components/    shared UI components, each with its stories
├── lib/           Apollo setup, formatting and date helpers
└── pages/         one folder per page
```

What only one page uses stays in that page's folder. It moves to a shared folder when a second page needs it.

## Key decisions

- **One GraphQL query per screen.** The dashboard asks for its summary, latest transactions and categories in a
  single request.
- **Totals come from the API.** The transaction list is paginated, so balances are summed in the database, not in
  the browser.
- **Fresh data after every change.** Creating, editing or deleting drops the affected lists from the Apollo cache,
  and what is on screen loads again.
- **Filters and page in the URL.** They survive a reload, work with the back button and can be shared.
- **Money in pence.** Amounts are integers from the typed text to the API, so there are no floating-point errors.
- **The month comes from the browser,** in the user's time zone, so the monthly totals match the user's calendar.
- **Our own error messages.** The screens map API error codes to their own text instead of showing raw API
  messages.
- **The token lives in the browser for now.** "Remember me" keeps it in `localStorage`, otherwise in
  `sessionStorage`. An `HttpOnly` cookie with a refresh token is the planned next step.

## Quality

- Tests cover the form rules, money parsing, pagination, filters in the URL and date helpers.
- Every pull request runs lint, tests and the build in GitHub Actions.
