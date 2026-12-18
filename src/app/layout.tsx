import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wrexham Partner Square | Wrexham University",
  description:
    "Partner Website Compliance & Monitoring Tool for the Wrexham University Partnerships team.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-surface font-body text-on-surface antialiased">{children}</body>
    </html>
  );
}
