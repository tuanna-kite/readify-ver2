'use client'

import { useState } from 'react';
import TabOverview from '@/components/profile/TabOverview';
import { IconOverview } from '@/components/icons/tab-profile/IconOverview';
import { IconLibrary } from '@/components/icons/tab-profile/IconLibrary';
import { IconInformation } from '@/components/icons/tab-profile/IconInformation';
import { IconPassword } from '@/components/icons/tab-profile/IconPassword';
import { IconHistory } from '@/components/icons/tab-profile/IconHistory';
import Image from 'next/image';
import TabLibrary from '@/components/profile/TabLibrary';
import TabInformation from '@/components/profile/TabInformation';
import TabPassword from '@/components/profile/TabPassword';
import TabHistory from '@/components/profile/TabHistory';
import { useAuthContext } from '@/context/AuthProvider';
import { IconLogOut } from '@/components/icons/tab-profile/IconLougout';
import { useAuthStore } from '@/store/useAuthStore';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { Routes } from '@/lib/routes/routes';


export default function Profile() {
  const [selectedTab, setSelectedTab] = useState('Tổng quan');
  const { isAuthenticated } = useAuthContext();
  const { signOut, user } = useAuthStore();
  const router = useRouter();

  const {signOutMutation} = useAuth();

  const listTabs = [
    {
      icon: IconOverview,
      title: 'Tổng quan',
      content: <TabOverview />,
    },
    {
      icon: IconLibrary,
      title: 'Thư viện cá nhân',
      content: <TabLibrary />,
    },
    {
      icon: IconInformation,
      title: 'Thông tin cá nhân',
      content: <TabInformation />,
    },
    {
      icon: IconPassword,
      title: 'Mật khẩu',
      content: <TabPassword />,
    },
    {
      icon: IconHistory,
      title: 'Lịch sử giao dịch',
      content: <TabHistory />,
    },
    {
      icon: IconLogOut,
      title: 'Đăng xuất',
      content: <TabHistory />,
      onClick: () => {
        if (isAuthenticated) {
          signOut();
          signOutMutation.mutate();
          router.push(Routes.home)
        }
      }
    }
  ]
  return (
    <div className="pt-[100px] flex justify-center items-center w-full">
      <div className="flex flex-col md:flex-row p-6 md:pr-[10%] md:pl-[10%] bg-white rounded-lg w-full mx-auto">
        {/* Sidebar */}
        <div className="md:w-1/4 w-full md:border-none p-4">
          <div className="flex items-center space-x-3">
            <Image width={48} height={48} className="rounded-full object-cover w-[48px] h-[48px]" src={user?.avatarUrl ?? "/images/avatar-author.png"} alt="avatar" />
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
                  selectedTab === title ? 'bg-[#F6EAE1] text-[#D2A96E]' : 'text-gray-600 hover:bg-gray-100'
                }`}
                onClick={onClick ?? (() => setSelectedTab(title))}
              >
                <Icon color={selectedTab === title ? '#D2A96E' : '#9F9FA9'} />
                <span>{title}</span>
              </button>
            ))}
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
        <div className="md:w-3/4 w-full p-6">
          <h2 className="text-2xl font-semibold mb-12 hidden md:block">{selectedTab}</h2>
          {listTabs.find((tab) => tab.title === selectedTab)?.content}
        </div>
      </div>
    </div>
  )
}
