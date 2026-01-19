"use client";

import Link from "next/link";
import {
  IconCategory,
  IconLayoutDashboardFilled,
  IconLayoutSidebarInactive,
  IconLogin,
  IconMoneybag,
  IconNavigationDollar,
  IconWallet,
  type IconProps,
} from "@tabler/icons-react";
import useSidebarStore from "@/store/use-sidebar-store";
import useWindowSize from "@/hooks/use-window-size";
import { useEffect } from "react";
import { log } from "console";

const navItems: NavItemProp[] = [
  { title: "DashBoard", href: "dashboard", icon: IconLayoutDashboardFilled },
  { title: "Wallet", href: "wallet", icon: IconWallet },
  { title: "Categories", href: "category", icon: IconCategory },
  { title: "Transaction", href: "transaction", icon: IconMoneybag },
  { title: "Login", href: "auth/login", icon: IconLogin },
];
export interface NavItemProp {
  title: string;
  icon: React.ComponentType<IconProps>;
  href: string;
}

interface NavItemProps {
  item: NavItemProp;
  className?: string;
}

const NavItem = ({ item, className }: NavItemProps) => {
  const Icon = item.icon;
  return (
    <Link
      className={`px-3 py-3 w-full text-[15px] flex items-center gap-3 hover:bg-zinc-900 rounded-lg ${className}`}
      href={item.href}
    >
      <Icon size={20} />
      {item.title}
    </Link>
  );
};

function NavBar() {
  const { isOpen, close } = useSidebarStore();

  return (
    <>
    {isOpen && (
    <div className="w-full max-w-72 h-screen px-4 py-6 flex flex-col gap-3 bg-zinc-100 dark:bg-zinc-950 absolute inset-0 md:relative z-50 md:inset-auto">
      <div className="text-sm mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <IconNavigationDollar stroke={2} />
          <div>Expense Tracker</div>
        </div>
        <button
          onClick={close}
          className="p-2 rounded-md hover:bg-zinc-700 cursor-pointer"
        >
          <IconLayoutSidebarInactive size={16} />
        </button>
      </div>
      {navItems.map((item, index) => (
        <NavItem key={index} item={item} />
      ))}
    </div>
    )}
    </>
  );
}

export default NavBar;
