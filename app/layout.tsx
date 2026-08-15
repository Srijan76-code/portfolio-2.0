import type { Metadata } from "next";
import { Geist, Geist_Mono, Figtree } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScrolling from "./_components/SmoothScrolling";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const switzer = localFont({
  src: [
    {
      path: "../public/font/OTF/Switzer-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/font/OTF/Switzer-Semibold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/font/OTF/Switzer-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-switzer",
});

export const metadata: Metadata = {
  title: "Srijan Patel",
  description: "Software Engineer Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${switzer.variable} ${figtree.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScrolling>{children}</SmoothScrolling>
      </body>
    </html>
  );
}
