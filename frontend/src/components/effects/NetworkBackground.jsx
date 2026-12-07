"use client";

/**
 * NetworkBackground.jsx
 * The site's signature element: a drifting network of nodes, like services
 * talking to each other in a full-stack app.
 *
 * - Nodes near the cursor lean toward it and wire up to it.
 * - Clicking/tapping anywhere sends a "request" pulse from the nearest node;
 *   it hops along the edges, lighting nodes as it arrives.
 * - Dims once the hero is scrolled past so content stays readable.
 * - Pauses when the tab is hidden; draws one still frame for reduced motion.
 */

import { useEffect, useRef } from "react";

const LINK_DIST = 150;
const MOUSE_DIST = 190;
const MAX_PULSES = 70;
const MAX_HOPS = 5;
const PULSE_SPEED = 0.045; // fraction of an edge per frame

const COLORS = {
  node: "165, 180, 252", // periwinkle
  link: "165, 180, 252",
  cursor: "94, 234, 212", // signal teal
  pulse: "251, 191, 36", // live amber
};

export default function NetworkBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes = [];
    let pulses = [];
    let rafId = 0;
    let running = true;
    const mouse = { x: -9999, y: -9999, active: false };

    const buildNodes = () => {
      const area = width * height;
      const count = Math.max(28, Math.min(95, Math.round(area / 15000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.4 + 1,
        glow: 0,
      }));
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNodes();
      if (reduceMotion) draw();
    };

    const neighbours = (i) => {
      const out = [];
      const a = nodes[i];
      for (let j = 0; j < nodes.length; j++) {
        if (j === i) continue;
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        if (dx * dx + dy * dy < LINK_DIST * LINK_DIST) out.push(j);
      }
      return out;
    };

    const sendFrom = (i, hops, visited) => {
      nodes[i].glow = 1;
      if (hops >= MAX_HOPS) return;
      const next = neighbours(i).filter((j) => !visited.has(j));
      // fan out to at most 3 neighbours so the pulse spreads but stays legible
      next
        .sort(() => Math.random() - 0.5)
        .slice(0, hops === 0 ? 3 : 2)
        .forEach((j) => {
          if (pulses.length >= MAX_PULSES) return;
          visited.add(j);
          pulses.push({ from: i, to: j, t: 0, hops: hops + 1, visited });
        });
    };

    const fireAt = (x, y) => {
      if (!nodes.length) return;
      let best = 0;
      let bestD = Infinity;
      nodes.forEach((n, i) => {
        const d = (n.x - x) ** 2 + (n.y - y) ** 2;
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      sendFrom(best, 0, new Set([best]));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // edges
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK_DIST * LINK_DIST) {
            const alpha = (1 - Math.sqrt(d2) / LINK_DIST) * 0.22;
            ctx.strokeStyle = `rgba(${COLORS.link}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // cursor wiring
      if (mouse.active) {
        nodes.forEach((n) => {
          const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
          if (d < MOUSE_DIST) {
            ctx.strokeStyle = `rgba(${COLORS.cursor}, ${(1 - d / MOUSE_DIST) * 0.55})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        });
      }

      // nodes
      nodes.forEach((n) => {
        if (n.glow > 0.02) {
          ctx.fillStyle = `rgba(${COLORS.pulse}, ${n.glow * 0.25})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 9 * n.glow, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle =
          n.glow > 0.02
            ? `rgba(${COLORS.pulse}, ${0.5 + n.glow * 0.5})`
            : `rgba(${COLORS.node}, 0.55)`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // pulses travelling along edges
      pulses.forEach((p) => {
        const a = nodes[p.from];
        const b = nodes[p.to];
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        ctx.strokeStyle = `rgba(${COLORS.pulse}, 0.55)`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.fillStyle = `rgba(${COLORS.pulse}, 1)`;
        ctx.beginPath();
        ctx.arc(x, y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const step = () => {
      nodes.forEach((n) => {
        if (mouse.active) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const d = Math.hypot(dx, dy);
          if (d < MOUSE_DIST && d > 1) {
            n.vx += (dx / d) * 0.012;
            n.vy += (dy / d) * 0.012;
          }
        }
        n.vx *= 0.985;
        n.vy *= 0.985;
        // keep a minimum idle drift
        if (Math.abs(n.vx) < 0.05) n.vx += (Math.random() - 0.5) * 0.02;
        if (Math.abs(n.vy) < 0.05) n.vy += (Math.random() - 0.5) * 0.02;
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;
        n.glow *= 0.955;
      });

      const arrived = [];
      pulses = pulses.filter((p) => {
        p.t += PULSE_SPEED;
        if (p.t >= 1) {
          arrived.push(p);
          return false;
        }
        return true;
      });
      arrived.forEach((p) => sendFrom(p.to, p.hops, p.visited));
    };

    const loop = () => {
      if (!running) return;
      step();
      draw();
      rafId = requestAnimationFrame(loop);
    };

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };
    const onDown = (e) => {
      if (reduceMotion) return;
      fireAt(e.clientX, e.clientY);
    };
    const onScroll = () => {
      canvas.style.opacity = window.scrollY > window.innerHeight * 0.7 ? "0.45" : "1";
    };
    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(rafId);
      } else if (!reduceMotion && !running) {
        running = true;
        loop();
      }
    };
    // let other components (e.g. the hero, the command palette) trigger a pulse
    const onExternalPulse = (e) => {
      const { x = width / 2, y = height / 2 } = e.detail || {};
      fireAt(x, y);
    };

    resize();
    onScroll();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("network-pulse", onExternalPulse);

    if (reduceMotion) {
      draw();
    } else {
      loop();
    }

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("network-pulse", onExternalPulse);
    };
  }, []);

  return <canvas ref={canvasRef} className="network-canvas" aria-hidden="true" />;
}
