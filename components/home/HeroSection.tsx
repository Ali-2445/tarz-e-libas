"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

function splitChars(text: string, cls: string) {
  return text.split("").map((c, i) => (
    <span key={i} className={`${cls} inline-block`} style={{ whiteSpace: c === " " ? "pre" : undefined }}>
      {c === " " ? " " : c}
    </span>
  ));
}

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      // 1. Image wipe in
      tl.fromTo(
        imageRef.current,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" }
      );

      // 2. Overlay fade
      tl.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.6"
      );

      // 3. Tagline slide up
      tl.fromTo(
        taglineRef.current,
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
        "-=0.3"
      );

      // 4. "Dressed" — char stagger cascade
      tl.fromTo(
        ".hero-char-a",
        { y: "105%", opacity: 0 },
        { y: "0%", opacity: 1, duration: 1.0, ease: "expo.out", stagger: 0.03 },
        "-=0.3"
      );

      // 5. "to Celebrate." — starts mid-cascade for overlap
      tl.fromTo(
        ".hero-char-b",
        { y: "105%", opacity: 0 },
        { y: "0%", opacity: 1, duration: 1.0, ease: "expo.out", stagger: 0.025 },
        "-=0.85"
      );

      // 6. CTA row
      tl.fromTo(
        ctaRef.current,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
        "-=0.5"
      );

      // 7. Scroll indicator
      tl.fromTo(
        scrollIndicatorRef.current,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.5 },
        "-=0.3"
      );

      // Infinite bob
      gsap.to(scrollIndicatorRef.current, {
        y: 10,
        duration: 1.6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 3.5,
      });

      // Subtle parallax on image
      gsap.to(imageRef.current, {
        yPercent: -15,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden"
      style={{ height: "100svh", minHeight: "600px" }}
      aria-label="Hero — Tarz e Libas Bridal and Occasion Wear"
    >
      {/* Background image */}
      <div ref={imageRef} className="absolute inset-0">
        <Image
          src="/images/hero-1.jpg"
          alt="Tarz e Libas bridal collection — woman in crimson lehenga"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          quality={90}
        />
      </div>

      {/* Gradient overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(14,12,9,0.82) 0%, rgba(14,12,9,0.5) 55%, rgba(14,12,9,0.12) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative h-full flex flex-col justify-end px-8 md:px-16 pb-20 md:pb-28 max-w-7xl">
        {/* Tagline */}
        <div className="overflow-hidden mb-5">
          <p
            ref={taglineRef}
            className="text-xs tracking-[0.3em] uppercase font-light"
            style={{ color: "var(--color-gold)" }}
          >
            New Collection — Festive 2024
          </p>
        </div>

        {/* Main heading — char stagger */}
        <div className="mb-8 md:mb-10">
          <div className="overflow-hidden">
            <h1
              className="font-display text-5xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.95] block"
              style={{ color: "var(--color-ivory)" }}
            >
              {splitChars("Dressed", "hero-char-a")}
            </h1>
          </div>
          <div className="overflow-hidden">
            <h1
              className="font-display text-5xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.95] block italic"
              style={{ color: "var(--color-blush)" }}
            >
              {splitChars("to Celebrate.", "hero-char-b")}
            </h1>
          </div>
        </div>

        {/* CTA row */}
        <div ref={ctaRef} className="flex flex-wrap items-center gap-6">
          <MagneticButton strength={0.3}>
            <Link
              href="/collections/bridal"
              className="btn-shimmer inline-flex items-center gap-3 px-8 py-4 text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300 hover:gap-5"
              style={{
                backgroundColor: "var(--color-gold)",
                color: "white",
                boxShadow: "0 6px 28px var(--color-gold-glow)",
              }}
            >
              Explore Collection
            </Link>
          </MagneticButton>
          <Link
            href="/collections/festive"
            className="text-xs tracking-[0.2em] uppercase font-light transition-opacity hover:opacity-70"
            style={{ color: "rgba(249,244,237,0.75)" }}
          >
            Festive Wear →
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 right-8 md:right-16 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span
          className="text-[9px] tracking-[0.25em] uppercase"
          style={{ color: "rgba(249,244,237,0.5)" }}
        >
          Scroll
        </span>
        <ArrowDown size={14} strokeWidth={1} style={{ color: "rgba(249,244,237,0.5)" }} />
      </div>

      {/* Collection label */}
      <div
        className="absolute top-24 right-8 md:right-16 hidden md:block"
        aria-hidden="true"
      >
        <p
          className="text-[9px] tracking-[0.3em] uppercase"
          style={{ color: "rgba(249,244,237,0.4)" }}
        >
          Bridal · Party · Occasion
        </p>
      </div>
    </section>
  );
}
