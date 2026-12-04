import type { Metadata } from "next";
import { ProjectGallery } from "@/components/project-gallery";
import { getGalleryProjects, getPublishedSessions } from "@/lib/data";

export const metadata: Metadata = {
  title: "Explore Projects",
  description: "Browse community projects submitted to GDG On Campus VTU Build Hour. Search by project, participant, technology, session, and category.",
};

export default function ProjectsPage() {
  const projects = getGalleryProjects();
  const sessions = getPublishedSessions();

  return (
    <div className="bg-background">
      <section className="border-b border-border bg-white bg-grid">
        <div className="container-page py-16 sm:py-20">
          <p className="eyebrow">Community gallery</p>
          <h1 className="heading-1 mt-4 text-foreground">Explore Projects</h1>
          <p className="mt-5 max-w-3xl body-large">
            Discover what the community is building. Every project here was submitted through a GitHub
            pull request and published only after organizer review. Sample entries are clearly labeled.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-page">
          <ProjectGallery projects={projects} sessions={sessions} />
        </div>
      </section>
    </div>
  );
}
