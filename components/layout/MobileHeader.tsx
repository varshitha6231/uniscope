"use client";

import Link from 'next/link';
import { Bell, Menu } from 'lucide-react';

export function MobileHeader() {
  return (
    <header className="h-16 px-4 bg-white/40 backdrop-blur-xl border-b border-white/20 flex items-center justify-between">
      <Link href="/" className="flex items-center gap-2">
        <span className="text-xl font-headline font-black tracking-tighter text-slate-900">EduHub</span>
      </Link>

      <div className="flex items-center gap-4">
        <button className="w-10 h-10 rounded-full flex items-center justify-center text-slate-400 hover:bg-white/50 relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-indigo-600 rounded-full border-2 border-white" />
        </button>
      </div>
    </header>
  );
}