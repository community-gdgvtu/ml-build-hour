import type { Metadata } from "next";
import { Trophy, Star, Sparkles, Rocket, Users, Lightbulb } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Hall of Fame",
  description: "Recognition for outstanding GDG On Campus VTU Build Hour projects and contributors. Winners are published only when verified by organizers.",
};

const categories = [
  { name: "Best Machine Learning Project", icon: Trophy, color: "bg-[#e8f0fe] text-[#1a73e8]", description: "A project that demonstrates a strong, well-documented ML workflow." },
  { name: "Best AI Project", icon: Sparkles, color: "bg-[#e6f4ea] text-[#137333]", description: "An outstanding project using AI to solve a real problem." },
  { name: "Most Innovative Project", icon: Lightbulb, color: "bg-[#fef7e0] text-[#b06000]", description: "A creative idea with a thoughtful implementation." },
  { name: "Best Beginner Project", icon: Star, color: "bg-[#fce8e6] text-[#c5221f]", description: "A great first project that shows learning, clarity, and effort." },
  { name: "Best Demo", icon: Rocket, color: "bg-[#e8f0fe] text-[#1a73e8]", description: "A project with a clear, compelling demo and explanation." },
  { name: "Best Individual Contributor", icon: Users, color: "bg-[#e6f4ea] text-[#137333]", description: "A contributor who consistently shows up, builds, and helps the community." },
];

export default function HallOfFamePage() {
  return (
    <div className="bg-background">
      <section className="border-b border-border bg-white bg-grid">
        <div className="container-page py-16 sm:py-20">
          <p className="eyebrow">Recognition</p>
          <h1 className="heading-1 mt-4 text-foreground">Hall of Fame</h1>
          <p className="mt-5 max-w-3xl body-large">
            Celebrating the people and projects that make Build Hour special. Recognition is based on real work,
            reviewed by organizers — not hype.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-page">
          <SectionHeader
            eyebrow="Award categories"
            title="What we celebrate"
            description="These are suggested recognition categories. Actual winners will be published here only when organizers verify results for a session or season."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <div key={cat.name} className="rounded-2xl border border-border bg-white p-6 shadow-card">
                  <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${cat.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 font-display text-xl font-semibold text-foreground">{cat.name}</h2>
                  <p className="mt-2 text-sm leading-6 text-muted">{cat.description}</p>
                  <div className="mt-5 rounded-xl bg-surface-alt border border-border px-4 py-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">Status</p>
                    <p className="mt-1 text-sm text-foreground">No winners published yet</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 rounded-2xl border border-border bg-white p-8 sm:p-10">
            <div className="max-w-3xl">
              <h2 className="heading-2 text-foreground">How recognition works</h2>
              <ul className="mt-5 space-y-3 text-muted">
                <li className="flex gap-3"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-google-blue shrink-0" /><span className="leading-7">Projects must be submitted through the official GitHub pull request workflow.</span></li>
                <li className="flex gap-3"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-google-red shrink-0" /><span className="leading-7">Organizers review submissions for quality, clarity, originality, and learning value.</span></li>
                <li className="flex gap-3"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-google-yellow shrink-0" /><span className="leading-7">Winners are announced only after verification — no placeholder winners are shown.</span></li>
                <li className="flex gap-3"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-google-green shrink-0" /><span className="leading-7">Being a good community member matters: help others, document well, and share what you learned.</span></li>
              </ul>
              <div className="mt-8">
                <ButtonLink href="/submit">Submit a project</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
