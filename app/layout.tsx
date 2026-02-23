import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The $100 CEO — Building a Real Business with AI",
  description: "Follow Jabari as he builds a real company with $100 and an AI team. Weekly lessons in AI, business, and radical transparency.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a0a] text-white min-h-screen antialiased">{children}</body>
    </html>
  );
}
