"use client";

import Image from "next/image";
import React from "react";
import { Routes } from "@/lib/routes/routes";
import { useRouter } from "next/navigation";

type Props = {
  transparentMode: boolean;
};

export const Logo = ({ transparentMode }: Props) => {
  const router = useRouter();

  const handleNavigateToHome = () => {
    router.push(Routes.home);
  };

  return transparentMode ? (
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
  );
};
