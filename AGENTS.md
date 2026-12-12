# AGENTS.md (Praxis)

## Scope / product

- Work only inside this project root (`/home/samuel/Proyectos/apps/praxis`). Do not touch files outside it.
- If something needed is missing, ambiguous, or not verifiable in-repo, ask before guessing.
- Praxis is a student code-learning platform: LMS for theory + LXP for practicing languages/tools. Prefer changes that support self-paced learning and let learners improve by themselves.

## Monorepo layout (pnpm + Turborepo)

- `apps/web`: SvelteKit web app (landing/public site). Uses `@praxis/ui`.
- `apps/native`: Tauri v2 desktop shell with SvelteKit SPA (`adapter-static`, `fallback: index.html`, dev port `1420` per `vite.config.js`).
- `packages/ui`: shared Svelte 5 component library exported from source (`src/index.ts`, `./styles.css`); no dist build.
- `packages/eslint-config` (`@praxis/eslint-config`), `packages/typescript-config` (shared TS config, e.g. `svelte.json`).
- `docs/adr/`: architecture decisions (sequential, immutable once Accepted; supersede with a new ADR).

## Commands (run from repo root unless noted)

- Install: `pnpm install` (Node `>=24.19`, pnpm `12.29.0` per `package.json`).
- Dev: `pnpm dev` (Turbo). Web only: `pnpm --filter web dev`. Native/Tauri: `pnpm tauri dev` (root script forwards to `apps/native`).
- Build/lint/types/tests: `pnpm build`, `pnpm lint`, `pnpm check-types`, `pnpm test:unit`.
- Format: `pnpm format` / `pnpm format:check`.
- Focused package task: `pnpm --filter web <script>` / `pnpm --filter @praxis/ui <script>` / `pnpm --filter native <script>`.
- Single test (Vitest): `pnpm --filter web test:unit -- src/routes/page.svelte.spec.ts` (or `pnpm --filter @praxis/ui test:unit -- <file>`). Vitest config splits browser (`*.svelte.{test,spec}.{js,ts}`, Playwright Chromium) and node projects.

## Stack / implementation notes

- Svelte 5 + SvelteKit + TypeScript. Follow existing runes/SvelteKit patterns in nearby files.
- `apps/web` landing route (`apps/web/src/routes/+page.svelte`) is the marketing/landing page: motion/scroll uses `gsap` and `lenis`; prefer existing `@praxis/ui` scroll system (`scrollSystem` / `footerParallax`) over ad-hoc scroll listeners.
- Shared UI goes in `packages/ui`; export public API from `packages/ui/src/index.ts` and styles via `packages/ui/src/styles/`.
- `apps/native` is separate from web (Tauri static SPA). It currently has its own dependency versions/scripts (`check` uses `svelte-check`; `check-types` uses `tsc`); don't assume web/native configs are interchangeable.

## Gotchas

- Turbo task graph matters (`turbo.json`): `lint` depends on `^lint`; `check-types` depends on `build` + `^check-types`; `test:unit` depends on `build`. For fast iteration, run the package-local script you need, but use root Turbo tasks for full verification.
- ESLint uses shared `@praxis/eslint-config` (`eslint.config.js` re-exports it). UI disables `svelte/no-navigation-without-resolve` because it doesn't know app routes.
- `apps/web/playwright.config.ts` exists (build+preview on port 4173, `tests/` dir) but there is currently no `tests/` directory; don't invent e2e flows without confirming.
- `git pull origin main` before PRs (CONTRIBUTING). Commit style follows Conventional Commits. Main README claims `pnpm install && pnpm exec turbo run build check-types lint` as setup verification.
