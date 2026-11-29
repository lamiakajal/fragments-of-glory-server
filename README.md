# Fragments of Glory — Server

The API server for **Fragments of Glory**, created by **Lamia Kajal**.

> Status: **Phase 1 — foundation.** Only `GET /health` exists. The client works
> without this server; scene data is served from here starting in Phase 3.

The website lives in a separate repository:
[`fragments-of-glory-client`](https://github.com/lamiakajal/fragments-of-glory-client).

## Features (current)

- `GET /health` status endpoint
- Validated environment configuration
- Centralized JSON error handling
- Route → controller → service structure ready for growth
- Security headers (Helmet) and CORS limited to the configured client origin
- Tests with Vitest and Supertest, CI on GitHub Actions

Not included yet, on purpose: database, authentication, CMS, payments, admin tools.

## Technology stack

Node.js, TypeScript (strict), Express, Zod, Vitest, Supertest, ESLint, Prettier.

## Local setup

Requires Node.js 20.11 or newer.

```bash
npm install
cp .env.example .env
npm run dev
```

Check it works: open http://localhost:4000/health

Expected response (values vary):

```json
{
  "status": "ok",
  "service": "fragments-of-glory-server",
  "uptimeSeconds": 3,
  "timestamp": "..."
}
```

## Commands

| Command                | Purpose                                        |
| ---------------------- | ---------------------------------------------- |
| `npm run dev`          | Start with automatic reload                    |
| `npm test`             | Run tests                                      |
| `npm run lint`         | Lint the code                                  |
| `npm run format`       | Format all files                               |
| `npm run format:check` | Check formatting                               |
| `npm run typecheck`    | Type-check                                     |
| `npm run build`        | Compile to `dist/`                             |
| `npm start`            | Run the compiled server                        |
| `npm run check`        | Format check, lint, typecheck, tests and build |

## Environment variables

| Name            | Default                 | Purpose                                   |
| --------------- | ----------------------- | ----------------------------------------- |
| `NODE_ENV`      | `development`           | Runtime mode                              |
| `PORT`          | `4000`                  | Port to listen on                         |
| `CLIENT_ORIGIN` | `http://localhost:3000` | Allowed client origin(s), comma-separated |

Never commit real secrets. `.env` is ignored by Git.

## Architecture

```text
src/
  config/       Environment loading and validation
  routes/       URL → controller mapping
  controllers/  HTTP request/response handling
  services/     Business logic
  middleware/   Error and 404 handlers
  errors/       AppError for safe client-facing errors
  app.ts        Builds the Express app (testable)
  server.ts     Starts the server
tests/          Vitest tests
```

## Git workflow

Work on a branch (for example `chore/EXP-001-server-foundation`), push it, and open a pull request into `main`. CI runs format, lint, typecheck, tests and build.

## Deployment notes

Build with `npm run build`, run with `npm start`. The host provides `PORT`. Set `CLIENT_ORIGIN` to the final website origin. Hosting and secrets are configured by the owner.

## Accessibility notes

Not applicable to this API. Error responses are plain JSON with a stable `code` field.

## Troubleshooting

- **Port already in use:** change `PORT` in `.env`.
- **CORS error in the browser:** make `CLIENT_ORIGIN` match the website origin exactly.
- **"Invalid environment configuration":** compare `.env` with `.env.example`.

## Credits

Created and owned by **Lamia Kajal** — https://github.com/lamiakajal
