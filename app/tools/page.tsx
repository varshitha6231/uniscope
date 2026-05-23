"use client";

import { useState, useEffect, Suspense } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  LineChart, 
  Target, 
  BrainCircuit, 
  Loader2, 
  ArrowRight, 
  Sparkles, 
  Trophy, 
  MapPin, 
  ChevronRight,
  Calculator,
  User,
  GraduationCap
} from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { COLLEGES, CATEGORIES, College, DISTRICTS, BRANCHES } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

function ToolsContent() {
  const searchParams = useSearchParams();
  const defaultTab = searchParams.get('tab') || 'predictor';
  const [loading, setLoading] = useState(false);
  const [rankResults, setRankResults] = useState<{ dream: College[], moderate: College[], safe: College[] } | null>(null);
  const [mounted, setMounted] = useState(false);

  // Predictor Inputs
  const [rank, setRank] = useState('');
  const [category, setCategory] = useState('OC');
  const [gender, setGender] = useState('Male');
  const [branchPref, setBranchPref] = useState('CSE');
  const [districtPref, setDistrictPref] = useState('Hyderabad');

  useEffect(() => { setMounted(true); }, []);

  const handlePredictorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Strategic Simulation Allotment Logic
    setTimeout(() => {
      const rankNum = parseInt(rank);
      const categoryKey = category === 'OC' ? 'cutoffOC' : (category.startsWith('BC') ? 'cutoffBC' : 'cutoffSC');
      
      // Filter by gender (GNITS is women only)
      const genderFiltered = COLLEGES.filter(c => {
        if (gender === 'Male' && c.name.includes('Women')) return false;
        return true;
      });

      const results = {
        dream: genderFiltered.filter(c => rankNum > (c as any)[categoryKey] * 0.7 && rankNum <= (c as any)[categoryKey] * 1.05 && c.courses.includes(branchPref)),
        moderate: genderFiltered.filter(c => rankNum > (c as any)[categoryKey] * 1.05 && rankNum <= (c as any)[categoryKey] * 1.4 && c.courses.includes(branchPref)),
        safe: genderFiltered.filter(c => rankNum > (c as any)[categoryKey] * 1.4)
      };
      
      setRankResults(results);
      setLoading(false);
    }, 1200);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-transparent pb-24">
      <main className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="space-y-4 mb-16 animate-in fade-in slide-in-from-top-6 duration-700">
          <div className="flex items-center gap-2 text-primary">
            <div className="w-10 h-10 rounded-xl bg-white/50 backdrop-blur-sm flex items-center justify-center border border-white">
              <Sparkles className="w-5 h-5 text-indigo-600" />
            </div>
            <span className="text-xs font-black uppercase tracking-[0.3em] text-indigo-600">Strategy Lab 2.0</span>
          </div>
          <h1 className="text-5xl font-headline font-black tracking-tight text-slate-900 leading-tight">Strategic <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Allotment Engine.</span></h1>
          <p className="text-slate-600 font-medium text-lg max-w-2xl">Use official TS EAMCET historical data shifts to predict your probability with precision.</p>
        </div>

        <Tabs defaultValue={defaultTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 h-16 bg-white/40 backdrop-blur-xl p-1.5 rounded-2xl border border-white shadow-sm">
            <TabsTrigger value="predictor" className="rounded-xl gap-2 text-sm font-black data-[state=active]:bg-slate-900 data-[state=active]:text-white transition-all">
              <Target className="w-4 h-4" /> Allotment Predictor
            </TabsTrigger>
            <TabsTrigger value="roi" className="rounded-xl gap-2 text-sm font-black data-[state=active]:bg-slate-900 data-[state=active]:text-white transition-all">
              <Calculator className="w-4 h-4" /> ROI Analyzer
            </TabsTrigger>
            <TabsTrigger value="path" className="rounded-xl gap-2 text-sm font-black data-[state=active]:bg-slate-900 data-[state=active]:text-white transition-all">
              <BrainCircuit className="w-4 h-4" /> Strategic Path
            </TabsTrigger>
          </TabsList>

          <div className="mt-12 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-6">
              <TabsContent value="predictor" className="mt-0">
                <Card className="rounded-[2.5rem] border-none shadow-2xl p-2 bg-white/60 backdrop-blur-xl border border-white/50 overflow-hidden">
                  <div className="p-8 space-y-8">
                    <div className="space-y-1">
                      <CardTitle className="text-2xl font-black">Strategic Parameters</CardTitle>
                      <CardDescription className="font-black text-slate-400 uppercase text-[10px] tracking-widest">TS EAMCET 2025 Allotment</CardDescription>
                    </div>

                    <form onSubmit={handlePredictorSubmit} className="space-y-6">
                      <div className="space-y-3">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Exam Rank (General/All India)</Label>
                        <Input 
                          type="number" 
                          placeholder="e.g. 14500" 
                          className="h-14 rounded-2xl bg-white/50 border-white text-lg font-bold focus-visible:ring-primary/20"
                          value={rank}
                          onChange={e => setRank(e.target.value)}
                          required 
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Category</Label>
                          <select className="w-full h-14 rounded-2xl bg-white/50 border border-white px-4 font-bold outline-none focus:ring-2 focus:ring-primary/20 appearance-none shadow-sm" value={category} onChange={e => setCategory(e.target.value)}>
                            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                          </select>
                        </div>
                        <div className="space-y-3">
                          <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Gender</Label>
                          <select className="w-full h-14 rounded-2xl bg-white/50 border border-white px-4 font-bold outline-none focus:ring-2 focus:ring-primary/20 appearance-none shadow-sm" value={gender} onChange={e => setGender(e.target.value)}>
                            <option>Male</option>
                            <option>Female</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Branch Preference</Label>
                        <select className="w-full h-14 rounded-2xl bg-white/50 border border-white px-4 font-bold outline-none focus:ring-2 focus:ring-primary/20 appearance-none shadow-sm" value={branchPref} onChange={e => setBranchPref(e.target.value)}>
                          {BRANCHES.map(b => <option key={b}>{b}</option>)}
                        </select>
                      </div>

                      <div className="space-y-3">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Preferred District</Label>
                        <select className="w-full h-14 rounded-2xl bg-white/50 border border-white px-4 font-bold outline-none focus:ring-2 focus:ring-primary/20 appearance-none shadow-sm" value={districtPref} onChange={e => setDistrictPref(e.target.value)}>
                          {DISTRICTS.map(d => <option key={d}>{d}</option>)}
                        </select>
                      </div>

                      <Button type="submit" className="w-full h-16 rounded-2xl font-black bg-slate-900 hover:bg-slate-800 shadow-2xl text-lg transition-all active:scale-[0.98]" disabled={loading}>
                        {loading ? <Loader2 className="animate-spin mr-2" /> : "Simulate Allotment"}
                      </Button>
                    </form>
                  </div>
                </Card>
              </TabsContent>
            </div>

            <div className="lg:col-span-8">
              {rankResults ? (
                <div className="space-y-12 animate-in fade-in slide-in-from-bottom-10 duration-700">
                  <div className="flex items-center justify-between px-2">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Strategic matches found</h4>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => setRankResults(null)} className="font-black text-rose-500 uppercase tracking-widest text-[10px] hover:bg-white">Reset Engine</Button>
                  </div>
                  
                  {['dream', 'moderate', 'safe'].map((tier) => (
                    <div key={tier} className="space-y-6">
                      <div className="flex items-center gap-4">
                        <Badge className={`px-4 py-2 rounded-full font-black uppercase tracking-widest text-[9px] border-none ${
                          tier === 'dream' ? 'bg-amber-100 text-amber-700' : 
                          tier === 'moderate' ? 'bg-indigo-100 text-indigo-700' : 'bg-emerald-100 text-emerald-700'
                        }`}>
                          {tier} MATCHES
                        </Badge>
                        <div className="flex-1 h-px bg-white/30" />
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                          {tier === 'dream' ? 'Probability: < 25%' : tier === 'moderate' ? 'Probability: ~ 60%' : 'Probability: > 90%'}
                        </span>
                      </div>
                      
                      {rankResults[tier as keyof typeof rankResults].length > 0 ? (
                        <div className="grid md:grid-cols-2 gap-6">
                          {rankResults[tier as keyof typeof rankResults].map((college: College) => (
                            <Card key={college.id} className="rounded-[2.5rem] border border-white p-8 hover:shadow-2xl transition-all group bg-white/60 backdrop-blur-xl relative overflow-hidden">
                              <div className="relative z-10 space-y-6">
                                <div className="flex justify-between items-start">
                                  <div className="space-y-1">
                                    <h5 className="text-lg font-headline font-black leading-tight text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">{college.name}</h5>
                                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                      <MapPin className="w-3 h-3 text-indigo-600" /> {college.city}
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-1.5 text-emerald-600 font-black text-[10px] bg-white px-3 py-1 rounded-xl shadow-sm uppercase tracking-widest">
                                    <Trophy className="w-3 h-3" /> {college.naac}
                                  </div>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-4 py-6 border-y border-white">
                                  <div className="space-y-1">
                                    <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Avg Package</div>
                                    <div className="text-sm font-black text-slate-800">₹{(college.avgPlacement / 100000).toFixed(1)} LPA</div>
                                  </div>
                                  <div className="space-y-1 border-l border-white pl-4">
                                    <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest">ROI Yield</div>
                                    <div className="text-sm font-black text-indigo-600">{college.roi}x</div>
                                  </div>
                                </div>

                                <Link href={`/explore/${college.id}`}>
                                  <Button variant="ghost" className="w-full font-black text-[10px] uppercase tracking-widest gap-2 hover:bg-slate-900 hover:text-white rounded-xl transition-all h-12 shadow-sm border border-white bg-white/20">
                                    Analyze Institution <ChevronRight className="w-3 h-3" />
                                  </Button>
                                </Link>
                              </div>
                              <div className={`absolute bottom-0 left-0 h-1 transition-all ${
                                tier === 'dream' ? 'bg-amber-400 w-1/4' : tier === 'moderate' ? 'bg-indigo-400 w-2/3' : 'bg-emerald-400 w-full'
                              }`} />
                            </Card>
                          ))}
                        </div>
                      ) : (
                        <div className="py-16 text-center border-2 border-dashed border-white rounded-[2.5rem] text-slate-400 font-black uppercase text-[10px] tracking-[0.3em] bg-white/20">
                          No matches in this tier
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-full min-h-[600px] flex flex-col items-center justify-center text-center p-16 space-y-10 rounded-[3rem] border-2 border-dashed border-white bg-white/30 backdrop-blur-sm animate-in fade-in zoom-in-95 duration-1000">
                  <div className="w-28 h-24 relative">
                    <div className="absolute inset-0 bg-indigo-600/10 rounded-full blur-3xl animate-pulse" />
                    <LineChart className="w-24 h-24 text-slate-300 relative z-10" />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-3xl font-headline font-black text-slate-900 tracking-tight">Awaiting Simulation Sync.</h3>
                    <p className="text-slate-500 max-w-sm mx-auto font-medium text-lg leading-relaxed">
                      Enter your TS EAMCET parameters on the left to activate the allotment probability engine.
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Badge variant="outline" className="py-2 px-4 rounded-full border-white bg-white/50 text-slate-400 font-black uppercase tracking-widest text-[9px]">Verified Cutoffs</Badge>
                    <Badge variant="outline" className="py-2 px-4 rounded-full border-white bg-white/50 text-slate-400 font-black uppercase tracking-widest text-[9px]">State Quota Algorithm</Badge>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Tabs>
      </main>
    </div>
  );
}

export default function ToolsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 rounded-full border-4 border-indigo-600/10 border-t-indigo-600 animate-spin" />
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Loading Strategy Lab...</p>
      </div>
    }>
      <ToolsContent />
    </Suspense>
  );
}
