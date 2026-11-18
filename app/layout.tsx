import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import { SearchProvider } from "@/lib/search-context";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/shop/CartDrawer";
import SearchOverlay from "@/components/shop/SearchOverlay";
import LenisProvider from "@/components/providers/LenisProvider";
import CustomCursor from "@/components/ui/CustomCursor";

export const metadata: Metadata = {
  title: "Tarz-e-Libas — Bridal, Party & Occasion Wear",
  description:
    "Premium handcrafted bridal and occasion wear from Islamabad, Pakistan. Exquisite embroidery, luxury silks, and bespoke designs for every celebration.",
  keywords: "Pakistani fashion, bridal wear, lehenga, party wear, Islamabad, occasion wear",
  openGraph: {
    title: "Tarz-e-Libas",
    description: "Dressed to Celebrate",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600&family=Montserrat:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CustomCursor />
        <CartProvider>
          <SearchProvider>
            <LenisProvider>
              <Navigation />
              <main>{children}</main>
              <Footer />
              <CartDrawer />
              <SearchOverlay />
            </LenisProvider>
          </SearchProvider>
        </CartProvider>
      </body>
    </html>
  );
}
