"use client";

import { Sidebar, MobileNav } from "@/components/nav";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 min-h-screen">
        {children}
      </main>
      <MobileNav />
    </div>
  );
}
