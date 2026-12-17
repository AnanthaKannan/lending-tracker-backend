# Lending Tracker API

Express and TypeScript API using MongoDB (Mongoose) and JWT bearer-token authentication.

## Setup

1. Copy `.env.example` to `.env` and set `MONGODB_URI` and a private `JWT_SECRET` of at least 32 characters.
2. Install dependencies with `npm install`.
3. Start MongoDB locally or provide a MongoDB connection string.
4. Run `npm run dev`.

Use `npm run build` to compile to `dist/` and `npm start` to run the compiled server.

## API

All endpoints are prefixed with `/api`.

| Method | Path | Description |
| --- | --- | --- |
| GET | `/health` | Health check |
| POST | `/auth/register` | Create an account and return a JWT |
| POST | `/auth/login` | Authenticate and return a JWT |
| GET | `/auth/me` | Return the authenticated user |

Registration accepts `{ "name": "...", "email": "...", "password": "..." }`. Login accepts `{ "email": "...", "password": "..." }`. Send the returned token on protected requests as `Authorization: Bearer <token>`.

## Structure

```text
src/
  config/       Environment and MongoDB connection
  controllers/  Request handlers
  middleware/   Authentication and error handling
  models/       Mongoose models
  routes/       API route definitions
  types/        Express request type extensions
  utils/        Shared utilities
  app.ts        Express application
  server.ts     Database connection and HTTP startup
```
