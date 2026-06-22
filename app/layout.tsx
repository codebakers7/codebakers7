import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "CodeBakers7 — Landing Pages & Ecommerce That Convert",
  description: "We build high-performance landing pages and ecommerce stores using Next.js, Tailwind, and Supabase. Fast. Beautiful. Results-driven.",
  keywords: "freelance web developer, landing page, ecommerce, Next.js, Tailwind, Supabase",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body>{children}</body>
    </html>
  );
}
