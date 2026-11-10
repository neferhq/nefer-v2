"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import type { PackageId, TrackId } from "@/lib/lab";
import { scrollToId } from "@/lib/scroll";

interface Preset {
  track?: TrackId;
  paket?: PackageId;
  /** Bumps on every choice so the form re-applies it even when the value is unchanged. */
  nonce: number;
}

interface LabContextValue {
  preset: Preset;
  /** Preselect a track and/or package in the form, then scroll to it. */
  choose: (selection: { track?: TrackId; paket?: PackageId }) => void;
}

const LabContext = createContext<LabContextValue | null>(null);

/** Lets the track tabs and package cards pre-fill the registration form further down the page. */
export function LabProvider({ children }: { children: ReactNode }) {
  const [preset, setPreset] = useState<Preset>({ nonce: 0 });

  const choose = useCallback((selection: { track?: TrackId; paket?: PackageId }) => {
    setPreset((prev) => ({ ...prev, ...selection, nonce: prev.nonce + 1 }));
    scrollToId("register");
  }, []);

  const value = useMemo(() => ({ preset, choose }), [preset, choose]);
  return <LabContext.Provider value={value}>{children}</LabContext.Provider>;
}

export function useLab() {
  const ctx = useContext(LabContext);
  if (!ctx) throw new Error("useLab must be used inside <LabProvider>");
  return ctx;
}
