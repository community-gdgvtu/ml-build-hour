import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Code2,
  GitPullRequest,
  GraduationCap,
  Lightbulb,
  Rocket,
  Sparkles,
  Trophy,
  Users,
  Wrench,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { GithubIcon } from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/section-header";
import { ProjectCard } from "@/components/project-card";
import { SessionCard } from "@/components/session-card";
import {
  getSiteStats,
  getGalleryProjects,
  getUpcomingSessions,
  getCompletedSessions,
  getPublishedSessions,
} from "@/lib/data";

const learningTracks = [
  {
    title: "Foundations",
    level: "Level 1",
    description: "Understand AI, ML, datasets, features, labels, and how models learn.",
    href: "/learn#foundations",
    icon: Lightbulb,
    color: "bg-[#e8f0fe] text-[#1a73e8]",
  },
  {
    title: "Machine Learning Models",
    level: "Level 2",
    description: "Learn core algorithms like regression, trees, KNN, SVM, and clustering.",
    href: "/learn#ml-models",
    icon: Code2,
    color: "bg-[#e6f4ea] text-[#137333]",
  },
  {
    title: "Deep Learning",
    level: "Level 3",
    description: "Explore neural networks, CNNs, RNNs, transformers, and transfer learning.",
    href: "/learn#deep-learning",
    icon: Sparkles,
    color: "bg-[#fef7e0] text-[#b06000]",
  },
  {
    title: "Generative AI",
    level: "Level 4",
    description: "Build with LLMs, prompts, embeddings, RAG, and AI agents responsibly.",
    href: "/learn#generative-ai",
    icon: Rocket,
    color: "bg-[#fce8e6] text-[#c5221f]",
  },
];

const contributionSteps = [
  {
    title: "Fork the repository",
    description: "Create your own copy of the official Build Hour repository on GitHub.",
    icon: GitPullRequest,
  },
  {
    title: "Build your project",
    description: "Work on a real project during a Build Hour session — code, notebook, or demo.",
    icon: Wrench,
  },
  {
    title: "Open a Pull Request",
    description: "Submit your source code and documentation for review by the organizers.",
    icon: Code2,
  },
  {
    title: "Get published",
    description: "Once approved, your project appears in the public gallery for everyone to learn from.",
    icon: Trophy,
  },
];

