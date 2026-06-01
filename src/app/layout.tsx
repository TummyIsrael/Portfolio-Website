// app/layout.tsx - Enhanced Version
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Background } from "@/components/Background";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgress } from "@/components/ScrollProgress";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Israel Tumininu | Full Stack Engineer & Designer",
  description: "Full Stack Engineer specializing in high-performance web applications, scalable architecture, and exceptional user experiences. Expert in React, Next.js, TypeScript, and modern web technologies.",
  keywords: ["Full Stack Developer", "Software Engineer", "Web Developer", "React", "Next.js", "TypeScript"],
  authors: [{ name: "Israel Tumininu" }],
  openGraph: {
    title: "Israel Tumininu | Full Stack Engineer",
    description: "Crafting scalable web experiences with precision and purpose.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased selection:bg-emerald-500 selection:text-black max-md:cursor-auto md:cursor-none`}
      >
        {/* Global Background */}
        <Background />

        {/* Custom Cursor (Desktop only) */}
        <CustomCursor />

        {/* Scroll Progress Indicator */}
        <ScrollProgress />

        {/* Main Content */}
        <div className="relative z-10 flex flex-col min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
