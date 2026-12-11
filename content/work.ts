export type CaseStudy = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  year: string;
  stack: string[];
  metrics: { value: string; label: string }[];
  problem: string;
  value?: string[];
  pillars?: { title: string; name: string; question: string; points: string[] }[];
  architecture?: { layer: string; name: string; detail: string }[];
  approach: string[];
  result: string;
  links?: { label: string; href: string }[];
};

const caseStudies: CaseStudy[] = [
  {
    slug: "deal-approval-workflows",
    title: "Deal approval workflow platform",
    kicker: "Full stack · Workflow engine · Product",
    summary:
      "No code to fit any firm's approval process: model it on an interactive canvas, or describe it in plain English and watch the assistant build it live. Then every deal runs on it. I built it end to end, from the canvas and a BPMN/DMN compiler to the Flowable engine, the API and Postgres.",
    year: "2026",
    stack: ["React 19", "TypeScript", "React Flow", "Node.js", "Express", "Flowable", "BPMN 2.0", "DMN 1.3", "PostgreSQL", "Docker", "Kubernetes", "TipTap"],
    metrics: [
      { value: "No code", label: "to fit any firm's workflow" },
      { value: "Plain English", label: "assistant builds it live on the canvas" },
      { value: "End to end", label: "UI, compiler, engine, API and database" },
    ],
    problem:
      "At investment firms, deals move through screening, memos, sign-offs and an investment committee, but the process lives in email threads and spreadsheets. Analysts chase sign-offs by hand, senior partners call to ask where a deal stands, and nobody can easily prove who approved what. Every firm also runs this differently, so one hard-coded process doesn't fit anyone.",
    value: [
      "Onboarding a firm needs no code and no engineers: describe the process in plain English and the assistant builds it on the canvas in front of you, or drag steps in yourself.",
      "Nobody chases sign-offs: every approval lands in the right person's task list, with automatic reminders and escalation when a step runs late.",
      "Everyone sees where each deal stands: a board by stage, who it's waiting on, and countdowns to the committee date.",
      "Committee readiness in one place: who has reviewed the pack, who can attend, and blind votes that open only when enough members are ready.",
      "A complete sign-off trail of who decided what and when, ready for compliance.",
      "Each firm models its own process, and changing it never breaks deals already running.",
      "The AI due diligence report and the investment memo sit side by side at the step where they're needed.",
    ],
    architecture: [
      { layer: "frontend", name: "Canvas, assistant & deal room", detail: "React Flow canvas and a plain-English assistant that builds on it live; deal board, pipeline, TipTap memo editor" },
      { layer: "compiler", name: "Template → BPMN 2.0 + DMN 1.3", detail: "Validated, laid out and versioned per publish; routing rules become decision tables" },
      { layer: "engine", name: "Flowable", detail: "One tenant per firm: user tasks, multi-instance votes, timers for reminders and escalation" },
      { layer: "api", name: "Node.js + Express", detail: "Task actions, engine callbacks, plug-in step types and AI automations" },
      { layer: "data", name: "PostgreSQL", detail: "Firms, deals, revisions and documents in a write-through store; Flowable history as the audit trail" },
    ],
    approach: [
      "Frontend: a React Flow canvas where firms add steps (tasks, approvals, votes, meetings, checklists, readiness checks), assign them to roles or named people, and preview a deal's path before it starts. Plus the people side: a deal board with a column per step, a personal pipeline, reminders, and a memo editor beside the AI due diligence report.",
      "Compiler: turns the visual template into BPMN 2.0 with diagram layout and the routing rules into DMN 1.3 decision tables, validates them, and publishes each as a new revision, so running deals stay on the version they started with.",
      "Engine: each firm gets its own Flowable tenant. Parallel votes run as multi-instance tasks with quorum counters (serialised per process so simultaneous votes never race), and timers drive reminders and escalations through HTTP callbacks.",
      "Backend: an Express API over the engine with a plug-in registry. Each step type and each automation, such as generating the AI due diligence report, is one file on the server, and the builder and task cards pick it up with no UI code.",
      "Data and ops: a Postgres-backed store loaded into memory and written through on every change, Flowable's history as the sign-off audit trail, and Docker images deployed to Kubernetes.",
      "Product: a conversational assistant that builds the workflow from plain English, asking about routing and steps and placing each one on the canvas live as you answer. Plus demo tooling so the sales team can walk a deal through every role live.",
    ],
    result:
      "Took it from a prototype to a complete, hosted product that we now pitch to investment firms. One platform runs every firm's process, and each firm models its own without writing code.",
  },
  {
    slug: "askneedl-core-web-vitals",
    title: "Halving AskNeedl's mobile LCP",
    kicker: "Frontend performance",
    summary: "Found that the landing page downloaded every route before painting the chat box, and moved preloading to after first render.",
    year: "2026",
    stack: ["React 19", "Vite", "Lighthouse", "Chrome DevTools Protocol"],
    metrics: [
      { value: "9.0s → 4.2s", label: "mobile LCP" },
      { value: "91 → 99", label: "desktop Lighthouse score" },
      { value: "1.79s → 0.82s", label: "desktop LCP" },
    ],
    problem:
      "AskNeedl's landing page scored 59 on mobile Lighthouse with a 9.2s LCP. The LCP element was just the chat box placeholder, yet about 1.1 MB of JavaScript ran before it could paint.",
    approach: [
      "Measured a baseline properly: logged in, cache cleared through the DevTools protocol before every run, median of 5 runs per device.",
      "Traced the waterfall: 15 lazy routes were preloaded at module load, so every page's chunk started downloading 148 ms in and competed with the landing page for bandwidth and the main thread.",
      "Tried three placements for the preload trigger and measured each. The winner runs preloading inside the protected route, in idle time and in batches of three, after the real page is on screen.",
      "Cross-checked simulated throttling against real DevTools throttling, because simulated LCP was bimodal on this page.",
    ],
    result:
      "Mobile LCP dropped from 9.0s to 4.2s and desktop Lighthouse rose from 91 to 99, with the same bytes shipped: they just load after first paint. Navigation stays instant because pages are still preloaded.",
  },
  {
    slug: "ai-report-product-hardening",
    title: "Product hardening for AI report generation",
    kicker: "Product hardening · Reliability · Architecture",
    summary:
      "1 in 8 AI reports failed. I designed product hardening around three Rs, Robustness, Resilience and Recoverability, on a Temporal-orchestrated flow where every failure has an owner, a status and a way back. Failures fell to 1 in 200.",
    year: "2026",
    stack: ["Temporal", "Node.js", "Python workers", "React"],
    metrics: [
      { value: "1 in 8 → 1 in 200", label: "reports failing, before and after" },
      { value: "3 Rs", label: "robustness, resilience, recoverability" },
      { value: "7 weeks", label: "plan to default flow" },
    ],
    problem:
      "122 of 990 AI reports failed over 10 months. Some jobs hung for 3 hours before timing out, finished reports were lost at the final export step, and analysts recovered by deleting and re-uploading, then waiting again. This was a product problem, not only an engineering one: users lost time and trust.",
    pillars: [
      {
        title: "R1",
        name: "Robustness",
        question: "Fail for a known reason, never silently",
        points: [
          "Catalogued 24 failure types, each with an owner: the user, the system, the worker or an upstream service.",
          "A mandatory error contract for every worker, so no failure goes unclassified.",
          "Bad input caught early and reported once, as one clear verdict for all affected files.",
        ],
      },
      {
        title: "R2",
        name: "Resilience",
        question: "Absorb faults without the user noticing",
        points: [
          "Checkpointed steps on a Temporal orchestrator, with SLAs instead of open-ended 3-hour waits.",
          "Automatic retries with backoff for system faults; bugs fail fast and page the owning team.",
          "Proven in drills: a killed worker is re-dispatched in about 2 minutes, and restarts don't reset the SLA clock.",
        ],
      },
      {
        title: "R3",
        name: "Recoverability",
        question: "When it does fail, get the user back fast",
        points: [
          "Live status and plain-language failures instead of a spinner and a mystery.",
          "A clear owner for every failed run, so it reaches the right team immediately.",
          "Blips and pod restarts recover on their own: the orchestrator retries the step and the run carries on from its checkpoint.",
        ],
      },
    ],
    approach: [
      "Wrote the hardening plan and the architecture: checkpointed steps, failure owners, SLAs, retry rules and terminal-only notifications.",
      "Defined 15 failure drills (5 simulated per user, 10 infrastructure drills) so QA could prove each R before release.",
      "Coordinated ML, platform, app, QA and DevOps on one plan, with the first product going first.",
    ],
    result:
      "Coordinated 7 engineers across ML, platform, app, QA and DevOps. Phase one became the first product's default flow 7 weeks after the plan was announced, and report failures fell from 1 in 8 to 1 in 200.",
  },
  {
    slug: "remote-mcp-server",
    title: "AskNeedl's remote MCP server",
    kicker: "AI integration · Auth",
    summary: "Built the MCP server that lets Claude and ChatGPT users query Needl, and took it through Anthropic's review into the Claude connectors directory.",
    year: "2025 – 2026",
    stack: ["MCP", "Streamable HTTP", "OAuth 2.1", "Cognito", "Auth0", "Redis"],
    metrics: [
      { value: "400+", label: "customer sessions in 5 months" },
      { value: "Jul 2026", label: "listed in Claude's directory" },
      { value: "1.5–4.5 min", label: "tool calls kept alive" },
    ],
    problem:
      "Enterprise users wanted their research assistant inside Claude and ChatGPT, not in another tab. That meant a server those clients could discover, sign into and call safely.",
    approach: [
      "Built the remote MCP server with streamable HTTP and per-customer tool configuration.",
      "Wrote OAuth 2.1 sign-in over Cognito and Auth0, with a consent screen.",
      "Moved tokens to shared encrypted Redis so sign-ins survive redeploys.",
      "Fixed Claude chat timeouts on long tool calls with an async start-then-poll flow.",
    ],
    result:
      "Listed in Claude's connector directory in July 2026, with 400+ customer sessions in its first 5 months.",
    links: [
      {
        label: "Read: From Chatbot to Context Engine (Medium)",
        href: "https://medium.com/@sushanthk07dev/from-chatbot-to-context-engine-building-askneedls-remote-mcp-server-759eb503e829",
      },
    ],
  },
  {
    slug: "multi-brand-theming",
    title: "Multi-brand theming across 7 brands",
    kicker: "Design systems",
    summary: "One codebase, seven brands: branding per organization at runtime, white-label subdomains, and per-customer tool naming.",
    year: "2025 – 2026",
    stack: ["React", "TypeScript", "Tailwind CSS", "Design tokens"],
    metrics: [
      { value: "7", label: "brands from one build" },
      { value: "Runtime", label: "branding per organization" },
    ],
    problem:
      "Partners and agencies needed the product under their own brand. Forking builds per brand would have multiplied every release.",
    approach: [
      "Centralised branding into a typed schema and design tokens shared by every app.",
      "Made branding a per-organization setting, editable in the admin tool and applied at runtime.",
      "Added white-label agency subdomains and per-customer naming for MCP tools.",
    ],
    result: "Seven brands run from the same build, and a new brand is configuration, not code.",
  },
  {
    slug: "contract-first-api",
    title: "Contract-first API layer",
    kicker: "APIs · Developer experience",
    summary: "Replaced a 3,600-line hand-written OpenAPI file with one Zod schema per endpoint that validates traffic and generates the docs.",
    year: "2026",
    stack: ["Zod", "OpenAPI", "Express", "TypeScript"],
    metrics: [
      { value: "131", label: "routes migrated" },
      { value: "3,600", label: "lines of drifting docs retired" },
    ],
    problem:
      "The API reference was a file maintained by hand, so it drifted from the code: it documented fields the server never sent.",
    approach: [
      "Made one Zod schema per endpoint the single source of truth.",
      "Validated requests and observed responses against the same schema.",
      "Generated a tailored API reference for each audience from those schemas.",
    ],
    result: "Docs can no longer drift from the code. The work became the company's first engineering blog post.",
    links: [
      { label: "Read: One API Catalog, Many Audiences (Medium)", href: "https://medium.com/@sushanthk07dev/one-api-catalog-many-audiences-453207c72047" },
    ],
  },
  {
    slug: "ai-engineering-enablement",
    title: "AI engineering enablement",
    kicker: "AI-native development",
    summary: "Wrote the Claude Code skills and conventions my team builds with, and helped product managers ship in the codebase.",
    year: "2025 – 2026",
    stack: ["Claude Code", "Skills", "AGENTS.md", "Pre-commit hooks"],
    metrics: [
      { value: "8", label: "skills authored" },
      { value: "4 → 300+", label: "merged PRs from PMs" },
      { value: "85%", label: "agent-written code in a 4-product sprint" },
    ],
    problem:
      "AI coding tools were used ad hoc. Instructions drifted between tools, repeated work was redone by hand, and product managers prototyped outside the codebase.",
    approach: [
      "Wrote 8 Claude Code skills: app scaffolding, API contracts, cherry-picks, release syncs and daily alert triage.",
      "Added pre-commit checks that keep shared AGENTS.md instructions consistent across AI tools.",
      "Wrote the skill product managers build with, so their prototypes live in the real codebase.",
    ],
    result: "Product managers went from 4 merged PRs to over 300, and the team runs its daily alert triage through a skill.",
  },
];

const displayOrder = [
  "deal-approval-workflows",
  "ai-report-product-hardening",
  "remote-mcp-server",
  "ai-engineering-enablement",
  "askneedl-core-web-vitals",
  "contract-first-api",
  "multi-brand-theming",
];

export const work: CaseStudy[] = displayOrder.map((slug) => {
  const item = caseStudies.find((entry) => entry.slug === slug);
  if (!item) throw new Error(`Unknown case study: ${slug}`);
  return item;
});

export const getCaseStudy = (slug: string) => work.find((item) => item.slug === slug);
