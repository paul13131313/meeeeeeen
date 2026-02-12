import type { Metadata, Viewport } from "next";
import { Noto_Serif_JP } from "next/font/google";
import "./globals.css";

const notoSerifJP = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-noto-serif-jp",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://meeeeeeen.vercel.app"),
  title: "meeeeeeen - 世界の麺が止まらない",
  description:
    "ラーメン、パスタ、フォー、うどん…世界中の麺動画が無限に流れ続ける",
  openGraph: {
    title: "meeeeeeen - 世界の麺が止まらない",
    description:
      "ラーメン、パスタ、フォー、うどん…世界中の麺動画が無限に流れ続ける",
    type: "website",
    siteName: "meeeeeeen",
  },
  twitter: {
    card: "summary_large_image",
    title: "meeeeeeen - 世界の麺が止まらない",
    description:
      "ラーメン、パスタ、フォー、うどん…世界中の麺動画が無限に流れ続ける",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#1a0a0a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={notoSerifJP.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
