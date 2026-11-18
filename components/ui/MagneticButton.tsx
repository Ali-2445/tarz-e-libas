"use client";

import { useRef } from "react";
import { gsap } from "gsap";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  strength?: number;
}

export default function MagneticButton({
  children,
  className,
  style,
  strength = 0.4,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const xTo = useRef<gsap.QuickToFunc | null>(null);
  const yTo = useRef<gsap.QuickToFunc | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    if (!xTo.current) {
      xTo.current = gsap.quickTo(ref.current, "x", {
        duration: 0.5,
        ease: "elastic.out(1, 0.4)",
      });
      yTo.current = gsap.quickTo(ref.current, "y", {
        duration: 0.5,
        ease: "elastic.out(1, 0.4)",
      });
    }
    const r = ref.current.getBoundingClientRect();
    xTo.current((e.clientX - r.left - r.width / 2) * strength);
    yTo.current!((e.clientY - r.top - r.height / 2) * strength);
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "elastic.out(1, 0.35)",
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{ display: "inline-block", willChange: "transform", ...style }}
    >
      {children}
    </div>
  );
}
