"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { BookMarked, Timer, ChevronRight, Activity, Zap } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Simulated data for production mode (No Auth required)
  const applications = [
    { id: '1', collegeName: 'Chaitanya Bharathi Institute of Tech', status: 'Under Review', updatedAt: new Date().toISOString() },
    { id: '2', collegeName: 'Vasavi College of Engineering', status: 'Accepted', updatedAt: new Date().toISOString() }
  ];

  const bookmarks = [
    { id: 'iit-h', collegeName: 'IIT Hyderabad' },
    { id: 'vnr-vjiet', collegeName: 'VNR VJIET' }
  ];

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen bg-transparent animate-framer-in">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-6xl mx-auto space-y-8">
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-1">
              <h1 className="text-4xl font-headline font-black tracking-tight">Command Center</h1>
              <p className="text-slate-500 font-medium">Strategic admission overview and institutional tracking.</p>
            </div>
            <div className="flex items-center gap-4 bg-white/60 backdrop-blur-xl p-3 rounded-3xl shadow-sm border border-white/50">
              <div className="px-6 py-1 text-center border-r">
                <div className="text-2xl font-black text-primary">{applications.length}</div>
                <div className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Active Apps</div>
              </div>
              <div className="px-6 py-1 text-center">
                <div className="text-2xl font-black text-emerald-600">1</div>
                <div className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Accepted</div>
              </div>
            </div>
          </header>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-none shadow-sm overflow-hidden rounded-[2rem] bg-white/80 backdrop-blur-md">
                <CardHeader className="p-8 border-b border-slate-50">
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle className="text-xl font-bold">Admission Pipeline</CardTitle>
                      <CardDescription className="font-medium">Lifecycle tracking for active submissions.</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-xl font-bold" asChild>
                      <Link href="/explore">Discover More</Link>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-slate-50">
                    {applications.map((app: any) => (
                      <div key={app.id} className="p-6 flex items-center justify-between hover:bg-slate-50/50 transition-colors group">
                        <div className="flex items-center gap-5">
                          <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-black text-xl shadow-inner">
                            {app.collegeName?.[0]}
                          </div>
                          <div>
                            <h4 className="font-black text-slate-900 leading-tight">{app.collegeName}</h4>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Status: {app.status}</p>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-200 group-hover:text-primary transition-colors" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm rounded-[2rem] overflow-hidden bg-white/80 backdrop-blur-md">
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="text-xl flex items-center gap-2 font-bold">
                    <Timer className="w-6 h-6 text-primary" /> Institutional Deadlines
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0 space-y-6">
                  {[
                    { college: "CBIT Hyderabad", task: "Phase 1 Allotment", days: 4, progress: 90 },
                    { college: "Vasavi College", task: "Document Verification", days: 14, progress: 20 }
                  ].map((item, i) => (
                    <div key={i} className="space-y-3 p-6 bg-slate-50/50 rounded-2xl border border-white">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-black text-slate-700">{item.college}</span>
                        <span className="text-rose-500 font-black uppercase text-[10px] tracking-widest">{item.days} Days Left</span>
                      </div>
                      <Progress value={item.progress} className="h-2" />
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{item.task}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
              <Card className="border-none shadow-xl bg-slate-900 text-white overflow-hidden rounded-[2.5rem] p-8 space-y-8 relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/20 rounded-full blur-3xl -mr-16 -mt-16" />
                <div className="space-y-2">
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Activity className="w-5 h-5 text-indigo-400" /> Readiness Score
                  </CardTitle>
                  <p className="text-xs text-slate-400 font-medium leading-relaxed">AI analysis of your strategic profile.</p>
                </div>
                
                <div className="flex items-center justify-center py-4">
                  <div className="relative w-36 h-36 flex items-center justify-center">
                    <svg className="w-full h-full rotate-[-90deg]">
                      <circle cx="72" cy="72" r="64" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
                      <circle cx="72" cy="72" r="64" fill="transparent" stroke="#6366f1" strokeWidth="12" strokeDasharray="402" strokeDashoffset="80" strokeLinecap="round" />
                    </svg>
                    <span className="absolute text-4xl font-black">82</span>
                  </div>
                </div>
                
                <Button className="w-full bg-white text-slate-900 hover:bg-slate-100 font-black rounded-xl h-12">Analyze Profile</Button>
              </Card>

              <Card className="border-none shadow-sm rounded-[2rem] overflow-hidden bg-white/80 backdrop-blur-md">
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="text-xl flex items-center gap-2 font-bold">
                    <BookMarked className="w-6 h-6 text-primary" /> Bookmarked
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-slate-50">
                    {bookmarks.map((bm: any) => (
                      <Link key={bm.id} href={`/explore/${bm.id}`} className="p-5 flex items-center justify-between group hover:bg-slate-50 transition-colors">
                        <span className="text-sm font-bold text-slate-700 group-hover:text-primary transition-colors">{bm.collegeName}</span>
                        <ChevronRight className="w-4 h-4 text-slate-200 group-hover:text-primary" />
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}