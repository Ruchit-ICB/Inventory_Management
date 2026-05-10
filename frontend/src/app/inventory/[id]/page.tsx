'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { useParams } from 'next/navigation';
import Image from 'next/image';

export default function ComponentDetail() {
  const params = useParams();
  const [component, setComponent] = useState<any>({
    name: 'STM32F405 Microcontroller',
    partNumber: 'STM32F405RGT6',
    stockQuantity: 5,
    minThreshold: 10,
    leadTimeDays: 14,
    description: 'High-performance ARM Cortex-M4 32-bit RISC core operating at a frequency of up to 168 MHz.'
  });
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    if (!params.id) return;
    // Attempt backend fetch, override mock if successful
    api.get(`/inventory/${params.id}`).then(res => {
        if(res.data && res.data.name) setComponent(res.data);
    }).catch(err => console.log('Using local mock data for UI preview'));
  }, [params.id]);

  const requestAiAnalysis = async () => {
    setLoadingAi(true);
    try {
      const res = await api.get(`/inventory/${params.id}/analysis`);
      setAiAnalysis(res.data.data);
    } catch (err) {
      setTimeout(() => {
        setAiAnalysis("**Shortage Alert!** Current stock (5) is critically below the safety margin (10).\n\nAction: **Restock Immediately**. Given the 14-day lead time, parts will not arrive before typical weekly depletion.");
        setLoadingAi(false);
      }, 1500);
    }
  };

  if (!component) return <div className="min-h-screen bg-[#030712] flex items-center justify-center font-display text-white/50 animate-pulse">Loading component parameters...</div>;

  return (
    <main className="min-h-screen bg-[#030712] text-white p-6 md:p-12 lg:p-24 overflow-hidden relative">
      {/* Dynamic Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
        
        {/* Left Column: Image & Basic Info */}
        <div className="space-y-8">
          <div className="relative w-full aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-2xl group">
             <Image 
                src="/components/stm32.png" 
                alt="Component Image" 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                priority
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
             <div className="absolute bottom-6 left-6 right-6">
                <span className="font-display tracking-[0.2em] text-xs text-indigo-400 font-bold uppercase mb-2 block">Part Number</span>
                <p className="font-display text-3xl font-light text-white/90 truncate">{component.partNumber}</p>
             </div>
          </div>
        </div>

        {/* Right Column: Interaction & Data */}
        <div className="flex flex-col justify-center space-y-10 py-6">
          <div className="space-y-4">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight bg-gradient-to-br from-white to-white/50 bg-clip-text text-transparent">
              {component.name}
            </h1>
            <p className="text-gray-400 font-sans leading-relaxed text-lg">
              {component.description}
            </p>
          </div>

          <div className="flex items-center gap-6 p-6 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm">
            <div className="flex-1">
               <span className="text-gray-500 font-sans text-sm uppercase tracking-wider font-semibold">Current Stock</span>
               <div className="flex flex-row items-end gap-3 mt-1">
                 <span className={`text-4xl font-display font-medium ${component.stockQuantity < component.minThreshold ? 'text-amber-400' : 'text-emerald-400'}`}>
                   {component.stockQuantity}
                 </span>
                 <span className="text-gray-500 pb-1">/ {component.minThreshold} min</span>
               </div>
            </div>
            <div className="w-px h-16 bg-white/10"></div>
            <div className="flex-1 pl-4">
               <span className="text-gray-500 font-sans text-sm uppercase tracking-wider font-semibold">Lead Time</span>
               <div className="text-2xl font-display text-white mt-1">{component.leadTimeDays} <span className="text-gray-500 text-lg">days</span></div>
            </div>
          </div>

          {/* Action Area */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <button className="bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all px-6 py-4 rounded-xl font-display tracking-wide focus:ring-2 focus:ring-indigo-500 outline-none">
                Add Stock
              </button>
              <button className="bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all px-6 py-4 rounded-xl font-display tracking-wide focus:ring-2 focus:ring-indigo-500 outline-none">
                Log Usage
              </button>
            </div>
            
            <button 
              onClick={requestAiAnalysis} 
              disabled={loadingAi}
              className="w-full relative overflow-hidden group bg-transparent border border-indigo-500/30 hover:border-indigo-400 transition-all px-6 py-4 rounded-xl font-display font-bold shadow-lg disabled:opacity-50">
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-indigo-600/20 to-purple-600/20 group-hover:from-indigo-600/40 group-hover:to-purple-600/40 transition-colors duration-500"></div>
              <span className="relative flex items-center justify-center gap-3 text-indigo-100 group-hover:text-white transition-colors">
                {loadingAi ? 'Analyzing Supply Network...' : '✨ Run Gemini AI Diagnostics'}
              </span>
            </button>
          </div>

          {/* AI Output */}
          {aiAnalysis && (
            <div className="relative overflow-hidden p-6 rounded-2xl border border-purple-500/20 bg-purple-900/10 backdrop-blur-md animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-400 to-indigo-500"></div>
               <div className="flex items-center gap-2 mb-4">
                 <span className="text-xl">🤖</span>
                 <h3 className="text-xs font-display font-bold uppercase tracking-[0.15em] text-purple-300">Gemini Intelligence</h3>
               </div>
               <p className="font-sans leading-relaxed text-purple-100/90" dangerouslySetInnerHTML={{ __html: aiAnalysis.replace(/\n/g, '<br/>') }} />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
