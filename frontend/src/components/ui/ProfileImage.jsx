"use client";

/**
 * ProfileImage.jsx
 * Portrait in a rounded-square frame with a thin signal ring and corner ticks,
 * like a node selected in the network behind it.
 */

import { useState } from "react";
import Image from "next/image";
import personal from "@/data/personal";
import { cn } from "@/lib/utils";

export default function ProfileImage({ className, isMobile = false, priority = true }) {
  const [hasError, setHasError] = useState(false);
  const imageSrc = personal.profileImage?.path || "/images/profile/arnob.jpg";
  const imageAlt = personal.profileImage?.alt || `${personal.name} profile photo`;

  return (
    <div className={cn("relative select-none", className)}>
      <div
        className={cn(
          "relative aspect-square",
          isMobile ? "h-44 w-44" : "h-72 w-72 xl:h-80 xl:w-80"
        )}
      >
        {/* glow */}
        <div aria-hidden="true" className="absolute -inset-6 rounded-[2.5rem] bg-signal/10 blur-3xl" />

        {/* corner ticks */}
        {["-top-2 -left-2 border-t border-l", "-top-2 -right-2 border-t border-r", "-bottom-2 -left-2 border-b border-l", "-bottom-2 -right-2 border-b border-r"].map(
          (pos) => (
            <span key={pos} aria-hidden="true" className={cn("absolute h-5 w-5 border-signal/70", pos)} />
          )
        )}

        <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] border border-signal/30 bg-surface">
          {!hasError ? (
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes={isMobile ? "176px" : "(max-width: 1280px) 288px, 320px"}
              priority={priority}
              className="object-cover object-[center_30%]"
              onError={() => setHasError(true)}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-display text-4xl font-bold text-signal">
              TA
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
