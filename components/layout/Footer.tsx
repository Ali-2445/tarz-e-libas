"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer
      className="mt-32 border-t"
      style={{
        borderColor: "var(--color-border)",
        backgroundColor: "var(--color-charcoal)",
        color: "var(--color-ivory)",
      }}
    >
      {/* Newsletter */}
      <div
        className="border-b px-6 md:px-16 py-16"
        style={{ borderColor: "rgba(224,213,201,0.15)" }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase mb-3" style={{ color: "var(--color-gold)" }}>
              Join the Circle
            </p>
            <h3 className="font-display text-3xl md:text-4xl" style={{ color: "var(--color-ivory)" }}>
              Be First to Know
            </h3>
            <p className="text-sm mt-2 font-light" style={{ color: "rgba(249,244,239,0.6)" }}>
              New collections, bespoke orders, and exclusive previews.
            </p>
          </div>
          <form
            className="flex gap-0 w-full md:w-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 md:w-72 px-5 py-3.5 text-sm font-light outline-none"
              style={{
                backgroundColor: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(224,213,201,0.2)",
                borderRight: "none",
                color: "var(--color-ivory)",
              }}
              aria-label="Email address for newsletter"
            />
            <button
              type="submit"
              className="px-6 py-3.5 text-xs tracking-[0.15em] uppercase font-medium transition-opacity hover:opacity-80 cursor-pointer"
              style={{
                backgroundColor: "var(--color-gold)",
                color: "white",
                border: "1px solid var(--color-gold)",
              }}
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <h2 className="font-display text-2xl mb-4" style={{ color: "var(--color-ivory)" }}>
              TARZ E LIBAS
            </h2>
            <p className="text-sm font-light leading-relaxed" style={{ color: "rgba(249,244,239,0.55)" }}>
              Handcrafted bridal and occasion wear from Islamabad, Pakistan. Every piece tells a story of artistry and celebration.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://www.instagram.com/tarz_e_libas/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on Instagram"
                className="transition-opacity hover:opacity-70"
                style={{ color: "rgba(249,244,239,0.6)" }}
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href="https://wa.me/message/C2KLQEMQIJNKF1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact on WhatsApp"
                className="transition-opacity hover:opacity-70"
                style={{ color: "rgba(249,244,239,0.6)" }}
              >
                <MessageCircle size={18} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Collections */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase mb-6" style={{ color: "var(--color-gold)" }}>
              Collections
            </h4>
            <ul className="space-y-3">
              {["Bridal", "Festive", "Party Wear", "Occasion Wear"].map((c) => (
                <li key={c}>
                  <Link
                    href={`/collections/${c.toLowerCase().replace(" ", "-")}`}
                    className="text-sm font-light transition-colors hover:text-white"
                    style={{ color: "rgba(249,244,239,0.55)" }}
                  >
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase mb-6" style={{ color: "var(--color-gold)" }}>
              Information
            </h4>
            <ul className="space-y-3">
              {[
                "Our Story",
                "Size Guide",
                "Care Instructions",
                "Custom Orders",
                "Shipping & Returns",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-sm font-light transition-colors hover:text-white"
                    style={{ color: "rgba(249,244,239,0.55)" }}
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase mb-6" style={{ color: "var(--color-gold)" }}>
              Contact
            </h4>
            <div className="space-y-3 text-sm font-light" style={{ color: "rgba(249,244,239,0.55)" }}>
              <p>Islamabad, Pakistan</p>
              <p>Launching UAE soon</p>
              <a
                href="https://wa.me/message/C2KLQEMQIJNKF1"
                className="block hover:text-white transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                Order via WhatsApp
              </a>
              <a
                href="https://www.instagram.com/tarz_e_libas/"
                className="block hover:text-white transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                @tarz_e_libas
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t px-6 md:px-16 py-6"
        style={{ borderColor: "rgba(224,213,201,0.1)" }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs" style={{ color: "rgba(249,244,239,0.3)" }}>
            © 2024 Tarz e Libas. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: "rgba(249,244,239,0.3)" }}>
            Bridal · Party · Occasion Wear
          </p>
        </div>
      </div>
    </footer>
  );
}
