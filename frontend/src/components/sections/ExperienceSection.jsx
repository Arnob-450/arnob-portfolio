"use client";

/**
 * ExperienceSection.jsx
 * Academic and self-directed practice, side by side on wide screens.
 */

import experienceList from "@/data/experience";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ExperienceSection() {
  return (
    <div className="w-full">
      <SectionHeading
        index="06"
        label="Experience"
        title="Practice, in class and on my own."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {experienceList.map((item) => (
          <article
            key={item.id}
            className="flex flex-col rounded-2xl border border-periwinkle/15 bg-surface/70 p-6 backdrop-blur-md sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="text-signal">{item.type}</span>
              <span className="text-muted">{item.timeline}</span>
            </div>
            <h3 className="mt-3 text-xl sm:text-2xl font-semibold leading-snug text-white">{item.role}</h3>
            <p className="mt-1 text-[15px] text-periwinkle">{item.organization}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#C3CAE0]">{item.description}</p>

            {item.points?.length > 0 && (
              <ul className="mt-5 space-y-2.5 border-t border-[#1C2540] pt-5">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                    <span aria-hidden="true" className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-signal/70" />
                    {point}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
