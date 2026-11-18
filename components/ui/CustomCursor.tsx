"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.style.cursor = "none";
    dot.style.opacity = "1";
    ring.style.opacity = "0.7";

    // Start off-screen
    gsap.set([dot, ring], { x: -200, y: -200 });

    const xDot = gsap.quickTo(dot, "x", { duration: 0.08 });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.08 });
    const xRing = gsap.quickTo(ring, "x", { duration: 0.52, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.52, ease: "power3.out" });

    let prevX = 0;
    let prevY = 0;
    let isHovering = false;
    let velTimer: ReturnType<typeof setTimeout> | null = null;

    const onMove = (e: MouseEvent) => {
      const velX = e.clientX - prevX;
      const velY = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;

      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      if (isHovering) return;

      const speed = Math.sqrt(velX * velX + velY * velY);
      if (speed > 2.5) {
        const angle = Math.atan2(velY, velX) * (180 / Math.PI);
        const stretch = Math.min(1 + speed * 0.028, 1.65);
        const squash = Math.max(1 / stretch, 0.62);
        gsap.to(ring, {
          scaleX: stretch,
          scaleY: squash,
          rotation: angle,
          duration: 0.1,
          ease: "power2.out",
          overwrite: "auto",
        });

        // Auto-snap back after movement stops
        if (velTimer) clearTimeout(velTimer);
        velTimer = setTimeout(() => {
          gsap.to(ring, {
            scaleX: 1,
            scaleY: 1,
            rotation: 0,
            duration: 0.6,
            ease: "elastic.out(1, 0.45)",
            overwrite: "auto",
          });
        }, 80);
      }
    };

    const onEnter = () => {
      isHovering = true;
      gsap.to(ring, {
        scale: 2.5,
        scaleX: 2.5,
        scaleY: 2.5,
        rotation: 0,
        opacity: 0.22,
        duration: 0.45,
        ease: "elastic.out(1, 0.5)",
        overwrite: "auto",
      });
      gsap.to(dot, { scale: 0, duration: 0.2 });
    };

    const onLeave = () => {
      isHovering = false;
      gsap.to(ring, {
        scale: 1,
        scaleX: 1,
        scaleY: 1,
        rotation: 0,
        opacity: 0.7,
        duration: 0.5,
        ease: "elastic.out(1, 0.4)",
        overwrite: "auto",
      });
      gsap.to(dot, { scale: 1, duration: 0.3 });
    };

    const attach = () => {
      document
        .querySelectorAll<Element>("a, button, [role='button'], select, input, label, [data-cursor-hover]")
        .forEach((el) => {
          el.removeEventListener("mouseenter", onEnter);
          el.removeEventListener("mouseleave", onLeave);
          el.addEventListener("mouseenter", onEnter);
          el.addEventListener("mouseleave", onLeave);
        });
    };
    attach();

    const observer = new MutationObserver(attach);
    observer.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("mousemove", onMove);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.style.cursor = "";
      observer.disconnect();
      if (velTimer) clearTimeout(velTimer);
    };
  }, []);

  return (
    <>
      {/* Inner dot — mix-blend-mode makes it visible on any background */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999]"
        style={{
          width: 7,
          height: 7,
          marginTop: -3.5,
          marginLeft: -3.5,
          backgroundColor: "var(--color-gold)",
          opacity: 0,
          mixBlendMode: "difference",
        }}
      />
      {/* Outer ring — velocity-stretched */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9998]"
        style={{
          width: 38,
          height: 38,
          marginTop: -19,
          marginLeft: -19,
          border: "1.5px solid var(--color-gold)",
          opacity: 0,
          transformOrigin: "center center",
          willChange: "transform",
        }}
      />
    </>
  );
}
