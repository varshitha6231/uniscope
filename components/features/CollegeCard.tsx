"use client";

import Link from 'next/link';
import { MapPin, TrendingUp, Heart, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { College } from '@/lib/data';
import { useState } from 'react';
import { toast } from '@/hooks/use-toast';

interface CollegeCardProps {
  college: College;
}

export function CollegeCard({ college }: CollegeCardProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsBookmarked(!isBookmarked);
    toast({ 
      title: isBookmarked ? "Removed" : "Saved", 
      description: `${college.name} updated in bookmarks.`,
      variant: "default" 
    });
  };

  return (
    <Card className="group overflow-hidden border-none shadow-sm hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-md rounded-[2.5rem] relative">
      <CardHeader className="p-0 relative h-44 bg-slate-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 to-slate-900/40" />
        <span className="text-5xl font-black text-white/10 tracking-tighter z-10 transition-transform group-hover:scale-110 duration-700">{college.initials}</span>
        
        <div className="absolute top-6 left-6 flex gap-2 z-20">
          <Badge className="bg-white/10 backdrop-blur-md text-white border-white/20 font-black rounded-lg px-3 py-1 text-[9px] uppercase tracking-widest shadow-sm">
            Rank #{college.rank}
          </Badge>
        </div>

        <button 
          onClick={handleBookmark}
          className={`absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center transition-all z-20 ${isBookmarked ? 'bg-rose-500 text-white shadow-lg' : 'bg-white/10 backdrop-blur-md text-white hover:bg-white hover:text-rose-500 border border-white/20'}`}
        >
          <Heart className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
        </button>
      </CardHeader>

      <CardContent className="p-8 space-y-6">
        <h3 className="text-xl font-headline font-black leading-tight text-slate-900 group-hover:text-primary transition-colors line-clamp-2 min-h-[3rem]">
          {college.name}
        </h3>
        
        <div className="flex items-center gap-2 text-[9px] uppercase tracking-widest font-black text-slate-400">
          <MapPin className="w-3.5 h-3.5 text-indigo-600" /> {college.city}
        </div>

        <div className="grid grid-cols-2 gap-4 p-6 bg-slate-50/50 rounded-2xl border border-white">
          <div className="space-y-1">
            <span className="text-[8px] uppercase font-black text-slate-400 tracking-widest">Avg Package</span>
            <div className="text-sm font-black text-slate-900">₹{(college.avgPlacement / 100000).toFixed(1)} LPA</div>
          </div>
          <div className="space-y-1 border-l border-slate-200 pl-4">
            <span className="text-[8px] uppercase font-black text-slate-400 tracking-widest">ROI Yield</span>
            <div className="text-sm font-black text-emerald-600 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> {college.roi}x
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {college.courses.slice(0, 3).map(course => (
            <Badge key={course} variant="outline" className="text-[8px] border-slate-100 text-slate-500 font-black px-2 py-1 bg-white">{course}</Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="p-8 pt-0">
        <Link href={`/explore/${college.id}`} className="w-full">
          <Button className="w-full h-14 bg-slate-900 hover:bg-primary text-white font-black rounded-2xl transition-all shadow-xl group/btn">
            Analyze Unit
            <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}