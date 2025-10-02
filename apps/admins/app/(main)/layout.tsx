import Navbar from "@/components/layout/navbar/NavBar";
import React from "react";
import Footer from "@/components/layout/Footer";
import ReadifySidebar from "@/components/layout/sidebar/SideBar";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <ReadifySidebar />

      {/* Vùng nội dung có padding-left bằng width sidebar */}
      <div className="flex flex-col min-h-screen pl-[280px]">
        <Navbar />
        <main className="flex-1 overflow-y-auto mt-20 p-10 bg-[#F5F5F5]">
          {children}
        </main>
      </div>
    </>
  );
}
