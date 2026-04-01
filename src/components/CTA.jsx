import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-28 relative" id="cta">
      {/* Background shift */}
      <div className="absolute inset-0 bg-surface-low/50" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="glass rounded-3xl p-12 md:p-20 text-center border border-outline-variant/10 glow-cyan relative overflow-hidden">
          {/* Decorative gradient blobs */}
          <div className="absolute top-[-50%] left-[-20%] w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
          <div className="absolute bottom-[-50%] right-[-20%] w-[400px] h-[400px] rounded-full bg-secondary/10 blur-[100px] pointer-events-none" />

          <div className="relative z-10">
            {/* Eyebrow */}
            <span className="text-xs font-medium text-primary uppercase tracking-[0.2em] mb-6 block">
              Get Started Today
            </span>

            {/* Headline */}
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-[-0.04em] text-on-surface mb-6 max-w-3xl mx-auto leading-tight">
              Join{' '}
              <span className="gradient-text">5,000+</span>{' '}
              companies scaling with TechNexus
            </h2>

            {/* Description */}
            <p className="text-on-surface-variant text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Pioneering the future of enterprise automation with human-centric
              AI design. Start your free trial — no credit card required.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#"
                className="gradient-btn px-10 py-4 rounded-xl text-base font-semibold flex items-center gap-2 group"
              >
                Start Free Trial
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
              <a
                href="#"
                className="px-10 py-4 rounded-xl text-base font-medium text-on-surface-variant border border-outline-variant/20 hover:border-primary/40 hover:text-primary transition-all duration-300"
              >
                Schedule a Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
