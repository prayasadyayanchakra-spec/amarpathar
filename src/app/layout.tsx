import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: {
    default: "Amar Pathar — Fresh from our roots",
    template: "%s | Amar Pathar",
  },
  description:
    "Discover authentic Indian products from the farmers, family kitchens and regional makers who bring them to life. Fresh from our roots to your home.",
  applicationName: "Amar Pathar",
  openGraph: {
    title: "Amar Pathar — Fresh from our roots",
    description:
      "A marketplace for authentic Indian products, thoughtfully brought to your doorstep.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
