import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Himalayan Essence | Contemporary Indian & Himalayan Cuisine | Galway",
    template: "%s | Himalayan Essence",
  },
  description:
    "Experience the finest authentic Indian and Himalayan cuisine in the heart of Galway, Ireland. Fresh ingredients, traditional recipes, and warm hospitality. Order online or book a table.",
  keywords: [
    "Indian restaurant Galway",
    "Himalayan food Galway",
    "Nepalese restaurant Ireland",
    "best Indian food Galway",
    "Himalayan Essence",
    "order Indian food online Galway",
  ],
  openGraph: {
    title: "Himalayan Essence | Contemporary Indian & Himalayan Cuisine",
    description:
      "Experience the finest authentic Indian and Himalayan cuisine in the heart of Galway.",
    type: "website",
    locale: "en_IE",
    siteName: "Himalayan Essence",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
