/**
 * SectionHeading.jsx
 * Shared heading for every section: a small numbered index (the page reads
 * top-to-bottom as a sequence), a large display title and an optional intro.
 *
 * `accent` renders part of the title in the signal gradient.
 */

import { cn } from "@/lib/utils";

export default function SectionHeading({ index, label, title, accent, subtitle, className }) {
  return (
    <div className={cn("mb-10 sm:mb-14 max-w-3xl", className)}>
      {(index || label) && (
        <p className="mb-4 flex items-center gap-3 font-mono text-xs sm:text-[13px] text-periwinkle/80">
          {index && <span className="text-signal">{index}</span>}
          {index && label && <span aria-hidden="true" className="h-px w-8 bg-periwinkle/40" />}
          {label && <span>{label}</span>}
        </p>
      )}
      <h2 className="fluid-section-heading font-bold text-white">
        {title}
        {accent && (
          <>
            {" "}
            <span className="text-gradient-signal">{accent}</span>
          </>
        )}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted max-w-2xl">{subtitle}</p>
      )}
    </div>
  );
}
