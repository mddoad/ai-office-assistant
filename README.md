# AI Office Assistant

A personal AI Office Assistant prototype designed to bring everyday office workflows together in one place.

## Planned Features

Priorities for the prototype:

1. Dashboard
2. AI Chat
3. Task Management
4. Document Management

## Prerequisites

- [Node.js](https://nodejs.org/) and npm

## Installation

From the project directory, install the dependencies:

```bash
npm install
```

## Environment Variables

The application currently requires no environment variables. The
`.env.example` file documents this and can be used as a template when
configuration is added later.

To create a local environment file from the template, run this from the
project directory:

```bash
cp .env.example .env.local
```

In PowerShell, use:

```powershell
Copy-Item .env.example .env.local
```

No `.env.local` file is needed to run the application today. If you add real
credentials in the future, store them only in `.env.local` or a secret
manager. `.env.local` and other real environment files are ignored by Git
and must never be committed. Never put real secrets in `.env.example`.

## Start the Development Server

Run:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To stop the development server, press `Ctrl + C` in the terminal.

## Backend Foundation

The reusable server-side helpers are in `src/lib/server/`. They import
`server-only` and must only be imported by server-side code:

- [`config.ts`](src/lib/server/config.ts) reads optional environment
  variables with `getOptionalEnv` and requires them with `requireEnv` when an
  integration needs them. No variables are currently required.
- [`api-response.ts`](src/lib/server/api-response.ts) provides
  `successResponse` and `errorResponse` for consistent JSON response shapes
  and safe public error messages.
- [`validation.ts`](src/lib/server/validation.ts) provides
  `validateRequest`, which validates untrusted input against a Zod schema and
  returns validated data or sanitized issue details.
- [`logger.ts`](src/lib/server/logger.ts) provides timestamped `info`,
  `warn`, and `error` logs using short event names and allowlisted error
  codes. Do not pass request data, secrets, or exception objects to it.

## Health Check API

`POST /api/health-check` is a minimal API example. It validates a JSON
`message` between 1 and 100 characters and rejects unexpected properties.
For example:

```bash
curl -X POST http://localhost:3000/api/health-check \
  -H "Content-Type: application/json" \
  -d '{"message":"Hello"}'
```

- **200**: the request is valid; the response confirms that the endpoint is
  working.
- **400**: the JSON is malformed or the request does not match the schema.
- **500**: an unexpected server error occurred; the response is generic and
  does not expose internal details.

The endpoint does not store or log the submitted message and does not connect
to a database, AI provider, or other external service.

## Quality Checks

Run the linter and production build from the project directory:

```bash
npm run lint
npm run build
```

## Next.js Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)
