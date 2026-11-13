"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import type { PackageId, TrackId } from "@/lib/lab";
import { scrollToId } from "@/lib/scroll";

interface Preset {
  track?: TrackId;
  paket?: PackageId;
  nonce: number;
}

interface LabContextValue {
  preset: Preset;
  choose: (selection: { track?: TrackId; paket?: PackageId }) => void;
}

const LabContext = createContext<LabContextValue | null>(null);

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
