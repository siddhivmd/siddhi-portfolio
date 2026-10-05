import type { Metadata } from "next";
import { Sora, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-sora" });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-manrope" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Siddhi Deshpande | AI Engineer & Web Builder",
  description:
    "ML/AI engineer building NLP systems, AI chatbots, automation workflows and modern websites for businesses and creators.",
  openGraph: {
    title: "Siddhi Deshpande | AI Engineer & Web Builder",
    description: "AI chatbots, automations, NLP systems and websites that work for you.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${manrope.variable} ${mono.variable}`}>
      <body className="font-body leading-relaxed overflow-x-hidden">{children}</body>
    </html>
  );
}
