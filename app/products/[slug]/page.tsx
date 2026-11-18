"use client";

export const dynamic = "force-dynamic";

import { use, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { gsap } from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Minus, Plus, ShoppingBag, Check } from "lucide-react";
import { products, formatPrice } from "@/lib/mock-data";
import { useCart } from "@/lib/cart-context";
import MagneticButton from "@/components/ui/MagneticButton";

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const product = products.find((p) => p.slug === slug);
  if (!product) return notFound();

  const { addItem } = useCart();

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);
  const [descOpen, setDescOpen] = useState(true);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });
      tl.fromTo(
        imageRef.current,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "expo.inOut" }
      );
      tl.fromTo(
        ".pdp-line",
        { yPercent: 100, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.08 },
        "-=0.5"
      );
    });

    return () => ctx.revert();
  }, [slug]);

  const handleAddToBag = () => {
    if (!selectedSize) return;
    addItem(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBagClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.5;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    const ripple = document.createElement("span");
    ripple.className = "ripple-circle";
    ripple.style.width = size + "px";
    ripple.style.height = size + "px";
    ripple.style.left = x + "px";
    ripple.style.top = y + "px";
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
    handleAddToBag();
  };

  const related = products
    .filter((p) => p.id !== product.id && p.collectionSlug === product.collectionSlug)
    .slice(0, 3);

  return (
    <div className="pt-20 min-h-screen">
      {/* Breadcrumb */}
      <div className="px-6 md:px-16 py-5 max-w-7xl mx-auto">
        <nav className="flex items-center gap-2 text-xs" style={{ color: "var(--color-muted)" }} aria-label="Breadcrumb">
          <Link href="/" className="hover:opacity-70 transition-opacity">Home</Link>
          <span>/</span>
          <Link href={`/collections/${product.collectionSlug}`} className="hover:opacity-70 transition-opacity capitalize">
            {product.collectionSlug.replace("-", " ")}
          </Link>
          <span>/</span>
          <span style={{ color: "var(--color-charcoal)" }}>{product.name}</span>
        </nav>
      </div>

      {/* Main layout */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          {/* Images */}
          <div>
            {/* Main image */}
            <div
              ref={imageRef}
              className="relative overflow-hidden mb-3"
              style={{ aspectRatio: "3/4" }}
            >
              <Image
                src={product.images[activeImage] || product.images[0]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top transition-opacity duration-500"
                quality={90}
              />
              {product.new && (
                <div
                  className="absolute top-4 left-4 text-[9px] tracking-[0.2em] uppercase px-3 py-1 font-medium"
                  style={{ backgroundColor: "var(--color-gold)", color: "white" }}
                >
                  New Arrival
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className="relative overflow-hidden transition-opacity"
                    style={{
                      width: 72,
                      height: 90,
                      border:
                        activeImage === i
                          ? "2px solid var(--color-charcoal)"
                          : "1px solid var(--color-border)",
                    }}
                    aria-label={`View image ${i + 1}`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      fill
                      sizes="72px"
                      className="object-cover object-center"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div ref={contentRef} className="flex flex-col">
            {/* Category */}
            <div className="overflow-hidden mb-2">
              <p
                className="pdp-line text-xs tracking-[0.25em] uppercase font-light"
                style={{ color: "var(--color-gold)" }}
              >
                {product.category}
              </p>
            </div>

            {/* Name */}
            <div className="overflow-hidden mb-4">
              <h1
                className="pdp-line font-display text-3xl md:text-4xl lg:text-5xl leading-tight"
                style={{ color: "var(--color-charcoal)" }}
              >
                {product.name}
              </h1>
            </div>

            {/* Price */}
            <div className="overflow-hidden mb-8">
              <p
                className="pdp-line font-display text-2xl"
                style={{ color: "var(--color-charcoal)" }}
              >
                {formatPrice(product.price)}
              </p>
            </div>

            {/* Colors */}
            <div className="pdp-line mb-6">
              <p className="text-xs tracking-[0.15em] uppercase mb-3 font-light" style={{ color: "var(--color-muted)" }}>
                Color — {product.colors[0].name}
              </p>
              <div className="flex gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    className="w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 cursor-pointer"
                    style={{
                      backgroundColor: color.hex,
                      borderColor: "var(--color-border)",
                    }}
                    aria-label={`Select ${color.name}`}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="pdp-line mb-6">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs tracking-[0.15em] uppercase font-light" style={{ color: "var(--color-muted)" }}>
                  Size {selectedSize && `— ${selectedSize}`}
                </p>
                <button className="text-xs underline font-light" style={{ color: "var(--color-muted)" }}>
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className="px-3 py-2 text-xs tracking-[0.1em] uppercase transition-all duration-200 cursor-pointer"
                    style={{
                      border:
                        selectedSize === size
                          ? "1.5px solid var(--color-charcoal)"
                          : "1px solid var(--color-border)",
                      color:
                        selectedSize === size
                          ? "var(--color-charcoal)"
                          : "var(--color-muted)",
                      fontWeight: selectedSize === size ? 500 : 300,
                      backgroundColor:
                        selectedSize === size ? "transparent" : "transparent",
                    }}
                    aria-label={`Select size ${size}`}
                    aria-pressed={selectedSize === size}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {!selectedSize && (
                <p className="text-xs mt-2 font-light" style={{ color: "var(--color-muted)" }}>
                  Please select a size
                </p>
              )}
            </div>

            {/* Quantity */}
            <div className="pdp-line mb-8">
              <p className="text-xs tracking-[0.15em] uppercase mb-3 font-light" style={{ color: "var(--color-muted)" }}>
                Quantity
              </p>
              <div
                className="inline-flex items-center border"
                style={{ borderColor: "var(--color-border)" }}
              >
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-4 py-3 transition-colors hover:bg-black/5 cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} strokeWidth={1.5} />
                </button>
                <span className="px-5 py-3 text-sm min-w-[3rem] text-center font-light">
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="px-4 py-3 transition-colors hover:bg-black/5 cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus size={14} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Add to bag */}
            <div className="pdp-line flex flex-col gap-3 mb-10">
              <MagneticButton strength={0.15} style={{ width: "100%" }}>
              <motion.button
                onClick={handleBagClick}
                disabled={!selectedSize}
                className="btn-shimmer w-full py-4 text-xs tracking-[0.2em] uppercase font-medium flex items-center justify-center gap-3 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
                style={{
                  backgroundColor: added
                    ? "var(--color-burgundy)"
                    : "var(--color-charcoal)",
                  color: "var(--color-ivory)",
                  boxShadow: added ? "none" : "0 4px 20px rgba(26,21,18,0.18)",
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                aria-label="Add to bag"
              >
                <AnimatePresence mode="wait">
                  {added ? (
                    <motion.span
                      key="added"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="flex items-center gap-2"
                    >
                      <Check size={14} /> Added to Bag
                    </motion.span>
                  ) : (
                    <motion.span
                      key="add"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="flex items-center gap-2"
                    >
                      <ShoppingBag size={14} strokeWidth={1.5} /> Add to Bag
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
              </MagneticButton>

              <a
                href="https://wa.me/message/C2KLQEMQIJNKF1"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 text-xs tracking-[0.2em] uppercase font-medium text-center border transition-colors hover:border-current"
                style={{
                  borderColor: "var(--color-border)",
                  color: "var(--color-charcoal)",
                }}
              >
                Order via WhatsApp
              </a>
            </div>

            {/* Description accordion */}
            <div className="border-t" style={{ borderColor: "var(--color-border)" }}>
              <button
                onClick={() => setDescOpen(!descOpen)}
                className="w-full flex items-center justify-between py-4 text-xs tracking-[0.15em] uppercase cursor-pointer"
                style={{ color: "var(--color-charcoal)" }}
                aria-expanded={descOpen}
              >
                <span>Description</span>
                <ChevronDown
                  size={14}
                  strokeWidth={1.5}
                  className="transition-transform duration-300"
                  style={{ transform: descOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                />
              </button>
              <AnimatePresence>
                {descOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p
                      className="text-sm font-light leading-relaxed pb-5"
                      style={{ color: "var(--color-muted)" }}
                    >
                      {product.description}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="border-t" style={{ borderColor: "var(--color-border)" }}>
              <button
                onClick={() => setDetailsOpen(!detailsOpen)}
                className="w-full flex items-center justify-between py-4 text-xs tracking-[0.15em] uppercase cursor-pointer"
                style={{ color: "var(--color-charcoal)" }}
                aria-expanded={detailsOpen}
              >
                <span>Details & Care</span>
                <ChevronDown
                  size={14}
                  strokeWidth={1.5}
                  className="transition-transform duration-300"
                  style={{ transform: detailsOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                />
              </button>
              <AnimatePresence>
                {detailsOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <ul className="pb-5 space-y-2">
                      {product.details.map((d, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm font-light" style={{ color: "var(--color-muted)" }}>
                          <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: "var(--color-gold)" }} />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-24 md:mt-32">
            <h2
              className="font-display text-3xl md:text-4xl mb-10"
              style={{ color: "var(--color-charcoal)" }}
            >
              You May Also Love
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-8">
              {related.map((p) => (
                <Link key={p.id} href={`/products/${p.slug}`} className="group block">
                  <div className="relative overflow-hidden mb-3" style={{ aspectRatio: "3/4" }}>
                    <Image
                      src={p.images[0]}
                      alt={p.name}
                      fill
                      sizes="(max-width: 640px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      quality={70}
                    />
                  </div>
                  <h3 className="font-display text-lg" style={{ color: "var(--color-charcoal)" }}>{p.name}</h3>
                  <p className="text-sm font-light mt-1" style={{ color: "var(--color-muted)" }}>{formatPrice(p.price)}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
