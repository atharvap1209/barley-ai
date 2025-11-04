import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Barley - Smart Team Analysis",
  description: "Analyze project feasibility and team capacity with Barley",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
