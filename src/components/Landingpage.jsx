import React from 'react';
import { Play } from 'lucide-react';

const HeroSection = () => {
  return (
    <div className="bg-[#0b0f19] text-white min-h-screen flex items-center px-6 lg:px-20 relative overflow-hidden font-sans">
      
      {/* Arka Plan Glow Efektleri */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Sol Taraf: Metin İçeriği */}
        <div className="flex flex-col space-y-8">
          <div className="space-y-4">
            <span className="text-cyan-400 font-bold tracking-[0.3em] text-xs uppercase">
              INTELLIGENT FUTURE
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
              Transform Your <br />
              Business with <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
                Intelligent <br /> Automation
              </span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-lg leading-relaxed pt-4">
              Orchestrate your entire enterprise workflow with AI that learns, adapts, and executes at the speed of light.
            </p>
          </div>

          {/* Butonlar */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button className="px-8 py-4 bg-gradient-to-r from-cyan-200 to-blue-300 text-black font-bold rounded-xl hover:shadow-[0_0_30px_rgba(165,243,252,0.4)] transition-all transform hover:scale-105 active:scale-95">
              Get Started
            </button>
            <button className="px-8 py-4 bg-[#161b26] border border-gray-800 rounded-xl font-semibold flex items-center gap-3 hover:bg-gray-800/50 transition-all group">
              <div className="w-6 h-6 rounded-full border border-gray-400 flex items-center justify-center group-hover:border-white">
                <Play size={12} fill="white" className="ml-0.5" />
              </div>
              Book Demo
            </button>
          </div>
        </div>

        {/* Sağ Taraf: Görsel Konteynırı */}
        <div className="relative group perspective-1000">
          {/* Dashboard Kartı */}
          <div className="relative z-10 bg-[#111827]/80 backdrop-blur-xl border border-gray-800 rounded-[2.5rem] p-4 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700">
            {/* Görsel Alanı (Simüle Edilmiş Dashboard) */}
            <div className="aspect-[4/3] rounded-[2rem] overflow-hidden bg-[#0d1117] border border-gray-800/50 relative">
              {/* İçerik için bir placeholder görsel veya SVG kullanabilirsin */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent"></div>
              <div className="p-8 h-full flex flex-col justify-between">
                <div className="h-4 w-32 bg-gray-800 rounded-full"></div>
                <div className="space-y-4">
                  <div className="h-32 w-full bg-gray-800/30 rounded-2xl border border-gray-700/50 flex items-end p-4 gap-2">
                     {[40, 70, 45, 90, 65, 80].map((h, i) => (
                       <div key={i} className="flex-1 bg-cyan-500/40 rounded-t-sm" style={{height: `${h}%`}}></div>
                     ))}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="h-12 bg-gray-800/30 rounded-xl"></div>
                    <div className="h-12 bg-gray-800/30 rounded-xl"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Kart Arkasındaki Parlama */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-500/10 blur-[100px] -z-10"></div>
        </div>

      </div>
    </div>
  );
};

export default HeroSection;