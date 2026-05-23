"use client";

import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Building2, 
  MessageSquare, 
  TrendingUp, 
  AlertCircle, 
  Plus, 
  Settings,
  MoreVertical,
  CheckCircle2,
  XCircle,
  BarChart3,
  Search
} from 'lucide-react';
import { useCollection, useFirestore } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/firestore/use-memo-firebase';
import { useState, useEffect } from 'react';

export default function AdminDashboard() {
  const [mounted, setMounted] = useState(false);
  const firestore = useFirestore();

  useEffect(() => { setMounted(true); }, []);

  const postsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'posts'), orderBy('timestamp', 'desc'), limit(10));
  }, [firestore]);

  const { data: recentPosts } = useCollection(postsQuery);

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <main className="container mx-auto px-4 py-12 space-y-12">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-headline font-black text-slate-900 tracking-tight">Command Center</h1>
            <p className="text-slate-500 font-medium">Platform-wide management and real-time intelligence monitoring.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="rounded-xl font-bold gap-2">
              <Settings className="w-4 h-4" /> System Config
            </Button>
            <Button className="rounded-xl bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-100 font-bold gap-2">
              <Plus className="w-4 h-4" /> Add Institution
            </Button>
          </div>
        </header>

        {/* Global KPIs */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Active Students', value: '12,482', change: '+12%', icon: Users, color: 'text-indigo-600' },
            { label: 'Verified Colleges', value: '214', change: 'Live', icon: Building2, color: 'text-emerald-600' },
            { label: 'Pending Reviews', value: '45', change: 'Needs Action', icon: MessageSquare, color: 'text-amber-500' },
            { label: 'Revenue ROI', value: '8.4x', change: 'Growth', icon: BarChart3, color: 'text-purple-600' }
          ].map((stat, i) => (
            <Card key={i} className="p-6 border-none shadow-sm rounded-3xl space-y-4">
              <div className="flex justify-between items-start">
                <div className={`w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <Badge variant="secondary" className="font-bold text-[10px] rounded-lg">{stat.change}</Badge>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-black uppercase tracking-widest text-slate-400">{stat.label}</p>
                <p className="text-3xl font-black text-slate-900">{stat.value}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Moderation Queue */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-none shadow-sm rounded-[2.5rem] overflow-hidden">
              <CardHeader className="p-8 border-b border-slate-50">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-xl">Content Moderation Feed</CardTitle>
                  <Button variant="ghost" size="sm" className="font-bold text-indigo-600">View All</Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                {recentPosts && recentPosts.length > 0 ? (
                  <div className="divide-y divide-slate-50">
                    {recentPosts.map((post: any) => (
                      <div key={post.id} className="p-6 flex items-start justify-between hover:bg-slate-50 transition-colors">
                        <div className="flex gap-4">
                          <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center font-bold text-indigo-600 shrink-0">
                            {post.userName?.[0]}
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm font-bold text-slate-900">{post.userName}</p>
                            <p className="text-sm text-slate-500 line-clamp-2">{post.content}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="icon" className="text-emerald-500 rounded-lg hover:bg-emerald-50"><CheckCircle2 className="w-5 h-5" /></Button>
                          <Button variant="ghost" size="icon" className="text-rose-500 rounded-lg hover:bg-rose-50"><XCircle className="w-5 h-5" /></Button>
                          <Button variant="ghost" size="icon" className="text-slate-300 rounded-lg"><MoreVertical className="w-4 h-4" /></Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-20 text-center text-slate-300 font-bold uppercase tracking-widest text-xs">
                    Clear Queue
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* System Alerts */}
          <div className="space-y-8">
            <Card className="border-none shadow-sm rounded-[2.5rem] overflow-hidden bg-slate-900 text-white">
              <CardHeader className="p-8 pb-4">
                <CardTitle className="text-xl flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-500" /> System Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0 space-y-6">
                {[
                  { msg: 'TS EAMCET Data Sync Delayed', type: 'critical' },
                  { msg: 'New Institution Onboarding (Mahindra U)', type: 'info' },
                  { msg: 'High Traffic on Predictor Engine', type: 'warning' }
                ].map((alert, i) => (
                  <div key={i} className="flex gap-4 items-start p-4 bg-white/5 rounded-2xl border border-white/10">
                    <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${alert.type === 'critical' ? 'bg-rose-500' : (alert.type === 'warning' ? 'bg-amber-500' : 'bg-blue-500')}`} />
                    <p className="text-sm font-medium leading-relaxed">{alert.msg}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm rounded-[2.5rem] p-8 space-y-6 bg-white">
              <div className="space-y-2">
                <h4 className="font-headline font-bold text-xl">Institution Outreach</h4>
                <p className="text-sm text-slate-500">Contact leads for premium college listings.</p>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input placeholder="Search Leads..." className="w-full h-12 pl-10 rounded-xl bg-slate-50 border-none text-sm font-medium" />
              </div>
              <Button className="w-full h-12 rounded-xl font-bold bg-indigo-50 text-indigo-600 hover:bg-indigo-100">Open Lead Manager</Button>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}