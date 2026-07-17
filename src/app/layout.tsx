import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Your Scents Lab | Luxury Perfume House",
  description:
    "A premium perfume e-commerce experience with 3D fragrance discovery, luxury collections, and an enterprise admin dashboard.",
  keywords: ["luxury perfume", "fragrance", "e-commerce", "Your Scents Lab"],
  openGraph: {
    title: "Your Scents Lab",
    description: "Crafted for those who leave a lasting impression.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
