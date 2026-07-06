// app/layout.tsx
import { Cairo } from "next/font/google";
import "./globals.css";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Starting SEO as your Home Based Business — Course Player",
  description: "Course player page",
};
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cairo",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`font-body ${cairo.variable}`}>{children}</body>
    </html>
  );
}
