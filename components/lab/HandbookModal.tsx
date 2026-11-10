"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, FileText, X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { lab, whatsappChatUrl } from "@/lib/lab";
import { lockScroll } from "@/lib/scroll";

type Status = "checking" | "ready" | "missing";

const FOCUSABLE = 'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

/** Large preview of the class handbook. The PDF itself always opens in a new tab from the hero. */
export function HandbookModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);
  const [status, setStatus] = useState<Status>("checking");

  // Portal target only exists in the browser.
  useEffect(() => setMounted(true), []);

  // Lock page scroll, make the rest of the page inert, move focus into the dialog, and restore it all on close.
  // `inert` matters because key events inside the PDF iframe never reach our Tab handler, so
  // without it focus could escape the dialog through the frame.
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const unlock = lockScroll();

    const overlay = overlayRef.current;
    const inerted: Element[] = [];
    for (const el of Array.from(document.body.children)) {
      if (el !== overlay && el.tagName !== "SCRIPT" && !el.hasAttribute("inert")) {
        el.setAttribute("inert", "");
        inerted.push(el);
      }
    }

    closeRef.current?.focus();
    return () => {
      // Order matters: the trigger must be interactive again before focus returns to it.
      inerted.forEach((el) => el.removeAttribute("inert"));
      unlock();
      previouslyFocused?.focus?.();
    };
  }, [open]);

  // Check the file exists so a missing handbook shows a helpful message instead of a 404 page in the frame.
  useEffect(() => {
    if (!open) return;
    setStatus("checking");
    const controller = new AbortController();
    fetch(lab.handbookUrl, { method: "HEAD", signal: controller.signal })
      .then((res) => setStatus(res.ok ? "ready" : "missing"))
      .catch((err) => {
        // Network hiccup: let the browser try to render it anyway.
        if (err?.name !== "AbortError") setStatus("ready");
      });
    return () => controller.abort();
  }, [open]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key !== "Tab") return;
    // Keep Tab inside the dialog.
    const items = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          ref={overlayRef}
          key="handbook-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] grid place-items-center p-3 sm:p-6"
          onKeyDown={onKeyDown}
        >
          <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-ink/60 backdrop-blur-sm" />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="handbook-title"
            data-lenis-prevent
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="glass relative flex h-[88dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-white dark:bg-[#0b101c]"
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-900/10 px-5 py-3.5 dark:border-white/10">
              <h2
                id="handbook-title"
                className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight"
              >
                <FileText className="size-5 text-brand-violet" aria-hidden="true" />
                Class Handbook Nefer Lab
              </h2>
              <div className="flex items-center gap-1">
                <a
                  href={lab.handbookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-900/5 sm:flex dark:text-slate-300 dark:hover:bg-white/10"
                >
                  Buka di tab baru
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup pratinjau"
                  className="grid size-9 place-items-center rounded-full text-slate-600 hover:bg-slate-900/5 dark:text-slate-300 dark:hover:bg-white/10"
                >
                  <X className="size-5" />
                </button>
              </div>
            </div>

            <div className="relative min-h-0 flex-1">
              {status === "ready" && (
                <iframe
                  title="Pratinjau Class Handbook Nefer Lab"
                  src={`${lab.handbookUrl}#view=FitH`}
                  className="h-full w-full bg-white"
                />
              )}
              {status === "checking" && (
                <p className="grid h-full place-items-center text-sm text-slate-500" role="status">
                  Memuat handbook...
                </p>
              )}
              {status === "missing" && (
                <div className="grid h-full place-items-center p-8 text-center" role="status">
                  <div className="max-w-sm">
                    <p className="font-display text-xl font-semibold">Handbook belum tersedia</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
                      File handbook belum bisa dibuka saat ini. Minta salinannya langsung ke Admin lewat
                      WhatsApp.
                    </p>
                    <div className="mt-5 flex justify-center">
                      <Button href={whatsappChatUrl} size="md">
                        Chat Admin
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <p className="border-t border-slate-900/10 px-5 py-2.5 text-xs text-slate-500 dark:border-white/10">
              Pratinjau tidak tampil di HP? Gunakan tombol &ldquo;Buka di tab baru&rdquo; di hero.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
