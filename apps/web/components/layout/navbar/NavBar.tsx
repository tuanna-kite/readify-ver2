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
import {
  ArrowDown2,
  BagHappy,
  CloseCircle,
  Heart,
  Notification, SearchNormal,
} from 'iconsax-react';
import { usePathname, useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown";
import { DropdownMenuItem } from "@/components/ui/menu";
import { isLaptop } from "@/ultils";
import { useCategory } from "@/hooks/useCategory";
import { NotificationBadge } from "@/components/ui/notification-badge";
import { useCartStore } from "@/store/useCartStore";
import { useCart } from "@/hooks/useCart";

function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const { user, isAuthenticated, signOut } = useAuthContext();
  const { count: countCart, setListCart } = useCartStore();
  const [timeLeft, setTimeLeft] = useState(3300);
  const [isFlashSale, setIsFlashSale] = useState(pathname === Routes.home);
  const [openSearch, setOpenSearch] = useState(false);

  const { data: cartData, refetch } = useCart().getCart({
    enabled: isAuthenticated,
  });

  useEffect(() => {
    // Hàm xử lý bắt phím
    const handleKeyDown = (event: any) => {
      // Kiểm tra xem phím được bấm có phải là Command + K không
      // metaKey đại diện cho phím Command trên MacBook
      if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
        // Ngăn chặn hành vi mặc định của trình duyệt
        event.preventDefault();

        // Mở hoặc đóng command palette
        setOpenSearch(prevState => !prevState);
      }
    };

    // Thêm event listener khi component được mount
    document.addEventListener('keydown', handleKeyDown);

    // Cleanup event listener khi component bị unmount
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      refetch().then((res) => {
        if (res.data) {
          setListCart(res.data);
        }
      });
    }
  }, [isAuthenticated]);

  const { data: categoriesData, isLoading } = useCategory().getCategories();

  const categoriesList = categoriesData || [];

  useEffect(() => {
    setIsFlashSale(pathname === Routes.home);
  }, [pathname]);

  useEffect(() => {
    if (timeLeft <= 0) {
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // 🔹 Lấy số giờ, phút, giây từ timeLeft
  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const navigateToFlashSale = () => {
    router.push(Routes.flashSale);
  };

  const navigateToCheckout = () => {
    router.push(Routes.checkout);
  };

  const navigateToProfile = () => {
    router.push(Routes.profile);
  }

  const handleNavigateToHome = () => {
    router.push(Routes.home);
  };

  const handleNavigateToProduct = (slug: string) => {
    router.push(Routes.listByCategory(slug));
  };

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

  const renderHeightHeader = useCallback(() => {
    if (isLaptop()) {
      return 64;
    }
    return 80;
  }, []);

  return (
    <div className="">
      {isFlashSale && (
        <motion.div className="bg-zinc-950 relative">
          <div
            onClick={() => setIsFlashSale(false)}
            className="cursor-pointer p-2 absolute right-2 lg:top-[50%] lg:translate-y-[-50%] top-2"
          >
            <CloseCircle size="20" color="#FFFFFF" />
          </div>
          <div className="md:max-w-3xl max-w-sm lg:max-w-5xl xl:max-w-7xl mx-auto items-start lg:flex-row flex-col flex lg:items-center justify-between px-6 py-4.5">
            <div
              onClick={navigateToFlashSale}
              className="cursor-pointer flex-col lg:flex-row flex gap-1"
            >
              <svg
                className="hidden lg:block"
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M20.895 12.5067H17.29V4.10667C17.29 2.14667 16.2283 1.75 14.9333 3.22L14 4.28167L6.10166 13.265C5.01666 14.49 5.47166 15.4933 7.105 15.4933H10.71V23.8933C10.71 25.8533 11.7717 26.25 13.0667 24.78L14 23.7183L21.8983 14.735C22.9833 13.51 22.5283 12.5067 20.895 12.5067Z"
                  fill="#800020"
                />
              </svg>
              <span className="text-primary-500 lg:text-lg text-base font-semibold">
                FLASH SALE!
              </span>
              <span className="lg:text-lg text-white text-xs">
                Mua ngay để nhận được ưu đãi trong thời gian có hạn
              </span>
            </div>
            <div className="flex gap-2 items-center">
              <span className="text-sm font-semibold text-white">
                KẾT THÚC TRONG
              </span>
              <div className="h-8 w-10 flex items-center justify-center bg-zinc-800 rounded-lg p-1.5 text-xl text-primary-500 font-semibold">
                {String(hours).padStart(2, "0")}
              </div>
              <div className="h-8 w-10 flex items-center justify-center bg-zinc-800 rounded-lg p-1.5 text-xl text-primary-500 font-semibold">
                {String(minutes).padStart(2, "0")}
              </div>
              <div className="h-8 w-10 flex items-center justify-center bg-zinc-800 rounded-lg p-1.5 text-xl text-primary-500 font-semibold">
                {String(seconds).padStart(2, "0")}
              </div>
            </div>
          </div>
        </motion.div>
      )}
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{
          y: scrolled || !isFlashSale ? 0 : renderHeightHeader(),
          opacity: 1,
        }}
        transition={{ duration: 0.2 }}
        className={`fixed left-0 w-full z-50 transition-all duration-100 ease-in-out ${
          scrolled
            ? "bg-white/85 backdrop-blur-sm top-0"
            : "bg-transparent top-8"
        }`}
      >
        <div className="w-full py-2">
          <div className="flex justify-between items-center mx-auto md:max-w-3xl max-w-sm lg:max-w-5xl xl:max-w-7xl">
            {/* Nav Routes */}
            <div className="flex items-center space-x-8">
              {
                !scrolled && pathname === Routes.home ? (
                  <Image
                    src="/images/logo.png"
                    alt="Logo"
                    width={182}
                    height={48}
                    onClick={handleNavigateToHome}
                    className="cursor-pointer"
                  />
                ) : (
                  <Image
                    src="/images/logo-black.png"
                    alt="Logo"
                    width={182}
                    height={48}
                    onClick={handleNavigateToHome}
                    className="cursor-pointer"
                  />
                )
              }

              <DropdownMenu>
                <DropdownMenuTrigger className="hidden lg:block focus-visible:outline-none">
                  <div className={`flex gap-2 items-center cursor-pointer ${scrolled ? "text-text-primary" : "text-white"}`}>
                    <div>Sách điện tử</div>
                    <ArrowDown2 size={16} color="#FFFFFF" />
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  sideOffset={20}
                  alignOffset={-10}
                  className="grid grid-cols-3 grid-rows-3 bg-white border-none"
                >
                  {categoriesList.map((route, index) => (
                    <DropdownMenuItem className="block">
                      <Button
                        variant="ghost"
                        className="block w-full text-left text-normal text-text-primary font-normal hover:text-text-primary"
                        onClick={() => handleNavigateToProduct(route.slug)}
                      >
                        {route.name}
                      </Button>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Buttons */}
            <div className="flex space-x-6 items-center">
              {isAuthenticated ? (
                <div className="flex items-center space-x-4">
                  <div onClick={() => setOpenSearch(true)} className="cursor-pointer hidden lg:flex  bg-zinc-600/4 items-center h-10 px-2 rounded-md space-x-2">
                    <div>
                      <SearchNormal size={16} color="#71717B" />
                    </div>
                    <span className="p-1 bg-white text-sm rounded shadow">⌘K</span>
                  </div>
                  <Button size="lg" type="button" variant="ghost">
                    <Heart size="24" color="#71717B" />
                  </Button>
                  <NotificationBadge label={countCart?.toString()}>
                    <Button
                      size="lg"
                      type="button"
                      variant="ghost"
                      onClick={navigateToCheckout}
                    >
                      <BagHappy size="24" color="#71717B" />
                    </Button>
                  </NotificationBadge>

                  {/*<NotificationBadge label="0">*/}
                  {/*  <Button size="lg" type="button" variant="ghost">*/}
                  {/*    <Notification size="24" color="#71717B" />*/}
                  {/*  </Button>*/}
                  {/*</NotificationBadge>*/}
                  <Image
                    onClick={navigateToProfile}
                    src={user?.avatarUrl || "/images/avatar-author.png"} // Đường dẫn đến avatar
                    alt="Avatar"
                    width={40}
                    height={40}
                    className="cursor-pointer rounded-full h-[40px] w-[40px]"
                  />
                </div>
              ) : (
                <>
                  <div onClick={() => setOpenSearch(true)} className="">
                    <div>
                      <SearchNormal size={16} color="#71717B" />
                    </div>
                    <span className="p-1 bg-white text-sm rounded shadow">⌘K</span>
                  </div>
                  <SignUpPopup scrolled={scrolled}/>
                  <SignInPopup asChild scrolled={scrolled}/>
                </>
              )}
            </div>
          </div>
        </div>
        <SearchPopup open={openSearch} setOpen={setOpenSearch}/>
      </motion.nav>
    </div>
  );
}

export default Navbar;
