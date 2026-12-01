"use client";

import { useEffect, type KeyboardEvent, type RefObject } from "react";

import { lockScroll } from "@/lib/scroll";

const FOCUSABLE = 'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

export function useModal(
  open: boolean,
  overlayRef: RefObject<HTMLElement | null>,
  initialFocusRef: RefObject<HTMLElement | null>,
) {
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

    initialFocusRef.current?.focus();
    return () => {
      inerted.forEach((el) => el.removeAttribute("inert"));
      unlock();
      previouslyFocused?.focus?.();
    };
  }, [open]);
}

export function handleModalKeys(
  e: KeyboardEvent<HTMLElement>,
  container: HTMLElement | null,
  onClose: () => void,
): boolean {
  if (e.key === "Escape") {
    e.stopPropagation();
    onClose();
    return true;
  }
  if (e.key !== "Tab") return false;

  const items = Array.from(container?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
  if (items.length === 0) return false;
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
    return true;
  }
  if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
    return true;
  }
  return false;
}
