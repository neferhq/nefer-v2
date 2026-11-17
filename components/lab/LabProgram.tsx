"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Cpu, GraduationCap, Users } from "lucide-react";

import { useLab } from "@/components/lab/LabProvider";
import { Button } from "@/components/ui/Button";
import { trackById, tracks, type TrackId } from "@/lib/lab";
import { PALETTE } from "@/lib/palette";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export function LabProgram() {
  return (
    <section id="program" className="relative scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl font-semibold leading-[1.04] tracking-[-0.03em] sm:text-5xl">
            Satu mentor, empat jalur belajar.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Pilih jalur sesuai usia dan tujuan. Semua kelas 80% praktik, jadi
            project yang benar-benar jalan, bukan sekadar catatan.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <MentorCard />
          <TracksCard />
        </div>
      </div>
    </section>
  );
}

const credentials = [
  { icon: Code2, text: "Fullstack Web Developer, 4+ tahun pengalaman", color: PALETTE.emerald },
  { icon: Users, text: "Head of Mentor, GDGoC (Google Developer Groups on Campus) Telkom University", color: PALETTE.blue },
  { icon: Cpu, text: "Lab Assistant, Artificial Intelligence Laboratory Telkom University", color: PALETTE.violet },
  { icon: GraduationCap, text: "Mahasiswa S1 Informatika, Telkom University", color: PALETTE.crimson },
];

