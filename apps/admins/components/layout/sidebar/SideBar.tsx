"use client";

import React, { useEffect, useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import type { IconProps as IconsaxIconProps } from "iconsax-react";
import {
  BagHappy,
  Box,
  Chart,
  Convertshape,
  Document,
  Grid4,
  Layer,
  LogoutCurve,
  Setting2,
  User,
  UserAdd,
} from "iconsax-react";

type IconComponent = React.ComponentType<{
  className?: string;
  size?: number | string;
  color?: string;
  variant?: IconsaxIconProps["variant"];
}>;

type SidebarLink = { label: string; href: string };
type SidebarItem = { icon: IconComponent; label: string; href: string };
type ExpandedMenus = Record<
  | "products"
  | "categories"
  | "attributes"
  | "orders"
  | "transactions"
  | "users"
  | "roles",
  boolean
>;

export default function ReadifySidebar(): React.ReactElement {
  const router = useRouter();
  const currentPath = usePathname();

  const [expandedMenus, setExpandedMenus] = useState<ExpandedMenus>({
    products: false,
    categories: false,
    attributes: false,
    orders: false,
    transactions: false,
    users: false,
    roles: false,
  });

  const isActive = (href: string): boolean => currentPath === href;

  const hasActiveSubmenu = (submenuItems: SidebarLink[]): boolean => {
    return submenuItems.some((item) => currentPath === item.href);
  };

  // Auto expand menu nếu có submenu active
  useEffect(() => {
    setExpandedMenus({
      products: hasActiveSubmenu(productsSubmenu),
      categories: hasActiveSubmenu(categoriesSubmenu),
      attributes: hasActiveSubmenu(attributesSubmenu),
      orders: hasActiveSubmenu(ordersSubmenu),
      transactions: hasActiveSubmenu(transactionsSubmenu),
      users: hasActiveSubmenu(usersSubmenu),
      roles: hasActiveSubmenu(rolesSubmenu),
    });
  }, [currentPath]);

  const toggleMenu = (menuKey: keyof ExpandedMenus): void => {
    setExpandedMenus((prev) => ({
      ...prev,
      [menuKey]: !prev[menuKey],
    }));
  };

  const handleNavigation = (href: string): void => {
    router.push(href);
  };

  const handleLogout = () => {
    alert("Đăng xuất thành công!");
  };

  const menuItems: SidebarItem[] = [
    { icon: Grid4, label: "Bảng điều khiển", href: "/dashboard" },
  ];

  const productsSubmenu: SidebarLink[] = [
    { label: "Danh sách", href: "/products" },
    { label: "Thêm sản phẩm", href: "/create-product" },
  ];

  const categoriesSubmenu: SidebarLink[] = [
    { label: "Danh sách", href: "/category" },
    { label: "Thêm danh mục", href: "/create-category" },
  ];

  const attributesSubmenu: SidebarLink[] = [
    { label: "Danh sách", href: "/property" },
    { label: "Thêm thuộc tính", href: "/create-property" },
  ];

  const ordersSubmenu: SidebarLink[] = [
    { label: "Danh sách", href: "/orders" },
    { label: "Chi tiết đơn hàng", href: "/order-detail" },
  ];

  const transactionsSubmenu: SidebarLink[] = [
    { label: "Danh sách", href: "/transactions" },
    { label: "Chi tiết giao dịch", href: "/transaction-detail" },
  ];

  const usersSubmenu: SidebarLink[] = [
    { label: "Quản trị viên", href: "/admins" },
    { label: "Khách hàng", href: "/customer" },
    { label: "Thêm người dùng", href: "/add-customer" },
  ];

  const rolesSubmenu: SidebarLink[] = [
    { label: "Danh sách", href: "/role" },
    { label: "Thêm vai trò", href: "/create-role" },
  ];

  const financeItems: SidebarItem[] = [
    { icon: Chart, label: "Báo cáo", href: "/report" },
  ];

  const settingsItems: SidebarItem[] = [
    { icon: Setting2, label: "Cài đặt", href: "/settings" },
  ];

  const MenuItemWithSubmenu = ({
    icon: Icon,
    label,
    submenu,
    menuKey,
  }: {
    icon: IconComponent;
    label: string;
    submenu: SidebarLink[];
    menuKey: keyof ExpandedMenus;
  }): React.ReactElement => {
    const isExpanded = expandedMenus[menuKey];
    const hasActive = hasActiveSubmenu(submenu);

    return (
      <div className="mt-1">
        <button
          onClick={() => toggleMenu(menuKey)}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${
            hasActive
              ? "bg-primary/8 text-primary hover:bg-red-100"
              : "text-dark-5 hover:bg-gray-100"
          }`}
        >
          <div className="flex items-center gap-3">
            <Icon
              size={24}
              color={hasActive ? "#800020" : "#6B7280"}
              variant={hasActive ? "Bold" : undefined}
            />
            <span
              className={`text-sm ${hasActive ? "font-medium text-primary" : "text-[#6B7280]"}`}
            >
              {label}
            </span>
          </div>
          {isExpanded ? (
            <ChevronDown
              className={`w-4 h-4 ${hasActive ? "text-primary" : "text-[#9CA3AF]"}`}
            />
          ) : (
            <ChevronRight
              className={`w-4 h-4 ${hasActive ? "text-primary" : "text-[#9CA3AF]"}`}
            />
          )}
        </button>

        {isExpanded && (
          <div className="mt-1 ml-8 space-y-1">
            {submenu.map((item, index) => (
              <button
                key={index}
                onClick={() => handleNavigation(item.href)}
                className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-colors ${
                  isActive(item.href)
                    ? "text-primary font-medium"
                    : "text-[#6B7280] hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <aside className="fixed left-0 top-0 w-[280px] h-screen bg-white border-r border-gray-200 flex flex-col z-50">
      {/* Logo */}
      <div className="p-6">
        <Image src="icons/logo.svg" alt="Logo" width={204} height={48} />
      </div>
      {/* Menu Items */}
      <div className="flex-1 overflow-y-auto py-4">
        {/* Bảng điều khiển */}
        <div className="px-3 mb-4">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => handleNavigation(item.href)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                isActive(item.href)
                  ? "bg-primary/8 text-primary font-medium"
                  : "text-dark-5 hover:bg-gray-100"
              }`}
            >
              <item.icon
                size={24}
                color={isActive(item.href) ? "#800020" : "#6B7280"}
                variant={isActive(item.href) ? "Bold" : undefined}
              />
              <span className="text-[#6B7280]">{item.label}</span>
            </button>
          ))}
        </div>

        {/* BÁN HÀNG */}
        <div className="px-3 mb-4">
          <div className="text-xs font-semibold text-[#9CA3AF] px-3 mb-2">
            BÁN HÀNG
          </div>

          <MenuItemWithSubmenu
            icon={BagHappy}
            label="Sản phẩm"
            submenu={productsSubmenu}
            menuKey="products"
          />

          <MenuItemWithSubmenu
            icon={Layer}
            label="Danh mục"
            submenu={categoriesSubmenu}
            menuKey="categories"
          />

          <MenuItemWithSubmenu
            icon={Box}
            label="Thuộc tính"
            submenu={attributesSubmenu}
            menuKey="attributes"
          />

          <MenuItemWithSubmenu
            icon={Document}
            label="Đơn hàng"
            submenu={ordersSubmenu}
            menuKey="orders"
          />

          <MenuItemWithSubmenu
            icon={Convertshape}
            label="Giao dịch"
            submenu={transactionsSubmenu}
            menuKey="transactions"
          />
        </div>

        {/* NGƯỜI DÙNG */}
        <div className="px-3 mb-4">
          <div className="text-xs font-semibold text-[#9CA3AF] px-3 mb-2">
            NGƯỜI DÙNG
          </div>

          <MenuItemWithSubmenu
            icon={User}
            label="Người dùng"
            submenu={usersSubmenu}
            menuKey="users"
          />

          <MenuItemWithSubmenu
            icon={UserAdd}
            label="Vai trò"
            submenu={rolesSubmenu}
            menuKey="roles"
          />
        </div>

        {/* TÀI CHÍNH */}
        <div className="px-3 mb-4">
          <div className="text-xs font-semibold text-[#9CA3AF] px-3 mb-2">
            TÀI CHÍNH
          </div>
          {financeItems.map((item, index) => (
            <button
              key={index}
              onClick={() => handleNavigation(item.href)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                isActive(item.href)
                  ? "bg-primary/8 text-primary font-medium"
                  : "text-[#6B7280] hover:bg-gray-100"
              }`}
            >
              <item.icon
                size={24}
                color={isActive(item.href) ? "#800020" : "#6B7280"}
                variant={isActive(item.href) ? "Bold" : undefined}
              />
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </div>

        {/* CÀI ĐẶT */}
        <div className="px-3">
          <div className="text-xs font-semibold text-[#9CA3AF] px-3 mb-2">
            CÀI ĐẶT
          </div>
          {settingsItems.map((item, index) => (
            <button
              key={index}
              onClick={() => handleNavigation(item.href)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                isActive(item.href)
                  ? "bg-primary/8 text-primary font-medium"
                  : "text-[#6B7280] hover:bg-gray-100"
              }`}
            >
              <item.icon
                size={24}
                color={isActive(item.href) ? "#800020" : "#6B7280"}
                variant={isActive(item.href) ? "Bold" : undefined}
              />
              <span className="text-sm">{item.label}</span>
            </button>
          ))}

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 text-dark-5 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <LogoutCurve size={24} color={"#6B7280"} />
            <span className="text-sm text-[#6B7280]">Đăng xuất</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
