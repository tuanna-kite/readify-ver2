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
      <main className="flex-1 md:max-w-3xl max-w-sm lg:max-w-5xl xl:max-w-7xl mx-auto">{children}</main>
    </>
  );
}
