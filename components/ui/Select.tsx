"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export type SelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

type SelectProps = {
  id?: string;
  name?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  error?: boolean;
  disabled?: boolean;
  className?: string;
};

export function Select({
  id,
  name,
  value,
  onChange,
  options,
  placeholder = "Pilih opsi",
  error = false,
  disabled = false,
  className,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const isOpen = open && !disabled;
  const selected = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        e.target instanceof Node &&
        !containerRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      {name && <input type="hidden" name={name} value={value} />}

      <button
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={id ? `${id}-listbox` : undefined}
        onClick={() => {
          if (!disabled) setOpen((prev) => !prev);
        }}
        className={cn(
          "flex h-12 w-full items-center justify-between gap-3 rounded-2xl border px-4 text-left text-[15px] transition-all outline-none",
          "bg-white/75 backdrop-blur-md dark:bg-white/[0.04]",
          error
            ? "border-red-500/80 focus:ring-2 focus:ring-red-500/20"
            : isOpen
              ? "border-brand-violet ring-2 ring-brand-violet/25"
              : "border-slate-900/10 hover:border-slate-900/20 dark:border-white/10 dark:hover:border-white/20",
          disabled && "cursor-not-allowed opacity-50",
        )}
      >
        <span className={cn("truncate", !selected && "text-slate-400 dark:text-slate-500")}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-4 shrink-0 text-slate-500 transition-transform duration-200 dark:text-slate-400",
            isOpen && "rotate-180 text-brand-violet",
          )}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            id={id ? `${id}-listbox` : undefined}
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: EASE }}
            className={cn(
              "absolute left-0 right-0 z-50 mt-2 max-h-60 overflow-y-auto rounded-2xl p-1.5 shadow-xl",
              "border border-slate-900/10 bg-white/95 backdrop-blur-xl",
              "dark:border-white/10 dark:bg-slate-900/95",
            )}
          >
            {options.map((opt) => {
              const isSelected = opt.value === value;
              const isDisabled = Boolean(opt.disabled);

              return (
                <li
                  key={opt.value}
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={isDisabled || undefined}
                  onClick={() => {
                    if (isDisabled) return;
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm transition-colors",
                    isDisabled
                      ? "cursor-not-allowed select-none opacity-40"
                      : isSelected
                        ? "cursor-pointer bg-brand-violet/15 font-medium text-brand-violet dark:bg-brand-violet/20 dark:text-white"
                        : "cursor-pointer text-slate-700 hover:bg-slate-900/5 dark:text-slate-300 dark:hover:bg-white/[0.06]",
                  )}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && !isDisabled && (
                    <Check aria-hidden="true" className="size-4 shrink-0 text-brand-violet" />
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}