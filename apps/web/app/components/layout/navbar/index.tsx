import React from "react";
import { Routes } from "@/lib/routes";
import Link from "next/link";
import SignInPopup from "@/components/layout/navbar/SignInPopup";
import SignUpPopup from "@/components/layout/navbar/SignUpPopup";
import SearchPopup from "@/components/layout/navbar/SearchPopup";

const NavbarRoutes: { name: string; path: string }[] = [
  { name: "Trang chủ", path: Routes.home },
  { name: "Sách điện tử", path: Routes.store },
  { name: "Flash Sale", path: Routes.sales },
];

function Navbar() {
  return (
    <div className="flex justify-between items-center">
      {/* Nav Routes */}
      <div className="flex space-x-8">
        <div>Logo</div>

        {NavbarRoutes.map(({ name, path }) => (
          <Link key={path} href={path}>
            {name}
          </Link>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex space-x-8">
        <SearchPopup />
        <SignUpPopup />
        <SignInPopup />
      </div>
    </div>
  );
}

export default Navbar;
