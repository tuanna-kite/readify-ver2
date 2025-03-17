import React from "react";
import type { Metadata } from "next";
import "./globals.css";
import QueryProvider from "@/context/QueryBuilder";

export const metadata: Metadata = {
  title: "Readify",
  description: "Ebook for Everyone!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
