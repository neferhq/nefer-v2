"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { labNavLinks, navLinks, site } from "@/lib/site";
import { scrollToId, scrollToTop } from "@/lib/scroll";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** A nav entry is either a section on the current page (`id`) or a route (`href`). */
interface NavItem {
  label: string;
  id?: string;
  href?: string;
}

const LINK_BASE = "relative block rounded-full px-3.5 py-1.5 text-sm transition-colors";
const LINK_IDLE =
  "text-slate-600 hover:text-ink dark:text-slate-400 dark:hover:text-white";

export function Header() {
  const pathname = usePathname();
  const isLab = pathname === "/lab" || pathname.startsWith("/lab/");

  const items = useMemo<NavItem[]>(
    () => (isLab ? [...labNavLinks] : navLinks.filter((l) => l.ready)),
    [isLab],
  );

  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Reading progress, drawn as a hairline along the bottom edge of the pill.
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  // Highlight the link of whichever section is crossing the middle of the viewport.
  useEffect(() => {
    setActive(null);
    const targets = items
      .map((l) => (l.id ? document.getElementById(l.id) : null))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [items, pathname]);

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  // Close the mobile menu on Escape or when the viewport grows past the breakpoint.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  const onLogoClick = (e: React.MouseEvent) => {
    setOpen(false);
    // On the home page the logo scrolls to the top; elsewhere it follows the link to "/".
    if (pathname === "/") {
      e.preventDefault();
      scrollToTop();
      history.replaceState(null, "", "/");
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-4 sm:pt-4">
      <motion.nav
        aria-label="Primary"
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
        className={cn(
          "glass relative flex w-full max-w-3xl items-center justify-between rounded-full py-2 pl-5 pr-2 transition-[background-color,box-shadow] duration-500",
          scrolled && "bg-white/80 dark:bg-ink/70",
        )}
      >
        <Link
          href="/"
          aria-label={isLab ? `${site.brand} Lab, back to ${site.brand}${site.tld}` : `${site.brand}, back to top`}
          onClick={onLogoClick}
          className="rounded-full"
        >
          <Logo suffix={isLab ? " Lab" : site.tld} />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {items.map((item) => (
            <li key={item.label}>
              <NavLink item={item} active={active === item.id} onSection={go} />
            </li>
          ))}
          {!isLab && (
            <li>
              <LabPill />
            </li>
          )}
        </ul>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <div className="hidden sm:block">
            {isLab ? (
              <Button href="#register" size="sm">
                Daftar
              </Button>
            ) : (
              <Button href={site.businessUrl} size="sm" className="gap-1.5">
                Start a project
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Button>
            )}
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-9 place-items-center rounded-full text-slate-700 hover:bg-slate-900/5 md:hidden dark:text-slate-300 dark:hover:bg-white/10"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        <motion.span
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="pointer-events-none absolute inset-x-8 -bottom-px h-px origin-left bg-gradient-to-r from-brand-emerald via-brand-violet to-brand-crimson"
        />

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="glass absolute left-0 right-0 top-full mt-2 origin-top rounded-3xl bg-white/90 p-2 md:hidden dark:bg-ink/90"
            >
              <ul className="flex flex-col">
                {items.map((item) => {
                  const isActive = active === item.id;
                  const cls = cn(
                    "block rounded-2xl px-4 py-3 font-display text-lg",
                    isActive
                      ? "bg-slate-900/[0.06] dark:bg-white/10"
                      : "hover:bg-slate-900/5 dark:hover:bg-white/5",
                  );
                  return (
                    <li key={item.label}>
                      {item.href ? (
                        <Link href={item.href} className={cls}>
                          {item.label}
                        </Link>
                      ) : (
                        <a
                          href={`#${item.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            go(item.id!);
                          }}
                          className={cls}
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  );
                })}
                {!isLab && (
                  <li className="px-2 pb-1 pt-2">
                    <LabPill block />
                  </li>
                )}
              </ul>
              <div className="p-2 pt-3 sm:hidden">
                {isLab ? (
                  <Button href="#register" wrapperClassName="w-full" size="md">
                    Daftar sekarang
                  </Button>
                ) : (
                  <Button href={site.businessUrl} wrapperClassName="w-full" size="md">
                    Start a project with {site.brand}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}

function NavLink({
  item,
  active,
  onSection,
}: {
  item: NavItem;
  active: boolean;
  onSection: (id: string) => void;
}) {
  const inner = (
    <>
      {active && (
        <motion.span
          layoutId="nav-pill"
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
          className="absolute inset-0 rounded-full bg-slate-900/[0.07] dark:bg-white/10"
        />
      )}
      <span className="relative">{item.label}</span>
    </>
  );
  const cls = cn(LINK_BASE, active ? "text-ink dark:text-white" : LINK_IDLE);

  if (item.href) {
    return (
      <Link href={item.href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <a
      href={`#${item.id}`}
      onClick={(e) => {
        e.preventDefault();
        onSection(item.id!);
      }}
      aria-current={active ? "true" : undefined}
      className={cls}
    >
      {inner}
    </a>
  );
}

/**
 * Link to /lab: a pill with a slowly panning four-colour border and a live dot,
 * so the sibling programme reads as a destination, not just another section.
 */
function LabPill({ block }: { block?: boolean }) {
  return (
    <Link
      href="/lab"
      className={cn(
        "aurora-fill group relative rounded-full p-px shadow-[0_0_22px_-6px_rgb(139_92_246/0.65)] transition-shadow duration-300 hover:shadow-[0_0_28px_-4px_rgb(139_92_246/0.85)]",
        block ? "flex" : "inline-flex",
      )}
    >
      <span
        className={cn(
          "flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-ink dark:bg-[#0d1322] dark:text-white",
          block && "w-full justify-center py-3 font-display text-lg font-normal",
        )}
      >
        <span className="relative flex size-1.5" aria-hidden="true">
          <span className="absolute inset-0 animate-ping-soft rounded-full bg-brand-violet motion-reduce:hidden" />
          <span className="relative size-1.5 rounded-full bg-brand-violet" />
        </span>
        Nefer Lab
      </span>
    </Link>
  );
}
