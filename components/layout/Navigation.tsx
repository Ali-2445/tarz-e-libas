"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Search, X, Menu } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useSearch } from "@/lib/search-context";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: "Collections", href: "/collections/bridal" },
  { label: "Bridal", href: "/collections/bridal" },
  { label: "Festive", href: "/collections/festive" },
  { label: "Party Wear", href: "/collections/party-wear" },
];

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";
  // On non-home pages start opaque immediately so nav text is visible
  const [scrolled, setScrolled] = useState(!isHome);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openCart, itemCount } = useCart();
  const { openSearch } = useSearch();

  useEffect(() => {
    // Re-evaluate on route changes
    setScrolled(!isHome || window.scrollY > 60);
    const onScroll = () => setScrolled(!isHome || window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { yPercent: -100, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1, ease: "power3.out", delay: isHome ? 2.2 : 0.1 }
      );
    });
    return () => ctx.revert();
  }, [isHome]);

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          backgroundColor: scrolled
            ? "rgba(249, 244, 239, 0.95)"
            : "transparent",
          borderBottom: scrolled
            ? "1px solid var(--color-border)"
            : "1px solid transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-16 md:h-20">
          {/* Desktop left links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.slice(0, 2).map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="gold-underline text-xs tracking-[0.15em] uppercase font-light transition-colors duration-300"
                style={{
                  color: scrolled
                    ? "var(--color-charcoal)"
                    : "rgba(249,244,239,0.85)",
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Logo (centered) */}
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 font-display text-xl md:text-2xl tracking-[0.1em] transition-colors duration-300"
            style={{
              color: scrolled ? "var(--color-charcoal)" : "var(--color-ivory)",
            }}
          >
            TARZ E LIBAS
          </Link>

          {/* Mobile logo */}
          <Link
            href="/"
            className="md:hidden font-display text-lg tracking-[0.08em] transition-colors duration-300"
            style={{
              color: scrolled ? "var(--color-charcoal)" : "var(--color-ivory)",
            }}
          >
            TL
          </Link>

          {/* Desktop right links + actions */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.slice(2).map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="gold-underline text-xs tracking-[0.15em] uppercase font-light transition-colors duration-300"
                style={{
                  color: scrolled
                    ? "var(--color-charcoal)"
                    : "rgba(249,244,239,0.85)",
                }}
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={openSearch}
              aria-label="Open search"
              className="transition-opacity hover:opacity-70 cursor-pointer"
              style={{
                color: scrolled ? "var(--color-charcoal)" : "var(--color-ivory)",
              }}
            >
              <Search size={18} strokeWidth={1.5} />
            </button>
            <button
              onClick={openCart}
              aria-label={`Open cart, ${itemCount} items`}
              className="relative transition-opacity hover:opacity-70 cursor-pointer"
              style={{
                color: scrolled ? "var(--color-charcoal)" : "var(--color-ivory)",
              }}
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              {itemCount > 0 && (
                <span
                  className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full text-white text-[9px] flex items-center justify-center font-medium"
                  style={{ backgroundColor: "var(--color-gold)" }}
                >
                  {itemCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile actions */}
          <div className="flex md:hidden items-center gap-4">
            <button
              onClick={openSearch}
              aria-label="Search"
              style={{
                color: scrolled ? "var(--color-charcoal)" : "var(--color-ivory)",
              }}
            >
              <Search size={18} strokeWidth={1.5} />
            </button>
            <button
              onClick={openCart}
              aria-label="Cart"
              className="relative"
              style={{
                color: scrolled ? "var(--color-charcoal)" : "var(--color-ivory)",
              }}
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              {itemCount > 0 && (
                <span
                  className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full text-white text-[9px] flex items-center justify-center"
                  style={{ backgroundColor: "var(--color-gold)" }}
                >
                  {itemCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              style={{
                color: scrolled ? "var(--color-charcoal)" : "var(--color-ivory)",
              }}
            >
              <Menu size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[60]"
              style={{ backgroundColor: "rgba(26, 21, 18, 0.5)" }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 right-0 bottom-0 w-80 z-[70] flex flex-col"
              style={{ backgroundColor: "var(--color-ivory)" }}
            >
              <div className="flex items-center justify-between p-6 border-b" style={{ borderColor: "var(--color-border)" }}>
                <span className="font-display text-lg tracking-[0.1em]">Menu</span>
                <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
                  <X size={20} strokeWidth={1.5} />
                </button>
              </div>
              <nav className="flex-1 flex flex-col p-8 gap-6">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 + 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="font-display text-2xl"
                      style={{ color: "var(--color-charcoal)" }}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="p-8 border-t" style={{ borderColor: "var(--color-border)" }}>
                <p className="text-xs tracking-[0.1em] uppercase" style={{ color: "var(--color-muted)" }}>
                  Islamabad, Pakistan
                </p>
                <p className="text-xs mt-1" style={{ color: "var(--color-muted)" }}>
                  DM to order on WhatsApp
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
