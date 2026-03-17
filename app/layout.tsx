import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Perfect Dink — Đức Anh & Minh Châu | 20.06.2026",
  description: "Thiệp cưới online của Đức Anh & Minh Châu. Cùng chúng tôi chứng kiến 'cú dink' hoàn hảo nhất cuộc đời — ngày 20 tháng 6 năm 2026.",
  keywords: ["thiệp cưới", "wedding invitation", "pickleball", "đám cưới"],
  authors: [{ name: "l'amour", url: "https://www.lamour.com.vn" }],
  openGraph: {
    title: "The Perfect Dink — Đức Anh × Minh Châu",
    description: "Thiệp cưới online phong cách Pickleball — 20.06.2026",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
