# Aspiration Solutions website

Notes for Claude: the decisions made so far. This repository is public, so never
put passwords, private details or internal discussion in it.

@apps/web/AGENTS.md

## Working with the owner

- The owner is not a developer and works on Windows. Explain things briefly, in
  plain words, with exact steps.
- Make one change at a time and check it on phone, tablet and laptop widths.
- Explain big structural changes before making them.
- When the owner sends a picture as a design reference, copy only its design and
  keep our own text, unless told otherwise.
- Work also happens outside this computer. Before starting, check that there are
  no unsaved changes, then run `git pull origin main`.
- Make changes on a branch and merge them through a pull request, not directly
  on `main`.

## Run the site

From the repository root:

```bash
pnpm install   # first time, or after dependencies change
pnpm dev       # http://localhost:3000
```

- Before a pull request: `pnpm lint`, `pnpm typecheck`, `pnpm build`.
- `pnpm dev` writes `apps/web/AGENTS.md`. Keep that file committed, and put
  project notes here instead.
- pnpm 12 refuses packages published less than a day ago. Keep that check on and
  pick a slightly older version.

## What exists

- `apps/web`: Next.js App Router, TypeScript, CSS Modules plus Tailwind.
- `apps/api`: not built yet (planned: NestJS, PostgreSQL, Prisma). The enquiry
  form therefore does not send anything yet.
- An admin panel is planned: admins will edit content, not layout or styling. So
  keep text and lists in `apps/web/content/*.ts`, not inside components.

| Page | Route | Components | Content |
|---|---|---|---|
| Home | `/` | `components/home` | `content/home.ts` |
| Courses | `/courses` | `components/courses` | `content/courses.ts` |
| Services | `/services` | `components/services` | `content/services.ts` |
| About Us | `/about` | `components/about` | `content/about.ts` |
| Privacy, Terms | `/privacy-policy`, `/terms-and-conditions` | `components/legal` | `content/legal.ts` |

- Homepage order: hero and trust bar, Stay ahead, Our diplomas, Our services,
  Why us, Student stories, Founder, Talk to our team.
- Menu: Courses, Services, About Us, plus an Enquire Now button. The legal pages
  are linked only from the footer.
- Contact details, menu and footer links: `content/site.ts`.

## Design rules

The site's current code is the approved design. `docs/design-system.md` and
`docs/design/homepage-approved-canvas.html` describe an older version: do not
copy colours, spacing or sections from them.

- Look: simple, sober, elegant and easy to read. Avoid extra cards, icons,
  gradients, animations and a generic "AI" look.
- Two colours only, "Sky & royal blue":
  - royal blue `#1f5fa8` (hover `#194d89`) for buttons, links and accents
  - pale sky blue `#e4effa` for large areas, with dark blue text `#17335a`
  - everything else white or near white
- The footer is the one dark section: navy `#17335a` with white text.
- "Our diplomas" on the homepage stays on a white background.
- Many component CSS files contain these colour values directly, so a colour
  change means updating them as well as `app/globals.css`.
- Fonts: DM Sans for text, Newsreader for most large headings.
- Side margins are the same on every section and page. Set them only in
  `app/globals.css` (`container-site`, `--page-gutter-base`, `--site-max`).
- The whole site is drawn at 82% (`--site-zoom-base`). Sizes based on the screen
  width or height must be divided by `--site-zoom`.
- Photos of people should show Indian faces. Give a replaced image a new file
  name, or browsers may keep showing the old one.

## Content rules

- Never invent courses, services, numbers, testimonials or claims. Ask the owner.
- Say placement support or job assistance, never a job guarantee.
- Do not show course fees.
- Write for all of India: no city or state in headings, captions or descriptions.
  Location belongs in addresses, maps and the names of organisations.
