import Link from "next/link";
import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-line/60">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-8 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          <span className="text-accent">$</span> built with Next.js App Router, React Server Components and Bun ·{" "}
          <Link href="/colophon/" className="underline decoration-line underline-offset-4 hover:text-fg">
            how this site is built
          </Link>
        </p>
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
