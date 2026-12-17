---
name: api-development
description: Create or extend REST API endpoints in this repository using its Express, TypeScript, Mongoose, Zod, and JWT conventions.
---

# API development

Use this skill when adding or changing backend API endpoints in this repository.

## Repository conventions

- The application is Express with TypeScript, MongoDB through Mongoose, Zod request validation, and JWT bearer authentication.
- Keep routing in `src/routes/`, request handlers in `src/controllers/`, Mongoose schemas in `src/models/`, and shared request middleware in `src/middleware/`.
- Mount new route modules in `src/routes/index.ts`. The app already mounts that router under `/api`.
- Use named exports and `.js` suffixes for relative imports. The project uses NodeNext module resolution.
- Follow the existing `RequestHandler` typing and Express 5 async-handler behavior.
- Keep implementation focused. Do not add a service layer or new dependencies unless the feature needs them and existing patterns are insufficient.

## Adding an endpoint

1. Read the relevant route, controller, model, middleware, and README before editing. Reuse existing helpers and conventions.
2. Add or update a Mongoose model in `src/models/` when persistence is needed. Define schema constraints and timestamps consistently; keep sensitive fields excluded from query results by default.
3. Validate request bodies and parameters with Zod before using them. Return a `400` using `HttpError` for invalid input; do not silently coerce invalid or missing values.
4. Put request handling in a controller and route wiring in a route module. Use `requireAuth` for user-specific or otherwise protected endpoints. Do not trust client-supplied user IDs when a verified `req.userId` is available.
5. Use `HttpError` for expected API failures. Allow unexpected errors to reach the central `errorHandler`; do not add broad catches, leak internal details, or return success-shaped fallbacks.
6. Return only intended public fields. Never expose password hashes, JWT secrets, or other credentials in responses or logs.
7. Mount the router under a clear resource prefix in `src/routes/index.ts` and document public endpoints and request shapes in `README.md`.
8. Add or update focused tests if a test framework exists. At minimum, run `npm run typecheck` and `npm run build`.

## Response and authentication conventions

- Successful responses use JSON. Follow nearby endpoints' resource envelope where possible (for example, `{ "user": ... }`).
- Expected errors use `{ "error": "..." }` and an appropriate HTTP status.
- Protected routes accept `Authorization: Bearer <token>` and rely on `requireAuth` to validate it.
- Keep authentication and authorization checks on the server; do not treat request body fields as proof of identity.
