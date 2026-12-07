"use client";

/**
 * SkillsSection.jsx
 * The stack drawn as the layers a request passes through.
 * Hover, focus or tap a skill to light up the projects that use it.
 */

import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillCategories } from "@/data/skills";
import projects from "@/data/projects";
import { cn } from "@/lib/utils";

const layers = [
  ...skillCategories.map((c) => ({
    id: c.id,
    title: c.title.replace(" Development", ""),
    note: c.description,
    skills: c.skills.map((s) => s.name),
  })),
  {
    id: "tools",
    title: "Tooling",
    note: "How the pieces talk and how the code is shipped.",
    skills: ["REST API", "Git & GitHub"],
  },
];

// Which projects use a skill. Every project lives on GitHub.
const projectsFor = (skill) =>
  skill === "Git & GitHub"
    ? projects.map((p) => p.id)
    : projects.filter((p) => p.tags.includes(skill)).map((p) => p.id);

export default function SkillsSection() {
  const [selected, setSelected] = useState("React");
  const lit = selected ? projectsFor(selected) : [];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        index="03"
        label="Tech stack"
        title="The layers I work across."
        subtitle="Pick a technology to see which of my projects use it."
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Stack layers */}
        <ol className="relative lg:col-span-8" aria-label="Technology stack, top to bottom">
          {layers.map((layer, i) => (
            <li key={layer.id} className="relative pl-10 sm:pl-14 pb-8 last:pb-0">
              {/* connector */}
              {i < layers.length - 1 && (
                <span aria-hidden="true" className="absolute left-[11px] sm:left-[15px] top-8 bottom-0 w-px bg-gradient-to-b from-periwinkle/40 to-periwinkle/10" />
              )}
              <span
                aria-hidden="true"
                className="absolute left-0 top-1 flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-lg border border-periwinkle/30 bg-ink font-mono text-[10px] sm:text-xs text-periwinkle"
              >
                L{i + 1}
              </span>

              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-xl sm:text-2xl font-semibold text-white">{layer.title}</h3>
                <p className="text-sm text-muted">{layer.note}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {layer.skills.map((skill) => {
                  const isOn = selected === skill;
                  const count = projectsFor(skill).length;
                  return (
                    <button
                      key={skill}
                      type="button"
                      aria-pressed={isOn}
                      onMouseEnter={() => setSelected(skill)}
                      onFocus={() => setSelected(skill)}
                      onClick={() => setSelected(skill)}
                      className={cn(
                        "group inline-flex min-h-[44px] items-center gap-2.5 rounded-xl border px-4 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer",
                        isOn
                          ? "border-signal bg-signal/10 text-white"
                          : "border-periwinkle/15 bg-surface/60 text-[#C3CAE0] hover:border-periwinkle/40"
                      )}
                    >
                      {skill}
                      <span
                        className={cn(
                          "rounded-md px-1.5 font-mono text-[10px]",
                          isOn ? "bg-signal text-ink" : "bg-white/5 text-[#5D6789]"
                        )}
                        aria-label={`${count} projects`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </li>
          ))}
        </ol>

        {/* Project read-out */}
        <aside
          className="lg:col-span-4 lg:sticky lg:top-28 self-start rounded-2xl border border-periwinkle/15 bg-surface/70 p-5 sm:p-6 backdrop-blur-md"
          aria-live="polite"
        >
          <p className="font-mono text-xs text-[#5D6789]">
            {selected ? (
              <>
                <span className="text-signal">{selected}</span> is used in {lit.length}{" "}
                {lit.length === 1 ? "project" : "projects"}
              </>
            ) : (
              "Nothing selected"
            )}
          </p>
          <ul className="mt-4 space-y-2">
            {projects.map((p) => {
              const on = lit.includes(p.id);
              return (
                <li
                  key={p.id}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors duration-200",
                    on ? "bg-signal/10 text-white" : selected ? "text-[#4A5578]" : "text-[#C3CAE0]"
                  )}
                >
                  <span
                    className={cn(
                      "h-2 w-2 shrink-0 rounded-full transition-colors",
                      on ? "bg-signal shadow-[0_0_10px_rgba(94,234,212,0.8)]" : "bg-[#2A3660]"
                    )}
                  />
                  {p.title.split(" – ")[0]}
                </li>
              );
            })}
          </ul>
          {selected && lit.length === 0 && (
            <p className="mt-4 text-xs text-muted">
              Used across coursework and practice rather than in one of these four.
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
