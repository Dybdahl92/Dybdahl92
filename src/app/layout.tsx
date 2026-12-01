import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sportsklubber i Danmark",
  description:
    "Find lokale sportsklubber og foreninger nær dig. Søg på sportsgren og se afstand på kort og liste.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="da">
      <body>{children}</body>
    </html>
  );
}
