"use client";

/**
 * EducationSection.jsx
 * Degree details as a single wide panel: what, where, status, highlights.
 */

import educationList from "@/data/education";
import SectionHeading from "@/components/ui/SectionHeading";

export default function EducationSection() {
  return (
    <div className="w-full">
      <SectionHeading index="05" label="Education" title="Where I'm learning the craft." />

      <div className="space-y-6">
        {educationList.map((edu) => (
          <article
            key={edu.id}
            className="grid grid-cols-1 gap-6 rounded-2xl border border-periwinkle/15 bg-surface/70 p-6 backdrop-blur-md sm:p-8 lg:grid-cols-12 lg:gap-10"
          >
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 text-sm text-amber-live">
                <span className="live-dot" aria-hidden="true" />
                {edu.status}
              </p>
              <h3 className="mt-3 text-2xl sm:text-3xl font-semibold text-white">{edu.degree}</h3>
              <p className="mt-1 text-base text-signal">{edu.institution}</p>
            </div>

            <div className="lg:col-span-7">
              <p className="text-base leading-relaxed text-[#C3CAE0]">{edu.description}</p>
              {edu.highlights?.length > 0 && (
                <ul className="mt-5 space-y-2.5">
                  {edu.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-[15px] text-muted">
                      <span aria-hidden="true" className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-signal/70" />
                      {h}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
