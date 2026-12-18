# Aspiration Solutions

Website, admin panel and API for Aspiration Solutions, Panaji, Goa.

```
apps/
  web/        Next.js (App Router, TypeScript, Tailwind CSS): public website + admin panel
  api/        NestJS REST API + Swagger, PostgreSQL + Prisma (from Step 3)
packages/
  shared/     types and constants shared by web, api and the future mobile app
docs/         plan, design system, approved design reference
```

## Run the website locally

Needs Node.js 20.9 or newer and pnpm.

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

Other commands: `pnpm build`, `pnpm lint`, `pnpm typecheck`.

See [docs/migration-plan.md](docs/migration-plan.md) for the step-by-step plan.
