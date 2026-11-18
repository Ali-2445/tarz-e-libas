"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { collections } from "@/lib/mock-data";

gsap.registerPlugin(ScrollTrigger);

export default function CollectionsGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Heading
      gsap.from(headingRef.current, {
        yPercent: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Cards stagger
      gsap.from(".collection-card", {
        y: 60,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".collections-grid",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-32 px-6 md:px-16 max-w-7xl mx-auto"
      aria-labelledby="collections-heading"
    >
      {/* Heading */}
      <div ref={headingRef} className="mb-14 md:mb-20">
        <p
          className="text-xs tracking-[0.25em] uppercase mb-4 font-light"
          style={{ color: "var(--color-gold)" }}
        >
          Our Collections
        </p>
        <h2
          className="font-display text-4xl md:text-6xl lg:text-7xl"
          id="collections-heading"
          style={{ color: "var(--color-charcoal)" }}
        >
          Dressed for Every
          <br />
          <span className="italic" style={{ color: "var(--color-burgundy)" }}>
            Occasion
          </span>
        </h2>
      </div>

      {/* Grid */}
      <div className="collections-grid grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {collections.map((col, i) => (
          <Link
            key={col.id}
            href={`/collections/${col.slug}`}
            className={`collection-card group relative overflow-hidden ${
              i === 0 ? "col-span-2 row-span-2" : ""
            }`}
            style={{ aspectRatio: i === 0 ? "auto" : "3/4" }}
            aria-label={`View ${col.name} collection`}
          >
            {/* Image */}
            <div className={`relative overflow-hidden ${i === 0 ? "h-full min-h-[400px] md:min-h-[600px]" : "aspect-[3/4]"}`}>
              <Image
                src={col.coverImage}
                alt={col.name}
                fill
                sizes={i === 0 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                quality={80}
              />
              {/* Overlay */}
              <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  background:
                    "linear-gradient(to top, rgba(26,21,18,0.75) 0%, rgba(26,21,18,0.1) 60%)",
                }}
              />

              {/* Text */}
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
                <p
                  className="text-[9px] tracking-[0.25em] uppercase mb-1 font-light"
                  style={{ color: "var(--color-gold)" }}
                >
                  {col.productCount} Pieces
                </p>
                <h3
                  className={`font-display ${
                    i === 0
                      ? "text-3xl md:text-4xl"
                      : "text-xl md:text-2xl"
                  }`}
                  style={{ color: "var(--color-ivory)" }}
                >
                  {col.name}
                </h3>
                {i === 0 && (
                  <p
                    className="text-sm mt-2 font-light leading-relaxed hidden md:block"
                    style={{ color: "rgba(249,244,239,0.7)" }}
                  >
                    {col.description.slice(0, 90)}...
                  </p>
                )}
                <div
                  className="mt-3 inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase font-medium transition-all duration-300 group-hover:gap-3"
                  style={{ color: "var(--color-gold)" }}
                >
                  Explore →
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
