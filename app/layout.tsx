import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pemerintah Kabupaten Hulu Sungai Tengah",
  description: "Portal resmi Pemerintah Kabupaten Hulu Sungai Tengah, Barabai, Kalimantan Selatan.",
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
