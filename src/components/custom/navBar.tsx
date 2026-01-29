"use client";

import { app_Urls } from "@/core/constants/routes/app-urls";
import { cn } from "@/lib/cn";
import { clearSession } from "@/lib/session";
import useSidebarStore from "@/store/use-sidebar-store";
import {
  IconArrowsExchange,
  IconCategory,
  IconLayoutDashboard,
  IconLayoutSidebarLeftCollapse,
  IconLayoutSidebarLeftExpand,
  IconLogout,
  IconWallet,
  type IconProps,
} from "@tabler/icons-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

interface NavItemProp {
  title: string;
  icon: React.ComponentType<IconProps>;
  href: string;
}

const navItems: NavItemProp[] = [
  { title: "Dashboard", href: app_Urls.dashboard, icon: IconLayoutDashboard },
  {
    title: "Transactions",
    href: app_Urls.transaction,
    icon: IconArrowsExchange,
  },
  { title: "Wallets", href: app_Urls.wallet, icon: IconWallet },
  { title: "Categories", href: app_Urls.category, icon: IconCategory },
];

const sideItemStyle =
  "flex h-11 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium";

function NavBar() {
  const { isOpen, toggle } = useSidebarStore();
  const pathname = usePathname();
  const router = useRouter();
  const ToggleIcon = isOpen
    ? IconLayoutSidebarLeftCollapse
    : IconLayoutSidebarLeftExpand;

  function logout() {
    clearSession();
    router.replace(app_Urls.login);
  }

  return (
    <>
      {/* desktop */}
      <aside
        className={cn(
          "sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-line bg-surface p-3 md:flex",
          isOpen ? "w-60" : "w-17",
        )}
      >
        <div className="mb-6 flex h-11 items-center justify-between">
          {isOpen && <span className="pl-3 font-semibold">Expense Tracker</span>}
          <button
            type="button"
            onClick={toggle}
            aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
            className="flex size-11 items-center justify-center rounded-lg text-muted hover:bg-sunken hover:text-ink"
          >
            <ToggleIcon size={20} />
          </button>
        </div>

        <nav aria-label="Main" className="flex flex-1 flex-col gap-1">
          {navItems.map(({ title, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              aria-label={title}
              title={isOpen ? undefined : title}
              className={cn(
                sideItemStyle,
                pathname === href
                  ? "bg-accent-soft text-accent"
                  : "text-muted hover:bg-sunken hover:text-ink",
              )}
            >
              <Icon size={20} className="shrink-0" />
              {isOpen && title}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={logout}
          aria-label="Log out"
          title={isOpen ? undefined : "Log out"}
          className={cn(
            sideItemStyle,
            "text-muted hover:bg-sunken hover:text-ink",
          )}
        >
          <IconLogout size={20} className="shrink-0" />
          {isOpen && "Log out"}
        </button>
      </aside>

      {/* mobile */}
      <header className="flex h-14 items-center justify-between border-b border-line bg-surface pr-2 pl-4 md:hidden">
        <span className="font-semibold">Expense Tracker</span>
        <button
          type="button"
          onClick={logout}
          aria-label="Log out"
          className="flex size-11 items-center justify-center rounded-lg text-muted hover:bg-sunken hover:text-ink"
        >
          <IconLogout size={20} />
        </button>
      </header>
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        {navItems.map(({ title, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? "page" : undefined}
            className={cn(
              "flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium",
              pathname === href ? "text-accent" : "text-muted",
            )}
          >
            <Icon size={22} />
            {title}
          </Link>
        ))}
      </nav>
    </>
  );
}

export default NavBar;
