import { useEffect, useRef } from "react";

const LERP = 0.12;
const DOT_SIZE = 8;   // px
const RING_SIZE = 36; // px
const RING_HOVER_SIZE = 56; // px

const INTERACTIVE =
  "a, button, [role='button'], input, label, select, textarea, [data-cursor]";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let hovering = false;
    let raf = 0;

    const moveDot = (x: number, y: number) => {
      dot.style.transform = `translate(${x - DOT_SIZE / 2}px, ${y - DOT_SIZE / 2}px)`;
    };

    const moveRing = (x: number, y: number, size: number) => {
      ring.style.transform = `translate(${x - size / 2}px, ${y - size / 2}px)`;
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      moveDot(mx, my);

      const isHover =
        (e.target as Element | null)?.closest(INTERACTIVE) !== null;

      if (isHover !== hovering) {
        hovering = isHover;

        // Dot: shrink + accent color on hover
        dot.style.width = isHover ? "5px" : `${DOT_SIZE}px`;
        dot.style.height = isHover ? "5px" : `${DOT_SIZE}px`;
        dot.style.backgroundColor = isHover
          ? "rgb(137,170,204)"
          : "";

        // Ring: expand + accent tint on hover
        ring.style.width = `${isHover ? RING_HOVER_SIZE : RING_SIZE}px`;
        ring.style.height = `${isHover ? RING_HOVER_SIZE : RING_SIZE}px`;
        ring.style.borderColor = isHover
          ? "rgba(137,170,204,0.65)"
          : "";
        ring.style.backgroundColor = isHover
          ? "rgba(137,170,204,0.04)"
          : "";
      }
    };

    const onLeave = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    const onEnter = () => {
      dot.style.opacity = "1";
      ring.style.opacity = "1";
    };

    const tick = () => {
      rx += (mx - rx) * LERP;
      ry += (my - ry) * LERP;
      const size = hovering ? RING_HOVER_SIZE : RING_SIZE;
      moveRing(rx, ry, size);
      raf = requestAnimationFrame(tick);
    };

    // Init positions
    moveDot(mx, my);
    moveRing(rx, ry, RING_SIZE);

    document.addEventListener("mousemove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    raf = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* Precise dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: DOT_SIZE,
          height: DOT_SIZE,
          borderRadius: "9999px",
          backgroundColor: "hsl(var(--text))",
          mixBlendMode: "difference",
          pointerEvents: "none",
          zIndex: 99999,
          transition: "width 200ms ease, height 200ms ease, background-color 200ms ease, opacity 200ms ease",
          willChange: "transform",
        }}
      />

      {/* Lagging ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: RING_SIZE,
          height: RING_SIZE,
          borderRadius: "9999px",
          border: "1.5px solid rgba(255,255,255,0.35)",
          mixBlendMode: "difference",
          pointerEvents: "none",
          zIndex: 99998,
          transition: "width 350ms cubic-bezier(0.25,0.1,0.25,1), height 350ms cubic-bezier(0.25,0.1,0.25,1), border-color 300ms ease, background-color 300ms ease, opacity 200ms ease",
          willChange: "transform",
        }}
      />
    </>
  );
}
