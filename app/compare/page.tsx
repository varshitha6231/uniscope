"use client";

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { COLLEGES, College } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Check, Plus, X, ArrowLeftRight, TrendingUp, DollarSign, Award, GraduationCap } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

export default function ComparePage() {
  const [selectedIds, setSelectedIds] = useState<string[]>(['1', '2']);

  const selectedColleges = COLLEGES.filter(c => selectedIds.includes(c.id));

  const removeCollege = (id: string) => {
    setSelectedIds(prev => prev.filter(item => item !== id));
  };

  const addCollege = (id: string) => {
    if (selectedIds.length >= 4) return;
    if (!selectedIds.includes(id)) {
      setSelectedIds(prev => [...prev, id]);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
                <ArrowLeftRight className="w-8 h-8 text-primary" /> Comparison Matrix
              </h1>
              <p className="text-slate-600">Compare up to 4 institutions side-by-side to find your best fit.</p>
            </div>
            
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {COLLEGES.map(c => (
                <button
                  key={c.id}
                  onClick={() => selectedIds.includes(c.id) ? removeCollege(c.id) : addCollege(c.id)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                    selectedIds.includes(c.id) 
                    ? 'bg-primary text-white border-primary shadow-md' 
                    : 'bg-white text-slate-600 border-slate-200 hover:border-primary'
                  }`}
                >
                  {selectedIds.includes(c.id) ? <Check className="w-3 h-3 inline mr-1" /> : <Plus className="w-3 h-3 inline mr-1" />}
                  {c.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="w-[200px] py-10 px-8 text-xs font-bold uppercase tracking-widest text-slate-400">Features</TableHead>
                  {selectedColleges.map(c => (
                    <TableHead key={c.id} className="min-w-[200px] py-10 px-6">
                      <div className="space-y-4 relative">
                        <button 
                          onClick={() => removeCollege(c.id)}
                          className="absolute -top-6 -right-2 text-slate-400 hover:text-destructive"
                        >
                          <X className="w-4 h-4" />
                        </button>
                        <div className="relative w-16 h-16 mx-auto rounded-2xl overflow-hidden shadow-md">
                          <Image src={c.image} alt={c.name} fill className="object-cover" />
                        </div>
                        <div className="text-center space-y-1">
                          <div className="font-headline font-bold text-slate-900 leading-tight h-10 flex items-center justify-center">{c.name}</div>
                          <div className="text-[10px] text-muted-foreground font-bold uppercase">{c.location}</div>
                        </div>
                      </div>
                    </TableHead>
                  ))}
                  {Array.from({ length: Math.max(0, 4 - selectedColleges.length) }).map((_, i) => (
                    <TableHead key={`empty-${i}`} className="min-w-[200px] text-center opacity-20 py-10">
                      <div className="w-16 h-16 mx-auto rounded-2xl border-2 border-dashed flex items-center justify-center">
                        <Plus className="w-6 h-6" />
                      </div>
                      <div className="mt-4 text-xs font-bold uppercase tracking-widest">Add College</div>
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { label: 'Institution Type', key: 'type', icon: Award },
                  { label: 'Global Rank', key: 'rank', icon: GraduationCap },
                  { label: 'Annual Fees', key: 'fees', icon: DollarSign, format: (v: number) => `$${(v/1000).toFixed(0)}k` },
                  { label: 'Avg. Placement', key: 'avgPlacement', icon: TrendingUp, format: (v: number) => `$${(v/1000).toFixed(0)}k` },
                  { label: 'Return on Investment (ROI)', key: 'roi', icon: ArrowLeftRight, format: (v: number) => `${v.toFixed(2)}x` },
                  { label: 'Application Deadline', key: 'deadline', icon: Check, format: (v: string) => new Date(v).toLocaleDateString() },
                ].map((row, idx) => (
                  <TableRow key={idx} className="hover:bg-slate-50/50">
                    <TableCell className="font-bold py-6 px-8 text-sm text-slate-700">
                      <div className="flex items-center gap-2">
                        <row.icon className="w-4 h-4 text-primary/60" />
                        {row.label}
                      </div>
                    </TableCell>
                    {selectedColleges.map(c => (
                      <TableCell key={c.id} className="text-center py-6 px-6 font-medium text-slate-900">
                        {row.format ? row.format((c as any)[row.key]) : (c as any)[row.key]}
                      </TableCell>
                    ))}
                    {Array.from({ length: 4 - selectedColleges.length }).map((_, i) => (
                      <TableCell key={`empty-val-${i}`} />
                    ))}
                  </TableRow>
                ))}
                <TableRow>
                  <TableCell className="font-bold py-6 px-8 text-sm text-slate-700">Available Courses</TableCell>
                  {selectedColleges.map(c => (
                    <TableCell key={c.id} className="py-6 px-6">
                      <div className="flex flex-wrap justify-center gap-1.5">
                        {c.courses.map(course => (
                          <Badge key={course} variant="secondary" className="text-[10px] bg-slate-100">{course}</Badge>
                        ))}
                      </div>
                    </TableCell>
                  ))}
                   {Array.from({ length: 4 - selectedColleges.length }).map((_, i) => (
                      <TableCell key={`empty-courses-${i}`} />
                    ))}
                </TableRow>
                <TableRow>
                  <TableCell className="py-10 px-8" />
                  {selectedColleges.map(c => (
                    <TableCell key={c.id} className="text-center py-10 px-6">
                      <Button className="w-full font-bold shadow-lg shadow-primary/20">Apply Now</Button>
                    </TableCell>
                  ))}
                  {Array.from({ length: 4 - selectedColleges.length }).map((_, i) => (
                    <TableCell key={`empty-cta-${i}`} />
                  ))}
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>
      </main>
    </div>
  );
}