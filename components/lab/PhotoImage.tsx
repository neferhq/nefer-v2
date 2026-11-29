"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";

interface PhotoImageProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}

/** Fills its (relatively positioned) parent. Shows a quiet placeholder if the file can't be loaded. */
export function PhotoImage({ src, alt, sizes, className }: PhotoImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="grid h-full w-full place-items-center bg-slate-900/[0.06] text-slate-500 dark:bg-white/[0.06]"
      >
        <ImageOff className="size-6" aria-hidden="true" />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      draggable={false}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
