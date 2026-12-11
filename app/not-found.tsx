import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-start justify-center font-mono">
      <p className="text-sm text-muted">
        <span className="text-accent">❯</span> cd {"<this page>"}
      </p>
      <p className="mt-2 text-sm text-warn">zsh: no such file or directory</p>
      <h1 className="mt-8 text-5xl font-semibold">404</h1>
      <Link href="/" className="mt-8 text-sm text-accent-2 hover:underline">
        ← cd ~
      </Link>
    </section>
  );
}
