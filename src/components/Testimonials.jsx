import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    quote:
      "TechNexus has completely revolutionized how we handle our logistics data. The ROI was visible within just 3 weeks of implementation.",
    name: 'Sarah Chen',
    role: 'VP of Operations',
    company: 'LogiFlow Inc.',
    rating: 5,
  },
  {
    quote:
      "The document comparison engine is scarily accurate. It handles legal jargon better than our previous human-led audits.",
    name: 'Marcus Rivera',
    role: 'Chief Legal Officer',
    company: 'Apex Legal Partners',
    rating: 5,
  },
  {
    quote:
      "Scaling our startup became possible only after automating our customer feedback loop with TechNexus's AI tools.",
    name: 'Priya Sharma',
    role: 'CEO & Founder',
    company: 'VeloTech',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-28 relative overflow-hidden" id="testimonials">
      {/* Background orbs */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-xs font-medium text-primary uppercase tracking-[0.2em] mb-4 block">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.04em] text-on-surface">
            Trusted by{' '}
            <span className="gradient-text">Industry Leaders</span>
          </h2>
        </div>

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="group relative"
            >
              <div className="bg-surface-container rounded-2xl p-8 h-full border border-outline-variant/10 hover:border-primary/20 transition-all duration-500 flex flex-col">
                {/* Quote icon */}
                <div className="mb-6">
                  <Quote size={24} className="text-primary/30" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="text-primary-container fill-primary-container"
                    />
                  ))}
                </div>

                {/* Quote text */}
                <p className="text-on-surface-variant leading-relaxed text-[15px] flex-1 mb-8">
                  "{t.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-6 border-t border-outline-variant/10">
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-surface">
                      {t.name
                        .split(' ')
                        .map((w) => w[0])
                        .join('')}
                    </span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-on-surface">
                      {t.name}
                    </div>
                    <div className="text-xs text-on-surface-variant">
                      {t.role}, {t.company}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
