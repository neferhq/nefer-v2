"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { PhotoImage } from "@/components/lab/PhotoImage";
import { handleModalKeys, useModal } from "@/components/lab/useModal";
import { formatMonthYear, type DocPhoto } from "@/lib/lab-proof";
import { trackById } from "@/lib/lab";
import { PALETTE } from "@/lib/palette";

interface PhotoLightboxProps {
  photos: readonly DocPhoto[];
  /** Index into `photos`, or null when closed. */
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

const SWIPE_DISTANCE = 70;

/** Full-screen photo viewer: arrow keys, swipe, Escape, focus trap. */
export function PhotoLightbox({ photos, index, onClose, onIndexChange }: PhotoLightboxProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const open = index !== null;
  useModal(open, overlayRef, closeRef);

  // Keep showing the last photo while the exit animation plays.
  const lastPhoto = useRef<DocPhoto | null>(null);
  const photo = index !== null ? (photos[index] ?? null) : null;
  if (photo) lastPhoto.current = photo;
  const shown = photo ?? lastPhoto.current;

  const count = photos.length;
  const go = (delta: number) => {
    if (index === null || count < 2) return;
    onIndexChange((index + delta + count) % count);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else {
      handleModalKeys(e, dialogRef.current, onClose);
    }
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x <= -SWIPE_DISTANCE) go(1);
    else if (info.offset.x >= SWIPE_DISTANCE) go(-1);
  };

  if (!mounted) return null;

  const track = shown?.track ? trackById[shown.track] : null;
  const date = formatMonthYear(shown?.date);

  return createPortal(
    <AnimatePresence>
      {open && shown && (
        <motion.div
          ref={overlayRef}
          key="photo-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onKeyDown={onKeyDown}
          className="fixed inset-0 z-[70] grid place-items-center p-3 sm:p-6"
        >
          <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-ink/85 backdrop-blur-sm" />

          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Dokumentasi belajar"
            data-lenis-prevent
            className="relative flex h-[90dvh] w-full max-w-5xl flex-col"
          >
            <div className="flex items-center justify-between pb-3 text-white">
              <p className="text-sm tabular-nums text-white/70" aria-live="polite">
                Foto {(index ?? 0) + 1} dari {count}
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Tutup foto"
                className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <X className="size-5" />
              </button>
            </div>

            <motion.div
              key={shown.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              drag={count > 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={onDragEnd}
              className="relative min-h-0 flex-1 cursor-grab overflow-hidden rounded-2xl bg-black/30 active:cursor-grabbing"
            >
              <PhotoImage
                key={shown.src}
                src={shown.src}
                alt={shown.alt}
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-contain"
              />
            </motion.div>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Foto sebelumnya"
                  className="absolute left-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ink/60 text-white backdrop-blur hover:bg-ink/80 sm:-left-5"
                >
                  <ChevronLeft className="size-6" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Foto berikutnya"
                  className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ink/60 text-white backdrop-blur hover:bg-ink/80 sm:-right-5"
                >
                  <ChevronRight className="size-6" />
                </button>
              </>
            )}

            <div className="pt-4 text-white">
              <p className="font-display text-lg font-semibold tracking-tight">{shown.caption}</p>
              {(track || date) && (
                <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/70">
                  {track && (
                    <span className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="size-2 rounded-full"
                        style={{ backgroundColor: PALETTE[track.accent] }}
                      />
                      {track.name}
                    </span>
                  )}
                  {date && <span>{date}</span>}
                </p>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
