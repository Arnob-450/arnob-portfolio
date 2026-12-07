"use client";

/**
 * AboutSection.jsx
 * Short story on the left, a working terminal on the right.
 */

import SectionHeading from "@/components/ui/SectionHeading";
import Terminal from "@/components/effects/Terminal";

const focusAreas = [
  "MERN stack",
  "Next.js App Router",
  "REST APIs",
  "Responsive UI",
  "Clean, readable code",
];

export default function AboutSection() {
  return (
    <div className="w-full">
      <SectionHeading
        index="01"
        label="About me"
        title="Turning ideas into working software."
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="space-y-5 text-base sm:text-lg leading-relaxed text-[#C3CAE0] lg:col-span-6">
          <p>
            I&apos;m Tawhid Khan Arnob, a 7th-semester Software Engineering student at{" "}
            <span className="text-white">Daffodil International University</span> in Dhaka.
          </p>
          <p>
            I like the whole path a feature travels: designing the screen, wiring up the API, and
            shaping the data underneath. Most of my work is in JavaScript and TypeScript with{" "}
            <span className="text-white">React, Next.js, Node.js, Express and MongoDB</span>.
          </p>
          <p className="text-muted">
            I learn best by building, so I keep shipping small, real projects, from a summer
            e-commerce store to a news portal.
          </p>

          <ul className="flex flex-wrap gap-2 pt-3" aria-label="Focus areas">
            {focusAreas.map((a) => (
              <li
                key={a}
                className="rounded-full border border-periwinkle/20 px-3.5 py-1.5 text-sm text-[#C3CAE0]"
              >
                {a}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <Terminal />
          <p className="mt-3 font-mono text-xs text-[#5D6789]">
            It&apos;s a real prompt. Try <span className="text-periwinkle">projects</span> or{" "}
            <span className="text-periwinkle">goto journey</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
