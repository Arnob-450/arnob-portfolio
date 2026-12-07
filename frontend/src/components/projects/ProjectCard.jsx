"use client";

/**
 * ProjectCard.jsx
 * Each project sits in a small browser window showing its real live address,
 * so the preview reads as a working site rather than a picture.
 */

import { useState } from "react";
import Image from "next/image";

const hostOf = (url) => {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
};

export default function ProjectCard({ project, index }) {
  const [imageError, setImageError] = useState(false);
  const hasImage = project.image && !imageError;
  const repo = project.githubUrl || project.repoUrl;

  return (
    <article className="group flex h-full flex-col">
      {/* Browser window */}
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open the live ${project.title} site`}
        className="block overflow-hidden rounded-2xl border border-periwinkle/15 bg-surface shadow-2xl shadow-black/40 transition-[border-color,transform] duration-300 group-hover:-translate-y-1 group-hover:border-signal/50"
      >
        <div className="flex items-center gap-3 border-b border-[#1C2540] bg-[#0F1629] px-3.5 py-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#2A3660]" />
            <span className="h-2 w-2 rounded-full bg-[#2A3660]" />
            <span className="h-2 w-2 rounded-full bg-[#2A3660] transition-colors group-hover:bg-signal" />
          </span>
          <span className="flex-1 truncate rounded-md bg-ink/70 px-3 py-1 font-mono text-[11px] text-muted">
            <span className="text-signal/70">https://</span>
            {hostOf(project.liveUrl)}
          </span>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1122]">
          {hasImage ? (
            <Image
              src={project.image}
              alt={`${project.title} home page`}
              fill
              sizes="(max-width: 768px) 100vw, 560px"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="flex h-full items-center justify-center font-mono text-xs text-muted">
              Preview unavailable
            </div>
          )}
        </div>
      </a>

      {/* Details */}
      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs text-signal">{String(index + 1).padStart(2, "0")}</span>
          <h3 className="text-xl sm:text-2xl font-semibold text-white">{project.title}</h3>
        </div>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{project.shortDescription}</p>

        <p className="mt-3 text-sm text-periwinkle/80">{project.tags.join(", ")}</p>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center rounded-full bg-signal px-5 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5"
          >
            Visit live site
          </a>
          {repo && (
            <a
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              className="inline-flex min-h-[44px] items-center rounded-full border border-periwinkle/25 px-5 text-sm font-semibold text-[#C3CAE0] transition-colors hover:border-signal/60 hover:text-signal"
            >
              View code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
