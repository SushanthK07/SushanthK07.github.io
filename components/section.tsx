export function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-28 sm:mt-36">
      <h2 id={`${id}-title`} className="reveal mb-10 flex items-center gap-4 font-mono text-sm text-muted">
        <span className="text-accent">{index}</span>
        <span className="text-fg">{title}</span>
        <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-line to-transparent" />
      </h2>
      {children}
    </section>
  );
}
