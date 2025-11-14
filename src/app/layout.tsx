import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "셀룰스킨 - CELLULSKIN",
  description: "온오프라인 창업의 새로운 패러다임",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

