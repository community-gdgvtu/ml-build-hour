import sessionsData from "@/data/sessions.json";
import projectsData from "@/data/projects.json";
import type { BuildHourSession, Project, SessionIndex, ProjectIndex } from "./types";

const sessions = (sessionsData as SessionIndex).sessions;
const projects = (projectsData as ProjectIndex).projects;

export function getAllSessions(): BuildHourSession[] {
  return [...sessions].sort((a, b) => a.number - b.number);
}

export function getPublishedSessions(): BuildHourSession[] {
  return getAllSessions().filter((s) => s.published);
}

export function getSessionBySlug(slug: string): BuildHourSession | undefined {
  return sessions.find((s) => s.slug === slug);
}

export function getSessionsByStatus(status: BuildHourSession["status"]): BuildHourSession[] {
  return getPublishedSessions().filter((s) => s.status === status);
}

export function getUpcomingSessions(): BuildHourSession[] {
  return getSessionsByStatus("upcoming");
}

export function getCompletedSessions(): BuildHourSession[] {
  return getSessionsByStatus("completed");
}

/** All entries in the gallery file (includes samples). */
export function getAllGalleryEntries(): Project[] {
  return [...projects];
}

/** Only approved projects (excludes samples). Used for stats and public "approved" listings. */
export function getApprovedProjects(): Project[] {
  return projects.filter((p) => p.status === "approved");
}

/** Projects shown in the public gallery: approved + clearly-marked samples. */
export function getGalleryProjects(): Project[] {
  return projects.filter((p) => p.status === "approved" || p.status === "sample");
}

export function getFeaturedProjects(): Project[] {
  return getGalleryProjects().filter((p) => p.featured);
}

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

export function getProjectsBySession(sessionId: string): Project[] {
  return getGalleryProjects().filter((p) => p.sessionId === sessionId);
}

export function getUniqueCategories(): string[] {
  return Array.from(new Set(getGalleryProjects().map((p) => p.category))).sort();
}

export function getUniqueTechnologies(): string[] {
  return Array.from(new Set(getGalleryProjects().flatMap((p) => p.technologies))).sort();
}

export interface SiteStats {
  sessionsCount: number;
  approvedProjectsCount: number;
  contributorsCount: number;
  technologiesCount: number;
}

export function getSiteStats(): SiteStats {
  const approved = getApprovedProjects();
  const contributorSet = new Set<string>();
  for (const p of approved) {
    contributorSet.add(p.participant.github.toLowerCase());
    for (const t of p.participant.team) contributorSet.add(t.toLowerCase());
  }
  const techSet = new Set<string>();
  for (const p of approved) {
    for (const t of p.technologies) techSet.add(t.toLowerCase());
  }
  // Also count technologies from sessions as "explored" when there are no approved projects yet?
  // No - keep stats honest. If no approved projects, show 0.
  // But "Technologies explored" can reflect session curriculum when sessions exist.
  // We'll compute from both sessions and approved projects, but only real data.
  const sessionTech = new Set<string>();
  for (const s of getPublishedSessions()) {
    for (const t of s.technologies) sessionTech.add(t.toLowerCase());
  }
  const technologiesCount = Math.max(techSet.size, sessionTech.size);

  return {
    sessionsCount: getPublishedSessions().length,
    approvedProjectsCount: approved.length,
    contributorsCount: contributorSet.size,
    technologiesCount,
  };
}

export function formatSessionDate(date: string | null): string {
  if (!date) return "Date to be announced";
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return "Date to be announced";
  return d.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
