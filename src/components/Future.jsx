import React from 'react';
import { TrendingUp, ShieldCheck } from 'lucide-react';

const ControlCenter = () => {
  return (
    <section id="features" className="bg-[#0b0f19] text-white py-20 px-6 min-h-[600px] flex items-center">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Sol Taraf: Görsel/Grafik Alanı */}
        <div className="relative group">
          {/* Arka Plan Parlaması */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-[2.5rem] blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
          
          <div className="relative aspect-square rounded-[2rem] overflow-hidden border border-gray-800 bg-[#111827] flex items-center justify-center">
            {/* Soyut Dalga Efekti (CSS ile Simüle Edilmiştir) */}
            <div className="absolute inset-0 opacity-50 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent"></div>
            
            <div className="flex flex-col gap-4 w-full px-12">
               {/* Dalga Çizgileri Animasyonu */}
               {[...Array(5)].map((_, i) => (
                 <div 
                   key={i}
                   className="h-[2px] w-full rounded-full bg-gradient-to-r from-transparent via-blue-400/50 to-purple-500/50"
                   style={{
                     transform: `translateY(${i * 10}px) scaleX(${1 - i * 0.05})`,
                     filter: 'blur(1px)',
                     opacity: 1 - i * 0.15
                   }}
                 />
               ))}
               <div className="text-xs text-blue-400/40 text-center mt-4 tracking-widest uppercase">Data Flow Visualizer</div>
            </div>
          </div>
        </div>

        {/* Sağ Taraf: Metin İçeriği */}
        <div className="flex flex-col space-y-8">
          <div>
            <span className="text-purple-400 font-bold tracking-[0.2em] text-xs uppercase block mb-4">
              THE CONTROL CENTER
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Analyze everything in <span className="text-blue-400">one glass pane.</span>
            </h2>
          </div>

          <div className="space-y-8 pt-4">
            {/* Özellik 1 */}
            <div className="flex gap-5 group">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 group-hover:border-blue-500/40 transition-colors">
                <TrendingUp className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-2">Real-time Processing</h4>
                <p className="text-gray-400 leading-relaxed max-w-md">
                  Compute millions of data points every second with low latency edge nodes.
                </p>
              </div>
            </div>

            {/* Özellik 2 */}
            <div className="flex gap-5 group">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20 group-hover:border-purple-500/40 transition-colors">
                <ShieldCheck className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-2">Zero-Trust Security</h4>
                <p className="text-gray-400 leading-relaxed max-w-md">
                  End-to-end encryption for all data transit and stationary archival.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ControlCenter;