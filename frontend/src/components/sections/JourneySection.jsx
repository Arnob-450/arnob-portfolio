"use client";

/**
 * JourneySection.jsx
 * Vertical timeline: tag on the left, title and description on the right.
 * The line draws itself as you scroll and each dot lights up once reached.
 * The item marked `live` glows amber.
 */

import { useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import journey from "@/data/journey";

export default function JourneySection() {
  const listRef = useRef(null);
  const fillRef = useRef(null);
  const itemRefs = useRef([]);
  const [litCount, setLitCount] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (fillRef.current) fillRef.current.style.height = "calc(100% - 0.5rem)";
      const id = requestAnimationFrame(() => setLitCount(journey.length));
      return () => cancelAnimationFrame(id);
    }

    let raf = 0;
    const update = () => {
      const rect = list.getBoundingClientRect();
      // the "reading line" sits at 65% of the viewport height
      const reach = window.innerHeight * 0.65 - rect.top;
      const fill = Math.max(0, Math.min(reach, rect.height));
      if (fillRef.current) fillRef.current.style.height = `${fill}px`;

      let count = 0;
      itemRefs.current.forEach((el) => {
        if (el && el.offsetTop + 8 <= fill) count++;
      });
      setLitCount(count);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="w-full">
      <SectionHeading index="07" label="My journey" title="Always" accent="moving forward." />

      <ol ref={listRef} className="relative" aria-label="Timeline of milestones">
        <span className="journey-track" aria-hidden="true" />
        <span ref={fillRef} className="journey-fill" aria-hidden="true" />

        {journey.map((item, i) => (
          <li
            key={item.id}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            className="journey-item relative pl-9 sm:pl-12 pb-12 last:pb-4"
            data-lit={i < litCount ? "true" : "false"}
            data-live={item.live ? "true" : "false"}
          >
            <span className="journey-dot" aria-hidden="true" />

            <div className="journey-body grid grid-cols-1 gap-1 sm:grid-cols-[150px_1fr] sm:gap-8 lg:grid-cols-[180px_1fr]">
              <p
                className={
                  item.live
                    ? "pt-0.5 font-mono text-sm text-amber-live"
                    : "pt-0.5 font-mono text-sm text-signal"
                }
              >
                {item.tag}
              </p>
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2 max-w-2xl text-base sm:text-[17px] leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
