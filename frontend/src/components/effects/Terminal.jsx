"use client";

/**
 * Terminal.jsx
 * A small working shell. Visitors type commands and get answers from the
 * portfolio's real data files. ↑/↓ walk through history, Tab completes.
 */

import { useEffect, useRef, useState } from "react";
import personal from "@/data/personal";
import projects from "@/data/projects";
import { skillCategories } from "@/data/skills";
import certifications from "@/data/certifications";
import { scrollToSection } from "@/lib/utils";

const PROMPT = "guest@arnob:~$";

const COMMANDS = {
  help: () => [
    "Available commands:",
    "  whoami      who is this guy",
    "  skills      tech I work with",
    "  projects    things I've built",
    "  certs       certificates",
    "  contact     how to reach me",
    "  open <x>    open github | linkedin | cv",
    "  goto <x>    scroll to a section",
    "  clear       clear the screen",
  ],
  whoami: () => [
    personal.name,
    `${personal.title}`,
    `${personal.education.degree}, ${personal.education.university} (${personal.education.semester})`,
  ],
  skills: () =>
    skillCategories.map(
      (c) => `${c.title.replace(" Development", "").padEnd(10)} ${c.skills.map((s) => s.name).join(", ")}`
    ),
  projects: () =>
    projects.flatMap((p) => [`▸ ${p.title}`, `  ${p.liveUrl}`]),
  certs: () => certifications.map((c) => `▸ ${c.title} (${c.issueDate})`),
  contact: () => [
    `email     ${personal.contact.email}`,
    `github    ${personal.social.github}`,
    `location  ${personal.contact.location}`,
  ],
  ls: () => ["about/  skills/  projects/  journey/  contact/  Arnob-CV.pdf"],
  pwd: () => ["/home/arnob/portfolio"],
  date: () => [new Date().toString()],
  sudo: () => ["Permission denied. Nice try, though."],
  "rm -rf /": () => ["Not today."],
};

const OPEN_TARGETS = {
  github: personal.social.github,
  linkedin: personal.social.linkedin,
  cv: personal.resume.path,
};

const SECTIONS = ["home", "about", "certifications", "skills", "projects", "education", "experience", "journey", "contact"];

const COMPLETIONS = [...Object.keys(COMMANDS), "open github", "open linkedin", "open cv", ...SECTIONS.map((s) => `goto ${s}`), "clear"];

export default function Terminal() {
  const [lines, setLines] = useState([
    { type: "out", text: "Welcome. Type 'help' to see what I can do." },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [hIndex, setHIndex] = useState(-1);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [lines]);

  const run = (raw) => {
    const cmd = raw.trim();
    const echo = { type: "in", text: cmd };
    if (!cmd) {
      setLines((l) => [...l, echo]);
      return;
    }
    setHistory((h) => [cmd, ...h].slice(0, 30));
    setHIndex(-1);

    if (cmd === "clear") {
      setLines([]);
      return;
    }

    let out;
    const [head, ...rest] = cmd.split(/\s+/);
    const arg = rest.join(" ").toLowerCase();

    if (COMMANDS[cmd.toLowerCase()]) {
      out = COMMANDS[cmd.toLowerCase()]();
    } else if (head === "open") {
      if (OPEN_TARGETS[arg]) {
        window.open(OPEN_TARGETS[arg], "_blank", "noopener");
        out = [`Opening ${arg}...`];
      } else {
        out = ["Usage: open github | linkedin | cv"];
      }
    } else if (head === "goto" || head === "cd") {
      const target = arg.replace(/\/$/, "");
      if (SECTIONS.includes(target)) {
        scrollToSection(target);
        out = [`Jumping to ${target}...`];
      } else {
        out = [`Unknown section. Try: ${SECTIONS.join(", ")}`];
      }
    } else if (head === "echo") {
      out = [rest.join(" ")];
    } else {
      out = [`command not found: ${head}. Type 'help' for the list.`];
    }

    setLines((l) => [...l, echo, ...out.map((text) => ({ type: "out", text }))]);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      run(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(hIndex + 1, history.length - 1);
      if (history[next] !== undefined) {
        setHIndex(next);
        setInput(history[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = hIndex - 1;
      setHIndex(Math.max(next, -1));
      setInput(next >= 0 ? history[next] : "");
    } else if (e.key === "Tab" && input.trim()) {
      const match = COMPLETIONS.find((c) => c.startsWith(input.trim().toLowerCase()));
      if (match) {
        e.preventDefault();
        setInput(match);
      }
    }
  };

  return (
    <div
      className="flex h-[360px] sm:h-[400px] w-full flex-col overflow-hidden rounded-2xl border border-[#24305A] bg-[#070B17]/90 transition-colors focus-within:border-signal/60 shadow-2xl shadow-black/40 backdrop-blur-md"
      onClick={() => inputRef.current?.focus({ preventScroll: true })}
    >
      <div className="flex items-center gap-2 border-b border-[#1C2540] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#F87171]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-live/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-signal/80" />
        <span className="ml-3 font-mono text-xs text-[#5D6789]">arnob — zsh</span>
      </div>

      <div
        ref={bodyRef}
        className="flex-1 overflow-y-auto px-4 py-3 font-mono text-[12.5px] sm:text-[13px] leading-relaxed"
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
      >
        {lines.map((l, i) =>
          l.type === "in" ? (
            <p key={i} className="whitespace-pre-wrap break-words text-white">
              <span className="text-signal">{PROMPT}</span> {l.text}
            </p>
          ) : (
            <p key={i} className="whitespace-pre-wrap break-words text-[#A9B3CF]">
              {l.text}
            </p>
          )
        )}

        <div className="flex items-center gap-2">
          <label htmlFor="terminal-input" className="shrink-0 text-signal">
            {PROMPT}
          </label>
          <input
            id="terminal-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="type help"
            className="w-full min-w-0 bg-transparent text-white caret-signal placeholder:text-[#3A4670] outline-none"
          />
        </div>
      </div>
    </div>
  );
}
