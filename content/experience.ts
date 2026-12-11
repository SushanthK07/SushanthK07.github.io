export type Highlight = { label: string; text: string };

export type Role = {
  titles: { title: string; period: string }[];
  summary?: string;
  highlights: Highlight[];
};

export type Job = {
  company: string;
  period: string;
  blurb: string;
  roles: Role[];
};

export const experience: Job[] = [
  {
    company: "needl.ai",
    period: "Apr 2021 – Present",
    blurb: "An AI research and knowledge platform for enterprises and financial institutions. I grew here from engineer to leading the team behind its customer-facing apps.",
    roles: [
      {
        titles: [
          { title: "Associate Engineering Manager", period: "Oct 2026 – Present" },
          { title: "Customer Experience Engineering Team Lead", period: "Apr 2024 – Sep 2026" },
        ],
        summary: "Hands-on tech lead for the full stack team behind Needl's customer-facing web apps.",
        highlights: [
          {
            label: "Mentorship & Engineering Standards",
            text: "Mentored 5 full stack engineers, coaching 2 interns into full-time roles. Shape the team's tech designs, from database schema and API contracts to frontend patterns, and review its React and TypeScript code.",
          },
          {
            label: "Deal Approval Workflow Platform",
            text: "Built a deal approval workflow platform end to end, now pitched to investment firms. Firms model their own process with no code, on a React Flow canvas or through a plain-English assistant that builds it live. A compiler turns it into BPMN 2.0 and DMN 1.3, which run on the Flowable engine with one tenant per firm, behind an Express API and Postgres.",
          },
          {
            label: "AI Report Generation Product Hardening",
            text: "Led product hardening for AI report generation after finding 1 in 8 customer reports failing (122 in 10 months, from 3-hour timeouts to finished reports lost at export). Designed it around the 3 Rs, Robustness, Resilience and Recoverability, on a Temporal-orchestrated flow with checkpointed steps, SLAs, auto-retry, an owner for every one of 24 failure types, live status for users and 15 QA failure drills. Coordinated 7 engineers across 5 teams to make phase one the first product's default flow in 7 weeks, cutting report failures from 1 in 8 to 1 in 200.",
          },
          {
            label: "AI Engineering Enablement",
            text: "Drove adoption of AI coding agents across engineering and product. Wrote 8 of the team's Claude Code skills (app scaffolding, API contracts, cherry-picks, release syncs, daily alert triage) and added pre-commit checks that keep shared AGENTS.md instructions consistent across AI tools. Helped move product managers from external prototyping tools into the codebase, writing the skill they build with; their merged PRs grew from 4 to over 300. The team now runs its daily alert digest through a skill.",
          },
          {
            label: "Remote MCP Server",
            text: "Built Needl's remote MCP server, used by enterprise users from Claude and ChatGPT for over 400 customer sessions in its first 5 months, and took it through Anthropic's review into the Claude connectors directory in July 2026. Wrote its OAuth 2.1 sign-in over Cognito and Auth0 with a consent screen, per-customer tool configuration, moved its tokens to shared encrypted Redis so sign-ins survive redeploys, and added async polling that fixed Claude chat timeouts on 1.5–4.5 minute tool calls.",
          },
          {
            label: "AI Product Sprint",
            text: "Core engineer on 2 of 4 AI products shipped in under 4 weeks (an upgraded AskNeedl and a wealth-advisor assistant) and drove the tech design and delivery of the other 2, built by the team. Coding agents wrote about 85% of the code.",
          },
          {
            label: "Frontend Performance",
            text: "Cut app load times by 25–40% with asset chunking, dynamic imports and lazy loading. On AskNeedl, halved mobile Largest Contentful Paint (9.0s to 4.2s) and raised the desktop Lighthouse score from 91 to 99 by deferring route preloading until after first paint.",
          },
          {
            label: "Enterprise APIs",
            text: "Built Needl's enterprise APIs, letting customers call AskNeedl chat, search and document upload from their own systems: org API keys that act on behalf of individual users, rate limits, usage tracking and SSE streaming.",
          },
          {
            label: "Contract-First API Layer",
            text: "Designed and built a contract-first API layer replacing a 3,600-line OpenAPI file that had drifted from the code: one Zod schema per endpoint validates requests and responses and generates a tailored API reference for each audience. Led the migration of 131 routes, and wrote it up as the company's first engineering blog post.",
          },
          {
            label: "Multi-Brand Theming",
            text: "Built multi-tenant theming across 7 brands from one build: per-organization branding set at runtime from the admin tool, white-label agency subdomains and per-customer MCP tool naming.",
          },
          {
            label: "Incident Response",
            text: "Primary on-call for backend production incidents across three environments. Root-caused and wrote postmortems, including a customer-facing chat outage where one dropped stream triggered about 50 session saves; cut it to 1 and had the fix live within 8 hours of the report. Also root-caused and hotfixed a production sign-in failure that broke MCP login.",
          },
          {
            label: "Monitoring & Alerting",
            text: "Added backend observability and alerting: OpenTelemetry instrumentation, trace IDs on error logs, errors split into user and system faults, failure counters for chat and reports, Grafana alerts as code with paging on critical logs, and a daily alert digest.",
          },
          {
            label: "Monorepo Foundations",
            text: "Built shared foundations for a Bun workspaces monorepo of React, TypeScript and Vite apps: a shadcn/ui and Tailwind component package, Docker build caching so a change to one app no longer rebuilds all 9, and CI unit tests. Migrated React apps from Create React App to Vite (about 5x faster dev server, tests and builds; the admin tool's build went from about 550s to 14s) and moved package management to Bun (about 15x faster installs).",
          },
          {
            label: "AskNeedl Streaming & Citations",
            text: "Redesigned citations in AskNeedl, the AI research assistant, with source pills, grouped hover popups and a resizable side pane, backed by a reusable SSE proxy that streams the ML services' answers to the browser and adds citations server-side.",
          },
          {
            label: "QA & Release Process",
            text: "Set up the team's QA and release process: severity-rated bugs, regression testing, written risk sign-off and a Go/No-Go call before each release, with AI tools used in testing.",
          },
          {
            label: "Report Generation POC",
            text: "Built a Next.js 14 report generation proof of concept to test a new product idea.",
          },
          {
            label: "Single-Domain Routing",
            text: "Moved all apps under a single domain with subpath routing, updating the load balancer and Kubernetes ingress.",
          },
          {
            label: "Chrome Extension & Mobile Apps",
            text: "Maintained the Chrome extension and React Native iOS and Android apps, shipping updates through the Chrome Web Store and Expo.",
          },
        ],
      },
      {
        titles: [{ title: "Senior Software Development Engineer", period: "Oct 2023 – Mar 2024" }],
        highlights: [
          {
            label: "Rendering Performance",
            text: "Built selector-based HOCs that pass only the needed slice of React context to memoized components, cutting unnecessary re-renders in complex features; the pattern was reused in the next version of AskNeedl.",
          },
          {
            label: "UI Test Automation",
            text: "Automated UI testing with Playwright, running the suite daily in GitHub Actions.",
          },
          {
            label: "Streaming Answers",
            text: "Streamed AskNeedl answers to the browser with Server-Sent Events (SSE), cutting response latency by about 10 seconds.",
          },
        ],
      },
      {
        titles: [{ title: "Software Development Engineer", period: "Apr 2021 – Sep 2023" }],
        highlights: [
          { label: "Notes Editor", text: "Built the Notes editor on Plate.js with a custom toolbar for Needl citations and links." },
          {
            label: "Design System",
            text: "Maintained the design system's base components and Storybook stories, and reconciled them against Figma as the product changed.",
          },
          {
            label: "Admin Tool",
            text: "Built an internal admin tool for managing users, organizations and data, with role-based access control (RBAC).",
          },
          { label: "Product Features", text: "Delivered Feed Manager, Portfolio Manager and Connect Sources end to end." },
        ],
      },
    ],
  },
  {
    company: "Larsen & Toubro",
    period: "Jul 2017 – Jul 2019",
    blurb: "Construction and engineering. Where I learned to plan in critical paths before I wrote code.",
    roles: [
      {
        titles: [{ title: "Planning Engineer", period: "Jul 2017 – Jul 2019" }],
        highlights: [
          { label: "Project Planning", text: "Planned and scheduled construction projects, including critical path analysis and cost control." },
        ],
      },
    ],
  },
];

export const education = [
  { school: "NIT Karnataka, Surathkal", degree: "PG, Construction Technology & Management", score: "CGPA 9.44", period: "2019 – 2021" },
  { school: "VNIT Nagpur", degree: "B.Tech, Civil Engineering", score: "CGPA 8.6", period: "2013 – 2017" },
] as const;

export const writing = [
  {
    title: "From Chatbot to Context Engine: Building AskNeedl's Remote MCP Server",
    href: "https://medium.com/@sushanthk07dev/from-chatbot-to-context-engine-building-askneedls-remote-mcp-server-759eb503e829",
    platform: "Medium",
    year: "2025",
  },
  {
    title: "One API Catalog, Many Audiences",
    href: "https://medium.com/@sushanthk07dev/one-api-catalog-many-audiences-453207c72047",
    platform: "Medium",
    year: "2026",
  },
] as const;
