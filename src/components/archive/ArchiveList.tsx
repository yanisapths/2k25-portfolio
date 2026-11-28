"use client";

import { archiveProjects, languageColor } from "@/data/archive";
import type { ArchiveProject, ProjectVisibility } from "@/data/archive";
import { cn } from "@/lib/utils";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { ArrowUpRight, Search } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";

dayjs.extend(relativeTime);

type SortKey = "latest" | "oldest";
type TypeFilter = "all" | ProjectVisibility;

const sorts: { value: SortKey; label: string }[] = [
  { value: "latest", label: "Latest" },
  { value: "oldest", label: "Oldest" },
];

const stackLogos: Record<string, string> = {
  "Next.js": "/images/logo/next.webp",
  LangChain: "/images/logo/langchain.webp",
  AWS: "/images/logo/aws.webp",
  "Google Cloud": "/images/logo/google-cloud.webp",
  "Google Places API": "/images/logo/google-place.webp",
  Express: "/images/logo/express.webp",
  MongoDB: "/images/logo/mongo.webp",
  MCP: "/images/logo/xmcp.webp",
  xmcp: "/images/logo/xmcp.webp",
  Lovable: "/images/logo/lovable.webp",
};

function visitLabel(href: string) {
  try {
    const host = new URL(href).hostname.replace(/^www\./, "");
    if (host === "github.com") return "GitHub";
    return host;
  } catch {
    return "Open";
  }
}

function matchesQuery(project: ArchiveProject, query: string) {
  const haystack = [
    project.name,
    project.description,
    project.madeAt,
    project.language,
    project.license,
    ...project.builtWith,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return haystack.includes(query);
}

export const ArchiveList = () => {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<TypeFilter>("all");
  const [sort, setSort] = useState<SortKey>("latest");

  const projects = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = archiveProjects.filter((project) => {
      if (type !== "all" && project.visibility !== type) return false;
      if (needle && !matchesQuery(project, needle)) return false;
      return true;
    });

    return filtered.sort((a, b) => {
      const delta = dayjs(b.updated).valueOf() - dayjs(a.updated).valueOf();
      return sort === "latest" ? delta : -delta;
    });
  }, [query, sort, type]);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Find a project</span>
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Find a project..."
            className="h-10 w-full rounded-md border border-white/15 bg-white/5 pl-9 pr-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-white/40"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          <FilterSelect
            label="Type"
            value={type}
            onChange={(value) => setType(value as TypeFilter)}
            options={[
              { value: "all", label: "All" },
              { value: "public", label: "Public" },
              { value: "private", label: "Private" },
            ]}
          />
          <FilterSelect
            label="Sort"
            value={sort}
            onChange={(value) => setSort(value as SortKey)}
            options={sorts}
          />
        </div>
      </div>

      <p className="text-sm text-white/45">
        {projects.length} {projects.length === 1 ? "project" : "projects"}
      </p>

      <div>
        <div className="hidden border-b border-white/10 pb-3 text-xs uppercase tracking-[0.14em] text-white/40 lg:grid lg:grid-cols-[4.5rem_minmax(0,1.7fr)_8.5rem_minmax(0,1.15fr)_minmax(0,10rem)] lg:gap-4">
          <span>Year</span>
          <span>Project</span>
          <span>Made at</span>
          <span>Built with</span>
          <span>Link</span>
        </div>

        {projects.length === 0 ? (
          <p className="py-16 text-center text-white/50">
            No projects match that search.
          </p>
        ) : (
          <ul>
            {projects.map((project) => (
              <li
                key={project.name}
                className="border-b border-white/10 py-5 transition-colors hover:bg-white/[0.03] lg:grid lg:grid-cols-[4.5rem_minmax(0,1.7fr)_8.5rem_minmax(0,1.15fr)_minmax(0,10rem)] lg:items-start lg:gap-4 lg:px-1 [&>*]:min-w-0"
              >
                <div className="mb-2 font-silkscreen text-sm text-white/55 lg:mb-0 lg:pt-1">
                  {project.year}
                </div>
                <ProjectSummary project={project} />
                <div className="mt-3 text-sm text-white/70 lg:mt-1">
                  <span className="mr-2 text-white/35 lg:hidden">Made at</span>
                  {project.madeAt}
                </div>
                <ul className="mt-3 flex flex-wrap items-center gap-1.5 lg:mt-0.5">
                  {project.builtWith.map((tool) => (
                    <StackMark key={tool} name={tool} />
                  ))}
                </ul>
                <div className="mt-3 lg:mt-0.5">
                  <ProjectLink project={project} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

function ProjectLink({ project }: { project: ArchiveProject }) {
  const href = project.href ?? project.repo;
  if (!href) {
    return <span className="text-sm text-white/30">Private</span>;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex max-w-full items-center gap-1 text-sm text-white/80 underline-offset-4 hover:text-white hover:underline"
    >
      <span className="truncate">{visitLabel(href)}</span>
      <ArrowUpRight size={14} className="shrink-0" />
    </a>
  );
}

function ProjectSummary({ project }: { project: ArchiveProject }) {
  const name = project.repo ? (
    <a
      href={project.repo}
      target="_blank"
      rel="noreferrer"
      className="font-semibold text-[#79b8ff] hover:underline"
    >
      {project.name}
    </a>
  ) : (
    <span className="font-semibold text-white">{project.name}</span>
  );

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-2">
        {name}
        <span className="rounded-full border border-white/20 px-2 py-0.5 text-[11px] uppercase tracking-wide text-white/55">
          {project.visibility}
        </span>
      </div>
      {project.description ? (
        <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-white/60">
          {project.description}
        </p>
      ) : null}
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/45">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: languageColor[project.language] ?? "#8b949e" }}
          />
          {project.language}
        </span>
        {project.license ? <span>{project.license} License</span> : null}
        <span>Updated {dayjs(project.updated).fromNow()}</span>
      </div>
    </div>
  );
}

function StackMark({ name }: { name: string }) {
  const src = stackLogos[name];

  return (
    <li className="inline-flex items-center gap-1.5 rounded-full border border-teal-200/20 bg-teal-300/10 px-2.5 py-0.5 text-xs text-teal-100">
      {src ? (
        <Image
          src={src}
          alt=""
          width={14}
          height={14}
          loading="eager"
          className="h-3.5 w-3.5 object-contain"
        />
      ) : null}
      {name}
    </li>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  const current = options.find((option) => option.value === value)?.label ?? label;

  return (
    <label className="relative">
      <span className="sr-only">{label}</span>
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(
          "h-10 appearance-none rounded-md border border-white/15 bg-black/40 pl-3 pr-8 text-sm text-white outline-none",
          "focus:border-white/40"
        )}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value} className="bg-neutral-900">
            {label}: {option.label}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-[10px] text-white/50">
        ▾
      </span>
      <span className="sr-only">{current}</span>
    </label>
  );
}
