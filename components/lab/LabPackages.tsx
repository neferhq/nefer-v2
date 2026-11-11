"use client";

import { useEffect, useState, type ReactNode } from "react";
import { CalendarClock, Check, Laptop, RotateCcw, Timer, Video, type LucideIcon } from "lucide-react";

import { useLab } from "@/components/lab/LabProvider";
import { Button } from "@/components/ui/Button";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  classRules,
  formatDateId,
  nextTrialDate,
  packages,
  type LabPackage,
} from "@/lib/lab";
import { PALETTE } from "@/lib/palette";
import { cn } from "@/lib/utils";

const RULE_ICONS: Record<(typeof classRules)[number]["icon"], LucideIcon> = {
  video: Video,
  laptop: Laptop,
  calendar: CalendarClock,
  reschedule: RotateCcw,
  timer: Timer,
};

export function LabPackages() {
  const { choose } = useLab();

  // Depends on the visitor's clock, so it is filled in after mount.
  const [trialDate, setTrialDate] = useState<string | null>(null);
  useEffect(() => setTrialDate(formatDateId(nextTrialDate())), []);

  return (
    <section id="packages" className="relative scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl font-semibold leading-[1.04] tracking-[-0.03em] sm:text-5xl">
            Mulai gratis, lanjut kalau cocok.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Coba satu sesi perkenalan dulu. Kalau cocok, pilih format belajar yang paling pas untuk
            peserta.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {packages.map((pkg) => (
            <li key={pkg.id} className="flex">
              <PackageCard
                pkg={pkg}
                nextDate={pkg.id === "trial" ? trialDate : null}
                onChoose={() => choose({ paket: pkg.id })}
              />
            </li>
          ))}
        </ul>

        <div className="glass mt-6 rounded-2xl p-5 sm:p-6">
          <p className="text-sm font-medium">Aturan kelas</p>
          <ul className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-5">
            {classRules.map((rule) => {
              const Icon = RULE_ICONS[rule.icon];
              return (
                <li key={rule.text} className="flex items-start gap-3 text-sm leading-snug text-slate-700 dark:text-slate-300">
                  <Icon className="mt-0.5 size-4 shrink-0 text-slate-500" aria-hidden="true" />
                  {rule.text}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

function PackageCard({
  pkg,
  nextDate,
  onChoose,
}: {
  pkg: LabPackage;
  nextDate: string | null;
  onChoose: () => void;
}) {
  const color = PALETTE[pkg.accent];

  const body = (
    <div className="flex h-full flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-tight">{pkg.name}</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{pkg.audience}</p>
        </div>
        <span
          aria-hidden="true"
          className="mt-1.5 size-3 shrink-0 rounded-full"
          style={{ backgroundColor: color, boxShadow: `0 0 16px 1px ${color}aa` }}
        />
      </div>

      {pkg.badge && (
        <p className="mt-4 inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-medium"
          style={{ backgroundColor: `${color}26`, boxShadow: `inset 0 0 0 1px ${color}66` }}
        >
          {pkg.badge}
        </p>
      )}

      <div className="mt-6">
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span className="font-display text-4xl font-semibold tracking-tight">{pkg.price}</span>
          {pkg.priceUnit && (
            <span className="text-sm text-slate-600 dark:text-slate-400">{pkg.priceUnit}</span>
          )}
        </p>
        {pkg.perSession && (
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{pkg.perSession}</p>
        )}
        {pkg.normalPrice && (
          <p className="mt-1 text-sm text-slate-500">
            <s>{pkg.normalPrice}</s> harga normal
          </p>
        )}
      </div>

      {nextDate && (
        <p className="mt-4 w-fit rounded-full bg-brand-emerald/15 px-3 py-1 text-xs font-medium text-slate-800 dark:text-emerald-200">
          Sesi berikutnya: {nextDate}
        </p>
      )}

      <ul className="mt-6 space-y-3">
        {pkg.points.map((point) => (
          <li key={point} className="flex items-start gap-2.5 text-[15px] leading-snug text-slate-700 dark:text-slate-300">
            <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0" style={{ color }} strokeWidth={2.5} />
            {point}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-7">
        <Button
          type="button"
          variant={pkg.highlight ? "primary" : "secondary"}
          onClick={onChoose}
          wrapperClassName="w-full"
        >
          {pkg.cta}
        </Button>
      </div>
    </div>
  );

  // The highlighted card gets an animated four-colour border (a 1px gradient frame around a solid card).
  if (pkg.highlight) {
    return (
      <Frame>
        <SpotlightCard
          color={color}
          className="h-full rounded-[calc(1.5rem-1px)] bg-white dark:bg-[#0c1220]"
        >
          {body}
        </SpotlightCard>
      </Frame>
    );
  }

  return (
    <SpotlightCard color={color} size={340} className={cn("glass h-full w-full rounded-3xl")}>
      {body}
    </SpotlightCard>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="aurora-fill w-full rounded-3xl p-px shadow-[0_0_40px_-12px_rgb(139_92_246/0.55)]">
      {children}
    </div>
  );
}
