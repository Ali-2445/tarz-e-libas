"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
    </svg>
  );
}
import { instagramImages } from "@/lib/mock-data";

gsap.registerPlugin(ScrollTrigger);

export default function InstagramFeed() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".ig-cell", {
        scale: 0.9,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.05,
        scrollTrigger: {
          trigger: ".ig-grid",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-32 px-6 md:px-16"
      aria-labelledby="instagram-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <p
              className="text-xs tracking-[0.25em] uppercase mb-3 font-light"
              style={{ color: "var(--color-gold)" }}
            >
              Follow the Journey
            </p>
            <h2
              className="font-display text-3xl md:text-5xl"
              id="instagram-heading"
              style={{ color: "var(--color-charcoal)" }}
            >
              @tarz_e_libas
            </h2>
          </div>
          <a
            href="https://www.instagram.com/tarz_e_libas/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-light transition-opacity hover:opacity-70 self-start md:self-auto"
            style={{ color: "var(--color-muted)" }}
          >
            <InstagramIcon size={14} />
            Follow on Instagram
          </a>
        </div>

        {/* Grid */}
        <div className="ig-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-3">
          {instagramImages.map((img, i) => (
            <a
              key={i}
              href="https://www.instagram.com/tarz_e_libas/"
              target="_blank"
              rel="noopener noreferrer"
              className="ig-cell group relative overflow-hidden block"
              style={{ aspectRatio: "1/1" }}
              aria-label={img.alt}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
                quality={70}
              />
              {/* Hover overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center"
                style={{ backgroundColor: "rgba(26,21,18,0.5)", color: "var(--color-ivory)" }}
              >
                <InstagramIcon size={20} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
