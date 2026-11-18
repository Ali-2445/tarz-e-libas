"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heart } from "lucide-react";
import { products, formatPrice } from "@/lib/mock-data";
import MagneticButton from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

function ProductCard({ product }: { product: (typeof products)[0] }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block"
      aria-label={`View ${product.name}`}
    >
      {/* Image container */}
      <div
        className="relative overflow-hidden mb-4"
        style={{ aspectRatio: "3/4" }}
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.08]"
          quality={80}
        />

        {/* Vignette gradient — sharpens on hover */}
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background:
              "linear-gradient(to top, rgba(14,12,9,0.65) 0%, rgba(14,12,9,0.1) 45%, transparent 70%)",
            opacity: 0.5,
          }}
        />
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              "linear-gradient(to top, rgba(14,12,9,0.75) 0%, rgba(14,12,9,0.2) 55%, transparent 75%)",
          }}
        />

        {/* Badges */}
        {product.new && (
          <span
            className="absolute top-3 left-3 text-[9px] tracking-[0.2em] uppercase px-2 py-1 font-medium z-10"
            style={{ backgroundColor: "var(--color-gold)", color: "white" }}
          >
            New
          </span>
        )}

        {/* Wishlist */}
        <button
          className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 p-2 z-10 translate-y-1 group-hover:translate-y-0"
          aria-label={`Add ${product.name} to wishlist`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          <Heart size={16} strokeWidth={1.5} style={{ color: "var(--color-ivory)" }} />
        </button>

        {/* Quick view — slides up */}
        <div
          className="absolute inset-x-0 bottom-0 py-3.5 text-center opacity-0 group-hover:opacity-100 transition-all duration-350 translate-y-full group-hover:translate-y-0 z-10"
          style={{ backgroundColor: "rgba(14,12,9,0.88)" }}
        >
          <span
            className="text-[10px] tracking-[0.22em] uppercase font-medium"
            style={{ color: "var(--color-ivory)" }}
          >
            Quick View
          </span>
        </div>
      </div>

      {/* Product info */}
      <div className="card-text-lift">
        <p className="category-badge mb-2">{product.category}</p>
        <h3
          className="font-display text-lg leading-tight mb-1.5 transition-colors duration-300"
          style={{ color: "var(--color-charcoal)" }}
        >
          {product.name}
        </h3>
        <div className="flex items-center justify-between">
          <p className="text-sm font-light" style={{ color: "var(--color-muted)" }}>
            {formatPrice(product.price)}
          </p>
          <span
            className="text-[9px] tracking-[0.15em] uppercase font-light opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ color: "var(--color-gold)" }}
          >
            View →
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function FeaturedProducts() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.fromTo(
        ".fp-heading-line",
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".fp-heading",
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );

      // Cards stagger with slight scale
      gsap.fromTo(
        ".product-card-item",
        { y: 70, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.95,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".products-row",
            start: "top 82%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const featured = products.filter((p) => p.featured);

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-32 px-6 md:px-16"
      style={{ backgroundColor: "var(--color-ivory)" }}
      aria-labelledby="featured-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="fp-heading flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="overflow-hidden mb-4">
              <p
                className="fp-heading-line text-xs tracking-[0.25em] uppercase font-light"
                style={{ color: "var(--color-gold)" }}
              >
                Handpicked for You
              </p>
            </div>
            <div className="overflow-hidden">
              <h2
                className="fp-heading-line font-display text-4xl md:text-6xl"
                id="featured-heading"
                style={{ color: "var(--color-charcoal)" }}
              >
                Featured Pieces
              </h2>
            </div>
          </div>
          <MagneticButton strength={0.25}>
            <Link
              href="/collections/bridal"
              className="text-xs tracking-[0.2em] uppercase font-light transition-opacity hover:opacity-70 self-start md:self-auto gold-underline"
              style={{ color: "var(--color-muted)" }}
            >
              View All →
            </Link>
          </MagneticButton>
        </div>

        {/* Product grid */}
        <div className="products-row grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {featured.map((product) => (
            <div key={product.id} className="product-card-item">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
