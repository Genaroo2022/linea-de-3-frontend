# AGENTS.md

## Purpose

This repository is the tenant-specific public frontend for `linea-de-3`.
It is part of a multi-tenant SaaS platform and consumes the shared backend/API located at:

- `C:\proyectos\barberia2\api-shared`

This repo is frontend-only. Backend logic, tenant isolation, auth enforcement, billing state, and data integrity remain owned by `api-shared`.

## Local Platform Context

- Platform root: `C:\proyectos\barberia2`
- Current frontend: `C:\proyectos\barberia2\frontends\linea-de-3 v1`
- Shared backend/API: `C:\proyectos\barberia2\api-shared`

Do not treat this frontend as an isolated product. It is one tenant-facing surface inside a larger multi-tenant platform.

## What This Frontend Is

This app is:

- a React/Vite public-facing marketing and booking frontend
- visually customized for the `linea-de-3` tenant
- expected to call shared public endpoints in `api-shared`
- expected to send tenant context on requests

This app is not:

- the source of truth for tenant isolation
- the source of truth for business rules
- an admin panel
- a backend
- a place to reintroduce runtime dependencies from the previous generator/export flow

## Tenant Contract

The backend contract requires tenant resolution through request headers:

- `x-barbershop-id`
- `x-barbershop-slug`

For this frontend, the operational tenant is:

- `x-barbershop-slug: linea-de-3`

Preserve this unless there is an explicit product decision to change tenant resolution.

## Current API Client State

Current API client file:

- `src/lib/api.js`

Current behavior:

- `BASE_URL` is hardcoded to `https://www.turnify.com.ar`
- tenant header is hardcoded to `x-barbershop-slug: linea-de-3`

Important:

- This is operationally simple but not the desired long-term configuration model.
- Preferred future state is `VITE_API_BASE_URL` plus explicit tenant bootstrap.
- Until that migration is done, do not casually refactor `src/lib/api.js` without verifying every public flow.

## Shared Backend Expectations

From `api-shared`, relevant public endpoints are:

- `GET /api/public/barbershop`
- `GET /api/public/services`
- `GET /api/public/barbers`
- `GET /api/public/gallery`
- `GET /api/public/appointments/occupied`
- `POST /api/public/appointments`

Backend-side tenant isolation and validation live in `api-shared`, especially under:

- `backend/src/public`
- `backend/src/tenant`

Do not duplicate that logic here.

## Frontend Architecture

Primary runtime path:

- `src/main.jsx`
- `src/App.jsx`
- `src/pages/Landing.jsx`

Landing sections:

- `src/components/landing/Navbar.jsx`
- `src/components/landing/Hero.jsx`
- `src/components/landing/Services.jsx`
- `src/components/landing/Manifesto.jsx`
- `src/components/landing/Barbers.jsx`
- `src/components/landing/Gallery.jsx`
- `src/components/landing/Booking.jsx`
- `src/components/landing/Footer.jsx`

The active app is currently a mostly public landing + booking flow. Keep changes aligned with that reality.

## Legacy Notes

There is legacy code left from a prior export/integration flow:

- `src/lib/AuthContext.jsx`
- `src/lib/app-params.js`

These are not part of the current main render path.

Rules for future agents:

- do not reconnect them by accident
- do not use them as the template for new work
- if you decide to delete them, verify imports, build, and lint
- if you keep them, treat them as isolated legacy, not active architecture

## Styling and UX Expectations

This frontend has an intentional visual identity and should not drift into generic template UI.

Current visual characteristics include:

- strong football/barbershop hybrid branding
- green-on-dark palette
- cinematic imagery
- localized image assets for tenant-specific visuals
- footer inspired by `the-noble-cut-main`, but adapted to this project's typography

When editing UI:

- preserve the current visual language
- prefer local assets for key branded imagery
- keep layout decisions responsive and explicit
- avoid introducing fake interactivity such as clickable cursors on non-clickable imagery

## Asset Organization

Current asset locations include:

- `src/assets/images/services/`
- `src/assets/manifesto/`

Guidelines:

- keep assets grouped by section or feature
- import them locally from components
- avoid third-party hotlinked images for core brand visuals

## Engineering Rules

Keep changes:

- small and explicit
- easy to reason about
- low-coupling
- tenant-safe
- easy to revert

Avoid:

- broad refactors without clear product need
- mixing operational, visual, and API concerns in one change
- reintroducing dead code or zombie integrations
- embedding secrets or tenant-sensitive assumptions outside controlled config

## Security Rules

Even though this is a frontend, security still matters.

Do not:

- hardcode secrets
- bypass tenant headers
- assume backend fallback tenant behavior
- implement security-sensitive logic client-side as if it were authoritative
- expose internal admin flows through public UI without explicit backend support

## Validation Checklist Before Handoff

Always try to run:

1. `npm run build`
2. `npm run lint`

And manually verify:

- tenant header still exists in `src/lib/api.js`
- public booking flows still point to shared API endpoints
- no dependency or runtime usage from the previous generator/export flow was reintroduced
- responsive behavior still makes sense on desktop and mobile
- non-interactive elements do not look clickable

## Recommended Next Technical Steps

If future work allows cleanup, the next high-value improvements are:

1. move API base URL to `VITE_API_BASE_URL`
2. bootstrap tenant config from `GET /api/public/barbershop`
3. remove stale legacy files from the previous generator/export flow if no longer needed
4. keep tenant-specific branding in frontend, but tenant rules in backend

