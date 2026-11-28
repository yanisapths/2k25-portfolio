import { GithubIcon } from "@/components/icons/github";
import { Instagram } from "@/components/icons/instagram";
import { Linkedin } from "@/components/icons/linkedin";
import { archiveLink } from "@/components/navigation/sitemap";
import { archiveProjects, type ArchiveProject } from "@/data/archive";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/yanisa-poongthaisong",
    icon: <Linkedin size={18} color="white" />,
  },
  {
    label: "GitHub",
    href: "https://github.com/yanisapths",
    icon: <GithubIcon size={18} />,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/yani.mmmx/",
    icon: <Instagram size={18} color="white" />,
  },
];

const featured: { key: string; label?: string; useRepo?: boolean }[] = [
  { key: "Groundwork AI Agent", useRepo: true },
  { key: "clubs-co" },
  { key: "lampang-abundance", label: "Lampang Guidebook" },
  { key: "mystery-chocolate" },
];

function projectHref(project: ArchiveProject, useRepo?: boolean) {
  if (useRepo && project.repo) return project.repo;
  return project.href ?? project.repo ?? archiveLink;
}

export function MobileLanding() {
  const projects = featured.flatMap((item) => {
    const project = archiveProjects.find((entry) => entry.name === item.key);
    if (!project) return [];
    return [{ ...project, label: item.label ?? project.name, useRepo: item.useRepo }];
  });

  return (
    <section className="relative flex min-h-dvh flex-col px-5 pb-8 pt-24 md:hidden">
      <div>
        <p className="text-[11px] uppercase tracking-[0.22em] text-teal-300">
          Full-stack developer
        </p>
        <h1 className="mt-2 font-climate-crisis text-4xl uppercase leading-none">
          Yanisa
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-white/75">
          I&apos;m a full-stack engineer in Bangkok, Thailand, currently at
          Arise by INFINITAS. I build web products, and before and after my
          9-to-6 job I spend the rest of my time on design, creative project
          development, learning, and the details that make a product feel
          alive.
        </p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15"
              >
                {social.icon}
              </a>
            ))}
          </div>
          <a
            href="/images/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center gap-1 rounded-full border border-teal-200/20 bg-teal-300/10 px-3 text-sm text-teal-100"
          >
            Resume
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      <div className="mt-8">
        <p className="text-[11px] uppercase tracking-[0.22em] text-white/40">
          Projects
        </p>
        <ul className="mt-1">
          {projects.map((project, index) => {
            const href = projectHref(project, project.useRepo);
            const external = href.startsWith("http");

            return (
              <li key={project.name} className="border-b border-white/10">
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  className="flex min-h-11 items-center gap-3 py-3"
                >
                  <span className="w-5 font-silkscreen text-xs text-teal-300">
                    0{index + 1}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm">
                    {project.label}
                  </span>
                  <span className="text-xs text-white/40">{project.year}</span>
                  <ArrowUpRight size={16} className="text-teal-300" />
                </a>
              </li>
            );
          })}
        </ul>

        <Link
          href={archiveLink}
          className="mt-4 flex min-h-11 items-center justify-between"
        >
          <span className="text-sm text-white/80">All projects</span>
          <span
            className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-300 text-teal-950"
          >
            <ArrowRight size={18} />
          </span>
        </Link>
      </div>
    </section>
  );
}
