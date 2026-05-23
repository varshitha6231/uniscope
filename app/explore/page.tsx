"use client";

import { useState, useMemo, useEffect, Suspense } from 'react';
import { CollegeCard } from '@/components/features/CollegeCard';
import { COLLEGES, DISTRICTS, BRANCHES } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Search, Filter, SlidersHorizontal, Sparkles } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function ExploreContent() {
  const params = useSearchParams();
  const initialQ = params?.get('q') || '';
  
  const [search, setSearch] = useState(initialQ);
  const [selectedDistricts, setSelectedDistricts] = useState<string[]>([]);
  const [selectedBranches, setSelectedBranches] = useState<string[]>([]);
  const [feeRange, setFeeRange] = useState([20000, 500000]);
  const [sortBy, setSortBy] = useState('rank');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Sync search input with URL params
  useEffect(() => {
    if (initialQ) {
      setSearch(initialQ);
    }
  }, [initialQ]);

  const filteredColleges = useMemo(() => {
    return COLLEGES.filter(c => {
      const q = search.toLowerCase();
      const matchesSearch = !search || 
                           c.name.toLowerCase().includes(q) || 
                           c.city.toLowerCase().includes(q) ||
                           c.courses.some(course => course.toLowerCase().includes(q)) ||
                           c.knownFor.toLowerCase().includes(q) ||
                           c.initials.toLowerCase().includes(q);
      
      const matchesDistrict = selectedDistricts.length === 0 || selectedDistricts.includes(c.district);
      const matchesBranch = selectedBranches.length === 0 || c.courses.some(b => selectedBranches.includes(b));
      const matchesFees = c.fees >= feeRange[0] && c.fees <= feeRange[1];
      
      return matchesSearch && matchesDistrict && matchesBranch && matchesFees;
    }).sort((a, b) => {
      if (sortBy === 'fees') return a.fees - b.fees;
      if (sortBy === 'roi') return b.roi - a.roi;
      if (sortBy === 'package') return b.avgPlacement - a.avgPlacement;
      if (sortBy === 'rating') return b.rating - a.rating;
      return a.rank - b.rank;
    });
  }, [search, selectedDistricts, selectedBranches, feeRange, sortBy]);

  if (!mounted) return null;

  return (
    <div className="min-h-screen animate-framer-in">
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Advanced Strategic Sidebar */}
          <aside className="w-full lg:w-80 shrink-0 space-y-6">
            <div className="bg-white/60 backdrop-blur-xl p-8 rounded-[2.5rem] shadow-xl border border-white sticky top-24">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-2 text-slate-400">
                  <Filter className="w-4 h-4 text-primary" /> Matrix Filters
                </h3>
                <button 
                  onClick={() => {
                    setSearch('');
                    setSelectedDistricts([]);
                    setSelectedBranches([]);
                    setFeeRange([20000, 500000]);
                  }}
                  className="text-[10px] font-black uppercase tracking-widest text-rose-500 hover:text-rose-600 transition-colors"
                >
                  Clear All
                </button>
              </div>

              <div className="space-y-10">
                {/* Regional Quota */}
                <div className="space-y-4">
                  <Label className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Regional Quota</Label>
                  <div className="grid grid-cols-1 gap-3 max-h-48 overflow-y-auto pr-2">
                    {DISTRICTS.map(dist => (
                      <div key={dist} className="flex items-center space-x-3 group">
                        <Checkbox 
                          id={`dist-${dist}`} 
                          checked={selectedDistricts.includes(dist)}
                          onCheckedChange={(checked) => {
                            setSelectedDistricts(prev => checked ? [...prev, dist] : prev.filter(d => d !== dist));
                          }}
                        />
                        <label htmlFor={`dist-${dist}`} className="text-sm font-bold text-slate-600 cursor-pointer group-hover:text-primary transition-colors">
                          {dist}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Branch Preference */}
                <div className="space-y-4">
                  <Label className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Specialization Path</Label>
                  <div className="grid grid-cols-1 gap-3 max-h-48 overflow-y-auto pr-2">
                    {BRANCHES.map(branch => (
                      <div key={branch} className="flex items-center space-x-3 group">
                        <Checkbox 
                          id={`branch-${branch}`} 
                          checked={selectedBranches.includes(branch)}
                          onCheckedChange={(checked) => {
                            setSelectedBranches(prev => checked ? [...prev, branch] : prev.filter(b => b !== branch));
                          }}
                        />
                        <label htmlFor={`branch-${branch}`} className="text-sm font-bold text-slate-600 cursor-pointer group-hover:text-primary transition-colors">
                          {branch}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Fees Range Slider */}
                <div className="space-y-6">
                  <Label className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Budget Yield (₹)</Label>
                  <Slider 
                    value={feeRange}
                    min={20000}
                    max={500000}
                    step={5000}
                    onValueChange={setFeeRange}
                    className="my-6"
                  />
                  <div className="flex justify-between text-[10px] font-black text-primary bg-primary/5 p-4 rounded-2xl border border-primary/10">
                    <span>₹{(feeRange[0]/1000).toFixed(0)}k</span>
                    <span className="text-slate-300 tracking-widest">TO</span>
                    <span>₹{(feeRange[1]/1000).toFixed(0)}k</span>
                  </div>
                </div>

                {/* Strategy Lab CTA */}
                <div className="bg-slate-900 rounded-[2rem] p-8 text-white space-y-6 shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-primary/20 rounded-full -mr-12 -mt-12 blur-2xl" />
                  <Sparkles className="w-10 h-10 text-indigo-400" />
                  <div className="space-y-2">
                    <h4 className="font-headline font-bold text-xl leading-tight">Predict Allotment</h4>
                    <p className="text-xs text-slate-400 font-medium leading-relaxed">Calculate your chance at these colleges based on historical cutoffs.</p>
                  </div>
                  <Button size="sm" className="w-full bg-white text-slate-900 hover:bg-slate-100 font-black rounded-xl h-12" asChild>
                    <Link href="/tools?tab=predictor">Activate Engine</Link>
                  </Button>
                </div>
              </div>
            </div>
          </aside>

          {/* Institutional Listings */}
          <section className="flex-1 space-y-10">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="relative flex-1 group">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-primary transition-colors" />
                <Input 
                  placeholder="Filter by name, branch, or district..." 
                  className="w-full pl-16 h-16 rounded-[2rem] bg-white/60 backdrop-blur-md shadow-xl border-none text-lg font-medium"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full md:w-[260px] h-16 bg-white/60 backdrop-blur-md rounded-[2rem] border-none shadow-xl font-bold text-slate-600 px-8">
                  <SlidersHorizontal className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Sort Parameters" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border-slate-100 shadow-2xl">
                  <SelectItem value="rank" className="font-bold py-3">Official Rank</SelectItem>
                  <SelectItem value="package" className="font-bold py-3">Avg Placement</SelectItem>
                  <SelectItem value="roi" className="font-bold py-3">Best ROI Yield</SelectItem>
                  <SelectItem value="fees" className="font-bold py-3">Lowest Fees</SelectItem>
                  <SelectItem value="rating" className="font-bold py-3">Student Rating</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between px-4">
              <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">
                Matrix Results: <span className="text-primary">{filteredColleges.length}</span> Verified Units
              </h2>
            </div>

            <div className="grid sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredColleges.map((college, i) => (
                <div key={college.id} className="animate-framer-in" style={{ animationDelay: `${i * 50}ms` }}>
                  <CollegeCard college={college} />
                </div>
              ))}
            </div>
            
            {filteredColleges.length === 0 && (
              <div className="py-32 text-center space-y-8 bg-white/40 backdrop-blur-md rounded-[4rem] border-2 border-dashed border-white/50">
                <div className="w-28 h-28 bg-slate-50/50 rounded-full flex items-center justify-center mx-auto">
                  <Search className="w-12 h-12 text-slate-200" />
                </div>
                <div className="space-y-2">
                  <p className="font-black text-3xl text-slate-800 tracking-tighter">No matching units</p>
                  <p className="text-slate-400 font-medium max-w-sm mx-auto text-lg">Try broadening your parameters or resetting the filters.</p>
                </div>
                <Button 
                  variant="link" 
                  className="font-black text-indigo-600 uppercase tracking-widest text-xs h-12 px-10 rounded-2xl bg-indigo-50/50" 
                  onClick={() => {setSearch(''); setFeeRange([20000, 500000]); setSelectedDistricts([]); setSelectedBranches([]);}}
                >
                  Reset Discovery Matrix
                </Button>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="p-20 text-center font-black uppercase tracking-[0.2em] animate-pulse">Initializing Discovery Matrix...</div>}>
      <ExploreContent />
    </Suspense>
  );
}