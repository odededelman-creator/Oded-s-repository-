import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FoodMatch — Personalized Food Recommendations",
  description:
    "Discover dishes tailored to your dietary preferences, cuisine tastes, and meal type.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
