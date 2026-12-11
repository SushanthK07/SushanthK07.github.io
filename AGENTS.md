# Personal site

Sushanth Kummitha's public portfolio: https://sushanthk07.netlify.app

Next.js 16 App Router, React 19, TypeScript strict, Tailwind CSS v4, Bun. Netlify runs the Next.js server and deploys every push to `main`. GitHub Pages only serves `github-pages/`, a redirect to Netlify.

## Layout

| Path | What it is |
|---|---|
| `content/` | All copy and data. Edit content here, not in components: `profile.ts`, `work.ts` (case studies, display order), `experience.ts` (roles, education, fallback writing), `medium.ts` (Medium RSS fetch) |
| `app/` | Routes, layout, sitemap, robots, OG image, icon |
| `components/` | Server components by default. Client islands only: terminal, count-up, command palette, spotlight tracker |
| `public/sushanth.jpg` | Profile photo |
| `github-pages/` | Redirect pages for sushanthk07.github.io, deployed by `.github/workflows/nextjs.yml` |
| `netlify.toml` | Netlify build (runs `bun run check` then `bun run build`) |

## Rendering

| Route | Mode | How |
|---|---|---|
| `/` | ISR | `export const revalidate = 3600`; the Writing list comes from the Medium RSS feed, with a static fallback |
| `/work/[slug]` | SSG | `generateStaticParams`, `dynamicParams = false` |
| `/colophon` | SSR | `RequestInfo` reads `headers()`, which renders the route on every request |

Keep the colophon's route table in step with this table.

## Rules

- The site shows who Sushanth is in general (Full Stack Engineer, AI Products), never tailored to one job. Role-specific framing belongs in tailored resumes.
- The site is public: only facts Sushanth has approved. No phone number, no customer or colleague names, no internal details.
- Never mention job searching or being open to roles: colleagues can see the site.
- Keep personal side projects off the site unless he asks.
- Server components by default; add `"use client"` only for real interactivity.
- Every animation respects `prefers-reduced-motion` and causes no layout shift.
- Bun for everything (`bun install`, `bun run`, `bunx`), never npm or yarn.
- Run `bun run check` and `bun run build` before handing off.
- Commit only after Sushanth approves.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
