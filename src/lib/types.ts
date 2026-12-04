export type SessionStatus = "upcoming" | "active" | "completed";
export type Difficulty = "Beginner" | "Beginner to Intermediate" | "Intermediate" | "Advanced";

export interface SessionResource {
  title: string;
  url: string;
  type: "course" | "docs" | "video" | "guide" | "article";
}

export interface SessionChallenge {
  title: string;
  description: string;
  starterIdeas: string[];
}

export interface BuildHourSession {
  id: string;
  number: number;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  date: string | null;
  status: SessionStatus;
  theme: string;
  difficulty: Difficulty;
  learningObjectives: string[];
  technologies: string[];
  topicsCovered: string[];
  resources: SessionResource[];
  challenge: SessionChallenge;
  submissionDeadline: string | null;
  published: boolean;
}

export type ProjectStatus = "approved" | "sample";

export interface ProjectParticipant {
  name: string;
  github: string;
  team: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  participant: ProjectParticipant;
  sessionId: string;
  sessionTitle: string;
  category: string;
  technologies: string[];
  status: ProjectStatus;
  featured: boolean;
  thumbnail: string;
  repoPath: string;
  githubUrl: string;
  demoUrl: string | null;
  date: string | null;
  highlights: string[];
}

export interface ProjectIndex {
  projects: Project[];
}

export interface SessionIndex {
  sessions: BuildHourSession[];
}
