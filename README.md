# Financy

Personal finance manager, final challenge of the FTR postgraduate.

- [`backend/`](backend): GraphQL API with Prisma and SQLite
- [`frontend/`](frontend): React app with Vite and Apollo Client

## Running locally

You need Node.js 26 (see the `.nvmrc` in each folder) and npm. Use two terminals: the API first, then the app.

`npm ci` may print `allow-scripts` warnings about packages such as `better-sqlite3`, `prisma` and `esbuild`. They
are expected: the install still works and you don't need to approve anything.

**1. API**

```bash
cd backend
npm ci
cp .env.example .env
```

Generate a secret with `openssl rand -hex 32` and set it as `JWT_SECRET` in `backend/.env`. Then:

```bash
npm run db:migrate
npm run dev
```

The API runs at http://localhost:4000/graphql.

**2. App**

```bash
cd frontend
npm ci
cp .env.example .env
npm run dev
```

Open http://localhost:5173 and create an account. The password needs at least 8 characters, including an
uppercase letter, a lowercase letter, a number and a symbol.

The default ports already match: the app calls the API at `localhost:4000`, and the API accepts requests from
`localhost:5173`. If you change a port, update `VITE_BACKEND_URL` in `frontend/.env` and `CORS_ORIGIN` in
`backend/.env`.

Each folder's README has more details: [backend](backend/README.md) and [frontend](frontend/README.md).
