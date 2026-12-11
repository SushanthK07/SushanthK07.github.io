"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { profile } from "@/content/profile";
import { work } from "@/content/work";

type Command = { id: string; label: string; hint: string; run: () => void };

const OPEN_EVENT = "palette:open";

export function OpenPaletteButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="flex items-center gap-2 rounded-md border border-line bg-surface/70 px-2.5 py-1.5 text-xs text-muted transition-colors hover:border-accent/50 hover:text-fg"
      aria-label="Open command palette"
    >
      <span>search</span>
      <kbd className="rounded border border-line bg-surface-2 px-1.5 py-0.5 text-[10px]">⌘K</kbd>
    </button>
  );
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const commands = useMemo<Command[]>(() => {
    const go = (href: string) => () => {
      router.push(href);
      close();
    };
    const external = (href: string) => () => {
      window.open(href, "_blank", "noopener,noreferrer");
      close();
    };
    return [
      { id: "home", label: "Go home", hint: "cd ~", run: go("/") },
      { id: "work", label: "Selected work", hint: "ls ./work", run: go("/#work") },
      ...work.map((item) => ({ id: item.slug, label: item.title, hint: "case study", run: go(`/work/${item.slug}/`) })),
      { id: "experience", label: "Experience", hint: "cat experience", run: go("/#experience") },
      { id: "writing", label: "Writing", hint: "ls ./writing", run: go("/#writing") },
      { id: "colophon", label: "How this site is built", hint: "man site", run: go("/colophon/") },
      {
        id: "email",
        label: copied ? "Copied!" : "Copy email address",
        hint: profile.email,
        run: () => {
          void navigator.clipboard.writeText(profile.email).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          });
        },
      },
      { id: "github", label: "Open GitHub", hint: "github.com/SushanthK07", run: external(profile.links.github) },
      { id: "linkedin", label: "Open LinkedIn", hint: "in/sushanthk07", run: external(profile.links.linkedin) },
      { id: "medium", label: "Open Medium", hint: "@sushanthk07dev", run: external(profile.links.medium) },
    ];
  }, [router, close, copied]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return commands;
    return commands.filter((command) => `${command.label} ${command.hint}`.toLowerCase().includes(needle));
  }, [commands, query]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target?.tagName === "INPUT" || target?.tagName === "TEXTAREA";
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      } else if (event.key === "/" && !typing) {
        event.preventDefault();
        setOpen(true);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  if (!open) return null;

  const onInputKey = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") close();
    else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => Math.min(index + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => Math.max(index - 1, 0));
    } else if (event.key === "Enter") {
      results[active]?.run();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-bg/70 px-4 pt-[15vh] backdrop-blur-sm" onClick={close}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onClick={(event) => event.stopPropagation()}
        className="page-enter w-full max-w-lg overflow-hidden rounded-xl border border-line bg-surface shadow-2xl shadow-black/60"
      >
        <div className="flex items-center gap-2 border-b border-line px-4 font-mono text-sm">
          <span className="text-accent">❯</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKey}
            placeholder="Type a command or search…"
            aria-label="Search commands"
            aria-controls="palette-results"
            aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
            className="h-12 w-full bg-transparent text-fg outline-none placeholder:text-muted focus-visible:outline-none"
          />
          <kbd className="rounded border border-line px-1.5 py-0.5 text-[10px] text-muted">esc</kbd>
        </div>
        <ul id="palette-results" role="listbox" className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-6 text-center font-mono text-sm text-muted">command not found</li>}
          {results.map((command, index) => (
            <li
              key={command.id}
              id={`cmd-${command.id}`}
              role="option"
              aria-selected={index === active}
              onMouseEnter={() => setActive(index)}
              onClick={command.run}
              className={`flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-sm ${
                index === active ? "bg-surface-2 text-fg" : "text-muted"
              }`}
            >
              <span>{command.label}</span>
              <span className="truncate font-mono text-xs text-muted">{command.hint}</span>
            </li>
          ))}
        </ul>
        <div className="flex gap-4 border-t border-line px-4 py-2 font-mono text-[10px] text-muted">
          <span>↑↓ navigate</span>
          <span>↵ run</span>
          <span>/ or ⌘K open</span>
        </div>
      </div>
    </div>
  );
}
