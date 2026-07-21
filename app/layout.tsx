import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Hedon — Belanja Jadi Kesenangan",
  description:
    "Hedon adalah tempat belanja online yang bikin nyaman: temukan produk favoritmu dan ngobrol langsung dengan penjual.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body className="font-body min-h-screen">{children}</body>
    </html>
  );
}
