import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/section-header";
import { SessionCard } from "@/components/session-card";
import { getPublishedSessions } from "@/lib/data";

export const metadata: Metadata = {
  title: "Build Hours",
  description: "Explore upcoming and past GDG On Campus VTU Build Hour sessions — themes, resources, challenges, and community projects.",
};

export default function BuildHoursPage() {
  const sessions = getPublishedSessions();
  const upcoming = sessions.filter((s) => s.status === "upcoming" || s.status === "active");
  const completed = sessions.filter((s) => s.status === "completed");

  return (
    <div className="bg-background">
      <section className="border-b border-border bg-white bg-grid">
        <div className="container-page py-16 sm:py-20">
          <p className="eyebrow">GDG On Campus VTU</p>
          <h1 className="heading-1 mt-4 text-foreground">Build Hours</h1>
          <p className="mt-5 max-w-3xl body-large">
            Build Hour is a recurring community session where we learn a concept, build something real,
            and share it with the community. Each session has a theme, resources, a challenge, and a project gallery.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-page space-y-16">
          <div>
            <SectionHeader
              eyebrow="Upcoming & active"
              title="What's coming up"
              description="Session dates and details are confirmed by organizers. Placeholders are clearly marked until details are announced."
            />
            {upcoming.length > 0 ? (
              <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {upcoming.map((s) => (
                  <SessionCard key={s.id} session={s} />
                ))}
              </div>
            ) : (
              <div className="mt-10 rounded-2xl border border-dashed border-[#c7d2e0] bg-white p-10 text-center text-muted">
                No upcoming sessions are scheduled right now. Check back soon.
              </div>
            )}
          </div>

          <div>
            <SectionHeader
              eyebrow="Archive"
              title="Previous Build Hours"
              description="Completed sessions, with their resources and approved community projects."
            />
            {completed.length > 0 ? (
              <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {completed.map((s) => (
                  <SessionCard key={s.id} session={s} />
                ))}
              </div>
            ) : (
              <div className="mt-10 rounded-2xl border border-border bg-white p-10">
                <p className="font-display text-lg font-semibold text-foreground">No completed sessions recorded yet</p>
                <p className="mt-2 text-muted">Completed sessions will appear here once organizers mark them as completed.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
