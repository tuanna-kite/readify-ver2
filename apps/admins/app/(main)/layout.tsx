"use client";

import React from "react";
import { useAuthContext } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Navbar from "@/components/layout/navbar/NavBar";
import Footer from "@/components/layout/Footer";
import ReadifySidebar from "@/components/layout/sidebar/SideBar";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isAuthenticated, isLoading } = useAuthContext();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/auth/login");
    }
  }, [isAuthenticated, isLoading, router]);

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-600">Đang kiểm tra xác thực...</p>
        </div>
      </div>
    );
  }

  // Don't render protected content if not authenticated
  if (!isAuthenticated) {
    return null;
  }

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