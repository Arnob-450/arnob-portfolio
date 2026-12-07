"use client";

/**
 * DownloadCVButton.jsx
 * Downloads the CV from /resume/Arnob-CV.pdf and confirms with a short status.
 */

import { useState } from "react";
import personal from "@/data/personal";
import { cn } from "@/lib/utils";

export default function DownloadCVButton({ size = "md", className }) {
  const [notice, setNotice] = useState(false);

  const sizes = {
    sm: "px-3.5 py-2 text-xs",
    md: "px-5 py-3 text-sm min-h-[44px]",
    lg: "px-6 py-3 text-base min-h-[48px]",
  };

  const cvPath = personal.resume?.path || "/resume/Arnob-CV.pdf";
  const fileName = personal.resume?.fileName || "Arnob-CV.pdf";

  return (
    <div className="relative inline-flex flex-col items-center">
      <a
        href={cvPath}
        download={fileName}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          setNotice(true);
          setTimeout(() => setNotice(false), 3000);
        }}
        aria-label="Download CV of Tawhid Khan Arnob (PDF)"
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full border border-signal/40 font-semibold text-signal transition-colors duration-200 hover:bg-signal hover:text-ink",
          sizes[size],
          className
        )}
      >
        <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        <span>Download CV</span>
      </a>

      {notice && (
        <span
          role="status"
          aria-live="polite"
          className="absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[#1C2540] bg-surface px-2.5 py-1 text-xs text-signal shadow-lg animate-fade-in"
        >
          Downloading {fileName}
        </span>
      )}
    </div>
  );
}
