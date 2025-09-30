"use client";

import React from "react";
import { usePathname } from "next/navigation";

function Navbar() {
  const pathname = usePathname();

  return <div className="h-16 w-full bg-red-100 fixed top-0"></div>;
}

export default Navbar;
