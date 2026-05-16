# Aspire Individual Learning Hub

A multi-page informational website for Aspire Individual Learning Hub — a private homeschool and tuition centre in Nairobi, Kenya. Recreated from https://appeal-weaver.lovable.app/

## Run & Operate

- `pnpm --filter @workspace/aspire-hub run dev` — run the frontend (port assigned by workflow)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS + shadcn/ui
- Routing: wouter
- Animations: framer-motion
- Fonts: Playfair Display (headings), Inter (body)
- API: Express 5 (api-server artifact, currently unused by this site)

## Where things live

- `artifacts/aspire-hub/` — main React/Vite frontend
- `artifacts/aspire-hub/src/pages/` — Home, About, Services, Admissions, Contact, not-found
- `artifacts/aspire-hub/src/components/layout/` — Header, Footer, Layout
- `artifacts/aspire-hub/src/index.css` — CSS variables and theme (maroon primary, gold accent, teal secondary)
- `attached_assets/aspire/logo.png` — Aspire shield/crest logo
- `attached_assets/aspire/hero.jpg` — Hero background image

## Architecture decisions

- Static, no-backend site: all content is hardcoded in component files — no API calls needed.
- Presentation-first architecture: no OpenAPI spec or codegen for this artifact.
- Images imported via `@assets/...` alias pointing to `attached_assets/` directory.
- Color palette: maroon `hsl(350 72% 30%)`, gold `hsl(40 70% 52%)`, teal `hsl(200 55% 38%)`, cream `hsl(40 40% 96%)`.

## Product

Five pages: Home (hero + services overview + about teaser), About (who we are, vision, mission, objectives, approach), Services (6 program cards), Admissions (4-step process, requirements, term dates, application form), Contact (info cards, map, contact form).

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Google Fonts `@import url(...)` must be the very first line of `index.css` (before `@import "tailwindcss"`).
- Images imported via `@assets/aspire/logo.png` alias, not relative paths.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
