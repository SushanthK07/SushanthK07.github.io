import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How this site is built",
  description: "Rendering strategy, performance, accessibility and SEO choices behind this site.",
  alternates: { canonical: "/colophon/" },
};

const routes = [
  { route: "/", strategy: "Static (SSG)", why: "Content changes rarely; pre-rendered HTML gives the fastest first paint and LCP." },
  { route: "/work/[slug]", strategy: "SSG via generateStaticParams", why: "Every case study is known at build time; dynamicParams is off, so unknown slugs 404." },
  { route: "/colophon", strategy: "Static (SSG)", why: "Documentation page, no per-request data." },
  { route: "/sitemap.xml, /robots.txt", strategy: "Static route handlers", why: "Generated from the same content source, so they never drift." },
  { route: "/opengraph-image", strategy: "Static image generation", why: "Social preview rendered at build time with next/og." },
];

const choices = [
  {
    title: "Server Components by default",
    body: "Pages, sections and case studies are React Server Components, so they ship zero JavaScript. Only five small islands are client components: the terminal, the metric counters, the command palette, the palette button and the card spotlight.",
  },
  {
    title: "Static export for GitHub Pages",
    body: "GitHub Pages serves files, not a Node server, so the site uses output: 'export'. That rules out request-time SSR and ISR here; the same code would run them unchanged on a Node or edge host.",
  },
  {
    title: "Core Web Vitals",
    body: "No layout shift: images have fixed dimensions and fonts use next/font with size-adjusted fallbacks. Animations use CSS transforms and scroll-driven animation timelines, so they stay off the main thread and don't hurt INP.",
  },
  {
    title: "Accessibility",
    body: "Semantic landmarks, a skip link, visible focus rings, keyboard-first command palette with ARIA combobox roles, alt text, and every animation disabled under prefers-reduced-motion.",
  },
  {
    title: "SEO",
    body: "Metadata API per page, canonical URLs, a generated sitemap and robots file, Open Graph images, and JSON-LD structured data (ProfilePage + Person, and CreativeWork per case study).",
  },
  {
    title: "Tooling",
    body: "Next.js 16 App Router, React 19, TypeScript strict mode, Tailwind CSS v4, Bun for installs and scripts, ESLint with the Core Web Vitals rules, and GitHub Actions deploying to GitHub Pages.",
  },
];

export default function ColophonPage() {
  return (
    <article className="pt-14 sm:pt-20">
      <p className="font-mono text-xs text-accent-3">man site</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">How this site is built</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        A small site, built the way I&apos;d build a large one: deliberate rendering per route, almost no client
        JavaScript, and accessibility and SEO treated as features.
      </p>

      <h2 className="mt-16 font-mono text-sm text-accent">## rendering strategy per route</h2>
      <div className="mt-6 overflow-x-auto rounded-xl border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface-2 font-mono text-xs text-muted">
            <tr>
              <th scope="col" className="px-4 py-3 font-normal">route</th>
              <th scope="col" className="px-4 py-3 font-normal">strategy</th>
              <th scope="col" className="px-4 py-3 font-normal">why</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {routes.map((row) => (
              <tr key={row.route} className="bg-surface/60">
                <td className="whitespace-nowrap px-4 py-3 font-mono text-accent-2">{row.route}</td>
                <td className="whitespace-nowrap px-4 py-3">{row.strategy}</td>
                <td className="px-4 py-3 text-muted">{row.why}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-16 font-mono text-sm text-accent">## decisions</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {choices.map((choice) => (
          <section key={choice.title} className="reveal spotlight rounded-xl border border-line bg-surface/60 p-6">
            <h3 className="font-medium">{choice.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{choice.body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
