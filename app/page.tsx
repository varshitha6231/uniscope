"use client";

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Sparkles, 
  TrendingUp,
  Globe,
  ArrowUpRight
} from 'lucide-react';
import Link from 'next/link';
import { CollegeCard } from '@/components/features/CollegeCard';
import { COLLEGES } from '@/lib/data';
import { useState, useEffect } from 'react';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Strategic Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-1000">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/40 backdrop-blur-md text-indigo-700 text-xs font-bold uppercase tracking-wider border border-white/50">
              <Sparkles className="w-3.5 h-3.5" /> Intelligence Engine for Telangana
            </div>
            
            <h1 className="text-5xl md:text-7xl font-headline font-bold text-slate-900 tracking-tight leading-tight">
              Strategic Admissions <br />
              <span className="text-indigo-600 italic">Built for Success.</span>
            </h1>
            
            <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium">
              Access official TS EAMCET benchmarks, ROI yield visualizers, and state-wide rank predictors for top engineering institutions.
            </p>
            
            <div className="relative max-w-2xl mx-auto flex gap-2 p-2 bg-white/60 backdrop-blur-2xl rounded-3xl shadow-xl border border-white group focus-within:ring-4 focus-within:ring-indigo-100 transition-all">
              <div className="relative flex-1 flex items-center">
                <Search className="absolute left-4 text-slate-400 w-5 h-5 group-hover:text-indigo-600 transition-colors" />
                <Input 
                  placeholder="Search by college initials or branch (CSE)..." 
                  className="w-full pl-12 h-14 border-none focus-visible:ring-0 text-lg font-medium bg-transparent"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button size="lg" className="h-14 px-10 rounded-2xl bg-indigo-600 hover:bg-indigo-700 shadow-lg font-bold" asChild>
                <Link href={`/explore?q=${searchQuery}`}>Launch Search</Link>
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500 font-bold uppercase tracking-widest">
              <span className="text-slate-900">Market Trends:</span>
              <Link href="/explore?q=CSE" className="hover:text-indigo-600 transition-colors">Top CSE Institutions</Link>
              <Link href="/explore?q=Hyderabad" className="hover:text-indigo-600 transition-colors">Hyderabad Elite</Link>
              <Link href="/explore?q=VNR" className="hover:text-indigo-600 transition-colors">Placement Hubs</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic KPIs */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { label: 'Verified Colleges', value: '250+' },
              { label: 'Allotment Precision', value: '98.4%' },
              { label: 'Average Yield', value: '2.4x' },
              { label: 'Active Students', value: '12k+' }
            ].map((stat, i) => (
              <div key={i} className="space-y-3">
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">{stat.label}</div>
                <div className="text-4xl font-headline font-black text-slate-900">{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Institutional Excellence */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="space-y-4">
              <Badge className="bg-indigo-600 font-bold px-4 py-1 text-white">Institutional Excellence</Badge>
              <h2 className="text-5xl font-headline font-bold text-slate-900 tracking-tight">Market Leaders.</h2>
            </div>
            <Link href="/explore?sort=package">
              <Button variant="outline" className="h-14 px-8 rounded-2xl border-white bg-white/40 backdrop-blur-sm font-bold gap-2">
                Explore All Tiers
              </Button>
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {COLLEGES.filter(c => c.rank <= 4).map(college => (
              <div key={college.id} className="animate-in fade-in slide-in-from-bottom-10 duration-700">
                <CollegeCard college={college} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Decision Infrastructure */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Allotment Predictor",
                desc: "Simulate TS EAMCET 2025 results based on historical cutoff shifts across all categories.",
                link: "/tools?tab=predictor",
                color: "bg-indigo-50/50 text-indigo-600"
              },
              {
                title: "ROI Yield Analysis",
                desc: "Technical side-by-side comparison of annual fees against verified placement records.",
                link: "/compare",
                color: "bg-emerald-50/50 text-emerald-600"
              },
              {
                title: "Peer Hub",
                desc: "Real-time discussion clusters with students currently enrolled in target institutions.",
                link: "/community",
                color: "bg-amber-50/50 text-amber-600"
              }
            ].map((tool, idx) => (
              <Card key={idx} className="p-10 space-y-8 hover:shadow-2xl transition-all border-none rounded-[2.5rem] bg-white/30 backdrop-blur-xl border border-white/50 group">
                <div className={`w-14 h-14 rounded-2xl ${tool.color} flex items-center justify-center transition-transform group-hover:scale-110 shadow-sm border border-white font-black`}>
                  {tool.title[0]}
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-slate-900">{tool.title}</h3>
                  <p className="text-slate-600 font-medium leading-relaxed">{tool.desc}</p>
                </div>
                <Link href={tool.link} className="inline-flex items-center text-indigo-600 font-black uppercase tracking-widest text-xs hover:gap-3 transition-all">
                  Launch Module <ArrowUpRight className="ml-2 w-4 h-4" />
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Unified Footer */}
      <footer className="py-24 border-t border-white/20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-16 pb-16 border-b border-white/10">
            <div className="space-y-6">
              <span className="text-3xl font-headline font-black text-slate-900 tracking-tighter">EduHub</span>
              <p className="text-slate-600 font-medium leading-relaxed">Telangana’s leading strategic platform for technical institution discovery and application tracking.</p>
            </div>
            <div>
              <h4 className="text-slate-900 font-bold uppercase text-xs tracking-widest mb-8">Intelligence</h4>
              <ul className="space-y-4 text-sm font-bold text-slate-500">
                <li><Link href="/tools" className="hover:text-indigo-600 transition-colors">Rank Predictor</Link></li>
                <li><Link href="/compare" className="hover:text-indigo-600 transition-colors">ROI Yields</Link></li>
                <li><Link href="/explore" className="hover:text-indigo-600 transition-colors">Official Benchmarks</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-slate-900 font-bold uppercase text-xs tracking-widest mb-8">Community</h4>
              <ul className="space-y-4 text-sm font-bold text-slate-500">
                <li><Link href="/community" className="hover:text-indigo-600 transition-colors">Peer Hub</Link></li>
                <li><Link href="/dashboard" className="hover:text-indigo-600 transition-colors">Command Center</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-slate-900 font-bold uppercase text-xs tracking-widest mb-8">Support</h4>
              <ul className="space-y-4 text-sm font-bold text-slate-500">
                <li><Link href="#" className="hover:text-indigo-600 transition-colors">Admission Timeline</Link></li>
                <li><Link href="#" className="hover:text-indigo-600 transition-colors">Counselling Alerts</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-8 text-xs font-bold text-slate-500">
            <p>© {new Date().getFullYear()} TelanganaEduHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}