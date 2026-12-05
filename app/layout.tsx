import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Udaan — Your exam, your pace",
  description: "A focused study companion for CBSE, JEE and NEET preparation.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
