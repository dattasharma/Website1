import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LeBron James | King James - The Greatest of All Time",
  description: "A tribute to LeBron James - 4x NBA Champion, 4x MVP, All-Time Leading Scorer. The King's legacy in basketball.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
