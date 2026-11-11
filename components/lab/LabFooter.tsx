import Link from "next/link";

import { site } from "@/lib/site";

export function LabFooter() {
  return (
    <footer className="relative px-4 pb-10 pt-6 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-slate-900/10 pt-8 text-sm text-slate-500 dark:border-white/10">
        <p>
          &copy; {site.year} Nefer Lab, education division from {site.brand}
          {site.tld}.
        </p>
        <Link
          href="/"
          className="rounded-md text-slate-700 underline decoration-slate-400/50 underline-offset-4 hover:decoration-brand-violet dark:text-slate-300"
        >
          Back to {site.brand}
          {site.tld}
        </Link>
      </div>
    </footer>
  );
}
