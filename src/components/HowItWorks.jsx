import { Upload, Cpu, LineChart, Download } from 'lucide-react';

const steps = [
  {
    icon: Upload,
    step: '1',
    title: 'Upload',
    description: 'Ingest data from any source via API or direct upload.',
  },
  {
    icon: Cpu,
    step: '2',
    title: 'Process',
    description: 'AI engines categorize, clean, and enrich your data.',
  },
  {
    icon: LineChart,
    step: '3',
    title: 'Analyze',
    description: 'Run complex simulations and predictive models.',
  },
  {
    icon: Download,
    step: '4',
    title: 'Output',
    description: 'Export insights to your favorite CRM or BI tools.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-28 relative" id="how-it-works">
      {/* Background */}
      <div className="absolute inset-0 bg-surface-low/50" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-xs font-medium text-primary uppercase tracking-[0.2em] mb-4 block">
            Process
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.04em] text-on-surface">
            Seamless Integration in{' '}
            <span className="gradient-text">4 Steps</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="relative group">
                {/* Connector line (desktop) */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-[calc(100%-20%)] h-[1px] bg-gradient-to-r from-outline-variant/30 to-outline-variant/5 z-0" />
                )}

                <div className="bg-surface-container rounded-2xl p-8 text-center relative z-10 border border-outline-variant/10 hover:border-primary/20 transition-all duration-500 group-hover:translate-y-[-4px]">
                  {/* Step number */}
                  <div className="absolute top-4 right-4 text-xs font-bold text-outline-variant/40">
                    0{item.step}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/15 to-secondary/10 flex items-center justify-center mx-auto mb-6 group-hover:from-primary/25 group-hover:to-secondary/20 transition-all duration-500">
                    <Icon size={28} className="text-primary" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-on-surface mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
