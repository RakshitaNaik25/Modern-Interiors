import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Modern Interiors | Hubballi Premium Home Solutions",
  description: "Transform your space with modern elegance. Premium Modular Kitchens, Designer Wallpapers, and Zebra Blinds at direct wholesale prices in Hubballi, Karnataka.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
