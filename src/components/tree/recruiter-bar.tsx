"use client";

import Link from "next/link";
import { ArrowLeft, Briefcase, Printer } from "lucide-react";

export default function RecruiterBar() {
  return (
    <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 text-sm">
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
  );
}
