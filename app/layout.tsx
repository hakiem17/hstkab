import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Layanan Digital — Konsep No. 1",
  description: "Contoh website layanan publik, Konsep No. 1 Layar Penuh.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
