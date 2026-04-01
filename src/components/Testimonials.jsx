import React from 'react';

const TestimonialsAndCTA = () => {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "CTO, GlobalLogix",
      text: "TechNexus has completely revolutionized how we handle our logistics data. The ROI was visible within just 3 weeks of implementation."
    },
    {
      name: "Marcus Thorne",
      role: "Managing Partner, Thorne & Co",
      text: "The document comparison engine is scarily accurate. It handles legal jargon better than our previous human-led audits."
    },
    {
      name: "Elena Rodriguez",
      role: "Founder, SwiftSaaS",
      text: "Scaling our startup became possible only after automating our customer feedback loop with TechNexus's AI tools."
    }
  ];

  return (
    <div id="testimonials" className="bg-[#0f111a] text-white py-20 px-6 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <h2 className="text-3xl font-bold mb-12">
          Trusted by <span className="text-cyan-400">Industry Leaders</span>
        </h2>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-[#161b22] p-8 rounded-2xl border border-gray-800 flex flex-col justify-between">
              <div>
                <div className="flex text-purple-500 mb-4 text-xs">
                  {"★★★★★".split("").map((s, idx) => <span key={idx}>{s}</span>)}
                </div>
                <p className="text-gray-300 italic mb-8 leading-relaxed">
                  "{t.text}"
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gray-700 rounded-full"></div>
                <div>
                  <h4 className="font-bold text-sm">{t.name}</h4>
                  <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="relative rounded-[40px] overflow-hidden bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 p-12 md:p-20 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-[#0f172a] text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
              Start Your Automation Journey Today
            </h2>
            <p className="text-[#1e293b] font-medium mb-10 text-lg">
              Join 5,000+ companies scaling their operations with TechNexus.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-[#0f172a] text-white px-8 py-4 rounded-xl font-bold hover:bg-black transition">
                Claim Your Free Trial
              </button>
              <button className="bg-white/30 backdrop-blur-md border border-white/20 text-[#0f172a] px-8 py-4 rounded-xl font-bold hover:bg-white/40 transition">
                Contact Sales
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TestimonialsAndCTA;