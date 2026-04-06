import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CiviTrust+ Sentinel-AI War Room",
  description: "High-fidelity cybersecurity incident response dashboard"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
