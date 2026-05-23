import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SignalPitch",
  description: "Permissioned professional outreach for serious pitches.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
