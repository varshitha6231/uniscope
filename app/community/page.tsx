"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { MessageSquare, ThumbsUp, Share2, TrendingUp, Send, Sparkles } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function CommunityPage() {
  const [newPost, setNewPost] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const mockPosts = [
    { id: '1', userName: 'Anjali R.', content: 'Just got the predicted allotment for CBIT! The Strategy Lab says 85% chance for CSE. Anyone else applying there?', timestamp: new Date(), likes: 12 },
    { id: '2', userName: 'Kiran K.', content: 'VNR VJIET or Vasavi for ECE? Looking at the ROI, Vasavi seems better but VNR campus is top-tier.', timestamp: new Date(), likes: 8 }
  ];

  const handlePostSubmit = () => {
    toast({ title: "Post Shared", description: "Your update has been published to the community feed." });
    setNewPost('');
  };

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen bg-transparent">
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
          <aside className="hidden md:block space-y-6">
            <Card className="border-none shadow-sm rounded-[2.5rem] overflow-hidden bg-white/80 backdrop-blur-md">
              <CardHeader className="p-8 pb-3">
                <CardTitle className="text-[10px] font-black flex items-center gap-2 uppercase tracking-widest text-slate-400">
                  <TrendingUp className="w-4 h-4 text-primary" /> Trending Now
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 p-8 pt-4">
                {[
                  { tag: '#EAMCET2025', count: '1.2k posts' },
                  { tag: '#CBITAllotment', count: '850 posts' },
                  { tag: '#CSE_Hyderabad', count: '3.4k posts' }
                ].map(item => (
                  <div key={item.tag} className="group cursor-pointer">
                    <div className="text-sm font-black text-slate-700 group-hover:text-primary transition-colors">{item.tag}</div>
                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">{item.count}</div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </aside>

          <section className="md:col-span-3 space-y-8">
            <Card className="border-none shadow-sm rounded-[2.5rem] overflow-hidden bg-white/80 backdrop-blur-md p-2">
              <div className="p-8 space-y-6">
                <Textarea 
                  placeholder="Ask a question about admissions or share your strategic journey..." 
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  className="min-h-[120px] border-none bg-slate-50/50 rounded-2xl p-6 text-lg font-medium focus-visible:ring-0 transition-all"
                />
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <Sparkles className="w-4 h-4 text-accent animate-pulse" /> Community Moderation Active
                  </div>
                  <Button onClick={handlePostSubmit} disabled={!newPost.trim()} className="h-14 px-10 rounded-2xl gap-3 font-black bg-slate-900 shadow-xl">
                    <Send className="w-4 h-4" /> Share Update
                  </Button>
                </div>
              </div>
            </Card>

            <div className="space-y-6">
              {mockPosts.map((post) => (
                <Card key={post.id} className="border-none shadow-sm rounded-[2.5rem] overflow-hidden bg-white/80 backdrop-blur-md animate-in fade-in slide-in-from-bottom-6 duration-700">
                  <CardHeader className="flex flex-row items-center gap-4 p-8 pb-4">
                    <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                      <AvatarFallback className="bg-slate-100 font-black text-slate-400 text-xs">{post.userName?.[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-black text-slate-900 leading-none">{post.userName}</h4>
                      <p className="text-[9px] text-slate-400 mt-2 uppercase font-black tracking-widest">
                        {post.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </CardHeader>
                  <CardContent className="px-8 py-4">
                    <p className="text-slate-700 leading-relaxed text-lg font-medium">{post.content}</p>
                  </CardContent>
                  <CardFooter className="px-8 pb-8 pt-4 flex gap-8">
                    <button className="flex items-center gap-2 text-[10px] font-black text-slate-400 hover:text-primary transition-all uppercase tracking-widest">
                      <ThumbsUp className="w-4 h-4" /> {post.likes}
                    </button>
                    <button className="flex items-center gap-2 text-[10px] font-black text-slate-400 hover:text-primary transition-all uppercase tracking-widest">
                      <MessageSquare className="w-4 h-4" /> Reply
                    </button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}