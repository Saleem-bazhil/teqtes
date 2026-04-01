import React from 'react';
import { 
  Zap, 
  ShieldCheck, 
  BarChart3, 
  Layers, 
  Globe, 
  Cpu 
} from 'lucide-react';

const ServicesPage = () => {
  const services = [
    {
      title: "Real-time Processing",
      description: "Compute millions of data points every second with low latency edge nodes.",
      icon: <Zap className="w-6 h-6 text-blue-400" />,
      color: "blue"
    },
    {
      title: "Zero-Trust Security",
      description: "End-to-end encryption for all data transit and stationary archival.",
      icon: <ShieldCheck className="w-6 h-6 text-purple-400" />,
      color: "purple"
    },
    {
      title: "Predictive Analytics",
      description: "Advanced machine learning models to forecast trends and behaviors.",
      icon: <BarChart3 className="w-6 h-6 text-cyan-400" />,
      color: "cyan"
    },
    {
      title: "Seamless Integration",
      description: "Connect your existing stack with our robust API and native connectors.",
      icon: <Layers className="w-6 h-6 text-indigo-400" />,
      color: "indigo"
    },
    {
      title: "Global Infrastructure",
      description: "Deploy worldwide with automated scaling and regional compliance.",
      icon: <Globe className="w-6 h-6 text-blue-300" />,
      color: "blue"
    },
    {
      title: "AI Automation",
      description: "Self-healing systems that optimize performance without manual input.",
      icon: <Cpu className="w-6 h-6 text-pink-400" />,
      color: "pink"
    }
  ];

  return (
    <div id="services" className="bg-[#0b0f19] text-white min-h-screen py-24 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Üst Başlık Bölümü */}
        <div className="text-center mb-20">
          <span className="text-blue-400 font-bold tracking-[0.3em] text-xs uppercase mb-4 block">
            OUR CAPABILITIES
          </span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Everything you need for the <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              modern enterprise.
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Scalable, secure, and lightning-fast solutions designed to power 
            the world's most demanding digital infrastructures.
          </p>
        </div>

        {/* Hizmet Kartları Grid Yapısı */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group relative p-8 bg-[#161b26] rounded-[2rem] border border-gray-800/50 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-2"
            >
              {/* Arka Plan Parlama Efekti (Hover) */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 rounded-[2rem] transition-opacity" />
              
              {/* İkon Konteynırı */}
              <div className="relative z-10 mb-6 w-14 h-14 rounded-2xl bg-gray-900/50 flex items-center justify-center border border-gray-800 group-hover:border-blue-500/50 transition-colors shadow-lg">
                {service.icon}
              </div>

              {/* Metin İçeriği */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-3 group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>

              {/* Dekoratif Alt Çizgi */}
              <div className="absolute bottom-6 right-8 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-2">
                 <div className="w-8 h-[2px] bg-blue-500/50 rounded-full" />
              </div>
            </div>
          ))}
        </div>

        {/* Alt Bilgi / CTA (Opsiyonel) */}
        <div className="mt-20 p-1 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-transparent rounded-3xl">
           <div className="bg-[#0b0f19] p-8 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-gray-300 italic text-sm">
                Need a custom solution for your specific industry requirements?
              </p>
              <button className="px-8 py-3 bg-blue-600 hover:bg-blue-500 rounded-full font-semibold transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)]">
                Contact Our Experts
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;