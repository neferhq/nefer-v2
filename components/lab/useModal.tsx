"use client";

import { useEffect, type KeyboardEvent, type RefObject } from "react";

import { lockScroll } from "@/lib/scroll";

const FOCUSABLE = 'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

/**
 * Shared behaviour for full-screen dialogs: lock page scroll, make the rest of the page `inert`,
 * focus the given element, and restore everything (including focus) when closed.
 *
 * `inert` matters because key events inside an iframe never reach our Tab handler, so without it
 * focus could escape the dialog through the frame.
 */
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
      // Order matters: the trigger must be interactive again before focus returns to it.
      inerted.forEach((el) => el.removeAttribute("inert"));
      unlock();
      previouslyFocused?.focus?.();
    };
    // The refs are stable objects; only `open` should re-run this.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
}

/** Escape closes the dialog; Tab and Shift+Tab wrap inside `container`. Returns true when handled. */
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
