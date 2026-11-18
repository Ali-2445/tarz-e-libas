"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function EditorialStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Image reveal from left
      gsap.from(imageRef.current, {
        clipPath: "inset(0% 100% 0% 0%)",
        duration: 1.3,
        ease: "expo.inOut",
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });

      // Text stagger
      gsap.from(".story-line", {
        yPercent: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      // Subtle parallax on image
      gsap.to(".story-parallax-img", {
        yPercent: -15,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-40 overflow-hidden"
      aria-label="Brand story — The Art of Occasion"
    >
      {/* Full-width editorial layout */}
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Image */}
          <div ref={imageRef} className="relative">
            <div
              className="relative overflow-hidden"
              style={{ aspectRatio: "3/4" }}
            >
              <Image
                src="/images/hero-2.jpg"
                alt="A woman in a blush garden sharara — Tarz e Libas festive collection"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="story-parallax-img object-cover object-top scale-110"
                quality={85}
              />
            </div>

            {/* Accent line */}
            <div
              className="absolute -bottom-4 -left-4 w-24 h-24 border hidden md:block"
              style={{ borderColor: "var(--color-gold)", opacity: 0.4 }}
            />
          </div>

          {/* Text */}
          <div ref={textRef} className="flex flex-col justify-center">
            <div className="overflow-hidden mb-5">
              <p
                className="story-line text-xs tracking-[0.3em] uppercase font-light"
                style={{ color: "var(--color-gold)" }}
              >
                The Craft
              </p>
            </div>

            <div className="overflow-hidden mb-2">
              <h2
                className="story-line font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05]"
                style={{ color: "var(--color-charcoal)" }}
              >
                The Art of
              </h2>
            </div>
            <div className="overflow-hidden mb-8">
              <h2
                className="story-line font-display text-4xl md:text-5xl lg:text-6xl italic leading-[1.05]"
                style={{ color: "var(--color-burgundy)" }}
              >
                Occasion
              </h2>
            </div>

            <div className="overflow-hidden mb-4">
              <p
                className="story-line text-base md:text-lg font-light leading-relaxed"
                style={{ color: "var(--color-charcoal)", opacity: 0.75 }}
              >
                Every stitch is an act of devotion. At Tarz e Libas, we craft
                each piece with the hands of skilled artisans who understand
                that clothing is more than fabric — it is memory, celebration,
                and identity.
              </p>
            </div>
            <div className="overflow-hidden mb-10">
              <p
                className="story-line text-sm font-light leading-relaxed"
                style={{ color: "var(--color-muted)" }}
              >
                From the initial sketch to the final embellishment, our
                creations are built to be worn on the most important days of
                your life. Islamabad-made, world-class quality.
              </p>
            </div>

            <div className="story-line">
              <Link
                href="/collections/bridal"
                className="inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300 hover:gap-5 gold-underline"
                style={{ color: "var(--color-charcoal)" }}
              >
                Explore Bridal →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width quote strip */}
      <div
        className="mt-24 md:mt-40 py-20 md:py-28 overflow-hidden"
        style={{ backgroundColor: "var(--color-charcoal)" }}
      >
        <div className="max-w-5xl mx-auto px-6 md:px-16 text-center">
          <blockquote
            className="font-display text-3xl md:text-5xl lg:text-6xl italic leading-tight"
            style={{ color: "var(--color-ivory)" }}
          >
            "Wear your heritage with pride.<br />
            <span style={{ color: "var(--color-gold)" }}>Celebrate in style.</span>"
          </blockquote>
          <p
            className="mt-6 text-xs tracking-[0.25em] uppercase font-light"
            style={{ color: "rgba(249,244,239,0.4)" }}
          >
            Tarz e Libas — Islamabad
          </p>
        </div>
      </div>
    </section>
  );
}
