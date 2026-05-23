"use client";

import Link from 'next/navigation';
import { usePathname, useRouter } from 'next/navigation';
import { Search, GraduationCap, ArrowLeftRight, LayoutDashboard, BrainCircuit, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: GraduationCap },
  { href: "/explore", label: "Explore", icon: Search },
  { href: "/tools", label: "AI Tools", icon: BrainCircuit },
  { href: "/community", label: "Peers", icon: Users },
  { href: "/dashboard", label: "Dash", icon: LayoutDashboard },
];

export function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav className="fixed bottom-6 left-4 right-6 h-16 bg-white/80 backdrop-blur-xl border border-slate-200/50 rounded-2xl shadow-2xl shadow-primary/10 flex items-center justify-around px-2 z-50 transition-all animate-in slide-in-from-bottom-10">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
        const Icon = item.icon;

        return (
          <button
            key={item.href}
            onClick={() => router.push(item.href)}
            className={cn(
              "relative flex flex-col items-center justify-center gap-1 w-14 h-14 rounded-xl transition-all duration-300",
              isActive ? "text-primary bg-primary/5" : "text-slate-400 hover:text-slate-600"
            )}
          >
            {isActive && (
              <span className="absolute -top-1 w-1 h-1 rounded-full bg-primary animate-pulse" />
            )}
            <Icon className={cn("w-5 h-5 transition-transform", isActive && "scale-110")} />
            <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
