"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowDown, ArrowUpRight, Eye, FileText } from "lucide-react";

import { HandbookModal } from "@/components/lab/HandbookModal";
import { Button } from "@/components/ui/Button";
import { HeroBeam } from "@/components/ui/HeroBeam";
import { Magnetic } from "@/components/ui/Magnetic";
import { lab } from "@/lib/lab";
import { PALETTE } from "@/lib/palette";

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const settle: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
};

const facts = [
  { text: "Free trial class", color: PALETTE.emerald },
  { text: "Online via Zoom / Google Meet", color: PALETTE.blue },
  { text: "For kids, teenagers, student", color: PALETTE.violet },
];

export function LabHero() {
  const ref = useRef<HTMLElement>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const beamOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[92svh] items-center px-4 pb-20 pt-32 sm:px-6"
    >
      <HeroBeam opacity={beamOpacity} />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        viewport={{ once: false}}
        className="relative mx-auto w-full max-w-6xl"
      >
        <motion.div viewport={{ once: false}} variants={settle}>
          <span className="glass inline-flex items-center gap-3 rounded-full py-2 pl-3.5 pr-5 text-sm text-slate-700 dark:text-slate-200">
            <span className="relative flex size-2.5" aria-hidden="true">
              <span className="absolute inset-0 animate-ping-soft rounded-full bg-brand-violet motion-reduce:hidden" />
              <span className="relative size-2.5 rounded-full bg-brand-violet shadow-[0_0_10px_#8B5CF6]" />
            </span>
            {lab.badge}
          </span>
        </motion.div>

        <motion.h1
          variants={settle}
          className="mt-8 max-w-5xl font-display text-[clamp(2.2rem,6.3vw,5.4rem)] font-semibold leading-[1.02] tracking-[-0.03em]"
        >
          Turn Your Gaming Habit into the Skill to{" "}
          <span className="gradient-text [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">
            Create Your Own Apps &amp; Games
          </span>
        </motion.h1>

        <motion.p
          variants={settle}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl dark:text-slate-400"
        >
          Divisi edukasi dari Nefer.id yang membawa pengalaman langsung industri software ke kelas
          mentoring interaktif (Hands-on Coding & Konsep) untuk anak, remaja, hingga
          mahasiswa.
        </motion.p>

        <motion.div viewport={{ once: false}} variants={settle} className="mt-10 flex flex-wrap items-center gap-3">
          <Magnetic className="w-full sm:w-auto">
            <Button href="#register" size="lg" wrapperClassName="w-full sm:w-auto">
              Register Now
              <ArrowDown className="size-[18px]" aria-hidden="true" />
            </Button>
          </Magnetic>
          <Button
            href={lab.handbookUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="lg"
            wrapperClassName="w-full sm:w-auto"
          >
            <FileText className="size-[18px]" aria-hidden="true" />
            View Class Handbook (PDF)
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="lg"
            wrapperClassName="w-full sm:w-auto"
            onClick={() => setPreviewOpen(true)}
          >
            <Eye className="size-[18px]" aria-hidden="true" />
            Preview
          </Button>
        </motion.div>

        <motion.ul
          variants={settle}
          aria-label="Ringkasan program"
          className="mt-16 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-600 dark:text-slate-400"
        >
          {facts.map((f) => (
            <li key={f.text} className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="size-2 rounded-full"
                style={{ backgroundColor: f.color, boxShadow: `0 0 12px ${f.color}99` }}
              />
              {f.text}
            </li>
          ))}
        </motion.ul>
      </motion.div>

      <HandbookModal open={previewOpen} onClose={() => setPreviewOpen(false)} />
    </section>
  );
}
