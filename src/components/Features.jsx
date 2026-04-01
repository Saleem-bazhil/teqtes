import { Zap, ShieldCheck, Activity, Lock } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Real-time Processing',
    description: 'Compute millions of data points every second with low latency edge nodes.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero-Trust Security',
    description: 'End-to-end encryption for all data transit and stationary archival.',
  },
  {
    icon: Activity,
    title: 'Live Telemetry',
    description: 'Monitor every microservice and API call in real-time across all deployments.',
  },
  {
    icon: Lock,
    title: 'Compliance Ready',
    description: 'SOC2, HIPAA, and GDPR compliant infrastructure out of the box.',
  },
];

export default function Features() {
  return (
    <section className="py-28 relative overflow-hidden" id="features">
      {/* Gradient orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-primary/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-xs font-medium text-primary uppercase tracking-[0.2em] mb-4 block">
            Features
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.04em] text-on-surface">
            Analyze everything in{' '}
            <span className="gradient-text">one glass pane</span>
          </h2>
        </div>

        {/* Main feature glass panel */}
        <div className="glass rounded-3xl p-8 md:p-12 glow-cyan mb-12 border border-outline-variant/10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Mock dashboard */}
            <div className="space-y-4">
              {/* Mock chart bars */}
              <div className="bg-surface-lowest rounded-2xl p-6 border border-outline-variant/10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-on-surface-variant">Processing Volume</span>
                  <span className="text-xs text-primary font-medium">+24.8%</span>
                </div>
                <div className="flex items-end gap-2 h-28">
                  {[40, 65, 45, 80, 55, 90, 70, 95, 60, 85, 75, 100].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-md transition-all duration-700"
                      style={{
                        height: `${h}%`,
                        background: `linear-gradient(to top, rgba(34,211,238,0.3), rgba(138,235,255,${h / 120}))`,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Status indicators */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-lowest rounded-xl p-4 border border-outline-variant/10">
                  <div className="text-2xl font-bold gradient-text">2.4M</div>
                  <div className="text-xs text-on-surface-variant mt-1">Requests / min</div>
                </div>
                <div className="bg-surface-lowest rounded-xl p-4 border border-outline-variant/10">
                  <div className="text-2xl font-bold gradient-text">12ms</div>
                  <div className="text-xs text-on-surface-variant mt-1">Avg Latency</div>
                </div>
              </div>
            </div>

            {/* Right: Feature list */}
            <div className="space-y-6">
              {features.map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-4 group cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-lg bg-surface-high flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors duration-300">
                      <Icon size={18} className="text-primary-dim" />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-on-surface mb-1 group-hover:text-primary transition-colors">
                        {feature.title}
                      </h4>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
