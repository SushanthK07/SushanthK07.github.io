export const experience = [
  {
    company: "needl.ai",
    period: "Apr 2021 – Present",
    roles: [
      { title: "Associate Engineering Manager", period: "Oct 2026 – Present" },
      { title: "Customer Experience Engineering Team Lead", period: "Apr 2024 – Sep 2026" },
      { title: "Senior Software Development Engineer", period: "Oct 2023 – Mar 2024" },
      { title: "Software Development Engineer", period: "Apr 2021 – Sep 2023" },
    ],
    highlights: [
      "Mentored 5 full stack engineers, coaching 2 interns into full-time roles",
      "Built a deal approval workflow platform end to end: React Flow builder, BPMN/DMN compiler, Flowable engine, Express API and Postgres, now pitched to investment firms",
      "Built the remote MCP server, enterprise APIs and a contract-first API layer",
      "Designed product hardening for AI report generation",
      "Monorepo on Bun workspaces, CRA → Vite (~5x faster builds), Bun installs (~15x faster)",
      "Streamed AI answers over SSE, cutting response latency by about 10 seconds",
      "Built the Notes editor, design system components and the admin tool",
    ],
  },
  {
    company: "Larsen & Toubro",
    period: "Jul 2017 – Jul 2019",
    roles: [{ title: "Planning Engineer", period: "Jul 2017 – Jul 2019" }],
    highlights: ["Planned and scheduled construction projects: critical path analysis and cost control"],
  },
] as const;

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
