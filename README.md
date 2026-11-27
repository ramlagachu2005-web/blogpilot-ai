# BlogPilot AI — starter SaaS project

A responsive Next.js starter for a free-to-use AI blogging platform. It includes a working server-side Gemini article-generation endpoint, editable Markdown draft preview, and Markdown export. The project also includes a Prisma schema foundation for users, articles, usage records, and WordPress connections.

## Important scope and safety notes

- This is a deployable MVP foundation, not a finished multi-tenant production SaaS. Authentication, per-user quotas, persistent article saving, encrypted per-user WordPress credentials, background queues, and admin controls still need implementation and security review before public launch.
- No subscription or payment integration is included.
- AI generation requires the site owner to configure a Gemini API key. Free-tier availability, model access, rate limits, and quotas are controlled by Google and may change. Do not promise unlimited generation.
- The starter does not publish to WordPress yet; the Prisma model is only a foundation. Do not collect WordPress passwords until secure credential encryption and account isolation are implemented.

## Local setup

1. Install Node.js 20.9+.
2. Copy `.env.example` to `.env.local`.
3. Add your Gemini API key from https://aistudio.google.com/app/apikey.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open http://localhost:3000.

The generator uses `GEMINI_MODEL` from `.env.local` (default `gemini-2.5-flash`). If that model is unavailable to your account, set a model currently shown as available in Google AI Studio.

## Database setup (optional in this starter)

1. Create a PostgreSQL database.
2. Set `DATABASE_URL` in `.env.local`.
3. Run `npx prisma generate`.
4. Run `npx prisma db push`.

The current UI does not yet persist users or articles to the database.

## Production deployment

Use a Hostinger VPS with Node.js support. Configure environment variables on the server, build with `npm run build`, and run `npm start` behind Nginx with HTTPS. Keep `.env.local` out of source control and never expose `GEMINI_API_KEY` to the browser.

Before public launch, implement authentication, per-user fair-use enforcement, database-backed article storage, encrypted WordPress credentials, CSRF protections where applicable, request logging, abuse prevention, backups, and automated tests.
