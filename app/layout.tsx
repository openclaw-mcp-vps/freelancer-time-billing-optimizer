import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RateOptimizer – Maximize Your Freelance Earnings",
  description: "Track time, analyze project profitability, and get AI-powered hourly rate recommendations tailored to your skills and market."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="60092351-d1ce-4664-9cae-27ceb5a7cc00"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
