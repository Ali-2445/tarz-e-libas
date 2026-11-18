"use client";

export const dynamic = "force-dynamic";

import { use, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heart } from "lucide-react";
import { collections, products, formatPrice } from "@/lib/mock-data";

gsap.registerPlugin(ScrollTrigger);

type SortOption = "default" | "price-asc" | "price-desc" | "new";

export default function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const collection = collections.find((c) => c.slug === slug);

  if (!collection) return notFound();

  const pageProducts = products.filter(
    (p) => p.collectionSlug === slug || true // show all for demo
  );

  const [sort, setSort] = useState<SortOption>("default");
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "New", "Bridal", "Festive", "Party Wear", "Occasion Wear"];

  const sorted = [...pageProducts].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "new") return (b.new ? 1 : 0) - (a.new ? 1 : 0);
    return 0;
  });

  const filtered =
    activeFilter === "All"
      ? sorted
      : activeFilter === "New"
      ? sorted.filter((p) => p.new)
      : sorted.filter((p) => p.category === activeFilter);

  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(".col-title-line",
        { yPercent: 100, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.12, delay: 0.3 }
      );

      gsap.fromTo(".col-products-item",
        { y: 65, opacity: 0, scale: 0.96 },
        {
          y: 0, opacity: 1, scale: 1, duration: 0.95, ease: "power3.out", stagger: 0.07,
          scrollTrigger: { trigger: ".col-products-grid", start: "top 85%", toggleActions: "play none none none" },
        }
      );
    });

    return () => ctx.revert();
  }, [slug]);

  return (
    <div className="pt-20">
      {/* Hero Banner */}
      <div
        className="relative overflow-hidden"
        style={{ height: "50vh", minHeight: 300 }}
      >
        <Image
          src={collection.coverImage}
          alt={collection.name}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          quality={85}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(26,21,18,0.5), rgba(26,21,18,0.75))",
          }}
        />
        <div
          ref={headerRef}
          className="relative h-full flex flex-col items-center justify-center text-center px-6"
        >
          <div className="overflow-hidden mb-2">
            <p
              className="col-title-line text-xs tracking-[0.3em] uppercase font-light"
              style={{ color: "var(--color-gold)" }}
            >
              Collection
            </p>
          </div>
          <div className="overflow-hidden">
            <h1
              className="col-title-line font-display text-5xl md:text-7xl"
              style={{ color: "var(--color-ivory)" }}
            >
              {collection.name}
            </h1>
          </div>
        </div>
      </div>

      {/* Collection description */}
      <div
        className="py-12 px-6 md:px-16 text-center border-b"
        style={{ borderColor: "var(--color-border)" }}
      >
        <p
          className="max-w-2xl mx-auto text-base md:text-lg font-light leading-relaxed"
          style={{ color: "var(--color-muted)" }}
        >
          {collection.description}
        </p>
      </div>

      {/* Filters + Sort */}
      <div
        className="sticky top-16 md:top-20 z-30 backdrop-blur-sm border-b px-6 md:px-16 py-4"
        style={{
          backgroundColor: "rgba(249,244,239,0.98)",
          borderColor: "var(--color-border)",
          boxShadow: "0 4px 24px rgba(26,21,18,0.06)",
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="px-3 py-1.5 text-xs tracking-[0.1em] uppercase transition-all duration-200 cursor-pointer"
                style={{
                  borderBottom: activeFilter === f
                    ? "1px solid var(--color-charcoal)"
                    : "1px solid transparent",
                  color:
                    activeFilter === f
                      ? "var(--color-charcoal)"
                      : "var(--color-muted)",
                  fontWeight: activeFilter === f ? 500 : 300,
                }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="text-xs tracking-[0.1em] uppercase outline-none cursor-pointer bg-transparent py-1 font-light"
            style={{
              color: "var(--color-muted)",
              borderBottom: "1px solid var(--color-border)",
            }}
            aria-label="Sort products"
          >
            <option value="default">Featured</option>
            <option value="new">What&apos;s New</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Products grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <p
          className="text-xs font-light mb-10"
          style={{ color: "var(--color-muted)" }}
        >
          {filtered.length} Pieces
        </p>

        <div className="col-products-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-8">
          {filtered.map((product) => (
            <div key={product.id} className="col-products-item">
              <Link
                href={`/products/${product.slug}`}
                className="group block"
                aria-label={product.name}
              >
                <div
                  className="relative overflow-hidden mb-4"
                  style={{ aspectRatio: "3/4" }}
                >
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                    quality={75}
                  />
                  {/* Vignette */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: "linear-gradient(to top, rgba(14,12,9,0.7) 0%, transparent 60%)" }}
                  />
                  {product.new && (
                    <span
                      className="absolute top-2 left-2 text-[9px] tracking-[0.2em] uppercase px-2 py-0.5 z-10"
                      style={{ backgroundColor: "var(--color-gold)", color: "white" }}
                    >
                      New
                    </span>
                  )}
                  <button
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0 p-1.5 z-10"
                    aria-label={`Wishlist ${product.name}`}
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                  >
                    <Heart size={14} strokeWidth={1.5} style={{ color: "white" }} />
                  </button>
                  {/* Quick view */}
                  <div
                    className="absolute inset-x-0 bottom-0 py-2.5 text-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-full group-hover:translate-y-0 z-10"
                    style={{ backgroundColor: "rgba(14,12,9,0.88)" }}
                  >
                    <span className="text-[9px] tracking-[0.2em] uppercase font-medium" style={{ color: "var(--color-ivory)" }}>
                      View Details
                    </span>
                  </div>
                </div>
                <p className="category-badge mb-2">{product.category}</p>
                <h3 className="font-display text-base leading-tight mb-1" style={{ color: "var(--color-charcoal)" }}>
                  {product.name}
                </h3>
                <p className="text-sm font-light" style={{ color: "var(--color-muted)" }}>
                  {formatPrice(product.price)}
                </p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
