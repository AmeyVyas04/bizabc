import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "BizABC – Connecting Businesses, Creating Opportunities",
  description:
    "BizABC is India's trusted B2B marketplace connecting buyers with verified suppliers, products, and services.",
  keywords: [
    "B2B marketplace",
    "India suppliers",
    "business directory",
    "wholesale products",
    "services marketplace",
  ],
  authors: [{ name: "BizABC Team" }],
  creator: "BizABC",

  openGraph: {
    title: "BizABC – India's Fastest Growing B2B Platform",
    description:
      "Discover verified sellers, quality products, and trusted services across India.",
    url: "https://yourdomain.com",
    siteName: "BizABC",
    images: [
      {
        url: "/banner1.png",
        width: 1200,
        height: 630,
        alt: "BizABC Platform",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-br from-white via-gray-50 to-gray-100 text-gray-900`}
      >
        {children}
      </body>
    </html>
  );
}