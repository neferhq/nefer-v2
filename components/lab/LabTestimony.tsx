"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, MessageCircle } from "lucide-react";

import { PhotoImage } from "@/components/lab/PhotoImage";
import { PhotoLightbox } from "@/components/lab/PhotoLightbox";
import { Button } from "@/components/ui/Button";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { StarRating } from "@/components/ui/StarRating";
import { trackById, tracks, type TrackId } from "@/lib/lab";
import {
  buildTestimonialInviteUrl,
  docPhotos,
  formatAverage,
  formatMonthYear,
  ratingSummary,
  testimonials,
  type DocPhoto,
  type Testimonial,
} from "@/lib/lab-proof";
import { PALETTE } from "@/lib/palette";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Photos and reviews shown before "Tampilkan semua". */
const PHOTO_LIMIT = 8;
const REVIEW_LIMIT = 6;

/** Tile shapes in the photo grid; `dense` flow fills any gaps. Only used on sm+ screens. */
const TILE_SHAPES = [
  "sm:col-span-2 sm:row-span-2",
  "",
  "",
  "sm:row-span-2",
  "",
  "sm:col-span-2",
];

/**
 * Social proof for /lab: a photo gallery of learning sessions and rated testimonials.
 * Content comes from lib/lab-proof.ts. With no content at all, the whole section renders nothing.
 */
export function LabTestimony() {
  const hasPhotos = docPhotos.length > 0;
  const hasReviews = testimonials.length > 0;
  if (!hasPhotos && !hasReviews) return null;

  return (
    <section id="testimoni" className="relative scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl font-semibold leading-[1.04] tracking-[-0.03em] sm:text-5xl">
            Lihat seperti apa belajar di Nefer Lab.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Dokumentasi dari sesi mentoring dan cerita langsung dari murid dan orang tua.
          </p>
        </div>

        {hasPhotos && <Gallery />}
        {hasReviews && <Reviews />}
      </div>
    </section>
  );
}

/* -------------------------------- Gallery --------------------------------- */

function Gallery() {
  const [filter, setFilter] = useState<TrackId | "all">("all");
  const [expanded, setExpanded] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Only offer filters for tracks that actually have photos.
  const filterTracks = useMemo(
    () => tracks.filter((t) => docPhotos.some((p) => p.track === t.id)),
    [],
  );
  const list = useMemo(
    () => (filter === "all" ? docPhotos : docPhotos.filter((p) => p.track === filter)),
    [filter],
  );
  const visible = expanded ? list : list.slice(0, PHOTO_LIMIT);

  const choose = (next: TrackId | "all") => {
    setFilter(next);
    setExpanded(false);
    setOpenIndex(null);
  };

  return (
    <div className="mt-14">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-tight">Dokumentasi belajar</h3>
          <p className="mt-1.5 text-[15px] text-slate-600 dark:text-slate-400">
            Project, layar murid, dan hasil akhirnya.
          </p>
        </div>

        {filterTracks.length >= 2 && (
          <div role="group" aria-label="Filter dokumentasi menurut track" className="flex flex-wrap gap-2">
            <FilterChip active={filter === "all"} onClick={() => choose("all")}>
              Semua
            </FilterChip>
            {filterTracks.map((t) => (
              <FilterChip
                key={t.id}
                active={filter === t.id}
                color={PALETTE[t.accent]}
                onClick={() => choose(t.id)}
              >
                {t.tab}
              </FilterChip>
            ))}
          </div>
        )}
      </div>

      <motion.ul
        key={filter}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="mt-6 grid auto-rows-[9.5rem] grid-cols-2 gap-3 [grid-auto-flow:dense] sm:auto-rows-[11rem] sm:grid-cols-4"
      >
        {visible.map((photo, i) => (
          <li
            key={photo.id}
            className={cn(visible.length >= 3 && TILE_SHAPES[i % TILE_SHAPES.length])}
          >
            <PhotoTile photo={photo} onOpen={() => setOpenIndex(i)} />
          </li>
        ))}
      </motion.ul>

      {list.length > PHOTO_LIMIT && (
        <div className="mt-6 flex justify-center">
          <Button type="button" variant="secondary" onClick={() => setExpanded((v) => !v)}>
            {expanded ? "Tampilkan lebih sedikit" : `Lihat semua foto (${list.length})`}
          </Button>
        </div>
      )}

      <PhotoLightbox
        photos={list}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
      />
    </div>
  );
}

function FilterChip({
  active,
  color,
  onClick,
  children,
}: {
  active: boolean;
  color?: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition-colors",
        active
          ? "border-slate-900/30 bg-slate-900/[0.07] text-ink dark:border-white/30 dark:bg-white/10 dark:text-white"
          : "border-slate-900/10 text-slate-600 hover:text-ink dark:border-white/10 dark:text-slate-400 dark:hover:text-white",
      )}
    >
      {color && (
        <span aria-hidden="true" className="size-2 rounded-full" style={{ backgroundColor: color }} />
      )}
      {children}
    </button>
  );
}

