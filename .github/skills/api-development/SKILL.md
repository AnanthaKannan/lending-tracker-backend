---
name: api-development
description: Use when adding, modifying, or reviewing backend API endpoints, request validation, or MongoDB-backed features in this Express and TypeScript repository.
---

# API development

Use this skill when adding or changing backend API endpoints in this repository.

## Repository conventions

- The application is Express with TypeScript, MongoDB through Mongoose, Zod request validation, and JWT bearer authentication.
- Keep routing in `src/routes/`, HTTP handlers in `src/controllers/`, business logic and data access in `src/services/`, Zod schemas in `src/validators/`, Mongoose schemas in `src/models/`, and request middleware in `src/middleware/`.
- Mount new route modules in `src/routes/index.ts`. The app already mounts that router under `/api`.
- Use named exports and `.js` suffixes for relative imports. The project uses NodeNext module resolution.
- Follow the existing `RequestHandler` typing and Express 5 async-handler behavior.
- Keep controllers focused on HTTP concerns: validate input, call a service, and send the appropriate status and response. Put business rules and database access in resource-specific services such as `src/services/auth.service.ts`; controllers should not access Mongoose models directly.
- Put request schemas in a resource-specific validation module such as `src/validators/auth.validation.ts`; do not define Zod schemas inline in controllers.
- Keep implementation focused and avoid adding new dependencies or extra layers beyond the route-controller-service structure.

## Adding an endpoint

1. Read the relevant route, controller, service, validator, model, middleware, and README before editing. Reuse existing helpers and conventions.
2. Add or update a Mongoose model in `src/models/` when persistence is needed. Define schema constraints and timestamps consistently; keep sensitive fields excluded from query results by default.
3. Define resource-specific Zod schemas in `src/validators/<resource>.validation.ts`, export them, and import them into the controller. Validate every untrusted body, query, and path parameter before using it. Follow the auth validators' constraints and `safeParse` pattern; report invalid input as `400` with `HttpError` and do not silently coerce invalid or missing values.
4. Put business rules and persistence operations in a resource-specific service such as `src/services/<resource>.service.ts`. Keep controllers thin: validate input, invoke the service, and translate its result into an HTTP response. Use `requireAuth` for protected endpoints and pass the verified `req.userId` to the service; never trust a client-supplied user ID.
5. Use `HttpError` for expected API failures. Allow unexpected errors to reach the central `errorHandler`; do not add broad catches, leak internal details, or return success-shaped fallbacks.
6. Return only intended public fields. Never expose password hashes, JWT secrets, or other credentials in responses or logs.
7. Mount the router under a clear resource prefix in `src/routes/index.ts` and document public endpoints and request shapes in `README.md`.
8. Add or update focused tests if a test framework exists. At minimum, run `npm run typecheck` and `npm run build`.

## Current layout

```text
src/
  config/       Environment and database configuration
  controllers/  HTTP handlers
  middleware/   Authentication and error handling
  models/       Mongoose models
  routes/       API route definitions
  services/     Business logic and data access
  validators/   Zod request schemas
  utils/        Shared utilities
```

## Response and authentication conventions

- Successful responses use JSON. Follow nearby endpoints' resource envelope where possible (for example, `{ "user": ... }`).
- Expected errors use `{ "error": "..." }` and an appropriate HTTP status.
- Protected routes accept `Authorization: Bearer <token>` and rely on `requireAuth` to validate it.
- Keep authentication and authorization checks on the server; do not treat request body fields as proof of identity.
