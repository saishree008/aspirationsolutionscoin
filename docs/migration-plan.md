# Migration plan (approved 18 Dec 2026)

Full plan with findings: https://claude.ai/artifact/XyemqekLqmShsRX6E3Ffuo

## Starting point

- This repo was empty. There was no earlier code project.
- The approved homepage is a single static HTML + CSS file from the design canvas
  (`docs/design/homepage-approved-canvas.html`). No React, Vite or Next.js.
- The design must not change. Every section is ported with the same values and checked
  with side-by-side screenshots at 390, 820 and 1440 px wide.

## Steps

1. **Project skeleton** — workspace, `apps/web` (Next.js App Router, TypeScript,
   Tailwind CSS), fonts, design tokens, `packages/shared`, docs. *(this step)*
2. **Homepage** — one section at a time, in page order, starting with header + hero +
   trust bar. Text in `apps/web/content/` until the API exists.
3. **API foundation** — NestJS + Swagger, PostgreSQL + Prisma, JWT + refresh tokens,
   roles, enquiries. The homepage form starts saving enquiries.
4. **Admin panel basics** — login, enquiries list, content/courses/testimonials APIs;
   homepage reads from the API. Admins edit content, not layout or styling.
5. **New pages, one at a time** — each designed on the canvas first, then built:
   Courses (+ course detail), About Us, Services (one page for corporate training and
   applications & services, for now), Testimonials, Blog, Contact Us.

Later: Node-capable hosting (the current Hostinger PHP hosting can't run Next.js/NestJS).

## Progress

- Step 1 (skeleton): merged in PR #1.
- Step 2a (first screen: header, phone menu, hero, trust bar): merged in PR #2. Matches the canvas at
  1920, 1440, 1366, 820, 390 and 360 px wide (side-by-side screenshots).
- Step 2b ("Where do you fit in?"): merged in PR #4. Side margins widened site-wide in PR #5.
- Step 2c (rest of the homepage: popular courses, one-month courses, areas of interest, why choose us,
  reviews, contact + enquiry form, footer): compared with the canvas (using the new margins) at
  1833, 1440, 1366, 820 and 390 px. The enquiry form does not send yet (Step 3).

## How sections are ported

- Each section is a component in `apps/web/components/home/` with a CSS Module holding
  the exact values from the canvas (including phone/tablet rules).
- Text and lists live in `apps/web/content/` (later: from the API).
- Images are the exact canvas files, in `apps/web/public/images/`.

## Decisions

- Repo: `saishree008/aspirationsolutionscoin`, changes via pull requests.
- Package manager: pnpm workspaces, no Turborepo for now.
- Services: one page for now.
- Unconfirmed homepage text ("100% Practical", "Industry-Certified Mentors",
  "Parking Available") is kept as-is for now and must be confirmed before launch.
- Links to pages that don't exist yet stay as placeholders.