function PhotoTile({ photo, onOpen }: { photo: DocPhoto; onOpen: () => void }) {
  const track = photo.track ? trackById[photo.track] : null;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Perbesar foto: ${photo.caption}`}
      className="group relative block h-full w-full overflow-hidden rounded-2xl border border-slate-900/10 bg-slate-900/[0.04] text-left dark:border-white/10 dark:bg-white/[0.04]"
    >
      <PhotoImage
        src={photo.src}
        alt={photo.alt}
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent"
      />
      <span className="absolute inset-x-0 bottom-0 p-3.5 text-white">
        {track && (
          <span className="mb-1.5 flex items-center gap-1.5 text-xs text-white/80">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full"
              style={{ backgroundColor: PALETTE[track.accent] }}
            />
            {track.tab}
          </span>
        )}
        <span className="block text-sm font-medium leading-snug">{photo.caption}</span>
      </span>
      <span
        aria-hidden="true"
        className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-ink/50 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <Maximize2 className="size-4" />
      </span>
    </button>
  );
}

/* -------------------------------- Reviews --------------------------------- */

function Reviews() {
  const [expanded, setExpanded] = useState(false);
  const summary = useMemo(() => ratingSummary(testimonials), []);
  const visible = expanded ? testimonials : testimonials.slice(0, REVIEW_LIMIT);
  const maxCount = Math.max(1, ...summary.distribution.map((d) => d.count));

  return (
    <div className="mt-20">
      <h3 className="font-display text-2xl font-semibold tracking-tight">Testimoni</h3>

      <div className="mt-6 grid gap-5 lg:grid-cols-12">
        {/* Summary */}
        <div className="glass self-start rounded-3xl p-6 sm:p-8 lg:sticky lg:top-28 lg:col-span-4">
          <p className="flex items-baseline gap-2">
            <span className="font-display text-7xl font-semibold leading-none tracking-tight">
              {formatAverage(summary.average)}
            </span>
            <span className="text-lg text-slate-500">/ 5</span>
          </p>
          <div className="mt-4">
            <StarRating value={summary.average} size={22} color={PALETTE.violet} />
          </div>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Dari {summary.count} ulasan murid dan orang tua
          </p>

          <ul className="mt-6 space-y-2.5" aria-label="Sebaran rating">
            {summary.distribution.map(({ stars, count }) => (
              <li key={stars} className="flex items-center gap-3 text-sm">
                <span className="w-[4.75rem] shrink-0 whitespace-nowrap tabular-nums text-slate-600 dark:text-slate-400">
                  {stars} bintang
                </span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/10">
                  <motion.span
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: EASE }}
                    style={{ width: `${(count / maxCount) * 100}%`, originX: 0 }}
                    className="block h-full rounded-full bg-brand-violet"
                  />
                </span>
                <span className="w-5 shrink-0 text-right tabular-nums text-slate-600 dark:text-slate-400">
                  {count}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-7 border-t border-slate-900/10 pt-5 dark:border-white/10">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Pernah belajar di Nefer Lab? Ceritakan pengalamanmu.
            </p>
            <div className="mt-3">
              <Button
                href={buildTestimonialInviteUrl()}
                variant="secondary"
                size="sm"
                className="gap-2"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Kirim testimoni
              </Button>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="lg:col-span-8">
          <ul className="grid items-start gap-4 md:grid-cols-2">
            <AnimatePresence initial={false}>
              {visible.map((t) => (
                <motion.li
                  key={t.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <ReviewCard review={t} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          {testimonials.length > REVIEW_LIMIT && (
            <div className="mt-6 flex justify-center">
              <Button type="button" variant="secondary" onClick={() => setExpanded((v) => !v)}>
                {expanded
                  ? "Tampilkan lebih sedikit"
                  : `Lihat semua testimoni (${testimonials.length})`}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ReviewCard({ review }: { review: Testimonial }) {
  const track = review.track ? trackById[review.track] : null;
  const color = track ? PALETTE[track.accent] : PALETTE.violet;
  const date = formatMonthYear(review.date);
  const initial = review.name.trim().charAt(0).toUpperCase();

  return (
    <SpotlightCard color={color} size={340} className="glass rounded-2xl">
      <figure className="flex flex-col p-6">
        <StarRating value={review.rating} size={18} color={color} />
        <blockquote className="mt-4 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {review.quote}
        </blockquote>
        <figcaption className="mt-6 flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-full font-display text-base font-semibold"
            style={{ backgroundColor: `${color}26`, boxShadow: `inset 0 0 0 1px ${color}66` }}
          >
            {initial}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold">{review.name}</span>
            <span className="block text-sm text-slate-600 dark:text-slate-400">{review.role}</span>
          </span>
        </figcaption>
        {(track || date) && (
          <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-900/10 pt-4 text-xs text-slate-600 dark:border-white/10 dark:text-slate-400">
            {track && (
              <span className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: color }}
                />
                {track.name}
              </span>
            )}
            {date && <span>{date}</span>}
          </p>
        )}
      </figure>
    </SpotlightCard>
  );
}
