import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Football Chaos Oracle",
  description:
    "An unofficial, browser-only football prediction toy for maximum group-chat drama.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
