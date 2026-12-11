"use client";

import { useEffect, useState } from "react";

type Line = { prompt?: boolean; text: string; tone?: "accent" | "muted" | "blue" | "purple" };

const script: Line[] = [
  { prompt: true, text: "whoami" },
  { text: "sushanth · full stack engineer, ai products", tone: "accent" },
  { prompt: true, text: "cat stack.txt" },
  { text: "react · next.js · typescript · node · mcp · claude code", tone: "blue" },
  { prompt: true, text: "lighthouse askneedl --device=mobile" },
  { text: "LCP 9.0s → 4.2s   ✓ 53% faster", tone: "purple" },
  { prompt: true, text: "gh pr list --author=@me --state=merged | wc -l" },
  { text: "2,500+ merged PRs at needl.ai", tone: "muted" },
];

const toneClass = { accent: "text-accent", muted: "text-muted", blue: "text-accent-2", purple: "text-accent-3" };

export function Terminal() {
  const [shown, setShown] = useState<Line[]>([]);
  const [typing, setTyping] = useState("");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;
    const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
    const run = async () => {
      if (reduced) {
        await sleep(0);
        if (!cancelled) setShown(script);
        return;
      }
      await sleep(400);
      for (const line of script) {
        if (cancelled) return;
        if (line.prompt) {
          for (let i = 1; i <= line.text.length; i++) {
            if (cancelled) return;
            setTyping(line.text.slice(0, i));
            await sleep(38 + Math.random() * 40);
          }
          await sleep(220);
          setTyping("");
        } else {
          await sleep(140);
        }
        setShown((previous) => [...previous, line]);
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, []);

  const done = shown.length === script.length;

  return (
    <div className="spotlight overflow-hidden rounded-xl border border-line bg-surface/80 shadow-2xl shadow-black/50 backdrop-blur">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-muted">zsh — ~/sushanth</span>
      </div>
      <pre aria-label="Terminal introduction" className="min-h-[15.5rem] overflow-x-auto p-5 font-mono text-[13px] leading-relaxed">
        {shown.map((line, index) => (
          <div key={index} className={line.prompt ? "text-fg" : toneClass[line.tone ?? "muted"]}>
            {line.prompt && <span className="text-accent">❯ </span>}
            {line.text}
          </div>
        ))}
        {!done && (
          <div className="text-fg">
            <span className="text-accent">❯ </span>
            {typing}
            <span className="caret" />
          </div>
        )}
        {done && (
          <div className="text-fg">
            <span className="text-accent">❯ </span>
            <span className="caret" />
          </div>
        )}
      </pre>
    </div>
  );
}
