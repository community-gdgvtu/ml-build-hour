"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import type { Project, BuildHourSession } from "@/lib/types";

const CATEGORY_OPTIONS = [
  "All",
  "Machine Learning",
  "Deep Learning",
  "Generative AI",
  "Computer Vision",
  "NLP",
  "AI Agents",
  "Web Development",
  "Other",
];

export function ProjectGallery({
  projects,
  sessions,
}: {
  projects: Project[];
  sessions: BuildHourSession[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sessionId, setSessionId] = useState("all");
  const [showSamples, setShowSamples] = useState(true);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (!showSamples && p.status === "sample") return false;
      if (sessionId !== "all" && p.sessionId !== sessionId) return false;
      if (category !== "All" && p.category.toLowerCase() !== category.toLowerCase()) return false;
      if (q) {
        const hay = [
          p.title,
          p.description,
          p.participant.name,
          p.participant.github,
          p.category,
          p.sessionTitle,
          ...p.technologies,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [projects, query, category, sessionId, showSamples]);

  const hasFilters = query || category !== "All" || sessionId !== "all" || !showSamples;

  return (
    <div>
      <div className="rounded-2xl border border-border bg-white p-4 sm:p-5 shadow-card">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
          <div className="flex-1">
            <label htmlFor="project-search" className="block text-sm font-medium text-foreground mb-1.5">
              Search projects
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                id="project-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, participant, or technology..."
                className="w-full rounded-xl border border-border bg-white py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-[#9aa0a6] focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:w-auto">
            <div>
              <label htmlFor="category-filter" className="block text-sm font-medium text-foreground mb-1.5">
                Category
              </label>
              <select
                id="category-filter"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-border bg-white px-3 py-2.5 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
              >
                {CATEGORY_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c === "All" ? "All categories" : c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="session-filter" className="block text-sm font-medium text-foreground mb-1.5">
                Session
              </label>
              <select
                id="session-filter"
                value={sessionId}
                onChange={(e) => setSessionId(e.target.value)}
                className="w-full rounded-xl border border-border bg-white px-3 py-2.5 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
              >
                <option value="all">All sessions</option>
                {sessions.map((s) => (
                  <option key={s.id} value={s.id}>
                    Session {String(s.number).padStart(2, "0")} — {s.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <label className="inline-flex items-center gap-2 text-sm text-muted cursor-pointer">
            <input
              type="checkbox"
              checked={showSamples}
              onChange={(e) => setShowSamples(e.target.checked)}
              className="h-4 w-4 rounded border-border text-brand focus:ring-brand"
            />
            Show sample projects
          </label>
          <div className="flex items-center gap-4">
            <p className="text-sm text-muted">
              <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "project" : "projects"}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                  setSessionId("all");
                  setShowSamples(true);
                }}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:text-brand-dark"
              >
                <X className="h-4 w-4" /> Clear filters
              </button>
            )}
          </div>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-[#c7d2e0] bg-white p-10 text-center">
          <SlidersHorizontal className="mx-auto h-8 w-8 text-muted" />
          <p className="mt-4 font-display text-xl font-semibold text-foreground">No projects match your filters</p>
          <p className="mt-2 text-muted">Try a different search term or clear the filters.</p>
        </div>
      )}
    </div>
  );
}
