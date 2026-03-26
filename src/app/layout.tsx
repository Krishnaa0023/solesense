import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Solesense | Smart Insole for Diabetic Care & Athletic Performance",
  description:
    "Solesense is an intelligent insole that tracks foot pressure, thermal circulation, gait analysis, and arch detection. Prevent diabetic foot complications and optimize athletic performance.",
  keywords: [
    "smart insole",
    "diabetic foot care",
    "pressure mapping",
    "gait analysis",
    "athletic performance",
    "foot health",
    "solesense",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${dmSans.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
