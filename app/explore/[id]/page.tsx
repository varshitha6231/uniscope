"use client";

import { useParams, useRouter } from 'next/navigation';
import { COLLEGES, College } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  MapPin, 
  Award, 
  TrendingUp, 
  DollarSign, 
  ShieldCheck, 
  GraduationCap, 
  Building2, 
  Users, 
  Clock,
  ArrowLeft,
  CheckCircle2,
  Trophy,
  ArrowRight,
  Activity,
  Zap
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { useEffect, useState } from 'react';

export default function CollegeDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [college, setCollege] = useState<College | null>(null);

  useEffect(() => {
    const found = COLLEGES.find(c => c.id === id);
    if (found) setCollege(found);
  }, [id]);

  const handleApply = () => {
    toast({ 
      title: "Strategic Simulation", 
      description: `Application initiated for ${college?.name}. Check your Command Center for status.`,
      variant: "default"
    });
    router.push('/dashboard');
  };

  if (!college) return null;

  return (
    <div className="flex flex-col min-h-screen bg-transparent">
      <main className="flex-1 pb-20">
        <div className="relative pt-12 pb-16 bg-slate-900 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 to-slate-900" />
          
          <div className="container mx-auto px-4 relative z-10">
            <Button variant="ghost" className="w-fit mb-8 gap-2 font-black text-white hover:bg-white/10" onClick={() => router.back()}>
              <ArrowLeft className="w-4 h-4" /> Directory Matrix
            </Button>
            
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="space-y-6">
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-indigo-600 font-black px-4 py-1 border-none">State Rank #{college.rank}</Badge>
                  <Badge variant="outline" className="border-white/20 text-white bg-white/5 backdrop-blur-md font-black px-4 py-1">{college.type}</Badge>
                </div>
                <h1 className="text-4xl md:text-5xl font-headline font-black tracking-tighter text-white leading-tight">
                  {college.name}
                </h1>
                <div className="flex flex-wrap items-center gap-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-indigo-400" /> {college.city}</span>
                  <span className="flex items-center gap-2"><Award className="w-4 h-4 text-indigo-400" /> {college.affiliation}</span>
                  <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-indigo-400" /> NAAC {college.naac}</span>
                </div>
              </div>
              <Button size="lg" className="h-16 px-10 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 shadow-2xl font-black text-lg" onClick={handleApply}>
                Initiate Application
              </Button>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-16">
              <section className="space-y-6">
                <h2 className="text-3xl font-headline font-black text-slate-900 tracking-tighter">
                  Institutional Intelligence
                </h2>
                <p className="text-xl text-slate-500 leading-relaxed font-medium">{college.description}</p>
                <div className="p-8 bg-white/60 backdrop-blur-md rounded-[2.5rem] border border-white flex items-center gap-6">
                  <Zap className="w-8 h-8 text-indigo-600" />
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Strategic Focus</p>
                    <p className="text-lg font-black text-slate-900">{college.knownFor}</p>
                  </div>
                </div>
              </section>

              <section className="grid sm:grid-cols-3 gap-6">
                {[
                  { label: 'Annual Fees', val: `₹${(college.fees / 1000).toFixed(0)}k`, icon: DollarSign, color: 'text-indigo-600' },
                  { label: 'Avg Package', val: `₹${(college.avgPlacement / 100000).toFixed(1)} LPA`, icon: TrendingUp, color: 'text-emerald-600' },
                  { label: 'Highest Offer', val: `₹${(college.highestPackage / 100000).toFixed(0)} LPA`, icon: Trophy, color: 'text-amber-500' }
                ].map((stat, i) => (
                  <Card key={i} className="p-8 border-none shadow-sm bg-white/80 rounded-[2rem] space-y-4">
                    <stat.icon className={`w-8 h-8 ${stat.color}`} />
                    <div className="space-y-1">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{stat.label}</p>
                      <p className="text-2xl font-black text-slate-900">{stat.val}</p>
                    </div>
                  </Card>
                ))}
              </section>

              <section className="space-y-8">
                <h3 className="text-2xl font-headline font-black">Specialization Matrix</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {college.courses.map(course => (
                    <div key={course} className="flex items-center justify-between p-8 bg-white/80 border border-white rounded-[2rem] group hover:bg-slate-900 hover:text-white transition-all">
                      <span className="font-black tracking-tight">{course} Specialization</span>
                      <ArrowRight className="w-4 h-4 opacity-30 group-hover:opacity-100" />
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="space-y-8">
              <Card className="rounded-[2.5rem] border-none shadow-2xl overflow-hidden sticky top-24 bg-white/80 backdrop-blur-xl">
                <CardHeader className="bg-slate-900 text-white p-8">
                  <CardTitle className="text-xl font-bold">Admission Parameters</CardTitle>
                  <p className="text-xs font-black uppercase tracking-widest text-slate-400">Historical Benchmarks</p>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                  <div className="space-y-6">
                    {[
                      { label: 'OC Cutoff', val: college.cutoffOC },
                      { label: 'BC Cutoff', val: college.cutoffBC },
                      { label: 'SC/ST Cutoff', val: college.cutoffSC }
                    ].map(cut => (
                      <div key={cut.label} className="flex justify-between items-center pb-4 border-b border-slate-100">
                        <span className="font-bold text-slate-500 text-sm">{cut.label}</span>
                        <span className="font-black text-slate-900">{cut.val}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="p-6 bg-slate-50 rounded-2xl space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Phase 1 Deadline</p>
                    <p className="text-sm font-black text-slate-900">{new Date(college.deadline).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</p>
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