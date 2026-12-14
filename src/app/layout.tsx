import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Fadhil Ahmad Izzati — Data, AI & Product Engineering Portfolio",
  description:
    "Computer Engineering graduate from Telkom University (2026, GPA 3.63/4.00) bridging Data Engineering, Applied AI, UI/UX Design, and Frontend Development.",
  openGraph: {
    title: "Fadhil Ahmad Izzati — Portfolio",
    description:
      "Data Engineering, Applied AI, UI/UX Design, and Frontend Development case studies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen bg-[#dcdce0] text-zinc-900">
        <ScrollProgress />
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
