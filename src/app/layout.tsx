import type { Metadata } from "next";
import Navbar from "@/components/store/Navbar";
import Footer from "@/components/store/Footer";
import CartSync from "@/components/store/CartSync";
import "./globals.css";

export const metadata: Metadata = {
  title: "NexCart — Smart Shopping",
  description: "A full-stack Next.js e-commerce store",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        <CartSync />
        <main className="min-h-[70vh]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
