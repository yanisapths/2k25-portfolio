export type ProjectVisibility = "public" | "private";

export type ArchiveProject = {
  name: string;
  description: string;
  year: number;
  /** ISO timestamp used for “last updated” sorting. */
  updated: string;
  visibility: ProjectVisibility;
  madeAt: string;
  builtWith: string[];
  language: string;
  license?: string;
  /** Source repository, when it is public. */
  repo?: string;
  /** Live site, docs, or demo. */
  href?: string;
};

export const archiveProjects: ArchiveProject[] = [
  {
    name: "cve-scanner",
    description:
      "Scan repos for dependency and container vulnerabilities with OSV, npm audit, Trivy, CISA KEV flags, and optional AI risk assessment.",
    year: 2026,
    updated: "2026-12-13T06:54:28Z",
    visibility: "public",
    madeAt: "Personal",
    builtWith: ["Go", "Next.js", "OSV", "Trivy"],
    language: "Go",
    license: "MIT",
    repo: "https://github.com/yanisapths/cve-scanner",
  },
  {
    name: "Groundwork AI Agent",
    description:
      "An AI system analyst with grounded tools and a workflow for development.",
    year: 2026,
    updated: "2026-11-26T14:55:25Z",
    visibility: "public",
    madeAt: "Personal",
    builtWith: ["TypeScript", "LangChain", ],
    language: "TypeScript",
    repo: "https://github.com/yanisapths/sa-agent",
    href: "https://groundwork.mintlify.site",
  },
  {
    name: "clubs-co",
    description: "Clubs product with a Next.js app and a REST API.",
    year: 2026,
    updated: "2026-11-26T14:55:24Z",
    visibility: "public",
    madeAt: "Personal",
    builtWith: ["TypeScript", "Next.js"],
    language: "TypeScript",
    repo: "https://github.com/yanisapths/clubs-co",
  },
  {
    name: "2k25-portfolio",
    description:
      "This site. A personal portfolio built around motion, 3D, and a record of the work.",
    year: 2026,
    updated: "2026-11-26T14:55:23Z",
    visibility: "public",
    madeAt: "Personal",
    builtWith: ["TypeScript", "Next.js", "Three.js", "Motion"],
    language: "TypeScript",
    repo: "https://github.com/yanisapths/2k25-portfolio",
    href: "https://yanisapoongthaisong.vercel.app",
  },
  {
    name: "mystery-chocolate",
    description: "A fortune game that matches you with a chocolate personality.",
    year: 2026,
    updated: "2026-11-26T14:55:22Z",
    visibility: "public",
    madeAt: "Personal",
    builtWith: ["TypeScript", "Next.js"],
    language: "TypeScript",
    repo: "https://github.com/yanisapths/mystery-chocolate",
    href: "https://mystery-chocolate.vercel.app",
  },
  {
    name: "ui-tools-hub",
    description: "UI experiments and tools, including a shape generator.",
    year: 2026,
    updated: "2026-08-08T07:13:00Z",
    visibility: "public",
    madeAt: "Personal",
    builtWith: ["TypeScript", "Next.js"],
    language: "TypeScript",
    repo: "https://github.com/yanisapths/ui-tools-hub",
    href: "https://ui-tools-hub.vercel.app",
  },
  {
    name: "mcp-google-map",
    description: "",
    year: 2026,
    updated: "2026-11-26T00:00:00Z",
    visibility: "private",
    madeAt: "Personal",
    builtWith: ["TypeScript", "Google Places API", "xmcp"],
    language: "TypeScript",
  },
  {
    name: "lampang-abundance",
    description:
      "A guidebook to Lampang through local eyes — places to explore, eat, drink, and stay.",
    year: 2025,
    updated: "2026-11-26T00:00:00Z",
    visibility: "private",
    madeAt: "Personal",
    builtWith: ["TypeScript", "Next.js", "Google Cloud"],
    language: "TypeScript",
    href: "https://lampang.vercel.app",
  },
  {
    name: "dinnerplan-api",
    description:
      "A trivia flow that picks somewhere nearby to eat, based on what you feel like.",
    year: 2025,
    updated: "2026-11-26T00:00:00Z",
    visibility: "private",
    madeAt: "Personal",
    builtWith: ["TypeScript", "Next.js", "AWS",],
    language: "TypeScript",
    href: "https://lampang.vercel.app/dinner-plan",
  },
  {
    name: "planet-3d",
    description: "A 3D planet study.",
    year: 2025,
    updated: "2026-09-14T16:12:29Z",
    visibility: "public",
    madeAt: "Personal",
    builtWith: ["TypeScript", "Three.js", "Next.js"],
    language: "TypeScript",
    repo: "https://github.com/yanisapths/planet-3d",
    href: "https://planet-3d-three.vercel.app",
  },
  {
    name: "Portfolio v2",
    description: "The previous personal site.",
    year: 2023,
    updated: "2023-05-20T09:20:40Z",
    visibility: "public",
    madeAt: "Personal",
    builtWith: ["Next.js", "JavaScript"],
    language: "JavaScript",
    repo: "https://github.com/yanisapths/portfolio-v2",
    href: "https://yanisa-poongthaisong.vercel.app",
  },
];

export const languageColor: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Go: "#00add8",
};
