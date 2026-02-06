import React from "react"
import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";

import "./globals.css";

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const _playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Cabinet de la Paix | Dentiste Bruxelles",
  description:
    "Cabinet dentaire moderne au coeur de Bruxelles. Dr. Malek Rekik vous accueille dans un environnement de pointe pour tous vos soins dentaires. 13 Place De La Paix, 1140 Evere.",
  keywords:
    "dentiste, bruxelles, cabinet dentaire, soins dentaires, Dr Malek Rekik, Evere, implants, orthodontie",
};

export const viewport: Viewport = {
  themeColor: "#2B4570",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
