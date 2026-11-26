import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/shared/Footer";
import GsapProvider from "@/components/shared/GsapProvider";
import Navbar from "@/components/shared/Navbar";
import SmoothScrollProvider from "@/components/shared/SmoothScrollProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NextFlow — Modern SaaS Platform",
  description:
    "Streamline your workflow, collaborate seamlessly, and scale your SaaS product faster with NextFlow.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <SmoothScrollProvider>
          <GsapProvider>
            <Navbar />
            <div aria-hidden="true" className="h-[5.75rem] shrink-0" />
            {children}
            <Footer />
          </GsapProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
