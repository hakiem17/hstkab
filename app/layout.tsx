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
    <html lang="id" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('hst-theme');if(s==='dark'||(!s&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
