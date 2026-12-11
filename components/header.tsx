import Link from "next/link";
import { OpenPaletteButton } from "@/components/command-palette";

const nav = [
  { href: "/#work", label: "work" },
  { href: "/#experience", label: "experience" },
  { href: "/#writing", label: "writing" },
  { href: "/#contact", label: "contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-bg/70 backdrop-blur-xl">
      <div aria-hidden className="scroll-progress absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-accent via-accent-2 to-accent-3" />
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5 font-mono text-sm sm:px-8">
        <Link href="/" className="group flex items-center gap-1 text-fg">
          <span className="text-accent">~/</span>
          <span>sushanth</span>
          <span className="text-muted transition-colors group-hover:text-accent">.dev</span>
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-muted transition-colors hover:text-fg">
              <span className="text-accent-3">./</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <OpenPaletteButton />
      </div>
    </header>
  );
}
