import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: "石橋 慶太 | Frontend Engineer Portfolio",
  icons: {
    icon: "/images/IMG_4476.PNG",
    apple: "/images/IMG_4476.PNG",
  },
  description:
    "フロントエンドを軸に、モバイル・クラウド・バックエンドまで対応する石橋慶太のポートフォリオサイト。",
  openGraph: {
    title: "石橋 慶太 | Frontend Engineer Portfolio",
    description:
      "フロントエンドを軸に、モバイル・クラウド・バックエンドまで対応する石橋慶太のポートフォリオサイト。",
    type: "website",
    images: [{ url: "/images/profile1.jpg" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${inter.variable} ${notoSansJp.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
