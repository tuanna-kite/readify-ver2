"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Notification, SearchNormal1 } from "iconsax-react";
import _ from "lodash";
import Image from "next/image";

function Navbar() {
  const pathname = usePathname();
  const [valueSearch, setValueSearch] = useState("");

  const debounceSearch = _.debounce((value: string) => {
    setValueSearch(value);
  }, 500);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValueSearch(e.target.value);
  };

  return (
    <div className="h-20 fixed top-0 items-center flex flex-row justify-between w-[calc(100%-280px)] px-10">
      <div className="flex items-center gap-2 w-[440px] justify-between px-5 py-3 rounded-xl border-[1px] border-[#DFE4EA]">
        <Input
          className="border-0 shadow-none flex-1 h-6 p-0"
          onChange={handleSearchChange}
          placeholder="Tìm kiếm"
        />
        <SearchNormal1 size="24" color="#6B7280" />
      </div>
      <div className="flex flex-row items-center gap-4">
        <Notification size={24} color="#6B7280" />
        <svg width="1" height="20" viewBox="0 0 1 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="0.5" y1="2.18557e-08" x2="0.499999" y2="20" stroke="#DFE4EA"/>
        </svg>
        <Image
          src={"/images/avatar-author.png"} // Đường dẫn đến avatar
          alt="Avatar"
          width={40}
          height={40}
          className="cursor-pointer rounded-full h-[40px] w-[40px]"
        />
        <div>
          <div className="text-[#1F2A37] font-semibold">Jaxson Bator</div>
          <div className="text-[#9CA3AF] text-xs">Admin</div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
