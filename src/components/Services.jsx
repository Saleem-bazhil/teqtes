import { motion } from 'framer-motion';
import { Bot, FileSearch, BarChart3, Cloud } from 'lucide-react';

const services = [
  {
    icon: Bot,
    title: 'AI Automation Engine',
    description:
      'Leverage generative models and reinforcement learning to automate decision-making processes across your entire infrastructure stack.',
    color: 'from-primary to-primary-container',
    glowColor: 'rgba(138, 235, 255, 0.12)',
  },
  {
    icon: FileSearch,
    title: 'Doc Comparison',
    description:
      'Neural-link document analysis with 0.01% error margin. Intelligent parsing across formats.',
    color: 'from-secondary to-secondary-container',
    glowColor: 'rgba(208, 188, 255, 0.12)',
  },
  {
    icon: BarChart3,
    title: 'Data Analytics',
    description:
      'Real-time telemetry and predictive insights. Transform raw data into actionable intelligence.',
    color: 'from-tertiary to-tertiary-container',
    glowColor: 'rgba(208, 221, 255, 0.12)',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description:
      'Distributed multi-cloud orchestration with enterprise-grade security protocols and zero-downtime migrations.',
    color: 'from-primary-container to-primary',
    glowColor: 'rgba(34, 211, 238, 0.12)',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Services() {
  return (
    <section className="py-28 relative" id="services">
      {/* Background shift */}
      <div className="absolute inset-0 bg-surface-low/50" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16 px-4">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4 block"
          >
            Our Services
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold tracking-[-0.04em] text-on-surface"
          >
            Enterprise-grade solutions
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-on-surface-variant mt-4 max-w-xl mx-auto text-lg leading-relaxed"
          >
            Powerful tools designed for scale, built for the modern enterprise.
          </motion.p>
        </div>

        {/* Cards grid */}
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6"
        >
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={idx}
                variants={item}
                whileHover={{ y: -5 }}
                className="gradient-border group cursor-pointer"
              >
                <div className="bg-surface-container rounded-2xl p-8 h-full transition-all duration-500 group-hover:bg-surface-high">
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 transition-transform duration-500`}
                    style={{
                      boxShadow: `0 8px 32px ${service.glowColor}`,
                    }}
                  >
                    <Icon size={22} className="text-surface" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-on-surface mb-3 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-on-surface-variant leading-relaxed text-[15px]">
                    {service.description}
                  </p>

                  {/* Hover accent line */}
                  <div className="mt-6 h-[2px] w-0 group-hover:w-16 bg-gradient-to-r from-primary to-secondary transition-all duration-500" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
