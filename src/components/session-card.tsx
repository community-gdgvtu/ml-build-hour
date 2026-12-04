import Link from "next/link";
import { Calendar, ArrowRight, BookOpen, Layers } from "lucide-react";
import { Badge, statusTone } from "@/components/ui/badge";
import { formatSessionDate } from "@/lib/data";
import type { BuildHourSession } from "@/lib/types";

export function SessionCard({ session }: { session: BuildHourSession }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-border bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center rounded-full bg-[#f1f3f4] px-2.5 py-1 text-xs font-semibold text-[#3c4043]">
          Session {String(session.number).padStart(2, "0")}
        </span>
        <Badge tone={statusTone(session.status)}>
          {session.status.charAt(0).toUpperCase() + session.status.slice(1)}
        </Badge>
        <Badge tone="outline">{session.difficulty}</Badge>
      </div>

      <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-foreground">
        <Link href={`/build-hours/${session.slug}`} className="hover:text-brand transition-colors">
          {session.title}
        </Link>
      </h3>
      <p className="mt-2 text-sm leading-6 text-muted flex-1">{session.shortDescription}</p>

      <div className="mt-5 space-y-2.5 text-sm text-muted">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-[#5f6368]" />
          <span>{formatSessionDate(session.date)}</span>
        </div>
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[#5f6368]" />
          <span>{session.theme}</span>
        </div>
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-[#5f6368]" />
          <span>{session.technologies.slice(0, 3).join(", ")}{session.technologies.length > 3 ? "…" : ""}</span>
        </div>
      </div>

      <div className="mt-6 border-t border-border pt-4">
        <Link
          href={`/build-hours/${session.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-dark transition-colors"
        >
          View session <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
