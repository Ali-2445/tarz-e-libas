"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Search } from "lucide-react";
import { useSearch } from "@/lib/search-context";
import { products, formatPrice } from "@/lib/mock-data";

export default function SearchOverlay() {
  const { isOpen, query, setQuery, closeSearch } = useSearch();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeSearch]);

  const results =
    query.length > 1
      ? products.filter(
          (p) =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.category.toLowerCase().includes(query.toLowerCase()) ||
            p.description.toLowerCase().includes(query.toLowerCase())
        )
      : [];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[80] flex flex-col"
          style={{ backgroundColor: "rgba(249,244,239,0.98)" }}
          role="dialog"
          aria-label="Search"
          aria-modal="true"
        >
          {/* Close button */}
          <div className="flex justify-end px-6 md:px-16 pt-6">
            <button
              onClick={closeSearch}
              aria-label="Close search"
              className="transition-opacity hover:opacity-60 p-2 cursor-pointer"
            >
              <X size={22} strokeWidth={1.5} />
            </button>
          </div>

          {/* Search input */}
          <div
            className="px-6 md:px-16 py-8 md:py-12 border-b"
            style={{ borderColor: "var(--color-border)" }}
          >
            <div className="max-w-3xl mx-auto flex items-center gap-5">
              <Search
                size={24}
                strokeWidth={1}
                style={{ color: "var(--color-muted)" }}
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search collections, pieces..."
                className="flex-1 bg-transparent outline-none font-display text-3xl md:text-5xl placeholder:text-gray-300"
                style={{ color: "var(--color-charcoal)" }}
                aria-label="Search products"
              />
            </div>
          </div>

          {/* Results */}
          <div className="flex-1 overflow-y-auto px-6 md:px-16 py-10">
            <div className="max-w-3xl mx-auto">
              {query.length > 1 && results.length === 0 && (
                <div className="text-center py-16">
                  <p
                    className="font-display text-2xl mb-3"
                    style={{ color: "var(--color-charcoal)" }}
                  >
                    No results for &ldquo;{query}&rdquo;
                  </p>
                  <p
                    className="text-sm font-light"
                    style={{ color: "var(--color-muted)" }}
                  >
                    Try searching for bridal, festive, or party wear.
                  </p>
                </div>
              )}

              {results.length > 0 && (
                <>
                  <p
                    className="text-xs tracking-[0.2em] uppercase mb-6 font-light"
                    style={{ color: "var(--color-muted)" }}
                  >
                    {results.length} Result{results.length !== 1 ? "s" : ""}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {results.map((product) => (
                      <li key={product.id}>
                        <Link
                          href={`/products/${product.slug}`}
                          onClick={closeSearch}
                          className="flex gap-4 group"
                        >
                          <div
                            className="relative flex-shrink-0 overflow-hidden"
                            style={{ width: 72, height: 90 }}
                          >
                            <Image
                              src={product.images[0]}
                              alt={product.name}
                              fill
                              sizes="72px"
                              className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <div>
                            <p
                              className="text-[9px] tracking-[0.2em] uppercase mb-1"
                              style={{ color: "var(--color-muted)" }}
                            >
                              {product.category}
                            </p>
                            <h3
                              className="font-display text-lg leading-tight group-hover:opacity-70 transition-opacity"
                              style={{ color: "var(--color-charcoal)" }}
                            >
                              {product.name}
                            </h3>
                            <p
                              className="text-sm mt-1 font-light"
                              style={{ color: "var(--color-muted)" }}
                            >
                              {formatPrice(product.price)}
                            </p>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {query.length <= 1 && (
                <div>
                  <p
                    className="text-xs tracking-[0.2em] uppercase mb-6 font-light"
                    style={{ color: "var(--color-muted)" }}
                  >
                    Popular Searches
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {["Bridal", "Festive", "Party Wear", "Lehenga", "Sharara", "Anarkali"].map(
                      (term) => (
                        <button
                          key={term}
                          onClick={() => setQuery(term)}
                          className="px-4 py-2 text-sm border transition-colors hover:border-current cursor-pointer"
                          style={{
                            borderColor: "var(--color-border)",
                            color: "var(--color-charcoal)",
                          }}
                        >
                          {term}
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
