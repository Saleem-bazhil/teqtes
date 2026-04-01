import React from 'react';
import { Upload, Settings, BarChart3, ExternalLink } from 'lucide-react';

const IntegrationSteps = () => {
  const steps = [
    {
      id: 1,
      title: "Upload",
      description: "Ingest data from any source via API or direct upload.",
      icon: <Upload className="w-6 h-6 text-blue-400" />,
    },
    {
      id: 2,
      title: "Process",
      description: "AI engines categorize, clean, and enrich your data.",
      icon: <Settings className="w-6 h-6 text-purple-400" />,
    },
    {
      id: 3,
      title: "Analyze",
      description: "Run complex simulations and predictive models.",
      icon: <BarChart3 className="w-6 h-6 text-blue-300" />,
    },
    {
      id: 4,
      title: "Output",
      description: "Export insights to your favorite CRM or BI tools.",
      icon: <ExternalLink className="w-6 h-6 text-purple-300" />,
    },
  ];

  return (
    <div id="how-it-works" className="bg-[#0b0f19] text-white py-16 px-4 font-sans">
      <div className="max-w-6xl mx-auto text-center">
        {/* Başlık */}
        <h2 className="text-3xl md:text-4xl font-bold mb-16">
          Seamless Integration in <span className="text-blue-400">4 Steps</span>
        </h2>

        {/* Adımlar Konteyneri */}
        <div className="relative flex flex-col md:flex-row justify-between items-start gap-8 md:gap-0">
          
          {/* Bağlantı Çizgisi (Sadece Masaüstünde Görünür) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-700 to-transparent z-0" />

          {steps.map((step, index) => (
            <div key={step.id} className="relative z-10 flex flex-col items-center flex-1 px-4">
              
              {/* İkon Kutusu */}
              <div className="w-24 h-24 bg-[#1e2533] rounded-2xl flex items-center justify-center mb-6 shadow-xl border border-gray-800 transition-transform hover:scale-105 duration-300">
                {step.icon}
              </div>

              {/* Metin İçeriği */}
              <h3 className="text-lg font-semibold mb-2">
                {step.id}. {step.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-[200px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IntegrationSteps;