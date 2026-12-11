import { experience, type Highlight } from "@/content/experience";

const VISIBLE = 6;

function HighlightList({ items }: { items: Highlight[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.label} className="flex gap-3 text-[15px] leading-relaxed">
          <span aria-hidden className="mt-1 font-mono text-xs text-accent">▹</span>
          <span className="text-muted">
            <span className="font-medium text-fg">{item.label}.</span> {item.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function ExperienceTimeline() {
  return (
    <ol className="relative space-y-16 pl-8">
      <span aria-hidden className="timeline-line absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-accent via-accent-2 to-accent-3" />
      {experience.map((job) => (
        <li key={job.company} className="relative">
          <span aria-hidden className="absolute -left-8 top-1.5 size-[15px] rounded-full border-2 border-accent bg-bg" />
          <div className="reveal flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-2xl font-semibold">{job.company}</h3>
            <span className="font-mono text-xs text-muted">{job.period}</span>
          </div>
          <p className="reveal mt-2 max-w-2xl text-sm text-muted">{job.blurb}</p>

          <div className="mt-8 space-y-10">
            {job.roles.map((role) => {
              const shown = role.highlights.slice(0, VISIBLE);
              const hidden = role.highlights.slice(VISIBLE);
              return (
                <section key={role.titles[0]!.title} className="reveal spotlight rounded-xl border border-line bg-surface/50 p-5 sm:p-6">
                  <div className="space-y-1">
                    {role.titles.map((title) => (
                      <div key={title.title} className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-medium text-fg">{title.title}</h4>
                        <span className="font-mono text-xs text-accent-2">{title.period}</span>
                      </div>
                    ))}
                  </div>
                  {role.summary && <p className="mt-3 text-sm text-muted">{role.summary}</p>}
                  <div className="mt-5">
                    <HighlightList items={shown} />
                    {hidden.length > 0 && (
                      <details className="group mt-4">
                        <summary className="cursor-pointer list-none font-mono text-xs text-accent hover:underline [&::-webkit-details-marker]:hidden">
                          <span className="group-open:hidden">+ show {hidden.length} more</span>
                          <span className="hidden group-open:inline">− show less</span>
                        </summary>
                        <div className="mt-4">
                          <HighlightList items={hidden} />
                        </div>
                      </details>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        </li>
      ))}
    </ol>
  );
}
