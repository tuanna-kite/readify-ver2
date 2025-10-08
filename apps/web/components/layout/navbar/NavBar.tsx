"use client";

import React, { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Routes } from "@/lib/routes/routes";
import SignInPopup from "@/components/layout/navbar/SignInPopup";
import SignUpPopup from "@/components/layout/navbar/SignUpPopup";
import SearchPopup from "@/components/layout/navbar/SearchPopup";
import { useAuthContext } from "@/context/AuthProvider";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Heart, SearchNormal } from "iconsax-react";
import { usePathname, useRouter } from "next/navigation";

import { isLaptop } from "@/ultils";
import { useCategory } from "@/hooks/useCategory";
import FlashSaleHeader from "@/components/layout/navbar/FlashSaleHeader";
import ListCategory from "@/components/layout/navbar/ListCategory";
import { Logo } from "@/components/layout/navbar/Logo";

function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [isHome, setIsHome] = useState(pathname === Routes.home);
  const [scrolled, setScrolled] = useState(false);
  const transparentMode = isHome && !scrolled;

  const { isAuthenticated } = useAuthContext();
  const isFlashSale = false;
  const [openSearch, setOpenSearch] = useState(false);

  useEffect(() => {
    setIsHome(pathname === Routes.home);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        setOpenSearch((prevState) => !prevState);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const { data: categoriesData = [] } = useCategory().getCategories();

  const navigateToProfile = () => {
    router.push(Routes.profile);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    if (isHome) {
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, [pathname, isHome]);

  const renderHeightHeader = useCallback(() => {
    if (isLaptop()) {
      return 64;
    }
    return 80;
  }, []);

  const iconColor = !transparentMode ? "#000" : "rgba(255,255,255,0.5)";
  return (
    <div>
      {isFlashSale && (
        <FlashSaleHeader
          onClose={() => {}}
          navigateToFlashSale={() => router.push(Routes.flashSale)}
        />
      )}
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{
          y: scrolled || !isFlashSale ? 0 : renderHeightHeader(),
          opacity: 1,
        }}
        transition={{ duration: 0.2 }}
        className={`fixed left-0 w-full z-50 transition-all duration-100 ease-in-out ${
          transparentMode
            ? "bg-transparent top-8"
            : "bg-white/90 backdrop-blur-sm top-0"
        }`}
      >
        <div className="w-full py-2">
          <div className="flex justify-between items-center mx-auto md:max-w-3xl max-w-sm lg:max-w-5xl xl:max-w-7xl">
            {/* Nav Routes */}
            <div className="flex items-center space-x-8">
              <Logo transparentMode={transparentMode} />
              <ListCategory
                transparentMode={isHome && !scrolled}
                data={categoriesData}
              />
            </div>

            {/* Buttons */}
            <div className="flex space-x-6 items-center">
              {isAuthenticated ? (
                <div className="flex items-center space-x-4">
                  <div
                    onClick={() => setOpenSearch(true)}
                    className="cursor-pointer hidden lg:flex  bg-zinc-600/4 items-center h-11 px-2 rounded-md space-x-2.5"
                    style={{
                      borderRadius: "var(--radius-xl---075rem, 12px)",
                      background:
                        scrolled || !isHome
                          ? "var(--all-zinc-tranparent-4, rgba(82, 82, 92, 0.04))"
                          : "var(--all-alpha-white---10, rgba(255, 255, 255, 0.10))",
                    }}
                  >
                    <div>
                      <SearchNormal size={16} color={iconColor} />
                    </div>
                    <span className="p-1 bg-white text-sm rounded shadow">
                      ⌘K
                    </span>
                  </div>
                  <Button size="lg" type="button" variant="link">
                    <Heart size="24" color={iconColor} />
                  </Button>

                  <Image
                    onClick={navigateToProfile}
                    src={"/images/avatar-author.png"}
                    alt="Avatar"
                    width={40}
                    height={40}
                    className="cursor-pointer rounded-full h-[40px] w-[40px]"
                  />
                </div>
              ) : (
                <>
                  <div
                    onClick={() => setOpenSearch(true)}
                    className="cursor-pointer hidden lg:flex  bg-zinc-600/4 items-center h-11 px-2 rounded-md space-x-2.5"
                    style={{
                      borderRadius: "var(--radius-xl---075rem, 12px)",
                      background:
                        !transparentMode
                          ? "var(--all-zinc-tranparent-4, rgba(82, 82, 92, 0.04))"
                          : "var(--all-alpha-white---10, rgba(255, 255, 255, 0.10))",
                    }}
                  >
                    <div>
                      <SearchNormal size={16} color={iconColor} />
                    </div>
                    <span className="p-1 bg-white text-sm rounded shadow">
                      ⌘K
                    </span>
                  </div>
                  <SignUpPopup scrolled={!transparentMode} />
                  <SignInPopup asChild scrolled={!transparentMode} />
                </>
              )}
            </div>
          </div>
        </div>
        <SearchPopup open={openSearch} setOpen={setOpenSearch} />
      </motion.nav>
    </div>
  );
}

export default Navbar;
