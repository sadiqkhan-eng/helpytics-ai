"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Compass, PlusCircle, MessageSquare, Trophy, Brain, Bell, User, Shield, LayoutDashboard } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/explore", label: "Explore", icon: Compass },
  { href: "/requests/new", label: "New Request", icon: PlusCircle },
  { href: "/messages", label: "Messages", icon: MessageSquare },
  { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { href: "/ai-center", label: "AI Center", icon: Brain },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/profile/me", label: "Profile", icon: User },
];

const mobileNavItems = [
  { href: "/dashboard", label: "Home", icon: LayoutDashboard },
  { href: "/explore", label: "Explore", icon: Compass },
  { href: "/requests/new", label: "New", icon: PlusCircle },
  { href: "/messages", label: "Chat", icon: MessageSquare },
  { href: "/leaderboard", label: "Ranks", icon: Trophy },
  { href: "/ai-center", label: "AI", icon: Brain },
  { href: "/notifications", label: "Alerts", icon: Bell },
  { href: "/profile/me", label: "You", icon: User },
];

function isActive(href: string, pathname: string) {
  if (href === "/dashboard") return pathname === "/dashboard";
  return pathname === href || pathname.startsWith(href + "/");
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:border-r border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 min-h-screen">
      <div className="flex items-center gap-2 px-6 py-5 border-b border-neutral-200 dark:border-neutral-800">
        <Brain className="h-6 w-6 text-accent" />
        <span className="text-lg font-bold">Helplytics AI</span>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const active = isActive(item.href, pathname);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                active
                  ? "bg-accent/10 text-accent"
                  : "text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="px-3 py-4 border-t border-neutral-200 dark:border-neutral-800">
        <Link
          href="/admin"
          aria-current={pathname === "/admin" ? "page" : undefined}
          className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
            pathname === "/admin"
              ? "bg-accent/10 text-accent"
              : "text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800"
          )}
        >
          <Shield className="h-5 w-5" />
          Admin
        </Link>
      </div>
    </aside>
  );
}

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 z-50 pb-safe" aria-label="Mobile navigation">
      <div className="grid grid-cols-4 gap-1 py-1">
        {mobileNavItems.map((item) => {
          const active = isActive(item.href, pathname);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex flex-col items-center gap-0.5 px-1 py-1.5 rounded-lg text-[10px] font-medium transition-colors min-w-0",
                active ? "text-accent" : "text-neutral-500"
              )}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
