import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "RestoEats | Gourmet Food Delivered To Your Door",
  description: "Experience the finest gourmet meals delivered fast and fresh. Order your favorite dishes from RestoEats today.",
};

import { CartProvider } from "@/context/CartContext";
import CartSidebar from "@/components/features/CartSidebar";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body className="font-inter antialiased flex flex-col min-h-screen">
        <CartProvider>
          <Navbar />
          <CartSidebar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
