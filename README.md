# PayloadCMS Boilerplate

A minimal starting point for a Payload CMS + Next.js + React project: one collection for pages built from reusable blocks, three globals (Header, Footer, SiteSettings), a single Hero block as a working example, next-intl wired for one locale and ready to grow, and dynamic sitemap/robots/no-index support out of the box.

## Prerequisites

- Docker and Docker Compose
- Node 24+ and pnpm 11 if you want to run things outside Docker

## First run

1. Copy the env template and fill in a real secret:
   ```bash
   cp .env.example .env
   ```
   Generate `PAYLOAD_SECRET` with, e.g., `openssl rand -base64 32`.

2. Start the dev stack (app + Postgres):
   ```bash
   docker compose -f docker-compose.dev.yml up
   ```

3. In a second terminal, generate the Payload import map and types (only needed once, and again whenever you add/remove collections, globals, or blocks):
   ```bash
   docker compose -f docker-compose.dev.yml exec app pnpm generate:importmap
   docker compose -f docker-compose.dev.yml exec app pnpm generate:types
   ```

4. Generate and apply the first database migration (Payload's Postgres adapter runs with `push: false`, so schema changes are always explicit migrations — see the comment in `application/src/payload.config.ts`):
   ```bash
   docker compose -f docker-compose.dev.yml exec app pnpm payload migrate:create
   docker compose -f docker-compose.dev.yml exec app pnpm payload migrate
   ```

5. Seed an admin user, starter globals, and a home page:
   ```bash
   docker compose -f docker-compose.dev.yml exec app pnpm seed
   ```

6. Visit `http://localhost:3000` for the site and `http://localhost:3000/admin` for the Payload admin panel. Log in with the admin credentials from `.env` (`SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`, defaults `admin@example.com` / `change-me-now`) and change the password.

## Production

`docker-compose.yml` builds the app image (`Dockerfile`, `runner` target) and runs it against Postgres. All required env vars are validated at compose time — see `.env.example`. Run migrations against the target database with the `cms` service (`profiles: [tooling]`):

```bash
docker compose run --rm cms pnpm payload migrate
```

## Project structure

```
application/
  src/
    access/       # read/write access rules, shared across collections and globals
    fields/       # reusable field arrays (slug, link)
    collections/  # Users, Media, Pages
    globals/      # Header, Footer, SiteSettings
    blocks/       # Hero (config.ts + Component.tsx) + RenderBlocks dispatcher
    components/   # Header, Footer, CtaButton, SocialLinks (frontend chrome)
    i18n/         # next-intl routing/navigation/request config
    lib/payload/  # getPageBySlug, getHeader, getFooter
    app/
      (payload)/  # Payload admin panel + REST/GraphQL API routes
      (frontend)/ # public site routes, one [locale] segment
      sitemap.ts, robots.ts
    payload.config.ts
    seed.ts
  messages/       # next-intl message catalogs, one per locale
```

## Adding a new block

1. Create `src/blocks/<Name>/config.ts` (a Payload `Block`) and `Component.tsx` (the React renderer).
2. Register the block in `src/collections/Pages.ts`'s `layout.blocks` array and in `payload.config.ts`'s top-level `blocks` array.
3. Add one `case` to `src/blocks/RenderBlocks.tsx`'s switch statement.
4. Run `pnpm generate:types` so `payload-types.ts` picks up the new block's shape.

## Adding a locale

1. Add the locale code to `src/i18n/routing.ts`'s `locales` array.
2. Add `messages/<code>.json` with the same keys as `messages/en.json`.
3. Widen the `locale as 'en'` casts in `src/lib/payload/*.ts` to include the new code.
4. Update `payload.config.ts`'s `localization.locales` to match.
5. If you need a language switcher, add one to `src/components/Header.tsx` driven by `routing.locales` — none ships by default since there's nothing to switch between with one locale.

## What's deliberately not included

No contact form, no email integration, no illustrated 404, no brand assets or logos, no CI pipeline. Add these per-project as needed — the goal here is the minimum shared skeleton, not a finished product.