export default function Home() {
  const stats = getSiteStats();
  const projects = getGalleryProjects();
  const featured = projects.filter((p) => p.featured);
  const displayProjects = (featured.length > 0 ? featured : projects).slice(0, 3);
  const upcoming = getUpcomingSessions().slice(0, 3);
  const completed = getCompletedSessions().slice(0, 3);
  const allSessions = getPublishedSessions();

  const statItems = [
    { label: "Sessions", value: stats.sessionsCount, note: "Published Build Hour sessions" },
    { label: "Approved projects", value: stats.approvedProjectsCount, note: "Reviewed and published by organizers" },
    { label: "Contributors", value: stats.contributorsCount, note: "Unique contributors from approved projects" },
    { label: "Technologies explored", value: stats.technologiesCount, note: "From session curricula and approved projects" },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-white">
        <div className="absolute inset-0 bg-grid" aria-hidden="true" />
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#e8f0fe] blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#e6f4ea] blur-3xl" aria-hidden="true" />
        <div className="container-page relative py-20 sm:py-24 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-1.5 text-sm font-medium text-muted shadow-sm">
                <span className="flex gap-1" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-google-blue" />
                  <span className="h-2 w-2 rounded-full bg-google-red" />
                  <span className="h-2 w-2 rounded-full bg-google-yellow" />
                  <span className="h-2 w-2 rounded-full bg-google-green" />
                </span>
                GDG On Campus VTU
              </p>
              <h1 className="heading-1 mt-6 text-foreground">
                BUILD HOUR<span className="text-brand">.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-xl leading-9 text-[#3c4043] sm:text-2xl sm:leading-10 font-display font-medium">
                Build. Learn. Submit. Share.
              </p>
              <p className="mt-5 max-w-2xl body-large">
                A community-powered space where developers turn ideas into working projects.
                Learn by building, submit real code through GitHub, and explore what others in the
                GDG On Campus VTU community are creating.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <ButtonLink href="/projects" size="lg">
                  Explore Projects <ArrowRight className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink href="/submit" variant="secondary" size="lg">
                  Submit Your Project
                </ButtonLink>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
                <span className="inline-flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-brand" />
                  Beginner-friendly
                </span>
                <span className="inline-flex items-center gap-2">
                  <GithubIcon className="h-4 w-4 text-brand" />
                  Submissions via GitHub PRs
                </span>
                <span className="inline-flex items-center gap-2">
                  <Users className="h-4 w-4 text-brand" />
                  Built by the community
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-border bg-white p-6 shadow-card sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-semibold text-muted uppercase tracking-wide">How Build Hour works</p>
                  <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">Community-first</span>
                </div>
                <ol className="mt-6 space-y-5">
                  {[
                    { title: "Learn together", desc: "Join a session, pick a track, and explore a real concept.", color: "bg-google-blue" },
                    { title: "Build something real", desc: "Turn ideas into working code, notebooks, or demos.", color: "bg-google-red" },
                    { title: "Submit via Pull Request", desc: "Share your work in the official GitHub repository.", color: "bg-google-yellow" },
                    { title: "Get featured", desc: "Approved projects are published in the community gallery.", color: "bg-google-green" },
                  ].map((step, i) => (
                    <li key={step.title} className="flex gap-4">
                      <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${step.color} text-xs font-bold text-white`}>
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-semibold text-foreground">{step.title}</p>
                        <p className="mt-1 text-sm leading-6 text-muted">{step.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="mt-6 rounded-xl bg-surface-alt p-4 text-sm leading-6 text-muted">
                  <span className="font-semibold text-foreground">Open source by design.</span>{" "}
                  Every submission is a real contribution you can point to.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-white">
        <div className="container-page py-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {statItems.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-border bg-surface-alt/50 p-6">
                <p className="font-display text-4xl font-bold tracking-tight text-foreground">{stat.value}</p>
                <p className="mt-2 text-sm font-semibold text-foreground">{stat.label}</p>
                <p className="mt-1 text-xs leading-5 text-muted">{stat.note}</p>
              </div>
            ))}
          </div>
          {stats.approvedProjectsCount === 0 && (
            <p className="mt-5 text-sm text-muted">
              Stats are calculated from published session and approved project records. No approved community projects have been published yet — be the first to submit.
            </p>
          )}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section-padding bg-background">
        <div className="container-page">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="Community projects"
              title="Built at Build Hour"
              description="Real projects submitted by the community through GitHub pull requests. Explore the code, learn from it, and get inspired."
            />
            <ButtonLink href="/projects" variant="secondary" className="shrink-0">
              View all projects <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>

          {displayProjects.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {displayProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-[#c7d2e0] bg-white p-10 text-center">
              <p className="font-display text-xl font-semibold text-foreground">No projects published yet</p>
              <p className="mt-2 text-muted">Approved community projects will appear here after review.</p>
              <div className="mt-6">
                <ButtonLink href="/submit">Submit the first project</ButtonLink>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Upcoming Build Hours */}
      <section className="section-padding bg-white border-y border-border">
        <div className="container-page">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="What's next"
              title="Upcoming Build Hours"
              description="Planned sessions for the community. Dates and details are published by organizers as they are confirmed."
            />
            <ButtonLink href="/build-hours" variant="secondary" className="shrink-0">
              All sessions <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
          {upcoming.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {upcoming.map((session) => (
                <SessionCard key={session.id} session={session} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-[#c7d2e0] bg-surface-alt/50 p-10 text-center">
              <Calendar className="mx-auto h-8 w-8 text-muted" />
              <p className="mt-4 font-display text-xl font-semibold text-foreground">No upcoming sessions scheduled</p>
              <p className="mt-2 text-muted">Check back soon — new Build Hours will be announced here.</p>
            </div>
          )}
        </div>
      </section>

      {/* Previous / All sessions summary */}
      <section className="section-padding bg-background">
        <div className="container-page">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="Session archive"
              title="Previous Build Hours"
              description="Completed sessions and their community projects. Each session keeps its resources, challenge, and submissions in one place."
            />
          </div>
          {completed.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {completed.map((session) => (
                <SessionCard key={session.id} session={session} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-border bg-white p-8 sm:p-10">
              <div className="max-w-2xl">
                <p className="font-display text-xl font-semibold text-foreground">No completed sessions recorded yet</p>
                <p className="mt-2 text-muted leading-7">
                  This platform is ready for multiple Build Hours. When a session is completed, organizers can update its status and the session will appear here with its projects and resources.
                </p>
                {allSessions.length > 0 && (
                  <p className="mt-4 text-sm text-muted">
                    In the meantime, explore the planned session tracks below or on the <Link href="/build-hours" className="text-brand underline underline-offset-4">Build Hours page</Link>.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Learning Tracks */}
      <section className="section-padding bg-white border-y border-border">
        <div className="container-page">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="Learn by building"
              title="Learning tracks"
              description="Beginner-friendly guides that take you from AI fundamentals to building real projects. No prior ML experience required."
            />
            <ButtonLink href="/learn" variant="secondary" className="shrink-0">
              Explore learning center <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {learningTracks.map((track) => {
              const Icon = track.icon;
              return (
                <Link
                  key={track.title}
                  href={track.href}
                  className="group rounded-2xl border border-border bg-background p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
                >
                  <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${track.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-muted">{track.level}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-foreground group-hover:text-brand transition-colors">
                    {track.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{track.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                    Start learning <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Community Contribution */}
      <section className="section-padding bg-[#1a1a1a] text-white">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide uppercase text-[#8ab4f8]">
                Open source workflow
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Your code belongs in the community.
              </h2>
              <p className="mt-5 text-lg leading-8 text-[#bdc1c6]">
                Build Hour uses a real GitHub pull-request workflow. You learn Git, collaborate like a developer,
                and leave behind a public portfolio of work you actually built.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <ButtonLink href="/submit" size="lg" className="bg-white text-[#1a1a1a] hover:bg-[#f1f3f4]">
                  Read submission guide
                </ButtonLink>
                <a
                  href="https://github.com/gdgocbelagavi/community-gdgvtu-build-hour"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#5f6368] px-6 py-3 text-[15px] font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  <GithubIcon className="h-4 w-4" /> View repository
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                {contributionSteps.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.title} className="rounded-2xl border border-[#3c4043] bg-[#202124] p-6">
                      <div className="flex items-center justify-between gap-4">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#303134] text-[#8ab4f8]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-sm text-[#9aa0a6]">0{i + 1}</span>
                      </div>
                      <h3 className="mt-4 font-display text-lg font-semibold text-white">{step.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-[#bdc1c6]">{step.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hall of Fame Preview */}
      <section className="section-padding bg-background">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Recognition"
                title="Hall of Fame"
                description="Celebrate outstanding community contributions — from best beginner projects to the most innovative builds. Winners are published only when organizers verify results."
              />
              <div className="mt-8 flex flex-wrap gap-3">
                {["Best ML Project", "Best AI Project", "Most Innovative", "Best Beginner Project", "Best Demo", "Top Contributor"].map((c) => (
                  <span key={c} className="rounded-full border border-border bg-white px-4 py-2 text-sm text-[#3c4043]">
                    {c}
                  </span>
                ))}
              </div>
              <div className="mt-8">
                <ButtonLink href="/hall-of-fame" variant="secondary">
                  See Hall of Fame <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-border bg-white p-8 shadow-card">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fef7e0] text-[#b06000]">
                    <Trophy className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-display text-lg font-semibold text-foreground">No winners published yet</p>
                    <p className="text-sm text-muted">Recognition is earned, not fabricated.</p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-7 text-muted">
                  When a Build Hour concludes and organizers verify results, winners will be listed here with their actual projects and contributions. Until then, this space stays honest.
                </p>
                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-sm font-medium text-foreground">Want to be featured?</p>
                  <p className="mt-1 text-sm text-muted">Build something real, document it well, and submit it through a pull request.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-border bg-white py-16">
        <div className="container-page">
          <div className="rounded-3xl bg-brand px-8 py-12 text-white sm:px-12 sm:py-14 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#d2e3fc]">GDG On Campus VTU</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to build something?
              </h2>
              <p className="mt-4 text-lg leading-8 text-[#d2e3fc]">
                Pick a challenge, learn a concept, and ship a project the community can learn from.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <ButtonLink href="/projects" size="lg" className="bg-white text-brand hover:bg-[#f1f3f4]">
                Explore Projects
              </ButtonLink>
              <ButtonLink href="/submit" size="lg" className="bg-transparent border border-white/50 text-white hover:bg-white/10">
                Submit Your Project
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

