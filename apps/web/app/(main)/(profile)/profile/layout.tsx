"use client";

import { PropsWithChildren, useState } from "react";
import { IconLibrary } from "@/components/icons/tab-profile/IconLibrary";
import { IconPassword } from "@/components/icons/tab-profile/IconPassword";
import Image from "next/image";
import TabPassword from "@/components/profile/TabPassword";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import SignOutButton from "@/app/(main)/(profile)/profile/_components/SignOutButton";

export default function ProfileLayout({ children }: PropsWithChildren) {
  const [selectedTab, setSelectedTab] = useState("Tổng quan");
  const { user } = useAuthStore();
  const router = useRouter();

  const listTabs = [
    {
      icon: IconLibrary,
      title: "Thư viện cá nhân",
      onClick: () => router.push("/profile/libraries"),
    },
    {
      icon: IconPassword,
      title: "Mật khẩu",
      content: <TabPassword />,
    },
  ];
  return (
    <div className="pt-[100px] flex justify-center items-center w-full">
      <div className="flex flex-col md:flex-row p-6 md:pr-[10%] md:pl-[10%] bg-white rounded-lg w-full mx-auto">
        {/* Sidebar */}
        <div className="md:w-1/4 w-full md:border-none p-4">
          <div className="flex items-center space-x-3">
            <Image
              width={48}
              height={48}
              className="rounded-full object-cover w-[48px] h-[48px]"
              src={"/images/avatar-author.png"}
              alt="avatar"
            />
            <div>
              <h2 className="text-lg font-semibold">{`${user?.firstName} ${user?.lastName}`}</h2>
              <p className="text-sm text-gray-500">Người dùng</p>
            </div>
          </div>
          <div className="mt-12 hidden md:block">
            {listTabs.map(({ icon: Icon, title, onClick }) => (
              <button
                key={title}
                className={`flex items-center space-x-2 w-full text-left px-4 py-2 rounded-lg mb-2 transition-all ${
                  selectedTab === title
                    ? "bg-[#F6EAE1] text-[#800020]"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
                onClick={onClick ?? (() => setSelectedTab(title))}
              >
                <Icon color={selectedTab === title ? "#800020" : "#9F9FA9"} />
                <span>{title}</span>
              </button>
            ))}
            <SignOutButton />
          </div>
          <div className="md:hidden mt-4 relative">
            <select
              className="w-full border rounded-lg px-4 py-2 h-[48px] text-sm font-semibold"
              value={selectedTab}
              onChange={(e) => setSelectedTab(e.target.value)}
            >
              {listTabs.map(({ title }) => (
                <option key={title} value={title}>
                  {title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Content */}
        <div className="md:w-3/4 w-full p-6">{children}</div>
      </div>
    </div>
  );
}
