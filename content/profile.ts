export const profile = {
  name: "Sushanth Kummitha",
  handle: "SushanthK07",
  role: "Full Stack Engineer, AI Products",
  tagline: "I build AI products end to end, from fast React frontends to the APIs and workflows behind them.",
  summary:
    "Nearly 6 years at needl.ai shipping customer-facing AI products: React and Next.js frontends, enterprise APIs, a remote MCP server in Claude's connector directory, and reliable AI report generation. I lead a full stack team hands-on and push AI coding agents into how we build.",
  location: "India",
  email: "sushanthkummitha@gmail.com",
  siteUrl: "https://sushanthk07.netlify.app",
  links: {
    github: "https://github.com/SushanthK07",
    linkedin: "https://linkedin.com/in/sushanthk07",
    medium: "https://medium.com/@sushanthk07dev",
  },
} as const;

export const headlineMetrics = [
  { value: 7, suffix: " wks", label: "from plan to production", detail: "AI report hardening" },
  { value: 400, suffix: "+", label: "customer sessions on my MCP server", detail: "first 5 months" },
  { value: 85, suffix: "%", label: "code written by coding agents", detail: "4 AI products in < 4 weeks" },
  { value: 53, suffix: "%", label: "faster mobile LCP on AskNeedl", detail: "9.0s → 4.2s, Lighthouse" },
] as const;

export const skills = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Redux", "Zustand", "TanStack Query", "Tailwind CSS", "shadcn/ui", "Vite", "React Flow", "Storybook", "Core Web Vitals"] },
  { group: "Backend & APIs", items: ["Node.js", "Express", "Fastify", "PostgreSQL", "Redis", "MongoDB", "Zod", "OpenAPI", "SSE", "WebSockets", "OAuth 2.1", "MCP", "Flowable (BPMN/DMN)"] },
  { group: "Quality & Ops", items: ["Playwright", "Jest", "Vitest", "OpenTelemetry", "Grafana", "Prometheus", "Docker", "Kubernetes", "GitHub Actions", "AWS"] },
  { group: "AI", items: ["Claude Code skills", "AGENTS.md conventions", "Coding agents", "MCP servers", "Streaming AI answers"] },
] as const;
