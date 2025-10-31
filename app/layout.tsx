import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "矢場味仙 TOKYO メニューガイド",
  description: "渋谷の矢場味仙であなたにぴったりのメニューを見つけよう！",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
