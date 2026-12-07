"use client";

/**
 * CertificationsSection.jsx
 * Certificates with previews, PDF view and download.
 */

import certifications from "@/data/certifications";
import CertificateCard from "./CertificateCard";
import SectionHeading from "@/components/ui/SectionHeading";

export default function CertificationsSection() {
  const hasCertificates = Array.isArray(certifications) && certifications.length > 0;

  return (
    <div className="w-full">
      <SectionHeading
        index="02"
        label="Certifications"
        title="Certificates and recognition."
        subtitle="Open any certificate to see the original PDF, or download it."
      />

      {hasCertificates ? (
        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert) => (
            <CertificateCard key={cert.id} cert={cert} />
          ))}
        </div>
      ) : (
        <p className="text-muted">Certificates will appear here once they&apos;re added.</p>
      )}
    </div>
  );
}
