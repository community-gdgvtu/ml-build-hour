import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { GdgMark } from "./navbar";

const platformLinks = [
  { label: "Build Hours", href: "/build-hours" },
  { label: "Explore Projects", href: "/projects" },
  { label: "Learn", href: "/learn" },
  { label: "Submit a Project", href: "/submit" },
  { label: "Hall of Fame", href: "/hall-of-fame" },
  { label: "About", href: "/about" },
];

const communityLinks = [
  { label: "GitHub Repository", href: "https://github.com/gdgocbelagavi/community-gdgvtu-build-hour", external: true },
  { label: "GDG Community", href: "https://gdg.community.dev/", external: true },
  { label: "Google Developer Groups", href: "https://developers.google.com/community/gdg", external: true },
  { label: "Google for Developers", href: "https://developers.google.com/", external: true },
];

const resourceLinks = [
  { label: "Getting Started", href: "https://github.com/gdgocbelagavi/community-gdgvtu-build-hour/blob/main/docs/getting-started.md", external: true },
  { label: "Submission Guide", href: "https://github.com/gdgocbelagavi/community-gdgvtu-build-hour/blob/main/docs/submission-guide.md", external: true },
  { label: "Contributing", href: "https://github.com/gdgocbelagavi/community-gdgvtu-build-hour/blob/main/CONTRIBUTING.md", external: true },
  { label: "Code of Conduct", href: "https://github.com/gdgocbelagavi/community-gdgvtu-build-hour/blob/main/CODE_OF_CONDUCT.md", external: true },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-[#f8f9fa]">
      <div className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <GdgMark className="h-7 w-14" />
              <div className="leading-none">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-muted uppercase">
                  GDG On Campus VTU
                </p>
                <p className="font-display text-[17px] font-bold tracking-tight text-foreground">
                  Build Hour<span className="text-brand">.</span>
                </p>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-muted">
              A community-powered space where developers turn ideas into working projects.
              Built for GDG On Campus VTU — open source and maintained by the community.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://github.com/gdgocbelagavi/community-gdgvtu-build-hour"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-foreground hover:border-[#c7d2e0] hover:bg-surface-alt transition-colors"
              >
                <GithubIcon className="h-4 w-4" />
                View on GitHub
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-foreground">Platform</h3>
            <ul className="mt-4 space-y-3">
              {platformLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-foreground">Community</h3>
            <ul className="mt-4 space-y-3">
              {communityLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors"
                  >
                    {link.label}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-foreground">Resources</h3>
            <ul className="mt-4 space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors"
                  >
                    {link.label}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} GDG On Campus VTU Build Hour. Open source community platform.
          </p>
          <p className="text-sm text-muted">
            Not an official Google product. GDG On Campus is a community program.
          </p>
        </div>
      </div>
    </footer>
  );
}
