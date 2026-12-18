# apps/api — NestJS backend (not started yet)

This folder is reserved for the NestJS REST API. It is built in **Step 3**
of the plan (see `docs/migration-plan.md`), after the homepage is migrated
and approved.

Planned contents:

```
apps/api/
├── src/
│   ├── main.ts, app.module.ts
│   ├── auth/          JWT + refresh tokens, login, roles guard
│   ├── users/         admin users (Super Admin / Admin / Content Editor)
│   ├── content/       editable text and images for every page
│   ├── courses/       categories > courses > sections > topics
│   ├── testimonials/
│   ├── enquiries/     New / Contacted / Follow-up / Converted / Closed
│   ├── blog/
│   ├── media/         image uploads (R2/S3)
│   ├── prisma/        Prisma service
│   └── common/        guards, decorators, error handling
└── prisma/
    ├── schema.prisma
    ├── migrations/
    └── seed.ts
```

REST endpoints are versioned (`/api/v1/...`) and documented with Swagger at
`/api/docs`, so the website and the future React Native app use the same API.
