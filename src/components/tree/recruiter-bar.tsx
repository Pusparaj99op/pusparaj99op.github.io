"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Briefcase, Printer } from "lucide-react";
import { RESUME_TRACK_NAV } from "@/data/resume-tracks";
import { cn } from "@/lib/utils";

function normalizePath(path: string | null): string {
  if (!path) return "/tree/";
  return path.endsWith("/") ? path : `${path}/`;
}

export default function RecruiterBar() {
  const pathname = normalizePath(usePathname());

  return (
    <div className="no-print mb-8 flex flex-col gap-4 border-b border-border pb-4 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/"
            prefetch={false}
            className="inline-flex min-h-[38px] items-center gap-1.5 font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-md"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Main Portfolio
          </Link>
          <Link
            href="/ventures/"
            prefetch={false}
            className="inline-flex min-h-[38px] items-center gap-1.5 font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-md"
          >
            <Briefcase className="size-3.5" aria-hidden="true" />
            Ventures &amp; AMC
          </Link>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Printer className="size-3.5" aria-hidden="true" />
          Print / Save PDF
        </button>
      </div>

      {/* Specialized Resume Track Switcher */}
      <nav aria-label="Resume tracks" className="flex flex-wrap items-center gap-1.5">
        {RESUME_TRACK_NAV.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.slug}
              href={item.href}
              prefetch={false}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "inline-flex min-h-[34px] items-center rounded-lg border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
