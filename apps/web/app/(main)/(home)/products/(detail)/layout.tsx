import Navbar from "@/components/layout/navbar/NavBar";
import React from "react";
import Footer from "@/components/layout/Footer";

export default function DetailLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <main className="flex-1 max-w-7xl mx-auto">{children}</main>
    </>
  );
}
