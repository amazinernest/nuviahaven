"use client";

import { useMemo, useState } from "react";
import { cn, initials } from "@/lib/utils";

type TeamPhotoProps = {
  src: string;
  alt: string;
  name: string;
  className?: string;
};

/** Graceful, dignified fallback when a real portrait cannot be loaded yet. */
export default function TeamPhoto({ src, alt, name, className }: TeamPhotoProps) {
  const [failed, setFailed] = useState(false);
  const mark = useMemo(() => initials(name) || name.slice(0, 2).toUpperCase(), [name]);

  return (
    <div
      className={cn(
        "relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-card",
        className
      )}
    >
      {!failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-forest-mid to-forest p-6 text-paper">
          <span className="font-display text-5xl text-gold-soft" aria-hidden>
            {mark}
          </span>
          <span className="max-w-[80%] text-center text-xs uppercase tracking-[0.2em] text-paper/70">
            {name}
          </span>
        </div>
      )}
    </div>
  );
}