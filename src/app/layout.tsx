import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Reels — turn your photos into a video",
  description:
    "Pick a template, drop in your photos and watch your video play instantly. Download it in HD for Instagram Reels, YouTube Shorts and TikTok.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`}>
      {/* suppressHydrationWarning: browser extensions (e.g. Testim) add attributes to <body> before React loads */}
      <body className="flex min-h-full flex-col overflow-x-hidden" suppressHydrationWarning>
        {children}
        {/* light-only design (AGENTS.md / prompt decision 11) */}
        <Toaster position="top-center" theme="light" />
      </body>
    </html>
  );
}
