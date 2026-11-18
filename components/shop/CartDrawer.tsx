"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/mock-data";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, total } =
    useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[80]"
            style={{ backgroundColor: "rgba(26, 21, 18, 0.45)" }}
            onClick={closeCart}
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-sm z-[90] flex flex-col shadow-2xl"
            style={{ backgroundColor: "var(--color-ivory)" }}
            role="dialog"
            aria-label="Shopping bag"
            aria-modal="true"
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-6 py-5 border-b"
              style={{ borderColor: "var(--color-border)" }}
            >
              <div className="flex items-center gap-2">
                <ShoppingBag size={18} strokeWidth={1.5} />
                <h2 className="font-display text-xl">Your Bag</h2>
                {items.length > 0 && (
                  <span
                    className="text-xs font-light"
                    style={{ color: "var(--color-muted)" }}
                  >
                    ({items.reduce((s, i) => s + i.quantity, 0)} items)
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                aria-label="Close cart"
                className="transition-opacity hover:opacity-60 cursor-pointer p-1"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-5 px-6 text-center">
                  <ShoppingBag
                    size={40}
                    strokeWidth={1}
                    style={{ color: "var(--color-border)" }}
                  />
                  <div>
                    <p
                      className="font-display text-xl mb-2"
                      style={{ color: "var(--color-charcoal)" }}
                    >
                      Your bag is empty
                    </p>
                    <p
                      className="text-sm font-light"
                      style={{ color: "var(--color-muted)" }}
                    >
                      Discover our handcrafted collections
                    </p>
                  </div>
                  <button
                    onClick={closeCart}
                    className="text-xs tracking-[0.2em] uppercase font-medium px-6 py-3 mt-2 transition-opacity hover:opacity-80"
                    style={{
                      backgroundColor: "var(--color-charcoal)",
                      color: "var(--color-ivory)",
                    }}
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <ul className="divide-y px-6" style={{ borderColor: "var(--color-border)" }}>
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={`${item.product.id}-${item.size}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="py-5 flex gap-4"
                      >
                        {/* Image */}
                        <div
                          className="relative flex-shrink-0 overflow-hidden"
                          style={{ width: 80, height: 100 }}
                        >
                          <Image
                            src={item.product.images[0]}
                            alt={item.product.name}
                            fill
                            sizes="80px"
                            className="object-cover object-center"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p
                                className="text-[9px] tracking-[0.15em] uppercase mb-1 font-light"
                                style={{ color: "var(--color-muted)" }}
                              >
                                {item.product.category}
                              </p>
                              <h3
                                className="font-display text-base leading-tight"
                                style={{ color: "var(--color-charcoal)" }}
                              >
                                {item.product.name}
                              </h3>
                              <p
                                className="text-xs mt-1 font-light"
                                style={{ color: "var(--color-muted)" }}
                              >
                                Size: {item.size}
                              </p>
                            </div>
                            <button
                              onClick={() =>
                                removeItem(item.product.id, item.size)
                              }
                              aria-label={`Remove ${item.product.name}`}
                              className="transition-opacity hover:opacity-60 p-1 flex-shrink-0"
                              style={{ color: "var(--color-muted)" }}
                            >
                              <X size={14} strokeWidth={1.5} />
                            </button>
                          </div>

                          {/* Qty + Price */}
                          <div className="flex items-center justify-between mt-3">
                            <div
                              className="flex items-center border"
                              style={{ borderColor: "var(--color-border)" }}
                            >
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.size,
                                    item.quantity - 1
                                  )
                                }
                                aria-label="Decrease quantity"
                                className="px-2.5 py-1.5 transition-colors hover:bg-black/5 cursor-pointer"
                              >
                                <Minus size={12} strokeWidth={1.5} />
                              </button>
                              <span className="px-3 py-1.5 text-sm min-w-[2rem] text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.size,
                                    item.quantity + 1
                                  )
                                }
                                aria-label="Increase quantity"
                                className="px-2.5 py-1.5 transition-colors hover:bg-black/5 cursor-pointer"
                              >
                                <Plus size={12} strokeWidth={1.5} />
                              </button>
                            </div>
                            <p
                              className="text-sm font-medium"
                              style={{ color: "var(--color-charcoal)" }}
                            >
                              {formatPrice(item.product.price * item.quantity)}
                            </p>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div
                className="border-t px-6 py-6"
                style={{ borderColor: "var(--color-border)" }}
              >
                {/* Subtotal */}
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="text-xs tracking-[0.1em] uppercase font-light"
                    style={{ color: "var(--color-muted)" }}
                  >
                    Subtotal
                  </span>
                  <span
                    className="font-display text-xl"
                    style={{ color: "var(--color-charcoal)" }}
                  >
                    {formatPrice(total)}
                  </span>
                </div>
                <p
                  className="text-xs font-light mb-5"
                  style={{ color: "var(--color-muted)" }}
                >
                  Shipping and taxes calculated at checkout.
                </p>
                <button
                  className="w-full py-4 text-xs tracking-[0.2em] uppercase font-medium transition-opacity hover:opacity-80 cursor-pointer"
                  style={{
                    backgroundColor: "var(--color-charcoal)",
                    color: "var(--color-ivory)",
                  }}
                  onClick={() => alert("Checkout coming soon. Contact us via WhatsApp to place your order.")}
                >
                  Proceed to Checkout
                </button>
                <p
                  className="text-xs text-center mt-4 font-light"
                  style={{ color: "var(--color-muted)" }}
                >
                  Or{" "}
                  <a
                    href="https://wa.me/message/C2KLQEMQIJNKF1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                    style={{ color: "var(--color-charcoal)" }}
                  >
                    order via WhatsApp
                  </a>
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
