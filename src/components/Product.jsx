import React from 'react';
import { Sparkles, FileSearch, BarChart4, Cloud } from 'lucide-react';

const EnterpriseSolutions = () => {
  return (
    <div id="products" className="bg-[#0b0f19] text-white min-h-screen py-20 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Üst Başlık Bölümü */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-cyan-400 font-bold tracking-widest text-xs uppercase">Our Expertise</span>
            <h1 className="text-5xl md:text-6xl font-bold mt-4 leading-tight">
              Enterprise solutions for the <span className="text-purple-400">next era.</span>
            </h1>
          </div>
          <p className="text-gray-400 max-w-xs text-sm leading-relaxed mb-2">
            Scalable Infrastructure designed for the world's most demanding datasets.
          </p>
        </div>

        {/* Bento Grid Yapısı */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[280px]">
          
          {/* AI Automation Engine - Büyük Kart */}
          <div className="md:col-span-8 bg-[#161b26] rounded-[2rem] p-10 border border-gray-800/50 hover:border-gray-700 transition-all group relative overflow-hidden">
            <div className="mb-6 bg-cyan-500/10 w-12 h-12 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-cyan-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4">AI Automation Engine</h3>
            <p className="text-gray-400 leading-relaxed max-w-md">
              Leverage generative models and reinforcement learning to automate decision-making processes across your entire infrastructure stack.
            </p>
          </div>

          {/* Doc Comparison - Küçük Kart */}
          <div className="md:col-span-4 bg-[#161b26] rounded-[2rem] p-10 border border-gray-800/50 hover:border-gray-700 transition-all">
            <div className="mb-6 bg-purple-500/10 w-12 h-12 rounded-xl flex items-center justify-center">
              <FileSearch className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Doc Comparison</h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              Neural-link document analysis with 0.01% error margin.
            </p>
          </div>

          {/* Data Analytics - Alt Sol Kart */}
          <div className="md:col-span-4 bg-[#161b26] rounded-[2rem] p-10 border border-gray-800/50 hover:border-gray-700 transition-all">
            <div className="mb-6 bg-blue-500/10 w-12 h-12 rounded-xl flex items-center justify-center">
              <BarChart4 className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Data Analytics</h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              Real-time telemetry and predictive insights.
            </p>
          </div>

          {/* Cloud Solutions - Alt Sağ Kart */}
          <div className="md:col-span-8 bg-[#161b26] rounded-[2rem] p-10 border border-gray-800/50 hover:border-gray-700 transition-all">
            <div className="mb-6 bg-cyan-500/10 w-12 h-12 rounded-xl flex items-center justify-center">
              <Cloud className="w-6 h-6 text-cyan-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Cloud Solutions</h3>
            <p className="text-gray-400 leading-relaxed">
              Distributed multi-cloud orchestration with enterprise-grade security protocols and zero-downtime migrations.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default EnterpriseSolutions;