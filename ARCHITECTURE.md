# Project Architecture

This project follows a feature-based layout with centralized shared code. The file structure, import rules, and cleanup guidance below are intended to keep the codebase consistent and avoid duplicate helpers.

## Final folder structure (high level)
- `src/features/<feature>/`
  - `pages/` — top-level React pages for the feature (route-level components)
  - `components/` — small, feature-scoped components used only by this feature
  - `hooks/` — feature-specific React hooks
  - `services/` — data/service helpers scoped to the feature
- `src/shared/`
  - `components/` — shared UI components (grouped by layout/ui/feedback)
  - `utils/` — shared utilities (single source of truth for helpers like `cn`)
  - `types/` — shared TypeScript types and interfaces
- `src/layouts/` — app-level layout wrappers (e.g. `MainLayout.tsx`)
- `src/core/` — app core providers and low-level wiring (keep minimal)

## Where to put things
- Pages: `src/features/<feature>/pages/<PageName>.tsx` (route-level components only).
- Feature components: `src/features/<feature>/components/` for components used only within that feature.
- Shared components: `src/shared/components/{layout,ui,feedback}/` for components used across features.
- Services: `src/features/<feature>/services/` for feature-specific APIs; shared services may live in `src/shared/services` if cross-feature.
- Hooks: `src/features/<feature>/hooks/` for feature-specific hooks; shared hooks go in `src/shared/hooks`.
- Types: `src/shared/types` for types used across the app (prefer `@/shared/types` imports).
- Utilities: `src/shared/utils` is the canonical place for helpers (prefer `@/shared/utils` imports).

## Import rules
- Use the `@` alias for imports from `src/` (e.g. `import { cn } from '@/shared/utils'`).
- Prefer canonical shared modules (`@/shared/*`) for cross-cutting code.
- Prefer feature-local imports for feature-scoped code (relative or `@/features/...`).
- Do not duplicate utility implementations across `src/` — create a single canonical export in `src/shared/utils` and re-export from legacy locations only as bridges.

## Legacy bridge removal checklist
1. Identify bridge/re-export files (thin modules that `export * from` or `export { ... } from '@/shared/...').
2. Update all callers to import the canonical `@/shared/...` path.
3. Convert the bridge files to thin re-exports (if not already).
4. Run `npm run build` and validate no TS/import errors.
5. When all callers use the canonical imports and builds pass, approve deletion of bridge files (manual approval required).

## Final cleanup report

### Current bridge files
- `src/core/utils/generalUtils.ts` — re-exports `cn` from `@/shared/utils` (legacy bridge)
- `src/core/utils/demoStoreUtils.ts` — re-exports demo store types/constants from `@/shared/utils/demoStoreUtils` (legacy bridge)

### Empty folders kept intentionally (scaffolding)
- `src/features/agents/{components,hooks,pages,services}`
- `src/features/requests/{components,hooks,pages,services}`
- `src/features/notifications/{components,hooks,pages,services}`
- `src/features/dashboard/{components,hooks}`
- `src/features/transfers/{components,hooks,services}`
- `src/features/auth/{components,hooks}`

### Duplicate utilities already consolidated
- `cn` helper: canonical at `src/shared/utils/cn.ts`; core duplicate `src/core/utils/generalUtils.ts` converted to re-export.
- `demoStoreUtils`: canonical at `src/shared/utils/demoStoreUtils.ts`; core duplicate converted to re-export.

### Files recommended for future deletion (after verification)
- `src/core/utils/generalUtils.ts` (delete after replacing remaining imports with `@/shared/utils`)
- `src/core/utils/demoStoreUtils.ts` (delete after replacing remaining imports with `@/shared/utils/demoStoreUtils`)

### Safe deletion steps
1. Update all imports to canonical `@/shared/...` paths. 2. Convert legacy bridge files to re-exports (already done). 3. Run `npm run build`. 4. When CI/builds are green and no runtime references remain, delete bridges and run `npm run build` again.

## Search & replacement guidance
- When searching for old import patterns, look for: `@/pages`, `@/lib`, `@/components` used at project root, `@/types` (use `@/shared/types`), and any relative imports that point into `src/core/utils`.

## Notes
- This document is the authoritative guide for where new code should go. Keep bridge files only temporarily during migration; prefer canonical imports in new code.

---

If you want, I can also create a compact checklist file for maintainers describing the exact `grep` commands to find legacy imports and a step-by-step migration script (no automatic deletions). 
