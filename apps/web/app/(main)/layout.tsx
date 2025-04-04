import Navbar from "@/components/layout/navbar/NavBar";
import React from "react";
import Footer from "@/components/layout/Footer";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
        <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
