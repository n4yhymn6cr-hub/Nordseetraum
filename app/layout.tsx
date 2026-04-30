import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "nordseetraum – Ferienunterkünfte an der Nordsee in Ostfriesland",
  description: "Finden Sie Ihre Ferienunterkunft an der Nordsee! Ferienwohnungen, Ferienhäuser, Hotels und Bauernhöfe in Ostfriesland.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
