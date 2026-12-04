import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Calendar, Tag, User, FolderGit2 } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { Badge, statusTone } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { getAllGalleryEntries, getProjectById, getSessionBySlug } from "@/lib/data";

type Props = { params: { id: string } };

export function generateStaticParams() {
  return getAllGalleryEntries().map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = getProjectById(params.id);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.description,
  };
}

export default function ProjectDetailPage({ params }: Props) {
  const project = getProjectById(params.id);
  if (!project) notFound();
  const session = getSessionBySlug(project.sessionId);

  return (
    <div className="bg-background">
      <section className="border-b border-border bg-white">
        <div className="container-page py-14 sm:py-16">
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to projects
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={statusTone(project.status)}>
                  {project.status === "sample" ? "Sample project" : "Approved"}
                </Badge>
                <Badge tone="outline">{project.category}</Badge>
                {project.featured && <Badge tone="blue">Featured</Badge>}
              </div>
              <h1 className="heading-1 mt-5 text-foreground">{project.title}</h1>
              <p className="mt-5 body-large max-w-2xl">{project.description}</p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-[15px] font-semibold text-white hover:bg-brand-dark transition-colors"
                >
                  <GithubIcon className="h-4 w-4" /> View source on GitHub
                </a>
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-3 text-[15px] font-semibold text-foreground hover:bg-surface-alt transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" /> Live demo
                  </a>
                )}
              </div>

              {project.status === "sample" && (
                <div className="mt-8 rounded-xl border border-[#f9e7b8] bg-[#fef7e0] px-5 py-4 text-sm leading-7 text-[#6a4a00]">
                  <span className="font-semibold">Sample entry:</span> This project exists to demonstrate the submission format and folder structure. It is not a real community submission and is not counted in site statistics.
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-border bg-surface-alt shadow-card">
                {project.thumbnail ? (
                  <div className="relative aspect-[16/9] w-full">
                    <Image
                      src={project.thumbnail}
                      alt={`${project.title} thumbnail`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                  </div>
                ) : (
                  <div className="aspect-[16/9] w-full bg-brand-light flex items-center justify-center">
                    <span className="font-display text-4xl font-bold text-brand">
                      {project.title.slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page section-padding">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-8">
            <section className="rounded-2xl border border-border bg-white p-6 sm:p-8">
              <h2 className="heading-3 text-foreground">About this project</h2>
              <p className="mt-4 text-[#3c4043] leading-8">{project.description}</p>

              {project.highlights.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">Highlights</h3>
                  <ul className="mt-4 space-y-3">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-[#3c4043]">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand shrink-0" />
                        <span className="leading-7">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            <section className="rounded-2xl border border-border bg-white p-6 sm:p-8">
              <h2 className="heading-3 text-foreground">Source & documentation</h2>
              <p className="mt-4 text-muted leading-7">
                The full source code and project documentation live in the GitHub repository. Review the README inside the project folder for setup, results, and learning notes.
              </p>
              <div className="mt-6 rounded-xl bg-surface-alt border border-border p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">Repository path</p>
                <code className="mt-2 block text-sm text-foreground break-all">{project.repoPath}</code>
              </div>
              <div className="mt-6 flex flex-wrap gap-4">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark"
                >
                  <GithubIcon className="h-4 w-4" /> Open project folder on GitHub <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-border bg-white p-6">
              <h3 className="font-display text-lg font-semibold text-foreground">Project details</h3>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex gap-3">
                  <User className="h-4 w-4 text-muted mt-0.5 shrink-0" />
                  <div>
                    <dt className="text-muted">Participant</dt>
                    <dd className="mt-0.5 font-medium text-foreground">
                      {project.participant.name}{" "}
                      <a
                        href={`https://github.com/${project.participant.github}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand hover:underline"
                      >
                        (@{project.participant.github})
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Calendar className="h-4 w-4 text-muted mt-0.5 shrink-0" />
                  <div>
                    <dt className="text-muted">Session</dt>
                    <dd className="mt-0.5 font-medium text-foreground">
                      {session ? (
                        <Link href={`/build-hours/${session.slug}`} className="hover:text-brand transition-colors">
                          {project.sessionTitle}
                        </Link>
                      ) : (
                        project.sessionTitle
                      )}
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Tag className="h-4 w-4 text-muted mt-0.5 shrink-0" />
                  <div>
                    <dt className="text-muted">Category</dt>
                    <dd className="mt-0.5 font-medium text-foreground">{project.category}</dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <FolderGit2 className="h-4 w-4 text-muted mt-0.5 shrink-0" />
                  <div>
                    <dt className="text-muted">Status</dt>
                    <dd className="mt-1">
                      <Badge tone={statusTone(project.status)}>
                        {project.status === "sample" ? "Sample" : "Approved"}
                      </Badge>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-border bg-white p-6">
              <h3 className="font-display text-lg font-semibold text-foreground">Technologies</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <span key={t} className="rounded-md bg-surface-alt px-2.5 py-1.5 text-xs font-medium text-[#3c4043]">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {session && (
              <div className="rounded-2xl border border-border bg-brand-light p-6">
                <h3 className="font-display text-lg font-semibold text-foreground">From this session</h3>
                <p className="mt-2 text-sm text-muted leading-6">{session.shortDescription}</p>
                <div className="mt-4">
                  <ButtonLink href={`/build-hours/${session.slug}`} variant="secondary" size="md">
                    View session
                  </ButtonLink>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
