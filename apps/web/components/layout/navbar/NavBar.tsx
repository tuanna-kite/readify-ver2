"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Routes } from "@/lib/routes/routes";
import SignInPopup from "@/components/layout/navbar/SignInPopup";
import SignUpPopup from "@/components/layout/navbar/SignUpPopup";
import SearchPopup from "@/components/layout/navbar/SearchPopup";
import NavLink from "@/components/layout/navbar/NavLink";
import { useAuthStore } from "@/store/useAuthStore";
import { useAuthContext } from "@/context/AuthProvider";
import { Button } from "@/components/ui/button";
import Image from 'next/image';

const NavbarRoutes: { name: string; path: string }[] = [
  { name: "Sách điện tử", path: Routes.product },
  { name: "Flash Sale", path: Routes.flashSale },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { user, isAuthenticated, signOut } = useAuthContext();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out ${
        scrolled ? "bg-white/85 backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <div className="w-full py-2">
        <div className="flex justify-between items-center mx-auto max-w-7xl">
          {/* Nav Routes */}
          <div className="flex items-center space-x-8">
            <Image src="/images/logo.png" alt="Logo" width={182} height={48} />

            {NavbarRoutes.map(({ name, path }) => (
              <NavLink key={path} href={path}>
                {name}
              </NavLink>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex space-x-6 items-center">
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <p>{user.email}</p>
                <Button onClick={signOut}>Logout</Button>
              </div>
            ) : (
              <>
                <SearchPopup />
                <SignUpPopup />
                <SignInPopup asChild/>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

export default Navbar;
