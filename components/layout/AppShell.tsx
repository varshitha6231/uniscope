"use client";

import React from 'react';
import { SidebarNav } from './SidebarNav';
import { BottomNav } from './BottomNav';
import { MobileHeader } from './MobileHeader';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-transparent">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 fixed h-full border-r bg-white/40 backdrop-blur-xl z-40">
        <SidebarNav />
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-72">
        {/* Mobile Header (Fixed Top) */}
        <div className="lg:hidden sticky top-0 z-40">
          <MobileHeader />
        </div>

        {/* Page Content */}
        <main className="flex-1 pb-24 lg:pb-0">
          {children}
        </main>

        {/* Mobile Bottom Navigation (Fixed Bottom) */}
        <div className="lg:hidden">
          <BottomNav />
        </div>
      </div>
    </div>
  );
}
