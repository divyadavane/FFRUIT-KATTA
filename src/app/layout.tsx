import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});

export const metadata: Metadata = {
  title: "Fruit Katta | Premium Wellness Café in Dahanu",
  description: "By Corporate Majdoor. Dahanu's first healthy-drinks corner. Smoothies, fruit bowls, juices with no added sugar. Gym & diet friendly.",
  keywords: ["Fruit Katta", "Dahanu", "Smoothies", "Healthy Drinks", "Fruit Bowls", "No Added Sugar", "Corporate Majdoor"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${sora.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
