import type { Metadata } from "next";
import { ExternalLink, Heart, Code2, BookOpen, Users } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description: "About GDG On Campus VTU Build Hour — a community-powered platform for learning, building, and sharing projects.",
};

export default function AboutPage() {
  return (
    <div className="bg-background">
      <section className="border-b border-border bg-white bg-grid">
        <div className="container-page py-16 sm:py-20">
          <p className="eyebrow">About the platform</p>
          <h1 className="heading-1 mt-4 text-foreground max-w-4xl">
            Built by the community, for the community.
          </h1>
          <p className="mt-5 max-w-3xl body-large">
            Build Hour is a GDG On Campus VTU initiative — a recurring space where students learn by building,
            share real code, and grow together as developers.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-8">
              <div className="rounded-2xl border border-border bg-white p-6 sm:p-8">
                <h2 className="heading-3 text-foreground">What is Build Hour?</h2>
                <p className="mt-4 text-muted leading-8">
                  Build Hour is a hands-on community session format. Instead of only listening to talks, participants learn a concept,
                  build a small project, and submit their work through GitHub. The goal is simple: turn learning into real, shareable output.
                </p>
                <p className="mt-4 text-muted leading-8">
                  This platform exists to make that process permanent and reusable. Every session gets a home. Every approved project
                  becomes a resource others can learn from.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-white p-6 sm:p-8">
                <h2 className="heading-3 text-foreground">What we believe</h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {[
                    { icon: Code2, title: "Build real things", desc: "Working code teaches more than slides. Even small projects count." },
                    { icon: BookOpen, title: "Learn in public", desc: "Sharing your work helps others and builds your own confidence." },
                    { icon: Users, title: "Community over competition", desc: "We grow faster when we help each other learn." },
                    { icon: Heart, title: "Beginners welcome", desc: "You don't need to be an expert. You just need to start." },
                  ].map((v) => {
                    const Icon = v.icon;
                    return (
                      <div key={v.title} className="flex gap-4">
                        <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{v.title}</p>
                          <p className="mt-1 text-sm leading-6 text-muted">{v.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-white p-6 sm:p-8">
                <h2 className="heading-3 text-foreground">Open source</h2>
                <p className="mt-4 text-muted leading-8">
                  This platform is open source. The website, session data, submission structure, and validation tools all live in the
                  GitHub repository. Community members can contribute improvements, fix bugs, and help it grow.
                </p>
                <a
                  href="https://github.com/gdgocbelagavi/community-gdgvtu-build-hour"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
                >
                  <GithubIcon className="h-4 w-4" /> View the repository <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-border bg-white p-6">
                <h3 className="font-display text-lg font-semibold text-foreground">GDG On Campus VTU</h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  GDG On Campus VTU is a student developer community. Build Hour is one of the ways the community learns and builds together.
                </p>
                <p className="mt-4 text-sm leading-7 text-muted">
                  GDG On Campus is a Google Developer Groups program for university students. This platform is a community project and is not an official Google product.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-brand-light p-6">
                <h3 className="font-display text-lg font-semibold text-foreground">Get involved</h3>
                <ul className="mt-4 space-y-3 text-sm text-[#3c4043]">
                  <li className="leading-6">Join a Build Hour session</li>
                  <li className="leading-6">Submit a project through a pull request</li>
                  <li className="leading-6">Help review and improve community projects</li>
                  <li className="leading-6">Contribute to this platform on GitHub</li>
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href="/submit">Submit a project</ButtonLink>
                  <ButtonLink href="/projects" variant="secondary">Explore projects</ButtonLink>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
