'use client';

import React from 'react';
import { 
  Trophy, 
  Calendar, 
  Activity, 
  Search, 
  Code, 
  Users, 
  ArrowRight, 
  Zap 
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-200 font-sans selection:bg-red-500 selection:text-white">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo Area */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 via-purple-600 to-red-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-purple-500/20">
              CF
            </div>
            <span className="font-bold text-xl tracking-tight text-white">
              Codeforces<span className="text-red-500">2.0</span>
            </span>
          </div>

          {/* Navigation Links (Hidden on mobile) */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            {['Contests', 'Problemset', 'Gym', 'Top Users'].map((item) => (
              <a key={item} href="#" className="hover:text-white hover:bg-white/5 px-3 py-2 rounded-lg transition-all">
                {item}
              </a>
            ))}
          </div>

          {/* Search & Actions */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center bg-white/5 px-3 py-1.5 rounded-full border border-white/10 focus-within:border-white/20 transition-colors">
              <Search size={14} className="text-slate-400 mr-2" />
              <input 
                type="text" 
                placeholder="Search handles..." 
                className="bg-transparent border-none outline-none text-sm w-32 lg:w-48 text-white placeholder:text-slate-600 focus:ring-0"
              />
            </div>
            <button className="text-sm font-bold bg-white text-black px-5 py-2 rounded-full hover:bg-slate-200 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              Enter
            </button>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-8">
            {/* Live Contest Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Round #982 (Div. 2) Live
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] text-white">
              The Arena for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-red-500">
                Algorithmic Minds
              </span>
            </h1>
            
            <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
              Join the world's largest community of competitive programmers. Solve problems, ascend the ranks from Newbie to Legendary Grandmaster, and prove your logic.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="group relative px-8 py-4 bg-white text-black font-bold rounded-xl overflow-hidden hover:scale-105 transition-transform duration-200">
                <span className="relative z-10 flex items-center gap-2">
                  Start Hacking <ArrowRight size={18} />
                </span>
                {/* Hover Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity" />
              </button>
              
              <button className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-colors flex items-center gap-2">
                <Code size={18} /> Problemset
              </button>
            </div>
          </div>

          {/* Right Visual (Dashboard Abstraction) */}
          <div className="lg:col-span-5 relative h-[400px] bg-gradient-to-b from-white/5 to-transparent rounded-3xl border border-white/10 p-6 backdrop-blur-sm overflow-hidden shadow-2xl">
            {/* Top Decorative Line */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-red-500" />
            
            {/* Mock UI Elements inside the card */}
            <div className="space-y-4 font-mono text-sm">
              <div className="flex justify-between items-center text-slate-500 pb-4 border-b border-white/5">
                <span>tourist</span>
                <span className="text-red-500 font-bold drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]">3892 rating</span>
              </div>
              
              {/* Animated Progress Bars */}
              <div className="space-y-3">
                {[80, 65, 90, 45, 70, 85].map((height, i) => (
                  <div key={i} className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-12 text-slate-600 text-xs font-medium">Prob {String.fromCharCode(65+i)}</div>
                    <div 
                      className="h-8 rounded bg-white/5 group-hover:bg-white/10 transition-all relative overflow-hidden"
                      style={{ width: `${height}%` }}
                    >
                       <div className={`absolute inset-y-0 left-0 w-0.5 ${i % 2 === 0 ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-red-500 shadow-[0_0_10px_#ef4444]'}`} />
                    </div>
                    <div className={`text-xs font-medium ${i % 2 === 0 ? 'text-green-500/50' : 'text-red-500/50'}`}>
                      {i % 2 === 0 ? 'AC' : 'WA'}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Achievement Badge */}
            <div className="absolute bottom-6 right-6 bg-[#0a0a0a]/90 border border-white/10 p-4 rounded-xl shadow-2xl flex items-center gap-3 backdrop-blur-md">
               <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-500">
                 <Trophy size={20} />
               </div>
               <div>
                 <div className="text-xs text-slate-400">Recent Achievement</div>
                 <div className="font-bold text-white text-sm">Global Top 100</div>
               </div>
            </div>
          </div>
        </div>
      </main>

      {/* --- BENTO GRID STATS --- */}
      <section className="px-6 pb-32">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Active Users */}
          <div className="bg-[#111] p-8 rounded-3xl border border-white/5 hover:border-white/10 transition-all hover:-translate-y-1 duration-300 group">
            <div className="w-12 h-12 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
              <Users size={24} />
            </div>
            <h3 className="text-3xl font-bold text-white mb-1">45,201</h3>
            <p className="text-slate-500 text-sm">Coders online right now</p>
          </div>

          {/* Card 2: Next Contest (Highlighted) */}
          <div className="bg-gradient-to-br from-blue-900/20 to-[#111] p-8 rounded-3xl border border-blue-500/20 hover:border-blue-500/40 transition-all hover:-translate-y-1 duration-300 relative overflow-hidden">
            {/* Glow Effect */}
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="relative z-10">
              <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 mb-6">
                <Calendar size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Codeforces Global Round 28</h3>
              <div className="flex items-center gap-2 mt-4 text-blue-300 text-xs font-mono bg-blue-500/10 w-fit px-3 py-1.5 rounded-lg border border-blue-500/20">
                <Zap size={12} className="fill-current" /> Rated for all
              </div>
            </div>
          </div>

          {/* Card 3: Submissions */}
          <div className="bg-[#111] p-8 rounded-3xl border border-white/5 hover:border-white/10 transition-all hover:-translate-y-1 duration-300 group">
            <div className="w-12 h-12 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-400 mb-6 group-hover:scale-110 transition-transform">
              <Activity size={24} />
            </div>
            <h3 className="text-3xl font-bold text-white mb-1">1.2B+</h3>
            <p className="text-slate-500 text-sm">Total solutions judged</p>
          </div>
        </div>
      </section>

      {/* --- LIVE FEED FOOTER --- */}
      <div className="fixed bottom-0 w-full border-t border-white/5 bg-[#050505]/90 backdrop-blur px-6 py-3 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs font-mono text-slate-500">
          <div className="flex gap-6 overflow-hidden">
            <span className="text-green-500 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                Benq: Accepted (234ms)
            </span>
            <span className="text-red-500 hidden sm:flex items-center gap-2">
                tourist: WA (Test 4)
            </span>
            <span className="text-blue-400 hidden md:flex items-center gap-2">
                System: Round #982 Finished
            </span>
          </div>
          <div className="text-slate-600">
            Server Time: 14:02 UTC
          </div>
        </div>
      </div>

    </div>
  );
}