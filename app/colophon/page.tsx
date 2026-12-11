import type { Metadata } from "next";
import { RequestInfo } from "@/components/request-info";

export const metadata: Metadata = {
  title: "How this site is built",
  description: "Rendering strategy, performance, accessibility and SEO choices behind this site.",
  alternates: { canonical: "/colophon/" },
};

const routes = [
  { route: "/", strategy: "ISR (revalidate: 3600)", why: "Pre-rendered for speed; the Writing list comes from my Medium RSS feed and the page regenerates in the background at most once an hour, so new posts appear without a redeploy." },
  { route: "/work/[slug]", strategy: "SSG via generateStaticParams", why: "Every case study is known at build time and pre-rendered to HTML; dynamicParams is off, so unknown slugs 404." },
  { route: "/colophon", strategy: "SSR (dynamic)", why: "Reads request headers with headers(), which opts the route into rendering on every request. The panel above shows it." },
  { route: "/sitemap.xml, /robots.txt", strategy: "Static metadata routes", why: "Generated at build from the same content source, so they never drift." },
  { route: "/opengraph-image", strategy: "Build-time image (next/og)", why: "The social preview is JSX rendered to a PNG once at build." },
];

const choices = [
  {
    title: "Server Components by default",
    body: "Pages, sections and case studies are React Server Components, so they ship zero JavaScript. Only four small islands run in the browser: the terminal, the metric counters, the command palette and the card spotlight.",
  },
  {
    title: "One rendering mode per need",
    body: "SSG where content is fixed, ISR where it changes occasionally, SSR only where the response depends on the request. Netlify runs the Next.js server for ISR and SSR; GitHub Pages now just redirects here.",
  },
  {
    title: "Core Web Vitals",
    body: "No layout shift: images have fixed dimensions and go through the image CDN as AVIF or WebP, and fonts use next/font with size-adjusted fallbacks. Animations use CSS transforms and scroll-driven timelines, so they stay off the main thread and don't hurt INP.",
  },
  {
    title: "Accessibility",
    body: "Semantic landmarks, a skip link, visible focus rings, a keyboard-first command palette with ARIA listbox roles, alt text, native details/summary for expandable lists, and every animation disabled under prefers-reduced-motion.",
  },
  {
    title: "SEO",
    body: "Metadata API per page, canonical URLs, a generated sitemap and robots file, Open Graph images, and JSON-LD structured data (ProfilePage + Person, and CreativeWork per case study).",
  },
  {
    title: "Tooling",
    body: "Next.js 16 App Router, React 19, TypeScript strict mode, Tailwind CSS v4, Bun for installs and scripts, ESLint with the Core Web Vitals rules, deployed by Netlify on every push to main.",
  },
];

export default function ColophonPage() {
  return (
    <article className="pt-14 sm:pt-20">
      <p className="font-mono text-xs text-accent-3">man site</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">How this site is built</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        A small site, built the way I&apos;d build a large one: a deliberate rendering choice per route, almost no
        client JavaScript, and accessibility and SEO treated as features.
      </p>

      <div className="mt-10">
        <RequestInfo />
      </div>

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
