"use client";

/**
 * HeroSection.jsx
 * Full-height intro sitting on top of the live request network.
 * The name scrambles into place once; everything else is still.
 */

import personal from "@/data/personal";
import ProfileImage from "@/components/ui/ProfileImage";
import ScrambleText from "@/components/effects/ScrambleText";
import { scrollToSection } from "@/lib/utils";

const GitHubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const LinkedInIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] w-full items-center px-4 pt-28 pb-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start lg:col-span-8">
            <p className="mb-6 inline-flex items-center gap-2.5 rounded-full glass-pill px-3.5 py-1.5 text-xs sm:text-[13px] text-[#C3CAE0]">
              <span className="live-dot" aria-hidden="true" />
              Software Engineering student at DIU, {personal.contact.location}
            </p>

            <h1 className="fluid-hero-heading font-bold text-white">
              <ScrambleText text="Tawhid Khan" className="block" />
              <ScrambleText text="Arnob" className="block text-gradient-signal pb-2" delay={450} />
            </h1>

            <p className="mt-6 max-w-xl text-lg sm:text-xl leading-relaxed text-[#C3CAE0]">
              I build full-stack web apps, from the React screen a user taps to the MongoDB record
              behind it.
            </p>

            {/* Mobile portrait */}
            <div className="my-8 flex w-full justify-center lg:hidden">
              <ProfileImage isMobile priority />
            </div>

            <div className="mt-2 flex w-full flex-col gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-signal px-7 text-sm font-bold text-ink shadow-[0_0_30px_-6px_rgba(94,234,212,0.6)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_40px_-4px_rgba(94,234,212,0.75)] active:translate-y-0 cursor-pointer"
              >
                See my projects
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-periwinkle/30 bg-ink/60 px-7 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-200 hover:border-signal/60 hover:text-signal cursor-pointer"
              >
                Get in touch
              </button>

              <div className="flex items-center justify-center gap-2 sm:ml-2">
                <a
                  href={personal.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-periwinkle/20 text-[#C3CAE0] transition-colors hover:border-signal/60 hover:text-signal"
                >
                  <GitHubIcon className="h-5 w-5" />
                </a>
                <a
                  href={personal.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-periwinkle/20 text-[#C3CAE0] transition-colors hover:border-signal/60 hover:text-signal"
                >
                  <LinkedInIcon className="h-5 w-5" />
                </a>
              </div>
            </div>

            <p className="mt-10 hidden font-mono text-xs text-[#5D6789] sm:block">
              <span className="text-amber-live">click</span> anywhere to send a request through the
              network <span className="mx-2 text-[#2A3660]">/</span>
              <kbd className="text-periwinkle">Ctrl K</kbd> to jump anywhere
            </p>
          </div>

          <div className="hidden justify-end lg:col-span-4 lg:flex">
            <ProfileImage priority />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollToSection("about")}
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#5D6789] transition-colors hover:text-signal sm:flex cursor-pointer"
      >
        <span className="h-10 w-px bg-gradient-to-b from-transparent via-periwinkle/50 to-signal" />
      </button>
    </section>
  );
}
