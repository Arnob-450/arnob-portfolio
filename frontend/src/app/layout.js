import { Bricolage_Grotesque, Manrope, JetBrains_Mono } from "next/font/google";
import NetworkBackground from "@/components/effects/NetworkBackground";
import CommandPalette from "@/components/effects/CommandPalette";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0A0F1F",
};

export const metadata = {
  title: "Tawhid Khan Arnob | Aspiring Full Stack Web Developer",
  description:
    "Personal portfolio of Tawhid Khan Arnob — Aspiring Full Stack Web Developer studying Software Engineering at Daffodil International University.",
  keywords: [
    "Tawhid Khan Arnob",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Portfolio",
    "Bangladesh",
  ],
  authors: [{ name: "Tawhid Khan Arnob" }],
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${manrope.variable} ${jetbrains.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-ink text-[#E8ECF7] overflow-x-hidden relative">
        {/* Interactive request-network background (fixed, behind everything) */}
        <div className="ink-vignette" aria-hidden="true" />
        <NetworkBackground />

        <div className="relative z-10 flex flex-col min-h-screen">{children}</div>

        {/* Ctrl/⌘ + K command palette */}
        <CommandPalette />
      </body>
    </html>
  );
}
