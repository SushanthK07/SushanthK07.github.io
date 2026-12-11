# Personal site

Sushanth Kummitha's public portfolio. Next.js 16 App Router, React 19, TypeScript strict, Tailwind CSS v4, Bun. Static export (`output: "export"`) to GitHub Pages, so no request-time SSR, ISR or API routes.

## Layout

| Path | What it is |
|---|---|
| `content/` | All copy and data: `profile.ts`, `work.ts` (case studies), `experience.ts` (roles, education, writing). Edit content here, not in components |
| `app/` | Routes: `/`, `/work/[slug]` (SSG via `generateStaticParams`), `/colophon`, sitemap, robots, OG image |
| `components/` | Server components by default. Client islands only where needed: terminal, count-up, command palette, spotlight tracker |
| `public/sushanth.jpg` | Profile photo |

## Rules

- The site shows who the candidate is in general (Full Stack Engineer, AI Products), never tailored to one job or role. Role-specific framing belongs in tailored resumes, not here.
- This site is public. Only publish facts the candidate has approved; no phone number, no customer or colleague names, no internal details.
- Never mention job searching or being open to roles: colleagues can see the site.
- Keep personal side projects off the site unless the candidate asks.
- Server components by default; add `"use client"` only for real interactivity.
- Every animation must respect `prefers-reduced-motion` and cause no layout shift.
- Use Bun for everything (`bun install`, `bun run`, `bunx`), never npm or yarn.
- Run `bun run check` and `bun run build` before handing off.
- Commit only after the candidate approves.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
