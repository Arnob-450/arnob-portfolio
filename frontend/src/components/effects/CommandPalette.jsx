"use client";

/**
 * CommandPalette.jsx
 * Ctrl/⌘ + K opens a quick-jump palette, like the one in VS Code.
 * Can also be opened by dispatching `window.dispatchEvent(new Event("open-command-palette"))`.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import navLinks from "@/data/navigation";
import personal from "@/data/personal";
import { scrollToSection, cn } from "@/lib/utils";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [notice, setNotice] = useState("");
  const inputRef = useRef(null);
  const lastFocus = useRef(null);

  const commands = useMemo(
    () => [
      ...navLinks.map((l) => ({
        id: `go-${l.id}`,
        group: "Go to",
        label: l.label,
        run: () => scrollToSection(l.id),
      })),
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy email address",
        hint: personal.contact.email,
        keepOpen: true,
        run: async () => {
          try {
            await navigator.clipboard.writeText(personal.contact.email);
            setNotice("Email copied to clipboard");
          } catch {
            setNotice(personal.contact.email);
          }
        },
      },
      {
        id: "cv",
        group: "Actions",
        label: "Download CV",
        run: () => window.open(personal.resume.path, "_blank", "noopener"),
      },
      {
        id: "github",
        group: "Links",
        label: "Open GitHub",
        hint: "github.com/Arnob-450",
        run: () => window.open(personal.social.github, "_blank", "noopener"),
      },
      {
        id: "linkedin",
        group: "Links",
        label: "Open LinkedIn",
        run: () => window.open(personal.social.linkedin, "_blank", "noopener"),
      },
      {
        id: "pulse",
        group: "Fun",
        label: "Send a request through the network",
        run: () =>
          window.dispatchEvent(
            new CustomEvent("network-pulse", {
              detail: { x: window.innerWidth / 2, y: window.innerHeight / 2 },
            })
          ),
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      `${c.group} ${c.label} ${c.hint || ""}`.toLowerCase().includes(q)
    );
  }, [commands, query]);

  const close = () => {
    setOpen(false);
    setQuery("");
    setActive(0);
    setNotice("");
    lastFocus.current?.focus?.();
  };

  const runCommand = (cmd) => {
    if (!cmd) return;
    cmd.run();
    if (!cmd.keepOpen) close();
  };

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        lastFocus.current = document.activeElement;
        setOpen((o) => !o);
      }
    };
    const onOpen = () => {
      lastFocus.current = document.activeElement;
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus());
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  const onInputKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % Math.max(filtered.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + filtered.length) % Math.max(filtered.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      runCommand(filtered[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  };

  let lastGroup = null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh] animate-fade-in"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      style={{ background: "rgba(7, 11, 23, 0.7)", backdropFilter: "blur(6px)" }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#2A3660] bg-[#0F1629]/95 shadow-2xl shadow-black/60"
      >
        <div className="flex items-center gap-3 border-b border-[#1C2540] px-4">
          <span className="font-mono text-sm text-signal" aria-hidden="true">
            &gt;
          </span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKey}
            placeholder="Jump to a section or run an action"
            aria-label="Search commands"
            aria-controls="command-list"
            aria-activedescendant={filtered[active] ? `cmd-${filtered[active].id}` : undefined}
            className="w-full bg-transparent py-4 text-sm text-[#E8ECF7] placeholder:text-[#5D6789] outline-none"
          />
          <kbd className="hidden sm:inline rounded border border-[#2A3660] px-1.5 py-0.5 font-mono text-[10px] text-muted">
            Esc
          </kbd>
        </div>

        <ul id="command-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
          {filtered.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-muted">
              No matches. Try &ldquo;projects&rdquo; or &ldquo;email&rdquo;.
            </li>
          )}
          {filtered.map((cmd, i) => {
            const showGroup = cmd.group !== lastGroup;
            lastGroup = cmd.group;
            return (
              <li key={cmd.id} role="none">
                {showGroup && (
                  <p className="px-3 pt-3 pb-1 text-[11px] font-medium text-[#5D6789]">{cmd.group}</p>
                )}
                <button
                  id={`cmd-${cmd.id}`}
                  role="option"
                  aria-selected={i === active}
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onClick={() => runCommand(cmd)}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors",
                    i === active ? "bg-signal/10 text-white" : "text-[#C3CAE0]"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        i === active ? "bg-signal" : "bg-[#2A3660]"
                      )}
                    />
                    {cmd.label}
                  </span>
                  {cmd.hint && <span className="truncate font-mono text-[11px] text-[#5D6789]">{cmd.hint}</span>}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-between border-t border-[#1C2540] px-4 py-2.5 text-[11px] text-[#5D6789]">
          <span role="status" aria-live="polite" className="text-signal">
            {notice}
          </span>
          <span className="hidden sm:inline">
            <kbd className="font-mono">↑↓</kbd> to move, <kbd className="font-mono">Enter</kbd> to run
          </span>
        </div>
      </div>
    </div>
  );
}
