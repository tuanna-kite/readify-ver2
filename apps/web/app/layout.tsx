import React from "react";
import type { Metadata } from "next";
import "./globals.css";
import QueryProvider from "@/context/QueryBuilder";
import { AuthProvider } from '@/context/AuthProvider';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: "Readify",
  description: "Ebook for Everyone!",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <QueryProvider>
          <AuthProvider>
            {children}
            <Toaster position="top-center" toastOptions={{duration: 5000, removeDelay: 1000}} />
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
