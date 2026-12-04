"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/build-hours", label: "Build Hours" },
  { href: "/projects", label: "Explore Projects" },
  { href: "/learn", label: "Learn" },
  { href: "/hall-of-fame", label: "Hall of Fame" },
  { href: "/submit", label: "Submit a Project" },
  { href: "/about", label: "About" },
];

export function GdgMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 24"
      aria-hidden="true"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M10.5 6L2 12l8.5 6" stroke="#EA4335" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18.5 6L10 12l8.5 6" stroke="#4285F4" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M29.5 6L38 12l-8.5 6" stroke="#34A853" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M37.5 6L46 12l-8.5 6" stroke="#F9AB00" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-white/90 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 group" aria-label="GDG On Campus VTU Build Hour home">
          <GdgMark className="h-7 w-14 shrink-0" />
          <div className="leading-none">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-muted uppercase">
              GDG On Campus VTU
            </p>
            <p className="font-display text-[17px] font-bold tracking-tight text-foreground">
              Build Hour<span className="text-brand">.</span>
            </p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive(item.href)
                  ? "text-brand bg-brand-light"
                  : "text-[#3c4043] hover:text-foreground hover:bg-surface-alt"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="https://github.com/gdgocbelagavi/community-gdgvtu-build-hour"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-surface-alt transition-colors"
          >
            <GithubIcon className="h-4 w-4" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-foreground hover:bg-surface-alt"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="lg:hidden border-t border-border bg-white">
          <nav className="container-page py-4 flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive(item.href)
                    ? "text-brand bg-brand-light"
                    : "text-[#3c4043] hover:text-foreground hover:bg-surface-alt"
                )}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://github.com/gdgocbelagavi/community-gdgvtu-build-hour"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-[#3c4043] hover:bg-surface-alt"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub Repository
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
