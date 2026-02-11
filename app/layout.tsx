import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { GrainientBackground } from "@/components/GrainientBackground";
import "./globals.css";

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "brandmint — Brand Identity Orchestration System",
  description:
    "44 specialized skills, 9 categories, 6 execution waves. Mint production-ready visual brand assets from a single YAML config. ~$2-3 per brand run.",
  openGraph: {
    title: "brandmint — Brand Identity Orchestration System",
    description:
      "44 skills. 9 categories. 6 waves. 19+ assets. ~$2-3 per brand run.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jetbrains.variable}>
      <body className="font-display antialiased">
        <GrainientBackground />
        <div className="scanlines" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
