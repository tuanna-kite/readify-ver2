"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import React from "react";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  exact?: boolean; // Optional: exact match required
}

export default function NavLink({
  href,
  children,
  exact = false,
}: NavLinkProps) {
  const pathname = usePathname();
  const isActive = exact ? pathname === href : pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={`px-4 py-2 transition-colors duration-300 ${
        isActive
          ? "text-text-secondary font-semibold"
          : "hover:text-text-secondary"
      }`}
    >
      {children}
    </Link>
  );
}
