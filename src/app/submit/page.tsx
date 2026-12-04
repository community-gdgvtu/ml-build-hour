import type { Metadata } from "next";
import { GitFork, FolderPlus, FileCode2, GitPullRequest, CheckCircle2, ShieldCheck, ExternalLink, AlertTriangle } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";

export const metadata: Metadata = {
  title: "Submit a Project",
  description: "Learn how to submit your Build Hour project to GDG On Campus VTU through a GitHub Pull Request.",
};

const steps = [
  {
    icon: GitFork,
    title: "Fork the repository",
    description: "Go to the official GitHub repository and click Fork. This creates your own copy where you can work safely.",
    detail: "Repository: github.com/gdgocbelagavi/community-gdgvtu-build-hour",
  },
  {
    icon: FolderPlus,
    title: "Create your project folder",
    description: "Inside your fork, create a folder under the correct session using this structure:",
    code: `submissions/
  build-hour-01/
    your-github-username/
      your-project-name/
        README.md
        src/
        notebooks/        (optional)
        assets/           (optional)
        requirements.txt  (if using Python)`,
  },
  {
    icon: FileCode2,
    title: "Add your code and documentation",
    description: "Include your actual source code, notebooks, and a complete README.md. Your README should explain what you built, how to run it, and what you learned.",
    detail: "See the sample submission in the repository for reference.",
  },
  {
    icon: GitPullRequest,
    title: "Open a Pull Request",
    description: "Commit your changes and open a Pull Request to the official repository's main branch. Fill out the PR template completely.",
    detail: "Never commit directly to the main branch of the official repository.",
  },
  {
    icon: CheckCircle2,
    title: "Pass automated validation",
    description: "GitHub Actions will check your submission structure, required files, and basic safety rules. Fix any issues the validator reports.",
    detail: "Validation checks structure and documentation — it does not run your code.",
  },
  {
    icon: ShieldCheck,
    title: "Organizer review & publish",
    description: "Organizers review your submission. They may approve it, request changes, or reject it with feedback. Approved projects are added to the public gallery.",
    detail: "Only approved projects appear in the gallery.",
  },
];

export default function SubmitPage() {
  return (
    <div className="bg-background">
      <section className="border-b border-border bg-white bg-grid">
        <div className="container-page py-16 sm:py-20">
          <p className="eyebrow">Community contribution</p>
          <h1 className="heading-1 mt-4 text-foreground max-w-4xl">Submit your project</h1>
          <p className="mt-5 max-w-3xl body-large">
            Build Hour uses a real GitHub pull-request workflow. You build something, submit your code,
            get reviewed, and — once approved — your project is published in the community gallery.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://github.com/gdgocbelagavi/community-gdgvtu-build-hour"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-[15px] font-semibold text-white hover:bg-brand-dark transition-colors"
            >
              Open GitHub repository <ExternalLink className="h-4 w-4" />
            </a>
            <ButtonLink href="/projects" variant="secondary" size="lg">
              See example projects
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SectionHeader
                eyebrow="Step by step"
                title="How to submit"
                description="Follow these steps to get your project reviewed and published."
              />
              <div className="mt-10 space-y-6">
                {steps.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.title} className="rounded-2xl border border-border bg-white p-6 shadow-card">
                      <div className="flex gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Step {i + 1}</p>
                          <h2 className="mt-1 font-display text-xl font-semibold text-foreground">{step.title}</h2>
                          <p className="mt-2 text-sm leading-7 text-muted">{step.description}</p>
                          {step.code && (
                            <pre className="mt-4 overflow-x-auto rounded-xl bg-[#1a1a1a] p-4 text-[13px] leading-6 text-[#e8eaed]">
                              <code>{step.code}</code>
                            </pre>
                          )}
                          {step.detail && (
                            <p className="mt-3 text-sm text-[#3c4043]">
                              <span className="font-medium">Note:</span> {step.detail}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl border border-border bg-white p-6">
                <h3 className="font-display text-lg font-semibold text-foreground">What to include</h3>
                <ul className="mt-4 space-y-3 text-sm text-muted">
                  {[
                    "Project name & description",
                    "Your name and GitHub username",
                    "Session ID (e.g., build-hour-01)",
                    "Category and technologies used",
                    "Problem statement",
                    "Dataset source & license (if used)",
                    "Installation & run instructions",
                    "Actual results (no fabricated metrics)",
                    "Screenshots or demo (if available)",
                    "What you learned",
                  ].map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-google-green" />
                      <span className="leading-6">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#f9e7b8] bg-[#fef7e0] p-6">
                <div className="flex items-center gap-2 text-[#6a4a00]">
                  <AlertTriangle className="h-5 w-5" />
                  <h3 className="font-display text-lg font-semibold">Important rules</h3>
                </div>
                <ul className="mt-4 space-y-3 text-sm text-[#6a4a00]">
                  <li className="leading-6">Do <strong>not</strong> commit API keys, passwords, or <code>.env</code> files.</li>
                  <li className="leading-6">Do <strong>not</strong> upload large model weights or datasets. Link to them instead.</li>
                  <li className="leading-6">Do <strong>not</strong> copy someone else&apos;s work without attribution.</li>
                  <li className="leading-6">Do <strong>not</strong> fabricate results or metrics.</li>
                  <li className="leading-6">Respect dataset and model licenses.</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-white p-6">
                <h3 className="font-display text-lg font-semibold text-foreground">Helpful links</h3>
                <ul className="mt-4 space-y-3 text-sm">
                  {[
                    { label: "Submission guide (repo)", href: "https://github.com/gdgocbelagavi/community-gdgvtu-build-hour/blob/main/docs/submission-guide.md" },
                    { label: "Project guidelines", href: "https://github.com/gdgocbelagavi/community-gdgvtu-build-hour/blob/main/docs/project-guidelines.md" },
                    { label: "Sample submission", href: "https://github.com/gdgocbelagavi/community-gdgvtu-build-hour/tree/main/submissions/build-hour-01/sample-student/hello-ml-basics" },
                    { label: "Contributing guide", href: "https://github.com/gdgocbelagavi/community-gdgvtu-build-hour/blob/main/CONTRIBUTING.md" },
                  ].map((l) => (
                    <li key={l.href}>
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-brand hover:underline">
                        {l.label} <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-white py-14">
        <div className="container-page">
          <div className="max-w-3xl">
            <h2 className="heading-2 text-foreground">Beginner? That&apos;s welcome here.</h2>
            <p className="mt-4 text-muted leading-8">
              You don&apos;t need to build something perfect. A small notebook that explains what you learned, a simple classifier,
              or a project that uses an existing AI API is a great start. What matters is that you built it, you understand it,
              and you can explain it honestly.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <ButtonLink href="/learn">Go to learning center</ButtonLink>
              <ButtonLink href="/build-hours" variant="secondary">Browse sessions</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
