import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { work, getCaseStudy } from "@/content/work";
import { profile } from "@/content/profile";
import { JsonLd } from "@/components/json-ld";

export const dynamicParams = false;

export function generateStaticParams() {
  return work.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getCaseStudy(slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: `/work/${item.slug}/` },
    openGraph: { type: "article", title: item.title, description: item.summary, url: `/work/${item.slug}/` },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getCaseStudy(slug);
  if (!item) notFound();

  const index = work.findIndex((entry) => entry.slug === item.slug);
  const next = work[(index + 1) % work.length]!;

  return (
    <article className="pt-14 sm:pt-20">
      <Link href="/#work" className="font-mono text-xs text-muted hover:text-accent">
        ← cd ../work
      </Link>
      <header className="mt-8">
        <p className="font-mono text-xs text-accent-3">
          {item.kicker} · {item.year}
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{item.title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{item.summary}</p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {item.stack.map((tech) => (
            <li key={tech} className="rounded-md border border-line bg-surface/70 px-2 py-1 font-mono text-xs text-muted">
              {tech}
            </li>
          ))}
        </ul>
      </header>

      <dl className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
        {item.metrics.map((metric) => (
          <div key={metric.label} className="flex flex-col bg-surface/90 p-5">
            <dt className="order-2 mt-2 text-sm text-muted">{metric.label}</dt>
            <dd className="font-mono text-2xl font-semibold text-accent">{metric.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-14 grid gap-12 lg:grid-cols-[200px_1fr]">
        <p className="font-mono text-sm text-accent">## problem</p>
        <p className="reveal text-lg leading-relaxed text-fg/90">{item.problem}</p>

        {item.pillars && (
          <>
            <p className="font-mono text-sm text-accent">## the 3 Rs</p>
            <div className="grid gap-4 md:grid-cols-3">
              {item.pillars.map((pillar) => (
                <section key={pillar.name} className="reveal spotlight flex flex-col rounded-xl border border-line bg-surface/70 p-5">
                  <p className="font-mono text-xs text-accent-3">{pillar.title}</p>
                  <h3 className="mt-2 text-xl font-semibold text-fg">{pillar.name}</h3>
                  <p className="mt-1 text-sm text-accent-2">{pillar.question}</p>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                    {pillar.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span aria-hidden className="text-accent">▹</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </>
        )}

        {item.value && (
          <>
            <p className="font-mono text-sm text-accent">## why it matters</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {item.value.map((point) => (
                <li key={point} className="reveal spotlight rounded-xl border border-line bg-surface/60 p-4 text-sm leading-relaxed text-fg/90">
                  <span aria-hidden className="mr-2 text-accent">✓</span>
                  {point}
                </li>
              ))}
            </ul>
          </>
        )}

        {item.architecture && (
          <>
            <p className="font-mono text-sm text-accent">## architecture</p>
            <ol className="relative space-y-3" aria-label="System architecture, from the browser to the database">
              {item.architecture.map((node, nodeIndex) => (
                <li key={node.name} className="reveal relative">
                  <div className="spotlight flex flex-col gap-1 rounded-xl border border-line bg-surface/70 p-4 sm:flex-row sm:items-center sm:gap-5">
                    <span className="w-24 shrink-0 font-mono text-xs uppercase tracking-wider text-accent-3">{node.layer}</span>
                    <span className="font-medium text-fg">{node.name}</span>
                    <span className="text-sm text-muted sm:ml-auto sm:max-w-sm sm:text-right">{node.detail}</span>
                  </div>
                  {nodeIndex < item.architecture!.length - 1 && (
                    <span aria-hidden className="flow-link mx-auto block h-3 w-px" />
                  )}
                </li>
              ))}
            </ol>
          </>
        )}

        <p className="font-mono text-sm text-accent">## approach</p>
        <ol className="space-y-5">
          {item.approach.map((step, stepIndex) => (
            <li key={step} className="reveal flex gap-4 leading-relaxed text-fg/90">
              <span className="font-mono text-sm text-accent-2">{String(stepIndex + 1).padStart(2, "0")}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <p className="font-mono text-sm text-accent">## result</p>
        <p className="reveal rounded-xl border border-accent/30 bg-accent/5 p-5 text-lg leading-relaxed text-fg">{item.result}</p>
      </div>

      {item.links && (
        <ul className="mt-12 space-y-3">
          {item.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-accent-2 hover:underline">
                {link.label} ↗
              </a>
            </li>
          ))}
        </ul>
      )}

      <Link
        href={`/work/${next.slug}/`}
        className="spotlight group mt-20 flex items-center justify-between rounded-xl border border-line bg-surface/70 p-6 hover:border-accent/40"
      >
        <span>
          <span className="block font-mono text-xs text-muted">next case study</span>
          <span className="mt-1 block text-lg font-medium">{next.title}</span>
        </span>
        <span className="font-mono text-accent transition-transform group-hover:translate-x-1">→</span>
      </Link>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: item.title,
          abstract: item.summary,
          dateCreated: item.year,
          url: `${profile.siteUrl}/work/${item.slug}/`,
          author: { "@type": "Person", name: profile.name, url: profile.siteUrl },
          keywords: item.stack.join(", "),
        }}
      />
    </article>
  );
}
