"use client";

/**
 * CertificateCard.jsx
 * Certificate preview (never cropped), issuer, date and View / Download actions.
 */

import { useState } from "react";
import Image from "next/image";

export default function CertificateCard({ cert }) {
  const [imageError, setImageError] = useState(false);
  const previewSrc = cert.previewImage || cert.image;
  const hasImage = previewSrc && !imageError;
  const fileName = cert.pdf?.split("/").pop() || "certificate.pdf";

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-periwinkle/15 bg-surface/70 backdrop-blur-md transition-colors duration-300 hover:border-signal/40">
      <a
        href={cert.pdf}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${cert.title} certificate PDF`}
        className="relative block aspect-[4/3] w-full bg-[#0B1122]"
      >
        {hasImage ? (
          <Image
            src={previewSrc}
            alt={`${cert.title} certificate`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
            onError={() => setImageError(true)}
          />
        ) : (
          <span className="flex h-full items-center justify-center font-mono text-xs text-muted">PDF document</span>
        )}
      </a>

      <div className="flex flex-1 flex-col border-t border-[#1C2540] p-5">
        <p className="font-mono text-xs text-signal">{cert.issueDate}</p>
        <h3 className="mt-2 text-lg font-semibold leading-snug text-white">{cert.title}</h3>
        <p className="mt-1 text-sm text-periwinkle/90">{cert.credentialType}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-2">{cert.organization}</p>
        {cert.credentialId && (
          <p className="mt-2 break-all font-mono text-[11px] text-[#5D6789]">ID {cert.credentialId.replace(/^Participant ID:\s*/, "")}</p>
        )}

        <div className="mt-auto flex gap-2 pt-5">
          <a
            href={cert.pdf}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${cert.title} certificate PDF in a new tab`}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full bg-signal px-4 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5"
          >
            View
          </a>
          <a
            href={cert.pdf}
            download={fileName}
            aria-label={`Download ${cert.title} certificate PDF`}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border border-periwinkle/25 px-4 text-sm font-semibold text-[#C3CAE0] transition-colors hover:border-signal/60 hover:text-signal"
          >
            Download
          </a>
        </div>
      </div>
    </article>
  );
}
