import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Atul Kumar | Software Developer",
  description: "Portfolio of Atul Kumar — Software Developer, Data Science and Data Analytics enthusiast.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
