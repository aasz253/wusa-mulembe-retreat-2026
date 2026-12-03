import type { Metadata, Viewport } from "next";
import { Inter, Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "WUSA Mulembe Retreat 2026 | Western Kenya University Students Association",
  description:
    "Join the Western Kenya University Students Association for the WUSA Mulembe Retreat on 5 December 2026 at The Farm Hotel. Celebrating unity, leadership and empowerment across five counties.",
  keywords: [
    "WUSA",
    "Mulembe Retreat",
    "Western Kenya University Students Association",
    "Kakamega",
    "Bungoma",
    "Vihiga",
    "Busia",
    "Trans Nzoia",
    "The Farm Hotel",
    "student event Kenya",
  ],
  authors: [{ name: "Western Kenya University Students Association" }],
  openGraph: {
    title: "WUSA Mulembe Retreat 2026",
    description:
      "Unity • Leadership • Empowerment. Join university students from five Western Kenya counties on 5 December 2026 at The Farm Hotel.",
    type: "website",
    locale: "en_KE",
    siteName: "WUSA Mulembe Retreat 2026",
    images: [
      {
        url: "/images/wusa-student-unity.webp",
        width: 1600,
        height: 1067,
        alt: "University students gathered together outdoors for the WUSA Mulembe Retreat 2026.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WUSA Mulembe Retreat 2026",
    description: "Unity • Leadership • Empowerment — 5 December 2026, The Farm Hotel.",
    images: ["/images/wusa-student-unity.webp"],
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#064E32",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-KE" className={`${inter.variable} ${montserrat.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
