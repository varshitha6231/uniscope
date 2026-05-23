"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Search, 
  ArrowLeftRight, 
  LayoutDashboard, 
  BrainCircuit, 
  Users, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV_GROUPS = [
  {
    label: "Discovery",
    items: [
      { href: "/explore", label: "Telangana Directory", icon: Search },
      { href: "/compare", label: "Comparison Matrix", icon: ArrowLeftRight },
    ]
  },
  {
    label: "Intelligence",
    items: [
      { href: "/tools", label: "Rank Predictor", icon: BrainCircuit, accent: true },
      { href: "/community", label: "Peer Hub", icon: Users },
    ]
  },
  {
    label: "Management",
    items: [
      { href: "/dashboard", label: "Command Center", icon: LayoutDashboard },
    ]
  }
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full p-8">
      <Link href="/" className="flex items-center gap-3 mb-14 group">
        <div className="flex flex-col">
          <span className="text-2xl font-headline font-black tracking-tighter text-slate-900 leading-none">EduHub</span>
          <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 mt-1">Telangana Intelligence</span>
        </div>
      </Link>

      <nav className="flex-1 space-y-10">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 px-4">
              {group.label}
            </h4>
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-300 group",
                      isActive 
                        ? "bg-slate-900 text-white shadow-lg" 
                        : "text-slate-500 hover:bg-white/50 hover:text-slate-900",
                      item.accent && !isActive && "text-indigo-600 bg-indigo-50/50"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={cn("w-5 h-5", isActive ? "text-indigo-400" : "text-slate-400 group-hover:text-slate-600")} />
                      {item.label}
                    </div>
                    {isActive && <ChevronRight className="w-4 h-4 opacity-50" />}
                    {item.accent && !isActive && <Sparkles className="w-3 h-3 animate-pulse" />}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="pt-8 border-t border-slate-200 mt-auto">
        <div className="px-4 py-4 bg-slate-900/5 rounded-2xl border border-white/50">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">Status</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-bold text-slate-900">Strategic Mode Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}