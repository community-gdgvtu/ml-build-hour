import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, ArrowLeft, BookOpen, Target, Wrench, ExternalLink, GitPullRequest, CheckCircle2 } from "lucide-react";
import { Badge, statusTone } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { ProjectCard } from "@/components/project-card";
import { getAllSessions, getSessionBySlug, getProjectsBySession, formatSessionDate } from "@/lib/data";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return getAllSessions().map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const session = getSessionBySlug(params.slug);
  if (!session) return { title: "Session not found" };
  return {
    title: `${session.title} — Build Hour ${String(session.number).padStart(2, "0")}`,
    description: session.shortDescription,
  };
}

export default function SessionDetailPage({ params }: Props) {
  const session = getSessionBySlug(params.slug);
  if (!session) notFound();

  const projects = getProjectsBySession(session.id);

  return (
    <div className="bg-background">
      <section className="border-b border-border bg-white bg-grid">
        <div className="container-page py-14 sm:py-18">
          <Link href="/build-hours" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to Build Hours
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-[#f1f3f4] px-3 py-1 text-xs font-semibold text-[#3c4043]">
              Session {String(session.number).padStart(2, "0")}
            </span>
            <Badge tone={statusTone(session.status)}>
              {session.status.charAt(0).toUpperCase() + session.status.slice(1)}
            </Badge>
            <Badge tone="outline">{session.difficulty}</Badge>
          </div>
          <h1 className="heading-1 mt-5 text-foreground max-w-4xl">{session.title}</h1>
          <p className="mt-5 max-w-3xl body-large">{session.description}</p>

          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-brand" />
              {formatSessionDate(session.date)}
            </span>
            <span className="inline-flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-brand" />
              {session.theme}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-brand" />
              {session.submissionDeadline ? `Deadline: ${formatSessionDate(session.submissionDeadline)}` : "Submission deadline: to be announced"}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/submit">Submit a project</ButtonLink>
            <ButtonLink href="/learn" variant="secondary">Open learning center</ButtonLink>
          </div>
        </div>
      </section>

      <div className="container-page section-padding">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-10">
            {/* Overview / Objectives */}
            <section className="rounded-2xl border border-border bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light text-brand">
                  <Target className="h-5 w-5" />
                </div>
                <h2 className="heading-3 text-foreground">Learning objectives</h2>
              </div>
              <ul className="mt-6 space-y-3">
                {session.learningObjectives.map((obj) => (
                  <li key={obj} className="flex gap-3 text-[#3c4043]">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-google-green mt-0.5" />
                    <span className="leading-7">{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Topics */}
            <section className="rounded-2xl border border-border bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#e6f4ea] text-[#137333]">
                  <BookOpen className="h-5 w-5" />
                </div>
                <h2 className="heading-3 text-foreground">Topics covered</h2>
              </div>
              <p className="mt-4 text-muted leading-7">
                The topics below define the intended learning scope for this session. Organizers can update this list as the session plan is finalized.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {session.topicsCovered.map((topic, i) => (
                  <div key={topic} className="flex items-start gap-3 rounded-xl bg-surface-alt p-4">
                    <span className="mt-0.5 font-mono text-xs font-semibold text-muted">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-sm font-medium text-foreground leading-6">{topic}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Challenge */}
            <section className="rounded-2xl border border-border bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#fef7e0] text-[#b06000]">
                  <Wrench className="h-5 w-5" />
                </div>
                <h2 className="heading-3 text-foreground">Challenge: {session.challenge.title}</h2>
              </div>
              <p className="mt-4 text-[#3c4043] leading-7">{session.challenge.description}</p>
              <div className="mt-6">
                <p className="text-sm font-semibold text-foreground">Starter ideas</p>
                <ul className="mt-3 space-y-2">
                  {session.challenge.starterIdeas.map((idea) => (
                    <li key={idea} className="flex gap-3 text-sm text-muted">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-google-yellow shrink-0" />
                      <span className="leading-6">{idea}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Submission instructions */}
            <section className="rounded-2xl border border-border bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#fce8e6] text-[#c5221f]">
                  <GitPullRequest className="h-5 w-5" />
                </div>
                <h2 className="heading-3 text-foreground">How to submit for this session</h2>
              </div>
              <ol className="mt-6 space-y-4">
                {[
                  { t: "Fork the official repository", d: "Create your own fork of the GDG Build Hour repository on GitHub." },
                  { t: `Create your project folder`, d: `Add your work under submissions/${session.id}/your-github-username/your-project-name/.` },
                  { t: "Add source code and documentation", d: "Include a README.md, your source code, notebooks (if any), and a requirements.txt when applicable." },
                  { t: "Open a Pull Request", d: "Open a PR against the main repository. The PR template will guide you through the required details." },
                  { t: "Pass validation and review", d: "GitHub Actions checks the submission structure. Organizers then review and approve or request changes." },
                ].map((step, i) => (
                  <li key={step.t} className="flex gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-alt text-xs font-bold text-foreground border border-border">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-medium text-foreground">{step.t}</p>
                      <p className="mt-1 text-sm leading-6 text-muted">{step.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href="/submit" size="md">Full submission guide</ButtonLink>
                <a
                  href="https://github.com/gdgocbelagavi/community-gdgvtu-build-hour"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-foreground px-2"
                >
                  Open repository <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-border bg-white p-6">
              <h3 className="font-display text-lg font-semibold text-foreground">Technologies</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {session.technologies.map((t) => (
                  <span key={t} className="rounded-md bg-surface-alt px-2.5 py-1.5 text-xs font-medium text-[#3c4043]">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-white p-6">
              <h3 className="font-display text-lg font-semibold text-foreground">Resources</h3>
              <p className="mt-2 text-sm text-muted">External resources are provided for learning. They are not endorsements.</p>
              <ul className="mt-4 space-y-3">
                {session.resources.map((r) => (
                  <li key={r.url}>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-3 rounded-lg p-2 -mx-2 hover:bg-surface-alt transition-colors"
                    >
                      <ExternalLink className="h-4 w-4 mt-0.5 text-muted shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-foreground group-hover:text-brand transition-colors">{r.title}</p>
                        <p className="text-xs text-muted capitalize">{r.type}</p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-brand-light p-6">
              <h3 className="font-display text-lg font-semibold text-foreground">Session folder</h3>
              <p className="mt-2 text-sm text-muted leading-6">
                Submissions for this session go in:
              </p>
              <code className="mt-3 block rounded-lg bg-white border border-[#d2e3fc] px-3 py-2 text-xs text-[#1967d2] break-all">
                submissions/{session.id}/&lt;your-github&gt;/&lt;project&gt;/
              </code>
            </div>
          </aside>
        </div>
      </div>

      {/* Projects for this session */}
      <section className="border-t border-border bg-white section-padding">
        <div className="container-page">
          <SectionHeader
            eyebrow="Community work"
            title="Projects from this session"
            description="Approved and sample projects associated with this Build Hour. Only approved submissions count as official community projects."
          />
          {projects.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-[#c7d2e0] bg-surface-alt/50 p-10 text-center">
              <p className="font-display text-lg font-semibold text-foreground">No projects published for this session yet</p>
              <p className="mt-2 text-muted">When submissions are approved, they will appear here.</p>
              <div className="mt-6">
                <ButtonLink href="/submit">Submit a project</ButtonLink>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
