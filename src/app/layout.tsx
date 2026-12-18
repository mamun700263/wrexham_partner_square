import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Partner Compliance | Northbridge University",
  description:
    "Partner Website Compliance & Monitoring Tool for the Northbridge University Partnerships team.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-surface font-body text-on-surface antialiased">{children}</body>
    </html>
  );
}
