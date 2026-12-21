"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { useUnreadMessageCount } from "@/lib/useUnreadMessages";
import {
  Briefcase,
  ClipboardCheck,
  CreditCard,
  HelpCircle,
  History,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  PlayCircle,
  TrendingUp,
  ShieldCheck,
  User,
  Users,
  X,
} from "lucide-react";

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  comingSoon?: boolean;
}[] = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Available Tasks", href: "/dashboard/tasks", icon: Briefcase },
  {
    label: "Daily Easy Earning",
    href: "/dashboard/daily-earning",
    icon: PlayCircle,
    comingSoon: true,
  },
  {
    label: "My Submissions",
    href: "/dashboard/submissions",
    icon: ClipboardCheck,
  },
  { label: "Messages", href: "/dashboard/messages", icon: MessageCircle },
  { label: "Earnings", href: "/dashboard/earnings", icon: TrendingUp },
  { label: "Referrals", href: "/dashboard/referrals", icon: Users },
  { label: "Withdrawals", href: "/dashboard/withdrawals", icon: CreditCard },
  {
    label: "Transaction History",
    href: "/dashboard/transactions",
    icon: History,
  },
  { label: "Profile", href: "/dashboard/profile", icon: User },
  { label: "Help & Support", href: "/dashboard/help", icon: HelpCircle },
];

const ADMIN_NAV_ITEM: {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  comingSoon?: boolean;
} = {
  label: "Admin Panel",
  href: "/admin",
  icon: ShieldCheck,
};

export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { logoutUser, user } = useApp();
  const isPrivileged = user.role === "admin" || user.role === "agent-admin";
  const navItems = isPrivileged ? [...NAV_ITEMS, ADMIN_NAV_ITEM] : NAV_ITEMS;
  const unreadMessages = useUnreadMessageCount(user?.id);

  const handleLogout = async () => {
    await logoutUser();
    onCloseMobile();
    router.push("/login");
  };

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-200 lg:sticky lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo bar */}
        <div className="h-16 px-5 border-b border-slate-200 flex items-center justify-between shrink-0">
          <Link href="/" className="flex items-center gap-2">
            <img
              src="/en-ke/logo.png"
              alt="WingPoll"
              className="h-8 w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 text-slate-400 hover:text-slate-600 rounded-md"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <div className="px-2.5 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Workspace
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onCloseMobile}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#F0FDF4] text-[#14532D] font-semibold border border-emerald-200/70"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    active ? "text-[#16A34A]" : "text-slate-400"
                  }`}
                />
                <span className="flex-1">{item.label}</span>
                {item.href === "/dashboard/messages" &&
                  unreadMessages > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-bold min-w-[18px] text-center">
                      {unreadMessages}
                    </span>
                  )}
                {item.comingSoon && (
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wide bg-amber-50 border border-amber-200 text-amber-700">
                    Soon
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Bottom Logout */}
        <div className="p-3 border-t border-slate-200 bg-slate-50/50">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-xs font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

