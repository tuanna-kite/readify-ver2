"use client";

import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  ShoppingBag,
  List,
  Package,
  ShoppingCart,
  Truck,
  Users,
  UserCircle,
  FileText,
  Settings,
  LogOut,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";

type LucideIconComponent = React.ComponentType<{ className?: string }>;

type SidebarLink = { label: string; href: string };
type SidebarItem = { icon: LucideIconComponent; label: string; href: string };
type ExpandedMenus = Record<
  | "sanPham"
  | "danhMuc"
  | "thuocTinh"
  | "donHang"
  | "giaoDich"
  | "nguoiDung"
  | "vaiTro",
  boolean
>;

export default function ReadifySidebar(): React.ReactElement {
  const router = useRouter();
  const currentPath = usePathname();

  const [expandedMenus, setExpandedMenus] = useState<ExpandedMenus>({
    sanPham: false,
    danhMuc: false,
    thuocTinh: false,
    donHang: false,
    giaoDich: false,
    nguoiDung: false,
    vaiTro: false,
  });

  const isActive = (href: string): boolean => currentPath === href;

  const hasActiveSubmenu = (submenuItems: SidebarLink[]): boolean => {
    return submenuItems.some((item) => currentPath === item.href);
  };

  // Auto expand menu nếu có submenu active
  useEffect(() => {
    setExpandedMenus({
      sanPham: hasActiveSubmenu(sanPhamSubmenu),
      danhMuc: hasActiveSubmenu(danhMucSubmenu),
      thuocTinh: hasActiveSubmenu(thuocTinhSubmenu),
      donHang: hasActiveSubmenu(donHangSubmenu),
      giaoDich: hasActiveSubmenu(giaoDichSubmenu),
      nguoiDung: hasActiveSubmenu(nguoiDungSubmenu),
      vaiTro: hasActiveSubmenu(vaiTroSubmenu),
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
    { icon: LayoutDashboard, label: "Bảng điều khiển", href: "/dashboard" },
  ];

  const sanPhamSubmenu: SidebarLink[] = [
    { label: "Danh sách", href: "/products" },
    { label: "Thêm sản phẩm", href: "/create-product" },
  ];

  const danhMucSubmenu: SidebarLink[] = [
    { label: "Danh sách", href: "/category" },
    { label: "Thêm danh mục", href: "/create-category" },
  ];

  const thuocTinhSubmenu: SidebarLink[] = [
    { label: "Danh sách", href: "/property" },
    { label: "Thêm thuộc tính", href: "/create-property" },
  ];

  const donHangSubmenu: SidebarLink[] = [
    { label: "Danh sách", href: "/orders" },
    { label: "Chi tiết đơn hàng", href: "/order-detail" },
  ];

  const giaoDichSubmenu: SidebarLink[] = [
    { label: "Danh sách", href: "/transactions" },
    { label: "Chi tiết giao dịch", href: "/transaction-detail" },
  ];

  const nguoiDungSubmenu: SidebarLink[] = [
    { label: "Quản trị viên", href: "/admins" },
    { label: "Khách hàng", href: "/customer" },
    { label: "Thêm người dùng", href: "/add-customer" },
  ];

  const vaiTroSubmenu: SidebarLink[] = [
    { label: "Danh sách", href: "/role" },
    { label: "Thêm vai trò", href: "/create-role" },
  ];

  const taiChinhItems: SidebarItem[] = [
    { icon: FileText, label: "Báo cáo", href: "/report" },
  ];

  const caiDatItems: SidebarItem[] = [
    { icon: Settings, label: "Cài đặt", href: "/settings" },
  ];

  const MenuItemWithSubmenu = ({
    icon: Icon,
    label,
    submenu,
    menuKey,
  }: {
    icon: LucideIconComponent;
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
              ? "bg-red-50 text-red-600 hover:bg-red-100"
              : "text-gray-700 hover:bg-gray-100"
          }`}
        >
          <div className="flex items-center gap-3">
            <Icon className={`w-5 h-5 ${hasActive ? "text-red-600" : ""}`} />
            <span className={`text-sm ${hasActive ? "font-medium" : ""}`}>
              {label}
            </span>
          </div>
          {isExpanded ? (
            <ChevronDown
              className={`w-4 h-4 ${hasActive ? "text-red-600" : "text-gray-400"}`}
            />
          ) : (
            <ChevronRight
              className={`w-4 h-4 ${hasActive ? "text-red-600" : "text-gray-400"}`}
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
                    ? "bg-red-50 text-red-600 font-medium"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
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
                  ? "bg-red-50 text-red-600 font-medium"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <item.icon
                className={`w-5 h-5 ${isActive(item.href) ? "text-red-600" : ""}`}
              />
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </div>

        {/* BÁN HÀNG */}
        <div className="px-3 mb-4">
          <div className="text-xs font-semibold text-gray-400 px-3 mb-2">
            BÁN HÀNG
          </div>

          <MenuItemWithSubmenu
            icon={ShoppingBag}
            label="Sản phẩm"
            submenu={sanPhamSubmenu}
            menuKey="sanPham"
          />

          <MenuItemWithSubmenu
            icon={List}
            label="Danh mục"
            submenu={danhMucSubmenu}
            menuKey="danhMuc"
          />

          <MenuItemWithSubmenu
            icon={Package}
            label="Thuộc tính"
            submenu={thuocTinhSubmenu}
            menuKey="thuocTinh"
          />

          <MenuItemWithSubmenu
            icon={ShoppingCart}
            label="Đơn hàng"
            submenu={donHangSubmenu}
            menuKey="donHang"
          />

          <MenuItemWithSubmenu
            icon={Truck}
            label="Giao dịch"
            submenu={giaoDichSubmenu}
            menuKey="giaoDich"
          />
        </div>

        {/* NGƯỜI DÙNG */}
        <div className="px-3 mb-4">
          <div className="text-xs font-semibold text-gray-400 px-3 mb-2">
            NGƯỜI DÙNG
          </div>

          <MenuItemWithSubmenu
            icon={Users}
            label="Người dùng"
            submenu={nguoiDungSubmenu}
            menuKey="nguoiDung"
          />

          <MenuItemWithSubmenu
            icon={UserCircle}
            label="Vai trò"
            submenu={vaiTroSubmenu}
            menuKey="vaiTro"
          />
        </div>

        {/* TÀI CHÍNH */}
        <div className="px-3 mb-4">
          <div className="text-xs font-semibold text-gray-400 px-3 mb-2">
            TÀI CHÍNH
          </div>
          {taiChinhItems.map((item, index) => (
            <button
              key={index}
              onClick={() => handleNavigation(item.href)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                isActive(item.href)
                  ? "bg-red-50 text-red-600 font-medium"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <item.icon
                className={`w-5 h-5 ${isActive(item.href) ? "text-red-600" : ""}`}
              />
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </div>

        {/* CÀI ĐẶT */}
        <div className="px-3">
          <div className="text-xs font-semibold text-gray-400 px-3 mb-2">
            CÀI ĐẶT
          </div>
          {caiDatItems.map((item, index) => (
            <button
              key={index}
              onClick={() => handleNavigation(item.href)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                isActive(item.href)
                  ? "bg-red-50 text-red-600 font-medium"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <item.icon
                className={`w-5 h-5 ${isActive(item.href) ? "text-red-600" : ""}`}
              />
              <span className="text-sm">{item.label}</span>
            </button>
          ))}

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm">Đăng xuất</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
