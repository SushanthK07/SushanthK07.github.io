import Image from "next/image";
import Link from "next/link";
import { profile, headlineMetrics, skills } from "@/content/profile";
import { work } from "@/content/work";
import { experience, education, writing } from "@/content/experience";
import { Terminal } from "@/components/terminal";
import { CountUp } from "@/components/count-up";
import { Section } from "@/components/section";

const allSkills = skills.flatMap((group) => group.items);

export default function Home() {
  return (
    <>
      <section className="grid items-center gap-12 pt-16 sm:pt-24 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1 font-mono text-xs text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            building AI products at needl.ai
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
            Hi, I&apos;m <span className="gradient-text">Sushanth</span>.
          </h1>
          <p className="mt-3 font-mono text-sm text-accent-2">{profile.role}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="rounded-lg bg-fg px-4 py-2.5 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
            >
              See my work
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-lg border border-line px-4 py-2.5 text-sm transition-colors hover:border-accent/60"
            >
              Get in touch
            </a>
            <span className="hidden font-mono text-xs text-muted sm:inline">
              or press <kbd className="rounded border border-line px-1.5 py-0.5">/</kbd>
            </span>
          </div>
        </div>
        <div className="relative">
          <Terminal />
          <div className="absolute -right-3 -top-16 hidden rotate-[5deg] overflow-hidden rounded-2xl border border-line shadow-2xl shadow-black/60 transition-transform duration-500 hover:rotate-0 hover:scale-105 sm:block">
            <Image
              src="/sushanth.jpg"
              alt="Portrait of Sushanth Kummitha"
              width={96}
              height={128}
              priority
              className="h-[128px] w-[96px] object-cover"
            />
          </div>
        </div>
      </section>

      <section aria-label="Highlights" className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
        {headlineMetrics.map((metric) => (
          <div key={metric.label} className="reveal bg-surface/90 p-5">
            <p className="font-mono text-3xl font-semibold text-fg">
              <CountUp value={metric.value} suffix={metric.suffix} />
            </p>
            <p className="mt-2 text-sm text-fg/90">{metric.label}</p>
            <p className="mt-1 font-mono text-xs text-muted">{metric.detail}</p>
          </div>
        ))}
      </section>

      <Section id="about" index="01" title="about">
        <div className="reveal grid gap-8 sm:grid-cols-[1fr_auto]">
          <div className="space-y-4 text-lg leading-relaxed text-muted">
            <p>{profile.summary}</p>
            <p>
              I care about the parts users feel: how fast the first paint lands, what happens when something fails, and
              whether a status message tells the truth. Before software I planned construction projects at Larsen &amp;
              Toubro, which is where I learned to think in critical paths.
            </p>
          </div>
          <Image
            src="/sushanth.jpg"
            alt=""
            width={180}
            height={240}
            className="hidden h-[240px] w-[180px] rounded-2xl border border-line object-cover transition duration-500 hover:scale-[1.03] sm:block"
          />
        </div>
        <div className="marquee mt-12 overflow-hidden" aria-label="Technologies I work with">
          <ul className="marquee-track">
            {[...allSkills, ...allSkills].map((skill, index) => (
              <li
                key={`${skill}-${index}`}
                aria-hidden={index >= allSkills.length}
                className="whitespace-nowrap rounded-full border border-line bg-surface/70 px-3 py-1 font-mono text-xs text-muted"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="work" index="02" title="selected work">
        <ul className="grid gap-5 sm:grid-cols-2">
          {work.map((item) => (
            <li key={item.slug} className="reveal">
              <Link
                href={`/work/${item.slug}/`}
                className="spotlight group flex h-full flex-col rounded-xl border border-line bg-surface/70 p-6 transition-colors hover:border-accent/40"
              >
                <div className="flex items-center justify-between font-mono text-xs text-muted">
                  <span className="text-accent-3">{item.kicker}</span>
                  <span>{item.year}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-fg">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{item.summary}</p>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4">
                  {item.metrics.slice(0, 2).map((metric) => (
                    <p key={metric.label} className="font-mono text-xs">
                      <span className="text-accent">{metric.value}</span> <span className="text-muted">{metric.label}</span>
                    </p>
                  ))}
                </div>
                <span className="mt-4 font-mono text-xs text-muted transition-colors group-hover:text-accent">
                  read case study <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="experience" index="03" title="experience">
        <ol className="relative space-y-12 pl-8">
          <span aria-hidden className="timeline-line absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-accent via-accent-2 to-accent-3" />
          {experience.map((job) => (
            <li key={job.company} className="reveal relative">
              <span aria-hidden className="absolute -left-8 top-1.5 size-[15px] rounded-full border-2 border-accent bg-bg" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-semibold">{job.company}</h3>
                <span className="font-mono text-xs text-muted">{job.period}</span>
              </div>
              <ul className="mt-3 space-y-1">
                {job.roles.map((role) => (
                  <li key={role.title} className="flex flex-wrap justify-between gap-2 text-sm">
                    <span className="text-fg/90">{role.title}</span>
                    {job.roles.length > 1 && <span className="font-mono text-xs text-muted">{role.period}</span>}
                  </li>
                ))}
              </ul>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {job.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3">
                    <span aria-hidden className="text-accent">▹</span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <div className="reveal mt-14 grid gap-4 sm:grid-cols-2">
          {education.map((item) => (
            <div key={item.school} className="spotlight rounded-xl border border-line bg-surface/60 p-5">
              <p className="font-mono text-xs text-accent-2">{item.period}</p>
              <p className="mt-2 font-medium">{item.school}</p>
              <p className="mt-1 text-sm text-muted">
                {item.degree} · {item.score}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="skills" index="04" title="toolbox">
        <div className="grid gap-5 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.group} className="reveal spotlight rounded-xl border border-line bg-surface/60 p-5">
              <h3 className="font-mono text-sm text-accent">{group.group.toLowerCase()}/</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-md bg-surface-2 px-2 py-1 font-mono text-xs text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="writing" index="05" title="writing">
        <ul className="divide-y divide-line border-y border-line">
          {writing.map((post) => (
            <li key={post.href} className="reveal">
              <a
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-6 py-5"
              >
                <span className="text-lg text-fg transition-colors group-hover:text-accent">{post.title}</span>
                <span className="shrink-0 font-mono text-xs text-muted">
                  {post.platform} · {post.year} <span aria-hidden>↗</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="contact" index="06" title="contact">
        <div className="reveal spotlight rounded-2xl border border-line bg-surface/70 p-8 sm:p-12">
          <p className="max-w-xl text-2xl font-semibold leading-snug sm:text-3xl">
            Building an AI product that has to be fast, reliable and honest with its users, end to end?{" "}
            <span className="gradient-text">Let&apos;s talk.</span>
          </p>
          <div className="mt-8 flex flex-wrap gap-3 font-mono text-sm">
            <a href={`mailto:${profile.email}`} className="rounded-lg bg-accent px-4 py-2.5 font-medium text-bg hover:opacity-90">
              {profile.email}
            </a>
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-line px-4 py-2.5 hover:border-accent/60">
              GitHub ↗
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-line px-4 py-2.5 hover:border-accent/60">
              LinkedIn ↗
            </a>
            <a href={profile.links.medium} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-line px-4 py-2.5 hover:border-accent/60">
              Medium ↗
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
