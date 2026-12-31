import type { Metadata } from "next";
import { connection } from "next/server";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Twelve Stops",
  description: "A walk through the twelve things I started in 2026.",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default async function RootLayout({ children }: RootLayoutProps) {
  await connection();

  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
