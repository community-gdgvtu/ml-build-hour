import Link from "next/link";
import Image from "next/image";
import { ExternalLink, ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { Badge, statusTone } from "@/components/ui/badge";
import type { Project } from "@/lib/types";

function ProjectThumb({ project }: { project: Project }) {
  // Use a local SVG if it exists in public; fallback to a generated gradient.
  const initials = project.title
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
  const palettes = [
    ["#e8f0fe", "#1a73e8"],
    ["#e6f4ea", "#137333"],
    ["#fef7e0", "#b06000"],
    ["#fce8e6", "#c5221f"],
  ];
  const idx = project.title.length % palettes.length;
  const [bg, fg] = palettes[idx];

  if (project.thumbnail && project.thumbnail.startsWith("/images/")) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#f1f3f4]">
        <Image
          src={project.thumbnail}
          alt={`${project.title} thumbnail`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
    );
  }

  return (
    <div
      className="relative aspect-[16/9] w-full overflow-hidden flex items-center justify-center"
      style={{ backgroundColor: bg }}
    >
      <span className="font-display text-4xl font-bold" style={{ color: fg }}>
        {initials}
      </span>
      <div className="absolute bottom-3 right-3 flex gap-1.5">
        <span className="h-2 w-2 rounded-full bg-google-blue/60" />
        <span className="h-2 w-2 rounded-full bg-google-red/60" />
        <span className="h-2 w-2 rounded-full bg-google-yellow/70" />
        <span className="h-2 w-2 rounded-full bg-google-green/60" />
      </div>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover">
      <Link href={`/projects/${project.id}`} className="block">
        <ProjectThumb project={project} />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={statusTone(project.status)}>
            {project.status === "sample" ? "Sample" : "Approved"}
          </Badge>
          <Badge tone="outline">{project.category}</Badge>
        </div>
        <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-foreground">
          <Link href={`/projects/${project.id}`} className="hover:text-brand transition-colors">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted line-clamp-3">{project.description}</p>

        <div className="mt-4 space-y-1.5 text-sm text-muted">
          <p>
            <span className="text-foreground/70">By </span>
            <a
              href={`https://github.com/${project.participant.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground hover:text-brand transition-colors"
            >
              @{project.participant.github}
            </a>
          </p>
          <p>
            <span className="text-foreground/70">Session: </span>
            <span>{project.sessionTitle}</span>
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-surface-alt px-2 py-1 text-[11px] font-medium text-[#5f6368]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="rounded-md bg-surface-alt px-2 py-1 text-[11px] font-medium text-[#5f6368]">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-foreground transition-colors"
              aria-label={`View ${project.title} source on GitHub`}
            >
              <GithubIcon className="h-4 w-4" />
              <span>Source</span>
            </a>
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-foreground transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Demo</span>
              </a>
            )}
          </div>
          <Link
            href={`/projects/${project.id}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:text-brand-dark transition-colors"
          >
            Details <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
