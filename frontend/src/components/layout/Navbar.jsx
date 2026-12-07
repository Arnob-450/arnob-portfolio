"use client";

/**
 * Navbar.jsx
 * Fixed navbar with active-section highlighting, a scroll progress line,
 * a Ctrl/⌘ K command palette trigger and an accessible mobile drawer.
 */

import { useState, useEffect, useRef } from "react";
import navLinks from "@/data/navigation";
import DownloadCVButton from "@/components/ui/DownloadCVButton";
import { useScrolled } from "@/hooks/useScrolled";
import { useActiveSection } from "@/hooks/useActiveSection";
import { scrollToSection, cn } from "@/lib/utils";

const sectionIds = navLinks.map((l) => l.id);
const desktopIds = ["about", "skills", "projects", "journey", "contact"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled(15);
  const activeSection = useActiveSection(sectionIds);
  const progressRef = useRef(null);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    scrollToSection(href.replace("#", ""));
    setMenuOpen(false);
  };

  // Scroll progress line, updated without React re-renders
  useEffect(() => {
    let raf = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const openPalette = () => {
    setMenuOpen(false);
    window.dispatchEvent(new Event("open-command-palette"));
  };

  return (
    <header
      role="banner"
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full transition-[background-color,padding,border-color] duration-300",
        scrolled || menuOpen
          ? "border-b border-[#1C2540] bg-ink/85 py-3 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent py-4 sm:py-5"
      )}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="flex items-center gap-2 font-display text-lg font-bold text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-signal/40 bg-signal/10 font-mono text-xs text-signal">
            TA
          </span>
          <span>Arnob</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex" role="list">
          {navLinks
            .filter((l) => desktopIds.includes(l.id))
            .map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                      isActive ? "text-white" : "text-muted hover:text-white"
                    )}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute left-1/2 -bottom-0.5 h-1 w-1 -translate-x-1/2 rounded-full bg-signal transition-opacity",
                        isActive ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </a>
                </li>
              );
            })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            aria-label="Open command palette (Ctrl K)"
            className="hidden items-center gap-2 rounded-full border border-periwinkle/20 px-3 py-2 text-xs text-muted transition-colors hover:border-signal/50 hover:text-white sm:inline-flex cursor-pointer"
          >
            <span>Search</span>
            <kbd className="rounded border border-periwinkle/25 px-1.5 font-mono text-[10px] text-periwinkle">
              Ctrl K
            </kbd>
          </button>

          <div className="hidden sm:block">
            <DownloadCVButton size="sm" />
          </div>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((p) => !p)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-xl border border-periwinkle/20 text-[#C3CAE0] hover:text-white lg:hidden cursor-pointer"
          >
            <span className={cn("block h-0.5 w-5 rounded-full bg-current transition-transform duration-300", menuOpen && "translate-y-2 rotate-45")} />
            <span className={cn("block h-0.5 w-5 rounded-full bg-current transition-opacity duration-300", menuOpen && "opacity-0")} />
            <span className={cn("block h-0.5 w-5 rounded-full bg-current transition-transform duration-300", menuOpen && "-translate-y-2 -rotate-45")} />
          </button>
        </div>
      </nav>

      {/* Scroll progress */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px overflow-hidden">
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-gradient-to-r from-periwinkle via-signal to-signal"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="max-h-[calc(100dvh-65px)] overflow-y-auto border-b border-[#1C2540] bg-ink/98 px-4 py-5 backdrop-blur-2xl animate-fade-in lg:hidden"
        >
          <ul className="flex flex-col gap-1" role="list">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex min-h-[44px] items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                      isActive ? "bg-signal/10 text-signal" : "text-[#C3CAE0] hover:bg-white/5 hover:text-white"
                    )}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-signal" />}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex flex-col gap-3 border-t border-[#1C2540] pt-4">
            <button
              type="button"
              onClick={openPalette}
              className="min-h-[44px] rounded-xl border border-periwinkle/20 text-sm text-[#C3CAE0] cursor-pointer"
            >
              Search the site
            </button>
            <DownloadCVButton size="md" className="w-full" />
          </div>
        </div>
      )}
    </header>
  );
}