function MentorCard() {
  return (
    <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-24 size-72 rounded-full bg-brand-violet opacity-20 blur-[90px] dark:opacity-25"
      />
      <div className="relative">
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="aurora-fill group relative grid size-16 shrink-0 place-items-center rounded-2xl p-1.5 transition-all duration-300 hover:brightness-110 hover:ring-2 hover:ring-white/70 hover:shadow-lg hover:shadow-indigo-500/25"
          >
            <Image
              src="/mentor.png"
              alt=""
              width={52}
              height={52}
              className="size-full rounded-full object-cover ring-2 ring-white/25 transition-transform duration-300 group-hover:scale-105"
            />
          </span>
          <div>
            <h3 className="font-display text-3xl font-semibold tracking-tight">Nea</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">Mentor Nefer Lab</p>
          </div>
        </div>

        <ul className="mt-7 space-y-4">
          {credentials.map(({ icon: Icon, text, color }) => (
            <li key={text} className="flex items-start gap-3 text-[14px] leading-snug text-slate-700 dark:text-slate-300">
              <span
                aria-hidden="true"
                className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg"
                style={{ backgroundColor: `${color}24`, color }}
              >
                <Icon className="size-4" />
              </span>
              {text}
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <p className="text-sm font-medium">Learning Style</p>
          <div
            role="img"
            aria-label="80 Hands-On, 20% Teori"
            className="mt-3 flex h-2.5 w-full gap-1 overflow-hidden rounded-full"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE }}
              style={{ width: "80%", originX: 0 }}
              className="h-full rounded-full bg-brand-emerald"
            />
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.5 }}
              style={{ width: "20%", originX: 0 }}
              className="h-full rounded-full bg-brand-violet"
            />
          </div>
          <div className="mt-3 flex justify-between gap-4 text-sm text-slate-600 dark:text-slate-400">
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="size-2 rounded-full bg-brand-emerald" />
              80% Praktik
            </span>
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="size-2 rounded-full bg-brand-violet" />
              20% Teori
            </span>
          </div>
          <p className="mt-4 text-[12px] leading-relaxed text-slate-600 dark:text-slate-400">
            Ramah untuk pemula dan komunikatif: pertanyaan apa pun boleh, dan setiap konsep langsung
            dicoba di kode.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Track tabs -------------------------------- */

function TracksCard() {
  const { choose } = useLab();
  const [activeId, setActiveId] = useState<TrackId>("junior");
  const tabRefs = useRef<Partial<Record<TrackId, HTMLButtonElement | null>>>({});

  const track = trackById[activeId];
  const color = PALETTE[track.accent];

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = tracks.length - 1;
    let next: number;
    if (e.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (e.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    const id = tracks[next].id;
    setActiveId(id);
    tabRefs.current[id]?.focus();
  };

  return (
    <div className="glass relative overflow-hidden rounded-3xl p-5 sm:p-8 lg:col-span-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 size-72 rounded-full opacity-20 blur-[90px] transition-[background-color] duration-700 dark:opacity-25"
        style={{ backgroundColor: color }}
      />

      <div className="relative">
        <div
          role="tablist"
          aria-label="Track belajar"
          className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {tracks.map((t, i) => {
            const selected = t.id === activeId;
            const c = PALETTE[t.accent];
            return (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[t.id] = el;
                }}
                id={`track-tab-${t.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls="track-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(t.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-2 text-sm transition-colors",
                  selected
                    ? "text-ink dark:text-white"
                    : "text-slate-600 hover:text-ink dark:text-slate-400 dark:hover:text-white",
                )}
              >
                {selected && (
                  <motion.span
                    layoutId="track-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: `${c}22`, boxShadow: `inset 0 0 0 1px ${c}66` }}
                  />
                )}
                <span className="relative flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full"
                    style={{ backgroundColor: c }}
                  />
                  {t.tab}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="track-panel"
          role="tabpanel"
          aria-labelledby={`track-tab-${activeId}`}
          tabIndex={0}
          className="mt-6 rounded-2xl"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={track.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              viewport={{ once: false}}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <h3 className="font-display text-3xl font-semibold tracking-tight">{track.name}</h3>
                <span className="flex flex-wrap gap-2 text-xs">
                  <span
                    className="rounded-full px-2.5 py-1 font-medium"
                    style={{ backgroundColor: `${color}22`, boxShadow: `inset 0 0 0 1px ${color}55` }}
                  >
                    {track.level}
                  </span>
                  <span className="rounded-full border border-slate-900/10 px-2.5 py-1 text-slate-600 dark:border-white/10 dark:text-slate-400">
                    {track.age}
                  </span>
                </span>
              </div>

              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
                {track.summary}
              </p>

              <p className="mt-6 text-sm font-medium">
                {track.id === "custom" ? "Topik" : "Tools"}
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {track.tools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-full border border-slate-900/10 bg-white/50 px-3 py-1 text-sm dark:border-white/10 dark:bg-white/[0.04]"
                  >
                    {tool}
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm font-medium">Roadmap</p>
              {track.milestones.length > 0 ? (
                <ol className="mt-3">
                  {track.milestones.map((m, i) => {
                    const isLast = i === track.milestones.length - 1;
                    return (
                      <li key={m} className={cn("relative flex gap-4", !isLast && "pb-5")}>
                        <span
                          className="relative z-10 grid size-7 shrink-0 place-items-center rounded-full text-xs font-semibold tabular-nums"
                          style={{ backgroundColor: `${color}26`, boxShadow: `inset 0 0 0 1px ${color}77` }}
                        >
                          {i + 1}
                        </span>
                        {!isLast && (
                          <motion.span
                            aria-hidden="true"
                            initial={{ scaleY: 0 }}
                            animate={{ scaleY: 1 }}
                            transition={{ duration: 0.4, ease: EASE, delay: 0.1 + i * 0.12 }}
                            className="absolute left-[13.5px] top-8 bottom-1 w-px origin-top"
                            style={{ background: `linear-gradient(${color}, ${color}00)` }}
                          />
                        )}
                        <p className="pt-0.5 text-[15px] leading-snug text-slate-700 dark:text-slate-300">
                          {m}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              ) : (
                <p className="mt-2.5 max-w-xl rounded-2xl border border-dashed border-slate-900/15 p-4 text-[15px] leading-relaxed text-slate-600 dark:border-white/15 dark:text-slate-400">
                  Tidak ada kurikulum baku. Setelah konsultasi singkat dengan Admin, roadmap disusun
                  bersama mentor sesuai topik dan targetmu.
                </p>
              )}

              <div className="mt-7">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() =>
                    choose({
                      track: track.id,
                      paket: track.id === "custom" ? "adult" : undefined,
                    })
                  }
                >
                  Pilih {track.name}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}